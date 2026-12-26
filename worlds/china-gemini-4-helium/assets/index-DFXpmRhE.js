(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fa="172",Yi={ROTATE:0,DOLLY:1,PAN:2},Gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},oh=0,za=1,rh=2,il=1,sl=2,Cn=3,Zn=0,Be=1,Oe=2,Yn=0,qi=1,jn=2,ka=3,Ha=4,ah=5,ai=100,ch=101,lh=102,hh=103,uh=104,dh=200,fh=201,ph=202,mh=203,vr=204,yr=205,gh=206,_h=207,xh=208,vh=209,yh=210,Mh=211,wh=212,Sh=213,bh=214,Mr=0,wr=1,Sr=2,Ki=3,br=4,Er=5,Tr=6,Ar=7,ol=0,Eh=1,Th=2,qn=0,Ah=1,Rh=2,Ch=3,rl=4,Ph=5,Dh=6,Lh=7,al=300,Ji=301,$i=302,Rr=303,Cr=304,Po=306,di=1e3,li=1001,Pr=1002,$e=1003,Ih=1004,Ds=1005,_n=1006,Fo=1007,hi=1008,Nn=1009,cl=1010,ll=1011,Ss=1012,pa=1013,fi=1014,xn=1015,As=1016,ma=1017,ga=1018,Qi=1020,hl=35902,ul=1021,dl=1022,fn=1023,fl=1024,pl=1025,Zi=1026,ts=1027,_a=1028,xa=1029,ml=1030,va=1031,ya=1033,po=33776,mo=33777,go=33778,_o=33779,Dr=35840,Lr=35841,Ir=35842,Ur=35843,Nr=36196,Fr=37492,Or=37496,Br=37808,zr=37809,kr=37810,Hr=37811,Gr=37812,Vr=37813,Wr=37814,Xr=37815,Yr=37816,qr=37817,Zr=37818,jr=37819,Kr=37820,Jr=37821,xo=36492,$r=36494,Qr=36495,gl=36283,ta=36284,ea=36285,na=36286,Uh=3200,Nh=3201,_l=0,Fh=1,Vn="",Ke="srgb",es="srgb-linear",Mo="linear",ue="srgb",Mi=7680,Ga=519,Oh=512,Bh=513,zh=514,xl=515,kh=516,Hh=517,Gh=518,Vh=519,ia=35044,Va="300 es",Pn=2e3,wo=2001;class _i{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vo=Math.PI/180,sa=180/Math.PI;function Ln(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function Wh(i,t){return(i%t+t)%t}function Oo(i,t,e){return(1-e)*i+e*t}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Xh={DEG2RAD:vo};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,s,o,r,a,c,l){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],y=s[0],m=s[3],d=s[6],w=s[1],M=s[4],_=s[7],D=s[2],E=s[5],T=s[8];return o[0]=r*y+a*w+c*D,o[3]=r*m+a*M+c*E,o[6]=r*d+a*_+c*T,o[1]=l*y+h*w+f*D,o[4]=l*m+h*M+f*E,o[7]=l*d+h*_+f*T,o[2]=u*y+p*w+g*D,o[5]=u*m+p*M+g*E,o[8]=u*d+p*_+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*r-a*l,u=a*c-h*o,p=l*o-r*c,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return t[0]=f*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*r)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*o-a*e)*y,t[6]=p*y,t[7]=(n*c-l*e)*y,t[8]=(r*e-n*o)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bo.makeScale(t,e)),this}rotate(t){return this.premultiply(Bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Bo=new Kt;function vl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yh(){const i=So("canvas");return i.style.display="block",i}const Wa={};function Hi(i){i in Wa||(Wa[i]=!0,console.warn(i))}function qh(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Zh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Xa=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ya=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kh(){const i={enabled:!0,workingColorSpace:es,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===ue&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ue&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?Mo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[es]:{primaries:t,whitePoint:n,transfer:Mo,toXYZ:Xa,fromXYZ:Ya,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Xa,fromXYZ:Ya,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}const oe=Kh();function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let wi;class Jh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{wi===void 0&&(wi=So("canvas")),wi.width=t.width,wi.height=t.height;const n=wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=So("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=In(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $h=0;class yl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Ln(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(zo(s[r].image)):o.push(zo(s[r]))}else o=zo(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qh=0;class ze extends _i{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=li,s=li,o=_n,r=hi,a=fn,c=Nn,l=ze.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Ln(),this.name="",this.source=new yl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Pr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Pr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=al;ze.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,s=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],g=c[9],y=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(p+1)/2,D=(d+1)/2,E=(h+u)/4,T=(f+y)/4,P=(g+m)/4;return M>_&&M>D?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=E/n,o=T/n):_>D?_<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),n=E/s,o=P/s):D<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(D),n=T/o,s=P/o),this.set(n,s,o,e),this}let w=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-y)/w,this.z=(u-h)/w,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tu extends _i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new yl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends tu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ml extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class eu extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const u=o[r+0],p=o[r+1],g=o[r+2],y=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=y;return}if(f!==y||c!==u||l!==p||h!==g){let m=1-a;const d=c*u+l*p+h*g+f*y,w=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const D=Math.sqrt(M),E=Math.atan2(D,d*w);m=Math.sin(m*E)/D,a=Math.sin(a*E)/D}const _=a*w;if(c=c*m+u*_,l=l*m+p*_,h=h*m+g*_,f=f*m+y*_,m===1-a){const D=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=D,l*=D,h*=D,f*=D}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=o[r],u=o[r+1],p=o[r+2],g=o[r+3];return t[e]=a*g+h*f+c*p-l*u,t[e+1]=c*g+h*u+l*f-a*p,t[e+2]=l*g+h*p+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(o/2),u=c(n/2),p=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"YZX":this._x=u*h*f+l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f-u*p*g;break;case"XZY":this._x=u*h*f-l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(o-l)*p,this._z=(r-s)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+l)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(o-l)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(r-s)/p,this._x=(o+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=r*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=o*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),f=2*(o*n-r*e);return this.x=e+c*l+r*f-a*h,this.y=n+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ko=new U,qa=new mi;class xi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,cn):cn.fromBufferAttribute(o,r),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ls.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(t.matrixWorld),this.union(Ls)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(as),Is.subVectors(this.max,as),Si.subVectors(t.a,as),bi.subVectors(t.b,as),Ei.subVectors(t.c,as),Fn.subVectors(bi,Si),On.subVectors(Ei,bi),Qn.subVectors(Si,Ei);let e=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-Qn.z,Qn.y,Fn.z,0,-Fn.x,On.z,0,-On.x,Qn.z,0,-Qn.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-Qn.y,Qn.x,0];return!Ho(e,Si,bi,Ei,Is)||(e=[1,0,0,0,1,0,0,0,1],!Ho(e,Si,bi,Ei,Is))?!1:(Us.crossVectors(Fn,On),e=[Us.x,Us.y,Us.z],Ho(e,Si,bi,Ei,Is))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Sn=[new U,new U,new U,new U,new U,new U,new U,new U],cn=new U,Ls=new xi,Si=new U,bi=new U,Ei=new U,Fn=new U,On=new U,Qn=new U,as=new U,Is=new U,Us=new U,ti=new U;function Ho(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ti.fromArray(i,o);const a=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),c=t.dot(ti),l=e.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const nu=new xi,cs=new U,Go=new U;class vi{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):nu.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(Go)),this.expandByPoint(cs.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bn=new U,Vo=new U,Ns=new U,Bn=new U,Wo=new U,Fs=new U,Xo=new U;class Do{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vo.copy(t).add(e).multiplyScalar(.5),Ns.copy(e).sub(t).normalize(),Bn.copy(this.origin).sub(Vo);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ns),a=Bn.dot(this.direction),c=-Bn.dot(Ns),l=Bn.lengthSq(),h=Math.abs(1-r*r);let f,u,p,g;if(h>0)if(f=r*c-a,u=r*a-c,g=o*h,f>=0)if(u>=-g)if(u<=g){const y=1/h;f*=y,u*=y,p=f*(f+r*u+2*a)+u*(r*f+u+2*c)+l}else u=o,f=Math.max(0,-(r*u+a)),p=-f*f+u*(u+2*c)+l;else u=-o,f=Math.max(0,-(r*u+a)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-r*o+a)),u=f>0?-o:Math.min(Math.max(-o,-c),o),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-o,-c),o),p=u*(u+2*c)+l):(f=Math.max(0,-(r*o+a)),u=f>0?o:Math.min(Math.max(-o,-c),o),p=-f*f+u*(u+2*c)+l);else u=r>0?-o:o,f=Math.max(0,-(r*u+a)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Vo).addScaledVector(Ns,u),p}intersectSphere(t,e){bn.subVectors(t.center,this.origin);const n=bn.dot(this.direction),s=bn.dot(bn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(o=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(o=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,o){Wo.subVectors(e,t),Fs.subVectors(n,t),Xo.crossVectors(Wo,Fs);let r=this.direction.dot(Xo),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Bn.subVectors(this.origin,t);const c=a*this.direction.dot(Fs.crossVectors(Bn,Fs));if(c<0)return null;const l=a*this.direction.dot(Wo.cross(Bn));if(l<0||c+l>r)return null;const h=-a*Bn.dot(Xo);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,o,r,a,c,l,h,f,u,p,g,y,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,f,u,p,g,y,m)}set(t,e,n,s,o,r,a,c,l,h,f,u,p,g,y,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=o,d[5]=r,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ti.setFromMatrixColumn(t,0).length(),o=1/Ti.setFromMatrixColumn(t,1).length(),r=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const u=r*h,p=r*f,g=a*h,y=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+g*l,e[5]=u-y*l,e[9]=-a*c,e[2]=y-u*l,e[6]=g+p*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*h,p=c*f,g=l*h,y=l*f;e[0]=u+y*a,e[4]=g*a-p,e[8]=r*l,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=p*a-g,e[6]=y+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*h,p=c*f,g=l*h,y=l*f;e[0]=u-y*a,e[4]=-r*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*h,e[9]=y-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*h,p=r*f,g=a*h,y=a*f;e[0]=c*h,e[4]=g*l-p,e[8]=u*l+y,e[1]=c*f,e[5]=y*l+u,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,p=r*l,g=a*c,y=a*l;e[0]=c*h,e[4]=y-u*f,e[8]=g*f+p,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*f+g,e[10]=u-y*f}else if(t.order==="XZY"){const u=r*c,p=r*l,g=a*c,y=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+y,e[5]=r*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iu,t,su)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),zn.crossVectors(n,qe),zn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),zn.crossVectors(n,qe)),zn.normalize(),Os.crossVectors(qe,zn),s[0]=zn.x,s[4]=Os.x,s[8]=qe.x,s[1]=zn.y,s[5]=Os.y,s[9]=qe.y,s[2]=zn.z,s[6]=Os.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],y=n[6],m=n[10],d=n[14],w=n[3],M=n[7],_=n[11],D=n[15],E=s[0],T=s[4],P=s[8],S=s[12],v=s[1],L=s[5],z=s[9],W=s[13],X=s[2],j=s[6],Q=s[10],ot=s[14],O=s[3],yt=s[7],it=s[11],rt=s[15];return o[0]=r*E+a*v+c*X+l*O,o[4]=r*T+a*L+c*j+l*yt,o[8]=r*P+a*z+c*Q+l*it,o[12]=r*S+a*W+c*ot+l*rt,o[1]=h*E+f*v+u*X+p*O,o[5]=h*T+f*L+u*j+p*yt,o[9]=h*P+f*z+u*Q+p*it,o[13]=h*S+f*W+u*ot+p*rt,o[2]=g*E+y*v+m*X+d*O,o[6]=g*T+y*L+m*j+d*yt,o[10]=g*P+y*z+m*Q+d*it,o[14]=g*S+y*W+m*ot+d*rt,o[3]=w*E+M*v+_*X+D*O,o[7]=w*T+M*L+_*j+D*yt,o[11]=w*P+M*z+_*Q+D*it,o[15]=w*S+M*W+_*ot+D*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],y=t[7],m=t[11],d=t[15];return g*(+o*c*f-s*l*f-o*a*u+n*l*u+s*a*p-n*c*p)+y*(+e*c*p-e*l*u+o*r*u-s*r*p+s*l*h-o*c*h)+m*(+e*l*f-e*a*p-o*r*f+n*r*p+o*a*h-n*l*h)+d*(-s*a*h-e*c*f+e*a*u+s*r*f-n*r*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],y=t[13],m=t[14],d=t[15],w=f*m*l-y*u*l+y*c*p-a*m*p-f*c*d+a*u*d,M=g*u*l-h*m*l-g*c*p+r*m*p+h*c*d-r*u*d,_=h*y*l-g*f*l+g*a*p-r*y*p-h*a*d+r*f*d,D=g*f*c-h*y*c-g*a*u+r*y*u+h*a*m-r*f*m,E=e*w+n*M+s*_+o*D;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=w*T,t[1]=(y*u*o-f*m*o-y*s*p+n*m*p+f*s*d-n*u*d)*T,t[2]=(a*m*o-y*c*o+y*s*l-n*m*l-a*s*d+n*c*d)*T,t[3]=(f*c*o-a*u*o-f*s*l+n*u*l+a*s*p-n*c*p)*T,t[4]=M*T,t[5]=(h*m*o-g*u*o+g*s*p-e*m*p-h*s*d+e*u*d)*T,t[6]=(g*c*o-r*m*o-g*s*l+e*m*l+r*s*d-e*c*d)*T,t[7]=(r*u*o-h*c*o+h*s*l-e*u*l-r*s*p+e*c*p)*T,t[8]=_*T,t[9]=(g*f*o-h*y*o-g*n*p+e*y*p+h*n*d-e*f*d)*T,t[10]=(r*y*o-g*a*o+g*n*l-e*y*l-r*n*d+e*a*d)*T,t[11]=(h*a*o-r*f*o-h*n*l+e*f*l+r*n*p-e*a*p)*T,t[12]=D*T,t[13]=(h*y*s-g*f*s+g*n*u-e*y*u-h*n*m+e*f*m)*T,t[14]=(g*a*s-r*y*s-g*n*c+e*y*c+r*n*m-e*a*m)*T,t[15]=(r*f*s-h*a*s+h*n*c-e*f*c-r*n*u+e*a*u)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,f=a+a,u=o*l,p=o*h,g=o*f,y=r*h,m=r*f,d=a*f,w=c*l,M=c*h,_=c*f,D=n.x,E=n.y,T=n.z;return s[0]=(1-(y+d))*D,s[1]=(p+_)*D,s[2]=(g-M)*D,s[3]=0,s[4]=(p-_)*E,s[5]=(1-(u+d))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(g+M)*T,s[9]=(m-w)*T,s[10]=(1-(u+y))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Ti.set(s[0],s[1],s[2]).length();const r=Ti.set(s[4],s[5],s[6]).length(),a=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);const l=1/o,h=1/r,f=1/a;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=f,ln.elements[9]*=f,ln.elements[10]*=f,e.setFromRotationMatrix(ln),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Pn){const c=this.elements,l=2*o/(e-t),h=2*o/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let p,g;if(a===Pn)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===wo)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Pn){const c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(r-o),u=(e+t)*l,p=(n+s)*h;let g,y;if(a===Pn)g=(r+o)*f,y=-2*f;else if(a===wo)g=o*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ti=new U,ln=new le,iu=new U(0,0,0),su=new U(1,1,1),zn=new U,Os=new U,qe=new U,Za=new le,ja=new mi;class vn{constructor(t=0,e=0,n=0,s=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Za.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Za,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ja.setFromEuler(this),this.setFromQuaternion(ja,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class wl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ou=0;const Ka=new U,Ai=new mi,En=new le,Bs=new U,ls=new U,ru=new U,au=new mi,Ja=new U(1,0,0),$a=new U(0,1,0),Qa=new U(0,0,1),tc={type:"added"},cu={type:"removed"},Ri={type:"childadded",child:null},Yo={type:"childremoved",child:null};class be extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new U,e=new vn,n=new mi,s=new U(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Kt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(Ja,t)}rotateY(t){return this.rotateOnAxis($a,t)}rotateZ(t){return this.rotateOnAxis(Qa,t)}translateOnAxis(t,e){return Ka.copy(t).applyQuaternion(this.quaternion),this.position.add(Ka.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ja,t)}translateY(t){return this.translateOnAxis($a,t)}translateZ(t){return this.translateOnAxis(Qa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bs.copy(t):Bs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(ls,Bs,this.up):En.lookAt(Bs,ls,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(En),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tc),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cu),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tc),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,ru),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,au,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),f=r(t.shapes),u=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}be.DEFAULT_UP=new U(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new U,Tn=new U,qo=new U,An=new U,Ci=new U,Pi=new U,ec=new U,Zo=new U,jo=new U,Ko=new U,Jo=new pe,$o=new pe,Qo=new pe;class nn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){hn.subVectors(s,e),Tn.subVectors(n,e),qo.subVectors(t,e);const r=hn.dot(hn),a=hn.dot(Tn),c=hn.dot(qo),l=Tn.dot(Tn),h=Tn.dot(qo),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;const u=1/f,p=(l*c-a*h)*u,g=(r*h-a*c)*u;return o.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,An.x),c.addScaledVector(r,An.y),c.addScaledVector(a,An.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Jo.setScalar(0),$o.setScalar(0),Qo.setScalar(0),Jo.fromBufferAttribute(t,e),$o.fromBufferAttribute(t,n),Qo.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Jo,o.x),r.addScaledVector($o,o.y),r.addScaledVector(Qo,o.z),r}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),Tn.subVectors(t,e),hn.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),hn.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Ci.subVectors(s,n),Pi.subVectors(o,n),Zo.subVectors(t,n);const c=Ci.dot(Zo),l=Pi.dot(Zo);if(c<=0&&l<=0)return e.copy(n);jo.subVectors(t,s);const h=Ci.dot(jo),f=Pi.dot(jo);if(h>=0&&f<=h)return e.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Ci,r);Ko.subVectors(t,o);const p=Ci.dot(Ko),g=Pi.dot(Ko);if(g>=0&&p<=g)return e.copy(o);const y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Pi,a);const m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return ec.subVectors(o,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(ec,a);const d=1/(m+y+u);return r=y*d,a=u*d,e.copy(n).addScaledVector(Ci,r).addScaledVector(Pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},zs={h:0,s:0,l:0};function tr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Wh(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=tr(r,o,t+1/3),this.g=tr(r,o,t),this.b=tr(r,o,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const n=Sl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return oe.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Qt(Fe.r*255,0,255))*65536+Math.round(Qt(Fe.g*255,0,255))*256+Math.round(Qt(Fe.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,o=Fe.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case n:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-n)/f+2;break;case o:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Ke){oe.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(zs);const n=Oo(kn.h,zs.h,e),s=Oo(kn.s,zs.s,e),o=Oo(kn.l,zs.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Ft;Ft.NAMES=Sl;let lu=0;class Kn extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=qi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vr,this.blendDst=yr,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ga,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vr&&(n.blendSrc=this.blendSrc),this.blendDst!==yr&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ga&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class sn extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new U,ks=new bt;class Xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ia,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ks.fromBufferAttribute(this,e),ks.applyMatrix3(t),this.setXY(e,ks.x,ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),o=de(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ia&&(t.usage=this.usage),t}}class bl extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class El extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let hu=0;const en=new le,er=new be,Di=new U,Ze=new xi,hs=new xi,Pe=new U;class _e extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vl(t)?El:bl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Kt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return er.lookAt(t),er.updateMatrix(),this.applyMatrix4(er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new te(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Ze.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(Ze.min,hs.min),Ze.expandByPoint(Pe),Pe.addVectors(Ze.max,hs.max),Ze.expandByPoint(Pe)):(Ze.expandByPoint(hs.min),Ze.expandByPoint(hs.max))}Ze.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Pe.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pe.fromBufferAttribute(a,l),c&&(Di.fromBufferAttribute(t,l),Pe.add(Di)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new U,c[P]=new U;const l=new U,h=new U,f=new U,u=new bt,p=new bt,g=new bt,y=new U,m=new U;function d(P,S,v){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,v),u.fromBufferAttribute(o,P),p.fromBufferAttribute(o,S),g.fromBufferAttribute(o,v),h.sub(l),f.sub(l),p.sub(u),g.sub(u);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(L),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(y),a[S].add(y),a[v].add(y),c[P].add(m),c[S].add(m),c[v].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,S=w.length;P<S;++P){const v=w[P],L=v.start,z=v.count;for(let W=L,X=L+z;W<X;W+=3)d(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const M=new U,_=new U,D=new U,E=new U;function T(P){D.fromBufferAttribute(s,P),E.copy(D);const S=a[P];M.copy(S),M.sub(D.multiplyScalar(D.dot(S))).normalize(),_.crossVectors(E,S);const L=_.dot(c[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,S=w.length;P<S;++P){const v=w[P],L=v.start,z=v.count;for(let W=L,X=L+z;W<X;W+=3)T(t.getX(W+0)),T(t.getX(W+1)),T(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new U,o=new U,r=new U,a=new U,c=new U,l=new U,h=new U,f=new U;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,y),r.fromBufferAttribute(e,m),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h);let p=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*h;for(let d=0;d<h;d++)u[g++]=l[p++]}return new Xe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){const u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],f=o[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nc=new le,ei=new Do,Hs=new vi,ic=new U,Gs=new U,Vs=new U,Ws=new U,nr=new U,Xs=new U,sc=new U,Ys=new U;class I extends be{constructor(t=new _e,e=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Xs.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],f=o[c];h!==0&&(nr.fromBufferAttribute(f,t),r?Xs.addScaledVector(nr,h):Xs.addScaledVector(nr.sub(e),h))}e.add(Xs)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(o),ei.copy(t.ray).recast(t.near),!(Hs.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Hs,ic)===null||ei.origin.distanceToSquared(ic)>(t.far-t.near)**2))&&(nc.copy(o).invert(),ei.copy(t.ray).applyMatrix4(nc),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,u=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,y=u.length;g<y;g++){const m=u[g],d=r[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,D=M;_<D;_+=3){const E=a.getX(_),T=a.getX(_+1),P=a.getX(_+2);s=qs(this,d,t,n,l,h,f,E,T,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){const w=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=qs(this,r,t,n,l,h,f,w,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,y=u.length;g<y;g++){const m=u[g],d=r[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,D=M;_<D;_+=3){const E=_,T=_+1,P=_+2;s=qs(this,d,t,n,l,h,f,E,T,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){const w=m,M=m+1,_=m+2;s=qs(this,r,t,n,l,h,f,w,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function uu(i,t,e,n,s,o,r,a){let c;if(t.side===Be?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Zn,a),c===null)return null;Ys.copy(a),Ys.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ys);return l<e.near||l>e.far?null:{distance:l,point:Ys.clone(),object:i}}function qs(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Gs),i.getVertexPosition(c,Vs),i.getVertexPosition(l,Ws);const h=uu(i,t,e,n,Gs,Vs,Ws,sc);if(h){const f=new U;nn.getBarycoord(sc,Gs,Vs,Ws,f),s&&(h.uv=nn.getInterpolatedAttribute(s,a,c,l,f,new bt)),o&&(h.uv1=nn.getInterpolatedAttribute(o,a,c,l,f,new bt)),r&&(h.normal=nn.getInterpolatedAttribute(r,a,c,l,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new U,materialIndex:0};nn.getNormal(Gs,Vs,Ws,u.normal),h.face=u,h.barycoord=f}return h}class et extends _e{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],f=[];let u=0,p=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2));function g(y,m,d,w,M,_,D,E,T,P,S){const v=_/T,L=D/P,z=_/2,W=D/2,X=E/2,j=T+1,Q=P+1;let ot=0,O=0;const yt=new U;for(let it=0;it<Q;it++){const rt=it*L-W;for(let dt=0;dt<j;dt++){const Pt=dt*v-z;yt[y]=Pt*w,yt[m]=rt*M,yt[d]=X,l.push(yt.x,yt.y,yt.z),yt[y]=0,yt[m]=0,yt[d]=E>0?1:-1,h.push(yt.x,yt.y,yt.z),f.push(dt/T),f.push(1-it/P),ot+=1}}for(let it=0;it<P;it++)for(let rt=0;rt<T;rt++){const dt=u+rt+j*it,Pt=u+rt+j*(it+1),J=u+(rt+1)+j*(it+1),tt=u+(rt+1)+j*it;c.push(dt,Pt,tt),c.push(Pt,J,tt),O+=6}a.addGroup(p,O,S),p+=O,u+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new et(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ns(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){const t={};for(let e=0;e<i.length;e++){const n=ns(i[e]);for(const s in n)t[s]=n[s]}return t}function du(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const fu={clone:ns,merge:Ge};var pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pu,this.fragmentShader=mu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=du(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Al extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new U,oc=new bt,rc=new bt;class Je extends Al{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,oc,rc),e.subVectors(rc,oc)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Li=-90,Ii=1;class gu extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Je(Li,Ii,t,e);s.layers=this.layers,this.add(s);const o=new Je(Li,Ii,t,e);o.layers=this.layers,this.add(o);const r=new Je(Li,Ii,t,e);r.layers=this.layers,this.add(r);const a=new Je(Li,Ii,t,e);a.layers=this.layers,this.add(a);const c=new Je(Li,Ii,t,e);c.layers=this.layers,this.add(c);const l=new Je(Li,Ii,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rl extends ze{constructor(t,e,n,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ji,super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _u extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new et(5,5,5),o=new yn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Yn});o.uniforms.tEquirect.value=e;const r=new I(s,o),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=_n),new gu(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class Ma{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new Ma(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Cl extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class xu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ia,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new U;class bo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),o=de(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new bo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Dn extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ui;const us=new U,Ni=new U,Fi=new U,Oi=new bt,ds=new bt,Pl=new le,Zs=new U,fs=new U,js=new U,ac=new bt,ir=new bt,cc=new bt;class Xn extends be{constructor(t=new Dn){if(super(),this.isSprite=!0,this.type="Sprite",Ui===void 0){Ui=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xu(e,5);Ui.setIndex([0,1,2,0,2,3]),Ui.setAttribute("position",new bo(n,3,0,!1)),Ui.setAttribute("uv",new bo(n,2,3,!1))}this.geometry=Ui,this.material=t,this.center=new bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),Pl.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Fi.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Ks(Zs.set(-.5,-.5,0),Fi,r,Ni,s,o),Ks(fs.set(.5,-.5,0),Fi,r,Ni,s,o),Ks(js.set(.5,.5,0),Fi,r,Ni,s,o),ac.set(0,0),ir.set(1,0),cc.set(1,1);let a=t.ray.intersectTriangle(Zs,fs,js,!1,us);if(a===null&&(Ks(fs.set(-.5,.5,0),Fi,r,Ni,s,o),ir.set(0,1),a=t.ray.intersectTriangle(Zs,js,fs,!1,us),a===null))return;const c=t.ray.origin.distanceTo(us);c<t.near||c>t.far||e.push({distance:c,point:us.clone(),uv:nn.getInterpolation(us,Zs,fs,js,ac,ir,cc,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ks(i,t,e,n,s,o){Oi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ds.x=o*Oi.x-s*Oi.y,ds.y=s*Oi.x+o*Oi.y):ds.copy(Oi),i.copy(t),i.x+=ds.x,i.y+=ds.y,i.applyMatrix4(Pl)}class vu extends ze{constructor(t=null,e=1,n=1,s,o,r,a,c,l=$e,h=$e,f,u){super(null,r,a,c,l,h,s,o,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lc extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bi=new le,hc=new le,Js=[],uc=new xi,yu=new le,ps=new I,ms=new vi;class Mu extends I{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),uc.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(uc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),ms.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),t.ray.intersectsSphere(ms)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Bi),hc.multiplyMatrices(n,Bi),ps.matrixWorld=hc,ps.raycast(t,Js);for(let r=0,a=Js.length;r<a;r++){const c=Js[r];c.instanceId=o,c.object=this,e.push(c)}Js.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vu(new Float32Array(s*this.count),s,this.count,_a,xn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const sr=new U,wu=new U,Su=new Kt;class Gn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=sr.subVectors(n,e).cross(wu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(sr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Su.getNormalMatrix(t),s=this.coplanarPoint(sr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ni=new vi,$s=new U;class wa{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,o=new Gn,r=new Gn){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],p=s[8],g=s[9],y=s[10],m=s[11],d=s[12],w=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-o,u-l,m-p,_-d).normalize(),n[1].setComponents(c+o,u+l,m+p,_+d).normalize(),n[2].setComponents(c+r,u+h,m+g,_+w).normalize(),n[3].setComponents(c-r,u-h,m-g,_-w).normalize(),n[4].setComponents(c-a,u-f,m-y,_-M).normalize(),e===Pn)n[5].setComponents(c+a,u+f,m+y,_+M).normalize();else if(e===wo)n[5].setComponents(a,f,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if($s.x=s.normal.x>0?t.max.x:t.min.x,$s.y=s.normal.y>0?t.max.y:t.min.y,$s.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($s)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dl extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Eo=new U,To=new U,dc=new le,gs=new Do,Qs=new vi,or=new U,fc=new U;class bu extends be{constructor(t=new _e,e=new Dl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)Eo.fromBufferAttribute(e,s-1),To.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Eo.distanceTo(To);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(s),Qs.radius+=o,t.ray.intersectsSphere(Qs)===!1)return;dc.copy(s).invert(),gs.copy(t.ray).applyMatrix4(dc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let y=p,m=g-1;y<m;y+=l){const d=h.getX(y),w=h.getX(y+1),M=to(this,t,gs,c,d,w);M&&e.push(M)}if(this.isLineLoop){const y=h.getX(g-1),m=h.getX(p),d=to(this,t,gs,c,y,m);d&&e.push(d)}}else{const p=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let y=p,m=g-1;y<m;y+=l){const d=to(this,t,gs,c,y,y+1);d&&e.push(d)}if(this.isLineLoop){const y=to(this,t,gs,c,g-1,p);y&&e.push(y)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function to(i,t,e,n,s,o){const r=i.geometry.attributes.position;if(Eo.fromBufferAttribute(r,s),To.fromBufferAttribute(r,o),e.distanceSqToSegment(Eo,To,or,fc)>n)return;or.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(or);if(!(c<t.near||c>t.far))return{distance:c,point:fc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const pc=new U,mc=new U;class Eu extends bu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)pc.fromBufferAttribute(e,s),mc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pc.distanceTo(mc);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ll extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gc=new le,oa=new Do,eo=new vi,no=new U;class Tu extends be{constructor(t=new _e,e=new Ll){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=o,t.ray.intersectsSphere(eo)===!1)return;gc.copy(s).invert(),oa.copy(t.ray).applyMatrix4(gc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let g=u,y=p;g<y;g++){const m=l.getX(g);no.fromBufferAttribute(f,m),_c(no,m,c,s,t,e,this)}}else{const u=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let g=u,y=p;g<y;g++)no.fromBufferAttribute(f,g),_c(no,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function _c(i,t,e,n,s,o,r){const a=oa.distanceSqToPoint(i);if(a<e){const c=new U;oa.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Gt extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Il extends ze{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ul extends ze{constructor(t,e,n,s,o,r,a,c,l,h=Zi){if(h!==Zi&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zi&&(n=fi),n===void 0&&h===ts&&(n=Qi),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=c!==void 0?c:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],u=n[s+1]-h,p=(r-h)/u;return(s+p)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new bt:new U);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,s=[],o=[],r=[],a=new U,c=new le;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new U)}o[0]=new U,r[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qt(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(c.makeRotationAxis(a,g))}r[p].crossVectors(s[p],o[p])}if(e===!0){let p=Math.acos(Qt(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(p=-p);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Sa extends Mn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new bt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Au extends Sa{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ba(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let u=(r-o)/l-(a-o)/(l+h)+(a-r)/h,p=(a-r)/h-(c-r)/(h+f)+(c-a)/f;u*=h,p*=h,s(r,a,u,p)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const io=new U,rr=new ba,ar=new ba,cr=new ba;class Rs extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(io.subVectors(s[0],s[1]).add(s[0]),l=io);const f=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(io.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=io),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),rr.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,y,m),ar.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,y,m),cr.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(rr.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),ar.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),cr.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(rr.calc(c),ar.calc(c),cr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function xc(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Ru(i,t){const e=1-i;return e*e*t}function Cu(i,t){return 2*(1-i)*i*t}function Pu(i,t){return i*i*t}function ys(i,t,e,n){return Ru(i,t)+Cu(i,e)+Pu(i,n)}function Du(i,t){const e=1-i;return e*e*e*t}function Lu(i,t){const e=1-i;return 3*e*e*i*t}function Iu(i,t){return 3*(1-i)*i*i*t}function Uu(i,t){return i*i*i*t}function Ms(i,t,e,n,s){return Du(i,t)+Lu(i,e)+Iu(i,n)+Uu(i,s)}class Nl extends Mn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ms(t,s.x,o.x,r.x,a.x),Ms(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nu extends Mn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ms(t,s.x,o.x,r.x,a.x),Ms(t,s.y,o.y,r.y,a.y),Ms(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fl extends Mn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fu extends Mn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ol extends Mn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ys(t,s.x,o.x,r.x),ys(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bl extends Mn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ys(t,s.x,o.x,r.x),ys(t,s.y,o.y,r.y),ys(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zl extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(xc(a,c.x,l.x,h.x,f.x),xc(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new bt().fromArray(s))}return this}}var Ao=Object.freeze({__proto__:null,ArcCurve:Au,CatmullRomCurve3:Rs,CubicBezierCurve:Nl,CubicBezierCurve3:Nu,EllipseCurve:Sa,LineCurve:Fl,LineCurve3:Fu,QuadraticBezierCurve:Ol,QuadraticBezierCurve3:Bl,SplineCurve:zl});class Ou extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ao[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ao[s.type]().fromJSON(s))}return this}}class vc extends Ou{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Fl(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Ol(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Nl(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new zl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Sa(t,e,n,s,o,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ea extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new U,h=new bt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ea(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Bt extends _e{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],f=[],u=[],p=[];let g=0;const y=[],m=n/2;let d=0;w(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(p,2));function w(){const _=new U,D=new U;let E=0;const T=(e-t)/n;for(let P=0;P<=o;P++){const S=[],v=P/o,L=v*(e-t)+t;for(let z=0;z<=s;z++){const W=z/s,X=W*c+a,j=Math.sin(X),Q=Math.cos(X);D.x=L*j,D.y=-v*n+m,D.z=L*Q,f.push(D.x,D.y,D.z),_.set(j,T,Q).normalize(),u.push(_.x,_.y,_.z),p.push(W,1-v),S.push(g++)}y.push(S)}for(let P=0;P<s;P++)for(let S=0;S<o;S++){const v=y[S][P],L=y[S+1][P],z=y[S+1][P+1],W=y[S][P+1];(t>0||S!==0)&&(h.push(v,L,W),E+=3),(e>0||S!==o-1)&&(h.push(L,z,W),E+=3)}l.addGroup(d,E,0),d+=E}function M(_){const D=g,E=new bt,T=new U;let P=0;const S=_===!0?t:e,v=_===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,m*v,0),u.push(0,v,0),p.push(.5,.5),g++;const L=g;for(let z=0;z<=s;z++){const X=z/s*c+a,j=Math.cos(X),Q=Math.sin(X);T.x=S*Q,T.y=m*v,T.z=S*j,f.push(T.x,T.y,T.z),u.push(0,v,0),E.x=j*.5+.5,E.y=Q*.5*v+.5,p.push(E.x,E.y),g++}for(let z=0;z<s;z++){const W=D+z,X=L+z;_===!0?h.push(X,X+1,W):h.push(X+1,X,W),P+=3}l.addGroup(d,P,_===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Un extends Bt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Un(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ta extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),h(),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(o.slice(),3)),this.setAttribute("uv",new te(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const M=new U,_=new U,D=new U;for(let E=0;E<e.length;E+=3)p(e[E+0],M),p(e[E+1],_),p(e[E+2],D),c(M,_,D,w)}function c(w,M,_,D){const E=D+1,T=[];for(let P=0;P<=E;P++){T[P]=[];const S=w.clone().lerp(_,P/E),v=M.clone().lerp(_,P/E),L=E-P;for(let z=0;z<=L;z++)z===0&&P===E?T[P][z]=S:T[P][z]=S.clone().lerp(v,z/L)}for(let P=0;P<E;P++)for(let S=0;S<2*(E-P)-1;S++){const v=Math.floor(S/2);S%2===0?(u(T[P][v+1]),u(T[P+1][v]),u(T[P][v])):(u(T[P][v+1]),u(T[P+1][v+1]),u(T[P+1][v]))}}function l(w){const M=new U;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(w),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function h(){const w=new U;for(let M=0;M<o.length;M+=3){w.x=o[M+0],w.y=o[M+1],w.z=o[M+2];const _=m(w)/2/Math.PI+.5,D=d(w)/Math.PI+.5;r.push(_,1-D)}g(),f()}function f(){for(let w=0;w<r.length;w+=6){const M=r[w+0],_=r[w+2],D=r[w+4],E=Math.max(M,_,D),T=Math.min(M,_,D);E>.9&&T<.1&&(M<.2&&(r[w+0]+=1),_<.2&&(r[w+2]+=1),D<.2&&(r[w+4]+=1))}}function u(w){o.push(w.x,w.y,w.z)}function p(w,M){const _=w*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const w=new U,M=new U,_=new U,D=new U,E=new bt,T=new bt,P=new bt;for(let S=0,v=0;S<o.length;S+=9,v+=6){w.set(o[S+0],o[S+1],o[S+2]),M.set(o[S+3],o[S+4],o[S+5]),_.set(o[S+6],o[S+7],o[S+8]),E.set(r[v+0],r[v+1]),T.set(r[v+2],r[v+3]),P.set(r[v+4],r[v+5]),D.copy(w).add(M).add(_).divideScalar(3);const L=m(D);y(E,v+0,w,L),y(T,v+2,M,L),y(P,v+4,_,L)}}function y(w,M,_,D){D<0&&w.x===1&&(r[M]=w.x-1),_.x===0&&_.z===0&&(r[M]=D/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.vertices,t.indices,t.radius,t.details)}}class Vi extends Ta{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vi(t.radius,t.detail)}}class kl extends vc{constructor(t){super(t),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new vc().fromJSON(s))}return this}}const Bu={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Hl(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,f,u,p;if(n&&(o=Vu(i,t,o,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)f=i[g],u=i[g+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return bs(o,r,e,a,c,p,0),r}};function Hl(i,t,e,n,s){let o,r;if(s===td(i,t,e,n)>0)for(o=t;o<e;o+=n)r=yc(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=yc(o,i[o],i[o+1],r);return r&&Lo(r,r.next)&&(Ts(r),r=r.next),r}function gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Lo(e,e.next)||xe(e.prev,e,e.next)===0)){if(Ts(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bs(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Zu(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?ku(i,n,s,o):zu(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Ts(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Hu(gi(i),t,e),bs(i,t,e,n,s,o,2)):r===2&&Gu(i,t,e,n,s,o):bs(gi(i),t,e,n,s,o,1);break}}}function zu(i){const t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,f=a<c?a<l?a:l:c<l?c:l,u=s>o?s>r?s:r:o>r?o:r,p=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&Wi(s,a,o,c,r,l,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ku(i,t,e,n){const s=i.prev,o=i,r=i.next;if(xe(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,u=r.y,p=a<c?a<l?a:l:c<l?c:l,g=h<f?h<u?h:u:f<u?f:u,y=a>c?a>l?a:l:c>l?c:l,m=h>f?h>u?h:u:f>u?f:u,d=ra(p,g,t,e,n),w=ra(y,m,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=d&&_&&_.z<=w;){if(M.x>=p&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Wi(a,h,c,f,l,u,M.x,M.y)&&xe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Wi(a,h,c,f,l,u,_.x,_.y)&&xe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Wi(a,h,c,f,l,u,M.x,M.y)&&xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=w;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Wi(a,h,c,f,l,u,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Hu(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Lo(s,o)&&Gl(s,n,n.next,o)&&Es(s,o)&&Es(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Ts(n),Ts(n.next),n=i=o),n=n.next}while(n!==i);return gi(n)}function Gu(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Ju(r,a)){let c=Vl(r,a);r=gi(r,r.next),c=gi(c,c.next),bs(r,t,e,n,s,o,0),bs(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Vu(i,t,e,n){const s=[];let o,r,a,c,l;for(o=0,r=t.length;o<r;o++)a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=Hl(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Ku(l));for(s.sort(Wu),o=0;o<s.length;o++)e=Xu(s[o],e);return e}function Wu(i,t){return i.x-t.x}function Xu(i,t){const e=Yu(i,t);if(!e)return t;const n=Vl(e,i);return gi(n,n.next),gi(e,e.next)}function Yu(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,f;e=s;do o>=e.x&&e.x>=c&&o!==e.x&&Wi(r<l?o:n,r,c,l,r<l?n:o,r,e.x,e.y)&&(f=Math.abs(r-e.y)/(o-e.x),Es(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&qu(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function qu(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function Zu(i,t,e,n){let s=i;do s.z===0&&(s.z=ra(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ju(s)}function ju(i){let t,e,n,s,o,r,a,c,l=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,l*=2}while(r>1);return i}function ra(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ku(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wi(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Ju(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$u(i,t)&&(Es(i,t)&&Es(t,i)&&Qu(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||Lo(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Lo(i,t){return i.x===t.x&&i.y===t.y}function Gl(i,t,e,n){const s=oo(xe(i,t,e)),o=oo(xe(i,t,n)),r=oo(xe(e,n,i)),a=oo(xe(e,n,t));return!!(s!==o&&r!==a||s===0&&so(i,e,t)||o===0&&so(i,n,t)||r===0&&so(e,i,n)||a===0&&so(e,t,n))}function so(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oo(i){return i>0?1:i<0?-1:0}function $u(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Es(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function Qu(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vl(i,t){const e=new aa(i.i,i.x,i.y),n=new aa(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function yc(i,t,e,n){const s=new aa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ts(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function aa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function td(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class ws{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return ws.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];Mc(t),wc(n,t);let r=t.length;e.forEach(Mc);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,wc(n,e[c]);const a=Bu.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Mc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function wc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ro extends _e{constructor(t=new kl([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:ed;let M,_=!1,D,E,T,P;d&&(M=d.getSpacedPoints(h),_=!0,u=!1,D=d.computeFrenetFrames(h,!1),E=new U,T=new U,P=new U),u||(m=0,p=0,g=0,y=0);const S=a.extractPoints(l);let v=S.shape;const L=S.holes;if(!ws.isClockWise(v)){v=v.reverse();for(let F=0,V=L.length;F<V;F++){const b=L[F];ws.isClockWise(b)&&(L[F]=b.reverse())}}const W=ws.triangulateShape(v,L),X=v;for(let F=0,V=L.length;F<V;F++){const b=L[F];v=v.concat(b)}function j(F,V,b){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(V,b)}const Q=v.length,ot=W.length;function O(F,V,b){let mt,C,lt;const st=F.x-V.x,nt=F.y-V.y,ft=b.x-F.x,A=b.y-F.y,x=st*st+nt*nt,N=st*A-nt*ft;if(Math.abs(N)>Number.EPSILON){const k=Math.sqrt(x),G=Math.sqrt(ft*ft+A*A),K=V.x-nt/k,St=V.y+st/k,Mt=b.x-A/G,Ct=b.y+ft/G,kt=((Mt-K)*A-(Ct-St)*ft)/(st*A-nt*ft);mt=K+st*kt-F.x,C=St+nt*kt-F.y;const ct=mt*mt+C*C;if(ct<=2)return new bt(mt,C);lt=Math.sqrt(ct/2)}else{let k=!1;st>Number.EPSILON?ft>Number.EPSILON&&(k=!0):st<-Number.EPSILON?ft<-Number.EPSILON&&(k=!0):Math.sign(nt)===Math.sign(A)&&(k=!0),k?(mt=-nt,C=st,lt=Math.sqrt(x)):(mt=st,C=nt,lt=Math.sqrt(x/2))}return new bt(mt/lt,C/lt)}const yt=[];for(let F=0,V=X.length,b=V-1,mt=F+1;F<V;F++,b++,mt++)b===V&&(b=0),mt===V&&(mt=0),yt[F]=O(X[F],X[b],X[mt]);const it=[];let rt,dt=yt.concat();for(let F=0,V=L.length;F<V;F++){const b=L[F];rt=[];for(let mt=0,C=b.length,lt=C-1,st=mt+1;mt<C;mt++,lt++,st++)lt===C&&(lt=0),st===C&&(st=0),rt[mt]=O(b[mt],b[lt],b[st]);it.push(rt),dt=dt.concat(rt)}for(let F=0;F<m;F++){const V=F/m,b=p*Math.cos(V*Math.PI/2),mt=g*Math.sin(V*Math.PI/2)+y;for(let C=0,lt=X.length;C<lt;C++){const st=j(X[C],yt[C],mt);q(st.x,st.y,-b)}for(let C=0,lt=L.length;C<lt;C++){const st=L[C];rt=it[C];for(let nt=0,ft=st.length;nt<ft;nt++){const A=j(st[nt],rt[nt],mt);q(A.x,A.y,-b)}}}const Pt=g+y;for(let F=0;F<Q;F++){const V=u?j(v[F],dt[F],Pt):v[F];_?(T.copy(D.normals[0]).multiplyScalar(V.x),E.copy(D.binormals[0]).multiplyScalar(V.y),P.copy(M[0]).add(T).add(E),q(P.x,P.y,P.z)):q(V.x,V.y,0)}for(let F=1;F<=h;F++)for(let V=0;V<Q;V++){const b=u?j(v[V],dt[V],Pt):v[V];_?(T.copy(D.normals[F]).multiplyScalar(b.x),E.copy(D.binormals[F]).multiplyScalar(b.y),P.copy(M[F]).add(T).add(E),q(P.x,P.y,P.z)):q(b.x,b.y,f/h*F)}for(let F=m-1;F>=0;F--){const V=F/m,b=p*Math.cos(V*Math.PI/2),mt=g*Math.sin(V*Math.PI/2)+y;for(let C=0,lt=X.length;C<lt;C++){const st=j(X[C],yt[C],mt);q(st.x,st.y,f+b)}for(let C=0,lt=L.length;C<lt;C++){const st=L[C];rt=it[C];for(let nt=0,ft=st.length;nt<ft;nt++){const A=j(st[nt],rt[nt],mt);_?q(A.x,A.y+M[h-1].y,M[h-1].x+b):q(A.x,A.y,f+b)}}}J(),tt();function J(){const F=s.length/3;if(u){let V=0,b=Q*V;for(let mt=0;mt<ot;mt++){const C=W[mt];gt(C[2]+b,C[1]+b,C[0]+b)}V=h+m*2,b=Q*V;for(let mt=0;mt<ot;mt++){const C=W[mt];gt(C[0]+b,C[1]+b,C[2]+b)}}else{for(let V=0;V<ot;V++){const b=W[V];gt(b[2],b[1],b[0])}for(let V=0;V<ot;V++){const b=W[V];gt(b[0]+Q*h,b[1]+Q*h,b[2]+Q*h)}}n.addGroup(F,s.length/3-F,0)}function tt(){const F=s.length/3;let V=0;H(X,V),V+=X.length;for(let b=0,mt=L.length;b<mt;b++){const C=L[b];H(C,V),V+=C.length}n.addGroup(F,s.length/3-F,1)}function H(F,V){let b=F.length;for(;--b>=0;){const mt=b;let C=b-1;C<0&&(C=F.length-1);for(let lt=0,st=h+m*2;lt<st;lt++){const nt=Q*lt,ft=Q*(lt+1),A=V+mt+nt,x=V+C+nt,N=V+C+ft,k=V+mt+ft;vt(A,x,N,k)}}}function q(F,V,b){c.push(F),c.push(V),c.push(b)}function gt(F,V,b){wt(F),wt(V),wt(b);const mt=s.length/3,C=w.generateTopUV(n,s,mt-3,mt-2,mt-1);B(C[0]),B(C[1]),B(C[2])}function vt(F,V,b,mt){wt(F),wt(V),wt(mt),wt(V),wt(b),wt(mt);const C=s.length/3,lt=w.generateSideWallUV(n,s,C-6,C-3,C-2,C-1);B(lt[0]),B(lt[1]),B(lt[3]),B(lt[1]),B(lt[2]),B(lt[3])}function wt(F){s.push(c[F*3+0]),s.push(c[F*3+1]),s.push(c[F*3+2])}function B(F){o.push(F.x),o.push(F.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return nd(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ao[s.type]().fromJSON(s)),new Ro(n,t.options)}}const ed={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new bt(o,r),new bt(a,c),new bt(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],y=t[o*3],m=t[o*3+1],d=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new bt(r,1-c),new bt(l,1-f),new bt(u,1-g),new bt(y,1-d)]:[new bt(a,1-c),new bt(h,1-f),new bt(p,1-g),new bt(m,1-d)]}};function nd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class on extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,p=[],g=[],y=[],m=[];for(let d=0;d<h;d++){const w=d*u-r;for(let M=0;M<l;M++){const _=M*f-o;g.push(_,-w,0),y.push(0,0,1),m.push(M/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let w=0;w<a;w++){const M=w+l*d,_=w+l*(d+1),D=w+1+l*(d+1),E=w+1+l*d;p.push(M,_,E),p.push(_,D,E)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.widthSegments,t.heightSegments)}}class Aa extends _e{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const u=(e-t)/s,p=new U,g=new bt;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){const d=o+m/n*r;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let y=0;y<s;y++){const m=y*(n+1);for(let d=0;d<n;d++){const w=d+m,M=w,_=w+n+1,D=w+n+2,E=w+1;a.push(M,_,E),a.push(_,D,E)}}this.setIndex(a),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Aa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Me extends _e{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],f=new U,u=new U,p=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){const w=[],M=d/n;let _=0;d===0&&r===0?_=.5/e:d===n&&c===Math.PI&&(_=-.5/e);for(let D=0;D<=e;D++){const E=D/e;f.x=-t*Math.cos(s+E*o)*Math.sin(r+M*a),f.y=t*Math.cos(r+M*a),f.z=t*Math.sin(s+E*o)*Math.sin(r+M*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(E+_,1-M),w.push(l++)}h.push(w)}for(let d=0;d<n;d++)for(let w=0;w<e;w++){const M=h[d][w+1],_=h[d][w],D=h[d+1][w],E=h[d+1][w+1];(d!==0||r>0)&&p.push(M,_,E),(d!==n-1||c<Math.PI)&&p.push(_,D,E)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class is extends _e{constructor(t=new Bl(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new U,c=new U,l=new bt;let h=new U;const f=[],u=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(p,2));function y(){for(let M=0;M<e;M++)m(M);m(o===!1?e:0),w(),d()}function m(M){h=t.getPointAt(M/e,h);const _=r.normals[M],D=r.binormals[M];for(let E=0;E<=s;E++){const T=E/s*Math.PI*2,P=Math.sin(T),S=-Math.cos(T);c.x=S*_.x+P*D.x,c.y=S*_.y+P*D.y,c.z=S*_.z+P*D.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){const D=(s+1)*(M-1)+(_-1),E=(s+1)*M+(_-1),T=(s+1)*M+_,P=(s+1)*(M-1)+_;g.push(D,E,P),g.push(E,T,P)}}function w(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)l.x=M/e,l.y=_/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new is(new Ao[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ut extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ra extends ut{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class id extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sd extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ca extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class od extends Ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const lr=new le,Sc=new U,bc=new U;class Wl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wa,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Sc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sc),bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bc),e.updateMatrixWorld(),lr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ec=new le,_s=new U,hr=new U;class rd extends Wl{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),hr.copy(n.position),hr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hr),n.updateMatrixWorld(),s.makeTranslation(-_s.x,-_s.y,-_s.z),Ec.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec)}}class ca extends Ca{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Xl extends Al{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ad extends Wl{constructor(){super(new Xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tc extends Ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new ad}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class cd extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ld{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ac(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ac();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ac(){return performance.now()}class Rc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class hd extends _i{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Cc(i,t,e,n){const s=ud(n);switch(e){case ul:return i*t;case fl:return i*t;case pl:return i*t*2;case _a:return i*t/s.components*s.byteLength;case xa:return i*t/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case va:return i*t*2/s.components*s.byteLength;case dl:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case ya:return i*t*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case go:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lr:case Ur:return Math.max(i,16)*Math.max(t,8)/4;case Dr:case Ir:return Math.max(i,8)*Math.max(t,8)/2;case Nr:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xo:case $r:case Qr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gl:case ta:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ea:case na:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ud(i){switch(i){case Nn:case cl:return{byteLength:1,components:1};case Ss:case ll:case As:return{byteLength:2,components:1};case ma:case ga:return{byteLength:2,components:4};case fi:case pa:case xn:return{byteLength:4,components:1};case hl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yl(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function dd(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){const g=f[u],y=f[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,f[u]=y)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){const y=f[p];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pd=`#ifdef USE_ALPHAHASH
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
#endif`,md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Md=`#ifdef USE_BATCHING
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
#endif`,wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Td=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fd=`#define PI 3.141592653589793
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
} // validated`,Od=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bd=`vec3 transformedNormal = objectNormal;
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
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tf=`#ifdef USE_GRADIENTMAP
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
}`,ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,of=`uniform bool receiveShadow;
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
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uf=`PhysicalMaterial material;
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
#endif`,df=`struct PhysicalMaterial {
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
}`,ff=`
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
#endif`,pf=`#if defined( RE_IndirectDiffuse )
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_f=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sf=`#if defined( USE_POINTS_UV )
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
#endif`,bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Af=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cf=`#ifdef USE_MORPHTARGETS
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
#endif`,Pf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ff=`#ifdef USE_NORMALMAP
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
#endif`,Of=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$f=`float getShadowMask() {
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
}`,Qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pp=`uniform sampler2D t2D;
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`#include <common>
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
}`,yp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Mp=`#define DISTANCE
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
}`,wp=`#define DISTANCE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`uniform float scale;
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Cp=`#define LAMBERT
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
}`,Pp=`#define LAMBERT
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
}`,Dp=`#define MATCAP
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
}`,Lp=`#define MATCAP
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
}`,Ip=`#define NORMAL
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
}`,Up=`#define NORMAL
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
}`,Np=`#define PHONG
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
}`,Fp=`#define PHONG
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
}`,Op=`#define STANDARD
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
}`,Bp=`#define STANDARD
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
}`,zp=`#define TOON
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
}`,kp=`#define TOON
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
}`,Hp=`uniform float size;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Wp=`uniform vec3 color;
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
}`,Xp=`uniform float rotation;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:fd,alphahash_pars_fragment:pd,alphamap_fragment:md,alphamap_pars_fragment:gd,alphatest_fragment:_d,alphatest_pars_fragment:xd,aomap_fragment:vd,aomap_pars_fragment:yd,batching_pars_vertex:Md,batching_vertex:wd,begin_vertex:Sd,beginnormal_vertex:bd,bsdfs:Ed,iridescence_fragment:Td,bumpmap_pars_fragment:Ad,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Dd,color_fragment:Ld,color_pars_fragment:Id,color_pars_vertex:Ud,color_vertex:Nd,common:Fd,cube_uv_reflection_fragment:Od,defaultnormal_vertex:Bd,displacementmap_pars_vertex:zd,displacementmap_vertex:kd,emissivemap_fragment:Hd,emissivemap_pars_fragment:Gd,colorspace_fragment:Vd,colorspace_pars_fragment:Wd,envmap_fragment:Xd,envmap_common_pars_fragment:Yd,envmap_pars_fragment:qd,envmap_pars_vertex:Zd,envmap_physical_pars_fragment:rf,envmap_vertex:jd,fog_vertex:Kd,fog_pars_vertex:Jd,fog_fragment:$d,fog_pars_fragment:Qd,gradientmap_pars_fragment:tf,lightmap_pars_fragment:ef,lights_lambert_fragment:nf,lights_lambert_pars_fragment:sf,lights_pars_begin:of,lights_toon_fragment:af,lights_toon_pars_fragment:cf,lights_phong_fragment:lf,lights_phong_pars_fragment:hf,lights_physical_fragment:uf,lights_physical_pars_fragment:df,lights_fragment_begin:ff,lights_fragment_maps:pf,lights_fragment_end:mf,logdepthbuf_fragment:gf,logdepthbuf_pars_fragment:_f,logdepthbuf_pars_vertex:xf,logdepthbuf_vertex:vf,map_fragment:yf,map_pars_fragment:Mf,map_particle_fragment:wf,map_particle_pars_fragment:Sf,metalnessmap_fragment:bf,metalnessmap_pars_fragment:Ef,morphinstance_vertex:Tf,morphcolor_vertex:Af,morphnormal_vertex:Rf,morphtarget_pars_vertex:Cf,morphtarget_vertex:Pf,normal_fragment_begin:Df,normal_fragment_maps:Lf,normal_pars_fragment:If,normal_pars_vertex:Uf,normal_vertex:Nf,normalmap_pars_fragment:Ff,clearcoat_normal_fragment_begin:Of,clearcoat_normal_fragment_maps:Bf,clearcoat_pars_fragment:zf,iridescence_pars_fragment:kf,opaque_fragment:Hf,packing:Gf,premultiplied_alpha_fragment:Vf,project_vertex:Wf,dithering_fragment:Xf,dithering_pars_fragment:Yf,roughnessmap_fragment:qf,roughnessmap_pars_fragment:Zf,shadowmap_pars_fragment:jf,shadowmap_pars_vertex:Kf,shadowmap_vertex:Jf,shadowmask_pars_fragment:$f,skinbase_vertex:Qf,skinning_pars_vertex:tp,skinning_vertex:ep,skinnormal_vertex:np,specularmap_fragment:ip,specularmap_pars_fragment:sp,tonemapping_fragment:op,tonemapping_pars_fragment:rp,transmission_fragment:ap,transmission_pars_fragment:cp,uv_pars_fragment:lp,uv_pars_vertex:hp,uv_vertex:up,worldpos_vertex:dp,background_vert:fp,background_frag:pp,backgroundCube_vert:mp,backgroundCube_frag:gp,cube_vert:_p,cube_frag:xp,depth_vert:vp,depth_frag:yp,distanceRGBA_vert:Mp,distanceRGBA_frag:wp,equirect_vert:Sp,equirect_frag:bp,linedashed_vert:Ep,linedashed_frag:Tp,meshbasic_vert:Ap,meshbasic_frag:Rp,meshlambert_vert:Cp,meshlambert_frag:Pp,meshmatcap_vert:Dp,meshmatcap_frag:Lp,meshnormal_vert:Ip,meshnormal_frag:Up,meshphong_vert:Np,meshphong_frag:Fp,meshphysical_vert:Op,meshphysical_frag:Bp,meshtoon_vert:zp,meshtoon_frag:kp,points_vert:Hp,points_frag:Gp,shadow_vert:Vp,shadow_frag:Wp,sprite_vert:Xp,sprite_frag:Yp},Ut={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},mn={basic:{uniforms:Ge([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ge([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ft(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ge([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ge([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ge([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ft(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ge([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ge([Ut.points,Ut.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ge([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ge([Ut.common,Ut.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ge([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ge([Ut.sprite,Ut.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ge([Ut.common,Ut.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ge([Ut.lights,Ut.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};mn.physical={uniforms:Ge([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const ro={r:0,b:0,g:0},ii=new vn,qp=new le;function Zp(i,t,e,n,s,o,r){const a=new Ft(0);let c=o===!0?0:1,l,h,f=null,u=0,p=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function y(M){let _=!1;const D=g(M);D===null?d(a,c):D&&D.isColor&&(d(D,1),_=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){const D=g(_);D&&(D.isCubeTexture||D.mapping===Po)?(h===void 0&&(h=new I(new et(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:ns(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ii.copy(_.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(ii)),h.material.toneMapped=oe.getTransfer(D.colorSpace)!==ue,(f!==D||u!==D.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=D,u=D.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new I(new on(2,2),new yn({name:"BackgroundMaterial",uniforms:ns(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=oe.getTransfer(D.colorSpace)!==ue,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||u!==D.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=D,u=D.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,_){M.getRGB(ro,Tl(i)),n.buffers.color.setClear(ro.r,ro.g,ro.b,_,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(a,c)},render:y,addToRenderList:m,dispose:w}}function jp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(v,L,z,W,X){let j=!1;const Q=f(W,z,L);o!==Q&&(o=Q,l(o.object)),j=p(v,W,z,X),j&&g(v,W,z,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,_(v,L,z,W),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,L,z){const W=z.wireframe===!0;let X=n[v.id];X===void 0&&(X={},n[v.id]=X);let j=X[L.id];j===void 0&&(j={},X[L.id]=j);let Q=j[W];return Q===void 0&&(Q=u(c()),j[W]=Q),Q}function u(v){const L=[],z=[],W=[];for(let X=0;X<e;X++)L[X]=0,z[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:W,object:v,attributes:{},index:null}}function p(v,L,z,W){const X=o.attributes,j=L.attributes;let Q=0;const ot=z.getAttributes();for(const O in ot)if(ot[O].location>=0){const it=X[O];let rt=j[O];if(rt===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(rt=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(rt=v.instanceColor)),it===void 0||it.attribute!==rt||rt&&it.data!==rt.data)return!0;Q++}return o.attributesNum!==Q||o.index!==W}function g(v,L,z,W){const X={},j=L.attributes;let Q=0;const ot=z.getAttributes();for(const O in ot)if(ot[O].location>=0){let it=j[O];it===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(it=v.instanceColor));const rt={};rt.attribute=it,it&&it.data&&(rt.data=it.data),X[O]=rt,Q++}o.attributes=X,o.attributesNum=Q,o.index=W}function y(){const v=o.newAttributes;for(let L=0,z=v.length;L<z;L++)v[L]=0}function m(v){d(v,0)}function d(v,L){const z=o.newAttributes,W=o.enabledAttributes,X=o.attributeDivisors;z[v]=1,W[v]===0&&(i.enableVertexAttribArray(v),W[v]=1),X[v]!==L&&(i.vertexAttribDivisor(v,L),X[v]=L)}function w(){const v=o.newAttributes,L=o.enabledAttributes;for(let z=0,W=L.length;z<W;z++)L[z]!==v[z]&&(i.disableVertexAttribArray(z),L[z]=0)}function M(v,L,z,W,X,j,Q){Q===!0?i.vertexAttribIPointer(v,L,z,X,j):i.vertexAttribPointer(v,L,z,W,X,j)}function _(v,L,z,W){y();const X=W.attributes,j=z.getAttributes(),Q=L.defaultAttributeValues;for(const ot in j){const O=j[ot];if(O.location>=0){let yt=X[ot];if(yt===void 0&&(ot==="instanceMatrix"&&v.instanceMatrix&&(yt=v.instanceMatrix),ot==="instanceColor"&&v.instanceColor&&(yt=v.instanceColor)),yt!==void 0){const it=yt.normalized,rt=yt.itemSize,dt=t.get(yt);if(dt===void 0)continue;const Pt=dt.buffer,J=dt.type,tt=dt.bytesPerElement,H=J===i.INT||J===i.UNSIGNED_INT||yt.gpuType===pa;if(yt.isInterleavedBufferAttribute){const q=yt.data,gt=q.stride,vt=yt.offset;if(q.isInstancedInterleavedBuffer){for(let wt=0;wt<O.locationSize;wt++)d(O.location+wt,q.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let wt=0;wt<O.locationSize;wt++)m(O.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let wt=0;wt<O.locationSize;wt++)M(O.location+wt,rt/O.locationSize,J,it,gt*tt,(vt+rt/O.locationSize*wt)*tt,H)}else{if(yt.isInstancedBufferAttribute){for(let q=0;q<O.locationSize;q++)d(O.location+q,yt.meshPerAttribute);v.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let q=0;q<O.locationSize;q++)m(O.location+q);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let q=0;q<O.locationSize;q++)M(O.location+q,rt/O.locationSize,J,it,rt*tt,rt/O.locationSize*q*tt,H)}}else if(Q!==void 0){const it=Q[ot];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(O.location,it);break;case 3:i.vertexAttrib3fv(O.location,it);break;case 4:i.vertexAttrib4fv(O.location,it);break;default:i.vertexAttrib1fv(O.location,it)}}}}w()}function D(){P();for(const v in n){const L=n[v];for(const z in L){const W=L[z];for(const X in W)h(W[X].object),delete W[X];delete L[z]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;const L=n[v.id];for(const z in L){const W=L[z];for(const X in W)h(W[X].object),delete W[X];delete L[z]}delete n[v.id]}function T(v){for(const L in n){const z=n[L];if(z[v.id]===void 0)continue;const W=z[v.id];for(const X in W)h(W[X].object),delete W[X];delete z[v.id]}}function P(){S(),r=!0,o!==s&&(o=s,l(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function Kp(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,n,1)}function c(l,h,f,u){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)r(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let y=0;y<f;y++)g+=h[y]*u[y];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Jp(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const P=T===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Nn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==xn&&!P)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:D,maxSamples:E}}function $p(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Gn,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){const g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||o&&!m)o?h(null):l();else{const w=o?0:n,M=w*4;let _=d.clippingState||null;c.value=_,_=h(g,u,M,p);for(let D=0;D!==M;++D)_[D]=e[D];d.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){const y=f!==null?f.length:0;let m=null;if(y!==0){if(m=c.value,g!==!0||m===null){const d=p+y*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,_=p;M!==y;++M,_+=4)r.copy(f[M]).applyMatrix4(w,a),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Qp(i){let t=new WeakMap;function e(r,a){return a===Rr?r.mapping=Ji:a===Cr&&(r.mapping=$i),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Rr||a===Cr)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new _u(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Xi=4,Pc=[.125,.215,.35,.446,.526,.582],ci=20,ur=new Xl,Dc=new Ft;let dr=null,fr=0,pr=0,mr=!1;const oi=(1+Math.sqrt(5))/2,zi=1/oi,Lc=[new U(-oi,zi,0),new U(oi,zi,0),new U(-zi,0,oi),new U(zi,0,oi),new U(0,oi,-zi),new U(0,oi,zi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class la{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){dr=this._renderer.getRenderTarget(),fr=this._renderer.getActiveCubeFace(),pr=this._renderer.getActiveMipmapLevel(),mr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dr,fr,pr),this._renderer.xr.enabled=mr,t.scissorTest=!1,ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===$i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dr=this._renderer.getRenderTarget(),fr=this._renderer.getActiveCubeFace(),pr=this._renderer.getActiveMipmapLevel(),mr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:As,format:fn,colorSpace:es,depthBuffer:!1},s=Ic(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ic(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t0(o)),this._blurMaterial=e0(o,t,e)}return s}_compileMaterial(t){const e=new I(this._lodPlanes[0],t);this._renderer.compile(e,ur)}_sceneToCubeUV(t,e,n,s){const a=new Je(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Dc),h.toneMapping=qn,h.autoClear=!1;const p=new sn({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new I(new et,p);let y=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(Dc),y=!0);for(let d=0;d<6;d++){const w=d%3;w===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):w===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const M=this._cubeSize;ao(s,w*M,d>2?M:0,M,M),h.setRenderTarget(s),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ji||t.mapping===$i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uc());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new I(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;ao(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,ur)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Lc[(s-o-1)%Lc.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new I(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*ci-1),y=o/g,m=isFinite(o)?1+Math.floor(h*y):ci;m>ci&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);const d=[];let w=0;for(let T=0;T<ci;++T){const P=T/y,S=Math.exp(-P*P/2);d.push(S),T===0?w+=S:T<m&&(w+=2*S)}for(let T=0;T<d.length;T++)d[T]=d[T]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;const _=this._sizeLods[s],D=3*_*(s>M-Xi?s-M+Xi:0),E=4*(this._cubeSize-_);ao(e,D,E,3*_,2*_),c.setRenderTarget(e),c.render(f,ur)}}function t0(i){const t=[],e=[],n=[];let s=i;const o=i-Xi+1+Pc.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Xi?c=Pc[r-i+Xi-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,y=3,m=2,d=1,w=new Float32Array(y*g*p),M=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let E=0;E<p;E++){const T=E%3*2/3-1,P=E>2?0:-1,S=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];w.set(S,y*g*E),M.set(u,m*g*E);const v=[E,E,E,E,E,E];_.set(v,d*g*E)}const D=new _e;D.setAttribute("position",new Xe(w,y)),D.setAttribute("uv",new Xe(M,m)),D.setAttribute("faceIndex",new Xe(_,d)),t.push(D),s>Xi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ic(i,t,e){const n=new pi(i,t,e);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ao(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function e0(i,t,e){const n=new Float32Array(ci),s=new U(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pa(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Uc(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pa(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Nc(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Pa(){return`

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
	`}function n0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Rr||c===Cr,h=c===Ji||c===$i;if(l||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new la(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new la(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function i0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Hi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function s0(i,t,e,n){const s={},o=new WeakMap;function r(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete s[u.id];const p=o.get(u);p&&(t.remove(p),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const p in u)t.update(u[p],i.ARRAY_BUFFER)}function l(f){const u=[],p=f.index,g=f.attributes.position;let y=0;if(p!==null){const w=p.array;y=p.version;for(let M=0,_=w.length;M<_;M+=3){const D=w[M+0],E=w[M+1],T=w[M+2];u.push(D,E,E,T,T,D)}}else if(g!==void 0){const w=g.array;y=g.version;for(let M=0,_=w.length/3-1;M<_;M+=3){const D=M+0,E=M+1,T=M+2;u.push(D,E,E,T,T,D)}}else return;const m=new(vl(u)?El:bl)(u,1);m.version=y;const d=o.get(f);d&&t.remove(d),o.set(f,m)}function h(f){const u=o.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function o0(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,p){i.drawElements(n,p,o,u*r),e.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,o,u*r,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function f(u,p,g,y){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/r,p[d],y[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,o,u,0,y,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*y[w];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function r0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function a0(i,t,e){const n=new WeakMap,s=new pe;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let v=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var p=v;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),y===!0&&(_=2),m===!0&&(_=3);let D=a.attributes.position.count*_,E=1;D>t.maxTextureSize&&(E=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const T=new Float32Array(D*E*4*f),P=new Ml(T,D,E,f);P.type=xn,P.needsUpdate=!0;const S=_*4;for(let L=0;L<f;L++){const z=d[L],W=w[L],X=M[L],j=D*E*4*L;for(let Q=0;Q<z.count;Q++){const ot=Q*S;g===!0&&(s.fromBufferAttribute(z,Q),T[j+ot+0]=s.x,T[j+ot+1]=s.y,T[j+ot+2]=s.z,T[j+ot+3]=0),y===!0&&(s.fromBufferAttribute(W,Q),T[j+ot+4]=s.x,T[j+ot+5]=s.y,T[j+ot+6]=s.z,T[j+ot+7]=0),m===!0&&(s.fromBufferAttribute(X,Q),T[j+ot+8]=s.x,T[j+ot+9]=s.y,T[j+ot+10]=s.z,T[j+ot+11]=X.itemSize===4?s.w:1)}}u={count:f,texture:P,size:new bt(D,E)},n.set(a,u),a.addEventListener("dispose",v)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const y=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function c0(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const ql=new ze,Fc=new Ul(1,1),Zl=new Ml,jl=new eu,Kl=new Rl,Oc=[],Bc=[],zc=new Float32Array(16),kc=new Float32Array(9),Hc=new Float32Array(4);function ss(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Oc[s];if(o===void 0&&(o=new Float32Array(s),Oc[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Io(i,t){let e=Bc[t];e===void 0&&(e=new Int32Array(t),Bc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function u0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function d0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function f0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Hc.set(n),i.uniformMatrix2fv(this.addr,!1,Hc),Ce(e,n)}}function p0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;kc.set(n),i.uniformMatrix3fv(this.addr,!1,kc),Ce(e,n)}}function m0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;zc.set(n),i.uniformMatrix4fv(this.addr,!1,zc),Ce(e,n)}}function g0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function x0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function v0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function y0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function w0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function b0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Fc.compareFunction=xl,o=Fc):o=ql,e.setTexture2D(t||o,s)}function E0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jl,s)}function T0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Kl,s)}function A0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zl,s)}function R0(i){switch(i){case 5126:return l0;case 35664:return h0;case 35665:return u0;case 35666:return d0;case 35674:return f0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return _0;case 35668:case 35672:return x0;case 35669:case 35673:return v0;case 5125:return y0;case 36294:return M0;case 36295:return w0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return A0}}function C0(i,t){i.uniform1fv(this.addr,t)}function P0(i,t){const e=ss(t,this.size,2);i.uniform2fv(this.addr,e)}function D0(i,t){const e=ss(t,this.size,3);i.uniform3fv(this.addr,e)}function L0(i,t){const e=ss(t,this.size,4);i.uniform4fv(this.addr,e)}function I0(i,t){const e=ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U0(i,t){const e=ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N0(i,t){const e=ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F0(i,t){i.uniform1iv(this.addr,t)}function O0(i,t){i.uniform2iv(this.addr,t)}function B0(i,t){i.uniform3iv(this.addr,t)}function z0(i,t){i.uniform4iv(this.addr,t)}function k0(i,t){i.uniform1uiv(this.addr,t)}function H0(i,t){i.uniform2uiv(this.addr,t)}function G0(i,t){i.uniform3uiv(this.addr,t)}function V0(i,t){i.uniform4uiv(this.addr,t)}function W0(i,t,e){const n=this.cache,s=t.length,o=Io(e,s);Re(n,o)||(i.uniform1iv(this.addr,o),Ce(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||ql,o[r])}function X0(i,t,e){const n=this.cache,s=t.length,o=Io(e,s);Re(n,o)||(i.uniform1iv(this.addr,o),Ce(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||jl,o[r])}function Y0(i,t,e){const n=this.cache,s=t.length,o=Io(e,s);Re(n,o)||(i.uniform1iv(this.addr,o),Ce(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Kl,o[r])}function q0(i,t,e){const n=this.cache,s=t.length,o=Io(e,s);Re(n,o)||(i.uniform1iv(this.addr,o),Ce(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Zl,o[r])}function Z0(i){switch(i){case 5126:return C0;case 35664:return P0;case 35665:return D0;case 35666:return L0;case 35674:return I0;case 35675:return U0;case 35676:return N0;case 5124:case 35670:return F0;case 35667:case 35671:return O0;case 35668:case 35672:return B0;case 35669:case 35673:return z0;case 5125:return k0;case 36294:return H0;case 36295:return G0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return q0}}class j0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=R0(e.type)}}class K0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z0(e.type)}}class J0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const gr=/(\w+)(\])?(\[|\.)?/g;function Gc(i,t){i.seq.push(t),i.map[t.id]=t}function $0(i,t,e){const n=i.name,s=n.length;for(gr.lastIndex=0;;){const o=gr.exec(n),r=gr.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Gc(e,l===void 0?new j0(a,i,t):new K0(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new J0(a),Gc(e,f)),e=f}}}class yo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);$0(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Vc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Q0=37297;let tm=0;function em(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Wc=new Kt;function nm(i){oe._getMatrix(Wc,oe.workingColorSpace,i);const t=`mat3( ${Wc.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Mo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+em(i.getShaderSource(t),r)}else return s}function im(i,t){const e=nm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sm(i,t){let e;switch(t){case Ah:e="Linear";break;case Rh:e="Reinhard";break;case Ch:e="Cineon";break;case rl:e="ACESFilmic";break;case Dh:e="AgX";break;case Lh:e="Neutral";break;case Ph:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const co=new U;function om(){oe.getLuminanceCoefficients(co);const i=co.x.toFixed(4),t=co.y.toFixed(4),e=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function am(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function vs(i){return i!==""}function Yc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ha(i){return i.replace(lm,um)}const hm=new Map;function um(i,t){let e=$t[t];if(e===void 0){const n=hm.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ha(e)}const dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(i){return i.replace(dm,fm)}function fm(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function jc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function pm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===il?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function mm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ji:case $i:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $i:t="ENVMAP_MODE_REFRACTION";break}return t}function _m(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ol:t="ENVMAP_BLENDING_MULTIPLY";break;case Eh:t="ENVMAP_BLENDING_MIX";break;case Th:t="ENVMAP_BLENDING_ADD";break}return t}function xm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vm(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=pm(e),l=mm(e),h=gm(e),f=_m(e),u=xm(e),p=rm(e),g=am(o),y=s.createProgram();let m,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),d.length>0&&(d+=`
`)):(m=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),d=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?$t.tonemapping_pars_fragment:"",e.toneMapping!==qn?sm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,im("linearToOutputTexel",e.outputColorSpace),om(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),r=ha(r),r=Yc(r,e),r=qc(r,e),a=ha(a),a=Yc(a,e),a=qc(a,e),r=Zc(r),a=Zc(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Va?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=w+m+r,_=w+d+a,D=Vc(s,s.VERTEX_SHADER,M),E=Vc(s,s.FRAGMENT_SHADER,_);s.attachShader(y,D),s.attachShader(y,E),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(L){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(y).trim(),W=s.getShaderInfoLog(D).trim(),X=s.getShaderInfoLog(E).trim();let j=!0,Q=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,D,E);else{const ot=Xc(s,D,"vertex"),O=Xc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+ot+`
`+O)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(W===""||X==="")&&(Q=!1);Q&&(L.diagnostics={runnable:j,programLog:z,vertexShader:{log:W,prefix:m},fragmentShader:{log:X,prefix:d}})}s.deleteShader(D),s.deleteShader(E),P=new yo(s,y),S=cm(s,y)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,Q0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tm++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=D,this.fragmentShader=E,this}let ym=0;class Mm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new wm(t),e.set(t,n)),n}}class wm{constructor(t){this.id=ym++,this.code=t,this.usedTimes=0}}function Sm(i,t,e,n,s,o,r){const a=new wl,c=new Mm,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,v,L,z,W){const X=z.fog,j=W.geometry,Q=S.isMeshStandardMaterial?z.environment:null,ot=(S.isMeshStandardMaterial?e:t).get(S.envMap||Q),O=ot&&ot.mapping===Po?ot.image.height:null,yt=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const it=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,rt=it!==void 0?it.length:0;let dt=0;j.morphAttributes.position!==void 0&&(dt=1),j.morphAttributes.normal!==void 0&&(dt=2),j.morphAttributes.color!==void 0&&(dt=3);let Pt,J,tt,H;if(yt){const he=mn[yt];Pt=he.vertexShader,J=he.fragmentShader}else Pt=S.vertexShader,J=S.fragmentShader,c.update(S),tt=c.getVertexShaderID(S),H=c.getFragmentShaderID(S);const q=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),vt=W.isInstancedMesh===!0,wt=W.isBatchedMesh===!0,B=!!S.map,F=!!S.matcap,V=!!ot,b=!!S.aoMap,mt=!!S.lightMap,C=!!S.bumpMap,lt=!!S.normalMap,st=!!S.displacementMap,nt=!!S.emissiveMap,ft=!!S.metalnessMap,A=!!S.roughnessMap,x=S.anisotropy>0,N=S.clearcoat>0,k=S.dispersion>0,G=S.iridescence>0,K=S.sheen>0,St=S.transmission>0,Mt=x&&!!S.anisotropyMap,Ct=N&&!!S.clearcoatMap,kt=N&&!!S.clearcoatNormalMap,ct=N&&!!S.clearcoatRoughnessMap,xt=G&&!!S.iridescenceMap,Rt=G&&!!S.iridescenceThicknessMap,At=K&&!!S.sheenColorMap,Tt=K&&!!S.sheenRoughnessMap,Wt=!!S.specularMap,Ht=!!S.specularColorMap,Jt=!!S.specularIntensityMap,Y=St&&!!S.transmissionMap,Dt=St&&!!S.thicknessMap,pt=!!S.gradientMap,_t=!!S.alphaMap,Lt=S.alphaTest>0,It=!!S.alphaHash,Yt=!!S.extensions;let me=qn;S.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(me=i.toneMapping);const Ue={shaderID:yt,shaderType:S.type,shaderName:S.name,vertexShader:Pt,fragmentShader:J,defines:S.defines,customVertexShaderID:tt,customFragmentShaderID:H,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:wt,batchingColor:wt&&W._colorsTexture!==null,instancing:vt,instancingColor:vt&&W.instanceColor!==null,instancingMorph:vt&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:es,alphaToCoverage:!!S.alphaToCoverage,map:B,matcap:F,envMap:V,envMapMode:V&&ot.mapping,envMapCubeUVHeight:O,aoMap:b,lightMap:mt,bumpMap:C,normalMap:lt,displacementMap:u&&st,emissiveMap:nt,normalMapObjectSpace:lt&&S.normalMapType===Fh,normalMapTangentSpace:lt&&S.normalMapType===_l,metalnessMap:ft,roughnessMap:A,anisotropy:x,anisotropyMap:Mt,clearcoat:N,clearcoatMap:Ct,clearcoatNormalMap:kt,clearcoatRoughnessMap:ct,dispersion:k,iridescence:G,iridescenceMap:xt,iridescenceThicknessMap:Rt,sheen:K,sheenColorMap:At,sheenRoughnessMap:Tt,specularMap:Wt,specularColorMap:Ht,specularIntensityMap:Jt,transmission:St,transmissionMap:Y,thicknessMap:Dt,gradientMap:pt,opaque:S.transparent===!1&&S.blending===qi&&S.alphaToCoverage===!1,alphaMap:_t,alphaTest:Lt,alphaHash:It,combine:S.combine,mapUv:B&&y(S.map.channel),aoMapUv:b&&y(S.aoMap.channel),lightMapUv:mt&&y(S.lightMap.channel),bumpMapUv:C&&y(S.bumpMap.channel),normalMapUv:lt&&y(S.normalMap.channel),displacementMapUv:st&&y(S.displacementMap.channel),emissiveMapUv:nt&&y(S.emissiveMap.channel),metalnessMapUv:ft&&y(S.metalnessMap.channel),roughnessMapUv:A&&y(S.roughnessMap.channel),anisotropyMapUv:Mt&&y(S.anisotropyMap.channel),clearcoatMapUv:Ct&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:kt&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:At&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&y(S.sheenRoughnessMap.channel),specularMapUv:Wt&&y(S.specularMap.channel),specularColorMapUv:Ht&&y(S.specularColorMap.channel),specularIntensityMapUv:Jt&&y(S.specularIntensityMap.channel),transmissionMapUv:Y&&y(S.transmissionMap.channel),thicknessMapUv:Dt&&y(S.thicknessMap.channel),alphaMapUv:_t&&y(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(lt||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!j.attributes.uv&&(B||_t),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:gt,skinning:W.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:dt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:B&&S.map.isVideoTexture===!0&&oe.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:nt&&S.emissiveMap.isVideoTexture===!0&&oe.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Oe,flipSided:S.side===Be,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Yt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&S.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function d(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)v.push(L),v.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(w(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function w(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const v=g[S.type];let L;if(v){const z=mn[v];L=fu.clone(z.uniforms)}else L=S.uniforms;return L}function D(S,v){let L;for(let z=0,W=h.length;z<W;z++){const X=h[z];if(X.cacheKey===v){L=X,++L.usedTimes;break}}return L===void 0&&(L=new vm(i,v,S,o),h.push(L)),L}function E(S){if(--S.usedTimes===0){const v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:D,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:P}}function bm(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Em(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jc(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(f,u,p,g,y,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:y,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=y,d.group=m),t++,d}function a(f,u,p,g,y,m){const d=r(f,u,p,g,y,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(f,u,p,g,y,m){const d=r(f,u,p,g,y,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||Em),n.length>1&&n.sort(u||Kc),s.length>1&&s.sort(u||Kc)}function h(){for(let f=t,u=i.length;f<u;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function Tm(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Jc,i.set(n,[r])):s>=o.length?(r=new Jc,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Am(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Ft};break;case"SpotLight":e={position:new U,direction:new U,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Rm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Cm=0;function Pm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dm(i){const t=new Am,e=Rm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,o=new le,r=new le;function a(l){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,y=0,m=0,d=0,w=0,M=0,_=0,D=0,E=0,T=0;l.sort(Pm);for(let S=0,v=l.length;S<v;S++){const L=l[S],z=L.color,W=L.intensity,X=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*W,f+=z.g*W,u+=z.b*W;else if(L.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(L.sh.coefficients[Q],W);T++}else if(L.isDirectionalLight){const Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ot=L.shadow,O=e.get(L);O.shadowIntensity=ot.intensity,O.shadowBias=ot.bias,O.shadowNormalBias=ot.normalBias,O.shadowRadius=ot.radius,O.shadowMapSize=ot.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=L.shadow.matrix,w++}n.directional[p]=Q,p++}else if(L.isSpotLight){const Q=t.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(z).multiplyScalar(W),Q.distance=X,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[y]=Q;const ot=L.shadow;if(L.map&&(n.spotLightMap[D]=L.map,D++,ot.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[y]=ot.matrix,L.castShadow){const O=e.get(L);O.shadowIntensity=ot.intensity,O.shadowBias=ot.bias,O.shadowNormalBias=ot.normalBias,O.shadowRadius=ot.radius,O.shadowMapSize=ot.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=j,_++}y++}else if(L.isRectAreaLight){const Q=t.get(L);Q.color.copy(z).multiplyScalar(W),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=Q,m++}else if(L.isPointLight){const Q=t.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){const ot=L.shadow,O=e.get(L);O.shadowIntensity=ot.intensity,O.shadowBias=ot.bias,O.shadowNormalBias=ot.normalBias,O.shadowRadius=ot.radius,O.shadowMapSize=ot.mapSize,O.shadowCameraNear=ot.camera.near,O.shadowCameraFar=ot.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=Q,g++}else if(L.isHemisphereLight){const Q=t.get(L);Q.skyColor.copy(L.color).multiplyScalar(W),Q.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[d]=Q,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==w||P.numPointShadows!==M||P.numSpotShadows!==_||P.numSpotMaps!==D||P.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+D-E,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,P.directionalLength=p,P.pointLength=g,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=w,P.numPointShadows=M,P.numSpotShadows=_,P.numSpotMaps=D,P.numLightProbes=T,n.version=Cm++)}function c(l,h){let f=0,u=0,p=0,g=0,y=0;const m=h.matrixWorldInverse;for(let d=0,w=l.length;d<w;d++){const M=l[d];if(M.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const _=n.hemi[y];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function $c(i){const t=new Dm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Lm(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new $c(i),t.set(s,[a])):o>=r.length?(a=new $c(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Im=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Um=`uniform sampler2D shadow_pass;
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
}`;function Nm(i,t,e){let n=new wa;const s=new bt,o=new bt,r=new pe,a=new id({depthPacking:Nh}),c=new sd,l={},h=e.maxTextureSize,f={[Zn]:Be,[Be]:Zn,[Oe]:Oe},u=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Im,fragmentShader:Um}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new _e;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new I(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let d=this.type;this.render=function(E,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Yn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const W=d!==Cn&&this.type===Cn,X=d===Cn&&this.type!==Cn;for(let j=0,Q=E.length;j<Q;j++){const ot=E[j],O=ot.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const yt=O.getFrameExtents();if(s.multiply(yt),o.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/yt.x),s.x=o.x*yt.x,O.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/yt.y),s.y=o.y*yt.y,O.mapSize.y=o.y)),O.map===null||W===!0||X===!0){const rt=this.type!==Cn?{minFilter:$e,magFilter:$e}:{};O.map!==null&&O.map.dispose(),O.map=new pi(s.x,s.y,rt),O.map.texture.name=ot.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const it=O.getViewportCount();for(let rt=0;rt<it;rt++){const dt=O.getViewport(rt);r.set(o.x*dt.x,o.y*dt.y,o.x*dt.z,o.y*dt.w),z.viewport(r),O.updateMatrices(ot,rt),n=O.getFrustum(),_(T,P,O.camera,ot,this.type)}O.isPointLightShadow!==!0&&this.type===Cn&&w(O,P),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,L)};function w(E,T){const P=t.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pi(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,P,u,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,P,p,y,null)}function M(E,T,P,S){let v=null;const L=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)v=L;else if(v=P.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const z=v.uuid,W=T.uuid;let X=l[z];X===void 0&&(X={},l[z]=X);let j=X[W];j===void 0&&(j=v.clone(),X[W]=j,T.addEventListener("dispose",D)),v=j}if(v.visible=T.visible,v.wireframe=T.wireframe,S===Cn?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:f[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const z=i.properties.get(v);z.light=P}return v}function _(E,T,P,S,v){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Cn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);const W=t.update(E),X=E.material;if(Array.isArray(X)){const j=W.groups;for(let Q=0,ot=j.length;Q<ot;Q++){const O=j[Q],yt=X[O.materialIndex];if(yt&&yt.visible){const it=M(E,yt,S,v);E.onBeforeShadow(i,E,T,P,W,it,O),i.renderBufferDirect(P,null,W,it,E,O),E.onAfterShadow(i,E,T,P,W,it,O)}}}else if(X.visible){const j=M(E,X,S,v);E.onBeforeShadow(i,E,T,P,W,j,null),i.renderBufferDirect(P,null,W,j,E,null),E.onAfterShadow(i,E,T,P,W,j,null)}}const z=E.children;for(let W=0,X=z.length;W<X;W++)_(z[W],T,P,S,v)}function D(E){E.target.removeEventListener("dispose",D);for(const P in l){const S=l[P],v=E.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const Fm={[Mr]:wr,[Sr]:Tr,[br]:Ar,[Ki]:Er,[wr]:Mr,[Tr]:Sr,[Ar]:br,[Er]:Ki};function Om(i,t){function e(){let Y=!1;const Dt=new pe;let pt=null;const _t=new pe(0,0,0,0);return{setMask:function(Lt){pt!==Lt&&!Y&&(i.colorMask(Lt,Lt,Lt,Lt),pt=Lt)},setLocked:function(Lt){Y=Lt},setClear:function(Lt,It,Yt,me,Ue){Ue===!0&&(Lt*=me,It*=me,Yt*=me),Dt.set(Lt,It,Yt,me),_t.equals(Dt)===!1&&(i.clearColor(Lt,It,Yt,me),_t.copy(Dt))},reset:function(){Y=!1,pt=null,_t.set(-1,0,0,0)}}}function n(){let Y=!1,Dt=!1,pt=null,_t=null,Lt=null;return{setReversed:function(It){if(Dt!==It){const Yt=t.get("EXT_clip_control");Dt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);const me=Lt;Lt=null,this.setClear(me)}Dt=It},getReversed:function(){return Dt},setTest:function(It){It?q(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(It){pt!==It&&!Y&&(i.depthMask(It),pt=It)},setFunc:function(It){if(Dt&&(It=Fm[It]),_t!==It){switch(It){case Mr:i.depthFunc(i.NEVER);break;case wr:i.depthFunc(i.ALWAYS);break;case Sr:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case br:i.depthFunc(i.EQUAL);break;case Er:i.depthFunc(i.GEQUAL);break;case Tr:i.depthFunc(i.GREATER);break;case Ar:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=It}},setLocked:function(It){Y=It},setClear:function(It){Lt!==It&&(Dt&&(It=1-It),i.clearDepth(It),Lt=It)},reset:function(){Y=!1,pt=null,_t=null,Lt=null,Dt=!1}}}function s(){let Y=!1,Dt=null,pt=null,_t=null,Lt=null,It=null,Yt=null,me=null,Ue=null;return{setTest:function(he){Y||(he?q(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(he){Dt!==he&&!Y&&(i.stencilMask(he),Dt=he)},setFunc:function(he,rn,wn){(pt!==he||_t!==rn||Lt!==wn)&&(i.stencilFunc(he,rn,wn),pt=he,_t=rn,Lt=wn)},setOp:function(he,rn,wn){(It!==he||Yt!==rn||me!==wn)&&(i.stencilOp(he,rn,wn),It=he,Yt=rn,me=wn)},setLocked:function(he){Y=he},setClear:function(he){Ue!==he&&(i.clearStencil(he),Ue=he)},reset:function(){Y=!1,Dt=null,pt=null,_t=null,Lt=null,It=null,Yt=null,me=null,Ue=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,p=[],g=null,y=!1,m=null,d=null,w=null,M=null,_=null,D=null,E=null,T=new Ft(0,0,0),P=0,S=!1,v=null,L=null,z=null,W=null,X=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,ot=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(O)[1]),Q=ot>=1):O.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),Q=ot>=2);let yt=null,it={};const rt=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),Pt=new pe().fromArray(rt),J=new pe().fromArray(dt);function tt(Y,Dt,pt,_t){const Lt=new Uint8Array(4),It=i.createTexture();i.bindTexture(Y,It),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<pt;Yt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Dt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(Dt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return It}const H={};H[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),q(i.DEPTH_TEST),r.setFunc(Ki),C(!1),lt(za),q(i.CULL_FACE),b(Yn);function q(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function gt(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function vt(Y,Dt){return f[Y]!==Dt?(i.bindFramebuffer(Y,Dt),f[Y]=Dt,Y===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Dt),Y===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Dt),!0):!1}function wt(Y,Dt){let pt=p,_t=!1;if(Y){pt=u.get(Dt),pt===void 0&&(pt=[],u.set(Dt,pt));const Lt=Y.textures;if(pt.length!==Lt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Yt=Lt.length;It<Yt;It++)pt[It]=i.COLOR_ATTACHMENT0+It;pt.length=Lt.length,_t=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,_t=!0);_t&&i.drawBuffers(pt)}function B(Y){return g!==Y?(i.useProgram(Y),g=Y,!0):!1}const F={[ai]:i.FUNC_ADD,[ch]:i.FUNC_SUBTRACT,[lh]:i.FUNC_REVERSE_SUBTRACT};F[hh]=i.MIN,F[uh]=i.MAX;const V={[dh]:i.ZERO,[fh]:i.ONE,[ph]:i.SRC_COLOR,[vr]:i.SRC_ALPHA,[yh]:i.SRC_ALPHA_SATURATE,[xh]:i.DST_COLOR,[gh]:i.DST_ALPHA,[mh]:i.ONE_MINUS_SRC_COLOR,[yr]:i.ONE_MINUS_SRC_ALPHA,[vh]:i.ONE_MINUS_DST_COLOR,[_h]:i.ONE_MINUS_DST_ALPHA,[Mh]:i.CONSTANT_COLOR,[wh]:i.ONE_MINUS_CONSTANT_COLOR,[Sh]:i.CONSTANT_ALPHA,[bh]:i.ONE_MINUS_CONSTANT_ALPHA};function b(Y,Dt,pt,_t,Lt,It,Yt,me,Ue,he){if(Y===Yn){y===!0&&(gt(i.BLEND),y=!1);return}if(y===!1&&(q(i.BLEND),y=!0),Y!==ah){if(Y!==m||he!==S){if((d!==ai||_!==ai)&&(i.blendEquation(i.FUNC_ADD),d=ai,_=ai),he)switch(Y){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFunc(i.ONE,i.ONE);break;case ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ha:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ha:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}w=null,M=null,D=null,E=null,T.set(0,0,0),P=0,m=Y,S=he}return}Lt=Lt||Dt,It=It||pt,Yt=Yt||_t,(Dt!==d||Lt!==_)&&(i.blendEquationSeparate(F[Dt],F[Lt]),d=Dt,_=Lt),(pt!==w||_t!==M||It!==D||Yt!==E)&&(i.blendFuncSeparate(V[pt],V[_t],V[It],V[Yt]),w=pt,M=_t,D=It,E=Yt),(me.equals(T)===!1||Ue!==P)&&(i.blendColor(me.r,me.g,me.b,Ue),T.copy(me),P=Ue),m=Y,S=!1}function mt(Y,Dt){Y.side===Oe?gt(i.CULL_FACE):q(i.CULL_FACE);let pt=Y.side===Be;Dt&&(pt=!pt),C(pt),Y.blending===qi&&Y.transparent===!1?b(Yn):b(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),r.setFunc(Y.depthFunc),r.setTest(Y.depthTest),r.setMask(Y.depthWrite),o.setMask(Y.colorWrite);const _t=Y.stencilWrite;a.setTest(_t),_t&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),nt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function C(Y){v!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),v=Y)}function lt(Y){Y!==oh?(q(i.CULL_FACE),Y!==L&&(Y===za?i.cullFace(i.BACK):Y===rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),L=Y}function st(Y){Y!==z&&(Q&&i.lineWidth(Y),z=Y)}function nt(Y,Dt,pt){Y?(q(i.POLYGON_OFFSET_FILL),(W!==Dt||X!==pt)&&(i.polygonOffset(Dt,pt),W=Dt,X=pt)):gt(i.POLYGON_OFFSET_FILL)}function ft(Y){Y?q(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function A(Y){Y===void 0&&(Y=i.TEXTURE0+j-1),yt!==Y&&(i.activeTexture(Y),yt=Y)}function x(Y,Dt,pt){pt===void 0&&(yt===null?pt=i.TEXTURE0+j-1:pt=yt);let _t=it[pt];_t===void 0&&(_t={type:void 0,texture:void 0},it[pt]=_t),(_t.type!==Y||_t.texture!==Dt)&&(yt!==pt&&(i.activeTexture(pt),yt=pt),i.bindTexture(Y,Dt||H[Y]),_t.type=Y,_t.texture=Dt)}function N(){const Y=it[yt];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function k(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function G(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function kt(){try{i.texStorage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(Y){Pt.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),Pt.copy(Y))}function Tt(Y){J.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),J.copy(Y))}function Wt(Y,Dt){let pt=l.get(Dt);pt===void 0&&(pt=new WeakMap,l.set(Dt,pt));let _t=pt.get(Y);_t===void 0&&(_t=i.getUniformBlockIndex(Dt,Y.name),pt.set(Y,_t))}function Ht(Y,Dt){const _t=l.get(Dt).get(Y);c.get(Dt)!==_t&&(i.uniformBlockBinding(Dt,_t,Y.__bindingPointIndex),c.set(Dt,_t))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},yt=null,it={},f={},u=new WeakMap,p=[],g=null,y=!1,m=null,d=null,w=null,M=null,_=null,D=null,E=null,T=new Ft(0,0,0),P=0,S=!1,v=null,L=null,z=null,W=null,X=null,Pt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:q,disable:gt,bindFramebuffer:vt,drawBuffers:wt,useProgram:B,setBlending:b,setMaterial:mt,setFlipSided:C,setCullFace:lt,setLineWidth:st,setPolygonOffset:nt,setScissorTest:ft,activeTexture:A,bindTexture:x,unbindTexture:N,compressedTexImage2D:k,compressedTexImage3D:G,texImage2D:xt,texImage3D:Rt,updateUBOMapping:Wt,uniformBlockBinding:Ht,texStorage2D:kt,texStorage3D:ct,texSubImage2D:K,texSubImage3D:St,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Ct,scissor:At,viewport:Tt,reset:Jt}}function Bm(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,h=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return p?new OffscreenCanvas(A,x):So("canvas")}function y(A,x,N){let k=1;const G=ft(A);if((G.width>N||G.height>N)&&(k=N/Math.max(G.width,G.height)),k<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const K=Math.floor(k*G.width),St=Math.floor(k*G.height);f===void 0&&(f=g(K,St));const Mt=x?g(K,St):f;return Mt.width=K,Mt.height=St,Mt.getContext("2d").drawImage(A,0,0,K,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+K+"x"+St+")."),Mt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,x,N,k,G=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=x;if(x===i.RED&&(N===i.FLOAT&&(K=i.R32F),N===i.HALF_FLOAT&&(K=i.R16F),N===i.UNSIGNED_BYTE&&(K=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.R8UI),N===i.UNSIGNED_SHORT&&(K=i.R16UI),N===i.UNSIGNED_INT&&(K=i.R32UI),N===i.BYTE&&(K=i.R8I),N===i.SHORT&&(K=i.R16I),N===i.INT&&(K=i.R32I)),x===i.RG&&(N===i.FLOAT&&(K=i.RG32F),N===i.HALF_FLOAT&&(K=i.RG16F),N===i.UNSIGNED_BYTE&&(K=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RG8UI),N===i.UNSIGNED_SHORT&&(K=i.RG16UI),N===i.UNSIGNED_INT&&(K=i.RG32UI),N===i.BYTE&&(K=i.RG8I),N===i.SHORT&&(K=i.RG16I),N===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGB8UI),N===i.UNSIGNED_SHORT&&(K=i.RGB16UI),N===i.UNSIGNED_INT&&(K=i.RGB32UI),N===i.BYTE&&(K=i.RGB8I),N===i.SHORT&&(K=i.RGB16I),N===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),N===i.UNSIGNED_INT&&(K=i.RGBA32UI),N===i.BYTE&&(K=i.RGBA8I),N===i.SHORT&&(K=i.RGBA16I),N===i.INT&&(K=i.RGBA32I)),x===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),x===i.RGBA){const St=G?Mo:oe.getTransfer(k);N===i.FLOAT&&(K=i.RGBA32F),N===i.HALF_FLOAT&&(K=i.RGBA16F),N===i.UNSIGNED_BYTE&&(K=St===ue?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(A,x){let N;return A?x===null||x===fi||x===Qi?N=i.DEPTH24_STENCIL8:x===xn?N=i.DEPTH32F_STENCIL8:x===Ss&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===fi||x===Qi?N=i.DEPTH_COMPONENT24:x===xn?N=i.DEPTH_COMPONENT32F:x===Ss&&(N=i.DEPTH_COMPONENT16),N}function D(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==$e&&A.minFilter!==_n?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function E(A){const x=A.target;x.removeEventListener("dispose",E),P(x),x.isVideoTexture&&h.delete(x)}function T(A){const x=A.target;x.removeEventListener("dispose",T),v(x)}function P(A){const x=n.get(A);if(x.__webglInit===void 0)return;const N=A.source,k=u.get(N);if(k){const G=k[x.__cacheKey];G.usedTimes--,G.usedTimes===0&&S(A),Object.keys(k).length===0&&u.delete(N)}n.remove(A)}function S(A){const x=n.get(A);i.deleteTexture(x.__webglTexture);const N=A.source,k=u.get(N);delete k[x.__cacheKey],r.memory.textures--}function v(A){const x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(x.__webglFramebuffer[k]))for(let G=0;G<x.__webglFramebuffer[k].length;G++)i.deleteFramebuffer(x.__webglFramebuffer[k][G]);else i.deleteFramebuffer(x.__webglFramebuffer[k]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[k])}else{if(Array.isArray(x.__webglFramebuffer))for(let k=0;k<x.__webglFramebuffer.length;k++)i.deleteFramebuffer(x.__webglFramebuffer[k]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let k=0;k<x.__webglColorRenderbuffer.length;k++)x.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[k]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const N=A.textures;for(let k=0,G=N.length;k<G;k++){const K=n.get(N[k]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),r.memory.textures--),n.remove(N[k])}n.remove(A)}let L=0;function z(){L=0}function W(){const A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function X(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function j(A,x){const N=n.get(A);if(A.isVideoTexture&&st(A),A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){const k=A.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(N,A,x);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function Q(A,x){const N=n.get(A);if(A.version>0&&N.__version!==A.version){J(N,A,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function ot(A,x){const N=n.get(A);if(A.version>0&&N.__version!==A.version){J(N,A,x);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function O(A,x){const N=n.get(A);if(A.version>0&&N.__version!==A.version){tt(N,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}const yt={[di]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Pr]:i.MIRRORED_REPEAT},it={[$e]:i.NEAREST,[Ih]:i.NEAREST_MIPMAP_NEAREST,[Ds]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Fo]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},rt={[Oh]:i.NEVER,[Vh]:i.ALWAYS,[Bh]:i.LESS,[xl]:i.LEQUAL,[zh]:i.EQUAL,[Gh]:i.GEQUAL,[kh]:i.GREATER,[Hh]:i.NOTEQUAL};function dt(A,x){if(x.type===xn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===_n||x.magFilter===Fo||x.magFilter===Ds||x.magFilter===hi||x.minFilter===_n||x.minFilter===Fo||x.minFilter===Ds||x.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,yt[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,yt[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,yt[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,it[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,it[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===$e||x.minFilter!==Ds&&x.minFilter!==hi||x.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Pt(A,x){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",E));const k=x.source;let G=u.get(k);G===void 0&&(G={},u.set(k,G));const K=X(x);if(K!==A.__cacheKey){G[K]===void 0&&(G[K]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,N=!0),G[K].usedTimes++;const St=G[A.__cacheKey];St!==void 0&&(G[A.__cacheKey].usedTimes--,St.usedTimes===0&&S(x)),A.__cacheKey=K,A.__webglTexture=G[K].texture}return N}function J(A,x,N){let k=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(k=i.TEXTURE_3D);const G=Pt(A,x),K=x.source;e.bindTexture(k,A.__webglTexture,i.TEXTURE0+N);const St=n.get(K);if(K.version!==St.__version||G===!0){e.activeTexture(i.TEXTURE0+N);const Mt=oe.getPrimaries(oe.workingColorSpace),Ct=x.colorSpace===Vn?null:oe.getPrimaries(x.colorSpace),kt=x.colorSpace===Vn||Mt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let ct=y(x.image,!1,s.maxTextureSize);ct=nt(x,ct);const xt=o.convert(x.format,x.colorSpace),Rt=o.convert(x.type);let At=M(x.internalFormat,xt,Rt,x.colorSpace,x.isVideoTexture);dt(k,x);let Tt;const Wt=x.mipmaps,Ht=x.isVideoTexture!==!0,Jt=St.__version===void 0||G===!0,Y=K.dataReady,Dt=D(x,ct);if(x.isDepthTexture)At=_(x.format===ts,x.type),Jt&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,At,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,At,ct.width,ct.height,0,xt,Rt,null));else if(x.isDataTexture)if(Wt.length>0){Ht&&Jt&&e.texStorage2D(i.TEXTURE_2D,Dt,At,Wt[0].width,Wt[0].height);for(let pt=0,_t=Wt.length;pt<_t;pt++)Tt=Wt[pt],Ht?Y&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Tt.width,Tt.height,xt,Rt,Tt.data):e.texImage2D(i.TEXTURE_2D,pt,At,Tt.width,Tt.height,0,xt,Rt,Tt.data);x.generateMipmaps=!1}else Ht?(Jt&&e.texStorage2D(i.TEXTURE_2D,Dt,At,ct.width,ct.height),Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,xt,Rt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,At,ct.width,ct.height,0,xt,Rt,ct.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ht&&Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,At,Wt[0].width,Wt[0].height,ct.depth);for(let pt=0,_t=Wt.length;pt<_t;pt++)if(Tt=Wt[pt],x.format!==fn)if(xt!==null)if(Ht){if(Y)if(x.layerUpdates.size>0){const Lt=Cc(Tt.width,Tt.height,x.format,x.type);for(const It of x.layerUpdates){const Yt=Tt.data.subarray(It*Lt/Tt.data.BYTES_PER_ELEMENT,(It+1)*Lt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,It,Tt.width,Tt.height,1,xt,Yt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Tt.width,Tt.height,ct.depth,xt,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,At,Tt.width,Tt.height,ct.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Tt.width,Tt.height,ct.depth,xt,Rt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,At,Tt.width,Tt.height,ct.depth,0,xt,Rt,Tt.data)}else{Ht&&Jt&&e.texStorage2D(i.TEXTURE_2D,Dt,At,Wt[0].width,Wt[0].height);for(let pt=0,_t=Wt.length;pt<_t;pt++)Tt=Wt[pt],x.format!==fn?xt!==null?Ht?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Tt.width,Tt.height,xt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,At,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?Y&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Tt.width,Tt.height,xt,Rt,Tt.data):e.texImage2D(i.TEXTURE_2D,pt,At,Tt.width,Tt.height,0,xt,Rt,Tt.data)}else if(x.isDataArrayTexture)if(Ht){if(Jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,At,ct.width,ct.height,ct.depth),Y)if(x.layerUpdates.size>0){const pt=Cc(ct.width,ct.height,x.format,x.type);for(const _t of x.layerUpdates){const Lt=ct.data.subarray(_t*pt/ct.data.BYTES_PER_ELEMENT,(_t+1)*pt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,ct.width,ct.height,1,xt,Rt,Lt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,xt,Rt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,ct.width,ct.height,ct.depth,0,xt,Rt,ct.data);else if(x.isData3DTexture)Ht?(Jt&&e.texStorage3D(i.TEXTURE_3D,Dt,At,ct.width,ct.height,ct.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,xt,Rt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,At,ct.width,ct.height,ct.depth,0,xt,Rt,ct.data);else if(x.isFramebufferTexture){if(Jt)if(Ht)e.texStorage2D(i.TEXTURE_2D,Dt,At,ct.width,ct.height);else{let pt=ct.width,_t=ct.height;for(let Lt=0;Lt<Dt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,At,pt,_t,0,xt,Rt,null),pt>>=1,_t>>=1}}else if(Wt.length>0){if(Ht&&Jt){const pt=ft(Wt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,At,pt.width,pt.height)}for(let pt=0,_t=Wt.length;pt<_t;pt++)Tt=Wt[pt],Ht?Y&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,xt,Rt,Tt):e.texImage2D(i.TEXTURE_2D,pt,At,xt,Rt,Tt);x.generateMipmaps=!1}else if(Ht){if(Jt){const pt=ft(ct);e.texStorage2D(i.TEXTURE_2D,Dt,At,pt.width,pt.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Rt,ct)}else e.texImage2D(i.TEXTURE_2D,0,At,xt,Rt,ct);m(x)&&d(k),St.__version=K.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function tt(A,x,N){if(x.image.length!==6)return;const k=Pt(A,x),G=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+N);const K=n.get(G);if(G.version!==K.__version||k===!0){e.activeTexture(i.TEXTURE0+N);const St=oe.getPrimaries(oe.workingColorSpace),Mt=x.colorSpace===Vn?null:oe.getPrimaries(x.colorSpace),Ct=x.colorSpace===Vn||St===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const kt=x.isCompressedTexture||x.image[0].isCompressedTexture,ct=x.image[0]&&x.image[0].isDataTexture,xt=[];for(let _t=0;_t<6;_t++)!kt&&!ct?xt[_t]=y(x.image[_t],!0,s.maxCubemapSize):xt[_t]=ct?x.image[_t].image:x.image[_t],xt[_t]=nt(x,xt[_t]);const Rt=xt[0],At=o.convert(x.format,x.colorSpace),Tt=o.convert(x.type),Wt=M(x.internalFormat,At,Tt,x.colorSpace),Ht=x.isVideoTexture!==!0,Jt=K.__version===void 0||k===!0,Y=G.dataReady;let Dt=D(x,Rt);dt(i.TEXTURE_CUBE_MAP,x);let pt;if(kt){Ht&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Wt,Rt.width,Rt.height);for(let _t=0;_t<6;_t++){pt=xt[_t].mipmaps;for(let Lt=0;Lt<pt.length;Lt++){const It=pt[Lt];x.format!==fn?At!==null?Ht?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt,0,0,It.width,It.height,At,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt,Wt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt,0,0,It.width,It.height,At,Tt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt,Wt,It.width,It.height,0,At,Tt,It.data)}}}else{if(pt=x.mipmaps,Ht&&Jt){pt.length>0&&Dt++;const _t=ft(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Wt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(ct){Ht?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,xt[_t].width,xt[_t].height,At,Tt,xt[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Wt,xt[_t].width,xt[_t].height,0,At,Tt,xt[_t].data);for(let Lt=0;Lt<pt.length;Lt++){const Yt=pt[Lt].image[_t].image;Ht?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt+1,0,0,Yt.width,Yt.height,At,Tt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt+1,Wt,Yt.width,Yt.height,0,At,Tt,Yt.data)}}else{Ht?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,At,Tt,xt[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Wt,At,Tt,xt[_t]);for(let Lt=0;Lt<pt.length;Lt++){const It=pt[Lt];Ht?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt+1,0,0,At,Tt,It.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt+1,Wt,At,Tt,It.image[_t])}}}m(x)&&d(i.TEXTURE_CUBE_MAP),K.__version=G.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function H(A,x,N,k,G,K){const St=o.convert(N.format,N.colorSpace),Mt=o.convert(N.type),Ct=M(N.internalFormat,St,Mt,N.colorSpace),kt=n.get(x),ct=n.get(N);if(ct.__renderTarget=x,!kt.__hasExternalTextures){const xt=Math.max(1,x.width>>K),Rt=Math.max(1,x.height>>K);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?e.texImage3D(G,K,Ct,xt,Rt,x.depth,0,St,Mt,null):e.texImage2D(G,K,Ct,xt,Rt,0,St,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),lt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,G,ct.__webglTexture,0,C(x)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,G,ct.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(A,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){const k=x.depthTexture,G=k&&k.isDepthTexture?k.type:null,K=_(x.stencilBuffer,G),St=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=C(x);lt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,K,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,A)}else{const k=x.textures;for(let G=0;G<k.length;G++){const K=k[G],St=o.convert(K.format,K.colorSpace),Mt=o.convert(K.type),Ct=M(K.internalFormat,St,Mt,K.colorSpace),kt=C(x);N&&lt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Ct,x.width,x.height):lt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,Ct,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const k=n.get(x.depthTexture);k.__renderTarget=x,(!k.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j(x.depthTexture,0);const G=k.__webglTexture,K=C(x);if(x.depthTexture.format===Zi)lt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0);else if(x.depthTexture.format===ts)lt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function vt(A){const x=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const k=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),k){const G=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,k.removeEventListener("dispose",G)};k.addEventListener("dispose",G),x.__depthDisposeCallback=G}x.__boundDepthTexture=k}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");gt(x.__webglFramebuffer,A)}else if(N){x.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[k]),x.__webglDepthbuffer[k]===void 0)x.__webglDepthbuffer[k]=i.createRenderbuffer(),q(x.__webglDepthbuffer[k],A,!1);else{const G=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),q(x.__webglDepthbuffer,A,!1);else{const k=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,G)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(A,x,N){const k=n.get(A);x!==void 0&&H(k.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&vt(A)}function B(A){const x=A.texture,N=n.get(A),k=n.get(x);A.addEventListener("dispose",T);const G=A.textures,K=A.isWebGLCubeRenderTarget===!0,St=G.length>1;if(St||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=x.version,r.memory.textures++),K){N.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[Mt]=[];for(let Ct=0;Ct<x.mipmaps.length;Ct++)N.__webglFramebuffer[Mt][Ct]=i.createFramebuffer()}else N.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let Mt=0;Mt<x.mipmaps.length;Mt++)N.__webglFramebuffer[Mt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(St)for(let Mt=0,Ct=G.length;Mt<Ct;Mt++){const kt=n.get(G[Mt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),r.memory.textures++)}if(A.samples>0&&lt(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let Mt=0;Mt<G.length;Mt++){const Ct=G[Mt];N.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[Mt]);const kt=o.convert(Ct.format,Ct.colorSpace),ct=o.convert(Ct.type),xt=M(Ct.internalFormat,kt,ct,Ct.colorSpace,A.isXRRenderTarget===!0),Rt=C(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,xt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,N.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),q(N.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),dt(i.TEXTURE_CUBE_MAP,x);for(let Mt=0;Mt<6;Mt++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ct=0;Ct<x.mipmaps.length;Ct++)H(N.__webglFramebuffer[Mt][Ct],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ct);else H(N.__webglFramebuffer[Mt],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(x)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let Mt=0,Ct=G.length;Mt<Ct;Mt++){const kt=G[Mt],ct=n.get(kt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),dt(i.TEXTURE_2D,kt),H(N.__webglFramebuffer,A,kt,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),m(kt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Mt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,k.__webglTexture),dt(Mt,x),x.mipmaps&&x.mipmaps.length>0)for(let Ct=0;Ct<x.mipmaps.length;Ct++)H(N.__webglFramebuffer[Ct],A,x,i.COLOR_ATTACHMENT0,Mt,Ct);else H(N.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,Mt,0);m(x)&&d(Mt),e.unbindTexture()}A.depthBuffer&&vt(A)}function F(A){const x=A.textures;for(let N=0,k=x.length;N<k;N++){const G=x[N];if(m(G)){const K=w(A),St=n.get(G).__webglTexture;e.bindTexture(K,St),d(K),e.unbindTexture()}}}const V=[],b=[];function mt(A){if(A.samples>0){if(lt(A)===!1){const x=A.textures,N=A.width,k=A.height;let G=i.COLOR_BUFFER_BIT;const K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(A),Mt=x.length>1;if(Mt)for(let Ct=0;Ct<x.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ct=0;Ct<x.length;Ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ct]);const kt=n.get(x[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,N,k,0,0,N,k,G,i.NEAREST),c===!0&&(V.length=0,b.length=0,V.push(i.COLOR_ATTACHMENT0+Ct),A.depthBuffer&&A.resolveDepthBuffer===!1&&(V.push(K),b.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,b)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,V))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Ct=0;Ct<x.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,St.__webglColorRenderbuffer[Ct]);const kt=n.get(x[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function C(A){return Math.min(s.maxSamples,A.samples)}function lt(A){const x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function st(A){const x=r.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function nt(A,x){const N=A.colorSpace,k=A.format,G=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==es&&N!==Vn&&(oe.getTransfer(N)===ue?(k!==fn||G!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=z,this.setTexture2D=j,this.setTexture2DArray=Q,this.setTexture3D=ot,this.setTextureCube=O,this.rebindTextures=wt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=H,this.useMultisampledRTT=lt}function zm(i,t){function e(n,s=Vn){let o;const r=oe.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cl)return i.BYTE;if(n===ll)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===pa)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===ul)return i.ALPHA;if(n===dl)return i.RGB;if(n===fn)return i.RGBA;if(n===fl)return i.LUMINANCE;if(n===pl)return i.LUMINANCE_ALPHA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===_a)return i.RED;if(n===xa)return i.RED_INTEGER;if(n===ml)return i.RG;if(n===va)return i.RG_INTEGER;if(n===ya)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===_o)if(r===ue)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===po)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===po)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dr||n===Lr||n===Ir||n===Ur)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Dr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ir)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ur)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nr||n===Fr||n===Or)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Nr||n===Fr)return r===ue?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Or)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Br||n===zr||n===kr||n===Hr||n===Gr||n===Vr||n===Wr||n===Xr||n===Yr||n===qr||n===Zr||n===jr||n===Kr||n===Jr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Br)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xo||n===$r||n===Qr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===xo)return r===ue?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$r)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===ta||n===ea||n===na)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===xo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===ta)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===na)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const km={type:"move"};class _r{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const y of t.hand.values()){const m=e.getJointPose(y,n),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(km)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Hm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gm=`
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

}`;class Vm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ze,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new yn({vertexShader:Hm,fragmentShader:Gm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new I(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wm extends _i{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,g=null;const y=new Vm,m=e.getContextAttributes();let d=null,w=null;const M=[],_=[],D=new bt;let E=null;const T=new Je;T.viewport=new pe;const P=new Je;P.viewport=new pe;const S=[T,P],v=new cd;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let tt=M[J];return tt===void 0&&(tt=new _r,M[J]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(J){let tt=M[J];return tt===void 0&&(tt=new _r,M[J]=tt),tt.getGripSpace()},this.getHand=function(J){let tt=M[J];return tt===void 0&&(tt=new _r,M[J]=tt),tt.getHandSpace()};function W(J){const tt=_.indexOf(J.inputSource);if(tt===-1)return;const H=M[tt];H!==void 0&&(H.update(J.inputSource,J.frame,l||r),H.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let J=0;J<M.length;J++){const tt=_[J];tt!==null&&(_[J]=null,M[J].disconnect(tt))}L=null,z=null,y.reset(),t.setRenderTarget(d),p=null,u=null,f=null,s=null,w=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(D),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let H=null,q=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=m.stencil?ts:Zi,q=m.stencil?Qi:fi);const vt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:o};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new pi(u.textureWidth,u.textureHeight,{format:fn,type:Nn,depthTexture:new Ul(u.textureWidth,u.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const H={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new pi(p.framebufferWidth,p.framebufferHeight,{format:fn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(J){for(let tt=0;tt<J.removed.length;tt++){const H=J.removed[tt],q=_.indexOf(H);q>=0&&(_[q]=null,M[q].disconnect(H))}for(let tt=0;tt<J.added.length;tt++){const H=J.added[tt];let q=_.indexOf(H);if(q===-1){for(let vt=0;vt<M.length;vt++)if(vt>=_.length){_.push(H),q=vt;break}else if(_[vt]===null){_[vt]=H,q=vt;break}if(q===-1)break}const gt=M[q];gt&&gt.connect(H)}}const Q=new U,ot=new U;function O(J,tt,H){Q.setFromMatrixPosition(tt.matrixWorld),ot.setFromMatrixPosition(H.matrixWorld);const q=Q.distanceTo(ot),gt=tt.projectionMatrix.elements,vt=H.projectionMatrix.elements,wt=gt[14]/(gt[10]-1),B=gt[14]/(gt[10]+1),F=(gt[9]+1)/gt[5],V=(gt[9]-1)/gt[5],b=(gt[8]-1)/gt[0],mt=(vt[8]+1)/vt[0],C=wt*b,lt=wt*mt,st=q/(-b+mt),nt=st*-b;if(tt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(nt),J.translateZ(st),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),gt[10]===-1)J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const ft=wt+st,A=B+st,x=C-nt,N=lt+(q-nt),k=F*B/A*ft,G=V*B/A*ft;J.projectionMatrix.makePerspective(x,N,k,G,ft,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function yt(J,tt){tt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(tt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let tt=J.near,H=J.far;y.texture!==null&&(y.depthNear>0&&(tt=y.depthNear),y.depthFar>0&&(H=y.depthFar)),v.near=P.near=T.near=tt,v.far=P.far=T.far=H,(L!==v.near||z!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),L=v.near,z=v.far),T.layers.mask=J.layers.mask|2,P.layers.mask=J.layers.mask|4,v.layers.mask=T.layers.mask|P.layers.mask;const q=J.parent,gt=v.cameras;yt(v,q);for(let vt=0;vt<gt.length;vt++)yt(gt[vt],q);gt.length===2?O(v,T,P):v.projectionMatrix.copy(T.projectionMatrix),it(J,v,q)};function it(J,tt,H){H===null?J.matrix.copy(tt.matrixWorld):(J.matrix.copy(H.matrixWorld),J.matrix.invert(),J.matrix.multiply(tt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=sa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let rt=null;function dt(J,tt){if(h=tt.getViewerPose(l||r),g=tt,h!==null){const H=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let q=!1;H.length!==v.cameras.length&&(v.cameras.length=0,q=!0);for(let vt=0;vt<H.length;vt++){const wt=H[vt];let B=null;if(p!==null)B=p.getViewport(wt);else{const V=f.getViewSubImage(u,wt);B=V.viewport,vt===0&&(t.setRenderTargetTextures(w,V.colorTexture,u.ignoreDepthValues?void 0:V.depthStencilTexture),t.setRenderTarget(w))}let F=S[vt];F===void 0&&(F=new Je,F.layers.enable(vt),F.viewport=new pe,S[vt]=F),F.matrix.fromArray(wt.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(wt.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(B.x,B.y,B.width,B.height),vt===0&&(v.matrix.copy(F.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),q===!0&&v.cameras.push(F)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")){const vt=f.getDepthInformation(H[0]);vt&&vt.isValid&&vt.texture&&y.init(t,vt,s.renderState)}}for(let H=0;H<M.length;H++){const q=_[H],gt=M[H];q!==null&&gt!==void 0&&gt.update(q,tt,l||r)}rt&&rt(J,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const Pt=new Yl;Pt.setAnimationLoop(dt),this.setAnimationLoop=function(J){rt=J},this.dispose=function(){}}}const si=new vn,Xm=new le;function Ym(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Tl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,M,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(m,d):d.isMeshToonMaterial?(o(m,d),f(m,d)):d.isMeshPhongMaterial?(o(m,d),h(m,d)):d.isMeshStandardMaterial?(o(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(o(m,d),g(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),y(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,w,M):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Be&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Be&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const w=t.get(d),M=w.envMap,_=w.envMapRotation;M&&(m.envMap.value=M,si.copy(_),si.x*=-1,si.y*=-1,si.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),m.envMapRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(si)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,w,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Be&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){const w=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qm(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){const _=M.program;n.uniformBlockBinding(w,_)}function l(w,M){let _=s[w.id];_===void 0&&(g(w),_=h(w),s[w.id]=_,w.addEventListener("dispose",m));const D=M.program;n.updateUBOMapping(w,D);const E=t.render.frame;o[w.id]!==E&&(u(w),o[w.id]=E)}function h(w){const M=f();w.__bindingPointIndex=M;const _=i.createBuffer(),D=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function f(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){const M=s[w.id],_=w.uniforms,D=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,T=_.length;E<T;E++){const P=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,v=P.length;S<v;S++){const L=P[S];if(p(L,E,S,D)===!0){const z=L.__offset,W=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let j=0;j<W.length;j++){const Q=W[j],ot=y(Q);typeof Q=="number"||typeof Q=="boolean"?(L.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,z+X,L.__data)):Q.isMatrix3?(L.__data[0]=Q.elements[0],L.__data[1]=Q.elements[1],L.__data[2]=Q.elements[2],L.__data[3]=0,L.__data[4]=Q.elements[3],L.__data[5]=Q.elements[4],L.__data[6]=Q.elements[5],L.__data[7]=0,L.__data[8]=Q.elements[6],L.__data[9]=Q.elements[7],L.__data[10]=Q.elements[8],L.__data[11]=0):(Q.toArray(L.__data,X),X+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,M,_,D){const E=w.value,T=M+"_"+_;if(D[T]===void 0)return typeof E=="number"||typeof E=="boolean"?D[T]=E:D[T]=E.clone(),!0;{const P=D[T];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return D[T]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(w){const M=w.uniforms;let _=0;const D=16;for(let T=0,P=M.length;T<P;T++){const S=Array.isArray(M[T])?M[T]:[M[T]];for(let v=0,L=S.length;v<L;v++){const z=S[v],W=Array.isArray(z.value)?z.value:[z.value];for(let X=0,j=W.length;X<j;X++){const Q=W[X],ot=y(Q),O=_%D,yt=O%ot.boundary,it=O+yt;_+=yt,it!==0&&D-it<ot.storage&&(_+=D-it),z.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=ot.storage}}}const E=_%D;return E>0&&(_+=D-E),w.__size=_,w.__cache={},this}function y(w){const M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){const M=w.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function d(){for(const w in s)i.deleteBuffer(s[w]);r=[],s={},o={}}return{bind:c,update:l,dispose:d}}class Zm{constructor(t={}){const{canvas:e=Yh(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,d=null;const w=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=qn,this.toneMappingExposure=1;const _=this;let D=!1,E=0,T=0,P=null,S=-1,v=null;const L=new pe,z=new pe;let W=null;const X=new Ft(0);let j=0,Q=e.width,ot=e.height,O=1,yt=null,it=null;const rt=new pe(0,0,Q,ot),dt=new pe(0,0,Q,ot);let Pt=!1;const J=new wa;let tt=!1,H=!1;this.transmissionResolutionScale=1;const q=new le,gt=new le,vt=new U,wt=new pe,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let F=!1;function V(){return P===null?O:1}let b=n;function mt(R,Z){return e.getContext(R,Z)}try{const R={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fa}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",It,!1),b===null){const Z="webgl2";if(b=mt(Z,R),b===null)throw mt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let C,lt,st,nt,ft,A,x,N,k,G,K,St,Mt,Ct,kt,ct,xt,Rt,At,Tt,Wt,Ht,Jt,Y;function Dt(){C=new i0(b),C.init(),Ht=new zm(b,C),lt=new Jp(b,C,t,Ht),st=new Om(b,C),lt.reverseDepthBuffer&&u&&st.buffers.depth.setReversed(!0),nt=new r0(b),ft=new bm,A=new Bm(b,C,st,ft,lt,Ht,nt),x=new Qp(_),N=new n0(_),k=new dd(b),Jt=new jp(b,k),G=new s0(b,k,nt,Jt),K=new c0(b,G,k,nt),At=new a0(b,lt,A),ct=new $p(ft),St=new Sm(_,x,N,C,lt,Jt,ct),Mt=new Ym(_,ft),Ct=new Tm,kt=new Lm(C),Rt=new Zp(_,x,N,st,K,p,c),xt=new Nm(_,K,lt),Y=new qm(b,nt,lt,st),Tt=new Kp(b,C,nt),Wt=new o0(b,C,nt),nt.programs=St.programs,_.capabilities=lt,_.extensions=C,_.properties=ft,_.renderLists=Ct,_.shadowMap=xt,_.state=st,_.info=nt}Dt();const pt=new Wm(_,b);this.xr=pt,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const R=C.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=C.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(Q,ot,!1))},this.getSize=function(R){return R.set(Q,ot)},this.setSize=function(R,Z,at=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=R,ot=Z,e.width=Math.floor(R*O),e.height=Math.floor(Z*O),at===!0&&(e.style.width=R+"px",e.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(Q*O,ot*O).floor()},this.setDrawingBufferSize=function(R,Z,at){Q=R,ot=Z,O=at,e.width=Math.floor(R*at),e.height=Math.floor(Z*at),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(rt)},this.setViewport=function(R,Z,at,ht){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,Z,at,ht),st.viewport(L.copy(rt).multiplyScalar(O).round())},this.getScissor=function(R){return R.copy(dt)},this.setScissor=function(R,Z,at,ht){R.isVector4?dt.set(R.x,R.y,R.z,R.w):dt.set(R,Z,at,ht),st.scissor(z.copy(dt).multiplyScalar(O).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(R){st.setScissorTest(Pt=R)},this.setOpaqueSort=function(R){yt=R},this.setTransparentSort=function(R){it=R},this.getClearColor=function(R){return R.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(R=!0,Z=!0,at=!0){let ht=0;if(R){let $=!1;if(P!==null){const Et=P.texture.format;$=Et===ya||Et===va||Et===xa}if($){const Et=P.texture.type,Nt=Et===Nn||Et===fi||Et===Ss||Et===Qi||Et===ma||Et===ga,Ot=Rt.getClearColor(),zt=Rt.getClearAlpha(),qt=Ot.r,Zt=Ot.g,Vt=Ot.b;Nt?(g[0]=qt,g[1]=Zt,g[2]=Vt,g[3]=zt,b.clearBufferuiv(b.COLOR,0,g)):(y[0]=qt,y[1]=Zt,y[2]=Vt,y[3]=zt,b.clearBufferiv(b.COLOR,0,y))}else ht|=b.COLOR_BUFFER_BIT}Z&&(ht|=b.DEPTH_BUFFER_BIT),at&&(ht|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Rt.dispose(),Ct.dispose(),kt.dispose(),ft.dispose(),x.dispose(),N.dispose(),K.dispose(),Jt.dispose(),Y.dispose(),St.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",La),pt.removeEventListener("sessionend",Ia),Jn.stop()};function _t(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const R=nt.autoReset,Z=xt.enabled,at=xt.autoUpdate,ht=xt.needsUpdate,$=xt.type;Dt(),nt.autoReset=R,xt.enabled=Z,xt.autoUpdate=at,xt.needsUpdate=ht,xt.type=$}function It(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Yt(R){const Z=R.target;Z.removeEventListener("dispose",Yt),me(Z)}function me(R){Ue(R),ft.remove(R)}function Ue(R){const Z=ft.get(R).programs;Z!==void 0&&(Z.forEach(function(at){St.releaseProgram(at)}),R.isShaderMaterial&&St.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,at,ht,$,Et){Z===null&&(Z=B);const Nt=$.isMesh&&$.matrixWorld.determinant()<0,Ot=Ql(R,Z,at,ht,$);st.setMaterial(ht,Nt);let zt=at.index,qt=1;if(ht.wireframe===!0){if(zt=G.getWireframeAttribute(at),zt===void 0)return;qt=2}const Zt=at.drawRange,Vt=at.attributes.position;let ie=Zt.start*qt,ae=(Zt.start+Zt.count)*qt;Et!==null&&(ie=Math.max(ie,Et.start*qt),ae=Math.min(ae,(Et.start+Et.count)*qt)),zt!==null?(ie=Math.max(ie,0),ae=Math.min(ae,zt.count)):Vt!=null&&(ie=Math.max(ie,0),ae=Math.min(ae,Vt.count));const Ee=ae-ie;if(Ee<0||Ee===1/0)return;Jt.setup($,ht,Ot,at,zt);let ve,se=Tt;if(zt!==null&&(ve=k.get(zt),se=Wt,se.setIndex(ve)),$.isMesh)ht.wireframe===!0?(st.setLineWidth(ht.wireframeLinewidth*V()),se.setMode(b.LINES)):se.setMode(b.TRIANGLES);else if($.isLine){let Xt=ht.linewidth;Xt===void 0&&(Xt=1),st.setLineWidth(Xt*V()),$.isLineSegments?se.setMode(b.LINES):$.isLineLoop?se.setMode(b.LINE_LOOP):se.setMode(b.LINE_STRIP)}else $.isPoints?se.setMode(b.POINTS):$.isSprite&&se.setMode(b.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)se.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(C.get("WEBGL_multi_draw"))se.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Xt=$._multiDrawStarts,De=$._multiDrawCounts,ce=$._multiDrawCount,an=zt?k.get(zt).bytesPerElement:1,yi=ft.get(ht).currentProgram.getUniforms();for(let Ye=0;Ye<ce;Ye++)yi.setValue(b,"_gl_DrawID",Ye),se.render(Xt[Ye]/an,De[Ye])}else if($.isInstancedMesh)se.renderInstances(ie,Ee,$.count);else if(at.isInstancedBufferGeometry){const Xt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,De=Math.min(at.instanceCount,Xt);se.renderInstances(ie,Ee,De)}else se.render(ie,Ee)};function he(R,Z,at){R.transparent===!0&&R.side===Oe&&R.forceSinglePass===!1?(R.side=Be,R.needsUpdate=!0,Ps(R,Z,at),R.side=Zn,R.needsUpdate=!0,Ps(R,Z,at),R.side=Oe):Ps(R,Z,at)}this.compile=function(R,Z,at=null){at===null&&(at=R),d=kt.get(at),d.init(Z),M.push(d),at.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),R!==at&&R.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),d.setupLights();const ht=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Et=$.material;if(Et)if(Array.isArray(Et))for(let Nt=0;Nt<Et.length;Nt++){const Ot=Et[Nt];he(Ot,at,$),ht.add(Ot)}else he(Et,at,$),ht.add(Et)}),M.pop(),d=null,ht},this.compileAsync=function(R,Z,at=null){const ht=this.compile(R,Z,at);return new Promise($=>{function Et(){if(ht.forEach(function(Nt){ft.get(Nt).currentProgram.isReady()&&ht.delete(Nt)}),ht.size===0){$(R);return}setTimeout(Et,10)}C.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let rn=null;function wn(R){rn&&rn(R)}function La(){Jn.stop()}function Ia(){Jn.start()}const Jn=new Yl;Jn.setAnimationLoop(wn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(R){rn=R,pt.setAnimationLoop(R),R===null?Jn.stop():Jn.start()},pt.addEventListener("sessionstart",La),pt.addEventListener("sessionend",Ia),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(Z),Z=pt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,Z,P),d=kt.get(R,M.length),d.init(Z),M.push(d),gt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),J.setFromProjectionMatrix(gt),H=this.localClippingEnabled,tt=ct.init(this.clippingPlanes,H),m=Ct.get(R,w.length),m.init(),w.push(m),pt.enabled===!0&&pt.isPresenting===!0){const Et=_.xr.getDepthSensingMesh();Et!==null&&Uo(Et,Z,-1/0,_.sortObjects)}Uo(R,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(yt,it),F=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,F&&Rt.addToRenderList(m,R),this.info.render.frame++,tt===!0&&ct.beginShadows();const at=d.state.shadowsArray;xt.render(at,R,Z),tt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=m.opaque,$=m.transmissive;if(d.setupLights(),Z.isArrayCamera){const Et=Z.cameras;if($.length>0)for(let Nt=0,Ot=Et.length;Nt<Ot;Nt++){const zt=Et[Nt];Na(ht,$,R,zt)}F&&Rt.render(R);for(let Nt=0,Ot=Et.length;Nt<Ot;Nt++){const zt=Et[Nt];Ua(m,R,zt,zt.viewport)}}else $.length>0&&Na(ht,$,R,Z),F&&Rt.render(R),Ua(m,R,Z);P!==null&&T===0&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(_,R,Z),Jt.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(d=M[M.length-1],tt===!0&&ct.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Uo(R,Z,at,ht){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)at=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||J.intersectsSprite(R)){ht&&wt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(gt);const Nt=K.update(R),Ot=R.material;Ot.visible&&m.push(R,Nt,Ot,at,wt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||J.intersectsObject(R))){const Nt=K.update(R),Ot=R.material;if(ht&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),wt.copy(R.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),wt.copy(Nt.boundingSphere.center)),wt.applyMatrix4(R.matrixWorld).applyMatrix4(gt)),Array.isArray(Ot)){const zt=Nt.groups;for(let qt=0,Zt=zt.length;qt<Zt;qt++){const Vt=zt[qt],ie=Ot[Vt.materialIndex];ie&&ie.visible&&m.push(R,Nt,ie,at,wt.z,Vt)}}else Ot.visible&&m.push(R,Nt,Ot,at,wt.z,null)}}const Et=R.children;for(let Nt=0,Ot=Et.length;Nt<Ot;Nt++)Uo(Et[Nt],Z,at,ht)}function Ua(R,Z,at,ht){const $=R.opaque,Et=R.transmissive,Nt=R.transparent;d.setupLightsView(at),tt===!0&&ct.setGlobalState(_.clippingPlanes,at),ht&&st.viewport(L.copy(ht)),$.length>0&&Cs($,Z,at),Et.length>0&&Cs(Et,Z,at),Nt.length>0&&Cs(Nt,Z,at),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Na(R,Z,at,ht){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ht.id]===void 0&&(d.state.transmissionRenderTarget[ht.id]=new pi(1,1,{generateMipmaps:!0,type:C.has("EXT_color_buffer_half_float")||C.has("EXT_color_buffer_float")?As:Nn,minFilter:hi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const Et=d.state.transmissionRenderTarget[ht.id],Nt=ht.viewport||L;Et.setSize(Nt.z*_.transmissionResolutionScale,Nt.w*_.transmissionResolutionScale);const Ot=_.getRenderTarget();_.setRenderTarget(Et),_.getClearColor(X),j=_.getClearAlpha(),j<1&&_.setClearColor(16777215,.5),_.clear(),F&&Rt.render(at);const zt=_.toneMapping;_.toneMapping=qn;const qt=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),d.setupLightsView(ht),tt===!0&&ct.setGlobalState(_.clippingPlanes,ht),Cs(R,at,ht),A.updateMultisampleRenderTarget(Et),A.updateRenderTargetMipmap(Et),C.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Vt=0,ie=Z.length;Vt<ie;Vt++){const ae=Z[Vt],Ee=ae.object,ve=ae.geometry,se=ae.material,Xt=ae.group;if(se.side===Oe&&Ee.layers.test(ht.layers)){const De=se.side;se.side=Be,se.needsUpdate=!0,Fa(Ee,at,ht,ve,se,Xt),se.side=De,se.needsUpdate=!0,Zt=!0}}Zt===!0&&(A.updateMultisampleRenderTarget(Et),A.updateRenderTargetMipmap(Et))}_.setRenderTarget(Ot),_.setClearColor(X,j),qt!==void 0&&(ht.viewport=qt),_.toneMapping=zt}function Cs(R,Z,at){const ht=Z.isScene===!0?Z.overrideMaterial:null;for(let $=0,Et=R.length;$<Et;$++){const Nt=R[$],Ot=Nt.object,zt=Nt.geometry,qt=ht===null?Nt.material:ht,Zt=Nt.group;Ot.layers.test(at.layers)&&Fa(Ot,Z,at,zt,qt,Zt)}}function Fa(R,Z,at,ht,$,Et){R.onBeforeRender(_,Z,at,ht,$,Et),R.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(_,Z,at,ht,R,Et),$.transparent===!0&&$.side===Oe&&$.forceSinglePass===!1?($.side=Be,$.needsUpdate=!0,_.renderBufferDirect(at,Z,ht,$,R,Et),$.side=Zn,$.needsUpdate=!0,_.renderBufferDirect(at,Z,ht,$,R,Et),$.side=Oe):_.renderBufferDirect(at,Z,ht,$,R,Et),R.onAfterRender(_,Z,at,ht,$,Et)}function Ps(R,Z,at){Z.isScene!==!0&&(Z=B);const ht=ft.get(R),$=d.state.lights,Et=d.state.shadowsArray,Nt=$.state.version,Ot=St.getParameters(R,$.state,Et,Z,at),zt=St.getProgramCacheKey(Ot);let qt=ht.programs;ht.environment=R.isMeshStandardMaterial?Z.environment:null,ht.fog=Z.fog,ht.envMap=(R.isMeshStandardMaterial?N:x).get(R.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",Yt),qt=new Map,ht.programs=qt);let Zt=qt.get(zt);if(Zt!==void 0){if(ht.currentProgram===Zt&&ht.lightsStateVersion===Nt)return Ba(R,Ot),Zt}else Ot.uniforms=St.getUniforms(R),R.onBeforeCompile(Ot,_),Zt=St.acquireProgram(Ot,zt),qt.set(zt,Zt),ht.uniforms=Ot.uniforms;const Vt=ht.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=ct.uniform),Ba(R,Ot),ht.needsLights=eh(R),ht.lightsStateVersion=Nt,ht.needsLights&&(Vt.ambientLightColor.value=$.state.ambient,Vt.lightProbe.value=$.state.probe,Vt.directionalLights.value=$.state.directional,Vt.directionalLightShadows.value=$.state.directionalShadow,Vt.spotLights.value=$.state.spot,Vt.spotLightShadows.value=$.state.spotShadow,Vt.rectAreaLights.value=$.state.rectArea,Vt.ltc_1.value=$.state.rectAreaLTC1,Vt.ltc_2.value=$.state.rectAreaLTC2,Vt.pointLights.value=$.state.point,Vt.pointLightShadows.value=$.state.pointShadow,Vt.hemisphereLights.value=$.state.hemi,Vt.directionalShadowMap.value=$.state.directionalShadowMap,Vt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Vt.spotShadowMap.value=$.state.spotShadowMap,Vt.spotLightMatrix.value=$.state.spotLightMatrix,Vt.spotLightMap.value=$.state.spotLightMap,Vt.pointShadowMap.value=$.state.pointShadowMap,Vt.pointShadowMatrix.value=$.state.pointShadowMatrix),ht.currentProgram=Zt,ht.uniformsList=null,Zt}function Oa(R){if(R.uniformsList===null){const Z=R.currentProgram.getUniforms();R.uniformsList=yo.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function Ba(R,Z){const at=ft.get(R);at.outputColorSpace=Z.outputColorSpace,at.batching=Z.batching,at.batchingColor=Z.batchingColor,at.instancing=Z.instancing,at.instancingColor=Z.instancingColor,at.instancingMorph=Z.instancingMorph,at.skinning=Z.skinning,at.morphTargets=Z.morphTargets,at.morphNormals=Z.morphNormals,at.morphColors=Z.morphColors,at.morphTargetsCount=Z.morphTargetsCount,at.numClippingPlanes=Z.numClippingPlanes,at.numIntersection=Z.numClipIntersection,at.vertexAlphas=Z.vertexAlphas,at.vertexTangents=Z.vertexTangents,at.toneMapping=Z.toneMapping}function Ql(R,Z,at,ht,$){Z.isScene!==!0&&(Z=B),A.resetTextureUnits();const Et=Z.fog,Nt=ht.isMeshStandardMaterial?Z.environment:null,Ot=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:es,zt=(ht.isMeshStandardMaterial?N:x).get(ht.envMap||Nt),qt=ht.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Zt=!!at.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Vt=!!at.morphAttributes.position,ie=!!at.morphAttributes.normal,ae=!!at.morphAttributes.color;let Ee=qn;ht.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ee=_.toneMapping);const ve=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,se=ve!==void 0?ve.length:0,Xt=ft.get(ht),De=d.state.lights;if(tt===!0&&(H===!0||R!==v)){const ke=R===v&&ht.id===S;ct.setState(ht,R,ke)}let ce=!1;ht.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==De.state.version||Xt.outputColorSpace!==Ot||$.isBatchedMesh&&Xt.batching===!1||!$.isBatchedMesh&&Xt.batching===!0||$.isBatchedMesh&&Xt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Xt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Xt.instancing===!1||!$.isInstancedMesh&&Xt.instancing===!0||$.isSkinnedMesh&&Xt.skinning===!1||!$.isSkinnedMesh&&Xt.skinning===!0||$.isInstancedMesh&&Xt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Xt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Xt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Xt.instancingMorph===!1&&$.morphTexture!==null||Xt.envMap!==zt||ht.fog===!0&&Xt.fog!==Et||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ct.numPlanes||Xt.numIntersection!==ct.numIntersection)||Xt.vertexAlphas!==qt||Xt.vertexTangents!==Zt||Xt.morphTargets!==Vt||Xt.morphNormals!==ie||Xt.morphColors!==ae||Xt.toneMapping!==Ee||Xt.morphTargetsCount!==se)&&(ce=!0):(ce=!0,Xt.__version=ht.version);let an=Xt.currentProgram;ce===!0&&(an=Ps(ht,Z,$));let yi=!1,Ye=!1,rs=!1;const ge=an.getUniforms(),Qe=Xt.uniforms;if(st.useProgram(an.program)&&(yi=!0,Ye=!0,rs=!0),ht.id!==S&&(S=ht.id,Ye=!0),yi||v!==R){st.buffers.depth.getReversed()?(q.copy(R.projectionMatrix),Zh(q),jh(q),ge.setValue(b,"projectionMatrix",q)):ge.setValue(b,"projectionMatrix",R.projectionMatrix),ge.setValue(b,"viewMatrix",R.matrixWorldInverse);const Ve=ge.map.cameraPosition;Ve!==void 0&&Ve.setValue(b,vt.setFromMatrixPosition(R.matrixWorld)),lt.logarithmicDepthBuffer&&ge.setValue(b,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&ge.setValue(b,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,Ye=!0,rs=!0)}if($.isSkinnedMesh){ge.setOptional(b,$,"bindMatrix"),ge.setOptional(b,$,"bindMatrixInverse");const ke=$.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),ge.setValue(b,"boneTexture",ke.boneTexture,A))}$.isBatchedMesh&&(ge.setOptional(b,$,"batchingTexture"),ge.setValue(b,"batchingTexture",$._matricesTexture,A),ge.setOptional(b,$,"batchingIdTexture"),ge.setValue(b,"batchingIdTexture",$._indirectTexture,A),ge.setOptional(b,$,"batchingColorTexture"),$._colorsTexture!==null&&ge.setValue(b,"batchingColorTexture",$._colorsTexture,A));const tn=at.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&At.update($,at,an),(Ye||Xt.receiveShadow!==$.receiveShadow)&&(Xt.receiveShadow=$.receiveShadow,ge.setValue(b,"receiveShadow",$.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Qe.envMap.value=zt,Qe.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&Z.environment!==null&&(Qe.envMapIntensity.value=Z.environmentIntensity),Ye&&(ge.setValue(b,"toneMappingExposure",_.toneMappingExposure),Xt.needsLights&&th(Qe,rs),Et&&ht.fog===!0&&Mt.refreshFogUniforms(Qe,Et),Mt.refreshMaterialUniforms(Qe,ht,O,ot,d.state.transmissionRenderTarget[R.id]),yo.upload(b,Oa(Xt),Qe,A)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(yo.upload(b,Oa(Xt),Qe,A),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&ge.setValue(b,"center",$.center),ge.setValue(b,"modelViewMatrix",$.modelViewMatrix),ge.setValue(b,"normalMatrix",$.normalMatrix),ge.setValue(b,"modelMatrix",$.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const ke=ht.uniformsGroups;for(let Ve=0,No=ke.length;Ve<No;Ve++){const $n=ke[Ve];Y.update($n,an),Y.bind($n,an)}}return an}function th(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function eh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,Z,at){ft.get(R.texture).__webglTexture=Z,ft.get(R.depthTexture).__webglTexture=at;const ht=ft.get(R);ht.__hasExternalTextures=!0,ht.__autoAllocateDepthBuffer=at===void 0,ht.__autoAllocateDepthBuffer||C.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ht.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Z){const at=ft.get(R);at.__webglFramebuffer=Z,at.__useDefaultFramebuffer=Z===void 0};const nh=b.createFramebuffer();this.setRenderTarget=function(R,Z=0,at=0){P=R,E=Z,T=at;let ht=!0,$=null,Et=!1,Nt=!1;if(R){const zt=ft.get(R);if(zt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(b.FRAMEBUFFER,null),ht=!1;else if(zt.__webglFramebuffer===void 0)A.setupRenderTarget(R);else if(zt.__hasExternalTextures)A.rebindTextures(R,ft.get(R.texture).__webglTexture,ft.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Vt=R.depthTexture;if(zt.__boundDepthTexture!==Vt){if(Vt!==null&&ft.has(Vt)&&(R.width!==Vt.image.width||R.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(R)}}const qt=R.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Nt=!0);const Zt=ft.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Zt[Z])?$=Zt[Z][at]:$=Zt[Z],Et=!0):R.samples>0&&A.useMultisampledRTT(R)===!1?$=ft.get(R).__webglMultisampledFramebuffer:Array.isArray(Zt)?$=Zt[at]:$=Zt,L.copy(R.viewport),z.copy(R.scissor),W=R.scissorTest}else L.copy(rt).multiplyScalar(O).floor(),z.copy(dt).multiplyScalar(O).floor(),W=Pt;if(at!==0&&($=nh),st.bindFramebuffer(b.FRAMEBUFFER,$)&&ht&&st.drawBuffers(R,$),st.viewport(L),st.scissor(z),st.setScissorTest(W),Et){const zt=ft.get(R.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+Z,zt.__webglTexture,at)}else if(Nt){const zt=ft.get(R.texture),qt=Z;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,zt.__webglTexture,at,qt)}else if(R!==null&&at!==0){const zt=ft.get(R.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,zt.__webglTexture,at)}S=-1},this.readRenderTargetPixels=function(R,Z,at,ht,$,Et,Nt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ot=Ot[Nt]),Ot){st.bindFramebuffer(b.FRAMEBUFFER,Ot);try{const zt=R.texture,qt=zt.format,Zt=zt.type;if(!lt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-ht&&at>=0&&at<=R.height-$&&b.readPixels(Z,at,ht,$,Ht.convert(qt),Ht.convert(Zt),Et)}finally{const zt=P!==null?ft.get(P).__webglFramebuffer:null;st.bindFramebuffer(b.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,Z,at,ht,$,Et,Nt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ot=Ot[Nt]),Ot){const zt=R.texture,qt=zt.format,Zt=zt.type;if(!lt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=R.width-ht&&at>=0&&at<=R.height-$){st.bindFramebuffer(b.FRAMEBUFFER,Ot);const Vt=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Vt),b.bufferData(b.PIXEL_PACK_BUFFER,Et.byteLength,b.STREAM_READ),b.readPixels(Z,at,ht,$,Ht.convert(qt),Ht.convert(Zt),0);const ie=P!==null?ft.get(P).__webglFramebuffer:null;st.bindFramebuffer(b.FRAMEBUFFER,ie);const ae=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await qh(b,ae,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Vt),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,Et),b.deleteBuffer(Vt),b.deleteSync(ae),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Z=null,at=0){R.isTexture!==!0&&(Hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,R=arguments[1]);const ht=Math.pow(2,-at),$=Math.floor(R.image.width*ht),Et=Math.floor(R.image.height*ht),Nt=Z!==null?Z.x:0,Ot=Z!==null?Z.y:0;A.setTexture2D(R,0),b.copyTexSubImage2D(b.TEXTURE_2D,at,0,0,Nt,Ot,$,Et),st.unbindTexture()};const ih=b.createFramebuffer(),sh=b.createFramebuffer();this.copyTextureToTexture=function(R,Z,at=null,ht=null,$=0,Et=null){R.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture function signature has changed."),ht=arguments[0]||null,R=arguments[1],Z=arguments[2],Et=arguments[3]||0,at=null),Et===null&&($!==0?(Hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=$,$=0):Et=0);let Nt,Ot,zt,qt,Zt,Vt,ie,ae,Ee;const ve=R.isCompressedTexture?R.mipmaps[Et]:R.image;if(at!==null)Nt=at.max.x-at.min.x,Ot=at.max.y-at.min.y,zt=at.isBox3?at.max.z-at.min.z:1,qt=at.min.x,Zt=at.min.y,Vt=at.isBox3?at.min.z:0;else{const tn=Math.pow(2,-$);Nt=Math.floor(ve.width*tn),Ot=Math.floor(ve.height*tn),R.isDataArrayTexture?zt=ve.depth:R.isData3DTexture?zt=Math.floor(ve.depth*tn):zt=1,qt=0,Zt=0,Vt=0}ht!==null?(ie=ht.x,ae=ht.y,Ee=ht.z):(ie=0,ae=0,Ee=0);const se=Ht.convert(Z.format),Xt=Ht.convert(Z.type);let De;Z.isData3DTexture?(A.setTexture3D(Z,0),De=b.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(A.setTexture2DArray(Z,0),De=b.TEXTURE_2D_ARRAY):(A.setTexture2D(Z,0),De=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,Z.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,Z.unpackAlignment);const ce=b.getParameter(b.UNPACK_ROW_LENGTH),an=b.getParameter(b.UNPACK_IMAGE_HEIGHT),yi=b.getParameter(b.UNPACK_SKIP_PIXELS),Ye=b.getParameter(b.UNPACK_SKIP_ROWS),rs=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,ve.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ve.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,qt),b.pixelStorei(b.UNPACK_SKIP_ROWS,Zt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Vt);const ge=R.isDataArrayTexture||R.isData3DTexture,Qe=Z.isDataArrayTexture||Z.isData3DTexture;if(R.isDepthTexture){const tn=ft.get(R),ke=ft.get(Z),Ve=ft.get(tn.__renderTarget),No=ft.get(ke.__renderTarget);st.bindFramebuffer(b.READ_FRAMEBUFFER,Ve.__webglFramebuffer),st.bindFramebuffer(b.DRAW_FRAMEBUFFER,No.__webglFramebuffer);for(let $n=0;$n<zt;$n++)ge&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ft.get(R).__webglTexture,$,Vt+$n),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ft.get(Z).__webglTexture,Et,Ee+$n)),b.blitFramebuffer(qt,Zt,Nt,Ot,ie,ae,Nt,Ot,b.DEPTH_BUFFER_BIT,b.NEAREST);st.bindFramebuffer(b.READ_FRAMEBUFFER,null),st.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||ft.has(R)){const tn=ft.get(R),ke=ft.get(Z);st.bindFramebuffer(b.READ_FRAMEBUFFER,ih),st.bindFramebuffer(b.DRAW_FRAMEBUFFER,sh);for(let Ve=0;Ve<zt;Ve++)ge?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,tn.__webglTexture,$,Vt+Ve):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,tn.__webglTexture,$),Qe?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ke.__webglTexture,Et,Ee+Ve):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,ke.__webglTexture,Et),$!==0?b.blitFramebuffer(qt,Zt,Nt,Ot,ie,ae,Nt,Ot,b.COLOR_BUFFER_BIT,b.NEAREST):Qe?b.copyTexSubImage3D(De,Et,ie,ae,Ee+Ve,qt,Zt,Nt,Ot):b.copyTexSubImage2D(De,Et,ie,ae,qt,Zt,Nt,Ot);st.bindFramebuffer(b.READ_FRAMEBUFFER,null),st.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else Qe?R.isDataTexture||R.isData3DTexture?b.texSubImage3D(De,Et,ie,ae,Ee,Nt,Ot,zt,se,Xt,ve.data):Z.isCompressedArrayTexture?b.compressedTexSubImage3D(De,Et,ie,ae,Ee,Nt,Ot,zt,se,ve.data):b.texSubImage3D(De,Et,ie,ae,Ee,Nt,Ot,zt,se,Xt,ve):R.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,Et,ie,ae,Nt,Ot,se,Xt,ve.data):R.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,Et,ie,ae,ve.width,ve.height,se,ve.data):b.texSubImage2D(b.TEXTURE_2D,Et,ie,ae,Nt,Ot,se,Xt,ve);b.pixelStorei(b.UNPACK_ROW_LENGTH,ce),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,an),b.pixelStorei(b.UNPACK_SKIP_PIXELS,yi),b.pixelStorei(b.UNPACK_SKIP_ROWS,Ye),b.pixelStorei(b.UNPACK_SKIP_IMAGES,rs),Et===0&&Z.generateMipmaps&&b.generateMipmap(De),st.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,at=null,ht=null,$=0){return R.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,ht=arguments[1]||null,R=arguments[2],Z=arguments[3],$=arguments[4]||0),Hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Z,at,ht,$)},this.initRenderTarget=function(R){ft.get(R).__webglFramebuffer===void 0&&A.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?A.setTextureCube(R,0):R.isData3DTexture?A.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?A.setTexture2DArray(R,0):A.setTexture2D(R,0),st.unbindTexture()},this.resetState=function(){E=0,T=0,P=null,st.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const Qc={type:"change"},Da={type:"start"},Jl={type:"end"},lo=new Do,tl=new Gn,jm=Math.cos(70*Xh.DEG2RAD),Ae=new U,We=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xr=1e-6;class Km extends hd{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yi.ROTATE,MIDDLE:Yi.DOLLY,RIGHT:Yi.PAN},this.touches={ONE:Gi.ROTATE,TWO:Gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new mi,this._lastTargetPosition=new U,this._quat=new mi().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rc,this._sphericalDelta=new Rc,this._scale=1,this._panOffset=new U,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new U,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$m.bind(this),this._onPointerDown=Jm.bind(this),this._onPointerUp=Qm.bind(this),this._onContextMenu=rg.bind(this),this._onMouseWheel=ng.bind(this),this._onKeyDown=ig.bind(this),this._onTouchStart=sg.bind(this),this._onTouchMove=og.bind(this),this._onMouseDown=tg.bind(this),this._onMouseMove=eg.bind(this),this._interceptControlDown=ag.bind(this),this._interceptControlUp=cg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qc),this.update(),this.state=fe.NONE}update(t=null){const e=this.object.position;Ae.copy(e).sub(this.target),Ae.applyQuaternion(this._quat),this._spherical.setFromVector3(Ae),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=We:n>Math.PI&&(n-=We),s<-Math.PI?s+=We:s>Math.PI&&(s-=We),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(Ae.setFromSpherical(this._spherical),Ae.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ae),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Ae.length();r=this._clampDistance(a*this._scale);const c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){const a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;const l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=Ae.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(lo.origin.copy(this.object.position),lo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lo.direction))<jm?this.object.lookAt(this.target):(tl.setFromNormalAndCoplanarPoint(this.object.up,this.target),lo.intersectPlane(tl,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>xr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xr||this._lastTargetPosition.distanceToSquared(this.target)>xr?(this.dispatchEvent(Qc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?We/60*this.autoRotateSpeed*t:We/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ae.setFromMatrixColumn(e,0),Ae.multiplyScalar(-t),this._panOffset.add(Ae)}_panUp(t,e){this.screenSpacePanning===!0?Ae.setFromMatrixColumn(e,1):(Ae.setFromMatrixColumn(e,0),Ae.crossVectors(this.object.up,Ae)),Ae.multiplyScalar(t),this._panOffset.add(Ae)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ae.copy(s).sub(this.target);let o=Ae.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Jm(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function $m(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qm(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jl),this.state=fe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function tg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Yi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=fe.DOLLY;break;case Yi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}break;case Yi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Da)}function eg(i){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ng(i){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(i.preventDefault(),this.dispatchEvent(Da),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Jl))}function ig(i){this.enabled!==!1&&this._handleKeyDown(i)}function sg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Gi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=fe.TOUCH_ROTATE;break;case Gi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case Gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=fe.TOUCH_DOLLY_PAN;break;case Gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Da)}function og(i){switch(this._trackPointer(i),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=fe.NONE}}function rg(i){this.enabled!==!1&&i.preventDefault()}function ag(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class lg extends Cl{constructor(){super();const t=new et;t.deleteAttribute("uv");const e=new ut({side:Be}),n=new ut,s=new ca(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const o=new I(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const r=new I(t,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const a=new I(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new I(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new I(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new I(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const f=new I(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const u=new I(t,ki(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const p=new I(t,ki(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new I(t,ki(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const y=new I(t,ki(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);const m=new I(t,ki(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const d=new I(t,ki(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ki(i){const t=new sn;return t.color.setScalar(i),t}const hg={重:[[[.74,.09],[.26,.17]],[[.12,.27],[.88,.27]],[[.22,.37],[.78,.37],[.78,.61],[.22,.61],[.22,.37]],[[.22,.49],[.78,.49]],[[.5,.14],[.5,.89]],[[.22,.74],[.78,.74]],[[.13,.89],[.87,.89]]],庆:[[[.5,.07],[.53,.18]],[[.2,.21],[.84,.21]],[[.22,.21],[.19,.6],[.1,.9]],[[.29,.49],[.84,.49]],[[.56,.28],[.51,.58],[.24,.89]],[[.52,.56],[.86,.89]]],洪:[[[.13,.19],[.24,.28]],[[.09,.46],[.21,.54]],[[.12,.87],[.24,.66]],[[.33,.33],[.88,.33]],[[.46,.12],[.46,.62]],[[.74,.12],[.74,.62]],[[.28,.62],[.92,.62]],[[.48,.72],[.31,.9]],[[.72,.72],[.89,.9]]],崖:[[[.5,.07],[.5,.24]],[[.24,.14],[.24,.25],[.76,.25]],[[.76,.14],[.76,.26]],[[.18,.35],[.85,.35]],[[.21,.35],[.19,.65],[.11,.9]],[[.36,.49],[.77,.49]],[[.56,.39],[.56,.62]],[[.32,.62],[.82,.62]],[[.36,.75],[.78,.75]],[[.56,.66],[.56,.89]],[[.28,.89],[.87,.89]]],洞:[[[.13,.19],[.24,.28]],[[.09,.46],[.21,.54]],[[.12,.87],[.24,.66]],[[.33,.89],[.33,.15],[.86,.15],[.86,.87],[.75,.82]],[[.43,.33],[.76,.33]],[[.45,.47],[.74,.47],[.74,.71],[.45,.71],[.45,.47]]],火:[[[.21,.37],[.29,.52]],[[.79,.31],[.68,.52]],[[.5,.1],[.48,.48],[.15,.89]],[[.48,.48],[.85,.89]]],锅:[[[.26,.12],[.12,.39]],[[.21,.26],[.38,.26]],[[.15,.42],[.36,.42]],[[.12,.58],[.38,.58]],[[.25,.42],[.25,.83],[.38,.72]],[[.49,.15],[.84,.15],[.84,.41],[.49,.41],[.49,.15]],[[.66,.15],[.66,.39]],[[.44,.49],[.89,.49],[.89,.88],[.78,.82]],[[.44,.49],[.44,.89]],[[.57,.62],[.76,.62],[.76,.78],[.57,.78],[.57,.62]]],山:[[[.5,.1],[.5,.86]],[[.18,.38],[.18,.86],[.82,.86]],[[.82,.34],[.82,.9]]],城:[[[.09,.38],[.32,.38]],[[.21,.16],[.21,.74]],[[.08,.8],[.34,.68]],[[.38,.26],[.85,.26]],[[.38,.26],[.38,.62],[.28,.88]],[[.38,.49],[.58,.49],[.54,.78],[.46,.76]],[[.64,.1],[.72,.72],[.86,.89],[.91,.74]],[[.81,.44],[.58,.82]],[[.77,.1],[.86,.2]]],小:[[[.5,.1],[.5,.85],[.41,.79]],[[.26,.36],[.13,.7]],[[.74,.36],[.87,.7]]],面:[[[.13,.16],[.87,.16]],[[.5,.16],[.43,.32]],[[.16,.32],[.84,.32],[.84,.87],[.16,.87],[.16,.32]],[[.37,.32],[.37,.87]],[[.63,.32],[.63,.87]],[[.37,.5],[.63,.5]],[[.37,.68],[.63,.68]]],茶:[[[.15,.21],[.85,.21]],[[.35,.09],[.35,.31]],[[.65,.09],[.65,.31]],[[.5,.33],[.13,.62]],[[.5,.33],[.87,.62]],[[.28,.62],[.72,.62]],[[.5,.48],[.5,.9]],[[.33,.72],[.19,.86]],[[.67,.72],[.81,.86]]],江:[[[.13,.19],[.26,.29]],[[.09,.46],[.23,.54]],[[.12,.87],[.25,.66]],[[.36,.27],[.86,.27]],[[.61,.27],[.61,.85]],[[.29,.85],[.92,.85]]],李:[[[.2,.24],[.8,.24]],[[.5,.07],[.5,.49]],[[.5,.24],[.16,.49]],[[.5,.24],[.84,.49]],[[.3,.52],[.7,.52],[.5,.64]],[[.5,.64],[.5,.9],[.4,.85]],[[.17,.72],[.83,.72]]],子:[[[.19,.18],[.79,.18],[.51,.41]],[[.51,.41],[.53,.83],[.38,.89]],[[.11,.52],[.89,.52]]],坝:[[[.11,.38],[.36,.38]],[[.24,.16],[.24,.74]],[[.09,.8],[.39,.68]],[[.46,.17],[.85,.17],[.85,.64],[.46,.64],[.46,.17]],[[.65,.32],[.62,.66],[.39,.9]],[[.7,.71],[.89,.9]]],索:[[[.2,.19],[.8,.19]],[[.5,.08],[.5,.32]],[[.15,.34],[.85,.34]],[[.15,.34],[.13,.46]],[[.85,.34],[.82,.46]],[[.48,.38],[.3,.49],[.55,.49]],[[.64,.42],[.28,.64],[.7,.62]],[[.64,.55],[.77,.68]],[[.5,.64],[.5,.9],[.41,.85]],[[.31,.74],[.17,.88]],[[.69,.74],[.83,.88]]],道:[[[.39,.09],[.46,.19]],[[.69,.08],[.6,.19]],[[.34,.24],[.86,.24]],[[.42,.34],[.78,.34],[.78,.74],[.42,.74],[.42,.34]],[[.42,.47],[.78,.47]],[[.42,.6],[.78,.6]],[[.13,.15],[.24,.25]],[[.11,.47],[.23,.47],[.17,.67],[.27,.76],[.11,.88]],[[.23,.78],[.44,.88],[.9,.88]]],夜:[[[.48,.07],[.52,.17]],[[.14,.21],[.86,.21]],[[.35,.26],[.26,.5],[.12,.72]],[[.27,.48],[.27,.9]],[[.6,.28],[.5,.5],[.39,.66]],[[.55,.4],[.82,.4],[.64,.7],[.39,.89]],[[.5,.54],[.86,.89]]],游:[[[.12,.19],[.21,.27]],[[.08,.46],[.18,.54]],[[.11,.86],[.2,.66]],[[.38,.1],[.42,.22]],[[.27,.26],[.54,.26]],[[.37,.26],[.34,.6],[.24,.88]],[[.36,.44],[.49,.44],[.45,.84],[.38,.8]],[[.66,.1],[.57,.34]],[[.62,.26],[.9,.26]],[[.6,.4],[.86,.4],[.72,.52]],[[.72,.52],[.74,.85],[.62,.89]],[[.55,.64],[.91,.64]]],长:[[[.72,.12],[.28,.44]],[[.1,.48],[.9,.48]],[[.32,.12],[.32,.86],[.54,.72]],[[.44,.48],[.86,.88]]],两:[[[.12,.16],[.88,.16]],[[.14,.34],[.86,.34],[.86,.88],[.74,.82]],[[.14,.34],[.14,.88]],[[.38,.16],[.34,.62],[.22,.78]],[[.34,.5],[.46,.72]],[[.64,.16],[.6,.62],[.5,.78]],[[.6,.5],[.74,.72]]],老:[[[.22,.26],[.72,.26]],[[.46,.08],[.46,.46]],[[.12,.46],[.88,.46]],[[.78,.12],[.14,.72]],[[.78,.56],[.44,.7]],[[.42,.54],[.42,.85],[.84,.85],[.88,.72]]]};function ua(i,t,e,n,s,o,{vertical:r=!1,gap:a=.08,lineWidth:c=.095,glow:l=null}={}){i.save(),i.strokeStyle=o,i.lineWidth=Math.max(1.6,s*c),i.lineCap="round",i.lineJoin="round",l&&(i.shadowColor=l,i.shadowBlur=s*.28);const h=[...t],f=s*(1+a);h.forEach((u,p)=>{const g=hg[u];if(!g)return;const y=r?e-s*.5:e-(h.length*f-s*a)*.5+p*f,m=r?n-(h.length*f-s*a)*.5+p*f:n-s*.5;for(const d of g)i.beginPath(),d.forEach(([w,M],_)=>{const D=y+w*s,E=m+M*s;_===0?i.moveTo(D,E):i.lineTo(D,E)}),i.stroke()}),i.restore()}function Le(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Ie(i,{repeatX:t=1,repeatY:e=1,srgb:n=!0}={}){const s=new Il(i);return n&&(s.colorSpace=Ke),(t!==1||e!==1)&&(s.wrapS=di,s.wrapT=di,s.repeat.set(t,e)),s.anisotropy=4,s.needsUpdate=!0,s}function Rn({text:i,latin:t="",bg:e="#240b0a",fg:n="#ffe09a",border:s="#d49a42",glow:o="#ff6a28",vertical:r=!0,width:a=160,height:c=440}){const l=Le(a,c),h=l.getContext("2d"),f=h.createLinearGradient(0,0,r?0:a,r?c:0);if(f.addColorStop(0,e),f.addColorStop(.5,ug(e,16)),f.addColorStop(1,e),h.fillStyle=f,h.fillRect(0,0,a,c),h.strokeStyle=s,h.lineWidth=6,h.strokeRect(8,8,a-16,c-16),h.lineWidth=2,h.strokeRect(16,16,a-32,c-32),r){const u=t?c-92:c-56,p=Math.min(a*.62,u/([...i].length*1.1));ua(h,i,a*.5,t?c*.44:c*.5,p,n,{vertical:!0,gap:.12,lineWidth:.105,glow:o}),t&&(h.fillStyle=n,h.font="bold 20px Georgia, serif",h.textAlign="center",h.textBaseline="middle",h.fillText(t,a*.5,c-42))}else{const u=Math.min(c*.56,(a-60)/([...i].length*1.16));ua(h,i,a*.5,t?c*.4:c*.5,u,n,{vertical:!1,gap:.16,lineWidth:.105,glow:o}),t&&(h.fillStyle=n,h.font=`bold ${Math.round(c*.16)}px Georgia, serif`,h.textAlign="center",h.textBaseline="middle",h.fillText(t,a*.5,c*.8))}return Ie(l,{srgb:!0})}function ug(i,t){const e=parseInt(i.slice(1),16),n=Math.min(255,Math.max(0,(e>>16&255)+t)),s=Math.min(255,Math.max(0,(e>>8&255)+t)),o=Math.min(255,Math.max(0,(e&255)+t));return`rgb(${n},${s},${o})`}function da({baseColor:i="#283340",mullion:t="#1a212b",cols:e=8,rows:n=16,litRatio:s=.52,warmPalette:o=["#ffd796","#ffbc6b","#fff0cf","#ffe1a8","#bcd8f2"],seed:r=11,isOldApartment:a=!1}){const h=Le(256,512),f=Le(256,512),u=h.getContext("2d"),p=f.getContext("2d");u.fillStyle=i,u.fillRect(0,0,256,512),p.fillStyle="#000000",p.fillRect(0,0,256,512);let g=r*9301+49297;const y=()=>(g=(g*9301+49297)%233280,g/233280);if(a){for(let _=0;_<512;_+=6)u.fillStyle=_%24===0?"rgba(0,0,0,0.12)":"rgba(255,255,255,0.04)",u.fillRect(0,_,256,2);for(let _=0;_<30;_++){const D=y()*256;u.fillStyle="rgba(38, 30, 22, 0.08)",u.fillRect(D,0,3+y()*8,512*(.2+y()*.8))}}else for(let _=0;_<n;_++){const D=_/n*512;u.fillStyle=t,u.fillRect(0,D,256,3)}const m=256/e,d=512/n,w=a?m*.2:m*.12,M=a?d*.22:d*.18;for(let _=0;_<n;_++)for(let D=0;D<e;D++){const E=D*m+w,T=_*d+M,P=m-w*2,S=d-M*2,v=y()<s,L=.72+y()*.35;if(v){const z=o[Math.floor(y()*o.length)];u.fillStyle=a?"#5f5242":"#3a4b5c",u.fillRect(E,T,P,S);const W=p.createLinearGradient(E,T,E,T+S);W.addColorStop(0,z),W.addColorStop(1,"#d89c4f"),p.globalAlpha=a?.68+y()*.32:.45+y()*.52,p.fillStyle=W,p.fillRect(E,T,P,S),y()<.35&&(p.fillStyle="rgba(0,0,0,0.42)",p.fillRect(E,T,P*(.25+y()*.25),S)),p.globalAlpha=1}else u.fillStyle=a?`rgb(${Math.round(32*L)},${Math.round(36*L)},${Math.round(40*L)})`:`rgb(${Math.round(28*L)},${Math.round(42*L)},${Math.round(56*L)})`,u.fillRect(E,T,P,S),u.fillStyle="rgba(180,210,235,0.09)",u.fillRect(E+1,T+1,P*.38,S*.65);a&&(u.strokeStyle="rgba(20,16,14,0.45)",u.lineWidth=1.5,u.strokeRect(E,T,P,S))}return{map:Ie(h,{srgb:!0}),emissiveMap:Ie(f,{srgb:!0})}}function dg(){const i=Le(128,128),t=Le(128,128),e=i.getContext("2d"),n=t.getContext("2d"),s=e.createRadialGradient(64,64,8,64,64,78);s.addColorStop(0,"#ffd480"),s.addColorStop(1,"#c97228"),e.fillStyle=s,e.fillRect(0,0,128,128),n.fillStyle="#ffbe55",n.fillRect(0,0,128,128);for(const o of[e,n]){o.strokeStyle=o===e?"#3b1c12":"#090300",o.lineWidth=10,o.strokeRect(4,4,120,120),o.lineWidth=6;for(let r=1;r<4;r++){const a=r*32;o.beginPath(),o.moveTo(a,0),o.lineTo(a,128),o.moveTo(0,a),o.lineTo(128,a),o.stroke()}o.lineWidth=4,o.beginPath(),o.moveTo(64,18),o.lineTo(110,64),o.lineTo(64,110),o.lineTo(18,64),o.closePath(),o.stroke()}return{map:Ie(i,{repeatX:1,repeatY:1}),emissiveMap:Ie(t,{repeatX:1,repeatY:1})}}function fg(){const i=Le(512,256),t=i.getContext("2d");t.fillStyle="#312018",t.fillRect(0,0,512,256);for(let H=0;H<256;H++){const q=Math.sin(H*.09)*8+Math.sin(H*.34)*4,gt=Math.round(38+(Math.sin(H*.14+q*.05)*.5+.5)*20);t.fillStyle=`rgb(${gt+16},${gt+2},${gt-6})`,t.fillRect(0,H,512,1.5)}const e=Ie(i,{repeatX:3,repeatY:1}),n=Le(1024,144),s=n.getContext("2d"),o=s.createLinearGradient(0,0,1024,144);o.addColorStop(0,"#1e1610"),o.addColorStop(.5,"#2b2016"),o.addColorStop(1,"#1a130e"),s.fillStyle=o,s.fillRect(0,0,1024,144),s.strokeStyle="#dfb56a",s.lineWidth=4,s.strokeRect(10,10,1004,124),s.lineWidth=1.5,s.strokeRect(18,18,988,108);for(const[H,q]of[[34,34],[990,34],[34,110],[990,110]])s.fillStyle="#e5c177",s.beginPath(),s.arc(H,q,5,0,Math.PI*2),s.fill();ua(s,"重庆",238,60,56,"#f1cd82",{gap:.24,lineWidth:.095}),s.fillStyle="#f2d089",s.font="bold 42px Georgia, serif",s.textAlign="left",s.textBaseline="middle",s.fillText("·  CHONGQING",330,62),s.fillStyle="rgba(229, 193, 119, 0.78)",s.font="600 18px Georgia, serif",s.textAlign="center",s.fillText("THE 8D MOUNTAIN CITY  ·  HONGYADONG & JIALING RIVER  ·  29°33'N 106°33'E",512,106);const r=Ie(n),a=Le(512,256),c=a.getContext("2d"),l=[[0,"#6c6860"],[.14,"#7d7567"],[.26,"#56524b"],[.39,"#867b69"],[.54,"#59554e"],[.68,"#464542"],[.82,"#3a3b3b"],[1,"#2a2d2f"]];for(let H=0;H<256;H++){const q=H/256;let gt=l[0][1];for(let vt=1;vt<l.length;vt++)q>=l[vt-1][0]&&(gt=l[vt][1]);c.fillStyle=gt,c.fillRect(0,H,512,1.5),(H%13===0||H%29===0)&&(c.fillStyle="rgba(18,14,12,0.34)",c.fillRect(0,H+Math.sin(H)*1.5,512,2))}for(let H=0;H<650;H++){const q=H*73%512,gt=H*41%256;c.fillStyle=H%2===0?"rgba(255,240,210,0.06)":"rgba(10,8,8,0.14)",c.fillRect(q,gt,10+H%18,3)}const h=Ie(a,{repeatX:2,repeatY:1}),f=Le(256,256),u=f.getContext("2d");u.fillStyle="#8b7b6a",u.fillRect(0,0,256,256);for(let H=0;H<1200;H++){const q=H*97%256,gt=H*53%256,vt=4+H%14;u.fillStyle=H%3===0?"rgba(65,55,44,0.22)":H%3===1?"rgba(155,140,120,0.16)":"rgba(72,95,62,0.14)",u.fillRect(q,gt,vt,vt*.7)}const p=Ie(f,{repeatX:4,repeatY:4}),g=Le(256,256),y=g.getContext("2d");y.fillStyle="#48683e",y.fillRect(0,0,256,256);for(let H=0;H<1600;H++){const q=H*113%256,gt=H*67%256;y.fillStyle=H%3===0?"rgba(110,145,78,0.25)":H%3===1?"rgba(42,68,36,0.28)":"rgba(130,130,72,0.12)",y.fillRect(q,gt,5+H%7,4+H%6)}const m=Ie(g,{repeatX:5,repeatY:5}),d=Le(256,256),w=d.getContext("2d");w.fillStyle="#8b8175",w.fillRect(0,0,256,256);for(let H=0;H<12;H++){const q=H*21.3,gt=H%2*21;for(let vt=-1;vt<7;vt++){const wt=vt*42+gt,B=128+(H*17+vt*31)%34-17;w.fillStyle=`rgb(${B},${B-5},${B-13})`,w.fillRect(wt+2,q+2,38,17.5)}}const M=Ie(d,{repeatX:3,repeatY:2}),_=Le(256,256),D=_.getContext("2d");D.fillStyle="#736d66",D.fillRect(0,0,256,256);for(let H=0;H<256;H+=32)for(let q=0;q<256;q+=32){const gt=(q*3+H*5)%24-12;D.fillStyle=`rgb(${124+gt},${116+gt},${108+gt})`,D.fillRect(q+1.5,H+1.5,29,29)}const E=Ie(_,{repeatX:8,repeatY:4}),T=Le(256,256),P=T.getContext("2d");P.fillStyle="#33363b",P.fillRect(0,0,256,256);for(let H=0;H<1400;H++)P.fillStyle=H%2===0?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.08)",P.fillRect(H*89%256,H*59%256,3,2);P.fillStyle="rgba(235,235,230,0.78)",P.fillRect(0,12,256,6),P.fillRect(0,238,256,6),P.fillStyle="#eab644",P.fillRect(0,118,256,6),P.fillRect(0,132,256,6),P.fillStyle="rgba(255,255,255,0.34)";for(let H=8;H<256;H+=64)P.fillRect(H,66,28,4),P.fillRect(H,186,28,4);const S=Ie(T,{repeatX:1,repeatY:1}),v=Le(256,256),L=v.getContext("2d");L.fillStyle="#252930",L.fillRect(0,0,256,256);for(let H=0;H<256;H+=16){const q=L.createLinearGradient(H,0,H+16,0);q.addColorStop(0,"#181b21"),q.addColorStop(.5,"#3b4048"),q.addColorStop(1,"#181b21"),L.fillStyle=q,L.fillRect(H,0,16,256)}for(let H=0;H<256;H+=22)L.fillStyle="rgba(0,0,0,0.32)",L.fillRect(0,H,256,3);const z=Ie(v,{repeatX:4,repeatY:2}),W=Le(128,128),X=W.getContext("2d"),j=X.createRadialGradient(64,64,2,64,64,62);j.addColorStop(0,"rgba(255, 244, 214, 1)"),j.addColorStop(.25,"rgba(255, 196, 108, 0.65)"),j.addColorStop(.6,"rgba(255, 118, 42, 0.18)"),j.addColorStop(1,"rgba(255, 80, 20, 0)"),X.fillStyle=j,X.fillRect(0,0,128,128);const Q=Ie(W),ot=Le(128,128),O=ot.getContext("2d"),yt=O.createRadialGradient(64,64,6,64,64,60);yt.addColorStop(0,"rgba(255,255,255,0.68)"),yt.addColorStop(.45,"rgba(240,245,248,0.28)"),yt.addColorStop(1,"rgba(235,240,245,0)"),O.fillStyle=yt,O.fillRect(0,0,128,128);const it=Ie(ot),rt=Le(256,256),dt=rt.getContext("2d");dt.fillStyle="#fff3d4",dt.beginPath(),dt.arc(128,128,120,0,Math.PI*2),dt.fill(),dt.strokeStyle="#6c4923",dt.lineWidth=10,dt.stroke();for(let H=0;H<12;H++){const q=H/12*Math.PI*2;dt.strokeStyle="#2d1c10",dt.lineWidth=H%3===0?8:4,dt.beginPath(),dt.moveTo(128+Math.cos(q)*84,128+Math.sin(q)*84),dt.lineTo(128+Math.cos(q)*106,128+Math.sin(q)*106),dt.stroke()}dt.strokeStyle="#20130a",dt.lineWidth=9,dt.lineCap="round",dt.beginPath(),dt.moveTo(128,128),dt.lineTo(128,66),dt.stroke(),dt.lineWidth=6,dt.beginPath(),dt.moveTo(128,128),dt.lineTo(184,154),dt.stroke();const Pt=Ie(rt),J=dg(),tt={hongyadongMain:Rn({text:"洪崖洞",latin:"HONGYADONG",vertical:!1,width:420,height:150,bg:"#2c0a08",fg:"#ffd980",border:"#e3a645",glow:"#ff6e1f"}),hotpot:Rn({text:"重庆火锅",latin:"HOTPOT",vertical:!0,width:150,height:420,bg:"#300909",fg:"#ffe090",border:"#d9452d",glow:"#ff3c1f"}),hotpotHoriz:Rn({text:"老火锅",latin:"CHONGQING HOTPOT",vertical:!1,width:420,height:140,bg:"#3a0a08",fg:"#ffe39c",border:"#e39e3f",glow:"#ff421e"}),noodles:Rn({text:"山城小面",latin:"NOODLES",vertical:!0,width:150,height:420,bg:"#161b26",fg:"#fff1b8",border:"#e39836",glow:"#ff962e"}),teahouse:Rn({text:"山城茶",latin:"TEA HOUSE",vertical:!0,width:150,height:360,bg:"#15251f",fg:"#f4dfab",border:"#b89652",glow:"#65cf99"}),riverView:Rn({text:"两江夜游",latin:"RIVER CRUISE",vertical:!1,width:420,height:140,bg:"#12182b",fg:"#ffd87a",border:"#e0a448",glow:"#ff9138"}),liziba:Rn({text:"李子坝",latin:"LIZIBA  LINE 2",vertical:!1,width:380,height:140,bg:"#133128",fg:"#e9fff4",border:"#d7bd58",glow:"#4ce09a"}),ropeway:Rn({text:"长江索道",latin:"YANGTZE ROPEWAY",vertical:!1,width:440,height:136,bg:"#6a1813",fg:"#fff0d1",border:"#ebbf66",glow:"#ff6830"}),streetSign:Rn({text:"洪崖",latin:"GATE",vertical:!0,width:130,height:280,bg:"#2c0b09",fg:"#ffe29c",border:"#cf953e",glow:"#ff7b28"})};return{walnut:e,plaque:r,strata:h,sandstone:p,moss:m,masonry:M,plazaStone:E,road:S,roofTiles:z,glowSprite:Q,mistPuff:it,clockFace:Pt,lattice:J,signs:tt}}const jt={golden:{id:"golden",label:"Golden Haze",badge:"Golden Haze · Late-Afternoon Mist",bgHex:"#2e3854",skyTop:"#243a66",skyMid:"#7d6782",skyHorizon:"#f2be85",fogColor:"#9b818c",fogDensity:.0052,sunColor:"#ffd296",sunIntensity:2.45,sunPos:[-32,24,30],hemiSky:"#9fb8df",hemiGround:"#4a3d42",hemiIntensity:1.02,fillColor:"#ff965a",fillIntensity:.72,riverDeep:"#103445",riverShallow:"#1f646e",riverGlint:"#ffd08f",exposure:1.06,emissiveBoost:1.18,windowBoost:.85,mistOpacity:.16,rainFactor:0,umbrellaFactor:0,wetness:0,starOpacity:.15},night:{id:"night",label:"Neon Night",badge:"Neon Night · Two-Rivers Reflections",bgHex:"#0b1428",skyTop:"#070f21",skyMid:"#122245",skyHorizon:"#2a335e",fogColor:"#172342",fogDensity:.0054,sunColor:"#92b6f0",sunIntensity:.92,sunPos:[-26,34,24],hemiSky:"#4a68a6",hemiGround:"#3d241c",hemiIntensity:.78,fillColor:"#ff8038",fillIntensity:1.65,riverDeep:"#091a36",riverShallow:"#1a385c",riverGlint:"#ffbe6a",exposure:1.15,emissiveBoost:1.85,windowBoost:1.48,mistOpacity:.08,rainFactor:0,umbrellaFactor:0,wetness:.25,starOpacity:.92},mist:{id:"mist",label:"Misty Rain",badge:"Misty Rain · River Drizzle",bgHex:"#637a82",skyTop:"#566f7d",skyMid:"#869fa6",skyHorizon:"#c5d1ce",fogColor:"#a2b7ba",fogDensity:.0082,sunColor:"#ebf4f4",sunIntensity:1.35,sunPos:[-18,42,24],hemiSky:"#cee0e2",hemiGround:"#4a5652",hemiIntensity:1.35,fillColor:"#ff9d56",fillIntensity:.65,riverDeep:"#1d4045",riverShallow:"#42726f",riverGlint:"#e0efef",exposure:1.04,emissiveBoost:1.08,windowBoost:.62,mistOpacity:.34,rainFactor:1,umbrellaFactor:1,wetness:.65,starOpacity:0},noon:{id:"noon",label:"Crisp Noon",badge:"Crisp Noon · Sunlit Canyon",bgHex:"#6ea0cc",skyTop:"#2e6aa6",skyMid:"#7cb2de",skyHorizon:"#e5ebe1",fogColor:"#b7cedb",fogDensity:.0038,sunColor:"#fff5e2",sunIntensity:2.9,sunPos:[-22,46,30],hemiSky:"#c6e4fc",hemiGround:"#6f6556",hemiIntensity:1.15,fillColor:"#ffe0b8",fillIntensity:.45,riverDeep:"#0e4b52",riverShallow:"#247f7c",riverGlint:"#fff8ea",exposure:1,emissiveBoost:.32,windowBoost:.16,mistOpacity:.05,rainFactor:0,umbrellaFactor:0,wetness:0,starOpacity:0}},pg=["golden","night","mist","noon"];class mg{constructor(){this.ctx=null,this.master=null,this.rainGain=null,this.enabled=!1,this.hornTimer=null,this.currentRain=0}_init(){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=0,this.master.connect(this.ctx.destination);const e=this.ctx.sampleRate,n=e*4,s=this.ctx.createBuffer(1,n,e),o=s.getChannelData(0);let r=0,a=0,c=0,l=0;for(let y=0;y<n;y++){const m=Math.random()*2-1;r=.997*r+m*.029,a=.985*a+m*.032,c=.95*c+m*.048,l=.85*l+m*.068,o[y]=(r+a+c+l+m*.015)*.55}const h=this.ctx.createBufferSource();h.buffer=s,h.loop=!0;const f=this.ctx.createBiquadFilter();f.type="lowpass",f.frequency.value=340;const u=this.ctx.createGain();u.gain.value=.24,h.connect(f).connect(u).connect(this.master),h.start();const p=this.ctx.createBufferSource();p.buffer=s,p.loop=!0;const g=this.ctx.createBiquadFilter();return g.type="bandpass",g.frequency.value=1850,g.Q.value=.65,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,p.connect(g).connect(this.rainGain).connect(this.master),p.start(),!0}_playDistantHorn(){if(!this.ctx||!this.enabled)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createOscillator(),s=this.ctx.createBiquadFilter(),o=this.ctx.createGain();e.type="sawtooth",n.type="triangle",e.frequency.setValueAtTime(118,t),n.frequency.setValueAtTime(176.5,t),s.type="lowpass",s.frequency.value=280,o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.038,t+.45),o.gain.setValueAtTime(.034,t+1.5),o.gain.exponentialRampToValueAtTime(1e-4,t+2.9),e.connect(s),n.connect(s),s.connect(o).connect(this.master),e.start(t),n.start(t),e.stop(t+3),n.stop(t+3)}toggle(){if(!this.ctx&&!this._init())return!1;this.enabled=!this.enabled;const t=this.ctx.currentTime;return this.enabled?(this.ctx.state==="suspended"&&this.ctx.resume(),this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(.6,t,.25),this._playDistantHorn(),this.hornTimer=window.setInterval(()=>this._playDistantHorn(),24e3)):(this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(0,t,.2),this.hornTimer&&(window.clearInterval(this.hornTimer),this.hornTimer=null)),this.enabled}setRainLevel(t){this.currentRain=t,!(!this.ctx||!this.rainGain)&&this.rainGain.gain.setTargetAtTime(t*.22,this.ctx.currentTime,.5)}dispose(){this.hornTimer&&window.clearInterval(this.hornTimer),this.ctx&&this.ctx.close().catch(()=>{})}}const ee=30,Wn=24,ui=0,un=-2.2,je=1.02,re=1.82,ye=11.5,we=14.8,gg=11.5,_g=9.75;function os(i=20260401){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function ho(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function xg(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,o=t-n,r=s*s*(3-2*s),a=o*o*(3-2*o),c=ho(e,n),l=ho(e+1,n),h=ho(e,n+1),f=ho(e+1,n+1);return c+(l-c)*r+(h-c)*a+(c-l-h+f)*r*a}function $l(i,t,e=3){let n=0,s=.5,o=1;for(let r=0;r<e;r++)n+=s*xg(i*o,t*o),o*=2.02,s*=.5;return n}function ne(i){return 1.6+1.8*Math.sin(i*.085+.5)-.04*i}function vg(i){return 13.5+1*Math.cos(i*.07)}function Se(i){return ne(i)+vg(i)}function Co(i){return ne(i)-3.35}function dn(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function ri(i,t){const e=Se(i),n=t-e;if(n<=0)return-.9;const s=dn(0,.35,n)*1.08,o=Math.hypot((i+21)/11.5,(t-21)/7.5),r=Math.pow(Math.max(0,1-o),1.45)*3.45,a=Math.hypot((i-25)/8.5,(t-20.6)/6.2),c=dn(1,.42,a)*3.25,l=($l(i*.25+11,t*.25-4,2)-.5)*.22*dn(2,5,n),h=dn(1.8,3.6,n);return s+(r+c+l)*h}function el({xMin:i,xMax:t,zFuncMin:e,zFuncMax:n,segX:s,segZ:o,heightFn:r,topMat:a,sideMat:c}){const l=new Gt,h=s+1,f=[],u=[],p=[],g=[];for(let w=0;w<=o;w++){const M=w/o,_=[];for(let D=0;D<=s;D++){const E=D/s,T=i+(t-i)*E,P=e(T),S=n(T),v=P+(S-P)*M,L=r(T,v,E,M);f.push(T,L,v),u.push(T*.08,v*.08),_.push([T,L,v])}g.push(_)}for(let w=0;w<o;w++)for(let M=0;M<s;M++){const _=w*h+M,D=_+1,E=_+h,T=E+1;p.push(_,E,D,D,E,T)}const y=new _e;y.setAttribute("position",new te(f,3)),y.setAttribute("uv",new te(u,2)),y.setIndex(p),y.computeVertexNormals();const m=new I(y,a);m.receiveShadow=!0,m.castShadow=!0,l.add(m);function d(w,M=!1){const _=[],D=[],E=[];let T=0;for(let v=0;v<w.length;v++){const[L,z,W]=w[v];v>0&&(T+=Math.hypot(L-w[v-1][0],W-w[v-1][2])),_.push(L,z,W),D.push(T*.08,(z-un)*.09),_.push(L,un,W),D.push(T*.08,0)}for(let v=0;v<w.length-1;v++){const L=v*2,z=L+1,W=L+2,X=L+3;M?E.push(L,W,z,z,W,X):E.push(L,z,W,z,X,W)}const P=new _e;P.setAttribute("position",new te(_,3)),P.setAttribute("uv",new te(D,2)),P.setIndex(E),P.computeVertexNormals();const S=new I(P,c);S.receiveShadow=!0,S.castShadow=!0,l.add(S)}return d(g[0],!0),d(g[o],!1),d(g.map(w=>w[0]),!1),d(g.map(w=>w[s]),!0),l}function uo({xMin:i,xMax:t,segs:e,zStartFn:n,zEndFn:s,y:o,thickness:r,mat:a,uvScaleX:c=.14,uvScaleZ:l=1}){const h=new _e,f=[],u=[],p=[];for(let w=0;w<=e;w++){const M=w/e,_=i+(t-i)*M,D=n(_),E=s(_);f.push(_,o,D,_,o,E),u.push(_*c,0,_*c,l)}for(let w=0;w<e;w++){const M=w*2,_=M+1,D=M+2,E=M+3;p.push(M,_,D,_,E,D)}h.setAttribute("position",new te(f,3)),h.setAttribute("uv",new te(u,2)),h.setIndex(p),h.computeVertexNormals();const g=new I(h,a);if(g.receiveShadow=!0,g.castShadow=!1,!r||r<=0)return g;const y=new Gt;y.add(g);const m=a.clone();function d(w,M){const _=[],D=[],E=[];for(let S=0;S<=e;S++){const v=S/e,L=i+(t-i)*v,z=w(L);_.push(L,o,z,L,o-r,z),D.push(L*.1,1,L*.1,0)}for(let S=0;S<e;S++){const v=S*2,L=v+1,z=v+2,W=v+3;M?E.push(v,z,L,L,z,W):E.push(v,L,z,L,W,z)}const T=new _e;T.setAttribute("position",new te(_,3)),T.setAttribute("uv",new te(D,2)),T.setIndex(E),T.computeVertexNormals();const P=new I(T,m);P.receiveShadow=!0,P.castShadow=!0,y.add(P)}return d(n,!0),d(s,!1),y}function yg(i){const t=new Gt;t.name="diorama-terrain-base";const e=ee*2,n=Wn*2,s=new ut({map:i.walnut,roughness:.42,metalness:.08}),o=new ut({color:2365202,roughness:.55,metalness:.1}),r=new ut({color:13212759,roughness:.28,metalness:.85}),a=new I(new et(e+1.2,2.35,n+1.2),s);a.position.set(0,-3.52,0),a.receiveShadow=!0,a.castShadow=!0,t.add(a);const c=new I(new et(e+2.1,.72,n+2.1),o);c.position.set(0,-4.84,0),c.receiveShadow=!0,c.castShadow=!0,t.add(c);const l=new I(new et(e+1.38,.16,n+1.38),r);l.position.set(0,-2.28,0),t.add(l);const h=new I(new et(e+2.22,.08,n+2.22),r);h.position.set(0,-4.46,0),t.add(h);const f=new et(15.6,1.32,.16),u=new I(f,r);u.position.set(0,-3.56,Wn+.64),t.add(u);const p=new ut({map:i.plaque,roughness:.34,metalness:.72}),g=new I(new on(15.1,1.06),p);g.position.set(0,-3.56,Wn+.73),t.add(g);const y=new ut({color:1911594,map:i.sandstone,roughness:.96,metalness:0}),m=new I(new et(e-.04,.35,n-.04),y);m.position.set(0,un-.16,0),m.receiveShadow=!0,t.add(m);const d=new ut({map:i.strata,bumpMap:i.strata,bumpScale:.18,roughness:.9,metalness:.02}),w=new ut({map:i.sandstone,bumpMap:i.sandstone,bumpScale:.2,roughness:.9,metalness:.02,color:8222315}),M=new ut({color:4942148,map:i.moss,roughness:.95,metalness:0}),_=new ut({map:i.plazaStone,bumpMap:i.plazaStone,bumpScale:.05,roughness:.82,metalness:.05}),D=new ut({map:i.road,roughness:.72,metalness:.06}),E=new ut({map:i.masonry,bumpMap:i.masonry,bumpScale:.12,roughness:.86,color:12036760}),T=el({xMin:-ee,xMax:ee,zFuncMin:()=>-Wn,zFuncMax:nt=>ne(nt)-4.6,segX:72,segZ:44,heightFn:(nt,ft)=>{const x=ne(nt)-4.6-ft,N=dn(-14.5,-12,nt)*(1-dn(-7.5,-5.8,nt)),k=dn(-25.8,-24.2,nt)*(1-dn(-15.2,-13.8,nt)),G=.6+N*3+k*3.6,K=G+5.2+(N?1.4:0),St=dn(G,K,x);let Mt=re+St*(ye-re);const Ct=dn(-18.5,-24,ft)*.9;Mt+=Ct;const kt=4*St*(1-St),ct=($l(nt*.32+4.2,ft*.38-1.7,3)-.45)*1.15*kt,xt=k*(1-dn(0,5.5,x));return Mt=Mt*(1-xt)+re*xt,Mt+ct},topMat:w,sideMat:d});t.add(T);const P=new I(new et(e-.08,1.35,14.5),_);P.position.set(0,ye-.62,-16.72),P.receiveShadow=!0,t.add(P);const S=new ut({color:7301472,bumpMap:i.sandstone,bumpScale:.14,roughness:.92,metalness:.02,flatShading:!0}),v=new Bt(1,1.18,.95,7,1),L=v.attributes.position,z=os(99412);for(let nt=0;nt<L.count;nt++)L.setX(nt,L.getX(nt)*(.86+z()*.28)),L.setZ(nt,L.getZ(nt)*(.86+z()*.28));v.computeVertexNormals();const W=new Mu(v,S,46),X=new be;for(let nt=0;nt<46;nt++){let ft,A,x,N,k,G;nt<10?(ft=-28.6+z()*3.8,x=-8.4+z()*3,A=2.1+z()*7.2,x>-8.6&&x<-5.2&&A>5&&A<9.8&&(A=10.6),N=1.4+z()*1.4,k=.8+z()*1.4,G=1.2+z()*1.2):nt<24?(ft=16.5+z()*12.2,x=ne(ft)-9+z()*3.4,A=2.4+z()*6.8,N=1.6+z()*1.7,k=.7+z()*1.2,G=1.2+z()*1.4):(ft=-28+z()*56,x=Se(ft)-.1+z()*.55,A=-.15+z()*.3,N=.7+z()*1.1,k=.38+z()*.45,G=.6+z()*.9),X.position.set(ft,A,x),X.scale.set(N,k,G),X.rotation.set((z()-.5)*.18,z()*Math.PI*2,(z()-.5)*.18),X.updateMatrix(),W.setMatrixAt(nt,X.matrix)}W.instanceMatrix.needsUpdate=!0,W.castShadow=!0,W.receiveShadow=!0,t.add(W);const j=uo({xMin:-ee,xMax:ee,segs:64,zStartFn:nt=>ne(nt)-4.85,zEndFn:nt=>ne(nt)-1.85,y:re,thickness:.88,mat:D,uvScaleX:.25,uvScaleZ:1});j.name="binjiang-road",t.add(j);const Q=uo({xMin:-ee,xMax:ee,segs:64,zStartFn:nt=>ne(nt)-1.92,zEndFn:nt=>ne(nt)-1.62,y:re+.08,thickness:.88,mat:_,uvScaleX:.2,uvScaleZ:.3});t.add(Q);const ot=uo({xMin:-ee,xMax:ee,segs:64,zStartFn:nt=>ne(nt)-1.75,zEndFn:nt=>ne(nt)+.15,y:je,thickness:un*-1+je,mat:E,uvScaleX:.18,uvScaleZ:.65});ot.name="north-promenade",t.add(ot);const O=new ut({color:1447703,roughness:.95});for(let nt=-22;nt<=24;nt+=9.5){if(Math.abs(nt-we)<3)continue;const ft=ne(nt)+.18,A=new I(new Bt(.45,.45,.32,12,1,!1,0,Math.PI),O);A.rotation.set(Math.PI/2,0,0),A.position.set(nt,.18,ft),t.add(A)}const yt=new I(new et(7.2,.6,5.4),_);yt.position.set(-10.1,re-.27,ne(-10.1)-6.8),yt.receiveShadow=!0,t.add(yt);const it=new ut({color:15263196,roughness:.72}),rt=1.5,dt=Co(rt);for(let nt=-3;nt<=3;nt++){const ft=new I(new et(.95,.025,.22),it);ft.position.set(rt,re+.016,dt+nt*.42),t.add(ft)}new ut({map:i.strata,roughness:.9,color:8285533});const Pt=new I(new et(.4,ye-un,15),d);Pt.position.set(ee-.15,(ye+un)*.5,-16.5),t.add(Pt);const J=el({xMin:-ee,xMax:ee,zFuncMin:nt=>Se(nt),zFuncMax:()=>Wn,segX:68,segZ:28,heightFn:(nt,ft)=>ri(nt,ft),topMat:M,sideMat:d});J.name="south-bank-terrain",t.add(J);const tt=uo({xMin:-ee,xMax:ee,segs:64,zStartFn:nt=>Se(nt)-.12,zEndFn:nt=>Se(nt)+2.15,y:je+.08,thickness:3.3,mat:E,uvScaleX:.16,uvScaleZ:.65});tt.name="south-promenade",t.add(tt);const H=new I(new Bt(4.2,4.7,1.3,12),_);H.position.set(25,3.65,20),H.receiveShadow=!0,H.castShadow=!0,t.add(H);const q=new I(new Bt(4.1,4.6,.9,8),_);q.position.set(-21,4.1,20.8),q.receiveShadow=!0,q.castShadow=!0,t.add(q);const gt=new I(new et(14.5,.18,4),_);gt.position.set(-1.5,1.15,19.6),gt.receiveShadow=!0,t.add(gt);const vt=new ut({color:6112046,roughness:.85}),wt=Se(-3.2)-1.1,B=new I(new et(3.2,.2,2.5),vt);B.position.set(-3.2,.42,wt),B.castShadow=!0,B.receiveShadow=!0,t.add(B);for(const nt of[-1.3,0,1.3])for(const ft of[-1,.8]){const A=new I(new Bt(.11,.13,1.75,8),vt);A.position.set(-3.2+nt,.05,wt+ft),t.add(A)}const F=new Ra({color:1597793,transparent:!0,opacity:.62,roughness:.08,metalness:.05,clearcoat:.85,clearcoatRoughness:.08,depthWrite:!1,side:Oe}),V=Se(-ee)-ne(-ee)+.4,b=new I(new on(V,ui-un),F);b.rotation.y=-Math.PI/2,b.position.set(-ee,(ui+un)*.5,(ne(-ee)+Se(-ee))*.5),t.add(b);const mt=Se(ee)-ne(ee)+.4,C=new I(new on(mt,ui-un),F);C.rotation.y=Math.PI/2,C.position.set(ee,(ui+un)*.5,(ne(ee)+Se(ee))*.5),t.add(C);const lt=new ut({color:1184534,roughness:.95}),st=new ut({map:i.masonry,roughness:.88,color:9273972});for(const nt of[-1,1]){const ft=nt*(ee-.1),A=Co(ft),x=new I(new et(.6,2.2,3.2),lt);x.position.set(ft+nt*.12,re+1,A),t.add(x);const N=new I(new et(1.1,.55,4.1),st);N.position.set(ft-nt*.35,re+2.25,A),t.add(N);const k=new I(new et(1.1,2.2,.52),st);k.position.set(ft-nt*.35,re+1.1,A-1.78),t.add(k);const G=k.clone();G.position.z=A+1.78,t.add(G)}return{group:t,resinMat:F,cliffMat:w,stonePlazaMat:_,asphaltMat:D,grassMossMat:M,leveeMat:E}}function xs(i,t,e,n,s,o,{curved:r=!0,hip:a=!0}={}){const c=new Gt,l=16,h=8,f=new et(i,e,t,l,1,h),u=f.attributes.position,p=i*.5,g=t*.5;for(let w=0;w<u.count;w++){let M=u.getX(w),_=u.getY(w),D=u.getZ(w);const E=M/p,T=D/g,P=Math.abs(T),S=Math.abs(E);if(_>0){const v=a?Math.pow(P,.85):P;if(_=e*.5*(1-v*.92),a){const L=Math.max(0,S-.65)/.35;_-=L*e*.38*(1-P*.35)}if(r){const L=Math.pow(S,2.2)*Math.pow(P,1.8);_+=L*e*.62,M+=Math.sign(E)*L*.22,D+=Math.sign(T)*L*.22}}else{if(r){const v=Math.pow(S,2.2)*Math.pow(P,1.8);_+=v*e*.42,M+=Math.sign(E)*v*.22,D+=Math.sign(T)*v*.22}_=-e*.14+(_+e*.5)*.1}u.setXYZ(w,M,_,D)}f.computeVertexNormals();const y=new I(f,n);y.position.y=e*.22,y.castShadow=!0,y.receiveShadow=!0,c.add(y);const m=a?i*.72:i*.98,d=new I(new et(m,.14,.22),o);d.position.y=e*.72,c.add(d);for(const w of[-1,1]){const M=new I(new et(.18,.26,.18),s);M.position.set(w*(m*.5+.02),e*.82,0),M.rotation.z=w*-.25,c.add(M)}return c}function Mg(i){return Math.max(0,Math.min(1,i))}function nl(i,t,e,n){const s=new Gt,o=new Un(i,t,6,3),r=o.attributes.position;for(let l=0;l<r.count;l++){const h=r.getX(l),f=r.getY(l),u=r.getZ(l),p=Math.hypot(h,u),g=Mg((f+t*.5)/t),m=1+Math.pow(Math.max(0,1-g),2.2)*.24,d=p>i*.65?Math.pow(p/i,2)*.16:0;r.setXYZ(l,h*m,f+d,u*m)}o.computeVertexNormals();const a=new I(o,e);a.castShadow=!0,a.receiveShadow=!0,s.add(a);const c=new I(new Bt(.03,.1,.65,8),n);return c.position.y=t*.5+.25,s.add(c),s}function wg(i){const t=new Gt;t.name="hongyadong-complex";const e=os(88816),n=[],s=[],o=[],r=[],a=new ut({color:3546646,roughness:.76,metalness:.05}),c=new ut({color:6041887,roughness:.72}),l=new ut({color:10889757,roughness:.52,metalness:.06}),h=new ut({color:14922069,emissive:8145426,emissiveIntensity:.35,roughness:.36,metalness:.65});n.push({mat:h,base:.52,kind:"sign"});const f=new ut({color:16765301,emissive:16752440,emissiveIntensity:1.05,roughness:.35});n.push({mat:f,base:1.15,kind:"lantern"});const u=new ut({map:i.roofTiles,bumpMap:i.roofTiles,bumpScale:.08,color:5397358,roughness:.52,metalness:.22}),p=new ut({map:i.masonry,bumpMap:i.masonry,bumpScale:.12,color:8024424,roughness:.88}),g=new ut({map:i.lattice.map,emissiveMap:i.lattice.emissiveMap,emissive:16756556,emissiveIntensity:1.15,roughness:.5});n.push({mat:g,base:1.18,kind:"window"});function y(x,N=1){const k=i.lattice.map.clone(),G=i.lattice.emissiveMap.clone();k.wrapS=k.wrapT=di,G.wrapS=G.wrapT=di,k.repeat.set(x,N),G.repeat.set(x,N),k.needsUpdate=!0,G.needsUpdate=!0;const K=new ut({map:k,emissiveMap:G,emissive:16754242,emissiveIntensity:1.2,roughness:.45});return n.push({mat:K,base:1.22,kind:"window"}),K}const m=new ut({color:15083802,emissive:16726804,emissiveIntensity:1.85,roughness:.42});n.push({mat:m,base:1.85,kind:"lantern"});const d=new ut({color:16755243,emissive:16744984,emissiveIntensity:1.55,roughness:.4});n.push({mat:d,base:1.55,kind:"lantern"});const w=new Me(.16,10,8);w.scale(1,1.18,1);const M=new Bt(.08,.08,.05,8);function _(x,N,k,G=!1,K=!0,St=1){const Mt=new Gt;Mt.position.set(x,N,k);const Ct=new I(new Bt(.012,.012,.18,4),a);Ct.position.y=-.09,Mt.add(Ct);const kt=new I(w,G?d:m);kt.scale.setScalar(St),kt.position.y=-.26*St-.06,Mt.add(kt);const ct=new I(M,h);ct.position.y=-.09*St-.05,Mt.add(ct);const xt=new I(M,h);xt.position.y=-.44*St-.06,Mt.add(xt);const Rt=new I(new Bt(.015,.03,.14*St,5),h);if(Rt.position.y=-.54*St-.06,Mt.add(Rt),K){const At=new Dn({map:i.glowSprite,color:G?16762472:16736809,transparent:!0,opacity:.42,blending:jn,depthWrite:!1}),Tt=new Xn(At);Tt.scale.setScalar(1.38*St),Tt.position.y=kt.position.y,Mt.add(Tt),o.push({mat:At,base:.42,phase:e()*Math.PI*2})}t.add(Mt),s.push({pivot:Mt,phase:e()*Math.PI*2,amp:.04+e()*.035})}function D({cx:x,cz:N,yBottom:k,width:G,depth:K,height:St,overhang:Mt=0,addRoof:Ct=!0,roofH:kt=1,stilts:ct=!0,lanternStep:xt=1.35}){const Rt=new Gt;Rt.position.set(x,k,N);const At=new I(new et(G,St,K-Mt),a);At.position.set(0,St*.5,-Mt*.5),At.castShadow=!0,At.receiveShadow=!0,Rt.add(At);const Tt=y(Math.max(2,Math.round((G-.5)/1.4)),1),Wt=new I(new et(G-.5,St*.72,.25),Tt);Wt.position.set(0,St*.48,K*.5-.38),Rt.add(Wt);const Ht=new I(new et(G+.35,.16,K+.45),c);if(Ht.position.set(0,.08,.18),Ht.castShadow=!0,Ht.receiveShadow=!0,Rt.add(Ht),ct){const _t=Math.max(4,Math.round(G/1.8));for(let Lt=0;Lt<=_t;Lt++){const It=-G*.48+Lt/_t*G*.96,Yt=new I(new et(.11,1.05,.11),c);Yt.position.set(It,-.34,K*.5-.16),Yt.rotation.x=.52,Yt.castShadow=!0,Rt.add(Yt);const me=new I(new Bt(.085,.095,St,6),l);me.position.set(It,St*.5,K*.5+.16),me.castShadow=!0,Rt.add(me)}}for(const _t of[-1,1]){const Lt=new I(new et(.2,St*.68,K*.62),g);Lt.position.set(_t*(G*.5-.06),St*.48,-.1),Rt.add(Lt)}const Jt=new I(new et(G+.42,.09,.1),l);Jt.position.set(0,.54,K*.5+.34),Rt.add(Jt);const Y=new I(new et(G+.42,.05,.06),h);Y.position.set(0,.32,K*.5+.34),Rt.add(Y);const Dt=Math.max(6,Math.round(G/.8));for(let _t=0;_t<=Dt;_t++){const Lt=-G*.5+_t/Dt*G,It=new I(new et(.06,.46,.06),l);It.position.set(Lt,.31,K*.5+.34),Rt.add(It)}if(Ct){const _t=xs(G+1.45,K+1.55,kt,u,h,f);_t.position.set(0,St-.02,.24),Rt.add(_t)}t.add(Rt);const pt=Math.max(3,Math.floor(G/xt));for(let _t=0;_t<pt;_t++){const Lt=x-G*.46+_t/Math.max(1,pt-1)*G*.92,It=k+St-.05,Yt=N+K*.5+.58;_(Lt,It,Yt,_t%4===2,_t%2===0,.92)}}const E=1.5,T=-3.15,P=new I(new et(15.2,2.2,6.8),p);P.position.set(E,re+1.02,T-3.4),P.castShadow=!0,P.receiveShadow=!0,t.add(P);const S=new ut({color:1970444,roughness:.9});for(let x=-4.8;x<=7.8;x+=2.52){const N=new I(new et(1.72,1.52,.34),g);N.position.set(x,re+.78,T-.05),t.add(N);const k=new I(new et(2.04,1.82,.22),S);k.position.set(x,re+.88,T-.14),t.add(k)}const v=xs(4.6,1.9,.92,u,h,f);v.position.set(E,re+2.02,T+.52),t.add(v);for(const x of[-1.7,1.7]){const N=new I(new Bt(.14,.17,2.1,10),l);N.position.set(E+x,re+1.05,T+.98),N.castShadow=!0,t.add(N)}const L=new ut({map:i.signs.hongyadongMain,emissiveMap:i.signs.hongyadongMain,emissive:16754757,emissiveIntensity:1.45,roughness:.35});n.push({mat:L,base:1.48,kind:"sign"});const z=new I(new et(3.2,1.08,.18),L);z.position.set(E,re+2.95,T+1.15),t.add(z);const W=new I(new et(4.2,1.42,.2),L);W.position.set(E,8.95,T+1.25),t.add(W),D({cx:E-.1,cz:T-2.65,yBottom:3.9,width:14.8,depth:5.9,height:1.9,overhang:.7,roofH:.85,lanternStep:1.25}),D({cx:E-3.6,cz:T-2.9,yBottom:5.8,width:7.4,depth:5.4,height:1.95,overhang:.85,roofH:.92,lanternStep:1.2}),D({cx:E+3.65,cz:T-2.8,yBottom:5.8,width:7.3,depth:5.6,height:1.95,overhang:.85,roofH:.92,lanternStep:1.2}),D({cx:E,cz:T-1.9,yBottom:5.8,width:4.5,depth:3.8,height:2.05,overhang:.9,roofH:.98,lanternStep:1.05}),D({cx:E,cz:T-3.6,yBottom:7.75,width:13.6,depth:5.4,height:1.9,overhang:.7,roofH:.95,lanternStep:1.3});const X=new I(new et(15.6,.55,7.6),p);X.position.set(E,11.28,T-4.4),X.receiveShadow=!0,X.castShadow=!0,t.add(X);const j=new I(new et(15.4,.14,.22),p);j.position.set(E,11.98,T-.72),t.add(j);for(let x=E-7.5;x<=E+7.5;x+=1.5){const N=new I(new et(.22,.58,.26),p);N.position.set(x,11.78,T-.72),t.add(N)}const Q=new I(new et(5.6,2.25,3.8),a);Q.position.set(E,12.6,T-3.2),Q.castShadow=!0,t.add(Q);const ot=new I(new et(5.2,1.55,4),g);ot.position.set(E,12.65,T-3.2),t.add(ot);for(const x of[-2.55,-.85,.85,2.55]){const N=new I(new Bt(.11,.12,2.25,8),l);N.position.set(E+x,12.6,T-1.25),t.add(N)}const O=xs(7.4,5.4,1.05,u,h,f);O.position.set(E,13.7,T-3.15),t.add(O);const yt=new I(new et(3.4,1.15,2.4),g);yt.position.set(E,14.48,T-3.2),t.add(yt);const it=xs(5,3.8,1.22,u,h,f);it.position.set(E,15.05,T-3.2),t.add(it),_(E-2.9,13.68,T-.85,!0,!0,1.08),_(E+2.9,13.68,T-.85,!0,!0,1.08),_(E-1.4,13.68,T-.85,!1,!1,1),_(E+1.4,13.68,T-.85,!1,!1,1);for(const x of[-1,1]){const N=E+x*7.65,k=T-1.65,G=new I(new et(2.1,7.6,2.1),a);G.position.set(N,7.65,k),G.castShadow=!0,t.add(G);for(const Mt of[4.8,6.8,8.8]){const Ct=new I(new Bt(1.36,1.36,1.25,6),g);Ct.position.set(N,Mt,k),t.add(Ct);const kt=nl(2.05,.92,u,h);kt.position.set(N,Mt+.98,k),t.add(kt)}const K=new I(new Bt(1.15,1.15,1.6,6),g);K.position.set(N,12.15,k),t.add(K);const St=nl(2.15,1.45,u,h);St.position.set(N,13.52,k),t.add(St),_(N+x*1.1,12.82,k+.9,!1,!0,1),_(N,9.2,k+1.35,!0,!0,.95)}const rt=[{tex:i.signs.hotpot,x:-4.9,y:6.75,z:T+1.28,h:3.1,w:1.05},{tex:i.signs.noodles,x:-1.8,y:7.05,z:T+1.38,h:2.75,w:.92},{tex:i.signs.teahouse,x:5.1,y:6.85,z:T+1.3,h:2.6,w:.9},{tex:i.signs.hotpot,x:7.6,y:5.15,z:T+1.35,h:2.4,w:.84},{tex:i.signs.streetSign,x:-7.1,y:6.1,z:T+.55,h:2.1,w:.82}];for(const x of rt){const N=new ut({map:x.tex,emissiveMap:x.tex,emissive:16777215,emissiveIntensity:1.4,roughness:.3});n.push({mat:N,base:1.45,kind:"sign"});const k=new I(new et(x.w,x.h,.14),N);k.position.set(x.x,x.y,x.z),t.add(k);const G=new I(new et(.1,.08,.72),a);G.position.set(x.x,x.y+x.h*.35,x.z-.35),t.add(G);const K=G.clone();K.position.y=x.y-x.h*.35,t.add(K)}const dt=new Me(.06,6,6),Pt=new sn({color:16769180});for(const x of[3.95,5.85,7.8,9.7])for(let N=-5.6;N<=8.6;N+=.65){const k=new I(dt,Pt);k.position.set(N,x+Math.sin(N*.9)*.08,T+.45),t.add(k)}const J=new Gt;J.name="hotpot-terrace";const tt=-10.1,H=ne(tt)-6.7,q=re+.03,gt=new I(new et(6.8,2.3,1.9),a);gt.position.set(tt,q+1.15,H-2.15),gt.castShadow=!0,gt.receiveShadow=!0,J.add(gt);const vt=new I(new et(6,1.5,.2),g);vt.position.set(tt,q+1.15,H-1.18),J.add(vt);const wt=xs(7.5,2.8,.78,u,h,f);wt.position.set(tt,q+2.3,H-1.9),J.add(wt);const B=new ut({map:i.signs.hotpotHoriz,emissiveMap:i.signs.hotpotHoriz,emissive:16752184,emissiveIntensity:1.32,roughness:.35});n.push({mat:B,base:1.32,kind:"sign"});const F=new I(new et(2.8,.92,.12),B);F.position.set(tt,q+2.45,H-.52),J.add(F);const V=new ut({color:7027746,roughness:.78}),b=new ut({color:11976388,roughness:.3,metalness:.82}),mt=new ut({color:13378580,emissive:16726804,emissiveIntensity:1.2,roughness:.25});n.push({mat:mt,base:1.1,kind:"lantern"});const C=new ut({color:16047264,emissive:16763752,emissiveIntensity:.55,roughness:.25}),lt=new ut({color:12069662,roughness:.72,side:Oe}),st=new ut({color:12728356,roughness:.65}),nt=[[tt-2.1,H-.15],[tt-.4,H+.35],[tt+1.35,H-.1],[tt+2.35,H+.85]];nt.forEach(([x,N],k)=>{const G=new Gt;G.position.set(x,q,N);const K=new I(new et(.92,.08,.92),V);K.position.y=.46,K.castShadow=!0,G.add(K);for(const[kt,ct]of[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]]){const xt=new I(new et(.07,.44,.07),a);xt.position.set(kt,.22,ct),G.add(xt)}const St=new I(new Bt(.21,.19,.11,14),b);St.position.y=.54,G.add(St);const Mt=new I(new Bt(.18,.18,.03,12,1,!1,0,Math.PI),mt);Mt.position.y=.59,G.add(Mt);const Ct=new I(new Bt(.18,.18,.03,12,1,!1,Math.PI,Math.PI),C);Ct.position.y=.59,G.add(Ct);for(const[kt,ct]of[[0,.62],[0,-.62],[.62,0],[-.62,0]]){const xt=new I(new et(.2,.26,.2),st);xt.position.set(kt,.13,ct),G.add(xt)}if(k%2===0){const kt=new I(new Bt(.03,.03,1.55,6),a);kt.position.set(.45,.78,-.42),G.add(kt);const ct=new I(new Un(.98,.32,8),lt);ct.position.set(.45,1.55,-.42),ct.castShadow=!0,G.add(ct)}J.add(G),r.push(new U(x,q+.68,N))});for(let x=0;x<9;x++){const N=tt-3.1+x*.76,k=q+2.38-Math.sin(x/8*Math.PI)*.28,G=H+.25;_(N,k,G,x%2===0,x%3===0,.66)}t.add(J);const ft=new ca(16743984,12,22,1.5);ft.position.set(E,6.2,T+2.6),t.add(ft);const A=new ca(16736296,7,14,1.6);return A.position.set(tt,q+2.8,H+.8),t.add(A),{group:t,emissiveMaterials:n,lanterns:s,glowHalos:o,hotpotPositions:r,hotpotTableCenters:nt.map(([x,N])=>({x,y:q,z:N})),warmLights:[{light:ft,base:14},{light:A,base:8}]}}function pn(i){const t=Math.max(0,Math.min(1,(i+8)/30));return gg+Math.sin(t*Math.PI)*.42}function Sg(i){const t=new Gt;t.name="qiansimen-bridge";const e=[],n=6.2,s=-18.5,o=Wn-.15,r=o-s,a=4.65,c=new ut({color:12726560,roughness:.42,metalness:.38}),l=new ut({color:9249046,roughness:.5,metalness:.35}),h=new ut({map:i.masonry,color:11972773,roughness:.85}),f=new ut({map:i.road,roughness:.68,metalness:.08}),u=new ut({color:15132388,roughness:.35,metalness:.62}),p=new ut({color:16765608,emissive:16734760,emissiveIntensity:.9,roughness:.35});e.push({mat:p,base:1,kind:"sign"});const g=new Gt;g.position.set(we,0,n);const y=new I(new et(7.2,2.8,3.2),h);y.position.y=un*.5+.1,y.receiveShadow=!0,y.castShadow=!0,g.add(y);for(const it of[-1,1]){const rt=new I(new Bt(.15,1.6,2.6,4),h);rt.rotation.y=Math.PI*.25,rt.position.set(it*3.8,-.5,0),g.add(rt)}const m=new I(new et(6.6,1.15,2.7),h);m.position.y=1,m.castShadow=!0,g.add(m),t.add(g);for(const it of[-11.5,-1.5,21.8]){const rt=pn(it)-1.95,dt=it<0?1.8:.4,Pt=rt-dt,J=new et(.85,Pt,1.05);for(const H of[-1.7,1.7]){const q=new I(J,h);q.position.set(we+H,dt+Pt*.5,it),q.castShadow=!0,q.receiveShadow=!0,t.add(q)}const tt=new I(new et(4.4,.55,1.25),h);tt.position.set(we,rt-.1,it),t.add(tt)}const d=28;for(let it=0;it<d;it++){const rt=s+it/d*r,dt=s+(it+1)/d*r,Pt=(rt+dt)*.5,J=pn(rt),tt=pn(dt),H=(J+tt)*.5,q=dt-rt,gt=-Math.atan2(tt-J,q),vt=new Gt;vt.position.set(we,H,Pt),vt.rotation.x=gt;const wt=new I(new et(a,.34,q+.06),f.clone());wt.material.map=i.road.clone(),wt.material.map.needsUpdate=!0,wt.material.map.center.set(.5,.5),wt.material.map.rotation=Math.PI*.5,wt.receiveShadow=!0,wt.castShadow=!0,vt.add(wt);for(const V of[-1,1]){const b=new I(new et(.28,.48,q+.08),c);b.position.set(V*(a*.5),.04,0),vt.add(b);const mt=new I(new et(.1,.28,q+.06),l);mt.position.set(V*(a*.5-.04),.4,0),vt.add(mt)}const B=new I(new et(a-.4,.28,q+.08),l);B.position.y=-1.85,B.receiveShadow=!0,B.castShadow=!0,vt.add(B);const F=new ut({color:12765390,roughness:.3,metalness:.85});for(const V of[-.65,.65]){const b=new I(new et(.08,.08,q+.06),F);b.position.set(V,-1.68,0),vt.add(b)}for(const V of[-1,1]){const b=new I(new et(.16,2.25,.16),c);b.position.set(V*(a*.47),-.92,0),b.rotation.x=it%2===0?.62:-.62,b.castShadow=!0,vt.add(b);const mt=new I(new et(.14,1.9,.14),l);mt.position.set(V*(a*.47),-.92,-q*.48),vt.add(mt)}if(it%4===2&&Pt>-14&&Pt<21)for(const V of[-1,1]){const b=new I(new Bt(.035,.045,1.55,6),l);b.position.set(V*(a*.5-.08),.9,0),vt.add(b);const mt=new I(new Me(.09,6,6),p);mt.position.set(V*(a*.5-.34),1.66,0),vt.add(mt)}t.add(vt)}const w=1.3,M=30.8;for(const it of[-1,1]){const rt=new Rs([new U(we+it*2.55,w,n),new U(we+it*3.05,9.2,n),new U(we+it*2.75,16,n),new U(we+it*1.48,24.4,n),new U(we+it*.42,M-1.2,n),new U(we+it*.16,M,n)]),dt=new I(new is(rt,36,.52,8,!1),c);dt.castShadow=!0,dt.receiveShadow=!0,t.add(dt);const Pt=new I(new is(rt,28,.085,6,!1),p);Pt.position.z=.46,t.add(Pt);const J=Pt.clone();J.position.z=-.46,t.add(J)}const _=[{y:8.8,w:6,h:.72},{y:14.55,w:5.5,h:.62},{y:21.8,w:3.9,h:.56},{y:26.8,w:2,h:.5},{y:30.2,w:1,h:1.15}];for(const it of _){const rt=new I(new et(it.w,it.h,.92),l);rt.position.set(we,it.y,n),rt.castShadow=!0,t.add(rt)}const D=new sn({color:16726824}),E=new I(new Me(.18,10,10),D);E.position.set(we,M+.45,n),t.add(E);const T=9;for(let it=0;it<T;it++){const rt=it/(T-1),dt=19.2+rt*9.6,Pt=2.4-rt*1.68;for(const J of[-1,1]){const tt=n+J*(3.2+rt*12.8);if(tt<s+.5||tt>o-.5)continue;const H=pn(tt)+.12;for(const q of[-1,1]){const gt=new U(we+q*Pt,dt,n),vt=new U(we+q*(a*.47),H,tt),wt=gt.distanceTo(vt),B=new I(new Bt(.036,.036,wt,5),u);B.position.copy(gt).add(vt).multiplyScalar(.5),B.quaternion.setFromUnitVectors(new U(0,1,0),vt.clone().sub(gt).normalize()),t.add(B)}}}const P=new Gt,S=4,v=2.25,L=.12,z=new ut({color:15132907,roughness:.32,metalness:.45}),W=new ut({color:15222906,roughness:.36}),X=new ut({color:16768922,emissive:16762472,emissiveIntensity:1.4,roughness:.25});e.push({mat:X,base:1.35,kind:"lantern"});for(let it=0;it<S;it++){const rt=new Gt,dt=(it-(S-1)*.5)*(v+L),Pt=new I(new et(1.18,.92,v),z);Pt.position.y=.58,Pt.castShadow=!0,rt.add(Pt);const J=new I(new et(1.22,.16,v+.01),W);J.position.y=.38,rt.add(J);const tt=new I(new et(1.21,.32,v-.32),X);tt.position.y=.68,rt.add(tt);const H=new I(new et(.95,.1,v-.4),z);H.position.y=1.06,rt.add(H),rt.position.z=dt,P.add(rt)}P.position.set(we-.65,_g,0),t.add(P);const j=pn(o),Q=new I(new et(5.6,j+1.4,1.35),h);Q.position.set(we,(j-1.4)*.5,o-.65),Q.castShadow=!0,Q.receiveShadow=!0,t.add(Q);for(const it of[-1,1]){const rt=new I(new et(.42,1.15,.9),c);rt.position.set(we+it*2.45,j+.58,o-.45),t.add(rt)}let ot=.18,O=1;function yt(it,rt){const dt=.45+.55*(Math.sin(rt*3.1)>.2?1:.2);D.color.setRGB(1*dt,.18*dt,.12*dt),ot+=it*.11*O,ot>1?(ot=1,O=-1):ot<0&&(ot=0,O=1);const Pt=s+4.5+ot*(r-9),J=pn(Pt)-1.66,tt=Pt+.25,H=-Math.atan2(pn(tt)-pn(Pt),.25);P.position.set(we+(O>0?.65:-.65),J,Pt),P.rotation.x=H}return{group:t,emissiveMaterials:e,update:yt}}function bg(i){const t=new Gt;t.name="liziba-monorail";const e=os(20202),n=[],s=-20.2,o=8,r=-6.9,a=5,c=re,l=6.35,h=9.45,f=16.8,u=da({baseColor:"#d2c2ab",cols:6,rows:12,litRatio:.56,seed:204,isOldApartment:!0,warmPalette:["#ffda94","#ffc06b","#fff0cf","#ffe1a8"]}),p=new ut({map:u.map,emissiveMap:u.emissiveMap,emissive:16762472,emissiveIntensity:.72,roughness:.85});n.push({mat:p,base:.78,kind:"window"});const g=new ut({color:12154202,roughness:.82}),y=new ut({color:10196621,roughness:.86}),m=new ut({color:2763311,roughness:.92}),d=new ut({color:16765578,emissive:16752184,emissiveIntensity:1.15,roughness:.4});n.push({mat:d,base:1.15,kind:"sign"});const w=l-c,M=new I(new et(o,w,a),p);M.position.set(s,c+w*.5,r),M.castShadow=!0,M.receiveShadow=!0,t.add(M);for(let ct=0;ct<4;ct++){const xt=s-2.9+ct*1.94,Rt=new I(new et(1.45,1.38,.16),d);Rt.position.set(xt,c+.85,r+a*.5+.04),t.add(Rt);const At=new I(new et(1.75,.16,.58),ct%2===0?g:new ut({color:2846294,roughness:.72}));At.position.set(xt,c+1.72,r+a*.5+.25),At.rotation.x=.22,t.add(At)}const _=h-l,D=new ut({color:13680808,roughness:.84}),E=new I(new et(o,_,1.18),D);E.position.set(s,l+_*.5,r+a*.5-.59),E.castShadow=!0,E.receiveShadow=!0,t.add(E);const T=new I(new et(o,_,1.22),D);T.position.set(s,l+_*.5,r-a*.5+.61),T.castShadow=!0,T.receiveShadow=!0,t.add(T);const P=new ut({color:3883080,roughness:.5});for(let ct=-3;ct<=3;ct+=2){const xt=new I(new et(.9,1.45,.08),P);xt.position.set(s+ct,l+_*.5,r+a*.5+.02),t.add(xt)}const S=new I(new et(o+.04,.2,2.7),m);S.position.set(s,h-.08,r),t.add(S);const v=new sn({color:16770221});for(let ct=-3;ct<=3;ct+=2){const xt=new I(new et(.95,.06,.22),v);xt.position.set(s+ct,h-.21,r),t.add(xt)}const L=f-h,z=new I(new et(o,L,a),p);z.position.set(s,h+L*.5,r),z.castShadow=!0,z.receiveShadow=!0,t.add(z);const W=new I(new et(o+.18,.34,a+.16),g);W.position.set(s,l-.12,r),t.add(W);const X=new I(new et(o+.18,.38,a+.16),g);X.position.set(s,h+.16,r),t.add(X);const j=new I(new et(o+.26,.42,a+.26),g);j.position.set(s,f+.16,r),t.add(j);const Q=new ut({map:i.signs.liziba,emissiveMap:i.signs.liziba,emissive:6484136,emissiveIntensity:.95,roughness:.35});n.push({mat:Q,base:1.05,kind:"sign"});const ot=new I(new et(.14,.96,2.55),Q);ot.position.set(s+o*.5+.14,h+.72,r),t.add(ot);const O=new I(new et(2.65,.95,.14),Q);O.position.set(s+1.8,h+.76,r+a*.5+.62),t.add(O);const yt=new ut({color:15132386,roughness:.7}),it=[5015736,15232090,15918276,7121016,14598746];for(let ct=0;ct<4;ct++){const xt=h+1.35+ct*1.45;for(let Rt=0;Rt<3;Rt++){const At=s-2.6+Rt*2.55,Tt=new I(new et(1.45,.12,.45),y);Tt.position.set(At,xt-.38,r+a*.5+.22),t.add(Tt);const Wt=new I(new et(1.45,.34,.06),m);if(Wt.position.set(At,xt-.18,r+a*.5+.42),t.add(Wt),e()<.75){const Ht=new I(new et(.42,.32,.24),yt);Ht.position.set(At+.92,xt-.1,r+a*.5+.12),t.add(Ht)}if(e()<.6){const Ht=new ut({color:it[Math.floor(e()*it.length)],roughness:.9,side:Oe}),Jt=new I(new on(.32,.42),Ht);Jt.position.set(At+(e()-.5)*.55,xt+.02,r+a*.5+.39),t.add(Jt)}}}const rt=new I(new et(2.6,1.5,2.2),y);rt.position.set(s-1.5,f+.95,r-.5),rt.castShadow=!0,t.add(rt);const dt=new I(new Bt(.65,.65,1.15,10),new ut({color:4156296,roughness:.5}));dt.position.set(s+1.8,f+.85,r-.8),t.add(dt);const Pt=new I(new Bt(.03,.06,3.2,6),y);Pt.position.set(s-1.5,f+3,r-.5),t.add(Pt);const J=6.95,tt=new Rs([new U(-29.9,J,-6.9),new U(-24.6,J,-6.9),new U(-15.8,J,-6.9),new U(-12.2,J,-5.85),new U(-9.1,J,-6.75),new U(-6.15,J,-8.35)]),H=48,q=new ut({color:12762290,roughness:.78});for(let ct=0;ct<H;ct++){const xt=ct/H,Rt=(ct+1)/H,At=tt.getPoint(xt),Tt=tt.getPoint(Rt),Wt=At.clone().add(Tt).multiplyScalar(.5),Ht=At.distanceTo(Tt),Jt=Tt.clone().sub(At).normalize(),Y=new I(new et(.68,.62,Ht+.05),q);Y.position.copy(Wt),Y.quaternion.setFromUnitVectors(new U(0,0,1),Jt),Y.castShadow=!0,Y.receiveShadow=!0,t.add(Y)}for(const ct of[.1,.56,.88]){const xt=tt.getPoint(ct),Rt=xt.y-re-.1,At=new I(new Bt(.26,.36,Rt,10),y);At.position.set(xt.x,re+Rt*.5,xt.z),At.castShadow=!0,At.receiveShadow=!0,t.add(At);const Tt=new I(new et(1.05,.34,1.05),y);Tt.position.set(xt.x,xt.y-.35,xt.z),t.add(Tt)}const gt=-12.6,vt=-4.95,wt=new I(new et(3.5,.24,1.3),y);wt.position.set(gt,J+.22,vt),wt.rotation.y=.24,wt.receiveShadow=!0,wt.castShadow=!0,t.add(wt);const B=new I(new Bt(.2,.25,J-re+.2,8),y);B.position.set(gt-1.55,(J+re)*.5,vt-.35),B.castShadow=!0,t.add(B);const F=new Ra({color:10080462,transparent:!0,opacity:.55,roughness:.15,metalness:.1}),V=new I(new et(3.7,.08,1.48),F);V.position.set(gt,J+1.55,vt),V.rotation.y=.24,t.add(V);for(const ct of[-1.45,0,1.45]){const xt=new I(new Bt(.03,.03,1.25,5),m);xt.position.set(gt+ct*.96,J+.9,vt+ct*.22),t.add(xt)}const b=new ut({map:i.masonry,color:8089958,roughness:.9});for(const[ct,xt,Rt]of[[-29.65,-6.9,0],[-6.15,-8.35,-.45]]){const At=new Gt;At.position.set(ct,J+.72,xt),At.rotation.y=Rt;const Tt=new I(new et(.8,3,2.8),b);Tt.castShadow=!0,At.add(Tt);const Wt=new I(new et(.86,2.2,1.75),new ut({color:723984}));Wt.position.y=-.35,At.add(Wt),t.add(At)}const mt=[],C=new ut({color:16053488,roughness:.28,metalness:.35}),lt=new ut({color:2260052,roughness:.32}),st=new ut({color:15513909,roughness:.35}),nt=new ut({color:16772008,emissive:16762980,emissiveIntensity:1.45,roughness:.2});n.push({mat:nt,base:1.38,kind:"lantern"});const ft=new sn({color:16774351}),A=new sn({color:16726824}),x=1.92,N=4;for(let ct=0;ct<N;ct++){const xt=new Gt,Rt=new I(new et(1.06,.44,x),lt);Rt.position.y=.24,xt.add(Rt);const At=new I(new et(1.04,.72,x),C);At.position.y=.78,At.castShadow=!0,xt.add(At);const Tt=new I(new et(1.06,.14,x+.01),st);Tt.position.y=.48,xt.add(Tt);const Wt=new I(new et(1.07,.32,x-.24),nt);Wt.position.y=.84,xt.add(Wt);const Ht=new I(new et(.68,.11,x*.62),C);if(Ht.position.y=1.18,xt.add(Ht),ct===0){const Jt=new I(new et(1,.66,.25),lt);Jt.position.set(0,.78,x*.5+.08),xt.add(Jt);for(const Y of[-.28,.28]){const Dt=new I(new Me(.08,6,6),ft);Dt.position.set(Y,.62,x*.5+.2),xt.add(Dt)}}else if(ct===N-1){const Jt=new I(new et(1,.66,.25),lt);Jt.position.set(0,.78,-x*.5-.08),xt.add(Jt);for(const Y of[-.28,.28]){const Dt=new I(new Me(.075,6,6),A);Dt.position.set(Y,.62,-x*.5-.2),xt.add(Dt)}}t.add(xt),mt.push(xt)}let k=.42;const G=tt.getLength(),K=(x+.14)/G;function St(ct){for(let xt=0;xt<N;xt++){let Rt=ct+(1.5-xt)*K;Rt=Math.max(.005,Math.min(.995,Rt));const At=tt.getPointAt(Rt),Tt=tt.getTangentAt(Rt),Wt=mt[xt];Wt.position.set(At.x,At.y+.08,At.z),Wt.lookAt(At.x+Tt.x,At.y+.08+Tt.y,At.z+Tt.z)}}St(.55);let Mt=1,Ct=0;function kt(ct){if(Ct>0){Ct-=ct;return}k+=ct*.14*Mt,k>=.96?(k=.96,Mt=-1,Ct=.65):k<=.06&&(k=.06,Mt=1,Ct=.65),St(k)}return{group:t,emissiveMaterials:n,update:kt,platformStandPos:{x:gt,y:J+.34,z:vt},getLeadCarPose:()=>({pos:mt[0].position.clone(),quat:mt[0].quaternion.clone()})}}function Eg(i){const t=new Gt;t.name="yangtze-ropeway";const e=[],n=new ut({color:14537923,roughness:.72}),s=new ut({color:12070432,roughness:.45,metalness:.25}),o=new ut({color:6055021,roughness:.42,metalness:.72}),r=new ut({color:2500910,roughness:.5,metalness:.65}),a=new Ra({color:11195622,transparent:!0,opacity:.48,roughness:.12,metalness:.1}),c=new ut({color:16770208,emissive:16758861,emissiveIntensity:1.5,roughness:.3});e.push({mat:c,base:1.5,kind:"lantern"});const l=new U(22.2,11.5,-5.8),h=new U(25,4.1,20),f=new U(22.2,16.05,-4.45),u=new U(25,12.65,18.65),p=new Gt;p.position.copy(l);const g=new I(new et(4.4,3.6,3.8),n);g.position.y=1.8,g.castShadow=!0,g.receiveShadow=!0,p.add(g);const y=new I(new et(4.65,.55,4.05),s);y.position.y=3.8,p.add(y);const m=new I(new et(4.8,.32,1.8),o);m.position.set(0,2.3,2.3),m.castShadow=!0,p.add(m);const d=new ut({map:i.signs.ropeway,emissiveMap:i.signs.ropeway,emissive:16746560,emissiveIntensity:1.15,roughness:.35});e.push({mat:d,base:1.2,kind:"sign"});const w=new I(new et(3.6,1.08,.16),d);w.position.set(0,5.15,1.9),p.add(w);const M=new I(new et(3.8,1.15,.18),a);M.position.set(0,2.35,1.92),p.add(M);const _=new I(new Bt(.95,.95,.18,16),o);_.position.set(0,4.45,1.15),p.add(_),t.add(p);const D=new Gt;D.position.copy(h);const E=new I(new et(4.1,2.8,3.5),n);E.position.y=1.4,E.castShadow=!0,E.receiveShadow=!0,D.add(E);const T=new I(new et(3.6,1.15,3.58),a);T.position.y=1.65,D.add(T);const P=new I(new et(4.5,.36,3.9),s);P.position.y=2.95,P.castShadow=!0,D.add(P);const S=new I(new et(2.6,.45,2.2),n);S.position.y=3.35,D.add(S);const v=u.y-h.y+.35;for(const tt of[-1.05,1.05]){const H=new I(new et(.24,v,.24),o);H.position.set(tt,v*.5,-1.25),H.rotation.z=tt*-.06,H.castShadow=!0,D.add(H)}for(const tt of[4.2,6.2])for(const H of[-1,1]){const q=new I(new et(.1,2.45,.1),o);q.position.set(0,tt,-1.25),q.rotation.z=H*.72,D.add(q)}const L=new I(new et(2.65,.32,.36),s);L.position.set(0,v-.15,-1.25),D.add(L);const z=new I(new et(2.05,.2,.28),o);z.position.set(0,v*.58,-1.25),D.add(z);const W=new I(new Bt(.85,.85,.16,16),o);W.position.set(0,v+.1,-1.25),D.add(W),t.add(D);function X(tt){const H=f.clone().add(new U(tt,0,0)),q=u.clone().add(new U(tt,0,0)),gt=[],vt=1.65;for(let F=0;F<=24;F++){const V=F/24,b=new U().lerpVectors(H,q,V);b.y-=4*V*(1-V)*vt,gt.push(b)}const wt=new Rs(gt),B=new I(new is(wt,32,.045,6,!1),r);return t.add(B),wt}const j=X(-.68),Q=X(.68);function ot(){const tt=new Gt,H=new I(new et(.32,.22,.85),o);H.position.y=0,tt.add(H);const q=new I(new et(.11,1.35,.16),o);q.position.y=-.72,tt.add(q);const gt=new Gt;gt.position.y=-1.78;const vt=new I(new et(1.18,.2,1.85),n);vt.position.y=.52,vt.castShadow=!0,gt.add(vt);const wt=new I(new et(1.16,.56,1.82),s);wt.position.y=-.26,wt.castShadow=!0,gt.add(wt);const B=new I(new et(.92,.58,1.48),c);B.position.y=.14,gt.add(B);const F=new I(new et(1.14,.56,1.78),a);F.position.y=.18,gt.add(F);const V=new Dn({map:i.glowSprite,color:16757594,transparent:!0,opacity:.34,blending:jn,depthWrite:!1}),b=new Xn(V);return b.scale.setScalar(2.6),b.position.y=.08,gt.add(b),tt.add(gt),t.add(tt),{hanger:tt,cab:gt,haloMat:V}}const O=ot(),yt=ot();let it=.44,rt=1,dt=0;function Pt(tt,H){const q=j.getPointAt(tt),gt=j.getTangentAt(tt);O.hanger.position.copy(q),O.hanger.rotation.y=Math.atan2(gt.x,gt.z),O.cab.rotation.x=H;const vt=1-tt,wt=Q.getPointAt(vt),B=Q.getTangentAt(vt);yt.hanger.position.copy(wt),yt.hanger.rotation.y=Math.atan2(B.x,B.z),yt.cab.rotation.x=-H*.85}Pt(it,0);function J(tt,H){if(_.rotation.y+=tt*1.15*rt,W.rotation.y-=tt*1.15*rt,dt>0){dt-=tt,Pt(it,Math.sin(H*2.1)*.04);return}const q=.25+.75*Math.sin(Math.max(.06,Math.min(.94,it))*Math.PI);it+=tt*.095*q*rt,it>=.94?(it=.94,rt=-1,dt=1.25):it<=.06&&(it=.06,rt=1,dt=1.25);const gt=Math.sin(H*1.7)*.032+rt*(1-q)*.04;Pt(it,gt)}return{group:t,emissiveMaterials:e,update:J,northStationStandPos:new U(22.2,13.85,-3.55),getCabinPose:()=>{const tt=new U;return O.cab.getWorldPosition(tt),{pos:tt,dir:new U().subVectors(f,u).normalize()}}}}function Tg(i){const t=new Gt;t.name="jialing-river-and-fleet";const e=[],n=88,s=34,o=new _e,r=[],a=[],c=[];for(let vt=0;vt<=s;vt++){const wt=vt/s;for(let B=0;B<=n;B++){const F=B/n,V=-ee+F*ee*2,b=ne(V)-.15,mt=Se(V)+.15,C=b+(mt-b)*wt;r.push(V,ui,C),a.push(F,wt)}}const l=n+1;for(let vt=0;vt<s;vt++)for(let wt=0;wt<n;wt++){const B=vt*l+wt,F=B+1,V=B+l,b=V+1;c.push(B,V,F,F,V,b)}o.setAttribute("position",new te(r,3)),o.setAttribute("uv",new te(a,2)),o.setIndex(c),o.computeVertexNormals();const h={uTime:{value:0},uDeepColor:{value:new Ft("#0d3138")},uShallowColor:{value:new Ft("#216164")},uGlintColor:{value:new Ft("#ffc788")},uSunDir:{value:new U(.65,.45,.52).normalize()},uNightFactor:{value:.45},uRainFactor:{value:0},uBoat1:{value:new bt(0,10)},uBoat2:{value:new bt(-10,14)}},f=new yn({uniforms:h,transparent:!0,vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWave;
      void main() {
        vUv = uv;
        vec3 p = position;
        float w1 = sin(p.x * 0.42 + uTime * 1.15 + p.z * 0.18) * 0.055;
        float w2 = cos(p.z * 0.65 - uTime * 0.85 + p.x * 0.25) * 0.04;
        float w3 = sin((p.x + p.z) * 1.1 - uTime * 1.8) * 0.018;
        float wave = w1 + w2 + w3;
        p.y += wave;
        vWave = wave;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uGlintColor;
      uniform vec3 uSunDir;
      uniform float uNightFactor;
      uniform float uRainFactor;
      uniform vec2 uBoat1;
      uniform vec2 uBoat2;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWave;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float rippleNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float flowX = p.x - uTime * 1.35;

        // Multi-octave flowing surface normal perturbation
        float n1 = rippleNoise(vec2(flowX * 0.65, p.y * 0.9));
        float n2 = rippleNoise(vec2(flowX * 1.45 - uTime * 0.4, p.y * 1.7 + 4.2));
        float n3 = rippleNoise(vec2(flowX * 2.8 + uTime * 0.6, p.y * 2.4 - 1.9));
        float surf = n1 * 0.5 + n2 * 0.32 + n3 * 0.18;

        vec3 N = normalize(vec3((n1 - n2) * 0.38, 1.0, (n2 - n3) * 0.42));
        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);

        // Depth gradient: shallower jade along banks, rich moody slate-teal/cobalt mid-channel
        float bankDist = min(vUv.y, 1.0 - vUv.y);
        float depthMix = smoothstep(0.0, 0.36, bankDist);
        vec3 col = mix(uShallowColor, uDeepColor, depthMix);

        // Luminous sky reflection bounce so night water reads as liquid cobalt mirror, never pitch black!
        vec3 skyRefl = mix(vec3(0.08, 0.16, 0.32), vec3(0.32, 0.42, 0.56), 1.0 - uNightFactor);
        col = mix(col, skyRefl, fresnel * (0.48 + 0.18 * surf));

        // Gentle specular sun/moon glint across flowing water
        vec3 H = normalize(uSunDir + V);
        float spec = pow(max(dot(N, H), 0.0), 34.0);
        col += uGlintColor * spec * (0.72 + uNightFactor * 0.25);

        // Crisp vertical shimmering city reflections (Hongyadong golden-crimson light pillars!)
        float hx = smoothstep(9.5, 1.5, abs(p.x - 1.5));
        float hz = smoothstep(0.0, 0.08, vUv.y) * smoothstep(0.86, 0.08, vUv.y);
        float fineRipple = 0.6 + 0.4 * sin(p.y * 5.2 - uTime * 2.2 + n1 * 3.8);
        float streak = 0.55 + 0.45 * sin(p.x * 2.4 + n2 * 1.4);
        float hongyaRefl = hx * hz * fineRipple * streak * (0.32 + uNightFactor * 0.92);
        col += vec3(1.0, 0.52, 0.18) * hongyaRefl * 0.62;
        col += vec3(0.95, 0.24, 0.12) * hx * hz * (1.0 - streak) * (0.18 + uNightFactor * 0.45);

        // Subtle emerald reflection from Liziba West glow
        float lx = smoothstep(4.5, 0.6, abs(p.x + 20.0));
        col += vec3(0.28, 0.85, 0.62) * lx * smoothstep(0.0, 0.1, vUv.y) * smoothstep(0.55, 0.1, vUv.y) * fineRipple * uNightFactor * 0.3;

        // Crimson Qiansimen Bridge pylon vertical reflection near X = 14.8
        float bx = smoothstep(3.6, 0.5, abs(p.x - 14.8));
        float bRefl = bx * fineRipple * (0.24 + uNightFactor * 0.55);
        col += vec3(0.96, 0.26, 0.18) * bRefl * 0.48;

        // Cruise boat local amber reflection pool & graceful V-wake foam
        float d1 = length(vec2((p.x - uBoat1.x) * 0.55, p.y - uBoat1.y));
        col += vec3(1.0, 0.72, 0.3) * smoothstep(5.8, 0.4, d1) * (0.24 + uNightFactor * 0.58) * fineRipple;
        float wakeX1 = p.x - uBoat1.x; // trails behind moving +X
        if (wakeX1 < 0.0 && wakeX1 > -8.5) {
          float spread = 0.52 + abs(wakeX1) * 0.2;
          float edgeDiff = abs(abs(p.y - uBoat1.y) - spread);
          float wakeFoam = smoothstep(0.52, 0.06, edgeDiff) * smoothstep(-8.5, -0.5, wakeX1);
          col = mix(col, vec3(0.86, 0.94, 0.95), wakeFoam * 0.48);
        }

        // Barge wake ripple (moving -X)
        float wakeX2 = p.x - uBoat2.x;
        if (wakeX2 > 0.0 && wakeX2 < 5.0) {
          float spread2 = 0.32 + wakeX2 * 0.16;
          float edgeDiff2 = abs(abs(p.y - uBoat2.y) - spread2);
          float wf2 = smoothstep(0.42, 0.04, edgeDiff2) * smoothstep(5.0, 0.3, wakeX2);
          col = mix(col, vec3(0.84, 0.92, 0.92), wf2 * 0.34);
        }

        // Dynamic expanding rain ripple rings in Misty Rain mode!
        if (uRainFactor > 0.01) {
          vec2 cell = floor(p * 1.15);
          vec2 f = fract(p * 1.15) - 0.5;
          float seed = hash(cell);
          float t = fract(uTime * 0.95 + seed);
          float d = length(f);
          float ring = smoothstep(0.055, 0.0, abs(d - t * 0.45)) * (1.0 - t);
          col += vec3(0.86, 0.93, 0.95) * ring * uRainFactor * 0.52;
        }

        // Delicate shoreline foam hugging north & south retaining walls
        float foamNoise = 0.5 + 0.5 * sin(p.x * 1.9 + uTime * 1.4 + surf * 4.0);
        float shoreFoam = smoothstep(0.04, 0.004, bankDist) * (0.45 + 0.55 * foamNoise);
        col = mix(col, vec3(0.84, 0.9, 0.91), shoreFoam * 0.45);

        float alpha = mix(0.86, 0.95, uNightFactor * 0.45 + depthMix * 0.25);
        gl_FragColor = vec4(col, alpha);
      }
    `}),u=new I(o,f);u.name="jialing-water",t.add(u);const p=new Gt;p.name="two-rivers-cruise";const g=new ut({color:16052197,roughness:.32,metalness:.18}),y=new ut({color:2107190,roughness:.52}),m=new ut({color:16765544,emissive:16753708,emissiveIntensity:1.35,roughness:.3,metalness:.55});e.push({mat:m,base:1.4,kind:"lantern"});const d=new ut({color:16772013,emissive:16760917,emissiveIntensity:1.45,roughness:.2});e.push({mat:d,base:1.45,kind:"window"});const w=new ut({color:12725022,roughness:.45}),M=new kl;M.moveTo(-3.6,-1.02),M.lineTo(2.4,-1.06),M.quadraticCurveTo(3.9,-.78,4.75,0),M.quadraticCurveTo(3.9,.78,2.4,1.06),M.lineTo(-3.6,1.02),M.quadraticCurveTo(-3.9,0,-3.6,-1.02);const _=new Ro(M,{depth:.78,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});_.rotateX(Math.PI*.5);const D=new I(_,g);D.position.y=.72,D.castShadow=!0,p.add(D);const E=new Ro(M,{depth:.24,bevelEnabled:!1});E.rotateX(Math.PI*.5);const T=new I(E,y);T.scale.set(1.01,1,1.02),T.position.y=.16,p.add(T);const P=new I(new et(5.8,.72,1.92),g);P.position.set(-.35,1.08,0),P.castShadow=!0,p.add(P);const S=new I(new et(5.4,.38,1.96),d);S.position.set(-.35,1.12,0),p.add(S);const v=new I(new et(4.4,.65,1.62),g);v.position.set(-.5,1.75,0),v.castShadow=!0,p.add(v);const L=new I(new et(4,.32,1.66),d);L.position.set(-.5,1.78,0),p.add(L);const z=new I(new et(2.6,.18,1.9),w);z.position.set(-.5,2.18,0),p.add(z);const W=new I(new et(2.85,.12,2.1),m);W.position.set(-.5,2.34,0),p.add(W);const X=new I(new Bt(.04,.12,.9,6),m);X.position.set(1.2,2.45,0),p.add(X);const j=new I(new et(6.95,.08,2.28),m);j.position.set(-.3,.76,0),p.add(j);const Q=new I(new et(5.95,.07,2.02),m);Q.position.set(-.35,1.44,0),p.add(Q);const ot=new Xn(new Dn({map:i.glowSprite,color:16757581,transparent:!0,opacity:.38,blending:jn,depthWrite:!1}));ot.scale.set(7.5,3.8,1),ot.position.set(-.2,1.35,0),p.add(ot),t.add(p);const O=new Gt;O.name="cargo-barge";const yt=new ut({color:4928806,roughness:.88}),it=new ut({color:2775656,roughness:.85}),rt=new I(new et(4.1,.56,1.35),yt);rt.position.y=.16,rt.castShadow=!0,O.add(rt);const dt=new I(new Bt(.56,.56,1.9,8,1,!1,0,Math.PI),it);dt.rotation.set(Math.PI*.5,0,Math.PI*.5),dt.position.set(-.35,.44,0),dt.castShadow=!0,O.add(dt);const Pt=new I(new et(.85,.82,.92),g);Pt.position.set(1.15,.72,0),O.add(Pt);const J=new I(new et(.89,.28,.65),d);J.position.set(1.15,.86,0),O.add(J);const tt=new I(new Me(.11,8,8),m);tt.position.set(-1.92,.72,0),O.add(tt),t.add(O);let H=-6.5,q=9;function gt(vt,wt,B){h.uTime.value=wt,h.uDeepColor.value.copy(B.riverDeep),h.uShallowColor.value.copy(B.riverShallow),h.uGlintColor.value.copy(B.riverGlint),h.uSunDir.value.copy(B.sunDir),h.uNightFactor.value=B.nightFactor,h.uRainFactor.value=B.rainFactor,ot.material.opacity=.14+B.nightFactor*.36,H+=vt*1.48,H>ee+7.5&&(H=-ee-7.5);const F=ne(H)+8.6,V=ne(H+.5)+8.6;p.position.set(H,ui+Math.sin(wt*1.6)*.04,F),p.rotation.y=-Math.atan2(V-F,.5),p.rotation.x=Math.sin(wt*1.1)*.015,p.rotation.z=Math.cos(wt*1.35)*.015,h.uBoat1.value.set(H,F),q-=vt*.88,q<-ee-5.5&&(q=ee+5.5);const b=ne(q)+12.15,mt=ne(q-.5)+12.15;O.position.set(q,ui+Math.cos(wt*1.9+1.2)*.05,b),O.rotation.y=Math.PI-Math.atan2(b-mt,.5),O.rotation.x=Math.sin(wt*1.5+.4)*.024,h.uBoat2.value.set(q,b)}return{group:t,emissiveMaterials:e,update:gt,riverUniforms:h}}function Ag(i){const t=new Gt;t.name="chongqing-skyline-and-old-town";const e=os(400021),n=[],s=new ut({map:i.masonry,color:11840414,roughness:.85}),o=new ut({color:10920602,roughness:.8}),r=new ut({color:3094080,roughness:.65,metalness:.25}),a=new ut({color:14668991,roughness:.72}),c=new ut({color:14922840,emissive:9394453,emissiveIntensity:.35,roughness:.32,metalness:.7});n.push({mat:c,base:.55,kind:"sign"});const l=new ut({color:16769692,emissive:16754748,emissiveIntensity:1.4,roughness:.2});n.push({mat:l,base:1.45,kind:"lantern"});const h=new ut({color:10939647,emissive:4113663,emissiveIntensity:1.25,roughness:.2});n.push({mat:h,base:1.3,kind:"lantern"});const f=-.5,u=-14.2,p=new Gt;p.position.set(f,ye,u);const g=new I(new Bt(4.3,4.5,.14,24),s);g.position.y=.08,g.receiveShadow=!0,p.add(g);const y=new I(new Bt(2.6,2.7,.18,24),new ut({color:10177336,roughness:.75}));y.position.y=.1,y.receiveShadow=!0,p.add(y);const m=new I(new Bt(1.55,1.85,.72,8),s);m.position.y=.48,m.castShadow=!0,p.add(m);const d=new I(new Bt(1.22,1.35,1.15,8),a);d.position.y=1.4,d.castShadow=!0,p.add(d);const w=new I(new Bt(.68,.96,5.2,8),a);w.position.y=4.55,w.castShadow=!0,w.receiveShadow=!0,p.add(w);for(const B of[3.2,4.8,6.2]){const F=new I(new Bt(.84,.88,.18,8),c);F.position.y=B,p.add(F)}const M=new I(new Bt(.88,.78,1.35,8),a);M.position.y=7.72,M.castShadow=!0,p.add(M);const _=new ut({map:i.clockFace,emissiveMap:i.clockFace,emissive:16766864,emissiveIntensity:1.35,roughness:.3});n.push({mat:_,base:1.38,kind:"lantern"});for(let B=0;B<4;B++){const F=B/4*Math.PI*2,V=new I(new Ea(.42,16),_);V.position.set(Math.sin(F)*.82,7.76,Math.cos(F)*.82),V.rotation.y=F,p.add(V)}const D=new I(new Bt(.18,.98,1.05,8),s);D.position.y=8.9,p.add(D);const E=new I(new Bt(.03,.08,1.65,8),c);E.position.y=10.1,p.add(E);const T=new I(new Me(.14,8,8),l);T.position.y=10.95,p.add(T),t.add(p);const P=new Gt;P.position.set(22.2,ye,-17.2);const S=da({baseColor:"#4c677c",mullion:"#2b3e4f",cols:8,rows:18,litRatio:.62,seed:912,warmPalette:["#d8f1ff","#ffe2ab","#b8e4ff","#fff4d8"]}),v=new ut({map:S.map,emissiveMap:S.emissiveMap,emissive:11198463,emissiveIntensity:.88,roughness:.24,metalness:.55});n.push({mat:v,base:.96,kind:"window"});function L(B,F,V,b){const mt=new et(2.8,V,3.6,4,14,4),C=mt.attributes.position;for(let st=0;st<C.count;st++){const nt=C.getX(st),ft=C.getY(st),A=Math.max(0,Math.min(1,(ft+V*.5)/V)),x=Math.sin(A*Math.PI*.92)*b+A*b*.4,N=1-Math.pow(A,2.2)*.16,k=1-Math.pow(A,2.6)*.14;C.setXYZ(st,nt*k+x,ft,C.getZ(st)*N)}mt.computeVertexNormals();const lt=new I(mt,v);return lt.position.set(B,V*.5,F),lt.castShadow=!0,lt.receiveShadow=!0,lt}P.add(L(-2.6,-.5,14.8,.72)),P.add(L(2.6,.2,13.6,.68)),P.add(L(0,-3.2,15.6,.52));const z=new I(new et(8.8,1.15,1.65),v);z.position.set(.55,11.4,-.05),z.rotation.y=-.14,z.castShadow=!0,P.add(z);const W=new I(new et(8.92,.16,1.72),h);W.position.set(.55,10.8,-.05),W.rotation.y=-.14,P.add(W);const X=W.clone();X.position.y=11.98,P.add(X);const j=new I(new et(9.2,1.8,8.2),r);j.position.set(0,.9,-1.2),j.receiveShadow=!0,P.add(j),t.add(P);const Q=[{x:-25.2,z:-18.5,w:5.4,d:5,h:14.6,base:"#344052",mullion:"#1d2633",led:l,seed:31,helipad:!0},{x:-18.2,z:-19.2,w:4.8,d:4.8,h:16.5,base:"#4a4542",mullion:"#2a2623",led:l,seed:47,helipad:!1},{x:-11.4,z:-19.8,w:5.2,d:4.6,h:12.2,base:"#5f686d",mullion:"#2f373c",led:h,seed:63,helipad:!1},{x:-4.2,z:-20.8,w:4.8,d:4.4,h:13.8,base:"#363d4a",mullion:"#1c212a",led:l,seed:79,helipad:!1},{x:4.4,z:-20,w:5.6,d:4.8,h:15.8,base:"#484f5c",mullion:"#252a33",led:h,seed:95,helipad:!0},{x:10.6,z:-19,w:4.6,d:4.4,h:11.4,base:"#786c5e",mullion:"#473e34",led:l,seed:111,helipad:!1},{x:-10.5,z:-14.2,w:4.4,d:3.8,h:7.4,base:"#8c7e6f",mullion:"#544a40",led:l,seed:129,helipad:!1},{x:7.8,z:-13.6,w:4.2,d:3.8,h:8.2,base:"#56606b",mullion:"#2d333a",led:l,seed:145,helipad:!1}];for(const B of Q){const F=new Gt;F.position.set(B.x,ye,B.z);const V=da({baseColor:B.base,mullion:B.mullion,cols:7,rows:Math.max(8,Math.round(B.h*1.1)),litRatio:.48+e()*.22,seed:B.seed}),b=new ut({map:V.map,emissiveMap:V.emissiveMap,emissive:16765064,emissiveIntensity:.72,roughness:.34,metalness:.38});n.push({mat:b,base:.85,kind:"window"});const mt=new I(new et(B.w+.7,1.55,B.d+.6),r);mt.position.y=.78,mt.castShadow=!0,mt.receiveShadow=!0,F.add(mt);const C=B.h*.74,lt=new I(new et(B.w,C,B.d),b);lt.position.y=1.55+C*.5,lt.castShadow=!0,lt.receiveShadow=!0,F.add(lt);const st=B.h-C-1.55,nt=new I(new et(B.w*.78,st,B.d*.78),b);nt.position.y=1.55+C+st*.5,nt.castShadow=!0,F.add(nt);const ft=new I(new et(B.w*.82,.16,B.d*.82),B.led);ft.position.y=B.h+.08,F.add(ft);const A=B.h;if(B.helipad){const x=new I(new Bt(1.15,1.15,.12,16),new ut({color:3883079,roughness:.7}));x.position.y=A+.18,F.add(x);const N=new I(new Aa(.75,.92,16),l);N.rotation.x=-Math.PI/2,N.position.y=A+.26,F.add(N)}else{const x=new I(new et(B.w*.36,.9,B.d*.36),o);x.position.y=A+.45,F.add(x);const N=new I(new Bt(.03,.05,2.2,5),o);N.position.set(.3,A+1.5,.2),F.add(N)}t.add(F)}const ot=new ut({map:i.roofTiles,color:3948873,roughness:.7}),O=[13219996,12560525,11049869,13943723],yt=[[-26.2,-11.8,3.6,3.2,3.6],[-21.5,-12.6,4.1,3.2,4.2],[-16.4,-12.8,3.8,3,3.8],[11.4,-12.8,3.2,2.8,3.5],[18.2,-10.8,3.2,2.6,3.2]];for(const[B,F,V,b,mt]of yt){const C=new Gt;C.position.set(B,ye,F);const lt=new I(new et(V,b,mt),new ut({color:O[Math.floor(e()*O.length)],roughness:.88}));lt.position.y=b*.5,lt.castShadow=!0,lt.receiveShadow=!0,C.add(lt);const st=new I(new Un(Math.max(V,mt)*.76,1.3,4),ot);st.rotation.y=Math.PI*.25,st.position.y=b+.6,st.castShadow=!0,C.add(st);const nt=new I(new et(V*.7,.55,mt+.08),l);nt.position.y=b*.55,C.add(nt),t.add(C)}const it=[new U(-7.4,ye+.04,-10.8),new U(-12.2,8.25,-10),new U(-7.6,5.15,-8.8),new U(-10.1,re+.16,-6.2)],rt=new ut({color:15087650,emissive:16731166,emissiveIntensity:1.55,roughness:.4});n.push({mat:rt,base:1.55,kind:"lantern"});for(let B=0;B<it.length-1;B++){const F=it[B],V=it[B+1],b=10,mt=V.x-F.x,C=V.y-F.y,lt=V.z-F.z,st=Math.atan2(mt,lt);for(let ft=0;ft<b;ft++){const A=(ft+.5)/b,x=F.x+mt*A,N=F.y+C*A,k=F.z+lt*A,G=new I(new et(1.15,.42,.52),s);G.position.set(x,N-.16,k),G.rotation.y=st,G.castShadow=!0,G.receiveShadow=!0,t.add(G)}const nt=new I(new et(1.55,.45,1.55),s);if(nt.position.set(V.x,V.y-.2,V.z),nt.receiveShadow=!0,nt.castShadow=!0,t.add(nt),B<it.length-1){const ft=new I(new Bt(.04,.05,1.45,6),r);ft.position.set(V.x+.62,V.y+.72,V.z+.52),t.add(ft);const A=new I(new Me(.16,8,8),rt);A.position.set(V.x+.62,V.y+1.48,V.z+.52),t.add(A)}}const dt=new Gt;dt.name="yikeshu-pavilion",dt.position.set(-21,4.55,20.8);const Pt=new ut({color:10889244,roughness:.48}),J=new ut({color:14262587,emissive:8013834,emissiveIntensity:.35,roughness:.38,metalness:.45});n.push({mat:J,base:.42,kind:"sign"});const tt=new I(new Bt(2.6,2.8,.32,8),s);tt.position.y=.16,tt.receiveShadow=!0,dt.add(tt);for(let B=0;B<8;B++){const F=B/8*Math.PI*2,V=new I(new Bt(.09,.1,2.3,8),Pt);V.position.set(Math.cos(F)*1.95,1.42,Math.sin(F)*1.95),V.castShadow=!0,dt.add(V)}const H=new I(new Un(3.3,1.35,8,2),J);H.position.y=3.1,H.castShadow=!0,dt.add(H);const q=new I(new Bt(1.1,1.1,.65,8),Pt);q.position.y=3.9,dt.add(q);const gt=new I(new Un(1.9,1.05,8),J);gt.position.y=4.65,gt.castShadow=!0,dt.add(gt);const vt=new I(new Me(.16,8,8),l);vt.position.y=2.48,dt.add(vt);const wt=new I(new et(.95,.62,.95),s);return wt.position.y=.6,dt.add(wt),t.add(dt),{group:t,emissiveMaterials:n,stairWaypoints:it,pavilionPos:new U(-21,4.86,20.8),jiefangbeiPos:new U(f,ye+.16,u)}}function Rg(){const i=new Gt;i.name="subtropical-flora";const t=os(55219),e=new ut({color:5061164,roughness:.92}),n=new ut({color:6442040,roughness:.95}),s=[new ut({color:3892021,roughness:.88}),new ut({color:5011519,roughness:.86}),new ut({color:3035694,roughness:.9})],o=new ut({color:14240874,roughness:.72}),r=new ut({color:6065218,roughness:.68}),a=[];function c(y,m,d,w=1,M=!1){const _=new Gt;_.position.set(y,m,d);const D=1.85*w,E=new I(new Bt(.16*w,.34*w,D,7),e);if(E.position.y=D*.45,E.rotation.z=(t()-.5)*.14,E.castShadow=!0,_.add(E),M)for(let S=0;S<4;S++){const v=new I(new Bt(.03*w,.045*w,2.6*w,5),n);v.position.set((t()-.5)*.8*w,-.65*w,.32*w+t()*.25),v.rotation.x=.22,v.rotation.z=(t()-.5)*.28,_.add(v)}const T=new Gt;T.position.y=D*.92;const P=5+Math.floor(t()*3);for(let S=0;S<P;S++){const v=s[Math.floor(t()*s.length)],L=(.72+t()*.46)*w,z=new I(new Vi(L,1),v);z.scale.set(1.25,.68,1.15);const W=S/P*Math.PI*2+t()*.4,X=S===0?0:(.58+t()*.45)*w;z.position.set(Math.cos(W)*X,(S===0?.52:.18+t()*.35)*w,Math.sin(W)*X),z.castShadow=!0,z.receiveShadow=!0,T.add(z)}_.add(T),i.add(_),a.push({obj:T,phase:t()*Math.PI*2,amp:.025+t()*.02})}function l(y,m,d,w=1){const M=new Gt;M.position.set(y,m,d);const _=new I(new Bt(.09*w,.2*w,2*w,7),e);_.position.y=.95*w,_.rotation.x=.16,_.castShadow=!0,M.add(_);const D=new Gt;D.position.set(0,2.05*w,.26*w);const E=new ut({color:6065224,roughness:.85,side:Oe}),T=new ut({color:4550712,roughness:.88,side:Oe});for(let P=0;P<4;P++){const S=P/4*Math.PI*2+.3,v=new I(new Vi(.58*w,1),P%2===0?E:T);v.scale.set(1.25,.62,1.15),v.position.set(Math.cos(S)*.42*w,.15*w,Math.sin(S)*.42*w),v.castShadow=!0,D.add(v)}for(let P=0;P<12;P++){const S=P/12*Math.PI*2,v=(1.15+t()*.55)*w,L=new I(new on(.16*w,v),E);L.position.set(Math.cos(S)*.82*w,-v*.35+.1*w,Math.sin(S)*.82*w),L.rotation.y=S+Math.PI*.5,L.rotation.x=.12,D.add(L)}M.add(D),i.add(M),a.push({obj:D,phase:t()*Math.PI*2,amp:.048})}function h(y,m,d){const w=new Gt;w.position.set(y,m,d);const M=6;for(let _=0;_<M;_++){const D=2.4+t()*1.4,E=new I(new Bt(.035,.055,D,5),r);E.position.set((t()-.5)*.9,D*.5,(t()-.5)*.9),E.rotation.z=(t()-.5)*.12,E.rotation.x=(t()-.5)*.12,w.add(E);const T=new I(new Vi(.32,0),s[1]);T.scale.set(1.4,.45,.9),T.position.set(E.position.x,D-.15,E.position.z),w.add(T)}i.add(w),a.push({obj:w,phase:t()*Math.PI*2,amp:.032})}const f=[[-27.5,ye,-10.4,1.12,!1],[-25.2,ye,-10.6,.9,!1],[-13.4,ye,-11,1.05,!1],[-7.1,11.45,-8.8,.92,!1],[9.8,11.45,-8.6,.98,!1],[11.8,ye,-10.4,1.15,!1],[19,ye,-9.8,1.05,!1],[26.2,ye,-10.2,1.18,!1],[-14.6,re,ne(-14.6)-5.4,.78,!1],[11.2,re,ne(11.2)-5.6,.85,!1],[20.2,re,ne(20.2)-5.5,.82,!1],[27.2,re,ne(27.2)-5.6,.9,!1],[-5.4,ye,-13.6,.85,!1],[4.6,ye,-14.2,.88,!1],[-5,ye,-17,.78,!1],[4.4,ye,-17.4,.82,!1]];for(const[y,m,d,w,M]of f)c(y,m,d,w,M);const u=[[-26.5,20.4,1.15],[-24.2,18.2,.9],[-17.2,22,.95],[-14.5,19.8,.88],[20.8,22.2,.95],[28.2,18.6,1.05],[28.4,21.8,.9]];for(const[y,m,d]of u){const w=Math.max(1.05,ri(y,m));c(y,w,m,d,!1)}l(-6.6,Math.max(1.08,ri(-6.6,Se(-6.6)+1.4)),Se(-6.6)+1.4,1.08),l(6.5,Math.max(1.08,ri(6.5,Se(6.5)+1.5)),Se(6.5)+1.5,.96),h(-18.6,ri(-18.6,18.6),18.6),h(-23.8,ri(-23.8,22.6),22.6),h(21.4,ri(21.4,18),18),h(-14.2,ye,-10.9);const p=[[-5.8,11.55,-4.1],[8.8,11.55,-4.1],[-8.6,1.25,19.4],[-4.5,1.25,20.6],[2.4,1.25,20.4],[5.8,1.25,19.6],[-19.2,4.55,22.5],[-22.8,4.55,19],[22.4,4.25,21.5],[27,4.25,21.4]];for(const[y,m,d]of p){const w=new I(new Vi(.45,0),s[0]);w.scale.set(1.3,.65,1.1),w.position.set(y,m+.16,d),w.castShadow=!0,i.add(w);for(let M=0;M<3;M++){const _=new I(new Me(.14,6,6),o);_.position.set(y+(t()-.5)*.6,m+.36+t()*.12,d+(t()-.5)*.45),i.add(_)}}function g(y){for(const m of a)m.obj.rotation.z=Math.sin(y*1.15+m.phase)*m.amp,m.obj.rotation.x=Math.cos(y*.85+m.phase*1.3)*m.amp*.6}return{group:i,update:g}}function Cg(i){const t=new Gt;t.name="street-furniture-and-details";const e=[],n=[],s=new ut({color:2500910,roughness:.48,metalness:.7}),o=new ut({color:11940386,roughness:.55}),r=new ut({color:2977356,roughness:.65}),a=new ut({color:1923990,roughness:.45}),c=new ut({color:9406589,roughness:.86}),l=new ut({color:16772024,emissive:16758866,emissiveIntensity:1.5,roughness:.25});e.push({mat:l,base:1.55,kind:"lantern"});function h(X,j,Q,ot=0,O=1.85,yt=!0){const it=new Gt;it.position.set(X,j,Q),it.rotation.y=ot;const rt=new I(new Bt(.032,.052,O,6),s);rt.position.y=O*.5,rt.castShadow=!0,it.add(rt);const dt=new I(new et(.04,.04,.46),s);dt.position.set(0,O-.02,.2),it.add(dt);const Pt=new I(new Me(.095,7,7),l);if(Pt.position.set(0,O-.1,.42),it.add(Pt),yt){const J=new Dn({map:i.glowSprite,color:16760424,transparent:!0,opacity:.34,blending:jn,depthWrite:!1}),tt=new Xn(J);tt.scale.setScalar(1.15),tt.position.copy(Pt.position),it.add(tt),n.push({mat:J,base:.36})}t.add(it)}for(let X=-26;X<=26;X+=6.5)Math.abs(X-we)<1.8||(h(X,re,ne(X)-1.78,Math.PI,1.95,!0),h(X+3,je,ne(X+3)-.18,0,1.35,!1));const f=new Bt(.03,.03,.46,5);for(const X of[!0,!1]){const j=X?it=>ne(it)-.1:it=>Se(it)+.14,Q=X?je:je+.08,ot=[];for(let it=-29;it<=29;it+=2){const rt=j(it);ot.push(new U(it,Q+.44,rt));const dt=new I(f,s);dt.position.set(it,Q+.22,rt),t.add(dt)}const O=new Rs(ot),yt=new I(new is(O,48,.025,4,!1),s);t.add(yt)}for(let X=-24;X<=22;X+=7.5)h(X,je+.08,Se(X)+.28,Math.PI,1.48,!0);for(let X=0;X<4;X++){const j=X/4*Math.PI*2+Math.PI*.25;h(-.5+Math.cos(j)*3.8,ye+.1,-14.2+Math.sin(j)*3.8,0,1.75,!1)}const u=-3.8,p=ne(u)-3.35;for(const X of[-1.75,1.75]){const j=new I(new Bt(.06,.075,2.35,6),s);j.position.set(u,re+1.18,p+X),t.add(j)}const g=new I(new et(.14,.14,3.65),s);g.position.set(u,re+2.32,p),t.add(g);const y=new I(new et(.1,.65,2.1),a);y.position.set(u,re+2.32,p),t.add(y);const m=5.4,d=ne(m)-1.15,w=new Gt;w.position.set(m,je,d);const M=new I(new et(1.15,.68,.62),o);M.position.y=.48,M.castShadow=!0,w.add(M);const _=new I(new et(1.24,.07,.72),c);_.position.y=.85,w.add(_);const D=new I(new Bt(.18,.16,.18,10),new ut({color:12765388,metalness:.8,roughness:.25}));D.position.set(-.22,.96,0),w.add(D);const E=new I(new et(1.38,.12,.88),new ut({color:14261030,roughness:.7}));E.position.y=1.62,E.castShadow=!0,w.add(E);for(const X of[-.56,.56]){const j=new I(new Bt(.025,.025,.82,5),s);j.position.set(X,1.24,-.32),w.add(j)}const T=new I(new Me(.08,6,6),l);T.position.set(0,1.48,.25),w.add(T),t.add(w);for(const X of[-10,-.5,8.2]){const j=Se(X)+1.15,Q=new I(new et(1.15,.22,.36),c);Q.position.set(X,je+.22,j),Q.castShadow=!0,t.add(Q);const ot=new I(new Bt(.12,.11,.38,8),r);ot.position.set(X+.85,je+.24,j),t.add(ot)}const P=new ut({color:3881012,roughness:.65});for(const X of[-1.25,1.25]){const j=new I(new Bt(.08,.1,.24,8),P);j.position.set(-3.2+X,.62,Se(-3.2)-.15),t.add(j)}const S=new ut({color:14912315,roughness:.78}),v=new Gt;v.position.set(-2.35,.56,Se(-3.2)-1.9);const L=new I(new Me(.11,8,8),S);L.scale.set(.9,1.1,1.15),L.position.y=.08,v.add(L);const z=new I(new Me(.075,8,8),S);z.position.set(0,.2,.06),v.add(z);for(const X of[-.045,.045]){const j=new I(new Un(.025,.055,4),S);j.position.set(X,.27,.06),v.add(j)}const W=new I(new Bt(.015,.02,.22,5),S);return W.rotation.x=.65,W.position.set(.04,.09,-.14),v.add(W),t.add(v),{group:t,emissiveMaterials:e,lampHalos:n,noodleCartSteamPos:new U(m-.22,je+1.12,d)}}function Pg({textures:i,hotpotPositions:t,hotpotTableCenters:e,stairWaypoints:n,pavilionPos:s,jiefangbeiPos:o,lizibaStandPos:r,ropewayStandPos:a,noodleCartSteamPos:c}){const l=new Gt;l.name="living-chongqing-life";const h=os(771122),f=[],u=[],p=new ut({color:15908644,roughness:.34,metalness:.2}),g=new ut({color:1843238,roughness:.5}),y=new ut({color:2787416,roughness:.42}),m=new ut({color:15132380,roughness:.4}),d=new ut({color:2239544,roughness:.22,metalness:.45}),w=new ut({color:1645343,roughness:.85}),M=new sn({color:16774612}),_=new sn({color:16726824});function D(){const B=new Gt,F=new I(new et(1.18,.26,.58),p);F.position.y=.2,F.castShadow=!0,B.add(F);const V=new I(new et(.68,.24,.52),p);V.position.set(-.04,.42,0),V.castShadow=!0,B.add(V);const b=new I(new et(.62,.16,.54),d);b.position.set(-.04,.41,0),B.add(b);const mt=new I(new et(.22,.09,.14),new sn({color:16773288}));mt.position.set(-.02,.57,0),B.add(mt);const C=new I(new et(1.2,.05,.6),g);C.position.y=.24,B.add(C);for(const st of[-.34,.34])for(const nt of[-.29,.29]){const ft=new I(new Bt(.1,.1,.08,8),w);ft.rotation.x=Math.PI*.5,ft.position.set(st,.1,nt),B.add(ft)}for(const st of[-.18,.18]){const nt=new I(new Me(.045,6,6),M);nt.position.set(.6,.2,st),B.add(nt);const ft=new I(new Me(.04,6,6),_);ft.position.set(-.6,.2,st),B.add(ft)}const lt=new Xn(new Dn({map:i.glowSprite,color:16773306,transparent:!0,opacity:.35,blending:jn,depthWrite:!1}));return lt.scale.set(.95,.65,1),lt.position.set(.85,.22,0),B.add(lt),{mesh:B,hGlow:lt}}function E(){const B=new Gt,F=new I(new et(2.45,.42,.72),y);F.position.y=.3,F.castShadow=!0,B.add(F);const V=new I(new et(2.45,.36,.72),m);V.position.y=.68,V.castShadow=!0,B.add(V);const b=new I(new et(2.26,.24,.74),d);b.position.y=.65,B.add(b);for(const C of[-.78,.78])for(const lt of[-.36,.36]){const st=new I(new Bt(.13,.13,.09,8),w);st.rotation.x=Math.PI*.5,st.position.set(C,.13,lt),B.add(st)}const mt=new Xn(new Dn({map:i.glowSprite,color:16773306,transparent:!0,opacity:.36,blending:jn,depthWrite:!1}));return mt.scale.set(1.2,.75,1),mt.position.set(1.45,.25,0),B.add(mt),{mesh:B,hGlow:mt}}function T(B=16103458){const F=new Gt,V=new I(new et(.55,.18,.18),new ut({color:3028285,roughness:.6}));V.position.y=.16,F.add(V);const b=new I(new et(.26,.26,.26),new ut({color:B,roughness:.5}));b.position.set(-.22,.38,0),F.add(b);const mt=new I(new Bt(.08,.1,.38,6),new ut({color:B,roughness:.7}));mt.position.set(.04,.42,0),F.add(mt);const C=new I(new Me(.08,6,6),new ut({color:15127736}));return C.position.set(.06,.68,0),F.add(C),{mesh:F,hGlow:null}}const P=[],S=[{type:"taxi",dir:1,laneOff:.68,speed:4.1,x:-20},{type:"taxi",dir:1,laneOff:.68,speed:3.8,x:-2},{type:"bus",dir:1,laneOff:.72,speed:2.8,x:16},{type:"taxi",dir:-1,laneOff:-.68,speed:4.4,x:24},{type:"taxi",dir:-1,laneOff:-.68,speed:3.6,x:4},{type:"scooter",dir:-1,laneOff:-1.12,speed:2.9,x:-10,box:16103458},{type:"scooter",dir:1,laneOff:1.15,speed:3.1,x:8,box:3906528}];for(const B of S){const F=B.type==="taxi"?D():B.type==="bus"?E():T(B.box);l.add(F.mesh),P.push({...B,obj:F.mesh,hGlow:F.hGlow})}const v=[],L=[{type:"taxi",dir:1,laneOff:-1.05,speed:4.5,z:-12},{type:"taxi",dir:1,laneOff:-1.05,speed:4.2,z:6},{type:"bus",dir:1,laneOff:-1.05,speed:3,z:18},{type:"taxi",dir:-1,laneOff:1.05,speed:4.7,z:15},{type:"taxi",dir:-1,laneOff:1.05,speed:4.1,z:-3},{type:"taxi",dir:-1,laneOff:1.05,speed:4.4,z:-15}];for(const B of L){const F=B.type==="taxi"?D():E();l.add(F.mesh),v.push({...B,obj:F.mesh,hGlow:F.hGlow})}const z=[13189688,4157337,15251784,4554850,15261904,9260920,2897474,13923906],W=[13908012,3900856,15909438,5417098,15235724],X=new ut({color:15585717,roughness:.72});function j(B=!1){const F=new Gt,V=z[Math.floor(h()*z.length)],b=new ut({color:V,roughness:.78}),mt=new ut({color:2896186,roughness:.85}),C=new I(new et(.065,.22,.065),mt);C.position.set(-.045,.11,0),F.add(C);const lt=C.clone();lt.position.x=.045,F.add(lt);const st=new I(new Bt(.08,.105,.28,7),b);st.position.y=.34,st.castShadow=!0,F.add(st);const nt=new I(new et(.048,.22,.048),b);nt.position.set(-.12,.34,0),F.add(nt);const ft=nt.clone();ft.position.x=.12,F.add(ft);const A=new I(new Me(.08,8,8),X);if(A.position.y=.56,F.add(A),B){const x=new Gt;x.position.set(.08,.68,.02);const N=new I(new Bt(.01,.01,.36,4),new ut({color:2236962}));N.position.y=-.08,x.add(N);const k=new I(new Un(.28,.12,8),new ut({color:W[Math.floor(h()*W.length)],roughness:.45,transparent:!0,opacity:.92,side:Oe}));k.position.y=.12,x.add(k),x.scale.setScalar(.001),F.add(x),u.push(x)}return l.add(F),{p:F,legL:C,legR:lt,armL:nt,armR:ft,phase:h()*Math.PI*2}}const Q=[];for(let B=0;B<11;B++){const F=j(!0);Q.push({...F,kind:"curveX",zFn:V=>ne(V)-.8+(B%2===0?-.25:.25),y:je,x:-22+B*4.4,xMin:-26,xMax:26,speed:.55+h()*.45,dir:B%2===0?1:-1})}for(let B=0;B<9;B++){const F=j(!0);Q.push({...F,kind:"curveX",zFn:V=>Se(V)+.9+(B%2===0?-.3:.35),y:je+.08,x:-20+B*5,xMin:-25,xMax:20,speed:.48+h()*.42,dir:B%3===0?1:-1})}for(let B=0;B<6;B++){const F=j(!0);Q.push({...F,kind:"lineX",z:-4.25+B%2*.38,y:11.55,x:-4.5+B*2.2,xMin:-5.4,xMax:7.4,speed:.38+h()*.28,dir:B%2===0?1:-1})}for(let B=0;B<6;B++){const F=j(!0);Q.push({...F,kind:"circle",center:o,radius:3.1+B%2*.55,angle:B/6*Math.PI*2,speed:(.28+h()*.16)*(B%2===0?1:-1)})}for(let B=0;B<5;B++){const F=j(!0);Q.push({...F,kind:"stairs",t:B/5,speed:.065+h()*.03,dir:B%2===0?1:-1})}const ot=[];for(const B of e){const F=[[0,.62,Math.PI],[0,-.62,0],[.62,0,-Math.PI/2]];for(let V=0;V<2;V++){const[b,mt,C]=F[(V+Math.floor(h()*2))%F.length],lt=j(!1);lt.p.position.set(B.x+b,B.y+.16,B.z+mt),lt.p.rotation.y=C,lt.legL.rotation.x=-1.25,lt.legR.rotation.x=-1.25,ot.push({...lt,kind:"dine"})}}for(let B=0;B<3;B++){const F=j(!1);F.p.position.set(r.x-.9+B*.85,r.y,r.z+.1),F.p.rotation.y=-.3,ot.push({...F,kind:"wait"})}for(let B=0;B<3;B++){const F=j(!1);F.p.position.set(a.x-.8+B*.8,a.y,a.z+.25),F.p.rotation.y=.2,ot.push({...F,kind:"wait"})}for(let B=0;B<4;B++){const F=B/4*Math.PI*2,V=j(!1);V.p.position.set(s.x+Math.cos(F)*.95,s.y-.08,s.z+Math.sin(F)*.95),V.p.rotation.y=Math.atan2(-Math.cos(F),-Math.sin(F)),V.legL.rotation.x=-1.1,V.legR.rotation.x=-1.1,ot.push({...V,kind:"dine"})}const O=[],yt=new ut({color:16381679,roughness:.6,side:Oe});for(let B=0;B<7;B++){const F=new Gt,V=new I(new on(.42,.14),yt);V.rotation.x=-Math.PI*.5,V.position.x=-.21;const b=new Gt;b.add(V),F.add(b);const mt=new I(new on(.42,.14),yt);mt.rotation.x=-Math.PI*.5,mt.position.x=.21;const C=new Gt;C.add(mt),F.add(C),l.add(F),O.push({grp:F,wingL:b,wingR:C,angle:B/7*Math.PI*2,radiusX:7.5+h()*5,radiusZ:5.5+h()*4,baseY:20.5+h()*7.5,speed:.34+h()*.14,flapSpeed:5.5+h()*2.2})}const it=[...t,c],rt=[];for(const B of it)for(let F=0;F<4;F++){const V=new Dn({map:i.mistPuff,color:16773343,transparent:!0,opacity:0,depthWrite:!1}),b=new Xn(V);b.position.copy(B),l.add(b),rt.push({sp:b,mat:V,origin:B,life:F/4,speed:.36+h()*.14,driftX:(h()-.5)*.35})}const dt=[];for(let B=0;B<16;B++){const F=new Dn({map:i.mistPuff,color:15131870,transparent:!0,opacity:.18,depthWrite:!1}),V=new Xn(F),b=-28+B/15*56,mt=ne(b)+2.5+h()*9,C=1.6+h()*7.5;V.position.set(b,C,mt),V.scale.set(10+h()*8,3.2+h()*2.6,1),l.add(V),dt.push({sp:V,mat:F,baseY:C,speed:.55+h()*.65,phase:h()*Math.PI*2,weight:.45+h()*.55})}const Pt=420,J=new Float32Array(Pt*6),tt=[];for(let B=0;B<Pt;B++){const F=(h()-.5)*62,V=h()*34,b=(h()-.5)*50,mt=1.05+h()*.55;tt.push({x:F,y:V,z:b,len:mt,speed:16+h()*8})}const H=new _e;H.setAttribute("position",new Xe(J,3));const q=new Dl({color:14280939,transparent:!0,opacity:0,depthWrite:!1}),gt=new Eu(H,q);gt.visible=!1,l.add(gt);function vt(B){const F=n.length-1,V=Math.max(0,Math.min(.999,B))*F,b=Math.floor(V),mt=V-b;return new U().lerpVectors(n[b],n[b+1],mt)}function wt(B,F,V){const b=.08+V.nightFactor*.52;for(const C of P){C.x+=B*C.speed*C.dir,C.x>ee-.2&&(C.x=-ee+.2),C.x<-ee+.2&&(C.x=ee-.2);const lt=Co(C.x)+C.laneOff,st=Co(C.x+.4*C.dir)+C.laneOff;C.obj.position.set(C.x,re,lt),C.obj.rotation.y=Math.atan2(-(st-lt),.4*C.dir),C.hGlow&&(C.hGlow.material.opacity=b)}for(const C of v){C.z+=B*C.speed*C.dir,C.z>Wn-.5&&(C.z=-17.8),C.z<-17.8&&(C.z=Wn-.5);const lt=pn(C.z)+.17,st=pn(C.z+.4*C.dir)+.17;C.obj.position.set(we+C.laneOff,lt,C.z),C.obj.rotation.y=C.dir>0?-Math.PI*.5:Math.PI*.5,C.obj.rotation.z=Math.atan2(st-lt,.4)*C.dir,C.hGlow&&(C.hGlow.material.opacity=b)}for(const C of Q){const lt=Math.sin(F*6.5+C.phase);if(C.legL.rotation.x=lt*.45,C.legR.rotation.x=-lt*.45,C.armL.rotation.x=-lt*.35,C.armR.rotation.x=lt*.35,C.kind==="curveX"){C.x+=B*C.speed*C.dir,C.x>C.xMax&&(C.dir=-1),C.x<C.xMin&&(C.dir=1);const st=C.zFn(C.x),nt=C.zFn(C.x+.3*C.dir);C.p.position.set(C.x,C.y+Math.abs(lt)*.02,st),C.p.rotation.y=Math.atan2(.3*C.dir,nt-st)}else if(C.kind==="lineX")C.x+=B*C.speed*C.dir,C.x>C.xMax&&(C.dir=-1),C.x<C.xMin&&(C.dir=1),C.p.position.set(C.x,C.y+Math.abs(lt)*.015,C.z),C.p.rotation.y=C.dir>0?Math.PI*.5:-Math.PI*.5;else if(C.kind==="circle"){C.angle+=B*C.speed;const st=C.center.x+Math.cos(C.angle)*C.radius,nt=C.center.z+Math.sin(C.angle)*C.radius;C.p.position.set(st,C.center.y,nt),C.p.rotation.y=-C.angle+(C.speed>0?Math.PI:0)}else if(C.kind==="stairs"){C.t+=B*C.speed*C.dir,C.t>=.99&&(C.dir=-1),C.t<=.01&&(C.dir=1);const st=vt(C.t),nt=vt(C.t+.02*C.dir);C.p.position.copy(st),C.p.rotation.y=Math.atan2(nt.x-st.x,nt.z-st.z)}}for(const C of ot)C.kind==="dine"?(C.armR.rotation.x=-.75+Math.sin(F*2.6+C.phase)*.32,C.p.rotation.x=.06+Math.sin(F*1.4+C.phase)*.04):C.armL.rotation.z=Math.sin(F*1.5+C.phase)*.08;const mt=Math.max(.001,V.umbrellaFactor);for(const C of u){const lt=C.scale.x,st=lt+(mt-lt)*Math.min(1,B*4.5);C.scale.setScalar(st),C.visible=st>.03}for(const C of O){C.angle+=B*C.speed;const lt=12+Math.cos(C.angle)*C.radiusX,st=6.2+Math.sin(C.angle*1)*C.radiusZ,nt=C.baseY+Math.sin(C.angle*2)*1.2,ft=-Math.sin(C.angle)*C.radiusX,A=Math.cos(C.angle)*C.radiusZ;C.grp.position.set(lt,nt,st),C.grp.rotation.y=Math.atan2(ft,A);const x=Math.sin(F*C.flapSpeed+C.angle)*.48;C.wingL.rotation.z=x,C.wingR.rotation.z=-x}for(const C of rt){C.life+=B*C.speed,C.life>1&&(C.life-=1);const lt=C.life;C.sp.position.set(C.origin.x+C.driftX*lt+Math.sin(F*1.8+lt*6)*.08,C.origin.y+lt*1.55,C.origin.z+Math.cos(F*1.3+lt*5)*.08);const st=.25+lt*.95;C.sp.scale.setScalar(st),C.mat.opacity=Math.sin(lt*Math.PI)*(.28+V.nightFactor*.16)}for(const C of dt)C.sp.position.x+=B*C.speed,C.sp.position.x>33&&(C.sp.position.x=-33),C.sp.position.y=C.baseY+Math.sin(F*.45+C.phase)*.35,C.mat.color.copy(V.fogColor),C.mat.opacity=V.mistOpacity*C.weight;if(V.rainFactor>.02){gt.visible=!0,q.opacity=V.rainFactor*.38;const C=H.attributes.position.array;for(let lt=0;lt<Pt;lt++){const st=tt[lt];st.y-=B*st.speed,st.x-=B*2.2,st.y<0&&(st.y=30+lt%7,st.x=lt*37%62-31);const nt=lt*6;C[nt]=st.x,C[nt+1]=st.y,C[nt+2]=st.z,C[nt+3]=st.x+.14,C[nt+4]=st.y+st.len,C[nt+5]=st.z}H.attributes.position.needsUpdate=!0}else gt.visible=!1}return{group:l,emissiveMaterials:f,update:wt}}const fo={hero:{pos:new U(-15,29,80),target:new U(1.2,8.8,-1.5),badge:"Overview · Hongyadong, Qiansimen & Liziba"},hongyadong:{pos:new U(5.2,8.2,13.8),target:new U(1.5,7.2,-4.5),badge:"Hongyadong · Cliffside Diaojiaolou"},liziba:{pos:new U(-6.8,10.6,8.2),target:new U(-18.8,8.5,-6.9),badge:"Liziba · Monorail Through Apartment"},bridge:{pos:new U(27.5,19.5,24.5),target:new U(13.2,13.5,2.5),badge:"Qiansimen Bridge · Vermilion Shuttle Pylon"},hotpot:{pos:new U(-7.4,4.9,4.2),target:new U(-10.1,2.8,-4.8),badge:"Hotpot Lane · Yuanyang Pots & Shancheng Stairs"},ropeway:{pos:new U(26,18,12),target:new U(1.5,6.5,-2.5),badge:"Yangtze Ropeway · Aerial Cable Car Ride",follow:"ropeway"}};function Dg(){const i={uTopColor:{value:new Ft(jt.golden.skyTop)},uMidColor:{value:new Ft(jt.golden.skyMid)},uHorizonColor:{value:new Ft(jt.golden.skyHorizon)}},t=new yn({uniforms:i,side:Be,depthWrite:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y, -0.35, 1.0);
        float t1 = smoothstep(-0.22, 0.22, h);
        float t2 = smoothstep(0.18, 0.85, h);
        vec3 col = mix(uHorizonColor, uMidColor, t1);
        col = mix(col, uTopColor, t2);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),e=new I(new Me(185,32,20),t);return e.name="sky-dome",{mesh:e,uniforms:i}}function Lg(){const t=new Float32Array(1260);for(let s=0;s<420;s++){const o=Math.random()*Math.PI*2,r=Math.acos(.18+Math.random()*.82),a=155;t[s*3]=a*Math.sin(r)*Math.cos(o),t[s*3+1]=a*Math.cos(r),t[s*3+2]=a*Math.sin(r)*Math.sin(o)}const e=new _e;e.setAttribute("position",new Xe(t,3));const n=new Ll({color:16773332,size:.72,transparent:!0,opacity:.12,depthWrite:!1});return new Tu(e,n)}function Ig(){const i=document.getElementById("scene-canvas"),t=document.getElementById("webgl-fallback");let e;try{e=new Zm({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch(N){t.classList.remove("hidden"),console.error("WebGL initialization failed:",N);return}e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.setSize(window.innerWidth,window.innerHeight),e.toneMapping=rl,e.toneMappingExposure=jt.golden.exposure,e.shadowMap.enabled=!0,e.shadowMap.type=sl;const n=new Cl;n.background=new Ft(jt.golden.bgHex),n.fog=new Ma(jt.golden.fogColor,jt.golden.fogDensity);const s=new la(e);n.environment=s.fromScene(new lg,.04).texture,s.dispose();const o=new Je(36,window.innerWidth/window.innerHeight,.5,420);o.position.copy(fo.hero.pos);const r=new Km(o,e.domElement);r.target.copy(fo.hero.target),r.enableDamping=!0,r.dampingFactor=.065,r.minDistance=8,r.maxDistance=112,r.maxPolarAngle=Math.PI*.49,r.minPolarAngle=.12,r.update();const a=Dg();n.add(a.mesh);const c=Lg();n.add(c);const l=new od(jt.golden.hemiSky,jt.golden.hemiGround,jt.golden.hemiIntensity);n.add(l);const h=new Tc(jt.golden.sunColor,jt.golden.sunIntensity);h.position.set(...jt.golden.sunPos),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.camera.near=6,h.shadow.camera.far=140;const f=38;h.shadow.camera.left=-f,h.shadow.camera.right=f,h.shadow.camera.top=f,h.shadow.camera.bottom=-f,h.shadow.bias=-45e-5,h.shadow.normalBias=.03,n.add(h);const u=new Tc(jt.golden.fillColor,jt.golden.fillIntensity);u.position.set(-22,12,26),n.add(u);const p=new on(140,120),g=document.createElement("canvas");g.width=256,g.height=256;const y=g.getContext("2d"),m=y.createRadialGradient(128,128,20,128,128,126);m.addColorStop(0,"rgba(0,0,0,0.48)"),m.addColorStop(.55,"rgba(0,0,0,0.18)"),m.addColorStop(1,"rgba(0,0,0,0)"),y.fillStyle=m,y.fillRect(0,0,256,256);const d=new Il(g),w=new I(p,new sn({map:d,transparent:!0,depthWrite:!1}));w.rotation.x=-Math.PI*.5,w.position.y=-5.24,n.add(w);const M=fg(),_=yg(M);n.add(_.group);const D=wg(M);n.add(D.group);const E=Sg(M);n.add(E.group);const T=bg(M);n.add(T.group);const P=Eg(M);n.add(P.group);const S=Tg(M);n.add(S.group);const v=Ag(M);n.add(v.group);const L=Rg();n.add(L.group);const z=Cg(M);n.add(z.group);const W=Pg({textures:M,hotpotPositions:D.hotpotPositions,hotpotTableCenters:D.hotpotTableCenters,stairWaypoints:v.stairWaypoints,pavilionPos:v.pavilionPos,jiefangbeiPos:v.jiefangbeiPos,lizibaStandPos:T.platformStandPos,ropewayStandPos:P.northStationStandPos,noodleCartSteamPos:z.noodleCartSteamPos});n.add(W.group);const X=[...D.emissiveMaterials,...E.emissiveMaterials,...T.emissiveMaterials,...P.emissiveMaterials,...S.emissiveMaterials,...v.emissiveMaterials,...z.emissiveMaterials,...W.emissiveMaterials],j=[...D.glowHalos,...z.lampHalos];let Q="golden",ot=jt.golden;const O={bg:new Ft(jt.golden.bgHex),skyTop:new Ft(jt.golden.skyTop),skyMid:new Ft(jt.golden.skyMid),skyHorizon:new Ft(jt.golden.skyHorizon),fogColor:new Ft(jt.golden.fogColor),fogDensity:jt.golden.fogDensity,sunColor:new Ft(jt.golden.sunColor),sunIntensity:jt.golden.sunIntensity,sunPos:new U(...jt.golden.sunPos),hemiSky:new Ft(jt.golden.hemiSky),hemiGround:new Ft(jt.golden.hemiGround),hemiIntensity:jt.golden.hemiIntensity,fillColor:new Ft(jt.golden.fillColor),fillIntensity:jt.golden.fillIntensity,riverDeep:new Ft(jt.golden.riverDeep),riverShallow:new Ft(jt.golden.riverShallow),riverGlint:new Ft(jt.golden.riverGlint),sunDir:new U(...jt.golden.sunPos).normalize(),exposure:jt.golden.exposure,emissiveBoost:jt.golden.emissiveBoost,windowBoost:jt.golden.windowBoost,mistOpacity:jt.golden.mistOpacity,rainFactor:jt.golden.rainFactor,umbrellaFactor:jt.golden.umbrellaFactor,wetness:jt.golden.wetness,starOpacity:jt.golden.starOpacity,nightFactor:.42};function yt(N){const k=N,G=ot;O.bg.lerp(new Ft(G.bgHex),k),O.skyTop.lerp(new Ft(G.skyTop),k),O.skyMid.lerp(new Ft(G.skyMid),k),O.skyHorizon.lerp(new Ft(G.skyHorizon),k),O.fogColor.lerp(new Ft(G.fogColor),k),O.fogDensity+=(G.fogDensity-O.fogDensity)*k,O.sunColor.lerp(new Ft(G.sunColor),k),O.sunIntensity+=(G.sunIntensity-O.sunIntensity)*k,O.sunPos.lerp(new U(...G.sunPos),k),O.hemiSky.lerp(new Ft(G.hemiSky),k),O.hemiGround.lerp(new Ft(G.hemiGround),k),O.hemiIntensity+=(G.hemiIntensity-O.hemiIntensity)*k,O.fillColor.lerp(new Ft(G.fillColor),k),O.fillIntensity+=(G.fillIntensity-O.fillIntensity)*k,O.riverDeep.lerp(new Ft(G.riverDeep),k),O.riverShallow.lerp(new Ft(G.riverShallow),k),O.riverGlint.lerp(new Ft(G.riverGlint),k),O.exposure+=(G.exposure-O.exposure)*k,O.emissiveBoost+=(G.emissiveBoost-O.emissiveBoost)*k,O.windowBoost+=(G.windowBoost-O.windowBoost)*k,O.mistOpacity+=(G.mistOpacity-O.mistOpacity)*k,O.rainFactor+=(G.rainFactor-O.rainFactor)*k,O.umbrellaFactor+=(G.umbrellaFactor-O.umbrellaFactor)*k,O.wetness+=(G.wetness-O.wetness)*k,O.starOpacity+=(G.starOpacity-O.starOpacity)*k;const K=G.id==="night"?1:G.id==="golden"?.48:G.id==="mist"?.25:0;O.nightFactor+=(K-O.nightFactor)*k,n.background.copy(O.bg),n.fog.color.copy(O.fogColor),n.fog.density=O.fogDensity,a.uniforms.uTopColor.value.copy(O.skyTop),a.uniforms.uMidColor.value.copy(O.skyMid),a.uniforms.uHorizonColor.value.copy(O.skyHorizon),c.material.opacity=O.starOpacity,h.color.copy(O.sunColor),h.intensity=O.sunIntensity,h.position.copy(O.sunPos),O.sunDir.copy(O.sunPos).normalize(),l.color.copy(O.hemiSky),l.groundColor.copy(O.hemiGround),l.intensity=O.hemiIntensity,u.color.copy(O.fillColor),u.intensity=O.fillIntensity,e.toneMappingExposure=O.exposure,_.asphaltMat.roughness=.72-O.wetness*.48,_.stonePlazaMat.roughness=.82-O.wetness*.34,_.resinMat.color.copy(O.riverDeep).lerp(new Ft("#1a6b67"),.45);for(const St of X){const Mt=St.kind==="window"?O.windowBoost:O.emissiveBoost;St.mat.emissiveIntensity=St.base*Mt}for(const St of D.warmLights)St.light.intensity=St.base*O.emissiveBoost}let it="hero",rt=null,dt=null;const Pt=document.getElementById("landmark-badge-text"),J=Array.from(document.querySelectorAll("#mood-buttons .pill")),tt=Array.from(document.querySelectorAll("#view-buttons .pill"));function H(N,k=!1){jt[N]&&(Q=N,ot=jt[N],J.forEach(G=>G.classList.toggle("active",G.dataset.mood===N)),Pt.textContent=`${ot.badge}  ·  ${fo[it].badge}`,gt.setRainLevel(ot.rainFactor),k&&yt(1))}function q(N,k=!1){const G=fo[N];G&&(it=N,tt.forEach(K=>K.classList.toggle("active",K.dataset.view===N)),Pt.textContent=`${ot.badge}  ·  ${G.badge}`,G.follow?(dt=G.follow,rt=null):(dt=null,k?(o.position.copy(G.pos),r.target.copy(G.target),r.update(),rt=null):rt={fromPos:o.position.clone(),toPos:G.pos.clone(),fromTarget:r.target.clone(),toTarget:G.target.clone(),t:0}))}r.addEventListener("start",()=>{rt=null,dt&&(dt=null)});const gt=new mg,vt=document.getElementById("btn-audio"),wt=document.getElementById("btn-audio-label");vt.addEventListener("click",()=>{const N=gt.toggle();gt.setRainLevel(ot.rainFactor),vt.classList.toggle("active",N),wt.textContent=N?"Sound On":"Sound Off"});let B=!1;const F=document.getElementById("btn-play"),V=document.getElementById("btn-play-label");function b(){B=!B,F.classList.toggle("active",B),V.textContent=B?"Resume":"Pause"}F.addEventListener("click",b),document.getElementById("btn-reset").addEventListener("click",()=>q("hero"));const mt=document.getElementById("hud-toggle"),C=document.getElementById("hud-toggle-label"),lt=document.getElementById("hud-dock");mt.addEventListener("click",()=>{const N=lt.classList.toggle("collapsed");mt.setAttribute("aria-expanded",String(!N)),C.textContent=N?"Controls":"Hide"}),J.forEach(N=>N.addEventListener("click",()=>H(N.dataset.mood))),tt.forEach(N=>N.addEventListener("click",()=>q(N.dataset.view))),window.addEventListener("keydown",N=>{N.key>="1"&&N.key<="4"?H(pg[parseInt(N.key,10)-1]):N.key==="r"||N.key==="R"?q("hero"):N.key===" "&&(N.preventDefault(),b())}),window.addEventListener("resize",()=>{o.aspect=window.innerWidth/window.innerHeight,o.updateProjectionMatrix(),e.setSize(window.innerWidth,window.innerHeight)}),H("golden",!0),q("hero",!0),window.__CHONGQING__={setMood:N=>H(N,!0),setView:N=>q(N,!0),setCamera:(N,k)=>{dt=null,rt=null,o.position.set(N[0],N[1],N[2]),r.target.set(k[0],k[1],k[2]),r.update()},renderOnce:()=>{e.render(n,o)},getState:()=>({mood:Q,view:it,paused:B})};const st=new ld;let nt=0;const ft=new U,A=new U;function x(){requestAnimationFrame(x);const N=Math.min(st.getDelta(),.05),k=B?0:N;nt+=k,yt(Math.min(1,N*2.8));for(const K of D.lanterns)K.pivot.rotation.z=Math.sin(nt*1.45+K.phase)*K.amp,K.pivot.rotation.x=Math.cos(nt*1.1+K.phase)*K.amp*.55;const G=Math.min(1.3,.2+O.emissiveBoost*.72);for(const K of j){const St=K.phase!==void 0?.88+.12*Math.sin(nt*2.6+K.phase):1;K.mat.opacity=K.base*G*St}if(E.update(k,nt),T.update(k),P.update(k,nt),S.update(k,nt,O),L.update(nt),W.update(k,nt,O),rt){rt.t=Math.min(1,rt.t+N*1.35);const K=1-Math.pow(1-rt.t,3);o.position.lerpVectors(rt.fromPos,rt.toPos,K),r.target.lerpVectors(rt.fromTarget,rt.toTarget,K),rt.t>=1&&(rt=null)}else if(dt==="ropeway"){const K=P.getCabinPose();ft.set(K.pos.x+8.5,K.pos.y+3.6,K.pos.z+9.2),A.set(K.pos.x-16,K.pos.y-2.5,K.pos.z-12),o.position.lerp(ft,Math.min(1,N*3)),r.target.lerp(A,Math.min(1,N*3.5))}r.update(),e.render(n,o)}x()}Ig();
