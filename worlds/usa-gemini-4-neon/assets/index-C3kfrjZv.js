(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ra="174",Oi={ROTATE:0,DOLLY:1,PAN:2},Ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kc=0,Na=1,Qc=2,Kl=1,Ql=2,Pn=3,Xn=0,We=1,_e=2,Dn=0,Bi=1,oi=2,Fa=3,Oa=4,th=5,ii=100,eh=101,nh=102,ih=103,sh=104,rh=200,oh=201,ah=202,lh=203,ho=204,uo=205,ch=206,hh=207,uh=208,dh=209,fh=210,ph=211,mh=212,gh=213,_h=214,fo=0,po=1,mo=2,Hi=3,go=4,_o=5,vo=6,xo=7,tc=0,vh=1,xh=2,Wn=0,ec=1,nc=2,ic=3,oa=4,sc=5,rc=6,oc=7,ac=300,Vi=301,Wi=302,Mo=303,wo=304,Mr=306,Xi=1e3,de=1001,So=1002,Qe=1003,Mh=1004,Cs=1005,gn=1006,Rr=1007,ri=1008,Un=1009,lc=1010,cc=1011,Ms=1012,aa=1013,ai=1014,_n=1015,xn=1016,la=1017,ca=1018,Yi=1020,hc=35902,uc=1021,dc=1022,fn=1023,fc=1024,pc=1025,zi=1026,qi=1027,ha=1028,ua=1029,mc=1030,da=1031,fa=1033,or=33776,ar=33777,lr=33778,cr=33779,yo=35840,bo=35841,Eo=35842,To=35843,Ao=36196,Ro=37492,Co=37496,Po=37808,Lo=37809,Do=37810,Io=37811,Uo=37812,No=37813,Fo=37814,Oo=37815,Bo=37816,zo=37817,ko=37818,Go=37819,Ho=37820,Vo=37821,hr=36492,Wo=36494,Xo=36495,gc=36283,Yo=36284,qo=36285,Zo=36286,wh=3200,Sh=3201,_c=0,yh=1,Vn="",qe="srgb",Zi="srgb-linear",dr="linear",le="srgb",pi=7680,Ba=519,bh=512,Eh=513,Th=514,vc=515,Ah=516,Rh=517,Ch=518,Ph=519,jo=35044,za="300 es",Ln=2e3,fr=2001;class hi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ka=1234567;const ps=Math.PI/180,ws=180/Math.PI;function Mn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function qt(s,t,e){return Math.max(t,Math.min(e,s))}function pa(s,t){return(s%t+t)%t}function Lh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Dh(s,t,e){return s!==t?(e-s)/(t-s):0}function ms(s,t,e){return(1-e)*s+e*t}function Ih(s,t,e,n){return ms(s,t,1-Math.exp(-e*n))}function Uh(s,t=1){return t-Math.abs(pa(s,t*2)-t)}function Nh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Fh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Oh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Bh(s,t){return s+Math.random()*(t-s)}function zh(s){return s*(.5-Math.random())}function kh(s){s!==void 0&&(ka=s);let t=ka+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gh(s){return s*ps}function Hh(s){return s*ws}function Vh(s){return(s&s-1)===0&&s!==0}function Wh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Xh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Yh(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function dn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const pe={DEG2RAD:ps,RAD2DEG:ws,generateUUID:Mn,clamp:qt,euclideanModulo:pa,mapLinear:Lh,inverseLerp:Dh,lerp:ms,damp:Ih,pingpong:Uh,smoothstep:Nh,smootherstep:Fh,randInt:Oh,randFloat:Bh,randFloatSpread:zh,seededRandom:kh,degToRad:Gh,radToDeg:Hh,isPowerOfTwo:Vh,ceilPowerOfTwo:Wh,floorPowerOfTwo:Xh,setQuaternionFromProperEuler:Yh,normalize:ce,denormalize:dn};class tt{constructor(t=0,e=0){tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,n,i,r,o,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=i[0],m=i[3],p=i[6],w=i[1],x=i[4],v=i[7],C=i[2],y=i[5],A=i[8];return r[0]=o*_+a*w+l*C,r[3]=o*m+a*x+l*y,r[6]=o*p+a*v+l*A,r[1]=c*_+h*w+u*C,r[4]=c*m+h*x+u*y,r[7]=c*p+h*v+u*A,r[2]=f*_+d*w+g*C,r[5]=f*m+d*x+g*y,r[8]=f*p+d*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cr.makeScale(t,e)),this}rotate(t){return this.premultiply(Cr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Cr=new Yt;function xc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function pr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qh(){const s=pr("canvas");return s.style.display="block",s}const Ga={};function ei(s){s in Ga||(Ga[s]=!0,console.warn(s))}function Zh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function jh(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $h(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ha=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Va=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jh(){const s={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vn?dr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Zi]:{primaries:t,whitePoint:n,transfer:dr,toXYZ:Ha,fromXYZ:Va,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Ha,fromXYZ:Va,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),s}const ee=Jh();function In(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ki(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let mi;class Kh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{mi===void 0&&(mi=pr("canvas")),mi.width=t.width,mi.height=t.height;const n=mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=mi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=pr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=In(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Qh=0;class ma{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Pr(i[o].image)):r.push(Pr(i[o]))}else r=Pr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Pr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Kh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tu=0;class ke extends hi{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=de,i=de,r=gn,o=ri,a=fn,l=Un,c=ke.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Mn(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case de:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case de:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=ac;ke.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,i=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(d+1)/2,C=(p+1)/2,y=(h+f)/4,A=(u+_)/4,D=(g+m)/4;return x>v&&x>C?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=y/n,r=A/n):v>C?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=y/i,r=D/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=A/r,i=D/r),this.set(n,i,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class eu extends hi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ke(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new ma(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends eu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Mc extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=de,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nu extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=de,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*_,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const C=Math.sqrt(x),y=Math.atan2(C,p*w);m=Math.sin(m*y)/C,a=Math.sin(a*y)/C}const v=a*w;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lr.copy(this).projectOnVector(t),this.sub(Lr)}reflect(t){return this.sub(Lr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lr=new P,Wa=new li;class ui{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ps.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ps.copy(n.boundingBox)),Ps.applyMatrix4(t.matrixWorld),this.union(Ps)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ns),Ls.subVectors(this.max,ns),gi.subVectors(t.a,ns),_i.subVectors(t.b,ns),vi.subVectors(t.c,ns),Nn.subVectors(_i,gi),Fn.subVectors(vi,_i),jn.subVectors(gi,vi);let e=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-jn.z,jn.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,jn.z,0,-jn.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-jn.y,jn.x,0];return!Dr(e,gi,_i,vi,Ls)||(e=[1,0,0,0,1,0,0,0,1],!Dr(e,gi,_i,vi,Ls))?!1:(Ds.crossVectors(Nn,Fn),e=[Ds.x,Ds.y,Ds.z],Dr(e,gi,_i,vi,Ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const En=[new P,new P,new P,new P,new P,new P,new P,new P],cn=new P,Ps=new ui,gi=new P,_i=new P,vi=new P,Nn=new P,Fn=new P,jn=new P,ns=new P,Ls=new P,Ds=new P,$n=new P;function Dr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){$n.fromArray(s,r);const a=i.x*Math.abs($n.x)+i.y*Math.abs($n.y)+i.z*Math.abs($n.z),l=t.dot($n),c=e.dot($n),h=n.dot($n);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const iu=new ui,is=new P,Ir=new P;class Ki{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):iu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);const e=is.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(is,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ir.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(Ir)),this.expandByPoint(is.copy(t.center).sub(Ir))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new P,Ur=new P,Is=new P,On=new P,Nr=new P,Us=new P,Fr=new P;class wr{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ur.copy(t).add(e).multiplyScalar(.5),Is.copy(e).sub(t).normalize(),On.copy(this.origin).sub(Ur);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Is),a=On.dot(this.direction),l=-On.dot(Is),c=On.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ur).addScaledVector(Is,f),d}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,i,r){Nr.subVectors(e,t),Us.subVectors(n,t),Fr.crossVectors(Nr,Us);let o=this.direction.dot(Fr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,t);const l=a*this.direction.dot(Us.crossVectors(On,Us));if(l<0)return null;const c=a*this.direction.dot(Nr.cross(On));if(c<0||l+c>o)return null;const h=-a*On.dot(Fr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,g,_,m){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/xi.setFromMatrixColumn(t,0).length(),r=1/xi.setFromMatrixColumn(t,1).length(),o=1/xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(su,t,ru)}lookAt(t,e,n){const i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Bn.crossVectors(n,je),Bn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Bn.crossVectors(n,je)),Bn.normalize(),Ns.crossVectors(je,Bn),i[0]=Bn.x,i[4]=Ns.x,i[8]=je.x,i[1]=Bn.y,i[5]=Ns.y,i[9]=je.y,i[2]=Bn.z,i[6]=Ns.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],w=n[3],x=n[7],v=n[11],C=n[15],y=i[0],A=i[4],D=i[8],S=i[12],M=i[1],R=i[5],F=i[9],U=i[13],B=i[2],q=i[6],Y=i[10],j=i[14],W=i[3],lt=i[7],ft=i[11],Tt=i[15];return r[0]=o*y+a*M+l*B+c*W,r[4]=o*A+a*R+l*q+c*lt,r[8]=o*D+a*F+l*Y+c*ft,r[12]=o*S+a*U+l*j+c*Tt,r[1]=h*y+u*M+f*B+d*W,r[5]=h*A+u*R+f*q+d*lt,r[9]=h*D+u*F+f*Y+d*ft,r[13]=h*S+u*U+f*j+d*Tt,r[2]=g*y+_*M+m*B+p*W,r[6]=g*A+_*R+m*q+p*lt,r[10]=g*D+_*F+m*Y+p*ft,r[14]=g*S+_*U+m*j+p*Tt,r[3]=w*y+x*M+v*B+C*W,r[7]=w*A+x*R+v*q+C*lt,r[11]=w*D+x*F+v*Y+C*ft,r[15]=w*S+x*U+v*j+C*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+_*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,x=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,C=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,y=e*w+n*x+i*v+r*C;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/y;return t[0]=w*A,t[1]=(_*f*r-u*m*r-_*i*d+n*m*d+u*i*p-n*f*p)*A,t[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*p+n*l*p)*A,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*A,t[4]=x*A,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*A,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*p-e*l*p)*A,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*A,t[8]=v*A,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*p-e*u*p)*A,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*A,t[12]=C*A,t[13]=(h*_*i-g*u*i+g*n*f-e*_*f-h*n*m+e*u*m)*A,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*A,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,w=l*c,x=l*h,v=l*u,C=n.x,y=n.y,A=n.z;return i[0]=(1-(_+p))*C,i[1]=(d+v)*C,i[2]=(g-x)*C,i[3]=0,i[4]=(d-v)*y,i[5]=(1-(f+p))*y,i[6]=(m+w)*y,i[7]=0,i[8]=(g+x)*A,i[9]=(m-w)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=xi.set(i[0],i[1],i[2]).length();const o=xi.set(i[4],i[5],i[6]).length(),a=xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],hn.copy(this);const c=1/r,h=1/o,u=1/a;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Ln){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,g;if(a===Ln)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===fr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Ln){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*c,d=(n+i)*h;let g,_;if(a===Ln)g=(o+r)*u,_=-2*u;else if(a===fr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const xi=new P,hn=new oe,su=new P(0,0,0),ru=new P(1,1,1),Bn=new P,Ns=new P,je=new P,Xa=new oe,Ya=new li;class Sn{constructor(t=0,e=0,n=0,i=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ya.setFromEuler(this),this.setFromQuaternion(Ya,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class ga{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ou=0;const qa=new P,Mi=new li,An=new oe,Fs=new P,ss=new P,au=new P,lu=new li,Za=new P(1,0,0),ja=new P(0,1,0),$a=new P(0,0,1),Ja={type:"added"},cu={type:"removed"},wi={type:"childadded",child:null},Or={type:"childremoved",child:null};class Ee extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new P,e=new Sn,n=new li,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new Yt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mi.setFromAxisAngle(t,e),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(t,e){return Mi.setFromAxisAngle(t,e),this.quaternion.premultiply(Mi),this}rotateX(t){return this.rotateOnAxis(Za,t)}rotateY(t){return this.rotateOnAxis(ja,t)}rotateZ(t){return this.rotateOnAxis($a,t)}translateOnAxis(t,e){return qa.copy(t).applyQuaternion(this.quaternion),this.position.add(qa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Za,t)}translateY(t){return this.translateOnAxis(ja,t)}translateZ(t){return this.translateOnAxis($a,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fs.copy(t):Fs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(ss,Fs,this.up):An.lookAt(Fs,ss,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),Mi.setFromRotationMatrix(An),this.quaternion.premultiply(Mi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ja),wi.child=t,this.dispatchEvent(wi),wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cu),Or.child=t,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ja),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,t,au),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,lu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ee.DEFAULT_UP=new P(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new P,Rn=new P,Br=new P,Cn=new P,Si=new P,yi=new P,Ka=new P,zr=new P,kr=new P,Gr=new P,Hr=new ue,Vr=new ue,Wr=new ue;class rn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),un.subVectors(t,e),i.cross(un);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){un.subVectors(i,e),Rn.subVectors(n,e),Br.subVectors(t,e);const o=un.dot(un),a=un.dot(Rn),l=un.dot(Br),c=Rn.dot(Rn),h=Rn.dot(Br),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(o,Cn.y),l.addScaledVector(a,Cn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Hr.setScalar(0),Vr.setScalar(0),Wr.setScalar(0),Hr.fromBufferAttribute(t,e),Vr.fromBufferAttribute(t,n),Wr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Hr,r.x),o.addScaledVector(Vr,r.y),o.addScaledVector(Wr,r.z),o}static isFrontFacing(t,e,n,i){return un.subVectors(n,e),Rn.subVectors(t,e),un.cross(Rn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),un.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Si.subVectors(i,n),yi.subVectors(r,n),zr.subVectors(t,n);const l=Si.dot(zr),c=yi.dot(zr);if(l<=0&&c<=0)return e.copy(n);kr.subVectors(t,i);const h=Si.dot(kr),u=yi.dot(kr);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Si,o);Gr.subVectors(t,r);const d=Si.dot(Gr),g=yi.dot(Gr);if(g>=0&&d<=g)return e.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(yi,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ka.subVectors(r,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Ka,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Si,o).addScaledVector(yi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Os={h:0,s:0,l:0};function Xr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class rt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=pa(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xr(o,r,t+1/3),this.g=Xr(o,r,t),this.b=Xr(o,r,t-1/3)}return ee.toWorkingColorSpace(this,i),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const n=wc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ee.fromWorkingColorSpace(Be.copy(this),t),Math.round(qt(Be.r*255,0,255))*65536+Math.round(qt(Be.g*255,0,255))*256+Math.round(qt(Be.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,i=Be.g,r=Be.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=qe){ee.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,i=Be.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(Os);const n=ms(zn.h,Os.h,e),i=ms(zn.s,Os.s,e),r=ms(zn.l,Os.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new rt;rt.NAMES=wc;let hu=0;class di extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=Bi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=uo,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ba,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ho&&(n.blendSrc=this.blendSrc),this.blendDst!==uo&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ba&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ae extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new P,Bs=new tt;let uu=0;class tn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jo,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jo&&(t.usage=this.usage),t}}class Sc extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yc extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let du=0;const sn=new oe,Yr=new Ee,bi=new P,$e=new ui,rs=new ui,De=new P;class Le extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xc(t)?yc:Sc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Yr.lookAt(t),Yr.updateMatrix(),this.applyMatrix4(Yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];rs.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors($e.min,rs.min),$e.expandByPoint(De),De.addVectors($e.max,rs.max),$e.expandByPoint(De)):($e.expandByPoint(rs.min),$e.expandByPoint(rs.max))}$e.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(bi.fromBufferAttribute(t,c),De.add(bi)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new P,l[D]=new P;const c=new P,h=new P,u=new P,f=new tt,d=new tt,g=new tt,_=new P,m=new P;function p(D,S,M){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[D].add(_),a[S].add(_),a[M].add(_),l[D].add(m),l[S].add(m),l[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,S=w.length;D<S;++D){const M=w[D],R=M.start,F=M.count;for(let U=R,B=R+F;U<B;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const x=new P,v=new P,C=new P,y=new P;function A(D){C.fromBufferAttribute(i,D),y.copy(C);const S=a[D];x.copy(S),x.sub(C.multiplyScalar(C.dot(S))).normalize(),v.crossVectors(y,S);const R=v.dot(l[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,R)}for(let D=0,S=w.length;D<S;++D){const M=w[D],R=M.start,F=M.count;for(let U=R,B=R+F;U<B;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new tn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qa=new oe,Jn=new wr,zs=new Ki,tl=new P,ks=new P,Gs=new P,Hs=new P,qr=new P,Vs=new P,el=new P,Ws=new P;class E extends Ee{constructor(t=new Le,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Vs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(qr.fromBufferAttribute(u,t),o?Vs.addScaledVector(qr,h):Vs.addScaledVector(qr.sub(e),h))}e.add(Vs)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(r),Jn.copy(t.ray).recast(t.near),!(zs.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(zs,tl)===null||Jn.origin.distanceToSquared(tl)>(t.far-t.near)**2))&&(Qa.copy(r).invert(),Jn.copy(t.ray).applyMatrix4(Qa),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,C=x;v<C;v+=3){const y=a.getX(v),A=a.getX(v+1),D=a.getX(v+2);i=Xs(this,p,t,n,c,h,u,y,A,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const w=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);i=Xs(this,o,t,n,c,h,u,w,x,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,C=x;v<C;v+=3){const y=v,A=v+1,D=v+2;i=Xs(this,p,t,n,c,h,u,y,A,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const w=m,x=m+1,v=m+2;i=Xs(this,o,t,n,c,h,u,w,x,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function fu(s,t,e,n,i,r,o,a){let l;if(t.side===We?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Xn,a),l===null)return null;Ws.copy(a),Ws.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ws);return c<e.near||c>e.far?null:{distance:c,point:Ws.clone(),object:s}}function Xs(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,ks),s.getVertexPosition(l,Gs),s.getVertexPosition(c,Hs);const h=fu(s,t,e,n,ks,Gs,Hs,el);if(h){const u=new P;rn.getBarycoord(el,ks,Gs,Hs,u),i&&(h.uv=rn.getInterpolatedAttribute(i,a,l,c,u,new tt)),r&&(h.uv1=rn.getInterpolatedAttribute(r,a,l,c,u,new tt)),o&&(h.normal=rn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new P,materialIndex:0};rn.getNormal(ks,Gs,Hs,f.normal),h.face=f,h.barycoord=u}return h}class H extends Le{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function g(_,m,p,w,x,v,C,y,A,D,S){const M=v/A,R=C/D,F=v/2,U=C/2,B=y/2,q=A+1,Y=D+1;let j=0,W=0;const lt=new P;for(let ft=0;ft<Y;ft++){const Tt=ft*R-U;for(let Vt=0;Vt<q;Vt++){const Kt=Vt*M-F;lt[_]=Kt*w,lt[m]=Tt*x,lt[p]=B,c.push(lt.x,lt.y,lt.z),lt[_]=0,lt[m]=0,lt[p]=y>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Vt/A),u.push(1-ft/D),j+=1}}for(let ft=0;ft<D;ft++)for(let Tt=0;Tt<A;Tt++){const Vt=f+Tt+q*ft,Kt=f+Tt+q*(ft+1),Q=f+(Tt+1)+q*(ft+1),dt=f+(Tt+1)+q*ft;l.push(Vt,Kt,dt),l.push(Kt,Q,dt),W+=6}a.addGroup(d,W,S),d+=W,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new H(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ji(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ve(s){const t={};for(let e=0;e<s.length;e++){const n=ji(s[e]);for(const i in n)t[i]=n[i]}return t}function pu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function bc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Ss={clone:ji,merge:Ve};var mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Re extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mu,this.fragmentShader=gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=pu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ec extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kn=new P,nl=new tt,il=new tt;class Ke extends Ec{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(kn.x,kn.y).multiplyScalar(-t/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kn.x,kn.y).multiplyScalar(-t/kn.z)}getViewSize(t,e){return this.getViewBounds(t,nl,il),e.subVectors(il,nl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ps*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ei=-90,Ti=1;class _u extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ke(Ei,Ti,t,e);i.layers=this.layers,this.add(i);const r=new Ke(Ei,Ti,t,e);r.layers=this.layers,this.add(r);const o=new Ke(Ei,Ti,t,e);o.layers=this.layers,this.add(o);const a=new Ke(Ei,Ti,t,e);a.layers=this.layers,this.add(a);const l=new Ke(Ei,Ti,t,e);l.layers=this.layers,this.add(l);const c=new Ke(Ei,Ti,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Tc extends ke{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Vi,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vu extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Tc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new H(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Dn});r.uniforms.tEquirect.value=e;const o=new E(i,r),a=e.minFilter;return e.minFilter===ri&&(e.minFilter=gn),new _u(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class It extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xu={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xu)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class _a{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new rt(t),this.density=e}clone(){return new _a(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ac extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Mu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jo,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new P;class mr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new mr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Gi extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ai;const os=new P,Ri=new P,Ci=new P,Pi=new tt,as=new tt,Rc=new oe,Ys=new P,ls=new P,qs=new P,sl=new tt,jr=new tt,rl=new tt;class gs extends Ee{constructor(t=new Gi){if(super(),this.isSprite=!0,this.type="Sprite",Ai===void 0){Ai=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mu(e,5);Ai.setIndex([0,1,2,0,2,3]),Ai.setAttribute("position",new mr(n,3,0,!1)),Ai.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=Ai,this.material=t,this.center=new tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ri.setFromMatrixScale(this.matrixWorld),Rc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ci.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ri.multiplyScalar(-Ci.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Zs(Ys.set(-.5,-.5,0),Ci,o,Ri,i,r),Zs(ls.set(.5,-.5,0),Ci,o,Ri,i,r),Zs(qs.set(.5,.5,0),Ci,o,Ri,i,r),sl.set(0,0),jr.set(1,0),rl.set(1,1);let a=t.ray.intersectTriangle(Ys,ls,qs,!1,os);if(a===null&&(Zs(ls.set(-.5,.5,0),Ci,o,Ri,i,r),jr.set(0,1),a=t.ray.intersectTriangle(Ys,qs,ls,!1,os),a===null))return;const l=t.ray.origin.distanceTo(os);l<t.near||l>t.far||e.push({distance:l,point:os.clone(),uv:rn.getInterpolation(os,Ys,ls,qs,sl,jr,rl,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Zs(s,t,e,n,i,r){Pi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(as.x=r*Pi.x-i*Pi.y,as.y=i*Pi.x+r*Pi.y):as.copy(Pi),s.copy(t),s.x+=as.x,s.y+=as.y,s.applyMatrix4(Rc)}class wu extends ke{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Qe,h=Qe,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ol extends tn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Li=new oe,al=new oe,js=[],ll=new ui,Su=new oe,cs=new E,hs=new Ki;class yu extends E{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Su)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),ll.copy(t.boundingBox).applyMatrix4(Li),this.boundingBox.union(ll)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),hs.copy(t.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),t.ray.intersectsSphere(hs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Li),al.multiplyMatrices(n,Li),cs.matrixWorld=al,cs.raycast(t,js);for(let o=0,a=js.length;o<a;o++){const l=js[o];l.instanceId=r,l.object=this,e.push(l)}js.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new wu(new Float32Array(i*this.count),i,this.count,ha,_n));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $r=new P,bu=new P,Eu=new Yt;class Hn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=$r.subVectors(n,e).cross(bu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($r),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Eu.getNormalMatrix(t),i=this.coplanarPoint($r).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kn=new Ki,$s=new P;class va{constructor(t=new Hn,e=new Hn,n=new Hn,i=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],_=i[10],m=i[11],p=i[12],w=i[13],x=i[14],v=i[15];if(n[0].setComponents(l-r,f-c,m-d,v-p).normalize(),n[1].setComponents(l+r,f+c,m+d,v+p).normalize(),n[2].setComponents(l+o,f+h,m+g,v+w).normalize(),n[3].setComponents(l-o,f-h,m-g,v-w).normalize(),n[4].setComponents(l-a,f-u,m-_,v-x).normalize(),e===Ln)n[5].setComponents(l+a,f+u,m+_,v+x).normalize();else if(e===fr)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(t){return Kn.center.set(0,0,0),Kn.radius=.7071067811865476,Kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if($s.x=i.normal.x>0?t.max.x:t.min.x,$s.y=i.normal.y>0?t.max.y:t.min.y,$s.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint($s)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xa extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gr=new P,_r=new P,cl=new oe,us=new wr,Js=new Ki,Jr=new P,hl=new P;class Cc extends Ee{constructor(t=new Le,e=new xa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)gr.fromBufferAttribute(e,i-1),_r.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=gr.distanceTo(_r);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(i),Js.radius+=r,t.ray.intersectsSphere(Js)===!1)return;cl.copy(i).invert(),us.copy(t.ray).applyMatrix4(cl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){const p=h.getX(_),w=h.getX(_+1),x=Ks(this,t,us,l,p,w,_);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(d),p=Ks(this,t,us,l,_,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){const p=Ks(this,t,us,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Ks(this,t,us,l,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ks(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(gr.fromBufferAttribute(a,i),_r.fromBufferAttribute(a,r),e.distanceSqToSegment(gr,_r,Jr,hl)>n)return;Jr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Jr);if(!(c<t.near||c>t.far))return{distance:c,point:hl.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const ul=new P,dl=new P;class Tu extends Cc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ul.fromBufferAttribute(e,i),dl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ul.distanceTo(dl);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Au extends ke{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pc extends ke{constructor(t,e,n,i,r,o,a,l,c,h=zi){if(h!==zi&&h!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zi&&(n=ai),n===void 0&&h===qi&&(n=Yi),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qe,this.minFilter=l!==void 0?l:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ma(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class yn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new tt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,i=[],r=[],o=[],a=new P,l=new oe;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(qt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(qt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ma extends yn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new tt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ru extends Ma{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function wa(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Qs=new P,Kr=new wa,Qr=new wa,to=new wa;class vr extends yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Qs.subVectors(i[0],i[1]).add(i[0]),c=Qs);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Qs.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Qs),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Kr.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),Qr.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),to.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Kr.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Qr.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),to.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Kr.calc(l),Qr.calc(l),to.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function fl(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Cu(s,t){const e=1-s;return e*e*t}function Pu(s,t){return 2*(1-s)*s*t}function Lu(s,t){return s*s*t}function _s(s,t,e,n){return Cu(s,t)+Pu(s,e)+Lu(s,n)}function Du(s,t){const e=1-s;return e*e*e*t}function Iu(s,t){const e=1-s;return 3*e*e*s*t}function Uu(s,t){return 3*(1-s)*s*s*t}function Nu(s,t){return s*s*s*t}function vs(s,t,e,n,i){return Du(s,t)+Iu(s,e)+Uu(s,n)+Nu(s,i)}class Lc extends yn{constructor(t=new tt,e=new tt,n=new tt,i=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vs(t,i.x,r.x,o.x,a.x),vs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fu extends yn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vs(t,i.x,r.x,o.x,a.x),vs(t,i.y,r.y,o.y,a.y),vs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dc extends yn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ou extends yn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ic extends yn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(_s(t,i.x,r.x,o.x),_s(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bu extends yn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(_s(t,i.x,r.x,o.x),_s(t,i.y,r.y,o.y),_s(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uc extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(fl(a,l.x,c.x,h.x,u.x),fl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new tt().fromArray(i))}return this}}var $o=Object.freeze({__proto__:null,ArcCurve:Ru,CatmullRomCurve3:vr,CubicBezierCurve:Lc,CubicBezierCurve3:Fu,EllipseCurve:Ma,LineCurve:Dc,LineCurve3:Ou,QuadraticBezierCurve:Ic,QuadraticBezierCurve3:Bu,SplineCurve:Uc});class zu extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $o[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new $o[i.type]().fromJSON(i))}return this}}class Jo extends zu{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Dc(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Ic(this.currentPoint.clone(),new tt(t,e),new tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Lc(this.currentPoint.clone(),new tt(t,e),new tt(n,i),new tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Uc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Ma(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Sa extends Le{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=qt(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new P,f=new tt,d=new P,g=new P,_=new P;let m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let w=0;w<=e;w++){const x=n+w*h*i,v=Math.sin(x),C=Math.cos(x);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*v,u.y=t[y].y,u.z=t[y].x*C,o.push(u.x,u.y,u.z),f.x=w/e,f.y=y/(t.length-1),a.push(f.x,f.y);const A=l[3*y+0]*v,D=l[3*y+1],S=l[3*y+0]*C;c.push(A,D,S)}}for(let w=0;w<e;w++)for(let x=0;x<t.length-1;x++){const v=x+w*t.length,C=v,y=v+t.length,A=v+t.length+1,D=v+1;r.push(C,y,D),r.push(A,D,y)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sa(t.points,t.segments,t.phiStart,t.phiLength)}}class Ts extends Sa{constructor(t=1,e=1,n=4,i=8){const r=new Jo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Ts(t.radius,t.length,t.capSegments,t.radialSegments)}}class xr extends Le{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new P,h=new tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class gt extends Le{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;w(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function w(){const v=new P,C=new P;let y=0;const A=(e-t)/n;for(let D=0;D<=r;D++){const S=[],M=D/r,R=M*(e-t)+t;for(let F=0;F<=i;F++){const U=F/i,B=U*l+a,q=Math.sin(B),Y=Math.cos(B);C.x=R*q,C.y=-M*n+m,C.z=R*Y,u.push(C.x,C.y,C.z),v.set(q,A,Y).normalize(),f.push(v.x,v.y,v.z),d.push(U,1-M),S.push(g++)}_.push(S)}for(let D=0;D<i;D++)for(let S=0;S<r;S++){const M=_[S][D],R=_[S+1][D],F=_[S+1][D+1],U=_[S][D+1];(t>0||S!==0)&&(h.push(M,R,U),y+=3),(e>0||S!==r-1)&&(h.push(R,F,U),y+=3)}c.addGroup(p,y,0),p+=y}function x(v){const C=g,y=new tt,A=new P;let D=0;const S=v===!0?t:e,M=v===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const R=g;for(let F=0;F<=i;F++){const B=F/i*l+a,q=Math.cos(B),Y=Math.sin(B);A.x=S*Y,A.y=m*M,A.z=S*q,u.push(A.x,A.y,A.z),f.push(0,M,0),y.x=q*.5+.5,y.y=Y*.5*M+.5,d.push(y.x,y.y),g++}for(let F=0;F<i;F++){const U=C+F,B=R+F;v===!0?h.push(B,B+1,U):h.push(B+1,B,U),D+=3}c.addGroup(p,D,v===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ge extends gt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ge(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sr extends Le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const x=new P,v=new P,C=new P;for(let y=0;y<e.length;y+=3)d(e[y+0],x),d(e[y+1],v),d(e[y+2],C),l(x,v,C,w)}function l(w,x,v,C){const y=C+1,A=[];for(let D=0;D<=y;D++){A[D]=[];const S=w.clone().lerp(v,D/y),M=x.clone().lerp(v,D/y),R=y-D;for(let F=0;F<=R;F++)F===0&&D===y?A[D][F]=S:A[D][F]=S.clone().lerp(M,F/R)}for(let D=0;D<y;D++)for(let S=0;S<2*(y-D)-1;S++){const M=Math.floor(S/2);S%2===0?(f(A[D][M+1]),f(A[D+1][M]),f(A[D][M])):(f(A[D][M+1]),f(A[D+1][M+1]),f(A[D+1][M]))}}function c(w){const x=new P;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(w),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const w=new P;for(let x=0;x<r.length;x+=3){w.x=r[x+0],w.y=r[x+1],w.z=r[x+2];const v=m(w)/2/Math.PI+.5,C=p(w)/Math.PI+.5;o.push(v,1-C)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){const x=o[w+0],v=o[w+2],C=o[w+4],y=Math.max(x,v,C),A=Math.min(x,v,C);y>.9&&A<.1&&(x<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),C<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,x){const v=w*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const w=new P,x=new P,v=new P,C=new P,y=new tt,A=new tt,D=new tt;for(let S=0,M=0;S<r.length;S+=9,M+=6){w.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),y.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),D.set(o[M+4],o[M+5]),C.copy(w).add(x).add(v).divideScalar(3);const R=m(C);_(y,M+0,w,R),_(A,M+2,x,R),_(D,M+4,v,R)}}function _(w,x,v,C){C<0&&w.x===1&&(o[x]=w.x-1),v.x===0&&v.z===0&&(o[x]=C/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.vertices,t.indices,t.radius,t.details)}}class vn extends Sr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new vn(t.radius,t.detail)}}class $i extends Jo{constructor(t){super(t),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Jo().fromJSON(i))}return this}}class ku{static triangulate(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let o=Nc(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,h,u,f,d,g;if(i&&(o=Xu(t,e,o,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let _=n;_<r;_+=n)f=t[_],d=t[_+1],f<l&&(l=f),d<c&&(c=d),f>h&&(h=f),d>u&&(u=d);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return ys(o,a,n,l,c,g,0),a}}function Nc(s,t,e,n,i){let r,o;if(i===nd(s,t,e,n)>0)for(r=t;r<e;r+=n)o=pl(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=pl(r,s[r],s[r+1],o);return o&&yr(o,o.next)&&(Es(o),o=o.next),o}function ci(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(yr(e,e.next)||ve(e.prev,e,e.next)===0)){if(Es(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ys(s,t,e,n,i,r,o){if(!s)return;!o&&r&&$u(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Hu(s,n,i,r):Gu(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Es(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Vu(ci(s),t,e),ys(s,t,e,n,i,r,2)):o===2&&Wu(s,t,e,n,i,r):ys(ci(s),t,e,n,i,r,1);break}}}function Gu(s){const t=s.prev,e=s,n=s.next;if(ve(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ni(i,a,r,l,o,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hu(s,t,e,n){const i=s.prev,r=s,o=s.next;if(ve(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=Ko(d,g,t,e,n),w=Ko(_,m,t,e,n);let x=s.prevZ,v=s.nextZ;for(;x&&x.z>=p&&v&&v.z<=w;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Ni(a,h,l,u,c,f,x.x,x.y)&&ve(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Ni(a,h,l,u,c,f,v.x,v.y)&&ve(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Ni(a,h,l,u,c,f,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=w;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Ni(a,h,l,u,c,f,v.x,v.y)&&ve(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Vu(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!yr(i,r)&&Fc(i,n,n.next,r)&&bs(i,r)&&bs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Es(n),Es(n.next),n=s=r),n=n.next}while(n!==s);return ci(n)}function Wu(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qu(o,a)){let l=Oc(o,a);o=ci(o,o.next),l=ci(l,l.next),ys(o,t,e,n,i,r,0),ys(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Xu(s,t,e,n){const i=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Nc(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Ku(c));for(i.sort(Yu),r=0;r<i.length;r++)e=qu(i[r],e);return e}function Yu(s,t){return s.x-t.x}function qu(s,t){const e=Zu(s,t);if(!e)return t;const n=Oc(e,s);return ci(n,n.next),ci(e,e.next)}function Zu(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Ni(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),bs(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&ju(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function ju(s,t){return ve(s.prev,s,t.prev)<0&&ve(t.next,s,s.next)<0}function $u(s,t,e,n){let i=s;do i.z===0&&(i.z=Ko(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ju(i)}function Ju(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Ko(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Ku(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ni(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Qu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!td(s,t)&&(bs(s,t)&&bs(t,s)&&ed(s,t)&&(ve(s.prev,s,t.prev)||ve(s,t.prev,t))||yr(s,t)&&ve(s.prev,s,s.next)>0&&ve(t.prev,t,t.next)>0)}function ve(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function yr(s,t){return s.x===t.x&&s.y===t.y}function Fc(s,t,e,n){const i=er(ve(s,t,e)),r=er(ve(s,t,n)),o=er(ve(e,n,s)),a=er(ve(e,n,t));return!!(i!==r&&o!==a||i===0&&tr(s,e,t)||r===0&&tr(s,n,t)||o===0&&tr(e,s,n)||a===0&&tr(e,t,n))}function tr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function er(s){return s>0?1:s<0?-1:0}function td(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Fc(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function bs(s,t){return ve(s.prev,s,s.next)<0?ve(s,t,s.next)>=0&&ve(s,s.prev,t)>=0:ve(s,t,s.prev)<0||ve(s,s.next,t)<0}function ed(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Oc(s,t){const e=new Qo(s.i,s.x,s.y),n=new Qo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pl(s,t,e,n){const i=new Qo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Es(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Qo(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function nd(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class xs{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return xs.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];ml(t),gl(n,t);let o=t.length;e.forEach(ml);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,gl(n,e[l]);const a=ku.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function ml(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function gl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Yn extends Le{constructor(t=new $i([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ie(i,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:id;let x,v=!1,C,y,A,D;p&&(x=p.getSpacedPoints(h),v=!0,f=!1,C=p.computeFrenetFrames(h,!1),y=new P,A=new P,D=new P),f||(m=0,d=0,g=0,_=0);const S=a.extractPoints(c);let M=S.shape;const R=S.holes;if(!xs.isClockWise(M)){M=M.reverse();for(let st=0,nt=R.length;st<nt;st++){const I=R[st];xs.isClockWise(I)&&(R[st]=I.reverse())}}const U=xs.triangulateShape(M,R),B=M;for(let st=0,nt=R.length;st<nt;st++){const I=R[st];M=M.concat(I)}function q(st,nt,I){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(nt,I)}const Y=M.length,j=U.length;function W(st,nt,I){let Lt,ot,bt;const ut=st.x-nt.x,Bt=st.y-nt.y,Mt=I.x-st.x,L=I.y-st.y,b=ut*ut+Bt*Bt,G=ut*L-Bt*Mt;if(Math.abs(G)>Number.EPSILON){const J=Math.sqrt(b),it=Math.sqrt(Mt*Mt+L*L),K=nt.x-Bt/J,Dt=nt.y+ut/J,mt=I.x-L/it,yt=I.y+Mt/it,Jt=((mt-K)*L-(yt-Dt)*Mt)/(ut*L-Bt*Mt);Lt=K+ut*Jt-st.x,ot=Dt+Bt*Jt-st.y;const ct=Lt*Lt+ot*ot;if(ct<=2)return new tt(Lt,ot);bt=Math.sqrt(ct/2)}else{let J=!1;ut>Number.EPSILON?Mt>Number.EPSILON&&(J=!0):ut<-Number.EPSILON?Mt<-Number.EPSILON&&(J=!0):Math.sign(Bt)===Math.sign(L)&&(J=!0),J?(Lt=-Bt,ot=ut,bt=Math.sqrt(b)):(Lt=ut,ot=Bt,bt=Math.sqrt(b/2))}return new tt(Lt/bt,ot/bt)}const lt=[];for(let st=0,nt=B.length,I=nt-1,Lt=st+1;st<nt;st++,I++,Lt++)I===nt&&(I=0),Lt===nt&&(Lt=0),lt[st]=W(B[st],B[I],B[Lt]);const ft=[];let Tt,Vt=lt.concat();for(let st=0,nt=R.length;st<nt;st++){const I=R[st];Tt=[];for(let Lt=0,ot=I.length,bt=ot-1,ut=Lt+1;Lt<ot;Lt++,bt++,ut++)bt===ot&&(bt=0),ut===ot&&(ut=0),Tt[Lt]=W(I[Lt],I[bt],I[ut]);ft.push(Tt),Vt=Vt.concat(Tt)}for(let st=0;st<m;st++){const nt=st/m,I=d*Math.cos(nt*Math.PI/2),Lt=g*Math.sin(nt*Math.PI/2)+_;for(let ot=0,bt=B.length;ot<bt;ot++){const ut=q(B[ot],lt[ot],Lt);$(ut.x,ut.y,-I)}for(let ot=0,bt=R.length;ot<bt;ot++){const ut=R[ot];Tt=ft[ot];for(let Bt=0,Mt=ut.length;Bt<Mt;Bt++){const L=q(ut[Bt],Tt[Bt],Lt);$(L.x,L.y,-I)}}}const Kt=g+_;for(let st=0;st<Y;st++){const nt=f?q(M[st],Vt[st],Kt):M[st];v?(A.copy(C.normals[0]).multiplyScalar(nt.x),y.copy(C.binormals[0]).multiplyScalar(nt.y),D.copy(x[0]).add(A).add(y),$(D.x,D.y,D.z)):$(nt.x,nt.y,0)}for(let st=1;st<=h;st++)for(let nt=0;nt<Y;nt++){const I=f?q(M[nt],Vt[nt],Kt):M[nt];v?(A.copy(C.normals[st]).multiplyScalar(I.x),y.copy(C.binormals[st]).multiplyScalar(I.y),D.copy(x[st]).add(A).add(y),$(D.x,D.y,D.z)):$(I.x,I.y,u/h*st)}for(let st=m-1;st>=0;st--){const nt=st/m,I=d*Math.cos(nt*Math.PI/2),Lt=g*Math.sin(nt*Math.PI/2)+_;for(let ot=0,bt=B.length;ot<bt;ot++){const ut=q(B[ot],lt[ot],Lt);$(ut.x,ut.y,u+I)}for(let ot=0,bt=R.length;ot<bt;ot++){const ut=R[ot];Tt=ft[ot];for(let Bt=0,Mt=ut.length;Bt<Mt;Bt++){const L=q(ut[Bt],Tt[Bt],Lt);v?$(L.x,L.y+x[h-1].y,x[h-1].x+I):$(L.x,L.y,u+I)}}}Q(),dt();function Q(){const st=i.length/3;if(f){let nt=0,I=Y*nt;for(let Lt=0;Lt<j;Lt++){const ot=U[Lt];ht(ot[2]+I,ot[1]+I,ot[0]+I)}nt=h+m*2,I=Y*nt;for(let Lt=0;Lt<j;Lt++){const ot=U[Lt];ht(ot[0]+I,ot[1]+I,ot[2]+I)}}else{for(let nt=0;nt<j;nt++){const I=U[nt];ht(I[2],I[1],I[0])}for(let nt=0;nt<j;nt++){const I=U[nt];ht(I[0]+Y*h,I[1]+Y*h,I[2]+Y*h)}}n.addGroup(st,i.length/3-st,0)}function dt(){const st=i.length/3;let nt=0;At(B,nt),nt+=B.length;for(let I=0,Lt=R.length;I<Lt;I++){const ot=R[I];At(ot,nt),nt+=ot.length}n.addGroup(st,i.length/3-st,1)}function At(st,nt){let I=st.length;for(;--I>=0;){const Lt=I;let ot=I-1;ot<0&&(ot=st.length-1);for(let bt=0,ut=h+m*2;bt<ut;bt++){const Bt=Y*bt,Mt=Y*(bt+1),L=nt+Lt+Bt,b=nt+ot+Bt,G=nt+ot+Mt,J=nt+Lt+Mt;Ut(L,b,G,J)}}}function $(st,nt,I){l.push(st),l.push(nt),l.push(I)}function ht(st,nt,I){_t(st),_t(nt),_t(I);const Lt=i.length/3,ot=w.generateTopUV(n,i,Lt-3,Lt-2,Lt-1);Zt(ot[0]),Zt(ot[1]),Zt(ot[2])}function Ut(st,nt,I,Lt){_t(st),_t(nt),_t(Lt),_t(nt),_t(I),_t(Lt);const ot=i.length/3,bt=w.generateSideWallUV(n,i,ot-6,ot-3,ot-2,ot-1);Zt(bt[0]),Zt(bt[1]),Zt(bt[3]),Zt(bt[1]),Zt(bt[2]),Zt(bt[3])}function _t(st){i.push(l[st*3+0]),i.push(l[st*3+1]),i.push(l[st*3+2])}function Zt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return sd(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new $o[i.type]().fromJSON(i)),new Yn(n,t.options)}}const id={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new tt(r,o),new tt(a,l),new tt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new tt(o,1-l),new tt(c,1-u),new tt(f,1-g),new tt(_,1-p)]:[new tt(a,1-l),new tt(h,1-u),new tt(d,1-g),new tt(m,1-p)]}};function sd(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class br extends Sr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new br(t.radius,t.detail)}}class Ht extends Le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const w=p*f-o;for(let x=0;x<c;x++){const v=x*u-r;g.push(v,-w,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const x=w+c*p,v=w+c*(p+1),C=w+1+c*(p+1),y=w+1+c*p;d.push(x,v,y),d.push(v,C,y)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ht(t.width,t.height,t.widthSegments,t.heightSegments)}}class Se extends Le{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,f=new P,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const w=[],x=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const y=C/e;u.x=-t*Math.cos(i+y*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+y*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(y+v,1-x),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const x=h[p][w+1],v=h[p][w],C=h[p+1][w],y=h[p+1][w+1];(p!==0||o>0)&&d.push(x,v,y),(p!==n-1||l<Math.PI)&&d.push(v,C,y)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wn extends Le{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const _=g/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const _=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,w=(i+1)*d+g;o.push(_,m,w),o.push(m,p,w)}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class rd extends Re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class k extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class od extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ad extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ya extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ld extends ya{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const eo=new oe,_l=new P,vl=new P;class Bc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new va,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_l.setFromMatrixPosition(t.matrixWorld),e.position.copy(_l),vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vl),e.updateMatrixWorld(),eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(eo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const xl=new oe,ds=new P,no=new P;class cd extends Bc{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ds.setFromMatrixPosition(t.matrixWorld),n.position.copy(ds),no.copy(n.position),no.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(no),n.updateMatrixWorld(),i.makeTranslation(-ds.x,-ds.y,-ds.z),xl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl)}}class hd extends ya{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ba extends Ec{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ud extends Bc{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ml extends ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new ud}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class dd extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class fd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=wl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function wl(){return performance.now()}const Sl=new oe;class pd{constructor(t,e,n=0,i=1/0){this.ray=new wr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sl),this}intersectObject(t,e=!0,n=[]){return ta(t,this,n,e),n.sort(yl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)ta(t[i],this,n,e);return n.sort(yl),n}}function yl(s,t){return s.distance-t.distance}function ta(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)ta(r[o],t,e,!0)}}class bl{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class md extends hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function El(s,t,e,n){const i=gd(n);switch(e){case uc:return s*t;case fc:return s*t;case pc:return s*t*2;case ha:return s*t/i.components*i.byteLength;case ua:return s*t/i.components*i.byteLength;case mc:return s*t*2/i.components*i.byteLength;case da:return s*t*2/i.components*i.byteLength;case dc:return s*t*3/i.components*i.byteLength;case fn:return s*t*4/i.components*i.byteLength;case fa:return s*t*4/i.components*i.byteLength;case or:case ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case lr:case cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bo:case To:return Math.max(s,16)*Math.max(t,8)/4;case yo:case Eo:return Math.max(s,8)*Math.max(t,8)/2;case Ao:case Ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Do:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ko:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Go:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case hr:case Wo:case Xo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case gc:case Yo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case qo:case Zo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gd(s){switch(s){case Un:case lc:return{byteLength:1,components:1};case Ms:case cc:case xn:return{byteLength:2,components:1};case la:case ca:return{byteLength:2,components:4};case ai:case aa:case _n:return{byteLength:4,components:1};case hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ra}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ra);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zc(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function _d(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xd=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bd=`#ifdef USE_AOMAP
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
#endif`,Ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Td=`#ifdef USE_BATCHING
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
#endif`,Ad=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gd=`#define PI 3.141592653589793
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
} // validated`,Hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$d=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,of=`#ifdef USE_GRADIENTMAP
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
}`,af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hf=`uniform bool receiveShadow;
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
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gf=`PhysicalMaterial material;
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
#endif`,_f=`struct PhysicalMaterial {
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
}`,vf=`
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Af=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rf=`#if defined( USE_POINTS_UV )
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
#endif`,Cf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Df=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,If=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`#ifdef USE_MORPHTARGETS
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
#endif`,Nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Of=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gf=`#ifdef USE_NORMALMAP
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
#endif`,Hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ip=`float getShadowMask() {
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
}`,sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dp=`#ifdef USE_TRANSMISSION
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
#endif`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xp=`uniform sampler2D t2D;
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`#include <common>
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
}`,Ep=`#if DEPTH_PACKING == 3200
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
}`,Tp=`#define DISTANCE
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
}`,Ap=`#define DISTANCE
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`uniform float scale;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Up=`#define LAMBERT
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
}`,Np=`#define LAMBERT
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
}`,Fp=`#define MATCAP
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
}`,Op=`#define MATCAP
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
}`,Bp=`#define NORMAL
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
}`,zp=`#define NORMAL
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
}`,kp=`#define PHONG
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
}`,Gp=`#define PHONG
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
}`,Hp=`#define STANDARD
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
}`,Vp=`#define STANDARD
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
}`,Wp=`#define TOON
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
}`,Xp=`#define TOON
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
}`,Yp=`uniform float size;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,jp=`uniform vec3 color;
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
}`,$p=`uniform float rotation;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:vd,alphahash_pars_fragment:xd,alphamap_fragment:Md,alphamap_pars_fragment:wd,alphatest_fragment:Sd,alphatest_pars_fragment:yd,aomap_fragment:bd,aomap_pars_fragment:Ed,batching_pars_vertex:Td,batching_vertex:Ad,begin_vertex:Rd,beginnormal_vertex:Cd,bsdfs:Pd,iridescence_fragment:Ld,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Id,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Nd,clipping_planes_vertex:Fd,color_fragment:Od,color_pars_fragment:Bd,color_pars_vertex:zd,color_vertex:kd,common:Gd,cube_uv_reflection_fragment:Hd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Xd,emissivemap_fragment:Yd,emissivemap_pars_fragment:qd,colorspace_fragment:Zd,colorspace_pars_fragment:jd,envmap_fragment:$d,envmap_common_pars_fragment:Jd,envmap_pars_fragment:Kd,envmap_pars_vertex:Qd,envmap_physical_pars_fragment:uf,envmap_vertex:tf,fog_vertex:ef,fog_pars_vertex:nf,fog_fragment:sf,fog_pars_fragment:rf,gradientmap_pars_fragment:of,lightmap_pars_fragment:af,lights_lambert_fragment:lf,lights_lambert_pars_fragment:cf,lights_pars_begin:hf,lights_toon_fragment:df,lights_toon_pars_fragment:ff,lights_phong_fragment:pf,lights_phong_pars_fragment:mf,lights_physical_fragment:gf,lights_physical_pars_fragment:_f,lights_fragment_begin:vf,lights_fragment_maps:xf,lights_fragment_end:Mf,logdepthbuf_fragment:wf,logdepthbuf_pars_fragment:Sf,logdepthbuf_pars_vertex:yf,logdepthbuf_vertex:bf,map_fragment:Ef,map_pars_fragment:Tf,map_particle_fragment:Af,map_particle_pars_fragment:Rf,metalnessmap_fragment:Cf,metalnessmap_pars_fragment:Pf,morphinstance_vertex:Lf,morphcolor_vertex:Df,morphnormal_vertex:If,morphtarget_pars_vertex:Uf,morphtarget_vertex:Nf,normal_fragment_begin:Ff,normal_fragment_maps:Of,normal_pars_fragment:Bf,normal_pars_vertex:zf,normal_vertex:kf,normalmap_pars_fragment:Gf,clearcoat_normal_fragment_begin:Hf,clearcoat_normal_fragment_maps:Vf,clearcoat_pars_fragment:Wf,iridescence_pars_fragment:Xf,opaque_fragment:Yf,packing:qf,premultiplied_alpha_fragment:Zf,project_vertex:jf,dithering_fragment:$f,dithering_pars_fragment:Jf,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:Qf,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:ep,shadowmap_vertex:np,shadowmask_pars_fragment:ip,skinbase_vertex:sp,skinning_pars_vertex:rp,skinning_vertex:op,skinnormal_vertex:ap,specularmap_fragment:lp,specularmap_pars_fragment:cp,tonemapping_fragment:hp,tonemapping_pars_fragment:up,transmission_fragment:dp,transmission_pars_fragment:fp,uv_pars_fragment:pp,uv_pars_vertex:mp,uv_vertex:gp,worldpos_vertex:_p,background_vert:vp,background_frag:xp,backgroundCube_vert:Mp,backgroundCube_frag:wp,cube_vert:Sp,cube_frag:yp,depth_vert:bp,depth_frag:Ep,distanceRGBA_vert:Tp,distanceRGBA_frag:Ap,equirect_vert:Rp,equirect_frag:Cp,linedashed_vert:Pp,linedashed_frag:Lp,meshbasic_vert:Dp,meshbasic_frag:Ip,meshlambert_vert:Up,meshlambert_frag:Np,meshmatcap_vert:Fp,meshmatcap_frag:Op,meshnormal_vert:Bp,meshnormal_frag:zp,meshphong_vert:kp,meshphong_frag:Gp,meshphysical_vert:Hp,meshphysical_frag:Vp,meshtoon_vert:Wp,meshtoon_frag:Xp,points_vert:Yp,points_frag:qp,shadow_vert:Zp,shadow_frag:jp,sprite_vert:$p,sprite_frag:Jp},pt={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},mn={basic:{uniforms:Ve([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ve([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new rt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ve([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ve([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ve([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new rt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ve([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ve([pt.points,pt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ve([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ve([pt.common,pt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ve([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ve([pt.sprite,pt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ve([pt.common,pt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ve([pt.lights,pt.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};mn.physical={uniforms:Ve([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const nr={r:0,b:0,g:0},Qn=new Sn,Kp=new oe;function Qp(s,t,e,n,i,r,o){const a=new rt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const C=g(x);C===null?p(a,l):C&&C.isColor&&(p(C,1),v=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,v){const C=g(v);C&&(C.isCubeTexture||C.mapping===Mr)?(h===void 0&&(h=new E(new H(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:ji(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Qn.copy(v.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(Qn)),h.material.toneMapped=ee.getTransfer(C.colorSpace)!==le,(u!==C||f!==C.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=C,f=C.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new E(new Ht(2,2),new Re({name:"BackgroundMaterial",uniforms:ji(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ee.getTransfer(C.colorSpace)!==le,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||f!==C.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=C,f=C.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(nr,bc(s)),n.buffers.color.setClear(nr.r,nr.g,nr.b,v,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:m,dispose:w}}function tm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(M,R,F,U,B){let q=!1;const Y=u(U,F,R);r!==Y&&(r=Y,c(r.object)),q=d(M,U,F,B),q&&g(M,U,F,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(M,R,F,U),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,R,F){const U=F.wireframe===!0;let B=n[M.id];B===void 0&&(B={},n[M.id]=B);let q=B[R.id];q===void 0&&(q={},B[R.id]=q);let Y=q[U];return Y===void 0&&(Y=f(l()),q[U]=Y),Y}function f(M){const R=[],F=[],U=[];for(let B=0;B<e;B++)R[B]=0,F[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,R,F,U){const B=r.attributes,q=R.attributes;let Y=0;const j=F.getAttributes();for(const W in j)if(j[W].location>=0){const ft=B[W];let Tt=q[W];if(Tt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Tt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Tt=M.instanceColor)),ft===void 0||ft.attribute!==Tt||Tt&&ft.data!==Tt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==U}function g(M,R,F,U){const B={},q=R.attributes;let Y=0;const j=F.getAttributes();for(const W in j)if(j[W].location>=0){let ft=q[W];ft===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor));const Tt={};Tt.attribute=ft,ft&&ft.data&&(Tt.data=ft.data),B[W]=Tt,Y++}r.attributes=B,r.attributesNum=Y,r.index=U}function _(){const M=r.newAttributes;for(let R=0,F=M.length;R<F;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){const F=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;F[M]=1,U[M]===0&&(s.enableVertexAttribArray(M),U[M]=1),B[M]!==R&&(s.vertexAttribDivisor(M,R),B[M]=R)}function w(){const M=r.newAttributes,R=r.enabledAttributes;for(let F=0,U=R.length;F<U;F++)R[F]!==M[F]&&(s.disableVertexAttribArray(F),R[F]=0)}function x(M,R,F,U,B,q,Y){Y===!0?s.vertexAttribIPointer(M,R,F,B,q):s.vertexAttribPointer(M,R,F,U,B,q)}function v(M,R,F,U){_();const B=U.attributes,q=F.getAttributes(),Y=R.defaultAttributeValues;for(const j in q){const W=q[j];if(W.location>=0){let lt=B[j];if(lt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){const ft=lt.normalized,Tt=lt.itemSize,Vt=t.get(lt);if(Vt===void 0)continue;const Kt=Vt.buffer,Q=Vt.type,dt=Vt.bytesPerElement,At=Q===s.INT||Q===s.UNSIGNED_INT||lt.gpuType===aa;if(lt.isInterleavedBufferAttribute){const $=lt.data,ht=$.stride,Ut=lt.offset;if($.isInstancedInterleavedBuffer){for(let _t=0;_t<W.locationSize;_t++)p(W.location+_t,$.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let _t=0;_t<W.locationSize;_t++)m(W.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let _t=0;_t<W.locationSize;_t++)x(W.location+_t,Tt/W.locationSize,Q,ft,ht*dt,(Ut+Tt/W.locationSize*_t)*dt,At)}else{if(lt.isInstancedBufferAttribute){for(let $=0;$<W.locationSize;$++)p(W.location+$,lt.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let $=0;$<W.locationSize;$++)m(W.location+$);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let $=0;$<W.locationSize;$++)x(W.location+$,Tt/W.locationSize,Q,ft,Tt*dt,Tt/W.locationSize*$*dt,At)}}else if(Y!==void 0){const ft=Y[j];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(W.location,ft);break;case 3:s.vertexAttrib3fv(W.location,ft);break;case 4:s.vertexAttrib4fv(W.location,ft);break;default:s.vertexAttrib1fv(W.location,ft)}}}}w()}function C(){D();for(const M in n){const R=n[M];for(const F in R){const U=R[F];for(const B in U)h(U[B].object),delete U[B];delete R[F]}delete n[M]}}function y(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const F in R){const U=R[F];for(const B in U)h(U[B].object),delete U[B];delete R[F]}delete n[M.id]}function A(M){for(const R in n){const F=n[R];if(F[M.id]===void 0)continue;const U=F[M.id];for(const B in U)h(U[B].object),delete U[B];delete F[M.id]}}function D(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:y,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function em(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==fn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const D=A===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Un&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==_n&&!D)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:C,maxSamples:y}}function im(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Hn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const w=r?0:n,x=w*4;let v=p.clippingState||null;l.value=v,v=h(g,f,x,d);for(let C=0;C!==x;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=d;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function sm(s){let t=new WeakMap;function e(o,a){return a===Mo?o.mapping=Vi:a===wo&&(o.mapping=Wi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Mo||a===wo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new vu(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Fi=4,Tl=[.125,.215,.35,.446,.526,.582],si=20,io=new ba,Al=new rt;let so=null,ro=0,oo=0,ao=!1;const ni=(1+Math.sqrt(5))/2,Di=1/ni,Rl=[new P(-ni,Di,0),new P(ni,Di,0),new P(-Di,0,ni),new P(Di,0,ni),new P(0,ni,-Di),new P(0,ni,Di),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],rm=new P;class ea{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=rm}=r;so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(so,ro,oo),this._renderer.xr.enabled=ao,t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vi||t.mapping===Wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:xn,format:fn,colorSpace:Zi,depthBuffer:!1},i=Cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=om(r)),this._blurMaterial=am(r,t,e)}return i}_compileMaterial(t){const e=new E(this._lodPlanes[0],t);this._renderer.compile(e,io)}_sceneToCubeUV(t,e,n,i,r){const l=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Al),u.toneMapping=Wn,u.autoClear=!1;const g=new Ae({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),_=new E(new H,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Al),m=!0);for(let w=0;w<6;w++){const x=w%3;x===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):x===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));const v=this._cubeSize;ir(i,x*v,w>2?v:0,v,v),u.setRenderTarget(i),m&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Vi||t.mapping===Wi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new E(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ir(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,io)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rl[(i-r-1)%Rl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new E(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*si-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):si;m>si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${si}`);const p=[];let w=0;for(let A=0;A<si;++A){const D=A/_,S=Math.exp(-D*D/2);p.push(S),A===0?w+=S:A<m&&(w+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const v=this._sizeLods[i],C=3*v*(i>x-Fi?i-x+Fi:0),y=4*(this._cubeSize-v);ir(e,C,y,3*v,2*v),l.setRenderTarget(e),l.render(u,io)}}function om(s){const t=[],e=[],n=[];let i=s;const r=s-Fi+1+Tl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Fi?l=Tl[o-s+Fi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*d),x=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let y=0;y<d;y++){const A=y%3*2/3-1,D=y>2?0:-1,S=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];w.set(S,_*g*y),x.set(f,m*g*y);const M=[y,y,y,y,y,y];v.set(M,p*g*y)}const C=new Le;C.setAttribute("position",new tn(w,_)),C.setAttribute("uv",new tn(x,m)),C.setAttribute("faceIndex",new tn(v,p)),t.push(C),i>Fi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cl(s,t,e){const n=new on(s,t,e);return n.texture.mapping=Mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function am(s,t,e){const n=new Float32Array(si),i=new P(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Pl(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Ll(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Ea(){return`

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
	`}function lm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Mo||l===wo,h=l===Vi||l===Wi;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ea(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new ea(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function cm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ei("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function hm(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const w=d.array;_=d.version;for(let x=0,v=w.length;x<v;x+=3){const C=w[x+0],y=w[x+1],A=w[x+2];f.push(C,y,y,A,A,C)}}else if(g!==void 0){const w=g.array;_=g.version;for(let x=0,v=w.length/3-1;x<v;x+=3){const C=x+0,y=x+1,A=x+2;f.push(C,y,y,A,A,C)}}else return;const m=new(xc(f)?yc:Sc)(f,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function um(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*_[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function fm(s,t,e){const n=new WeakMap,i=new ue;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let C=a.attributes.position.count*v,y=1;C>t.maxTextureSize&&(y=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const A=new Float32Array(C*y*4*u),D=new Mc(A,C,y,u);D.type=_n,D.needsUpdate=!0;const S=v*4;for(let R=0;R<u;R++){const F=p[R],U=w[R],B=x[R],q=C*y*4*R;for(let Y=0;Y<F.count;Y++){const j=Y*S;g===!0&&(i.fromBufferAttribute(F,Y),A[q+j+0]=i.x,A[q+j+1]=i.y,A[q+j+2]=i.z,A[q+j+3]=0),_===!0&&(i.fromBufferAttribute(U,Y),A[q+j+4]=i.x,A[q+j+5]=i.y,A[q+j+6]=i.z,A[q+j+7]=0),m===!0&&(i.fromBufferAttribute(B,Y),A[q+j+8]=i.x,A[q+j+9]=i.y,A[q+j+10]=i.z,A[q+j+11]=B.itemSize===4?i.w:1)}}f={count:u,texture:D,size:new tt(C,y)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function pm(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const kc=new ke,Dl=new Pc(1,1),Gc=new Mc,Hc=new nu,Vc=new Tc,Il=[],Ul=[],Nl=new Float32Array(16),Fl=new Float32Array(9),Ol=new Float32Array(4);function Qi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Il[i];if(r===void 0&&(r=new Float32Array(i),Il[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Er(s,t){let e=Ul[t];e===void 0&&(e=new Int32Array(t),Ul[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function mm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function xm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Ol.set(n),s.uniformMatrix2fv(this.addr,!1,Ol),Pe(e,n)}}function Mm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Fl.set(n),s.uniformMatrix3fv(this.addr,!1,Fl),Pe(e,n)}}function wm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Nl.set(n),s.uniformMatrix4fv(this.addr,!1,Nl),Pe(e,n)}}function Sm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ym(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function bm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function Em(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function Tm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function Rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function Cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function Pm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Dl.compareFunction=vc,r=Dl):r=kc,e.setTexture2D(t||r,i)}function Lm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Hc,i)}function Dm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Vc,i)}function Im(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Gc,i)}function Um(s){switch(s){case 5126:return mm;case 35664:return gm;case 35665:return _m;case 35666:return vm;case 35674:return xm;case 35675:return Mm;case 35676:return wm;case 5124:case 35670:return Sm;case 35667:case 35671:return ym;case 35668:case 35672:return bm;case 35669:case 35673:return Em;case 5125:return Tm;case 36294:return Am;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Im}}function Nm(s,t){s.uniform1fv(this.addr,t)}function Fm(s,t){const e=Qi(t,this.size,2);s.uniform2fv(this.addr,e)}function Om(s,t){const e=Qi(t,this.size,3);s.uniform3fv(this.addr,e)}function Bm(s,t){const e=Qi(t,this.size,4);s.uniform4fv(this.addr,e)}function zm(s,t){const e=Qi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function km(s,t){const e=Qi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Gm(s,t){const e=Qi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Hm(s,t){s.uniform1iv(this.addr,t)}function Vm(s,t){s.uniform2iv(this.addr,t)}function Wm(s,t){s.uniform3iv(this.addr,t)}function Xm(s,t){s.uniform4iv(this.addr,t)}function Ym(s,t){s.uniform1uiv(this.addr,t)}function qm(s,t){s.uniform2uiv(this.addr,t)}function Zm(s,t){s.uniform3uiv(this.addr,t)}function jm(s,t){s.uniform4uiv(this.addr,t)}function $m(s,t,e){const n=this.cache,i=t.length,r=Er(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||kc,r[o])}function Jm(s,t,e){const n=this.cache,i=t.length,r=Er(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Hc,r[o])}function Km(s,t,e){const n=this.cache,i=t.length,r=Er(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Vc,r[o])}function Qm(s,t,e){const n=this.cache,i=t.length,r=Er(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Gc,r[o])}function t0(s){switch(s){case 5126:return Nm;case 35664:return Fm;case 35665:return Om;case 35666:return Bm;case 35674:return zm;case 35675:return km;case 35676:return Gm;case 5124:case 35670:return Hm;case 35667:case 35671:return Vm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return Ym;case 36294:return qm;case 36295:return Zm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Qm}}class e0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Um(e.type)}}class n0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t0(e.type)}}class i0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const lo=/(\w+)(\])?(\[|\.)?/g;function Bl(s,t){s.seq.push(t),s.map[t.id]=t}function s0(s,t,e){const n=s.name,i=n.length;for(lo.lastIndex=0;;){const r=lo.exec(n),o=lo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Bl(e,c===void 0?new e0(a,s,t):new n0(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new i0(a),Bl(e,u)),e=u}}}class ur{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);s0(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function zl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const r0=37297;let o0=0;function a0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const kl=new Yt;function l0(s){ee._getMatrix(kl,ee.workingColorSpace,s);const t=`mat3( ${kl.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case dr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Gl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+a0(s.getShaderSource(t),o)}else return i}function c0(s,t){const e=l0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function h0(s,t){let e;switch(t){case ec:e="Linear";break;case nc:e="Reinhard";break;case ic:e="Cineon";break;case oa:e="ACESFilmic";break;case rc:e="AgX";break;case oc:e="Neutral";break;case sc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sr=new P;function u0(){ee.getLuminanceCoefficients(sr);const s=sr.x.toFixed(4),t=sr.y.toFixed(4),e=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function f0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function p0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function fs(s){return s!==""}function Hl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const m0=/^[ \t]*#include +<([\w\d./]+)>/gm;function na(s){return s.replace(m0,_0)}const g0=new Map;function _0(s,t){let e=$t[t];if(e===void 0){const n=g0.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return na(e)}const v0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wl(s){return s.replace(v0,x0)}function x0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xl(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function M0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Kl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ql?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function w0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Vi:case Wi:t="ENVMAP_TYPE_CUBE";break;case Mr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Wi:t="ENVMAP_MODE_REFRACTION";break}return t}function y0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case tc:t="ENVMAP_BLENDING_MULTIPLY";break;case vh:t="ENVMAP_BLENDING_MIX";break;case xh:t="ENVMAP_BLENDING_ADD";break}return t}function b0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function E0(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=M0(e),c=w0(e),h=S0(e),u=y0(e),f=b0(e),d=d0(e),g=f0(r),_=i.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),p.length>0&&(p+=`
`)):(m=[Xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),p=[Xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Wn?h0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,c0("linearToOutputTexel",e.outputColorSpace),u0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),o=na(o),o=Hl(o,e),o=Vl(o,e),a=na(a),a=Hl(a,e),a=Vl(a,e),o=Wl(o),a=Wl(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===za?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===za?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=w+m+o,v=w+p+a,C=zl(i,i.VERTEX_SHADER,x),y=zl(i,i.FRAGMENT_SHADER,v);i.attachShader(_,C),i.attachShader(_,y),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(R){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(C).trim(),B=i.getShaderInfoLog(y).trim();let q=!0,Y=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,C,y);else{const j=Gl(i,C,"vertex"),W=Gl(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+j+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(U===""||B==="")&&(Y=!1);Y&&(R.diagnostics={runnable:q,programLog:F,vertexShader:{log:U,prefix:m},fragmentShader:{log:B,prefix:p}})}i.deleteShader(C),i.deleteShader(y),D=new ur(i,_),S=p0(i,_)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,r0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=y,this}let T0=0;class A0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new R0(t),e.set(t,n)),n}}class R0{constructor(t){this.id=T0++,this.code=t,this.usedTimes=0}}function C0(s,t,e,n,i,r,o){const a=new ga,l=new A0,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,F,U){const B=F.fog,q=U.geometry,Y=S.isMeshStandardMaterial?F.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||Y),W=j&&j.mapping===Mr?j.image.height:null,lt=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const ft=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Tt=ft!==void 0?ft.length:0;let Vt=0;q.morphAttributes.position!==void 0&&(Vt=1),q.morphAttributes.normal!==void 0&&(Vt=2),q.morphAttributes.color!==void 0&&(Vt=3);let Kt,Q,dt,At;if(lt){const ae=mn[lt];Kt=ae.vertexShader,Q=ae.fragmentShader}else Kt=S.vertexShader,Q=S.fragmentShader,l.update(S),dt=l.getVertexShaderID(S),At=l.getFragmentShaderID(S);const $=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),Ut=U.isInstancedMesh===!0,_t=U.isBatchedMesh===!0,Zt=!!S.map,st=!!S.matcap,nt=!!j,I=!!S.aoMap,Lt=!!S.lightMap,ot=!!S.bumpMap,bt=!!S.normalMap,ut=!!S.displacementMap,Bt=!!S.emissiveMap,Mt=!!S.metalnessMap,L=!!S.roughnessMap,b=S.anisotropy>0,G=S.clearcoat>0,J=S.dispersion>0,it=S.iridescence>0,K=S.sheen>0,Dt=S.transmission>0,mt=b&&!!S.anisotropyMap,yt=G&&!!S.clearcoatMap,Jt=G&&!!S.clearcoatNormalMap,ct=G&&!!S.clearcoatRoughnessMap,Rt=it&&!!S.iridescenceMap,zt=it&&!!S.iridescenceThicknessMap,kt=K&&!!S.sheenColorMap,Ct=K&&!!S.sheenRoughnessMap,Qt=!!S.specularMap,jt=!!S.specularColorMap,fe=!!S.specularIntensityMap,N=Dt&&!!S.transmissionMap,vt=Dt&&!!S.thicknessMap,Z=!!S.gradientMap,et=!!S.alphaMap,St=S.alphaTest>0,wt=!!S.alphaHash,Xt=!!S.extensions;let xe=Wn;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(xe=s.toneMapping);const Fe={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:Kt,fragmentShader:Q,defines:S.defines,customVertexShaderID:dt,customFragmentShaderID:At,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:_t,batchingColor:_t&&U._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&U.instanceColor!==null,instancingMorph:Ut&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Zi,alphaToCoverage:!!S.alphaToCoverage,map:Zt,matcap:st,envMap:nt,envMapMode:nt&&j.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:Lt,bumpMap:ot,normalMap:bt,displacementMap:f&&ut,emissiveMap:Bt,normalMapObjectSpace:bt&&S.normalMapType===yh,normalMapTangentSpace:bt&&S.normalMapType===_c,metalnessMap:Mt,roughnessMap:L,anisotropy:b,anisotropyMap:mt,clearcoat:G,clearcoatMap:yt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:ct,dispersion:J,iridescence:it,iridescenceMap:Rt,iridescenceThicknessMap:zt,sheen:K,sheenColorMap:kt,sheenRoughnessMap:Ct,specularMap:Qt,specularColorMap:jt,specularIntensityMap:fe,transmission:Dt,transmissionMap:N,thicknessMap:vt,gradientMap:Z,opaque:S.transparent===!1&&S.blending===Bi&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:St,alphaHash:wt,combine:S.combine,mapUv:Zt&&_(S.map.channel),aoMapUv:I&&_(S.aoMap.channel),lightMapUv:Lt&&_(S.lightMap.channel),bumpMapUv:ot&&_(S.bumpMap.channel),normalMapUv:bt&&_(S.normalMap.channel),displacementMapUv:ut&&_(S.displacementMap.channel),emissiveMapUv:Bt&&_(S.emissiveMap.channel),metalnessMapUv:Mt&&_(S.metalnessMap.channel),roughnessMapUv:L&&_(S.roughnessMap.channel),anisotropyMapUv:mt&&_(S.anisotropyMap.channel),clearcoatMapUv:yt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&_(S.sheenRoughnessMap.channel),specularMapUv:Qt&&_(S.specularMap.channel),specularColorMapUv:jt&&_(S.specularColorMap.channel),specularIntensityMapUv:fe&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:vt&&_(S.thicknessMap.channel),alphaMapUv:et&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(bt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(Zt||et),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ht,skinning:U.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:xe,decodeVideoTexture:Zt&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:Bt&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_e,flipSided:S.side===We,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&S.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(w(M,S),x(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function w(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const M=g[S.type];let R;if(M){const F=mn[M];R=Ss.clone(F.uniforms)}else R=S.uniforms;return R}function C(S,M){let R;for(let F=0,U=h.length;F<U;F++){const B=h[F];if(B.cacheKey===M){R=B,++R.usedTimes;break}}return R===void 0&&(R=new E0(s,M,S,r),h.push(R)),R}function y(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:y,releaseShaderCache:A,programs:h,dispose:D}}function P0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function L0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Yl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ql(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,_,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||L0),n.length>1&&n.sort(f||Yl),i.length>1&&i.sort(f||Yl)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function D0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new ql,s.set(n,[o])):i>=r.length?(o=new ql,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function I0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new rt};break;case"SpotLight":e={position:new P,direction:new P,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":e={color:new rt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function U0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let N0=0;function F0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function O0(s){const t=new I0,e=U0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,r=new oe,o=new oe;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,w=0,x=0,v=0,C=0,y=0,A=0;c.sort(F0);for(let S=0,M=c.length;S<M;S++){const R=c[S],F=R.color,U=R.intensity,B=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=F.r*U,u+=F.g*U,f+=F.b*U;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(R.sh.coefficients[Y],U);A++}else if(R.isDirectionalLight){const Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const j=R.shadow,W=e.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=R.shadow.matrix,w++}n.directional[d]=Y,d++}else if(R.isSpotLight){const Y=t.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(F).multiplyScalar(U),Y.distance=B,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,n.spot[_]=Y;const j=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,j.updateMatrices(R),R.castShadow&&y++),n.spotLightMatrix[_]=j.matrix,R.castShadow){const W=e.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=q,v++}_++}else if(R.isRectAreaLight){const Y=t.get(R);Y.color.copy(F).multiplyScalar(U),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=Y,m++}else if(R.isPointLight){const Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){const j=R.shadow,W=e.get(R);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=R.shadow.matrix,x++}n.point[g]=Y,g++}else if(R.isHemisphereLight){const Y=t.get(R);Y.skyColor.copy(R.color).multiplyScalar(U),Y.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[p]=Y,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==w||D.numPointShadows!==x||D.numSpotShadows!==v||D.numSpotMaps!==C||D.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+C-y,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=A,D.directionalLength=d,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=w,D.numPointShadows=x,D.numSpotShadows=v,D.numSpotMaps=C,D.numLightProbes=A,n.version=N0++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Zl(s){const t=new O0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function B0(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Zl(s),t.set(i,[a])):r>=o.length?(a=new Zl(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k0=`uniform sampler2D shadow_pass;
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
}`;function G0(s,t,e){let n=new va;const i=new tt,r=new tt,o=new ue,a=new od({depthPacking:Sh}),l=new ad,c={},h=e.maxTextureSize,u={[Xn]:We,[We]:Xn,[_e]:_e},f=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:z0,fragmentShader:k0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new E(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let p=this.type;this.render=function(y,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Dn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=p!==Pn&&this.type===Pn,B=p===Pn&&this.type!==Pn;for(let q=0,Y=y.length;q<Y;q++){const j=y[q],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const lt=W.getFrameExtents();if(i.multiply(lt),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/lt.x),i.x=r.x*lt.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/lt.y),i.y=r.y*lt.y,W.mapSize.y=r.y)),W.map===null||U===!0||B===!0){const Tt=this.type!==Pn?{minFilter:Qe,magFilter:Qe}:{};W.map!==null&&W.map.dispose(),W.map=new on(i.x,i.y,Tt),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const ft=W.getViewportCount();for(let Tt=0;Tt<ft;Tt++){const Vt=W.getViewport(Tt);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),F.viewport(o),W.updateMatrices(j,Tt),n=W.getFrustum(),v(A,D,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Pn&&w(W,D),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,R)};function w(y,A){const D=t.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new on(i.x,i.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(A,null,D,f,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(A,null,D,d,_,null)}function x(y,A,D,S){let M=null;const R=D.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)M=R;else if(M=D.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const F=M.uuid,U=A.uuid;let B=c[F];B===void 0&&(B={},c[F]=B);let q=B[U];q===void 0&&(q=M.clone(),B[U]=q,A.addEventListener("dispose",C)),M=q}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Pn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=s.properties.get(M);F.light=D}return M}function v(y,A,D,S,M){if(y.visible===!1)return;if(y.layers.test(A.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&M===Pn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,y.matrixWorld);const U=t.update(y),B=y.material;if(Array.isArray(B)){const q=U.groups;for(let Y=0,j=q.length;Y<j;Y++){const W=q[Y],lt=B[W.materialIndex];if(lt&&lt.visible){const ft=x(y,lt,S,M);y.onBeforeShadow(s,y,A,D,U,ft,W),s.renderBufferDirect(D,null,U,ft,y,W),y.onAfterShadow(s,y,A,D,U,ft,W)}}}else if(B.visible){const q=x(y,B,S,M);y.onBeforeShadow(s,y,A,D,U,q,null),s.renderBufferDirect(D,null,U,q,y,null),y.onAfterShadow(s,y,A,D,U,q,null)}}const F=y.children;for(let U=0,B=F.length;U<B;U++)v(F[U],A,D,S,M)}function C(y){y.target.removeEventListener("dispose",C);for(const D in c){const S=c[D],M=y.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const H0={[fo]:po,[mo]:vo,[go]:xo,[Hi]:_o,[po]:fo,[vo]:mo,[xo]:go,[_o]:Hi};function V0(s,t){function e(){let N=!1;const vt=new ue;let Z=null;const et=new ue(0,0,0,0);return{setMask:function(St){Z!==St&&!N&&(s.colorMask(St,St,St,St),Z=St)},setLocked:function(St){N=St},setClear:function(St,wt,Xt,xe,Fe){Fe===!0&&(St*=xe,wt*=xe,Xt*=xe),vt.set(St,wt,Xt,xe),et.equals(vt)===!1&&(s.clearColor(St,wt,Xt,xe),et.copy(vt))},reset:function(){N=!1,Z=null,et.set(-1,0,0,0)}}}function n(){let N=!1,vt=!1,Z=null,et=null,St=null;return{setReversed:function(wt){if(vt!==wt){const Xt=t.get("EXT_clip_control");vt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const xe=St;St=null,this.setClear(xe)}vt=wt},getReversed:function(){return vt},setTest:function(wt){wt?$(s.DEPTH_TEST):ht(s.DEPTH_TEST)},setMask:function(wt){Z!==wt&&!N&&(s.depthMask(wt),Z=wt)},setFunc:function(wt){if(vt&&(wt=H0[wt]),et!==wt){switch(wt){case fo:s.depthFunc(s.NEVER);break;case po:s.depthFunc(s.ALWAYS);break;case mo:s.depthFunc(s.LESS);break;case Hi:s.depthFunc(s.LEQUAL);break;case go:s.depthFunc(s.EQUAL);break;case _o:s.depthFunc(s.GEQUAL);break;case vo:s.depthFunc(s.GREATER);break;case xo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=wt}},setLocked:function(wt){N=wt},setClear:function(wt){St!==wt&&(vt&&(wt=1-wt),s.clearDepth(wt),St=wt)},reset:function(){N=!1,Z=null,et=null,St=null,vt=!1}}}function i(){let N=!1,vt=null,Z=null,et=null,St=null,wt=null,Xt=null,xe=null,Fe=null;return{setTest:function(ae){N||(ae?$(s.STENCIL_TEST):ht(s.STENCIL_TEST))},setMask:function(ae){vt!==ae&&!N&&(s.stencilMask(ae),vt=ae)},setFunc:function(ae,an,bn){(Z!==ae||et!==an||St!==bn)&&(s.stencilFunc(ae,an,bn),Z=ae,et=an,St=bn)},setOp:function(ae,an,bn){(wt!==ae||Xt!==an||xe!==bn)&&(s.stencilOp(ae,an,bn),wt=ae,Xt=an,xe=bn)},setLocked:function(ae){N=ae},setClear:function(ae){Fe!==ae&&(s.clearStencil(ae),Fe=ae)},reset:function(){N=!1,vt=null,Z=null,et=null,St=null,wt=null,Xt=null,xe=null,Fe=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,x=null,v=null,C=null,y=null,A=new rt(0,0,0),D=0,S=!1,M=null,R=null,F=null,U=null,B=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,j=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=j>=2);let lt=null,ft={};const Tt=s.getParameter(s.SCISSOR_BOX),Vt=s.getParameter(s.VIEWPORT),Kt=new ue().fromArray(Tt),Q=new ue().fromArray(Vt);function dt(N,vt,Z,et){const St=new Uint8Array(4),wt=s.createTexture();s.bindTexture(N,wt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<Z;Xt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(vt,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(vt+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return wt}const At={};At[s.TEXTURE_2D]=dt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=dt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=dt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=dt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(s.DEPTH_TEST),o.setFunc(Hi),ot(!1),bt(Na),$(s.CULL_FACE),I(Dn);function $(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function ht(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Ut(N,vt){return u[N]!==vt?(s.bindFramebuffer(N,vt),u[N]=vt,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=vt),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=vt),!0):!1}function _t(N,vt){let Z=d,et=!1;if(N){Z=f.get(vt),Z===void 0&&(Z=[],f.set(vt,Z));const St=N.textures;if(Z.length!==St.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let wt=0,Xt=St.length;wt<Xt;wt++)Z[wt]=s.COLOR_ATTACHMENT0+wt;Z.length=St.length,et=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,et=!0);et&&s.drawBuffers(Z)}function Zt(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const st={[ii]:s.FUNC_ADD,[eh]:s.FUNC_SUBTRACT,[nh]:s.FUNC_REVERSE_SUBTRACT};st[ih]=s.MIN,st[sh]=s.MAX;const nt={[rh]:s.ZERO,[oh]:s.ONE,[ah]:s.SRC_COLOR,[ho]:s.SRC_ALPHA,[fh]:s.SRC_ALPHA_SATURATE,[uh]:s.DST_COLOR,[ch]:s.DST_ALPHA,[lh]:s.ONE_MINUS_SRC_COLOR,[uo]:s.ONE_MINUS_SRC_ALPHA,[dh]:s.ONE_MINUS_DST_COLOR,[hh]:s.ONE_MINUS_DST_ALPHA,[ph]:s.CONSTANT_COLOR,[mh]:s.ONE_MINUS_CONSTANT_COLOR,[gh]:s.CONSTANT_ALPHA,[_h]:s.ONE_MINUS_CONSTANT_ALPHA};function I(N,vt,Z,et,St,wt,Xt,xe,Fe,ae){if(N===Dn){_===!0&&(ht(s.BLEND),_=!1);return}if(_===!1&&($(s.BLEND),_=!0),N!==th){if(N!==m||ae!==S){if((p!==ii||v!==ii)&&(s.blendEquation(s.FUNC_ADD),p=ii,v=ii),ae)switch(N){case Bi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oi:s.blendFunc(s.ONE,s.ONE);break;case Fa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Oa:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Fa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Oa:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,x=null,C=null,y=null,A.set(0,0,0),D=0,m=N,S=ae}return}St=St||vt,wt=wt||Z,Xt=Xt||et,(vt!==p||St!==v)&&(s.blendEquationSeparate(st[vt],st[St]),p=vt,v=St),(Z!==w||et!==x||wt!==C||Xt!==y)&&(s.blendFuncSeparate(nt[Z],nt[et],nt[wt],nt[Xt]),w=Z,x=et,C=wt,y=Xt),(xe.equals(A)===!1||Fe!==D)&&(s.blendColor(xe.r,xe.g,xe.b,Fe),A.copy(xe),D=Fe),m=N,S=!1}function Lt(N,vt){N.side===_e?ht(s.CULL_FACE):$(s.CULL_FACE);let Z=N.side===We;vt&&(Z=!Z),ot(Z),N.blending===Bi&&N.transparent===!1?I(Dn):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const et=N.stencilWrite;a.setTest(et),et&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Bt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot(N){M!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),M=N)}function bt(N){N!==Kc?($(s.CULL_FACE),N!==R&&(N===Na?s.cullFace(s.BACK):N===Qc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ht(s.CULL_FACE),R=N}function ut(N){N!==F&&(Y&&s.lineWidth(N),F=N)}function Bt(N,vt,Z){N?($(s.POLYGON_OFFSET_FILL),(U!==vt||B!==Z)&&(s.polygonOffset(vt,Z),U=vt,B=Z)):ht(s.POLYGON_OFFSET_FILL)}function Mt(N){N?$(s.SCISSOR_TEST):ht(s.SCISSOR_TEST)}function L(N){N===void 0&&(N=s.TEXTURE0+q-1),lt!==N&&(s.activeTexture(N),lt=N)}function b(N,vt,Z){Z===void 0&&(lt===null?Z=s.TEXTURE0+q-1:Z=lt);let et=ft[Z];et===void 0&&(et={type:void 0,texture:void 0},ft[Z]=et),(et.type!==N||et.texture!==vt)&&(lt!==Z&&(s.activeTexture(Z),lt=Z),s.bindTexture(N,vt||At[N]),et.type=N,et.texture=vt)}function G(){const N=ft[lt];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{s.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{s.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{s.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{s.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Jt(){try{s.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{s.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{s.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(){try{s.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(N){Kt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Kt.copy(N))}function Ct(N){Q.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function Qt(N,vt){let Z=c.get(vt);Z===void 0&&(Z=new WeakMap,c.set(vt,Z));let et=Z.get(N);et===void 0&&(et=s.getUniformBlockIndex(vt,N.name),Z.set(N,et))}function jt(N,vt){const et=c.get(vt).get(N);l.get(vt)!==et&&(s.uniformBlockBinding(vt,et,N.__bindingPointIndex),l.set(vt,et))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},lt=null,ft={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,x=null,v=null,C=null,y=null,A=new rt(0,0,0),D=0,S=!1,M=null,R=null,F=null,U=null,B=null,Kt.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ht,bindFramebuffer:Ut,drawBuffers:_t,useProgram:Zt,setBlending:I,setMaterial:Lt,setFlipSided:ot,setCullFace:bt,setLineWidth:ut,setPolygonOffset:Bt,setScissorTest:Mt,activeTexture:L,bindTexture:b,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:it,texImage2D:Rt,texImage3D:zt,updateUBOMapping:Qt,uniformBlockBinding:jt,texStorage2D:Jt,texStorage3D:ct,texSubImage2D:K,texSubImage3D:Dt,compressedTexSubImage2D:mt,compressedTexSubImage3D:yt,scissor:kt,viewport:Ct,reset:fe}}function W0(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return d?new OffscreenCanvas(L,b):pr("canvas")}function _(L,b,G){let J=1;const it=Mt(L);if((it.width>G||it.height>G)&&(J=G/Math.max(it.width,it.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const K=Math.floor(J*it.width),Dt=Math.floor(J*it.height);u===void 0&&(u=g(K,Dt));const mt=b?g(K,Dt):u;return mt.width=K,mt.height=Dt,mt.getContext("2d").drawImage(L,0,0,K,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+K+"x"+Dt+")."),mt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(L,b,G,J,it=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=b;if(b===s.RED&&(G===s.FLOAT&&(K=s.R32F),G===s.HALF_FLOAT&&(K=s.R16F),G===s.UNSIGNED_BYTE&&(K=s.R8)),b===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.R8UI),G===s.UNSIGNED_SHORT&&(K=s.R16UI),G===s.UNSIGNED_INT&&(K=s.R32UI),G===s.BYTE&&(K=s.R8I),G===s.SHORT&&(K=s.R16I),G===s.INT&&(K=s.R32I)),b===s.RG&&(G===s.FLOAT&&(K=s.RG32F),G===s.HALF_FLOAT&&(K=s.RG16F),G===s.UNSIGNED_BYTE&&(K=s.RG8)),b===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RG8UI),G===s.UNSIGNED_SHORT&&(K=s.RG16UI),G===s.UNSIGNED_INT&&(K=s.RG32UI),G===s.BYTE&&(K=s.RG8I),G===s.SHORT&&(K=s.RG16I),G===s.INT&&(K=s.RG32I)),b===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGB8UI),G===s.UNSIGNED_SHORT&&(K=s.RGB16UI),G===s.UNSIGNED_INT&&(K=s.RGB32UI),G===s.BYTE&&(K=s.RGB8I),G===s.SHORT&&(K=s.RGB16I),G===s.INT&&(K=s.RGB32I)),b===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),G===s.UNSIGNED_INT&&(K=s.RGBA32UI),G===s.BYTE&&(K=s.RGBA8I),G===s.SHORT&&(K=s.RGBA16I),G===s.INT&&(K=s.RGBA32I)),b===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),b===s.RGBA){const Dt=it?dr:ee.getTransfer(J);G===s.FLOAT&&(K=s.RGBA32F),G===s.HALF_FLOAT&&(K=s.RGBA16F),G===s.UNSIGNED_BYTE&&(K=Dt===le?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(L,b){let G;return L?b===null||b===ai||b===Yi?G=s.DEPTH24_STENCIL8:b===_n?G=s.DEPTH32F_STENCIL8:b===Ms&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ai||b===Yi?G=s.DEPTH_COMPONENT24:b===_n?G=s.DEPTH_COMPONENT32F:b===Ms&&(G=s.DEPTH_COMPONENT16),G}function C(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qe&&L.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function y(L){const b=L.target;b.removeEventListener("dispose",y),D(b),b.isVideoTexture&&h.delete(b)}function A(L){const b=L.target;b.removeEventListener("dispose",A),M(b)}function D(L){const b=n.get(L);if(b.__webglInit===void 0)return;const G=L.source,J=f.get(G);if(J){const it=J[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(L),Object.keys(J).length===0&&f.delete(G)}n.remove(L)}function S(L){const b=n.get(L);s.deleteTexture(b.__webglTexture);const G=L.source,J=f.get(G);delete J[b.__cacheKey],o.memory.textures--}function M(L){const b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let it=0;it<b.__webglFramebuffer[J].length;it++)s.deleteFramebuffer(b.__webglFramebuffer[J][it]);else s.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)s.deleteFramebuffer(b.__webglFramebuffer[J]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=L.textures;for(let J=0,it=G.length;J<it;J++){const K=n.get(G[J]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(G[J])}n.remove(L)}let R=0;function F(){R=0}function U(){const L=R;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),R+=1,L}function B(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function q(L,b){const G=n.get(L);if(L.isVideoTexture&&ut(L),L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){const J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,L,b);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+b)}function Y(L,b){const G=n.get(L);if(L.version>0&&G.__version!==L.version){Q(G,L,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+b)}function j(L,b){const G=n.get(L);if(L.version>0&&G.__version!==L.version){Q(G,L,b);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+b)}function W(L,b){const G=n.get(L);if(L.version>0&&G.__version!==L.version){dt(G,L,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+b)}const lt={[Xi]:s.REPEAT,[de]:s.CLAMP_TO_EDGE,[So]:s.MIRRORED_REPEAT},ft={[Qe]:s.NEAREST,[Mh]:s.NEAREST_MIPMAP_NEAREST,[Cs]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[Rr]:s.LINEAR_MIPMAP_NEAREST,[ri]:s.LINEAR_MIPMAP_LINEAR},Tt={[bh]:s.NEVER,[Ph]:s.ALWAYS,[Eh]:s.LESS,[vc]:s.LEQUAL,[Th]:s.EQUAL,[Ch]:s.GEQUAL,[Ah]:s.GREATER,[Rh]:s.NOTEQUAL};function Vt(L,b){if(b.type===_n&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===gn||b.magFilter===Rr||b.magFilter===Cs||b.magFilter===ri||b.minFilter===gn||b.minFilter===Rr||b.minFilter===Cs||b.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,lt[b.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,lt[b.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,lt[b.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ft[b.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ft[b.minFilter]),b.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Tt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Qe||b.minFilter!==Cs&&b.minFilter!==ri||b.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Kt(L,b){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",y));const J=b.source;let it=f.get(J);it===void 0&&(it={},f.set(J,it));const K=B(b);if(K!==L.__cacheKey){it[K]===void 0&&(it[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[K].usedTimes++;const Dt=it[L.__cacheKey];Dt!==void 0&&(it[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(b)),L.__cacheKey=K,L.__webglTexture=it[K].texture}return G}function Q(L,b,G){let J=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=s.TEXTURE_3D);const it=Kt(L,b),K=b.source;e.bindTexture(J,L.__webglTexture,s.TEXTURE0+G);const Dt=n.get(K);if(K.version!==Dt.__version||it===!0){e.activeTexture(s.TEXTURE0+G);const mt=ee.getPrimaries(ee.workingColorSpace),yt=b.colorSpace===Vn?null:ee.getPrimaries(b.colorSpace),Jt=b.colorSpace===Vn||mt===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let ct=_(b.image,!1,i.maxTextureSize);ct=Bt(b,ct);const Rt=r.convert(b.format,b.colorSpace),zt=r.convert(b.type);let kt=x(b.internalFormat,Rt,zt,b.colorSpace,b.isVideoTexture);Vt(J,b);let Ct;const Qt=b.mipmaps,jt=b.isVideoTexture!==!0,fe=Dt.__version===void 0||it===!0,N=K.dataReady,vt=C(b,ct);if(b.isDepthTexture)kt=v(b.format===qi,b.type),fe&&(jt?e.texStorage2D(s.TEXTURE_2D,1,kt,ct.width,ct.height):e.texImage2D(s.TEXTURE_2D,0,kt,ct.width,ct.height,0,Rt,zt,null));else if(b.isDataTexture)if(Qt.length>0){jt&&fe&&e.texStorage2D(s.TEXTURE_2D,vt,kt,Qt[0].width,Qt[0].height);for(let Z=0,et=Qt.length;Z<et;Z++)Ct=Qt[Z],jt?N&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,Rt,zt,Ct.data):e.texImage2D(s.TEXTURE_2D,Z,kt,Ct.width,Ct.height,0,Rt,zt,Ct.data);b.generateMipmaps=!1}else jt?(fe&&e.texStorage2D(s.TEXTURE_2D,vt,kt,ct.width,ct.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct.width,ct.height,Rt,zt,ct.data)):e.texImage2D(s.TEXTURE_2D,0,kt,ct.width,ct.height,0,Rt,zt,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){jt&&fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,kt,Qt[0].width,Qt[0].height,ct.depth);for(let Z=0,et=Qt.length;Z<et;Z++)if(Ct=Qt[Z],b.format!==fn)if(Rt!==null)if(jt){if(N)if(b.layerUpdates.size>0){const St=El(Ct.width,Ct.height,b.format,b.type);for(const wt of b.layerUpdates){const Xt=Ct.data.subarray(wt*St/Ct.data.BYTES_PER_ELEMENT,(wt+1)*St/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,wt,Ct.width,Ct.height,1,Rt,Xt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Ct.width,Ct.height,ct.depth,Rt,Ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,kt,Ct.width,Ct.height,ct.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Ct.width,Ct.height,ct.depth,Rt,zt,Ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,kt,Ct.width,Ct.height,ct.depth,0,Rt,zt,Ct.data)}else{jt&&fe&&e.texStorage2D(s.TEXTURE_2D,vt,kt,Qt[0].width,Qt[0].height);for(let Z=0,et=Qt.length;Z<et;Z++)Ct=Qt[Z],b.format!==fn?Rt!==null?jt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,Rt,Ct.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,kt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?N&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,Rt,zt,Ct.data):e.texImage2D(s.TEXTURE_2D,Z,kt,Ct.width,Ct.height,0,Rt,zt,Ct.data)}else if(b.isDataArrayTexture)if(jt){if(fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,kt,ct.width,ct.height,ct.depth),N)if(b.layerUpdates.size>0){const Z=El(ct.width,ct.height,b.format,b.type);for(const et of b.layerUpdates){const St=ct.data.subarray(et*Z/ct.data.BYTES_PER_ELEMENT,(et+1)*Z/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,ct.width,ct.height,1,Rt,zt,St)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Rt,zt,ct.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,kt,ct.width,ct.height,ct.depth,0,Rt,zt,ct.data);else if(b.isData3DTexture)jt?(fe&&e.texStorage3D(s.TEXTURE_3D,vt,kt,ct.width,ct.height,ct.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Rt,zt,ct.data)):e.texImage3D(s.TEXTURE_3D,0,kt,ct.width,ct.height,ct.depth,0,Rt,zt,ct.data);else if(b.isFramebufferTexture){if(fe)if(jt)e.texStorage2D(s.TEXTURE_2D,vt,kt,ct.width,ct.height);else{let Z=ct.width,et=ct.height;for(let St=0;St<vt;St++)e.texImage2D(s.TEXTURE_2D,St,kt,Z,et,0,Rt,zt,null),Z>>=1,et>>=1}}else if(Qt.length>0){if(jt&&fe){const Z=Mt(Qt[0]);e.texStorage2D(s.TEXTURE_2D,vt,kt,Z.width,Z.height)}for(let Z=0,et=Qt.length;Z<et;Z++)Ct=Qt[Z],jt?N&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Rt,zt,Ct):e.texImage2D(s.TEXTURE_2D,Z,kt,Rt,zt,Ct);b.generateMipmaps=!1}else if(jt){if(fe){const Z=Mt(ct);e.texStorage2D(s.TEXTURE_2D,vt,kt,Z.width,Z.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Rt,zt,ct)}else e.texImage2D(s.TEXTURE_2D,0,kt,Rt,zt,ct);m(b)&&p(J),Dt.__version=K.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function dt(L,b,G){if(b.image.length!==6)return;const J=Kt(L,b),it=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+G);const K=n.get(it);if(it.version!==K.__version||J===!0){e.activeTexture(s.TEXTURE0+G);const Dt=ee.getPrimaries(ee.workingColorSpace),mt=b.colorSpace===Vn?null:ee.getPrimaries(b.colorSpace),yt=b.colorSpace===Vn||Dt===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Jt=b.isCompressedTexture||b.image[0].isCompressedTexture,ct=b.image[0]&&b.image[0].isDataTexture,Rt=[];for(let et=0;et<6;et++)!Jt&&!ct?Rt[et]=_(b.image[et],!0,i.maxCubemapSize):Rt[et]=ct?b.image[et].image:b.image[et],Rt[et]=Bt(b,Rt[et]);const zt=Rt[0],kt=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type),Qt=x(b.internalFormat,kt,Ct,b.colorSpace),jt=b.isVideoTexture!==!0,fe=K.__version===void 0||J===!0,N=it.dataReady;let vt=C(b,zt);Vt(s.TEXTURE_CUBE_MAP,b);let Z;if(Jt){jt&&fe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Qt,zt.width,zt.height);for(let et=0;et<6;et++){Z=Rt[et].mipmaps;for(let St=0;St<Z.length;St++){const wt=Z[St];b.format!==fn?kt!==null?jt?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,wt.width,wt.height,kt,wt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,Qt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,wt.width,wt.height,kt,Ct,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,Qt,wt.width,wt.height,0,kt,Ct,wt.data)}}}else{if(Z=b.mipmaps,jt&&fe){Z.length>0&&vt++;const et=Mt(Rt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Qt,et.width,et.height)}for(let et=0;et<6;et++)if(ct){jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Rt[et].width,Rt[et].height,kt,Ct,Rt[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qt,Rt[et].width,Rt[et].height,0,kt,Ct,Rt[et].data);for(let St=0;St<Z.length;St++){const Xt=Z[St].image[et].image;jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,Xt.width,Xt.height,kt,Ct,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,Qt,Xt.width,Xt.height,0,kt,Ct,Xt.data)}}else{jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,kt,Ct,Rt[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qt,kt,Ct,Rt[et]);for(let St=0;St<Z.length;St++){const wt=Z[St];jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,kt,Ct,wt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,Qt,kt,Ct,wt.image[et])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),K.__version=it.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function At(L,b,G,J,it,K){const Dt=r.convert(G.format,G.colorSpace),mt=r.convert(G.type),yt=x(G.internalFormat,Dt,mt,G.colorSpace),Jt=n.get(b),ct=n.get(G);if(ct.__renderTarget=b,!Jt.__hasExternalTextures){const Rt=Math.max(1,b.width>>K),zt=Math.max(1,b.height>>K);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,K,yt,Rt,zt,b.depth,0,Dt,mt,null):e.texImage2D(it,K,yt,Rt,zt,0,Dt,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),bt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,it,ct.__webglTexture,0,ot(b)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,it,ct.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $(L,b,G){if(s.bindRenderbuffer(s.RENDERBUFFER,L),b.depthBuffer){const J=b.depthTexture,it=J&&J.isDepthTexture?J.type:null,K=v(b.stencilBuffer,it),Dt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=ot(b);bt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,K,b.width,b.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,K,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,K,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,L)}else{const J=b.textures;for(let it=0;it<J.length;it++){const K=J[it],Dt=r.convert(K.format,K.colorSpace),mt=r.convert(K.type),yt=x(K.internalFormat,Dt,mt,K.colorSpace),Jt=ot(b);G&&bt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt,yt,b.width,b.height):bt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Jt,yt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,yt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const it=J.__webglTexture,K=ot(b);if(b.depthTexture.format===zi)bt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(b.depthTexture.format===qi)bt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ut(L){const b=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",it)};J.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=J}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ht(b.__webglFramebuffer,L)}else if(G){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=s.createRenderbuffer(),$(b.__webglDepthbuffer[J],L,!1);else{const it=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,K)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),$(b.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,it)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function _t(L,b,G){const J=n.get(L);b!==void 0&&At(J.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ut(L)}function Zt(L){const b=L.texture,G=n.get(L),J=n.get(b);L.addEventListener("dispose",A);const it=L.textures,K=L.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=b.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let yt=0;yt<b.mipmaps.length;yt++)G.__webglFramebuffer[mt][yt]=s.createFramebuffer()}else G.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<b.mipmaps.length;mt++)G.__webglFramebuffer[mt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let mt=0,yt=it.length;mt<yt;mt++){const Jt=n.get(it[mt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&bt(L)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){const yt=it[mt];G.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);const Jt=r.convert(yt.format,yt.colorSpace),ct=r.convert(yt.type),Rt=x(yt.internalFormat,Jt,ct,yt.colorSpace,L.isXRRenderTarget===!0),zt=ot(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,Rt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),$(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,b);for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)At(G.__webglFramebuffer[mt][yt],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,yt);else At(G.__webglFramebuffer[mt],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let mt=0,yt=it.length;mt<yt;mt++){const Jt=it[mt],ct=n.get(Jt);e.bindTexture(s.TEXTURE_2D,ct.__webglTexture),Vt(s.TEXTURE_2D,Jt),At(G.__webglFramebuffer,L,Jt,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,0),m(Jt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,J.__webglTexture),Vt(mt,b),b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)At(G.__webglFramebuffer[yt],L,b,s.COLOR_ATTACHMENT0,mt,yt);else At(G.__webglFramebuffer,L,b,s.COLOR_ATTACHMENT0,mt,0);m(b)&&p(mt),e.unbindTexture()}L.depthBuffer&&Ut(L)}function st(L){const b=L.textures;for(let G=0,J=b.length;G<J;G++){const it=b[G];if(m(it)){const K=w(L),Dt=n.get(it).__webglTexture;e.bindTexture(K,Dt),p(K),e.unbindTexture()}}}const nt=[],I=[];function Lt(L){if(L.samples>0){if(bt(L)===!1){const b=L.textures,G=L.width,J=L.height;let it=s.COLOR_BUFFER_BIT;const K=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(L),mt=b.length>1;if(mt)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[yt]);const Jt=n.get(b[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Jt,0)}s.blitFramebuffer(0,0,G,J,0,0,G,J,it,s.NEAREST),l===!0&&(nt.length=0,I.length=0,nt.push(s.COLOR_ATTACHMENT0+yt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(nt.push(K),I.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[yt]);const Jt=n.get(b[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,Jt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const b=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ot(L){return Math.min(i.maxSamples,L.samples)}function bt(L){const b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ut(L){const b=o.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Bt(L,b){const G=L.colorSpace,J=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Zi&&G!==Vn&&(ee.getTransfer(G)===le?(J!==fn||it!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Mt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=Y,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=_t,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=At,this.useMultisampledRTT=bt}function X0(s,t){function e(n,i=Vn){let r;const o=ee.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===la)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ca)return s.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===lc)return s.BYTE;if(n===cc)return s.SHORT;if(n===Ms)return s.UNSIGNED_SHORT;if(n===aa)return s.INT;if(n===ai)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===xn)return s.HALF_FLOAT;if(n===uc)return s.ALPHA;if(n===dc)return s.RGB;if(n===fn)return s.RGBA;if(n===fc)return s.LUMINANCE;if(n===pc)return s.LUMINANCE_ALPHA;if(n===zi)return s.DEPTH_COMPONENT;if(n===qi)return s.DEPTH_STENCIL;if(n===ha)return s.RED;if(n===ua)return s.RED_INTEGER;if(n===mc)return s.RG;if(n===da)return s.RG_INTEGER;if(n===fa)return s.RGBA_INTEGER;if(n===or||n===ar||n===lr||n===cr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===bo||n===Eo||n===To)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ao||n===Ro||n===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ao||n===Ro)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Co)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Po||n===Lo||n===Do||n===Io||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Go||n===Ho||n===Vo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hr||n===Wo||n===Xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hr)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===Yo||n===qo||n===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q0=`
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

}`;class Z0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ke,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Re({vertexShader:Y0,fragmentShader:q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new E(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class j0 extends hi{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const _=new Z0,m=e.getContextAttributes();let p=null,w=null;const x=[],v=[],C=new tt;let y=null;const A=new Ke;A.viewport=new ue;const D=new Ke;D.viewport=new ue;const S=[A,D],M=new dd;let R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let dt=x[Q];return dt===void 0&&(dt=new Zr,x[Q]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Q){let dt=x[Q];return dt===void 0&&(dt=new Zr,x[Q]=dt),dt.getGripSpace()},this.getHand=function(Q){let dt=x[Q];return dt===void 0&&(dt=new Zr,x[Q]=dt),dt.getHandSpace()};function U(Q){const dt=v.indexOf(Q.inputSource);if(dt===-1)return;const At=x[dt];At!==void 0&&(At.update(Q.inputSource,Q.frame,c||o),At.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",q);for(let Q=0;Q<x.length;Q++){const dt=v[Q];dt!==null&&(v[Q]=null,x[Q].disconnect(dt))}R=null,F=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,w=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",B),i.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,$=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=m.stencil?qi:zi,$=m.stencil?Yi:ai);const Ut={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Ut),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new on(f.textureWidth,f.textureHeight,{format:fn,type:Un,depthTexture:new Pc(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const At={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,At),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new on(d.framebufferWidth,d.framebufferHeight,{format:fn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(Q){for(let dt=0;dt<Q.removed.length;dt++){const At=Q.removed[dt],$=v.indexOf(At);$>=0&&(v[$]=null,x[$].disconnect(At))}for(let dt=0;dt<Q.added.length;dt++){const At=Q.added[dt];let $=v.indexOf(At);if($===-1){for(let Ut=0;Ut<x.length;Ut++)if(Ut>=v.length){v.push(At),$=Ut;break}else if(v[Ut]===null){v[Ut]=At,$=Ut;break}if($===-1)break}const ht=x[$];ht&&ht.connect(At)}}const Y=new P,j=new P;function W(Q,dt,At){Y.setFromMatrixPosition(dt.matrixWorld),j.setFromMatrixPosition(At.matrixWorld);const $=Y.distanceTo(j),ht=dt.projectionMatrix.elements,Ut=At.projectionMatrix.elements,_t=ht[14]/(ht[10]-1),Zt=ht[14]/(ht[10]+1),st=(ht[9]+1)/ht[5],nt=(ht[9]-1)/ht[5],I=(ht[8]-1)/ht[0],Lt=(Ut[8]+1)/Ut[0],ot=_t*I,bt=_t*Lt,ut=$/(-I+Lt),Bt=ut*-I;if(dt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Bt),Q.translateZ(ut),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ht[10]===-1)Q.projectionMatrix.copy(dt.projectionMatrix),Q.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{const Mt=_t+ut,L=Zt+ut,b=ot-Bt,G=bt+($-Bt),J=st*Zt/L*Mt,it=nt*Zt/L*Mt;Q.projectionMatrix.makePerspective(b,G,J,it,Mt,L),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function lt(Q,dt){dt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(dt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let dt=Q.near,At=Q.far;_.texture!==null&&(_.depthNear>0&&(dt=_.depthNear),_.depthFar>0&&(At=_.depthFar)),M.near=D.near=A.near=dt,M.far=D.far=A.far=At,(R!==M.near||F!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,F=M.far),A.layers.mask=Q.layers.mask|2,D.layers.mask=Q.layers.mask|4,M.layers.mask=A.layers.mask|D.layers.mask;const $=Q.parent,ht=M.cameras;lt(M,$);for(let Ut=0;Ut<ht.length;Ut++)lt(ht[Ut],$);ht.length===2?W(M,A,D):M.projectionMatrix.copy(A.projectionMatrix),ft(Q,M,$)};function ft(Q,dt,At){At===null?Q.matrix.copy(dt.matrixWorld):(Q.matrix.copy(At.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(dt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(dt.projectionMatrix),Q.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ws*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let Tt=null;function Vt(Q,dt){if(h=dt.getViewerPose(c||o),g=dt,h!==null){const At=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let $=!1;At.length!==M.cameras.length&&(M.cameras.length=0,$=!0);for(let _t=0;_t<At.length;_t++){const Zt=At[_t];let st=null;if(d!==null)st=d.getViewport(Zt);else{const I=u.getViewSubImage(f,Zt);st=I.viewport,_t===0&&(t.setRenderTargetTextures(w,I.colorTexture,f.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(w))}let nt=S[_t];nt===void 0&&(nt=new Ke,nt.layers.enable(_t),nt.viewport=new ue,S[_t]=nt),nt.matrix.fromArray(Zt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Zt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(st.x,st.y,st.width,st.height),_t===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),$===!0&&M.cameras.push(nt)}const ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const _t=u.getDepthInformation(At[0]);_t&&_t.isValid&&_t.texture&&_.init(t,_t,i.renderState)}}for(let At=0;At<x.length;At++){const $=v[At],ht=x[At];$!==null&&ht!==void 0&&ht.update($,dt,c||o)}Tt&&Tt(Q,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}const Kt=new zc;Kt.setAnimationLoop(Vt),this.setAnimationLoop=function(Q){Tt=Q},this.dispose=function(){}}}const ti=new Sn,$0=new oe;function J0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,w,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),x=w.envMap,v=w.envMapRotation;x&&(m.envMap.value=x,ti.copy(v),ti.x*=-1,ti.y*=-1,ti.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),m.envMapRotation.value.setFromMatrix4($0.makeRotationFromEuler(ti)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function K0(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const v=x.program;n.uniformBlockBinding(w,v)}function c(w,x){let v=i[w.id];v===void 0&&(g(w),v=h(w),i[w.id]=v,w.addEventListener("dispose",m));const C=x.program;n.updateUBOMapping(w,C);const y=t.render.frame;r[w.id]!==y&&(f(w),r[w.id]=y)}function h(w){const x=u();w.__bindingPointIndex=x;const v=s.createBuffer(),C=w.__size,y=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,C,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const x=i[w.id],v=w.uniforms,C=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let y=0,A=v.length;y<A;y++){const D=Array.isArray(v[y])?v[y]:[v[y]];for(let S=0,M=D.length;S<M;S++){const R=D[S];if(d(R,y,S,C)===!0){const F=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let B=0;for(let q=0;q<U.length;q++){const Y=U[q],j=_(Y);typeof Y=="number"||typeof Y=="boolean"?(R.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,F+B,R.__data)):Y.isMatrix3?(R.__data[0]=Y.elements[0],R.__data[1]=Y.elements[1],R.__data[2]=Y.elements[2],R.__data[3]=0,R.__data[4]=Y.elements[3],R.__data[5]=Y.elements[4],R.__data[6]=Y.elements[5],R.__data[7]=0,R.__data[8]=Y.elements[6],R.__data[9]=Y.elements[7],R.__data[10]=Y.elements[8],R.__data[11]=0):(Y.toArray(R.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(w,x,v,C){const y=w.value,A=x+"_"+v;if(C[A]===void 0)return typeof y=="number"||typeof y=="boolean"?C[A]=y:C[A]=y.clone(),!0;{const D=C[A];if(typeof y=="number"||typeof y=="boolean"){if(D!==y)return C[A]=y,!0}else if(D.equals(y)===!1)return D.copy(y),!0}return!1}function g(w){const x=w.uniforms;let v=0;const C=16;for(let A=0,D=x.length;A<D;A++){const S=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,R=S.length;M<R;M++){const F=S[M],U=Array.isArray(F.value)?F.value:[F.value];for(let B=0,q=U.length;B<q;B++){const Y=U[B],j=_(Y),W=v%C,lt=W%j.boundary,ft=W+lt;v+=lt,ft!==0&&C-ft<j.storage&&(v+=C-ft),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=j.storage}}}const y=v%C;return y>0&&(v+=C-y),w.__size=v,w.__cache={},this}function _(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){const x=w.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const w in i)s.deleteBuffer(i[w]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class Q0{constructor(t={}){const{canvas:e=qh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=Wn,this.toneMappingExposure=1;const v=this;let C=!1,y=0,A=0,D=null,S=-1,M=null;const R=new ue,F=new ue;let U=null;const B=new rt(0);let q=0,Y=e.width,j=e.height,W=1,lt=null,ft=null;const Tt=new ue(0,0,Y,j),Vt=new ue(0,0,Y,j);let Kt=!1;const Q=new va;let dt=!1,At=!1;this.transmissionResolutionScale=1;const $=new oe,ht=new oe,Ut=new P,_t=new ue,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function nt(){return D===null?W:1}let I=n;function Lt(T,O){return e.getContext(T,O)}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ra}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",wt,!1),I===null){const O="webgl2";if(I=Lt(O,T),I===null)throw Lt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ot,bt,ut,Bt,Mt,L,b,G,J,it,K,Dt,mt,yt,Jt,ct,Rt,zt,kt,Ct,Qt,jt,fe,N;function vt(){ot=new cm(I),ot.init(),jt=new X0(I,ot),bt=new nm(I,ot,t,jt),ut=new V0(I,ot),bt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Bt=new dm(I),Mt=new P0,L=new W0(I,ot,ut,Mt,bt,jt,Bt),b=new sm(v),G=new lm(v),J=new _d(I),fe=new tm(I,J),it=new hm(I,J,Bt,fe),K=new pm(I,it,J,Bt),kt=new fm(I,bt,L),ct=new im(Mt),Dt=new C0(v,b,G,ot,bt,fe,ct),mt=new J0(v,Mt),yt=new D0,Jt=new B0(ot),zt=new Qp(v,b,G,ut,K,d,l),Rt=new G0(v,K,bt),N=new K0(I,Bt,bt,ut),Ct=new em(I,ot,Bt),Qt=new um(I,ot,Bt),Bt.programs=Dt.programs,v.capabilities=bt,v.extensions=ot,v.properties=Mt,v.renderLists=yt,v.shadowMap=Rt,v.state=ut,v.info=Bt}vt();const Z=new j0(v,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(Y,j,!1))},this.getSize=function(T){return T.set(Y,j)},this.setSize=function(T,O,V=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,j=O,e.width=Math.floor(T*W),e.height=Math.floor(O*W),V===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Y*W,j*W).floor()},this.setDrawingBufferSize=function(T,O,V){Y=T,j=O,W=V,e.width=Math.floor(T*V),e.height=Math.floor(O*V),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(Tt)},this.setViewport=function(T,O,V,X){T.isVector4?Tt.set(T.x,T.y,T.z,T.w):Tt.set(T,O,V,X),ut.viewport(R.copy(Tt).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Vt)},this.setScissor=function(T,O,V,X){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,O,V,X),ut.scissor(F.copy(Vt).multiplyScalar(W).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(T){ut.setScissorTest(Kt=T)},this.setOpaqueSort=function(T){lt=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,V=!0){let X=0;if(T){let z=!1;if(D!==null){const at=D.texture.format;z=at===fa||at===da||at===ua}if(z){const at=D.texture.type,xt=at===Un||at===ai||at===Ms||at===Yi||at===la||at===ca,Et=zt.getClearColor(),Pt=zt.getClearAlpha(),Gt=Et.r,Wt=Et.g,Nt=Et.b;xt?(g[0]=Gt,g[1]=Wt,g[2]=Nt,g[3]=Pt,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Gt,_[1]=Wt,_[2]=Nt,_[3]=Pt,I.clearBufferiv(I.COLOR,0,_))}else X|=I.COLOR_BUFFER_BIT}O&&(X|=I.DEPTH_BUFFER_BIT),V&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),zt.dispose(),yt.dispose(),Jt.dispose(),Mt.dispose(),b.dispose(),G.dispose(),K.dispose(),fe.dispose(),N.dispose(),Dt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ra),Z.removeEventListener("sessionend",Ca),qn.stop()};function et(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const T=Bt.autoReset,O=Rt.enabled,V=Rt.autoUpdate,X=Rt.needsUpdate,z=Rt.type;vt(),Bt.autoReset=T,Rt.enabled=O,Rt.autoUpdate=V,Rt.needsUpdate=X,Rt.type=z}function wt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xt(T){const O=T.target;O.removeEventListener("dispose",Xt),xe(O)}function xe(T){Fe(T),Mt.remove(T)}function Fe(T){const O=Mt.get(T).programs;O!==void 0&&(O.forEach(function(V){Dt.releaseProgram(V)}),T.isShaderMaterial&&Dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,V,X,z,at){O===null&&(O=Zt);const xt=z.isMesh&&z.matrixWorld.determinant()<0,Et=Yc(T,O,V,X,z);ut.setMaterial(X,xt);let Pt=V.index,Gt=1;if(X.wireframe===!0){if(Pt=it.getWireframeAttribute(V),Pt===void 0)return;Gt=2}const Wt=V.drawRange,Nt=V.attributes.position;let te=Wt.start*Gt,se=(Wt.start+Wt.count)*Gt;at!==null&&(te=Math.max(te,at.start*Gt),se=Math.min(se,(at.start+at.count)*Gt)),Pt!==null?(te=Math.max(te,0),se=Math.min(se,Pt.count)):Nt!=null&&(te=Math.max(te,0),se=Math.min(se,Nt.count));const ye=se-te;if(ye<0||ye===1/0)return;fe.setup(z,X,Et,V,Pt);let Me,ne=Ct;if(Pt!==null&&(Me=J.get(Pt),ne=Qt,ne.setIndex(Me)),z.isMesh)X.wireframe===!0?(ut.setLineWidth(X.wireframeLinewidth*nt()),ne.setMode(I.LINES)):ne.setMode(I.TRIANGLES);else if(z.isLine){let Ot=X.linewidth;Ot===void 0&&(Ot=1),ut.setLineWidth(Ot*nt()),z.isLineSegments?ne.setMode(I.LINES):z.isLineLoop?ne.setMode(I.LINE_LOOP):ne.setMode(I.LINE_STRIP)}else z.isPoints?ne.setMode(I.POINTS):z.isSprite&&ne.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ei("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))ne.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ot=z._multiDrawStarts,Ne=z._multiDrawCounts,re=z._multiDrawCount,ln=Pt?J.get(Pt).bytesPerElement:1,fi=Mt.get(X).currentProgram.getUniforms();for(let Ze=0;Ze<re;Ze++)fi.setValue(I,"_gl_DrawID",Ze),ne.render(Ot[Ze]/ln,Ne[Ze])}else if(z.isInstancedMesh)ne.renderInstances(te,ye,z.count);else if(V.isInstancedBufferGeometry){const Ot=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ne=Math.min(V.instanceCount,Ot);ne.renderInstances(te,ye,Ne)}else ne.render(te,ye)};function ae(T,O,V){T.transparent===!0&&T.side===_e&&T.forceSinglePass===!1?(T.side=We,T.needsUpdate=!0,Rs(T,O,V),T.side=Xn,T.needsUpdate=!0,Rs(T,O,V),T.side=_e):Rs(T,O,V)}this.compile=function(T,O,V=null){V===null&&(V=T),p=Jt.get(V),p.init(O),x.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==V&&T.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const X=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const at=z.material;if(at)if(Array.isArray(at))for(let xt=0;xt<at.length;xt++){const Et=at[xt];ae(Et,V,z),X.add(Et)}else ae(at,V,z),X.add(at)}),p=x.pop(),X},this.compileAsync=function(T,O,V=null){const X=this.compile(T,O,V);return new Promise(z=>{function at(){if(X.forEach(function(xt){Mt.get(xt).currentProgram.isReady()&&X.delete(xt)}),X.size===0){z(T);return}setTimeout(at,10)}ot.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let an=null;function bn(T){an&&an(T)}function Ra(){qn.stop()}function Ca(){qn.start()}const qn=new zc;qn.setAnimationLoop(bn),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(T){an=T,Z.setAnimationLoop(T),T===null?qn.stop():qn.start()},Z.addEventListener("sessionstart",Ra),Z.addEventListener("sessionend",Ca),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,O,D),p=Jt.get(T,x.length),p.init(O),x.push(p),ht.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Q.setFromProjectionMatrix(ht),At=this.localClippingEnabled,dt=ct.init(this.clippingPlanes,At),m=yt.get(T,w.length),m.init(),w.push(m),Z.enabled===!0&&Z.isPresenting===!0){const at=v.xr.getDepthSensingMesh();at!==null&&Tr(at,O,-1/0,v.sortObjects)}Tr(T,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(lt,ft),st=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,st&&zt.addToRenderList(m,T),this.info.render.frame++,dt===!0&&ct.beginShadows();const V=p.state.shadowsArray;Rt.render(V,T,O),dt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,z=m.transmissive;if(p.setupLights(),O.isArrayCamera){const at=O.cameras;if(z.length>0)for(let xt=0,Et=at.length;xt<Et;xt++){const Pt=at[xt];La(X,z,T,Pt)}st&&zt.render(T);for(let xt=0,Et=at.length;xt<Et;xt++){const Pt=at[xt];Pa(m,T,Pt,Pt.viewport)}}else z.length>0&&La(X,z,T,O),st&&zt.render(T),Pa(m,T,O);D!==null&&A===0&&(L.updateMultisampleRenderTarget(D),L.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(v,T,O),fe.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],dt===!0&&ct.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Tr(T,O,V,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Q.intersectsSprite(T)){X&&_t.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ht);const xt=K.update(T),Et=T.material;Et.visible&&m.push(T,xt,Et,V,_t.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Q.intersectsObject(T))){const xt=K.update(T),Et=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_t.copy(T.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),_t.copy(xt.boundingSphere.center)),_t.applyMatrix4(T.matrixWorld).applyMatrix4(ht)),Array.isArray(Et)){const Pt=xt.groups;for(let Gt=0,Wt=Pt.length;Gt<Wt;Gt++){const Nt=Pt[Gt],te=Et[Nt.materialIndex];te&&te.visible&&m.push(T,xt,te,V,_t.z,Nt)}}else Et.visible&&m.push(T,xt,Et,V,_t.z,null)}}const at=T.children;for(let xt=0,Et=at.length;xt<Et;xt++)Tr(at[xt],O,V,X)}function Pa(T,O,V,X){const z=T.opaque,at=T.transmissive,xt=T.transparent;p.setupLightsView(V),dt===!0&&ct.setGlobalState(v.clippingPlanes,V),X&&ut.viewport(R.copy(X)),z.length>0&&As(z,O,V),at.length>0&&As(at,O,V),xt.length>0&&As(xt,O,V),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function La(T,O,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new on(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?xn:Un,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const at=p.state.transmissionRenderTarget[X.id],xt=X.viewport||R;at.setSize(xt.z*v.transmissionResolutionScale,xt.w*v.transmissionResolutionScale);const Et=v.getRenderTarget();v.setRenderTarget(at),v.getClearColor(B),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),st&&zt.render(V);const Pt=v.toneMapping;v.toneMapping=Wn;const Gt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),dt===!0&&ct.setGlobalState(v.clippingPlanes,X),As(T,V,X),L.updateMultisampleRenderTarget(at),L.updateRenderTargetMipmap(at),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Nt=0,te=O.length;Nt<te;Nt++){const se=O[Nt],ye=se.object,Me=se.geometry,ne=se.material,Ot=se.group;if(ne.side===_e&&ye.layers.test(X.layers)){const Ne=ne.side;ne.side=We,ne.needsUpdate=!0,Da(ye,V,X,Me,ne,Ot),ne.side=Ne,ne.needsUpdate=!0,Wt=!0}}Wt===!0&&(L.updateMultisampleRenderTarget(at),L.updateRenderTargetMipmap(at))}v.setRenderTarget(Et),v.setClearColor(B,q),Gt!==void 0&&(X.viewport=Gt),v.toneMapping=Pt}function As(T,O,V){const X=O.isScene===!0?O.overrideMaterial:null;for(let z=0,at=T.length;z<at;z++){const xt=T[z],Et=xt.object,Pt=xt.geometry,Gt=X===null?xt.material:X,Wt=xt.group;Et.layers.test(V.layers)&&Da(Et,O,V,Pt,Gt,Wt)}}function Da(T,O,V,X,z,at){T.onBeforeRender(v,O,V,X,z,at),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(v,O,V,X,T,at),z.transparent===!0&&z.side===_e&&z.forceSinglePass===!1?(z.side=We,z.needsUpdate=!0,v.renderBufferDirect(V,O,X,z,T,at),z.side=Xn,z.needsUpdate=!0,v.renderBufferDirect(V,O,X,z,T,at),z.side=_e):v.renderBufferDirect(V,O,X,z,T,at),T.onAfterRender(v,O,V,X,z,at)}function Rs(T,O,V){O.isScene!==!0&&(O=Zt);const X=Mt.get(T),z=p.state.lights,at=p.state.shadowsArray,xt=z.state.version,Et=Dt.getParameters(T,z.state,at,O,V),Pt=Dt.getProgramCacheKey(Et);let Gt=X.programs;X.environment=T.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(T.isMeshStandardMaterial?G:b).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",Xt),Gt=new Map,X.programs=Gt);let Wt=Gt.get(Pt);if(Wt!==void 0){if(X.currentProgram===Wt&&X.lightsStateVersion===xt)return Ua(T,Et),Wt}else Et.uniforms=Dt.getUniforms(T),T.onBeforeCompile(Et,v),Wt=Dt.acquireProgram(Et,Pt),Gt.set(Pt,Wt),X.uniforms=Et.uniforms;const Nt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=ct.uniform),Ua(T,Et),X.needsLights=Zc(T),X.lightsStateVersion=xt,X.needsLights&&(Nt.ambientLightColor.value=z.state.ambient,Nt.lightProbe.value=z.state.probe,Nt.directionalLights.value=z.state.directional,Nt.directionalLightShadows.value=z.state.directionalShadow,Nt.spotLights.value=z.state.spot,Nt.spotLightShadows.value=z.state.spotShadow,Nt.rectAreaLights.value=z.state.rectArea,Nt.ltc_1.value=z.state.rectAreaLTC1,Nt.ltc_2.value=z.state.rectAreaLTC2,Nt.pointLights.value=z.state.point,Nt.pointLightShadows.value=z.state.pointShadow,Nt.hemisphereLights.value=z.state.hemi,Nt.directionalShadowMap.value=z.state.directionalShadowMap,Nt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Nt.spotShadowMap.value=z.state.spotShadowMap,Nt.spotLightMatrix.value=z.state.spotLightMatrix,Nt.spotLightMap.value=z.state.spotLightMap,Nt.pointShadowMap.value=z.state.pointShadowMap,Nt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Wt,X.uniformsList=null,Wt}function Ia(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=ur.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Ua(T,O){const V=Mt.get(T);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Yc(T,O,V,X,z){O.isScene!==!0&&(O=Zt),L.resetTextureUnits();const at=O.fog,xt=X.isMeshStandardMaterial?O.environment:null,Et=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Zi,Pt=(X.isMeshStandardMaterial?G:b).get(X.envMap||xt),Gt=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Wt=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!V.morphAttributes.position,te=!!V.morphAttributes.normal,se=!!V.morphAttributes.color;let ye=Wn;X.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ye=v.toneMapping);const Me=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ne=Me!==void 0?Me.length:0,Ot=Mt.get(X),Ne=p.state.lights;if(dt===!0&&(At===!0||T!==M)){const Ge=T===M&&X.id===S;ct.setState(X,T,Ge)}let re=!1;X.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Ne.state.version||Ot.outputColorSpace!==Et||z.isBatchedMesh&&Ot.batching===!1||!z.isBatchedMesh&&Ot.batching===!0||z.isBatchedMesh&&Ot.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ot.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ot.instancing===!1||!z.isInstancedMesh&&Ot.instancing===!0||z.isSkinnedMesh&&Ot.skinning===!1||!z.isSkinnedMesh&&Ot.skinning===!0||z.isInstancedMesh&&Ot.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ot.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ot.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ot.instancingMorph===!1&&z.morphTexture!==null||Ot.envMap!==Pt||X.fog===!0&&Ot.fog!==at||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ct.numPlanes||Ot.numIntersection!==ct.numIntersection)||Ot.vertexAlphas!==Gt||Ot.vertexTangents!==Wt||Ot.morphTargets!==Nt||Ot.morphNormals!==te||Ot.morphColors!==se||Ot.toneMapping!==ye||Ot.morphTargetsCount!==ne)&&(re=!0):(re=!0,Ot.__version=X.version);let ln=Ot.currentProgram;re===!0&&(ln=Rs(X,O,z));let fi=!1,Ze=!1,es=!1;const me=ln.getUniforms(),en=Ot.uniforms;if(ut.useProgram(ln.program)&&(fi=!0,Ze=!0,es=!0),X.id!==S&&(S=X.id,Ze=!0),fi||M!==T){ut.buffers.depth.getReversed()?($.copy(T.projectionMatrix),jh($),$h($),me.setValue(I,"projectionMatrix",$)):me.setValue(I,"projectionMatrix",T.projectionMatrix),me.setValue(I,"viewMatrix",T.matrixWorldInverse);const Xe=me.map.cameraPosition;Xe!==void 0&&Xe.setValue(I,Ut.setFromMatrixPosition(T.matrixWorld)),bt.logarithmicDepthBuffer&&me.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&me.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Ze=!0,es=!0)}if(z.isSkinnedMesh){me.setOptional(I,z,"bindMatrix"),me.setOptional(I,z,"bindMatrixInverse");const Ge=z.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),me.setValue(I,"boneTexture",Ge.boneTexture,L))}z.isBatchedMesh&&(me.setOptional(I,z,"batchingTexture"),me.setValue(I,"batchingTexture",z._matricesTexture,L),me.setOptional(I,z,"batchingIdTexture"),me.setValue(I,"batchingIdTexture",z._indirectTexture,L),me.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&me.setValue(I,"batchingColorTexture",z._colorsTexture,L));const nn=V.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&kt.update(z,V,ln),(Ze||Ot.receiveShadow!==z.receiveShadow)&&(Ot.receiveShadow=z.receiveShadow,me.setValue(I,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(en.envMap.value=Pt,en.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(en.envMapIntensity.value=O.environmentIntensity),Ze&&(me.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&qc(en,es),at&&X.fog===!0&&mt.refreshFogUniforms(en,at),mt.refreshMaterialUniforms(en,X,W,j,p.state.transmissionRenderTarget[T.id]),ur.upload(I,Ia(Ot),en,L)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ur.upload(I,Ia(Ot),en,L),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&me.setValue(I,"center",z.center),me.setValue(I,"modelViewMatrix",z.modelViewMatrix),me.setValue(I,"normalMatrix",z.normalMatrix),me.setValue(I,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ge=X.uniformsGroups;for(let Xe=0,Ar=Ge.length;Xe<Ar;Xe++){const Zn=Ge[Xe];N.update(Zn,ln),N.bind(Zn,ln)}}return ln}function qc(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Zc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,O,V){Mt.get(T.texture).__webglTexture=O,Mt.get(T.depthTexture).__webglTexture=V;const X=Mt.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){const V=Mt.get(T);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0};const jc=I.createFramebuffer();this.setRenderTarget=function(T,O=0,V=0){D=T,y=O,A=V;let X=!0,z=null,at=!1,xt=!1;if(T){const Pt=Mt.get(T);if(Pt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Pt.__webglFramebuffer===void 0)L.setupRenderTarget(T);else if(Pt.__hasExternalTextures)L.rebindTextures(T,Mt.get(T.texture).__webglTexture,Mt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Nt=T.depthTexture;if(Pt.__boundDepthTexture!==Nt){if(Nt!==null&&Mt.has(Nt)&&(T.width!==Nt.image.width||T.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(T)}}const Gt=T.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(xt=!0);const Wt=Mt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[O])?z=Wt[O][V]:z=Wt[O],at=!0):T.samples>0&&L.useMultisampledRTT(T)===!1?z=Mt.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?z=Wt[V]:z=Wt,R.copy(T.viewport),F.copy(T.scissor),U=T.scissorTest}else R.copy(Tt).multiplyScalar(W).floor(),F.copy(Vt).multiplyScalar(W).floor(),U=Kt;if(V!==0&&(z=jc),ut.bindFramebuffer(I.FRAMEBUFFER,z)&&X&&ut.drawBuffers(T,z),ut.viewport(R),ut.scissor(F),ut.setScissorTest(U),at){const Pt=Mt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pt.__webglTexture,V)}else if(xt){const Pt=Mt.get(T.texture),Gt=O;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.__webglTexture,V,Gt)}else if(T!==null&&V!==0){const Pt=Mt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pt.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(T,O,V,X,z,at,xt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Et){ut.bindFramebuffer(I.FRAMEBUFFER,Et);try{const Pt=T.texture,Gt=Pt.format,Wt=Pt.type;if(!bt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&V>=0&&V<=T.height-z&&I.readPixels(O,V,X,z,jt.convert(Gt),jt.convert(Wt),at)}finally{const Pt=D!==null?Mt.get(D).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(T,O,V,X,z,at,xt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Et){const Pt=T.texture,Gt=Pt.format,Wt=Pt.type;if(!bt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-X&&V>=0&&V<=T.height-z){ut.bindFramebuffer(I.FRAMEBUFFER,Et);const Nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Nt),I.bufferData(I.PIXEL_PACK_BUFFER,at.byteLength,I.STREAM_READ),I.readPixels(O,V,X,z,jt.convert(Gt),jt.convert(Wt),0);const te=D!==null?Mt.get(D).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,te);const se=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Zh(I,se,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,at),I.deleteBuffer(Nt),I.deleteSync(se),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,V=0){T.isTexture!==!0&&(ei("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);const X=Math.pow(2,-V),z=Math.floor(T.image.width*X),at=Math.floor(T.image.height*X),xt=O!==null?O.x:0,Et=O!==null?O.y:0;L.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,xt,Et,z,at),ut.unbindTexture()};const $c=I.createFramebuffer(),Jc=I.createFramebuffer();this.copyTextureToTexture=function(T,O,V=null,X=null,z=0,at=null){T.isTexture!==!0&&(ei("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],O=arguments[2],at=arguments[3]||0,V=null),at===null&&(z!==0?(ei("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=z,z=0):at=0);let xt,Et,Pt,Gt,Wt,Nt,te,se,ye;const Me=T.isCompressedTexture?T.mipmaps[at]:T.image;if(V!==null)xt=V.max.x-V.min.x,Et=V.max.y-V.min.y,Pt=V.isBox3?V.max.z-V.min.z:1,Gt=V.min.x,Wt=V.min.y,Nt=V.isBox3?V.min.z:0;else{const nn=Math.pow(2,-z);xt=Math.floor(Me.width*nn),Et=Math.floor(Me.height*nn),T.isDataArrayTexture?Pt=Me.depth:T.isData3DTexture?Pt=Math.floor(Me.depth*nn):Pt=1,Gt=0,Wt=0,Nt=0}X!==null?(te=X.x,se=X.y,ye=X.z):(te=0,se=0,ye=0);const ne=jt.convert(O.format),Ot=jt.convert(O.type);let Ne;O.isData3DTexture?(L.setTexture3D(O,0),Ne=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(L.setTexture2DArray(O,0),Ne=I.TEXTURE_2D_ARRAY):(L.setTexture2D(O,0),Ne=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const re=I.getParameter(I.UNPACK_ROW_LENGTH),ln=I.getParameter(I.UNPACK_IMAGE_HEIGHT),fi=I.getParameter(I.UNPACK_SKIP_PIXELS),Ze=I.getParameter(I.UNPACK_SKIP_ROWS),es=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Me.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Me.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Gt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Wt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Nt);const me=T.isDataArrayTexture||T.isData3DTexture,en=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const nn=Mt.get(T),Ge=Mt.get(O),Xe=Mt.get(nn.__renderTarget),Ar=Mt.get(Ge.__renderTarget);ut.bindFramebuffer(I.READ_FRAMEBUFFER,Xe.__webglFramebuffer),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ar.__webglFramebuffer);for(let Zn=0;Zn<Pt;Zn++)me&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(T).__webglTexture,z,Nt+Zn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(O).__webglTexture,at,ye+Zn)),I.blitFramebuffer(Gt,Wt,xt,Et,te,se,xt,Et,I.DEPTH_BUFFER_BIT,I.NEAREST);ut.bindFramebuffer(I.READ_FRAMEBUFFER,null),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||Mt.has(T)){const nn=Mt.get(T),Ge=Mt.get(O);ut.bindFramebuffer(I.READ_FRAMEBUFFER,$c),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,Jc);for(let Xe=0;Xe<Pt;Xe++)me?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,z,Nt+Xe):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,z),en?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ge.__webglTexture,at,ye+Xe):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ge.__webglTexture,at),z!==0?I.blitFramebuffer(Gt,Wt,xt,Et,te,se,xt,Et,I.COLOR_BUFFER_BIT,I.NEAREST):en?I.copyTexSubImage3D(Ne,at,te,se,ye+Xe,Gt,Wt,xt,Et):I.copyTexSubImage2D(Ne,at,te,se,Gt,Wt,xt,Et);ut.bindFramebuffer(I.READ_FRAMEBUFFER,null),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else en?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Ne,at,te,se,ye,xt,Et,Pt,ne,Ot,Me.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Ne,at,te,se,ye,xt,Et,Pt,ne,Me.data):I.texSubImage3D(Ne,at,te,se,ye,xt,Et,Pt,ne,Ot,Me):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,at,te,se,xt,Et,ne,Ot,Me.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,at,te,se,Me.width,Me.height,ne,Me.data):I.texSubImage2D(I.TEXTURE_2D,at,te,se,xt,Et,ne,Ot,Me);I.pixelStorei(I.UNPACK_ROW_LENGTH,re),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ln),I.pixelStorei(I.UNPACK_SKIP_PIXELS,fi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ze),I.pixelStorei(I.UNPACK_SKIP_IMAGES,es),at===0&&O.generateMipmaps&&I.generateMipmap(Ne),ut.unbindTexture()},this.copyTextureToTexture3D=function(T,O,V=null,X=null,z=0){return T.isTexture!==!0&&(ei("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,X=arguments[1]||null,T=arguments[2],O=arguments[3],z=arguments[4]||0),ei('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,V,X,z)},this.initRenderTarget=function(T){Mt.get(T).__webglFramebuffer===void 0&&L.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?L.setTextureCube(T,0):T.isData3DTexture?L.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?L.setTexture2DArray(T,0):L.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){y=0,A=0,D=null,ut.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const jl={type:"change"},Ta={type:"start"},Wc={type:"end"},rr=new wr,$l=new Hn,tg=Math.cos(70*pe.DEG2RAD),Te=new P,Ye=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},co=1e-6;class eg extends md{constructor(t,e=null){super(t,e),this.state=he.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:Ui.ROTATE,TWO:Ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new li,this._lastTargetPosition=new P,this._quat=new li().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bl,this._sphericalDelta=new bl,this._scale=1,this._panOffset=new P,this._rotateStart=new tt,this._rotateEnd=new tt,this._rotateDelta=new tt,this._panStart=new tt,this._panEnd=new tt,this._panDelta=new tt,this._dollyStart=new tt,this._dollyEnd=new tt,this._dollyDelta=new tt,this._dollyDirection=new P,this._mouse=new tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ig.bind(this),this._onPointerDown=ng.bind(this),this._onPointerUp=sg.bind(this),this._onContextMenu=ug.bind(this),this._onMouseWheel=ag.bind(this),this._onKeyDown=lg.bind(this),this._onTouchStart=cg.bind(this),this._onTouchMove=hg.bind(this),this._onMouseDown=rg.bind(this),this._onMouseMove=og.bind(this),this._interceptControlDown=dg.bind(this),this._interceptControlUp=fg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jl),this.update(),this.state=he.NONE}update(t=null){const e=this.object.position;Te.copy(e).sub(this.target),Te.applyQuaternion(this._quat),this._spherical.setFromVector3(Te),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Ye:n>Math.PI&&(n-=Ye),i<-Math.PI?i+=Ye:i>Math.PI&&(i-=Ye),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Te.setFromSpherical(this._spherical),Te.applyQuaternion(this._quatInverse),e.copy(this.target).add(Te),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Te.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Te.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(rr.origin.copy(this.object.position),rr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rr.direction))<tg?this.object.lookAt(this.target):($l.setFromNormalAndCoplanarPoint(this.object.up,this.target),rr.intersectPlane($l,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>co||8*(1-this._lastQuaternion.dot(this.object.quaternion))>co||this._lastTargetPosition.distanceToSquared(this.target)>co?(this.dispatchEvent(jl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ye/60*this.autoRotateSpeed*t:Ye/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Te.setFromMatrixColumn(e,0),Te.multiplyScalar(-t),this._panOffset.add(Te)}_panUp(t,e){this.screenSpacePanning===!0?Te.setFromMatrixColumn(e,1):(Te.setFromMatrixColumn(e,0),Te.crossVectors(this.object.up,Te)),Te.multiplyScalar(t),this._panOffset.add(Te)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Te.copy(i).sub(this.target);let r=Te.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ye*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ye*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ye*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ye*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function ng(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function ig(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function sg(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wc),this.state=he.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function rg(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=he.DOLLY;break;case Oi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=he.ROTATE}break;case Oi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Ta)}function og(s){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function ag(s){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(s.preventDefault(),this.dispatchEvent(Ta),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Wc))}function lg(s){this.enabled!==!1&&this._handleKeyDown(s)}function cg(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ui.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=he.TOUCH_ROTATE;break;case Ui.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case Ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=he.TOUCH_DOLLY_PAN;break;case Ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Ta)}function hg(s){switch(this._trackPointer(s),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=he.NONE}}function ug(s){this.enabled!==!1&&s.preventDefault()}function dg(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fg(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Xc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ts{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const pg=new ba(-1,1,1,-1,0,1);class mg extends Le{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}}const gg=new mg;class Aa{constructor(t){this._mesh=new E(gg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,pg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class _g extends ts{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Re?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ss.clone(t.uniforms),this.material=new Re({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Aa(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Jl extends ts{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class vg extends ts{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class xg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new tt);this._width=n.width,this._height=n.height,e=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _g(Xc),this.copyPass.material.blending=Dn,this.clock=new fd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Jl!==void 0&&(o instanceof Jl?n=!0:o instanceof vg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Mg extends ts{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new rt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const wg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new rt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ji extends ts{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new rt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new on(r,o,{type:xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new on(r,o,{type:xn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new on(r,o,{type:xn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=wg;this.highPassUniforms=Ss.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Re({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new tt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Xc;this.copyUniforms=Ss.clone(h.uniforms),this.blendMaterial=new Re({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:oi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new rt,this.oldClearAlpha=1,this.basic=new Ae,this.fsQuad=new Aa(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ji.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ji.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Re({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Re({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ji.BlurDirectionX=new tt(1,0);Ji.BlurDirectionY=new tt(0,1);const Sg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class yg extends ts{constructor(){super();const t=Sg;this.uniforms=Ss.clone(t.uniforms),this.material=new rd({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Aa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ee.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ec?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ic?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ia=[{id:"overview",label:"Overview",position:[31,23,52],target:[0,.4,2]},{id:"jackson",label:"Jackson Square",position:[13.5,11.2,14.8],target:[0,2.2,-2.5]},{id:"cafe",label:"Café du Monde",position:[23.5,8.2,24.5],target:[12.8,1.4,14.6]},{id:"royal",label:"Royal Street",position:[-14.5,8.8,-5.2],target:[1.5,2,-16.8]},{id:"riverfront",label:"Mississippi",position:[-18,10.5,37.5],target:[1.5,.8,20.5]}],sa={cathedral:{id:"cathedral",name:"St. Louis Cathedral",subtitle:"Chartres Street · Founded 1727",description:"The triple slate-blue spires of America’s oldest continuously active cathedral anchor the skyline of the Vieux Carré, flanked by the Spanish Colonial Cabildo and Presbytère.",actionLabel:"Release Doves",cameraPos:[9.5,11,7.5],cameraTarget:[0,4.2,-8.5]},"jackson-square":{id:"jackson-square",name:"Jackson Square",subtitle:"Place d’Armes · Heart of the Quarter",description:"Live oaks draped with Spanish moss shelter open-air portrait artists, tarot readers, and brass street trios around the bronze equestrian monument and wrought-iron fence gallery.",actionLabel:"Encore Jazz",cameraPos:[10.5,9.5,12.2],cameraTarget:[0,1.2,2.4]},pontalba:{id:"pontalba",name:"Pontalba Buildings",subtitle:"St. Peter & St. Ann Streets · 1850",description:"Twin red-brick rowhouses framing Jackson Square—among the oldest apartment buildings in the United States, wrapped in intricate black cast-iron lace galleries and lush fern baskets.",actionLabel:"Toss Mardi Gras Beads",cameraPos:[-5.5,8.2,13.5],cameraTarget:[-13.5,3,2.4]},"cafe-du-monde":{id:"cafe-du-monde",name:"Café du Monde",subtitle:"Decatur Street · Original French Market Stand",description:"Under its unmistakable green-and-white striped pavilion, waiters serve hot chicory café au lait and mountains of powdered-sugar beignets around the clock.",actionLabel:"Fresh Beignet Steam",cameraPos:[21.5,7.6,21.8],cameraTarget:[13.2,1.3,13.9]},steamboat:{id:"steamboat",name:"Steamboat Natchez",subtitle:"Mississippi River · Sternwheeler",description:"A classic red-and-white Mississippi sternwheeler churning muddy river water with its bright crimson paddlewheel while its twin smokestacks puff warm curls of steam.",actionLabel:"Sound Steam Whistle",cameraPos:[-12,9.2,33],cameraTarget:[0,1.8,21.6]},streetcar:{id:"streetcar",name:"Riverfront Heritage Streetcar",subtitle:"Line 2 · Moonwalk & French Market",description:"Clattering along steel rails beneath overhead catenary wires, the crimson streetcar connects Canal Street to Café du Monde and the Old Mint with a brass bell chime.",actionLabel:"Ring Brass Bell",cameraPos:[18,7.2,25],cameraTarget:[8,1.2,16.7]},"second-line":{id:"second-line",name:"Second Line Brass Parade",subtitle:"Royal Street Promenade",description:"Led by a parasol-twirling Grand Marshal, a jubilant brass band of sousaphone, trombone, trumpet, and snare drum leads dancing followers waving white handkerchiefs.",actionLabel:"Strike Up Confetti!",cameraPos:[-11,7.8,-6.5],cameraTarget:[0,1.4,-15.6]},"royal-jazz":{id:"royal-jazz",name:"Royal Street Creole Row",subtitle:"French Quarter Galleries & Jazz Clubs",description:"Pastel ochre, blush, mint, and terracotta townhouses lined with flickering gas lanterns, louvered shutters, hanging bougainvillea, and glowing vintage neon jazz signs.",actionLabel:"Toss Balcony Beads",cameraPos:[14.5,8.8,-5.8],cameraTarget:[1.5,3,-20.5]}};function Je(s,t){s.userData.landmarkId=t,s.traverse(e=>{e.userData.landmarkId=t})}class bg{group=new It;skyMat;clouds=[];cloudMat;birds=[];shadowPlatterMat;constructor(t,e){const n=new Se(220,40,24);this.skyMat=new Re({side:We,depthWrite:!1,uniforms:{uTopColor:{value:new rt("#2d4d7c")},uMidColor:{value:new rt("#d9845b")},uHorizonColor:{value:new rt("#f7c37c")},uSunDir:{value:new P(-.6,.25,-.5).normalize()},uSunColor:{value:new rt("#ffe09e")},uNightFactor:{value:.3},uRainFactor:{value:0},uTime:{value:0}},vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uNightFactor;
        uniform float uRainFactor;
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, -0.2, 1.0);

          vec3 col;
          if (h >= 0.0) {
            float t1 = smoothstep(0.0, 0.28, h);
            float t2 = smoothstep(0.18, 0.85, h);
            col = mix(uHorizonColor, uMidColor, t1);
            col = mix(col, uTopColor, t2);
          } else {
            col = mix(uHorizonColor, uHorizonColor * 0.45, clamp(-h * 5.0, 0.0, 1.0));
          }

          // Subtle rain overcast mute
          vec3 overcast = mix(vec3(0.45, 0.50, 0.56), vec3(0.08, 0.10, 0.16), uNightFactor);
          col = mix(col, overcast, uRainFactor * 0.48);

          // Sun or moon halo
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          float halo = pow(sunDot, 10.0) * 0.38 + pow(sunDot, 90.0) * 0.72;
          float disc = smoothstep(0.9965, 0.9985, sunDot);
          col += uSunColor * (halo + disc * 1.1) * (1.0 - uRainFactor * 0.6);

          // Subtle twinkling stars at night
          if (uNightFactor > 0.35 && h > 0.04) {
            vec3 starCell = floor(dir * 160.0);
            float rnd = hash(starCell);
            if (rnd > 0.992) {
              float twinkle = 0.65 + 0.35 * sin(uTime * 2.5 + rnd * 120.0);
              float starVis = smoothstep(0.35, 0.88, uNightFactor) * smoothstep(0.04, 0.25, h) * (1.0 - uRainFactor * 0.85);
              col += vec3(0.95, 0.96, 1.0) * twinkle * starVis * 0.95;
            }
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `});const i=new E(n,this.skyMat);this.group.add(i);const r=new ea(e),o=new Ac;o.background=new rt("#3b4252");const a=new E(new Se(4,12,12),new Ae({color:"#ffdfaa"}));a.position.set(-14,12,10),o.add(a);const l=new E(new Se(5,12,12),new Ae({color:"#8ab4e6"}));l.position.set(16,15,-12),o.add(l);const c=new E(new H(30,1,30),new Ae({color:"#4c3e32"}));c.position.set(0,-10,0),o.add(c);const h=r.fromScene(o,.04);t.environment=h.texture,t.environmentIntensity=.45,r.dispose(),this.shadowPlatterMat=new Re({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new rt("#130f14")},uOpacity:{value:.58}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          // Soft rounded-rectangle shadow matching the 64x54 walnut diorama base
          vec2 d = abs(p) - vec2(0.54, 0.45);
          float dist = length(max(d, 0.0));
          float alpha = smoothstep(0.46, 0.0, dist) * uOpacity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `});const u=new E(new Ht(108,96),this.shadowPlatterMat);u.rotation.x=-Math.PI/2,u.position.set(0,-3.46,.8),this.group.add(u),this.cloudMat=new k({color:"#fff4e6",roughness:.95,metalness:0,transparent:!0,opacity:.84}),this.createClouds(),this.createBirds(),t.add(this.group)}createClouds(){const t=[{x:-38,y:19,z:-42,scale:1.55,speed:.35},{x:-12,y:22,z:-48,scale:1.95,speed:.28},{x:20,y:20,z:-44,scale:1.65,speed:.32},{x:44,y:24,z:-26,scale:1.45,speed:.25},{x:-30,y:26,z:6,scale:1.5,speed:.29},{x:10,y:27,z:-18,scale:1.35,speed:.31}],e=new br(1.7,2);for(const n of t){const i=new It,r=[[0,0,0,1],[-1.7,-.25,.3,.82],[1.75,-.2,-.2,.85],[-.8,.45,-.45,.72],[.9,.4,.35,.76],[2.9,-.45,.1,.56],[-2.8,-.45,-.1,.55]];for(const[o,a,l,c]of r){const h=new E(e,this.cloudMat);h.position.set(o,a,l),h.scale.set(c*1.15,c*.72,c*.9),i.add(h)}i.position.set(n.x,n.y,n.z),i.scale.setScalar(n.scale),this.group.add(i),this.clouds.push({group:i,baseY:n.y,speed:n.speed,baseScale:n.scale})}}createBirds(){const t=new k({color:"#fdfbf6",roughness:.6,emissive:"#3a3832",emissiveIntensity:.14}),e=new ge(.045,.28,5);e.rotateX(Math.PI/2);const n=new $i;n.moveTo(0,.05),n.quadraticCurveTo(.18,.07,.36,-.02),n.quadraticCurveTo(.16,-.04,0,-.05),n.closePath();const i=new Yn(n,{depth:.015,bevelEnabled:!1});i.rotateX(Math.PI/2);const r=[{cx:-3,cz:19,rx:12,rz:4.5,y:12.8,speed:.36,phase:0},{cx:5,cz:21,rx:14,rz:5,y:14.5,speed:.31,phase:1.7},{cx:1,cz:14,rx:10,rz:6.5,y:16,speed:.28,phase:3.1},{cx:-6,cz:-4,rx:9,rz:5.5,y:16.8,speed:.26,phase:4.6},{cx:8,cz:18,rx:11,rz:4,y:11.8,speed:.39,phase:5.5}];for(const o of r){const a=new It,l=new E(e,t);a.add(l);const c=new E(i,t);c.scale.x=-1,a.add(c);const h=new E(i,t);a.add(h),this.group.add(a),this.birds.push({group:a,leftWing:c,rightWing:h,centerX:o.cx,centerZ:o.cz,radiusX:o.rx,radiusZ:o.rz,baseY:o.y,speed:o.speed,phase:o.phase,flapSpeed:5.8+o.phase%2.1})}}tmpTop=new rt;tmpMid=new rt;tmpHor=new rt;tmpSun=new rt;update(t){const e=new rt("#4d89c4"),n=new rt("#a6cce6"),i=new rt("#f8dec8"),r=new rt("#fff1cc"),o=new rt("#2a4878"),a=new rt("#cc7754"),l=new rt("#f9be74"),c=new rt("#ffda88"),h=new rt("#070b1a"),u=new rt("#141c38"),f=new rt("#2b2342"),d=new rt("#bfd6ff"),g=(v,C,y,A)=>{v.r=C.r*t.morningFactor+y.r*t.goldenFactor+A.r*t.nightFactor,v.g=C.g*t.morningFactor+y.g*t.goldenFactor+A.g*t.nightFactor,v.b=C.b*t.morningFactor+y.b*t.goldenFactor+A.b*t.nightFactor};g(this.tmpTop,e,o,h),g(this.tmpMid,n,a,u),g(this.tmpHor,i,l,f),g(this.tmpSun,r,c,d),this.skyMat.uniforms.uTopColor.value.copy(this.tmpTop),this.skyMat.uniforms.uMidColor.value.copy(this.tmpMid),this.skyMat.uniforms.uHorizonColor.value.copy(this.tmpHor),this.skyMat.uniforms.uSunColor.value.copy(this.tmpSun),this.skyMat.uniforms.uSunDir.value.copy(t.sunDirection),this.skyMat.uniforms.uNightFactor.value=t.nightFactor,this.skyMat.uniforms.uRainFactor.value=t.rainFactor,this.skyMat.uniforms.uTime.value=t.time;const _=new rt("#fffaf3"),m=new rt("#ffdfb8"),p=new rt("#2c3554"),w=new rt("#6f7985");g(this.cloudMat.color,_,m,p),this.cloudMat.color.lerp(w,t.rainFactor*.55),this.cloudMat.opacity=.72+t.rainFactor*.18-t.nightFactor*.25;for(const v of this.clouds){v.group.position.x+=v.speed*(1+t.rainFactor*.7)*t.dt,v.group.position.x>52&&(v.group.position.x=-52),v.group.position.y=v.baseY-t.rainFactor*2.5+Math.sin(t.time*.35+v.baseY)*.25;const C=v.baseScale*(1+t.rainFactor*.22);v.group.scale.setScalar(C)}this.shadowPlatterMat.uniforms.uOpacity.value=.48*t.morningFactor+.56*t.goldenFactor+.72*t.nightFactor;const x=1-Math.max(0,t.nightFactor-.65)*1.4;for(const v of this.birds){v.group.visible=x>.15;const C=t.time*v.speed+v.phase,y=v.centerX+Math.cos(C)*v.radiusX,A=v.centerZ+Math.sin(C)*v.radiusZ,D=-Math.sin(C)*v.radiusX,S=Math.cos(C)*v.radiusZ;v.group.position.set(y,v.baseY+Math.sin(C*2)*.6,A),v.group.rotation.y=Math.atan2(D,S),v.group.rotation.z=-.18;const M=Math.sin(t.time*v.flapSpeed+v.phase*3),R=Math.sin(t.time*.7+v.phase)>.35?.12:.52;v.leftWing.rotation.z=-M*R,v.rightWing.rotation.z=M*R}}}function Gn(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Ie(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d");return[e,n]}function Ue(s,t=1,e=1,n=!0){const i=new Au(s);return i.wrapS=Xi,i.wrapT=Xi,i.repeat.set(t,e),i.anisotropy=8,n&&(i.colorSpace=qe),i.needsUpdate=!0,i}class Eg{cache=new Map;cached(t,e){const n=this.cache.get(t);if(n)return n;const i=e();return this.cache.set(t,i),i}getStucco(t,e=1){return this.cached(`stucco_${t}_${e}`,()=>{const[n,i]=Ie(256,256),r=Gn(e*911),o=new rt(t),a=Math.round(o.r*255),l=Math.round(o.g*255),c=Math.round(o.b*255);i.fillStyle=t,i.fillRect(0,0,256,256);for(let u=0;u<650;u++){const f=r()*256,d=r()*256,g=4+r()*22,_=(r()-.5)*26,m=Math.min(255,Math.max(0,a+_)),p=Math.min(255,Math.max(0,l+_*.9)),w=Math.min(255,Math.max(0,c+_*.8));i.fillStyle=`rgba(${m|0},${p|0},${w|0},0.13)`,i.beginPath(),i.arc(f,d,g,0,Math.PI*2),i.fill()}for(let u=0;u<2400;u++){const f=r()*256,d=r()*256,g=r()>.5;i.fillStyle=g?"rgba(55,35,20,0.06)":"rgba(255,250,238,0.07)",i.fillRect(f,d,2,2)}const h=i.createLinearGradient(0,190,0,256);return h.addColorStop(0,"rgba(60, 42, 28, 0)"),h.addColorStop(1,"rgba(52, 36, 24, 0.22)"),i.fillStyle=h,i.fillRect(0,190,256,66),Ue(n,1,1,!0)})}getBrick(t="#9e4737",e="#cfc2b0",n=2,i=2){return this.cached(`brick_${t}_${e}_${n}_${i}`,()=>{const[r,o]=Ie(256,256),a=Gn(4207),l=new rt(t),c=l.r*255,h=l.g*255,u=l.b*255;o.fillStyle=e,o.fillRect(0,0,256,256);const f=16,d=8,g=256/f,_=256/d;for(let p=0;p<f;p++){const w=p%2*(_*.5);for(let x=-1;x<=d;x++){const v=x*_+w,C=p*g,y=(a()-.5)*34,A=(a()-.5)*16,D=Math.min(255,Math.max(0,c+y+A)),S=Math.min(255,Math.max(0,h+y*.7)),M=Math.min(255,Math.max(0,u+y*.6));o.fillStyle=`rgb(${D|0},${S|0},${M|0})`,o.fillRect(v+1.5,C+1.5,_-3,g-3)}}const m=o.createLinearGradient(0,200,0,256);return m.addColorStop(0,"rgba(30,20,15,0)"),m.addColorStop(1,"rgba(30,20,15,0.2)"),o.fillStyle=m,o.fillRect(0,200,256,56),Ue(r,n,i,!0)})}getCobblestone(t=10,e=3){return this.cached(`cobble_${t}_${e}`,()=>{const[n,i]=Ie(256,256),r=Gn(1337);i.fillStyle="#5c544b",i.fillRect(0,0,256,256);const o=12,a=10,l=256/o,c=256/a;for(let h=0;h<o;h++){const u=h%2*(c*.5);for(let f=-1;f<=a;f++){const d=f*c+u,g=h*l,_=104+(r()-.5)*36,m=(r()-.4)*18;i.fillStyle=`rgb(${_+m|0}, ${_+m*.4|0}, ${_-m*.35|0})`,i.beginPath(),i.roundRect(d+2,g+2,c-4,l-4,4),i.fill(),i.fillStyle="rgba(255,248,236,0.12)",i.fillRect(d+4,g+3,c-8,2)}}return Ue(n,t,e,!0)})}getFlagstone(t=8,e=8){return this.cached(`flagstone_${t}_${e}`,()=>{const[n,i]=Ie(256,256),r=Gn(8842);i.fillStyle="#797165",i.fillRect(0,0,256,256);const o=4,a=256/o;for(let l=0;l<o;l++)for(let c=0;c<o;c++){const h=c*a,u=l*a,f=178+(r()-.5)*24;i.fillStyle=`rgb(${f+8|0}, ${f+3|0}, ${f-9|0})`,i.fillRect(h+2,u+2,a-4,a-4);for(let d=0;d<30;d++)i.fillStyle=r()>.5?"rgba(85,75,60,0.08)":"rgba(255,250,235,0.09)",i.fillRect(h+3+r()*(a-6),u+3+r()*(a-6),3,3)}return Ue(n,t,e,!0)})}getAsphalt(t=16,e=2){return this.cached(`asphalt_${t}_${e}`,()=>{const[n,i]=Ie(256,256),r=Gn(909);i.fillStyle="#474548",i.fillRect(0,0,256,256);for(let o=0;o<4200;o++){const a=r()*256,l=r()*256,c=56+r()*44;i.fillStyle=`rgba(${c|0},${c|0},${c+3|0},0.35)`,i.fillRect(a,l,2,2)}return i.fillStyle="rgba(30,29,33,0.18)",i.fillRect(0,44,256,36),i.fillRect(0,176,256,36),Ue(n,t,e,!0)})}getWoodPlanks(t="#7c573c",e="#523622",n=12,i=2){return this.cached(`wood_${t}_${e}_${n}_${i}`,()=>{const[r,o]=Ie(256,256),a=Gn(3141);o.fillStyle=t,o.fillRect(0,0,256,256);const l=8,c=256/l,h=new rt(t),u=h.r*255,f=h.g*255,d=h.b*255;for(let g=0;g<l;g++){const _=g*c,m=(a()-.5)*26;o.fillStyle=`rgb(${Math.min(255,Math.max(0,u+m))|0}, ${Math.min(255,Math.max(0,f+m*.85))|0}, ${Math.min(255,Math.max(0,d+m*.7))|0})`,o.fillRect(0,_+1,256,c-2),o.strokeStyle=e,o.globalAlpha=.25;for(let p=0;p<6;p++){o.beginPath();const w=_+3+a()*(c-6);o.moveTo(0,w),o.bezierCurveTo(85,w+(a()-.5)*4,170,w+(a()-.5)*4,256,w),o.stroke()}o.globalAlpha=1,o.fillStyle="rgba(20,12,8,0.55)",o.fillRect(0,_,256,1.5)}return Ue(r,n,i,!0)})}getSlateRoof(t="#495868",e=4,n=3){return this.cached(`slate_${t}_${e}_${n}`,()=>{const[i,r]=Ie(256,256),o=Gn(7331),a=new rt(t),l=a.r*255,c=a.g*255,h=a.b*255;r.fillStyle=t,r.fillRect(0,0,256,256);const u=12,f=8,d=256/u,g=256/f;for(let _=0;_<u;_++){const m=_%2*(g*.5);for(let p=-1;p<=f;p++){const w=p*g+m,x=_*d,v=(o()-.5)*24;r.fillStyle=`rgb(${Math.min(255,Math.max(0,l+v))|0}, ${Math.min(255,Math.max(0,c+v))|0}, ${Math.min(255,Math.max(0,h+v*1.1))|0})`,r.fillRect(w+1,x+1,g-2,d-2),r.fillStyle="rgba(18,22,28,0.38)",r.fillRect(w,x+d-2,g,2)}}return Ue(i,e,n,!0)})}getWroughtIronFiligree(){return this.cached("iron_filigree",()=>{const[t,e]=Ie(256,128);e.clearRect(0,0,256,128);const n="#191d22";e.strokeStyle=n,e.fillStyle=n,e.lineCap="round",e.lineJoin="round",e.fillRect(0,4,256,9),e.fillRect(0,114,256,10),e.fillRect(0,22,256,4),e.fillRect(0,102,256,4);const i=4,r=256/i;for(let a=0;a<i;a++){const l=a*r,c=l+r*.5,h=64;e.fillRect(l-2.5,6,5,114),e.lineWidth=3,e.beginPath(),e.arc(l+r*.25,15,4.5,0,Math.PI*2),e.arc(l+r*.75,15,4.5,0,Math.PI*2),e.stroke(),e.lineWidth=4.2,e.beginPath(),e.moveTo(c,27),e.lineTo(l+r-9,h),e.lineTo(c,100),e.lineTo(l+9,h),e.closePath(),e.stroke(),e.lineWidth=3.2,e.beginPath(),e.ellipse(c,h,11,18,0,0,Math.PI*2),e.stroke(),e.lineWidth=3.4;const u=[[l+11,35],[l+r-11,35],[l+11,92],[l+r-11,92]];for(const[f,d]of u)e.beginPath(),e.arc(f,d,7.5,0,Math.PI*1.65),e.stroke();e.beginPath(),e.arc(c,h,4.2,0,Math.PI*2),e.fill()}e.fillRect(253.5,6,5,114);const o=Ue(t,1,1,!0);return o.wrapS=Xi,o.wrapT=de,o})}getAwningStripes(t,e,n=12){return this.cached(`awning_${t}_${e}_${n}`,()=>{const[i,r]=Ie(256,128),o=256/n;for(let c=0;c<n;c++)r.fillStyle=c%2===0?t:e,r.fillRect(c*o,0,o+.5,128);r.fillStyle="rgba(0,0,0,0.06)";for(let c=0;c<128;c+=4)r.fillRect(0,c,256,1);const a=r.createLinearGradient(0,96,0,128);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,0.18)"),r.fillStyle=a,r.fillRect(0,96,256,32);const l=Ue(i,1,1,!0);return l.wrapT=de,l})}getWindowGlass(t="#ffd285",e=1){const n=`win_${t}_${e}`,i=this.cached(`${n}_map`,()=>{const[o,a]=Ie(128,192),l=Gn(e*733),c=a.createLinearGradient(0,0,0,192);c.addColorStop(0,"#2a3c4d"),c.addColorStop(.55,"#1d2935"),c.addColorStop(1,"#312b28"),a.fillStyle=c,a.fillRect(0,0,128,192),a.fillStyle="rgba(248, 236, 214, 0.17)",a.beginPath(),a.moveTo(6,6),a.quadraticCurveTo(36,75,16,186),a.lineTo(6,186),a.closePath(),a.fill(),a.beginPath(),a.moveTo(122,6),a.quadraticCurveTo(92,75,112,186),a.lineTo(122,186),a.closePath(),a.fill(),a.fillStyle="rgba(255,255,255,0.08)",a.beginPath(),a.moveTo(14,14),a.lineTo(54,14),a.lineTo(14,96),a.closePath(),a.fill(),a.fillStyle="#efe5d2",a.fillRect(0,0,128,9),a.fillRect(0,183,128,9),a.fillRect(0,0,9,192),a.fillRect(119,0,9,192),a.fillRect(61,0,6,192),a.fillRect(0,62,128,5),a.fillRect(0,124,128,5),l()>.6&&a.fillRect(0,32,128,4);const h=Ue(o,1,1,!0);return h.wrapS=de,h.wrapT=de,h}),r=this.cached(`${n}_emissive`,()=>{const[o,a]=Ie(128,192);a.fillStyle="#000000",a.fillRect(0,0,128,192);const l=a.createRadialGradient(64,118,8,64,108,88);l.addColorStop(0,"#fff4cf"),l.addColorStop(.45,t),l.addColorStop(1,"#4a2407"),a.fillStyle=l,a.fillRect(9,9,110,174),a.fillStyle="#000000",a.fillRect(0,0,128,9),a.fillRect(0,183,128,9),a.fillRect(0,0,9,192),a.fillRect(119,0,9,192),a.fillRect(61,0,6,192),a.fillRect(0,62,128,5),a.fillRect(0,124,128,5);const c=Ue(o,1,1,!0);return c.wrapS=de,c.wrapT=de,c});return{map:i,emissive:r}}getClockFace(){return this.cached("cathedral_clock",()=>{const[t,e]=Ie(256,256);e.clearRect(0,0,256,256),e.fillStyle="#f8f0dc",e.beginPath(),e.arc(128,128,120,0,Math.PI*2),e.fill(),e.strokeStyle="#c89b3c",e.lineWidth=10,e.stroke(),e.strokeStyle="#23201c",e.lineWidth=3,e.beginPath(),e.arc(128,128,104,0,Math.PI*2),e.stroke();for(let i=0;i<12;i++){const r=i/12*Math.PI*2;e.save(),e.translate(128,128),e.rotate(r),e.fillStyle="#1e1b18",e.fillRect(-3.5,-98,7,i%3===0?22:14),e.restore()}e.strokeStyle="#1b1714",e.lineCap="round",e.lineWidth=8,e.beginPath(),e.moveTo(128,128),e.lineTo(128+Math.cos(Math.PI*.36)*56,128+Math.sin(Math.PI*.36)*56),e.stroke(),e.lineWidth=5,e.beginPath(),e.moveTo(128,128),e.lineTo(128+Math.cos(-Math.PI*.17)*82,128+Math.sin(-Math.PI*.17)*82),e.stroke(),e.fillStyle="#c89b3c",e.beginPath(),e.arc(128,128,9,0,Math.PI*2),e.fill();const n=Ue(t,1,1,!0);return n.wrapS=de,n.wrapT=de,n})}getSign(t,e,n,i,r,o,a=512,l=160){return this.cached(`sign_${t}`,()=>{const[c,h]=Ie(a,l);h.fillStyle=i,h.fillRect(0,0,a,l),h.strokeStyle=o,h.lineWidth=8,h.strokeRect(8,8,a-16,l-16),h.lineWidth=2.5,h.strokeRect(18,18,a-36,l-36),h.fillStyle=r,h.textAlign="center",h.textBaseline="middle",n?(h.font=`700 ${Math.round(l*.34)}px Georgia, "Times New Roman", serif`,h.fillText(e,a/2,l*.41),h.fillStyle=o,h.font=`600 ${Math.round(l*.17)}px -apple-system, BlinkMacSystemFont, sans-serif`,h.fillText(n,a/2,l*.74)):(h.font=`800 ${Math.round(l*.46)}px Georgia, "Times New Roman", serif`,h.fillText(e,a/2,l*.52));const u=Ue(c,1,1,!0);return u.wrapS=de,u.wrapT=de,u})}getNeonSign(t,e,n="#140e1a"){return this.cached(`neon_${t}_${e}`,()=>{const[i,r]=Ie(256,112);r.fillStyle=n,r.fillRect(0,0,256,112),r.shadowColor=e,r.shadowBlur=18,r.strokeStyle=e,r.lineWidth=5,r.strokeRect(10,10,236,92),r.fillStyle="#ffffff",r.textAlign="center",r.textBaseline="middle",r.font=`800 ${t.length>7?34:46}px "Trebuchet MS", system-ui, sans-serif`,r.fillText(t,128,59),r.strokeStyle=e,r.lineWidth=2,r.strokeText(t,128,59);const o=Ue(i,1,1,!0);return o.wrapS=de,o.wrapT=de,o})}getBrassPlaque(){return this.cached("brass_plaque",()=>{const[t,e]=Ie(1024,224),n=e.createLinearGradient(0,0,1024,224);n.addColorStop(0,"#9c7834"),n.addColorStop(.28,"#dfc06e"),n.addColorStop(.55,"#b68d3e"),n.addColorStop(.82,"#e4c778"),n.addColorStop(1,"#8c692a"),e.fillStyle=n,e.fillRect(0,0,1024,224),e.fillStyle="rgba(255,255,255,0.06)";for(let o=0;o<224;o+=3)e.fillRect(0,o,1024,1);e.strokeStyle="#3c2a0d",e.lineWidth=7,e.strokeRect(14,14,996,196),e.lineWidth=2.5,e.strokeRect(26,26,972,172);const i=[[44,44],[980,44],[44,180],[980,180]];for(const[o,a]of i)e.fillStyle="#4f3812",e.beginPath(),e.arc(o,a,8,0,Math.PI*2),e.fill(),e.fillStyle="#f2d98e",e.beginPath(),e.arc(o-2,a-2,3,0,Math.PI*2),e.fill();e.fillStyle="#241806",e.textAlign="center",e.textBaseline="middle",e.font='700 66px Georgia, "Times New Roman", serif',e.fillText("NEW ORLEANS · LOUISIANA",512,92),e.fillStyle="#3b280b",e.font='600 32px Georgia, "Times New Roman", serif',e.fillText("THE FRENCH QUARTER & MISSISSIPPI RIVERFRONT",512,158);const r=Ue(t,1,1,!0);return r.wrapS=de,r.wrapT=de,r})}getMiniPainting(t){return this.cached(`painting_${t%8}`,()=>{const[e,n]=Ie(128,160),i=t%8;if(i===0){const o=n.createLinearGradient(0,0,0,160);o.addColorStop(0,"#f59c42"),o.addColorStop(.55,"#e85d56"),o.addColorStop(1,"#312548"),n.fillStyle=o,n.fillRect(0,0,128,160),n.fillStyle="#fff0b3",n.beginPath(),n.arc(64,72,22,0,Math.PI*2),n.fill(),n.fillStyle="#1d1428",n.fillRect(0,108,128,52),n.fillRect(28,36,8,76),n.beginPath(),n.arc(32,38,22,0,Math.PI*2),n.fill()}else if(i===1)n.fillStyle="#1b264f",n.fillRect(0,0,128,160),n.fillStyle="#f2b830",n.beginPath(),n.moveTo(22,118),n.lineTo(86,52),n.lineTo(106,30),n.lineTo(116,62),n.lineTo(92,62),n.lineTo(30,128),n.closePath(),n.fill(),n.fillStyle="#ff6f61",n.beginPath(),n.arc(42,46,12,0,Math.PI*2),n.fill();else if(i===2){const o=n.createLinearGradient(0,0,0,160);o.addColorStop(0,"#78b4d8"),o.addColorStop(1,"#f4d9a6"),n.fillStyle=o,n.fillRect(0,0,128,160),n.fillStyle="#f6eedc",n.fillRect(24,76,80,74),n.fillStyle="#40566e";const a=[[38,36,20],[64,16,26],[90,36,20]];for(const[l,c,h]of a)n.beginPath(),n.moveTo(l,c),n.lineTo(l-h/2,78),n.lineTo(l+h/2,78),n.closePath(),n.fill()}else if(i===3){n.fillStyle="#294c3e",n.fillRect(0,0,128,160),n.fillStyle="#fff9ee";for(let o=0;o<6;o++)n.save(),n.translate(64,80),n.rotate(o*Math.PI/3),n.beginPath(),n.ellipse(0,-24,14,28,0,0,Math.PI*2),n.fill(),n.restore();n.fillStyle="#e8b948",n.beginPath(),n.arc(64,80,11,0,Math.PI*2),n.fill()}else if(i===4){n.fillStyle="#ead8b8",n.fillRect(0,0,128,160),n.fillStyle="#3d6e4c",n.fillRect(0,0,128,48),n.fillStyle="#b42b2b",n.fillRect(16,62,96,56),n.fillStyle="#f8e6b8";for(let o=0;o<4;o++)n.fillRect(24+o*21,72,15,22);n.fillStyle="#2d2926",n.fillRect(0,118,128,42)}else i===5?(n.fillStyle="#48285c",n.fillRect(0,0,128,160),n.fillStyle="#ebc046",n.beginPath(),n.ellipse(64,58,13,36,0,0,Math.PI*2),n.ellipse(36,78,12,26,-.5,0,Math.PI*2),n.ellipse(92,78,12,26,.5,0,Math.PI*2),n.fill(),n.fillRect(36,98,56,10),n.fillRect(57,94,14,34)):i===6?(n.fillStyle="#e5886c",n.fillRect(0,0,128,160),n.fillStyle="#2c66a8",n.beginPath(),n.arc(64,86,32,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(36,68),n.lineTo(30,26),n.lineTo(54,58),n.moveTo(92,68),n.lineTo(98,26),n.lineTo(74,58),n.fill(),n.fillStyle="#ffd94a",n.beginPath(),n.arc(52,80,6,0,Math.PI*2),n.arc(76,80,6,0,Math.PI*2),n.fill()):(n.fillStyle="#5f94a8",n.fillRect(0,0,128,100),n.fillStyle="#2f5d6b",n.fillRect(0,100,128,60),n.fillStyle="#fcf8f0",n.fillRect(22,68,76,32),n.fillStyle="#cf372e",n.beginPath(),n.arc(102,88,16,0,Math.PI*2),n.fill(),n.fillStyle="#1e1c1b",n.fillRect(36,30,8,40),n.fillRect(50,30,8,40));const r=Ue(e,1,1,!0);return r.wrapS=de,r.wrapT=de,r})}getSoftGlow(){return this.cached("soft_glow",()=>{const[t,e]=Ie(128,128),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.28,"rgba(255,245,220,0.75)"),n.addColorStop(.65,"rgba(255,220,160,0.2)"),n.addColorStop(1,"rgba(255,200,120,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const i=Ue(t,1,1,!0);return i.wrapS=de,i.wrapT=de,i})}getMusicNote(t){return this.cached(`note_${t}`,()=>{const[e,n]=Ie(96,96);n.clearRect(0,0,96,96),n.shadowColor="#ffd56a",n.shadowBlur=12,n.fillStyle="#fff3c4",n.textAlign="center",n.textBaseline="middle",n.font="bold 64px Georgia, serif",n.fillText(t,48,52);const i=Ue(e,1,1,!0);return i.wrapS=de,i.wrapT=de,i})}}const Ft=new Eg;class we{group=new It;surfaceMat;cutawayMat;static RIVER_Z_MIN=18.6;static RIVER_Z_MAX=25.6;static WATER_Y=-.52;static BED_Y=-2.18;constructor(t){const n=we.RIVER_Z_MAX-we.RIVER_Z_MIN,i=(we.RIVER_Z_MIN+we.RIVER_Z_MAX)*.5,r=new Ht(60,n,40,12);r.rotateX(-Math.PI/2);const o=r.attributes.position;for(let p=0;p<o.count;p++){const w=o.getX(p),x=o.getZ(p),v=Math.max(0,1-(x+n*.5)/1.8)*.85,C=Math.sin(w*.35)*Math.cos(x*.9)*.1;o.setY(p,v+C)}r.computeVertexNormals();const a=new k({color:"#463d30",roughness:.95,metalness:0}),l=new E(r,a);l.position.set(0,we.BED_Y,i),l.receiveShadow=!0,this.group.add(l);const c=new Ht(60,n,140,28);c.rotateX(-Math.PI/2),this.surfaceMat=new Re({transparent:!0,uniforms:{uTime:{value:0},uNightFactor:{value:.3},uMorningFactor:{value:0},uRainFactor:{value:0},uSunDir:{value:new P(-.6,.3,-.5).normalize()},uSteamboatX:{value:0},uTugX:{value:12}},vertexShader:`
        uniform float uTime;
        uniform float uRainFactor;
        varying vec3 vWorldPos;
        varying vec2 vUv;
        varying float vWaveH;

        void main() {
          vUv = uv;
          vec3 p = position;
          vec4 worldPos = modelMatrix * vec4(p, 1.0);

          // Flowing downstream waves along +X
          float w1 = sin(worldPos.x * 0.55 - uTime * 1.45 + worldPos.z * 0.35) * 0.042;
          float w2 = cos(worldPos.x * 1.15 - uTime * 2.1 - worldPos.z * 0.85) * 0.022;
          float w3 = sin(worldPos.z * 2.4 + uTime * 1.8 + worldPos.x * 0.25) * 0.014;
          float h = (w1 + w2 + w3) * (1.0 + uRainFactor * 0.45);
          p.y += h;
          vWaveH = h;

          vec4 finalWorld = modelMatrix * vec4(p, 1.0);
          vWorldPos = finalWorld.xyz;
          gl_Position = projectionMatrix * viewMatrix * finalWorld;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uNightFactor;
        uniform float uMorningFactor;
        uniform float uRainFactor;
        uniform vec3 uSunDir;
        uniform float uSteamboatX;
        uniform float uTugX;

        varying vec3 vWorldPos;
        varying vec2 vUv;
        varying float vWaveH;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        void main() {
          vec2 wp = vWorldPos.xz;

          // Analytic perturbed normal for crisp river shimmer
          float nx = cos(wp.x * 0.55 - uTime * 1.45 + wp.y * 0.35) * 0.14
                   - sin(wp.x * 1.8 - uTime * 2.9 + wp.y * 1.3) * 0.075
                   + cos(wp.x * 3.4 - uTime * 3.8 - wp.y * 2.2) * 0.04;
          float nz = sin(wp.y * 2.1 + uTime * 1.7 + wp.x * 0.4) * 0.11
                   + cos(wp.x * 1.5 - uTime * 2.5 - wp.y * 2.4) * 0.065;
          vec3 N = normalize(vec3(-nx, 1.0, -nz));
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 L = normalize(uSunDir);

          // Authentic luminous emerald-teal-amber Mississippi River palette per mood
          vec3 deepMorning = vec3(0.08, 0.25, 0.30);
          vec3 shallowMorning = vec3(0.18, 0.39, 0.38);

          vec3 deepGolden = vec3(0.08, 0.17, 0.24);
          vec3 shallowGolden = vec3(0.24, 0.26, 0.22);

          vec3 deepNight = vec3(0.02, 0.05, 0.12);
          vec3 shallowNight = vec3(0.06, 0.10, 0.19);

          float goldenW = max(0.0, 1.0 - uMorningFactor - uNightFactor);
          vec3 deepCol = deepMorning * uMorningFactor + deepGolden * goldenW + deepNight * uNightFactor;
          vec3 shallowCol = shallowMorning * uMorningFactor + shallowGolden * goldenW + shallowNight * uNightFactor;

          float shoreGrad = smoothstep(0.0, 0.36, vUv.y);
          vec3 baseCol = mix(shallowCol, deepCol, shoreGrad);

          // Animated dark-to-light river current bands & subtle caustic texture
          float currentWave = 0.5 + 0.5 * sin(wp.x * 1.35 - uTime * 2.2 + sin(wp.y * 1.9 + uTime * 0.7) * 1.4);
          baseCol *= 0.86 + currentWave * 0.28;

          // Balanced Fresnel sky reflection so river keeps rich translucent jewel depth
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.6);
          vec3 skyRefMorning = vec3(0.56, 0.76, 0.88);
          vec3 skyRefGolden = vec3(0.92, 0.58, 0.34);
          vec3 skyRefNight = vec3(0.12, 0.18, 0.35);
          vec3 skyRef = skyRefMorning * uMorningFactor + skyRefGolden * goldenW + skyRefNight * uNightFactor;
          vec3 col = mix(baseCol, skyRef, clamp(fresnel * 0.52 + 0.05, 0.0, 0.62));

          // Sun/moon specular sparkle path
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 85.0) * 1.35 + pow(max(dot(N, H), 0.0), 16.0) * 0.22;
          vec3 specCol = mix(vec3(1.0, 0.86, 0.56), vec3(0.68, 0.82, 1.0), uNightFactor);
          col += specCol * spec * (1.0 - uRainFactor * 0.55);

          // Warm reflections of riverfront & steamboat lights at golden hour / night
          float lightGlow = smoothstep(0.12, 0.95, uNightFactor + goldenW * 0.52);
          float boatDist = length(vec2((wp.x - uSteamboatX) * 0.16, (wp.y - 21.7) * 0.52));
          float boatReflect = exp(-boatDist * boatDist * 1.3) * (0.55 + 0.45 * sin(wp.x * 5.2 - uTime * 4.5));
          col += vec3(1.0, 0.68, 0.26) * boatReflect * lightGlow * 0.68;

          // Shore lanterns warm shimmer along Moonwalk wharf
          float wharfGlow = exp(-pow((wp.y - 18.7) * 0.65, 2.0)) * (0.5 + 0.5 * sin(wp.x * 0.95));
          col += vec3(1.0, 0.64, 0.24) * wharfGlow * lightGlow * 0.42;

          // Steamboat Natchez paddlewheel foam & V-wake (steamboat sails +X, stern is behind at uSteamboatX - 4.8)
          float sternDx = (uSteamboatX - 4.5) - wp.x;
          float boatDz = abs(wp.y - 21.65);
          float wakeMask = 0.0;
          if (sternDx > -1.2 && sternDx < 13.0) {
            float spread = 0.62 + max(0.0, sternDx) * 0.16;
            float inWake = exp(-pow(boatDz / spread, 2.0)) * smoothstep(13.0, 0.0, sternDx) * smoothstep(-1.2, 0.4, sternDx);
            float churn = 0.58 + 0.42 * sin(wp.x * 4.8 + uTime * 7.8 + sin(wp.y * 5.5));
            wakeMask += inWake * churn * 0.85;
          }

          // Tugboat small wake (sails -X at Z=24.0, stern is at uTugX + 3.2)
          float tugDx = wp.x - (uTugX + 2.6);
          float tugDz = abs(wp.y - 24.0);
          if (tugDx > -0.5 && tugDx < 7.0) {
            float spread = 0.35 + max(0.0, tugDx) * 0.12;
            float inTug = exp(-pow(tugDz / spread, 2.0)) * smoothstep(7.0, 0.0, tugDx) * smoothstep(-0.5, 0.3, tugDx);
            wakeMask += inTug * 0.45;
          }

          // Gentle wharf edge foam
          float edgeFoam = smoothstep(0.075, 0.0, vUv.y) * (0.55 + 0.45 * sin(wp.x * 2.2 - uTime * 2.1));
          float totalFoam = clamp(wakeMask + edgeFoam * 0.45, 0.0, 0.9);
          vec3 foamCol = mix(vec3(0.96, 0.94, 0.88), vec3(0.55, 0.62, 0.75), uNightFactor * 0.7);
          col = mix(col, foamCol, totalFoam);

          // Expanding raindrop concentric ripples during Bayou Sunshower
          if (uRainFactor > 0.02) {
            vec2 cell = floor(wp * 1.45);
            vec2 local = fract(wp * 1.45) - 0.5;
            float rnd = hash21(cell);
            float t = fract(uTime * 1.35 + rnd * 5.0);
            float dist = length(local);
            float ring = smoothstep(0.035, 0.0, abs(dist - t * 0.45)) * (1.0 - t);
            col += vec3(0.75, 0.82, 0.9) * ring * uRainFactor * 0.38;
          }

          // Subtle wave crest sheen
          col += vec3(0.06, 0.05, 0.03) * smoothstep(0.02, 0.07, vWaveH);

          gl_FragColor = vec4(col, 0.84);
        }
      `});const h=new E(c,this.surfaceMat);h.position.set(0,we.WATER_Y,i),this.group.add(h);const u=we.WATER_Y-we.BED_Y;this.cutawayMat=new Re({transparent:!0,side:_e,uniforms:{uTime:{value:0},uNightFactor:{value:.3},uMorningFactor:{value:0},uRainFactor:{value:0}},vertexShader:`
        uniform float uTime;
        uniform float uRainFactor;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          vec4 wp = modelMatrix * vec4(p, 1.0);
          if (uv.y > 0.5) {
            float w1 = sin(wp.x * 0.55 - uTime * 1.45 + wp.z * 0.35) * 0.042;
            float w2 = cos(wp.x * 1.15 - uTime * 2.1 - wp.z * 0.85) * 0.022;
            p.y += (w1 + w2) * (1.0 + uRainFactor * 0.45);
          }
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragmentShader:`
        uniform float uNightFactor;
        uniform float uMorningFactor;
        varying vec2 vUv;
        void main() {
          float goldenW = max(0.0, 1.0 - uMorningFactor - uNightFactor);
          vec3 topCol = vec3(0.24, 0.46, 0.48) * uMorningFactor
                      + vec3(0.32, 0.38, 0.34) * goldenW
                      + vec3(0.08, 0.14, 0.24) * uNightFactor;
          vec3 botCol = vec3(0.11, 0.20, 0.21) * uMorningFactor
                      + vec3(0.14, 0.16, 0.15) * goldenW
                      + vec3(0.02, 0.04, 0.09) * uNightFactor;

          vec3 col = mix(botCol, topCol, vUv.y);
          // Bright crisp water meniscus line along the very top edge
          float meniscus = smoothstep(0.92, 1.0, vUv.y);
          col += vec3(0.45, 0.48, 0.44) * meniscus * (1.0 - uNightFactor * 0.55);

          gl_FragColor = vec4(col, 0.66);
        }
      `});const f=new Ht(60,u,120,1),d=new E(f,this.cutawayMat);d.position.set(0,we.BED_Y+u*.5,we.RIVER_Z_MAX),this.group.add(d);const g=new Ht(n,u,24,1),_=new E(g,this.cutawayMat);_.rotation.y=-Math.PI/2,_.position.set(-60*.5,we.BED_Y+u*.5,i),this.group.add(_);const m=new E(g,this.cutawayMat);m.rotation.y=Math.PI/2,m.position.set(60*.5,we.BED_Y+u*.5,i),this.group.add(m),t.add(this.group)}update(t){this.surfaceMat.uniforms.uTime.value=t.time,this.surfaceMat.uniforms.uNightFactor.value=t.nightFactor,this.surfaceMat.uniforms.uMorningFactor.value=t.morningFactor,this.surfaceMat.uniforms.uRainFactor.value=t.rainFactor,this.surfaceMat.uniforms.uSunDir.value.copy(t.sunDirection),this.surfaceMat.uniforms.uSteamboatX.value=t.steamboatX,this.surfaceMat.uniforms.uTugX.value=t.tugX,this.cutawayMat.uniforms.uTime.value=t.time,this.cutawayMat.uniforms.uNightFactor.value=t.nightFactor,this.cutawayMat.uniforms.uMorningFactor.value=t.morningFactor,this.cutawayMat.uniforms.uRainFactor.value=t.rainFactor}}class Tg{group=new It;wettableMaterials=[];constructor(t){this.buildWalnutPlinth(),this.buildEarthCutaway(),this.buildStreetsAndSidewalks(),this.buildStreetcarTrackBed(),this.buildMoonwalkWharf(),this.buildBrassPlaque(),t.add(this.group)}trackWettable(t,e,n=.16){t.roughness=e,this.wettableMaterials.push({mat:t,baseRoughness:e,wetRoughness:n})}buildWalnutPlinth(){const t=Ft.getWoodPlanks("#3b2416","#21120a",6,3),e=new k({map:t,roughness:.42,metalness:.08}),n=new k({color:"#25150c",roughness:.36,metalness:.12}),i=new k({color:"#c9a148",roughness:.3,metalness:.85}),r=new E(new H(63.6,.72,53.2),n);r.position.set(0,-3.08,.8),r.receiveShadow=!0,r.castShadow=!0,this.group.add(r);const o=new E(new H(62.2,.56,51.8),e);o.position.set(0,-2.48,.8),o.receiveShadow=!0,o.castShadow=!0,this.group.add(o);const a=new E(new H(62.45,.07,52.05),i);a.position.set(0,-2.72,.8),this.group.add(a)}buildEarthCutaway(){const n=new k({color:"#3e2f24",roughness:.94}),i=new E(new H(60,1.32,42.6),n);i.position.set(0,-1.56,-2.7),i.receiveShadow=!0,this.group.add(i);const r=new k({color:"#5c4938",roughness:.92}),o=new E(new H(60,.92,42.6),r);o.position.set(0,-.46,-2.7),o.receiveShadow=!0,this.group.add(o);const a=new k({map:Ft.getBrick("#6c5646","#4a3d33",16,2),roughness:.9}),l=new E(new H(60,2.25,.45),a);l.position.set(0,-1.12,18.62),this.group.add(l)}buildStreetsAndSidewalks(){const t=new k({map:Ft.getFlagstone(24,16),roughness:.84,metalness:.04});this.trackWettable(t,.84,.22);const e=new E(new H(60,.16,42.6),t);e.position.set(0,.04,-2.7),e.receiveShadow=!0,this.group.add(e);const n=new k({map:Ft.getCobblestone(16,2),roughness:.82,metalness:.06});this.trackWettable(n,.82,.14);const i=new E(new H(60,.04,3.4),n);i.position.set(0,.11,-15.7),i.receiveShadow=!0,this.group.add(i);const r=new k({map:Ft.getCobblestone(16,2),color:"#d8cfc2",roughness:.82,metalness:.05});this.trackWettable(r,.82,.16);const o=new E(new H(60,.04,2.8),r);o.position.set(0,.11,-3.4),o.receiveShadow=!0,this.group.add(o);const a=new k({map:Ft.getFlagstone(6,2),color:"#e6dcc8",roughness:.78,metalness:.04});this.trackWettable(a,.78,.18);const l=new E(new H(19.6,.05,2.7),a);l.position.set(0,.115,-3.4),l.receiveShadow=!0,this.group.add(l);const c=new k({map:Ft.getCobblestone(2,10),roughness:.82,metalness:.06});this.trackWettable(c,.82,.14);for(const U of[-10,10]){const B=new E(new H(2.6,.045,22.8),c);B.position.set(U,.112,-2.7),B.receiveShadow=!0,this.group.add(B)}for(const U of[-17.6,17.6]){const B=new E(new H(1.4,.042,10.6),c);B.position.set(U,.112,2.5),B.receiveShadow=!0,this.group.add(B)}const h=new E(new H(60,.045,1.55),n);h.position.set(0,.112,7.82),h.receiveShadow=!0,this.group.add(h);const u=new k({map:Ft.getAsphalt(18,2),roughness:.85,metalness:.05});this.trackWettable(u,.85,.14);const f=new E(new H(60,.045,3.4),u);f.position.set(0,.112,10.3),f.receiveShadow=!0,this.group.add(f);const d=new k({color:"#e5b543",roughness:.65}),g=new Ht(1.15,.1);g.rotateX(-Math.PI/2);for(let U=-28.5;U<=28.5;U+=2.4){if(Math.abs(U- -10)<1.3||Math.abs(U)<1.5||Math.abs(U-10)<1.3)continue;const B=new E(g,d);B.position.set(U,.14,10.3),this.group.add(B)}const _=new k({color:"#ebe6da",roughness:.72}),m=new Ht(1.25,.24);m.rotateX(-Math.PI/2);for(const U of[-10,0,10])for(let B=-1.2;B<=1.21;B+=.48){const q=new E(m,_);q.position.set(U,.142,10.3+B),this.group.add(q)}const p=new k({map:Ft.getFlagstone(6,4),color:"#d9d1c3",roughness:.8});this.trackWettable(p,.8,.22);const w=[[0,-20.8,60,6.8],[-20.7,-9.2,18.6,8.8],[0,-9.2,17.4,8.8],[20.7,-9.2,18.6,8.8],[-24.2,2.5,11.6,9],[-14.1,2.5,5.4,9],[14.1,2.5,5.4,9],[24.2,2.5,11.6,9]];for(const[U,B,q,Y]of w){const j=new E(new H(q,.12,Y),p);j.position.set(U,.16,B),j.receiveShadow=!0,this.group.add(j)}const x=new k({color:"#1f2326",roughness:.45,metalness:.65}),v=new gt(.055,.075,.46,8),C=new Se(.075,8,6);for(let U=-8.2;U<=8.2;U+=2.05){if(Math.abs(U)<1.2)continue;const B=new E(v,x);B.position.set(U,.35,8.58),B.castShadow=!0,this.group.add(B);const q=new E(C,x);q.position.set(U,.59,8.58),this.group.add(q)}const y=new k({color:"#4f7a44",roughness:.92,metalness:0}),A=new E(new H(23.2,.24,4),y);A.position.set(-18.4,.22,14),A.receiveShadow=!0,this.group.add(A);const D=new gt(3.2,4.2,.28,16),S=new E(D,y);S.position.set(-22.5,.36,13.9),S.scale.set(1.4,1,.42),S.receiveShadow=!0,this.group.add(S);const M=new k({map:Ft.getBrick("#a5644e","#cbbba6",10,3),roughness:.84});this.trackWettable(M,.84,.2);const R=new E(new H(23.2,.22,4),M);R.position.set(18.4,.21,14),R.receiveShadow=!0,this.group.add(R);const F=new E(new H(13.6,.22,4),p);F.position.set(0,.21,14),F.receiveShadow=!0,this.group.add(F)}buildStreetcarTrackBed(){const t=new k({color:"#6b655c",roughness:.94}),e=new E(new H(60,.16,1.45),t);e.position.set(0,.18,16.7),e.receiveShadow=!0,this.group.add(e);const n=120,i=new H(.14,.06,.98),r=new k({color:"#4c3828",roughness:.9}),o=new yu(i,r,n),a=new Ee;for(let C=0;C<n;C++){const y=-29.75+C*.5;a.position.set(y,.27,16.7),a.updateMatrix(),o.setMatrixAt(C,a.matrix)}o.receiveShadow=!0,this.group.add(o);const l=new k({color:"#c2c7cc",roughness:.28,metalness:.88});for(const C of[16.4,17]){const y=new E(new H(60,.065,.055),l);y.position.set(0,.32,C),this.group.add(y)}const c=new k({color:"#1e352a",roughness:.42,metalness:.65}),h=new k({color:"#2d3136",roughness:.5,metalness:.7}),u=new gt(.045,.075,2.75,8),f=new H(.05,.05,.95),d=[-27,-19.5,-12,-4.5,3,10.5,18,25.5];for(const C of d){const y=new E(u,c);y.position.set(C,1.56,15.96),y.castShadow=!0,this.group.add(y);const A=new E(f,c);A.position.set(C,2.76,16.42),this.group.add(A);const D=new E(new H(.035,.035,.55),c);D.position.set(C,2.58,16.22),D.rotation.x=.58,this.group.add(D)}const g=new E(new gt(.015,.015,60,6),h);g.rotation.z=Math.PI/2,g.position.set(0,2.72,16.7),this.group.add(g);const _=new It,m=new k({color:"#244736",roughness:.6}),p=new k({color:"#394c57",roughness:.7}),w=new E(new H(3.2,.14,.85),new k({color:"#9c9284",roughness:.85}));w.position.set(0,.25,0),_.add(w);for(const C of[-1.35,1.35]){const y=new E(new gt(.04,.045,1.25,6),m);y.position.set(C,.92,-.25),y.castShadow=!0,_.add(y)}const x=new E(new H(3.1,.09,.9),p);x.position.set(0,1.55,-.05),x.rotation.x=.14,x.castShadow=!0,_.add(x);const v=new E(new H(1.4,.24,.05),new k({map:Ft.getSign("streetcar_stop","STREETCAR STOP","FRENCH MARKET","#18422e","#f8ebd0","#d8ae4e",256,80),roughness:.45}));v.position.set(0,1.35,.32),_.add(v),_.position.set(12.2,0,15.82),this.group.add(_)}buildMoonwalkWharf(){const t=Ft.getWoodPlanks("#886649","#573c26",22,2),e=new k({map:t,roughness:.86});this.trackWettable(e,.86,.25);const n=new E(new H(60,.18,1.5),e);n.position.set(0,.34,18.12),n.receiveShadow=!0,n.castShadow=!0,this.group.add(n);const i=new k({color:"#423022",roughness:.92}),r=new gt(.11,.13,2.85,8);for(let d=-29;d<=29;d+=2.35){const g=new E(r,i);g.position.set(d,-.78,18.82),g.castShadow=!0,this.group.add(g)}const o=new E(new H(60,.18,.16),i);o.position.set(0,.16,18.86),this.group.add(o);const a=new k({color:"#20262a",roughness:.45,metalness:.65}),l=new gt(.032,.036,.62,6);for(let d=-29.2;d<=29.2;d+=2){if(d>-18.2&&d<-14.8)continue;const g=new E(l,a);g.position.set(d,.72,18.78),this.group.add(g)}const c=(d,g)=>{const _=g-d,m=(d+g)*.5;for(const p of[.98,.72]){const w=new E(new H(_,.035,.04),a);w.position.set(m,p,18.78),this.group.add(w)}};c(-29.2,-18.4),c(-14.6,29.2);const h=new k({color:"#1b1d20",roughness:.4,metalness:.75});for(const d of[-22,-14.2,-6,6,15,23]){const g=new E(new gt(.11,.14,.34,8),h);g.position.set(d,.56,18.62),this.group.add(g);const _=new E(new gt(.15,.12,.08,8),h);_.position.set(d,.74,18.62),this.group.add(_)}const u=new E(new H(3.2,.14,1.35),e);u.position.set(-16.5,we.WATER_Y+.22,19.45),u.receiveShadow=!0,this.group.add(u);const f=new E(new H(1.1,.08,1.45),e);f.position.set(-16.5,.05,18.92),f.rotation.x=.45,this.group.add(f);for(const[d,g]of[[-17.95,20],[-15.05,20]]){const _=new E(new gt(.1,.11,2.5,8),i);_.position.set(d,-.9,g),this.group.add(_)}}buildBrassPlaque(){const t=new k({color:"#2a180d",roughness:.38,metalness:.15}),e=Ft.getBrassPlaque(),n=new k({map:e,roughness:.28,metalness:.78}),i=new It,r=new E(new H(8.9,1.04,.18),t);i.add(r);const o=new E(new Ht(8.6,.88),n);o.position.z=.095,i.add(o),i.position.set(0,-2.76,27.36),i.rotation.x=-.34,this.group.add(i)}update(t){for(const e of this.wettableMaterials)e.mat.roughness=pe.lerp(e.baseRoughness,e.wetRoughness,t.rainFactor),e.mat.metalness=pe.lerp(.05,.22,t.rainFactor)}}class Ag{group=new It;glowingWindows=[];cafeLights=[];cathedralUplightMat;signGlowMaterials=[];constructor(t){this.buildStLouisCathedral(),this.buildCabildoAndPresbytere(),this.buildJacksonSquare(),this.buildPontalbaBuildings(),this.buildCafeDuMonde(),this.buildWashingtonArtilleryPark(),this.buildFrenchMarketStalls(),this.buildRiverfrontGazebo(),t.add(this.group)}createGlowingWindowMat(t="#ffd27d",e=1.35,n=0){const i=Ft.getWindowGlass(t,Math.floor(n*17)+1),r=new k({map:i.map,emissive:new rt(t),emissiveMap:i.emissive,emissiveIntensity:.35,roughness:.2,metalness:.15});return this.glowingWindows.push({mat:r,maxIntensity:e,offset:n}),r}buildStLouisCathedral(){const t=new It,e=new k({map:Ft.getStucco("#f4ebd9",11),roughness:.86}),n=new k({color:"#fbf5e8",roughness:.78}),i=new k({map:Ft.getSlateRoof("#547491",3,4),roughness:.56,metalness:.14}),r=new k({color:"#e6be58",roughness:.25,metalness:.9}),o=new k({color:"#5a3622",roughness:.72}),a=this.createGlowingWindowMat("#ffbe66",1.85,.1);for(let y=0;y<3;y++){const A=new E(new H(7.9-y*.35,.12,.55),new k({color:"#d7cdb9",roughness:.82}));A.position.set(0,.22+y*.11,3.4-y*.22),A.receiveShadow=!0,t.add(A)}const l=new E(new H(7.4,5.1,6.2),e);l.position.set(0,2.75,0),l.castShadow=!0,l.receiveShadow=!0,t.add(l);const c=new $i;c.moveTo(-3.8,0),c.lineTo(0,2.1),c.lineTo(3.8,0),c.closePath();const h=new Yn(c,{depth:5.9,bevelEnabled:!1});h.translate(0,0,-2.95);const u=new E(h,i);u.position.set(0,5.25,-.15),u.castShadow=!0,t.add(u);for(const y of[2.7,5.22]){const A=new E(new H(7.72,.2,6.45),n);A.position.set(0,y,.05),A.castShadow=!0,t.add(A)}for(const y of[-3.52,-1.85,-1.05,1.05,1.85,3.52]){const A=new E(new H(.24,4.95,.26),n);A.position.set(y,2.75,3.12),t.add(A)}const f=new E(new H(2.65,2.45,2.3),e);f.position.set(0,6.35,2.15),f.castShadow=!0,t.add(f);const d=new ge(2.05,1.05,4);d.rotateY(Math.PI/4);const g=new E(d,n);g.scale.set(1.22,1,.26),g.position.set(0,5.78,3.16),t.add(g);const _=new E(new xr(.62,24),new k({map:Ft.getClockFace(),emissive:new rt("#ffe2a8"),emissiveMap:Ft.getClockFace(),emissiveIntensity:.22,roughness:.4}));_.position.set(0,6.48,3.33),this.glowingWindows.push({mat:_.material,maxIntensity:.72,offset:.5}),t.add(_);const m=new E(new gt(1.18,1.28,.3,8),n);m.position.set(0,7.62,2.15),t.add(m);for(let y=0;y<8;y++){const A=y/8*Math.PI*2,D=new E(new gt(.08,.09,1.35,6),n);D.position.set(Math.cos(A)*.94,8.32,2.15+Math.sin(A)*.94),D.castShadow=!0,t.add(D)}const p=new E(new ge(.28,.46,10),new k({color:"#a07834",roughness:.35,metalness:.8}));p.position.set(0,8.32,2.15),t.add(p);const w=new E(new gt(1.15,1.2,.26,8),n);w.position.set(0,9.05,2.15),t.add(w);const x=new E(new ge(1.06,3.85,6),i);x.position.set(0,11.08,2.15),x.castShadow=!0,t.add(x);const v=(y,A,D,S)=>{const M=new E(new H(.08*S,.72*S,.08*S),r);M.position.set(y,A+.32*S,D),t.add(M);const R=new E(new H(.42*S,.08*S,.08*S),r);R.position.set(y,A+.46*S,D),t.add(R)};v(0,12.95,2.15,1.1);for(const y of[-2.85,2.85]){const A=new E(new H(1.65,2.1,1.65),e);A.position.set(y,6.22,2.38),A.castShadow=!0,t.add(A);const D=new E(new H(1.82,.22,1.82),n);D.position.set(y,7.3,2.38),t.add(D);const S=new E(new H(.56,1.05,.08),new k({color:"#3b4a52",roughness:.7}));S.position.set(y,6.26,3.21),t.add(S);const M=new E(new ge(.84,3,6),i);M.position.set(y,8.88,2.38),M.castShadow=!0,t.add(M),v(y,10.34,2.38,.78)}for(const y of[-2.65,0,2.65]){const A=y===0,D=A?1.25:.85,S=A?1.95:1.55,M=new E(new H(D+.24,S+.16,.18),n);M.position.set(y,.45+S*.5,3.12),t.add(M);const R=new E(new H(D,S,.16),o);R.position.set(y,.45+S*.5,3.16),t.add(R);const F=new E(new xr(D*.44,16,0,Math.PI),a);F.position.set(y,.45+S,3.26),t.add(F);const U=new E(new Ht(A?1:.68,1.48),a);U.position.set(y,3.92,3.14),t.add(U)}for(const y of[-1,1])for(const A of[-1.8,-.4,1]){const D=new E(new Ht(.76,1.75),a);D.position.set(y*3.72,3.25,A),D.rotation.y=y*Math.PI/2,t.add(D)}this.cathedralUplightMat=new Ae({map:Ft.getSoftGlow(),color:"#ffcf86",transparent:!0,opacity:0,blending:oi,depthWrite:!1});const C=new E(new Ht(8.5,6.2),this.cathedralUplightMat);C.position.set(0,3.4,3.38),t.add(C),t.position.set(0,0,-8.9),Je(t,"cathedral"),this.group.add(t)}buildCabildoAndPresbytere(){const t=new k({map:Ft.getStucco("#e8dcc6",23),roughness:.86}),e=new k({color:"#f3ead9",roughness:.8}),n=new k({map:Ft.getSlateRoof("#566a7e",4,2),roughness:.6}),i=new k({color:"#1b1f24",roughness:.42,metalness:.68}),r=new k({map:Ft.getWroughtIronFiligree(),alphaTest:.45,side:_e,roughness:.45,metalness:.65}),o=new k({color:"#2b5241",roughness:.72}),a=[{x:-6.55,seed:1.2},{x:6.55,seed:2.4}];for(const l of a){const c=new It,h=5,u=5.6,f=new E(new H(h,2.35,u),t);f.position.set(0,3.2,0),f.castShadow=!0,f.receiveShadow=!0,c.add(f);const d=new E(new H(h-.15,2,u-.6),t);d.position.set(0,1.15,-.26),d.castShadow=!0,c.add(d);const g=5,_=h/(g-1);for(let y=0;y<g;y++){const A=-h*.5+y*_,D=new E(new H(.28,2.05,.42),e);D.position.set(A,1.15,u*.5-.15),D.castShadow=!0,c.add(D)}for(const y of[2.15,4.38]){const A=new E(new H(h+.24,.16,u+.24),e);A.position.set(0,y,0),c.add(A)}const m=new gt(h*.52,h*.71,1.48,4);m.rotateY(Math.PI/4);const p=new E(m,n);p.scale.set(1,1,u/h),p.position.set(0,5.15,0),p.castShadow=!0,c.add(p);const w=new E(new ge(1.15,.72,4),e);w.rotateY(Math.PI/4),w.scale.set(1.2,1,.22),w.position.set(0,4.78,u*.5+.04),c.add(w);const x=this.createGlowingWindowMat("#ffd082",1.35,l.seed);for(let y=0;y<4;y++){const A=-h*.5+(y+.5)*_,D=new E(new Ht(.62,1.25),x);D.position.set(A,3.22,u*.5+.02),c.add(D);for(const M of[-1,1]){const R=new E(new H(.22,1.25,.05),o);R.position.set(A+M*.42,3.22,u*.5+.03),c.add(R)}const S=new E(new Ht(.65,1.15),x);S.position.set(A,1.15,u*.5-.54),c.add(S)}const v=new E(new H(h+.1,.08,.65),i);v.position.set(0,2.38,u*.5+.32),c.add(v);const C=new E(new Ht(h+.1,.54),r);C.position.set(0,2.68,u*.5+.64),c.add(C);for(const y of[-1.4,1.4]){const A=new E(new H(.6,.66,.55),e);A.position.set(y,4.98,u*.5-.45),c.add(A);const D=new E(new ge(.48,.34,4),n);D.rotateY(Math.PI/4),D.position.set(y,5.45,u*.5-.45),c.add(D);const S=new E(new Ht(.4,.48),x);S.position.set(y,4.98,u*.5-.17),c.add(S)}c.position.set(l.x,0,-8.8),Je(c,"cathedral"),this.group.add(c)}}buildJacksonSquare(){const t=new It,e=16.6,n=8.4,i=new k({map:Ft.getBrick("#a8614c","#cec0ab",8,4),roughness:.85}),r=new E(new H(e+.4,.14,n+.4),i);r.position.set(0,.16,0),r.receiveShadow=!0,t.add(r);const o=new k({color:"#487941",roughness:.92}),a=new E(new H(e-.55,.06,n-.55),o);a.position.set(0,.24,0),a.receiveShadow=!0,t.add(a);const l=new k({map:Ft.getBrick("#b77054","#d4c6b0",6,2),roughness:.82}),c=new E(new H(e-.2,.075,1.15),l);c.position.set(0,.25,0),c.receiveShadow=!0,t.add(c);const h=new E(new H(1.25,.075,n-.2),l);h.position.set(0,.25,0),h.receiveShadow=!0,t.add(h);const u=Math.hypot(e-1.2,n-1.2),f=Math.atan2(n-1.2,e-1.2);for(const $ of[-1,1]){const ht=new E(new H(u,.072,.72),l);ht.position.set(0,.248,0),ht.rotation.y=$*f,ht.receiveShadow=!0,t.add(ht)}const d=new E(new gt(2.65,2.72,.085,32),new k({map:Ft.getFlagstone(4,4),roughness:.8}));d.position.set(0,.26,0),d.receiveShadow=!0,t.add(d);const g=new E(new gt(1.55,1.62,.14,24),new k({color:"#453122",roughness:.95}));g.position.set(0,.34,0),t.add(g);const _=["#d94a64","#f28b9c","#f2c14e","#e55c47","#b84c8f"],m=new vn(.14,0);for(let $=0;$<24;$++){const ht=$/24*Math.PI*2,Ut=1.05+$%2*.34,_t=new E(m,new k({color:_[$%_.length],roughness:.82}));_t.position.set(Math.cos(ht)*Ut,.46,Math.sin(ht)*Ut),_t.scale.set(1.1,.8,1.1),t.add(_t)}const p=new k({color:"#dfd6c4",roughness:.76}),w=new k({color:"#4b6e61",roughness:.42,metalness:.76}),x=new E(new H(1.25,.24,1.55),p);x.position.set(0,.48,0),x.castShadow=!0,t.add(x);const v=new E(new H(.86,1.02,1.15),p);v.position.set(0,1.08,0),v.castShadow=!0,t.add(v);const C=new E(new H(.98,.12,1.28),p);C.position.set(0,1.64,0),t.add(C);const y=new It,A=new E(new Ts(.17,.56,6,10),w);A.rotation.x=Math.PI/2-.32,A.position.set(0,.56,.04),A.castShadow=!0,y.add(A);for(const $ of[-.09,.09]){const ht=new E(new gt(.045,.035,.52,6),w);ht.position.set($,.26,-.18),ht.rotation.x=-.15,y.add(ht)}for(const $ of[-.09,.09]){const ht=new E(new gt(.04,.032,.42,6),w);ht.position.set($,.65,.36),ht.rotation.x=.95,y.add(ht)}const D=new E(new gt(.08,.13,.36,8),w);D.position.set(0,.85,.32),D.rotation.x=.25,y.add(D);const S=new E(new H(.12,.14,.26),w);S.position.set(0,.98,.42),S.rotation.x=.35,y.add(S);const M=new E(new ge(.06,.42,6),w);M.position.set(0,.36,-.34),M.rotation.x=-.4,y.add(M);const R=new E(new gt(.08,.11,.42,8),w);R.position.set(0,.92,-.02),y.add(R);const F=new E(new Se(.075,8,8),w);F.position.set(0,1.18,-.02),y.add(F);const U=new E(new gt(.028,.028,.28,6),w);U.position.set(.12,1.16,.04),U.rotation.z=-.55,y.add(U);const B=new E(new ge(.11,.08,4),w);B.position.set(.22,1.29,.06),B.scale.set(1.5,1,.7),y.add(B),y.position.set(0,1.7,0),t.add(y);const q=new k({color:"#181c20",roughness:.45,metalness:.68}),Y=new k({map:Ft.getWroughtIronFiligree(),alphaTest:.45,side:_e,roughness:.45,metalness:.65}),j=($,ht,Ut,_t)=>{const Zt=Math.hypot(Ut-$,_t-ht),st=($+Ut)*.5,nt=(ht+_t)*.5,I=Math.atan2(_t-ht,Ut-$),Lt=new E(new Ht(Zt,.68),Y);Lt.position.set(st,.56,nt),Lt.rotation.y=-I,t.add(Lt);const ot=new E(new H(Zt,.05,.05),q);ot.position.set(st,.9,nt),ot.rotation.y=-I,t.add(ot)},W=e*.5,lt=n*.5,ft=.85;for(const $ of[-lt,lt])j(-W,$,-ft,$),j(ft,$,W,$);for(const $ of[-W,W])j($,-lt,$,-ft),j($,ft,$,lt);const Tt=[[-W,-lt],[W,-lt],[-W,lt],[W,lt],[-ft,-lt],[ft,-lt],[-ft,lt],[ft,lt],[-W,-ft],[-W,ft],[W,-ft],[W,ft]];for(const[$,ht]of Tt){const Ut=new E(new H(.32,.98,.32),i);Ut.position.set($,.68,ht),Ut.castShadow=!0,t.add(Ut);const _t=new E(new H(.4,.1,.4),p);_t.position.set($,1.2,ht),t.add(_t)}const Vt=new k({color:"#6b4728",roughness:.65}),Kt=($,ht,Ut,_t)=>{const Zt=new E(new H(.48,.58,.045),Vt);Zt.position.set($,.58,ht),Zt.rotation.y=Ut,Zt.castShadow=!0;const st=new E(new Ht(.4,.5),new k({map:Ft.getMiniPainting(_t),roughness:.55}));st.position.z=.026,Zt.add(st),t.add(Zt)};[-6.8,-5.6,-4.4,-3.2,-2,2,3.2,4.4,5.6,6.8].forEach(($,ht)=>Kt($,-lt-.06,Math.PI,ht)),[-3,-2,2,3].forEach(($,ht)=>{Kt(-W-.06,$,-Math.PI/2,ht+2),Kt(W+.06,$,Math.PI/2,ht+5)});const At=[[-4.6,-2.1],[4.6,-2.1],[-4.6,2.1],[4.6,2.1]];for(const[$,ht]of At)for(let Ut=0;Ut<5;Ut++){const _t=new E(m,new k({color:_[(Ut+Math.abs(Math.round($)))%_.length],roughness:.8}));_t.position.set($+Math.cos(Ut*1.25)*.45,.34,ht+Math.sin(Ut*1.25)*.35),t.add(_t)}t.position.set(0,0,2.5),Je(t,"jackson-square"),this.group.add(t)}buildPontalbaBuildings(){const t=new k({map:Ft.getBrick("#9e4637","#cfc1ad",5,3),roughness:.84}),e=new k({color:"#e6dcc8",roughness:.78}),n=new k({map:Ft.getSlateRoof("#566b7e",6,3),roughness:.58}),i=new k({color:"#214734",roughness:.72}),r=new k({color:"#171b20",roughness:.42,metalness:.7}),o=new k({map:Ft.getWroughtIronFiligree(),alphaTest:.45,side:_e,roughness:.42,metalness:.68}),a=new k({color:"#2f6e3a",roughness:.85}),l=new k({color:"#d43366",roughness:.78}),c=[{x:-14.1,faceDir:1,awningA:"#1d563c",awningB:"#f4ebda",seed:3.1},{x:14.1,faceDir:-1,awningA:"#7a2530",awningB:"#f4ebda",seed:4.7}];for(const h of c){const u=new It,f=4.6,d=8.4,g=4.6,_=new E(new H(f,g,d),t);_.position.set(0,g*.5+.2,0),_.castShadow=!0,_.receiveShadow=!0,u.add(_);const m=new $i;m.moveTo(-f*.52,0),m.lineTo(0,1.35),m.lineTo(f*.52,0),m.closePath();const p=new Yn(m,{depth:d+.16,bevelEnabled:!1});p.translate(0,0,-8.56*.5);const w=new E(p,n);w.position.set(0,g+.2,0),w.castShadow=!0,u.add(w);for(const M of[-2.8,0,2.8]){const R=new E(new H(.42,1.25,.52),t);R.position.set(-h.faceDir*.6,g+1.18,M),R.castShadow=!0,u.add(R)}const x=this.createGlowingWindowMat("#ffd180",1.4,h.seed),v=this.createGlowingWindowMat("#ffbe6b",1.2,h.seed+.7);for(const M of[-3,-1,1,3]){const R=new E(new H(.62,.64,.6),e);R.position.set(h.faceDir*1.45,g+.62,M),u.add(R);const F=new E(new ge(.48,.34,4),n);F.rotateY(Math.PI/4),F.position.set(h.faceDir*1.45,g+1.08,M),u.add(F);const U=new E(new Ht(.4,.46),x);U.position.set(h.faceDir*1.77,g+.62,M),U.rotation.y=h.faceDir*Math.PI/2,u.add(U)}const C=h.faceDir*(f*.5),y=.72;for(const M of[1.75,3.25]){const R=new E(new H(y,.08,d+.25),r);R.position.set(C+h.faceDir*(y*.5),M,0),R.castShadow=!0,u.add(R);const F=new E(new Ht(d+.25,.52),o);F.position.set(C+h.faceDir*y,M+.3,0),F.rotation.y=h.faceDir*Math.PI/2,u.add(F);for(const U of[-d*.5-.12,d*.5+.12]){const B=new E(new Ht(y,.52),o);B.position.set(C+h.faceDir*(y*.5),M+.3,U),u.add(B)}}for(let M=-d*.5;M<=d*.5+.01;M+=d/5){const R=new E(new gt(.036,.042,g,6),r);R.position.set(C+h.faceDir*(y-.05),g*.5+.2,M),R.castShadow=!0,u.add(R)}[-3.3,-1.98,-.66,.66,1.98,3.3].forEach((M,R)=>{const F=R%2===0?x:v,U=new E(new Ht(.84,1.12),F);U.position.set(C+h.faceDir*.02,.92,M),U.rotation.y=h.faceDir*Math.PI/2,u.add(U);for(const B of[2.42,3.92]){const q=new E(new Ht(.56,1.08),F);q.position.set(C+h.faceDir*.02,B,M),q.rotation.y=h.faceDir*Math.PI/2,u.add(q);for(const Y of[-1,1]){const j=new E(new H(.05,1.08,.2),i);j.position.set(C+h.faceDir*.04,B,M+Y*.38),u.add(j)}}if(R%2===0){const B=new E(new vn(.24,1),a);B.position.set(C+h.faceDir*(y+.05),2.1,M),B.scale.set(.8,1.25,1.25),u.add(B);const q=new E(new vn(.14,0),l);q.position.set(C+h.faceDir*(y+.14),2.22,M+.1),u.add(q)}});const D=new k({map:Ft.getAwningStripes(h.awningA,h.awningB,10),roughness:.78,side:_e}),S=new E(new H(f-.5,.08,.85),D);S.position.set(0,1.56,d*.5+.36),S.rotation.x=.36,S.castShadow=!0,u.add(S);for(const M of[-1.25,0,1.25])for(const R of[2.42,3.92]){const F=new E(new Ht(.56,1.08),x);F.position.set(M,R,d*.5+.02),u.add(F);for(const U of[-1,1]){const B=new E(new H(.2,1.08,.05),i);B.position.set(M+U*.38,R,d*.5+.03),u.add(B)}}u.position.set(h.x,0,2.5),Je(u,"pontalba"),this.group.add(u)}}buildCafeDuMonde(){const t=new It,e=9.8,n=3.5,i=new E(new H(e+.4,.16,n+.4),new k({map:Ft.getFlagstone(6,2),color:"#ded4c2",roughness:.76}));i.position.set(0,.32,0),i.receiveShadow=!0,t.add(i);const r=new k({map:Ft.getStucco("#f2ead8",42),roughness:.82}),o=new E(new H(3.8,1.65,1.35),r);o.position.set(0,1.22,-.78),o.castShadow=!0,t.add(o);const a=new E(new Ht(3,.78),this.createGlowingWindowMat("#ffe09e",1.65,.25));a.position.set(0,1.35,-.09),t.add(a);const l=new k({color:"#1b5037",roughness:.45,metalness:.4}),c=[-4.6,-2.3,0,2.3,4.6],h=[-1.55,1.55];for(const S of c)for(const M of h){if(Math.abs(S)<1.5&&M<0)continue;const R=new E(new gt(.055,.07,1.9,8),l);R.position.set(S,1.32,M),R.castShadow=!0,t.add(R)}const u=new k({map:Ft.getAwningStripes("#16623d","#f8f5ec",26),roughness:.72,side:_e}),f=Math.hypot(n*.56,.92),d=Math.atan2(.92,n*.56),g=new E(new Ht(e+.45,f),u);g.position.set(0,2.68,-n*.28),g.rotation.x=-Math.PI/2+d,g.castShadow=!0,g.receiveShadow=!0,t.add(g);const _=new E(new Ht(e+.45,f),u);_.position.set(0,2.68,n*.28),_.rotation.x=-Math.PI/2-d,_.castShadow=!0,_.receiveShadow=!0,t.add(_);const m=new Ht(e+.45,.34);for(const S of[-n*.55,n*.55]){const M=new E(m,u);M.position.set(0,2.12,S),t.add(M)}const p=Ft.getSign("cafe_du_monde","CAFÉ DU MONDE","ORIGINAL FRENCH MARKET · BEIGNETS & COFFEE","#104d2f","#fcf6e3","#e5be5c",512,140),w=new k({map:p,emissive:new rt("#fff2cc"),emissiveMap:p,emissiveIntensity:.35,roughness:.4});this.signGlowMaterials.push(w);for(const S of[-n*.56-.16,n*.56+.16]){const M=new E(new H(5.1,.72,.09),w);M.position.set(0,2.34,S),t.add(M)}const x=new Se(.055,6,6);for(let S=-4.2;S<=4.2;S+=.84)for(const M of[-.7,.85]){const R=new Ae({color:"#ffdf94"});this.cafeLights.push(R);const F=new E(x,R);F.position.set(S,2.12-Math.abs(Math.sin(S*.8))*.08,M),t.add(F)}const v=new k({color:"#f5f1e8",roughness:.3}),C=new k({color:"#1b2024",roughness:.5,metalness:.6}),y=new k({color:"#ffffff",roughness:.9}),A=new k({color:"#e6dcc5",roughness:.4}),D=[[-3.8,-.75],[-2.5,-.75],[-3.8,.65],[-2.5,.65],[-1.1,.72],[.2,.72],[1.5,.72],[2.8,.65],[4,.65],[2.8,-.75],[4,-.75]];for(const[S,M]of D){const R=new It,F=new E(new gt(.28,.28,.04,12),v);F.position.y=.74,F.castShadow=!0,R.add(F);const U=new E(new gt(.03,.05,.34,6),C);U.position.y=.56,R.add(U);const B=new E(new gt(.09,.07,.02,8),A);B.position.set(-.06,.77,.02),R.add(B);for(const[q,Y]of[[-.08,.01],[-.04,.04],[-.05,-.01]]){const j=new E(new H(.045,.032,.045),y);j.position.set(q,.795,Y),j.rotation.y=q*14,R.add(j)}for(const q of[.09,.03]){const Y=new E(new gt(.028,.022,.045,6),A);Y.position.set(q,.785,-.06),R.add(Y)}for(const q of[-1,1]){const Y=new E(new gt(.11,.11,.03,8),l);Y.position.set(q*.34,.58,0),R.add(Y);const j=new E(new H(.03,.24,.18),C);j.position.set(q*.44,.7,0),R.add(j)}R.position.set(S,0,M),t.add(R)}t.position.set(13.2,0,13.95),Je(t,"cafe-du-monde"),this.group.add(t)}buildWashingtonArtilleryPark(){const t=new It,e=new k({map:Ft.getBrick("#a85d48","#d2c2ac",6,2),roughness:.84}),n=new k({color:"#dcd2bf",roughness:.78}),i=new k({color:"#1b2024",roughness:.42,metalness:.65}),r=5;for(let d=0;d<r;d++){const g=11.4-d*.65,_=3.5-d*.48,m=new E(new H(g,.2,_),d%2===0?e:n);m.position.set(0,.35+d*.19,.24*d),m.receiveShadow=!0,m.castShadow=!0,t.add(m)}const o=new E(new H(8.6,.05,.05),i);o.position.set(0,1.72,1.65),t.add(o);for(let d=-4.2;d<=4.21;d+=1.4){const g=new E(new gt(.03,.03,.56,6),i);g.position.set(d,1.46,1.65),t.add(g)}const a=new It,l=new k({color:"#8f7238",roughness:.35,metalness:.82}),c=new k({color:"#5b3c25",roughness:.8}),h=new E(new gt(.075,.12,.95,10),l);h.rotation.x=Math.PI/2-.14,h.position.set(0,.34,.06),h.castShadow=!0,a.add(h);const u=new wn(.2,.035,6,14);for(const d of[-.22,.22]){const g=new E(u,c);g.rotation.y=Math.PI/2,g.position.set(d,.22,0),a.add(g)}const f=new E(new H(.32,.12,.72),c);f.position.set(0,.22,-.14),a.add(f),a.position.set(0,1.22,.92),t.add(a),t.position.set(0,0,14),Je(t,"jackson-square"),this.group.add(t)}buildFrenchMarketStalls(){const t=new It,e=new k({color:"#5c4028",roughness:.82}),n=[{x:21,colA:"#b83d35",colB:"#f5ebd6",crateCol:"#e87e24"},{x:23.8,colA:"#2a6f75",colB:"#f5ebd6",crateCol:"#69a84f"},{x:26.6,colA:"#c98a2c",colB:"#f5ebd6",crateCol:"#c73a3a"}];for(const i of n){const r=new It;for(const c of[-1.05,1.05])for(const h of[-.95,.95]){const u=new E(new gt(.04,.045,1.55,6),e);u.position.set(c,1.05,h),u.castShadow=!0,r.add(u)}const o=new E(new H(2.35,.12,2.2),new k({map:Ft.getAwningStripes(i.colA,i.colB,10),roughness:.78}));o.position.set(0,1.88,0),o.rotation.x=.12,o.castShadow=!0,r.add(o);const a=new E(new H(1.9,.42,.72),e);a.position.set(0,.55,.25),r.add(a);const l=new k({color:i.crateCol,roughness:.65});for(const c of[-.55,0,.55]){const h=new E(new vn(.18,0),l);h.position.set(c,.84,.25),h.scale.set(1.2,.7,1.1),r.add(h)}r.position.set(i.x,0,14),t.add(r)}Je(t,"cafe-du-monde"),this.group.add(t)}buildRiverfrontGazebo(){const t=new It,e=new k({color:"#f4efe4",roughness:.72}),n=new k({color:"#274d3d",roughness:.62}),i=new E(new gt(1.75,1.85,.34,8),e);i.position.y=.45,i.receiveShadow=!0,i.castShadow=!0,t.add(i);for(let c=0;c<8;c++){const h=c/8*Math.PI*2,u=new E(new gt(.045,.05,1.55,6),e);u.position.set(Math.cos(h)*1.52,1.38,Math.sin(h)*1.52),u.castShadow=!0,t.add(u)}const r=new E(new ge(2.05,1.15,8),n);r.position.y=2.7,r.castShadow=!0,t.add(r);const o=new E(new Se(.12,8,8),new k({color:"#dfba56",roughness:.3,metalness:.85}));o.position.y=3.32,t.add(o);const a=new Ae({color:"#ffdf92"});this.cafeLights.push(a);const l=new E(new Se(.12,8,8),a);l.position.y=1.98,t.add(l),t.position.set(-15.5,0,14),this.group.add(t)}update(t){const e=pe.clamp(t.goldenFactor*.42+t.nightFactor*1,.03,1);for(const i of this.glowingWindows){const r=.95+.05*Math.sin(t.time*1.7+i.offset*10);i.mat.emissiveIntensity=i.maxIntensity*e*r}const n=new rt().lerpColors(new rt("#c8baa0"),new rt("#ffe088"),pe.clamp(t.goldenFactor*.75+t.nightFactor*1,0,1));for(const i of this.cafeLights)i.color.copy(n);for(const i of this.signGlowMaterials)i.emissiveIntensity=pe.lerp(.12,.92,e);this.cathedralUplightMat.opacity=t.nightFactor*.24+t.goldenFactor*.06}}class Rg{group=new It;windowMats=[];neonMats=[];stringBulbMats=[];ironMat;filigreeMat;trimMat;fernMat;bougMat;constructor(t){this.ironMat=new k({color:"#171b20",roughness:.42,metalness:.68}),this.filigreeMat=new k({map:Ft.getWroughtIronFiligree(),alphaTest:.45,side:_e,roughness:.45,metalness:.65}),this.trimMat=new k({color:"#f2e8d4",roughness:.8}),this.fernMat=new k({color:"#2f6e3a",roughness:.85}),this.bougMat=new k({color:"#d8386d",roughness:.78});const e=this.getTownhouseLayout();for(const n of e){const i=this.buildTownhouse(n);n.landmarkTag&&Je(i,n.landmarkTag),this.group.add(i)}this.buildRoyalStreetFestoonLights(),t.add(this.group)}getTownhouseLayout(){return[{x:-26.2,z:-21.1,w:5.2,d:4.8,floors:3,color:"#df9c78",shutterColor:"#214738",roofStyle:"slate",faceDir:"south",hasBalcony:!0,awningColor:"#7a2730",hasBeads:!0,landmarkTag:"royal-jazz",seed:1},{x:-20.8,z:-21.1,w:5,d:4.6,floors:2,color:"#e6c06a",shutterColor:"#263a4f",roofStyle:"terracotta",faceDir:"south",hasBalcony:!0,neon:{text:"PO-BOYS",glow:"#ff9447"},landmarkTag:"royal-jazz",seed:2},{x:-15.6,z:-21.1,w:4.8,d:4.9,floors:3,color:"#8db5a0",shutterColor:"#1f362c",roofStyle:"parapet",faceDir:"south",hasBalcony:!0,hasBeads:!0,landmarkTag:"royal-jazz",seed:3},{x:-10.3,z:-21.1,w:5.2,d:4.7,floors:3,color:"#b45a4a",shutterColor:"#253b31",roofStyle:"slate",faceDir:"south",hasBalcony:!0,awningColor:"#1c533c",neon:{text:"JAZZ",glow:"#ff528e"},hasBeads:!0,landmarkTag:"royal-jazz",seed:4},{x:-4.9,z:-21.1,w:5,d:4.6,floors:2,color:"#ebd8b2",shutterColor:"#4a232b",roofStyle:"terracotta",faceDir:"south",hasBalcony:!0,landmarkTag:"royal-jazz",seed:5},{x:.3,z:-21.1,w:4.9,d:5,floors:3,color:"#6ea3a8",shutterColor:"#1c2b36",roofStyle:"slate",faceDir:"south",hasBalcony:!0,neon:{text:"BRASS",glow:"#4ce8ff"},hasBeads:!0,landmarkTag:"royal-jazz",seed:6},{x:5.5,z:-21.1,w:5,d:4.7,floors:2,color:"#e5a499",shutterColor:"#264d3b",roofStyle:"parapet",faceDir:"south",hasBalcony:!0,awningColor:"#284966",landmarkTag:"royal-jazz",seed:7},{x:10.9,z:-21.1,w:5.2,d:4.8,floors:3,color:"#d89b49",shutterColor:"#2a3e31",roofStyle:"slate",faceDir:"south",hasBalcony:!0,neon:{text:"GUMBO",glow:"#ffd24c"},hasBeads:!0,landmarkTag:"royal-jazz",seed:8},{x:16.3,z:-21.1,w:5,d:4.6,floors:2,color:"#b7acc4",shutterColor:"#27243b",roofStyle:"terracotta",faceDir:"south",hasBalcony:!0,landmarkTag:"royal-jazz",seed:9},{x:21.5,z:-21.1,w:4.9,d:4.9,floors:3,color:"#d97a5b",shutterColor:"#1d4434",roofStyle:"slate",faceDir:"south",hasBalcony:!0,neon:{text:"BLUES",glow:"#6aa4ff"},hasBeads:!0,landmarkTag:"royal-jazz",seed:10},{x:26.5,z:-21.1,w:4.6,d:4.6,floors:2,color:"#c7d4ad",shutterColor:"#3a2a24",roofStyle:"parapet",faceDir:"south",hasBalcony:!0,landmarkTag:"royal-jazz",seed:11},{x:-14.8,z:-9,w:5.2,d:7,floors:3,color:"#e0b063",shutterColor:"#1f4937",roofStyle:"slate",faceDir:"south",hasBalcony:!0,wrapCorner:"right",awningColor:"#7a2530",neon:{text:"JAZZ",glow:"#ff608a"},hasBeads:!0,landmarkTag:"royal-jazz",seed:12},{x:-20.5,z:-9,w:5.4,d:6.8,floors:2,color:"#e5a394",shutterColor:"#274254",roofStyle:"terracotta",faceDir:"south",hasBalcony:!0,seed:13},{x:-26,z:-9,w:4.8,d:6.8,floors:3,color:"#7da8a1",shutterColor:"#23332d",roofStyle:"parapet",faceDir:"south",hasBalcony:!0,hasBeads:!0,seed:14},{x:14.8,z:-9,w:5.2,d:7,floors:3,color:"#c96f55",shutterColor:"#1e4234",roofStyle:"slate",faceDir:"south",hasBalcony:!0,wrapCorner:"left",awningColor:"#1a523b",neon:{text:"GUMBO",glow:"#ffc845"},hasBeads:!0,landmarkTag:"royal-jazz",seed:15},{x:20.5,z:-9,w:5.4,d:6.8,floors:2,color:"#ebd5a3",shutterColor:"#4f2730",roofStyle:"terracotta",faceDir:"south",hasBalcony:!0,seed:16},{x:26,z:-9,w:4.8,d:6.8,floors:3,color:"#8fb28c",shutterColor:"#24352a",roofStyle:"slate",faceDir:"south",hasBalcony:!0,seed:17},{x:-21.2,z:2.5,w:4.6,d:7.8,floors:2,color:"#e5be76",shutterColor:"#1f4534",roofStyle:"slate",faceDir:"south",hasBalcony:!0,awningColor:"#235940",hasBeads:!0,seed:18},{x:-26.3,z:2.5,w:4.6,d:7.6,floors:3,color:"#cf7d6e",shutterColor:"#243447",roofStyle:"parapet",faceDir:"south",hasBalcony:!0,neon:{text:"MUSIC",glow:"#ff70a6"},seed:19},{x:21.2,z:2.5,w:4.6,d:7.8,floors:2,color:"#7daea8",shutterColor:"#223836",roofStyle:"terracotta",faceDir:"south",hasBalcony:!0,awningColor:"#8c3138",hasBeads:!0,seed:20},{x:26.3,z:2.5,w:4.6,d:7.6,floors:3,color:"#e8c488",shutterColor:"#224735",roofStyle:"slate",faceDir:"south",hasBalcony:!0,neon:{text:"PRALINE",glow:"#ffd666"},seed:21}]}createWindowMaterial(t){const e=["#ffd27d","#ffbe66","#ffe4a8","#ffb35c"],n=e[t%e.length],i=Ft.getWindowGlass(n,t+5),r=new k({map:i.map,emissive:new rt(n),emissiveMap:i.emissive,emissiveIntensity:.25,roughness:.22,metalness:.14}),o=.75+t*37%10*.095;return this.windowMats.push({mat:r,maxGlow:o,phase:t*1.37}),r}buildTownhouse(t){const e=new It,n=1.48,i=t.floors*n,r=new k({map:Ft.getStucco(t.color,t.seed),roughness:.87}),o=new k({color:t.shutterColor,roughness:.72}),a=new E(new H(t.w,i,t.d),r);a.position.y=i*.5+.2,a.castShadow=!0,a.receiveShadow=!0,e.add(a);const l=new E(new H(t.w+.16,.15,t.d+.16),this.trimMat);if(l.position.y=i+.2,e.add(l),t.roofStyle==="slate"||t.roofStyle==="terracotta"){const d=t.roofStyle==="slate"?"#586d80":"#b45c42",g=new k({map:Ft.getSlateRoof(d,3,2),roughness:.62}),_=new $i;_.moveTo(-t.d*.52,0),_.lineTo(0,1.15),_.lineTo(t.d*.52,0),_.closePath();const m=new Yn(_,{depth:t.w+.14,bevelEnabled:!1});m.rotateY(Math.PI/2),m.translate(-(t.w+.14)*.5,0,0);const p=new E(m,g);p.position.y=i+.24,p.castShadow=!0,e.add(p);const w=new E(new H(.42,1.15,.42),new k({color:"#9c4b3a",roughness:.85}));w.position.set(t.w*.25,i+1.05,-t.d*.18),w.castShadow=!0,e.add(w);const x=this.createWindowMaterial(t.seed+50);for(const v of[-t.w*.24,t.w*.24]){const C=new E(new H(.56,.58,.56),this.trimMat);C.position.set(v,i+.55,t.d*.34),e.add(C);const y=new E(new ge(.45,.32,4),g);y.rotateY(Math.PI/4),y.position.set(v,i+.97,t.d*.34),e.add(y);const A=new E(new Ht(.36,.4),x);A.position.set(v,i+.55,t.d*.34+.29),e.add(A)}}else{const d=new E(new H(t.w+.08,.46,.26),r);d.position.set(0,i+.44,t.d*.5-.1),e.add(d);const g=new E(new H(t.w+.2,.1,.34),this.trimMat);g.position.set(0,i+.7,t.d*.5-.1),e.add(g)}const c=this.createWindowMaterial(t.seed),h=this.createWindowMaterial(t.seed+17),u=t.w>=5?3:2,f=t.w/(u+.4);for(let d=0;d<t.floors;d++){const g=.2+d*n+.78;for(let _=0;_<u;_++){const m=(_-(u-1)*.5)*f,p=(d+_)%2===0?c:h,w=new E(new Ht(.62,1.05),p);if(w.position.set(m,g,t.d*.5+.02),e.add(w),!(d===0&&_===Math.floor(u/2)))for(const x of[-1,1]){const v=new E(new H(.22,1.05,.05),o);v.position.set(m+x*.42,g,t.d*.5+.03),e.add(v)}if(d>0){const x=new E(new Ht(.56,.96),p);x.position.set(m,g,-t.d*.5-.02),x.rotation.y=Math.PI,e.add(x)}}}if(t.hasBalcony){const g=t.w-.12,_=t.floors===3?[1,2]:[1];for(const p of _){const w=.2+p*n,x=new E(new H(g,.075,.76),this.ironMat);x.position.set(0,w,t.d*.5+.76*.5),x.castShadow=!0,e.add(x);const v=new E(new Ht(g,.5),this.filigreeMat);v.position.set(0,w+.28,t.d*.5+.76),e.add(v);for(const C of[-g*.5,g*.5]){const y=new E(new Ht(.76,.5),this.filigreeMat);y.position.set(C,w+.28,t.d*.5+.76*.5),y.rotation.y=Math.PI/2,e.add(y)}if(p===1)for(const C of[-g*.3,g*.3]){const y=new E(new vn(.22,1),this.fernMat);if(y.position.set(C,w+.32,t.d*.5+.76+.06),y.scale.set(1.2,1,.85),e.add(y),(t.seed+Math.round(C))%2===0){const A=new E(new vn(.13,0),this.bougMat);A.position.set(C+.1,w+.42,t.d*.5+.76+.12),e.add(A)}}}const m=_[_.length-1]*n+.55;for(const p of[-g*.48,0,g*.48]){const w=new E(new gt(.032,.038,m,6),this.ironMat);w.position.set(p,.2+m*.5,t.d*.5+.76-.04),w.castShadow=!0,e.add(w)}if(t.wrapCorner){const p=t.wrapCorner==="right"?1:-1,w=p*(t.w*.5);for(const x of _){const v=.2+x*n,C=new E(new H(.76,.075,t.d*.82),this.ironMat);C.position.set(w+p*(.76*.5),v,.2),e.add(C);const y=new E(new Ht(t.d*.82,.5),this.filigreeMat);y.position.set(w+p*.76,v+.28,.2),y.rotation.y=Math.PI/2,e.add(y)}}if(t.hasBeads){const p=["#8c38c9","#f5c73d","#24a85a"];for(let w=0;w<3;w++){const x=new E(new wn(.16,.025,5,10,Math.PI),new k({color:p[w],roughness:.25,metalness:.55}));x.rotation.z=Math.PI,x.position.set(-.9+w*.9,.2+n+.44,t.d*.5+.76+.04),e.add(x)}}}if(t.awningColor){const d=new k({map:Ft.getAwningStripes(t.awningColor,"#f7efdf",10),roughness:.78,side:_e}),g=new E(new H(t.w*.72,.07,.78),d);g.position.set(0,1.56,t.d*.5+.36),g.rotation.x=.35,g.castShadow=!0,e.add(g)}if(t.neon){const d=Ft.getNeonSign(t.neon.text,t.neon.glow),g=new k({map:d,emissive:new rt(t.neon.glow),emissiveMap:d,emissiveIntensity:.85,roughness:.3});this.neonMats.push({mat:g,flicker:t.seed%3===1,phase:t.seed*2.1});const _=new E(new H(1.45,.62,.14),g);_.position.set(t.w*.32,.2+n*1.45,t.d*.5+.88),e.add(_);const m=new E(new H(.06,.06,.9),this.ironMat);m.position.set(t.w*.32,.2+n*1.45,t.d*.5+.42),e.add(m)}return e.position.set(t.x,0,t.z),e}buildRoyalStreetFestoonLights(){const t=new xa({color:"#24201c",transparent:!0,opacity:.65}),e=new Se(.055,6,6),n=[-24,-18,-12,-6,0,6,12,18,24];for(let i=0;i<n.length-1;i++){const r=n[i],o=n[i+1],a=i%2===0?-18.2:-13.1,l=i%2===0?-13.1:-18.2,c=[],h=10;for(let f=0;f<=h;f++){const d=f/h,g=Math.sin(d*Math.PI)*.42,_=new P(pe.lerp(r,o,d),3.45-g,pe.lerp(a,l,d));if(c.push(_),f>0&&f<h&&f%2===0){const m=new Ae({color:"#ffe18f"});this.stringBulbMats.push(m);const p=new E(e,m);p.position.copy(_),this.group.add(p)}}const u=new Le().setFromPoints(c);this.group.add(new Cc(u,t))}}update(t){const e=pe.clamp(t.goldenFactor*.44+t.nightFactor*1.05,.02,1.08);for(const r of this.windowMats){const o=.94+.06*Math.sin(t.time*1.3+r.phase);r.mat.emissiveIntensity=r.maxGlow*e*o}const n=pe.clamp(.18+t.goldenFactor*.85+t.nightFactor*1.65,.15,1.9);for(const r of this.neonMats){let o=1;r.flicker&&(t.nightFactor>.3||t.goldenFactor>.3)&&Math.sin(t.time*13+r.phase)*Math.sin(t.time*29+r.phase)>.93&&(o=.42),r.mat.emissiveIntensity=n*o}const i=new rt().lerpColors(new rt("#9c917e"),new rt("#ffe182"),pe.clamp(t.goldenFactor*.72+t.nightFactor*1,0,1));for(const r of this.stringBulbMats)r.color.copy(i)}}class Cg{group=new It;swayItems=[];flames=[];streetLights=[];barkMat=new k({color:"#563f2c",roughness:.92});mossMat=new k({color:"#9db594",roughness:.94,side:_e});ironMat=new k({color:"#191e22",roughness:.42,metalness:.68});woodBenchMat=new k({color:"#274f3b",roughness:.72});constructor(t){this.buildTreesAndFlora(),this.buildGasStreetlamps(),this.buildStreetSigns(),this.buildBenchesAndStreetFurniture(),this.buildArtistsEasels(),t.add(this.group)}buildLiveOak(t,e,n=1,i=1){const r=new It,o=new E(new gt(.18,.38,1.38,8),this.barkMat);o.position.y=.78,o.rotation.z=Math.sin(i*2.1)*.08,o.castShadow=!0,o.receiveShadow=!0,r.add(o);const a=[.25+i,1.85+i,3.4+i,5+i],l=["#356137","#487640","#2b522f","#578548","#3c6b3a"],c=new br(.54,0),h=new It;h.position.y=1.42,r.add(h),a.forEach((f,d)=>{const g=new E(new gt(.07,.15,1.22,6),this.barkMat);g.position.set(Math.cos(f)*.45,.24,Math.sin(f)*.45),g.rotation.z=-Math.cos(f)*.78,g.rotation.x=Math.sin(f)*.78,g.castShadow=!0,h.add(g);for(let _=0;_<2;_++){const m=new k({color:l[(d*2+_+Math.floor(i*3))%l.length],roughness:.88,flatShading:!0}),p=new E(c,m),w=_===0?.88:1.24,x=f+(_===0?-.18:.22);p.position.set(Math.cos(x)*w,.68+_*.16+d%2*.1,Math.sin(x)*w),p.scale.set(1.22-_*.22,.72,1.15-_*.18),p.rotation.set(i+d,x,_*.5),p.castShadow=!0,p.receiveShadow=!0,h.add(p)}for(let _=0;_<2;_++){const m=f+(_-.5)*.45,p=.84+_*.34,w=new It;w.position.set(Math.cos(m)*p,.48,Math.sin(m)*p);const x=new E(new ge(.15,.92,5),this.mossMat);x.rotation.x=Math.PI,x.position.y=-.44,x.scale.set(.92,1,.7),w.add(x);const v=new E(new ge(.09,.62,5),this.mossMat);v.rotation.x=Math.PI,v.position.set(.08,-.68,.04),w.add(v),h.add(w),this.swayItems.push({obj:w,baseRotZ:0,baseRotX:0,amp:.15,speed:1.55+_*.3,phase:i*3.1+d+_})}});const u=[[0,1.16,0,1.28,"#41703d"],[-.45,1.02,.32,.92,"#538246"],[.48,1.04,-.28,.94,"#366337"]];for(const[f,d,g,_,m]of u){const p=new E(c,new k({color:m,roughness:.88,flatShading:!0}));p.position.set(f,d,g),p.scale.set(_*1.18,_*.72,_*1.12),p.rotation.y=f*2.5+i,p.castShadow=!0,p.receiveShadow=!0,h.add(p)}this.swayItems.push({obj:h,baseRotZ:0,baseRotX:0,amp:.028,speed:.95,phase:i*1.9}),r.position.set(t,.2,e),r.scale.setScalar(n),this.group.add(r)}buildSabalPalm(t,e,n=2.6,i=1){const r=new It,o=new k({color:"#78624d",roughness:.92}),a=new k({color:"#43753d",roughness:.78,side:_e}),l=5;let c=0,h=0;const u=Math.sin(i*3.7)*.12;for(let g=0;g<l;g++){const _=n/l,m=.085-g*.008,p=.115-g*.008,w=new E(new gt(m,p,_+.04,7),o);w.position.set(c,h+_*.5,0),w.rotation.z=-u*(g+1)*.3,w.castShadow=!0,r.add(w),c+=Math.sin(u*(g+1)*.3)*_,h+=_}const f=new It;f.position.set(c,h,0),r.add(f);const d=9;for(let g=0;g<d;g++){const _=g/d*Math.PI*2+i,m=new It;m.rotation.y=_;const p=new E(new ge(.22,1.15,4),a);p.scale.set(.45,1,.15),p.position.set(0,.18,.48),p.rotation.x=1.12+g%2*.24,p.castShadow=!0,m.add(p),f.add(m)}this.swayItems.push({obj:f,baseRotZ:0,baseRotX:0,amp:.075,speed:1.45,phase:i*2.7}),r.position.set(t,.2,e),this.group.add(r)}buildFloweringTree(t,e,n,i=.85,r=1){const o=new It,a=new E(new gt(.08,.14,1,6),this.barkMat);a.position.y=.5,a.castShadow=!0,o.add(a);const l=new It;l.position.y=1.15,o.add(l);const c=new k({color:"#396b3d",roughness:.85}),h=new k({color:n,roughness:.78}),u=[[0,.25,0,.65],[-.4,.05,.25,.48],[.42,.08,-.22,.5],[.05,.1,.42,.44]];for(const[f,d,g,_]of u){const m=new E(new vn(_,1),c);m.position.set(f,d,g),m.castShadow=!0,l.add(m);const p=new E(new vn(_*.56,0),h);p.position.set(f*1.18,d+.22,g*1.18),l.add(p)}this.swayItems.push({obj:l,baseRotZ:0,baseRotX:0,amp:.045,speed:1.2,phase:r*4.1}),o.position.set(t,.2,e),o.scale.setScalar(i),this.group.add(o)}buildTreesAndFlora(){this.buildLiveOak(-5.8,-.1,1.08,1),this.buildLiveOak(5.8,-.1,1.05,2),this.buildLiveOak(-5.8,5.1,1.12,3),this.buildLiveOak(5.8,5.1,1.08,4),this.buildLiveOak(-24.8,14.1,1.18,5),this.buildLiveOak(-19.8,13.8,1.02,6),this.buildLiveOak(-10.2,14.1,1.06,7),this.buildLiveOak(-2.4,-12.6,.92,8),this.buildLiveOak(2.4,-12.6,.92,9),[[-2.7,-.6,2.8],[2.7,-.6,2.7],[-2.7,5.6,2.6],[2.7,5.6,2.85],[-7.2,13.6,3],[7.1,13.5,2.95],[18.8,13.5,2.75],[28.6,13.8,2.8],[-27.8,13.6,2.6],[-12.2,13.5,2.55],[-17.6,-1,2.45],[17.6,-1,2.5],[-8.5,-12.4,2.6],[8.5,-12.4,2.6]].forEach(([e,n,i],r)=>this.buildSabalPalm(e,n,i,r+1)),this.buildFloweringTree(-3.4,2.5,"#f490b0",.72,1),this.buildFloweringTree(3.4,2.5,"#f490b0",.72,2),this.buildFloweringTree(-12.6,14.8,"#fff7e6",.86,3),this.buildFloweringTree(-22.2,14.6,"#f285a8",.82,4),this.buildFloweringTree(-5.2,13,"#fff7e6",.68,5),this.buildFloweringTree(5.2,13,"#fff7e6",.68,6),this.buildFloweringTree(-17.6,6.2,"#f28ca8",.74,7),this.buildFloweringTree(17.6,6.2,"#f28ca8",.74,8)}buildGasStreetlamps(){const t=new gt(.032,.058,1.72,6),e=new gt(.11,.075,.24,6),n=new ge(.14,.14,6),i=new Se(.055,6,6),r=new k({color:"#ffe5a3",transparent:!0,opacity:.48,roughness:.2}),o=Ft.getSoftGlow();[[-22,-17.55],[-14,-17.55],[-6,-17.55],[2,-17.55],[10,-17.55],[18,-17.55],[-18,-13.85],[-2,-13.85],[14,-13.85],[-8.2,-4.65],[-3.8,-4.65],[3.8,-4.65],[8.2,-4.65],[-2.1,.4],[2.1,.4],[-2.1,4.6],[2.1,4.6],[-8.7,7.1],[8.7,7.1],[-20,12.1],[-11,12.1],[-4.2,12.1],[4.2,12.1],[19.2,12.1],[-21,17.55],[-9,17.55],[3,17.55],[15,17.55],[25,17.55]].forEach(([c,h],u)=>{const f=new It,d=new E(t,this.ironMat);d.position.y=.96,d.castShadow=!0,f.add(d);const g=new E(e,r);g.position.y=1.92,f.add(g);const _=new E(n,this.ironMat);_.position.y=2.1,f.add(_);const m=new Ae({color:"#ffcb6b"}),p=new E(i,m);p.position.y=1.91,f.add(p);const w=new Gi({map:o,color:"#ffbe55",transparent:!0,opacity:.35,blending:oi,depthWrite:!1}),x=new gs(w);x.position.y=1.92,x.scale.set(1.15,1.15,1),f.add(x),f.position.set(c,.16,h),this.group.add(f),this.flames.push({mesh:p,halo:x,phase:u*1.37})});const l=[[0,3.6,2.5,16,"#ffb85c"],[0,3.8,-4.6,15,"#ffbe66"],[-10,3.6,-15.6,16,"#ff9854"],[10,3.6,-15.6,16,"#ffae54"],[13.2,2.8,13.9,14,"#ffd27a"],[-6,3.2,17.5,16,"#ffb95c"]];for(const[c,h,u,f,d]of l){const g=new hd(d,0,f,1.6);g.position.set(c,h,u),this.group.add(g),this.streetLights.push({light:g,baseIntensity:18})}}buildStreetSigns(){const t=[[-11.3,-13.6,"ROYAL ST","ST. PETER"],[11.3,-13.6,"ROYAL ST","ST. ANN"],[-11.3,-2,"CHARTRES ST","ST. PETER"],[11.3,8.35,"DECATUR ST","ST. ANN"],[-11.3,8.35,"DECATUR ST","ST. PETER"]];for(const[e,n,i,r]of t){const o=new It,a=new E(new gt(.025,.03,1.65,6),this.ironMat);a.position.y=.94,o.add(a);const l=new E(new H(.76,.16,.03),new k({map:Ft.getSign(`st_${i}`,i,null,"#15442d","#ffffff","#e6d8b5",256,64),roughness:.45}));l.position.y=1.66,o.add(l);const c=new E(new H(.76,.16,.03),new k({map:Ft.getSign(`st_${r}`,r,null,"#15442d","#ffffff","#e6d8b5",256,64),roughness:.45}));c.position.y=1.5,c.rotation.y=Math.PI/2,o.add(c),o.position.set(e,.16,n),this.group.add(o)}}buildBenchesAndStreetFurniture(){const t=(i,r,o,a)=>{const l=new It,c=new E(new H(.92,.05,.28),this.woodBenchMat);c.position.y=.28,c.castShadow=!0,l.add(c);const h=new E(new H(.92,.26,.045),this.woodBenchMat);h.position.set(0,.44,-.12),h.rotation.x=-.16,h.castShadow=!0,l.add(h);for(const u of[-.36,.36]){const f=new E(new H(.05,.28,.26),this.ironMat);f.position.set(u,.14,0),l.add(f)}l.position.set(i,r,o),l.rotation.y=a,this.group.add(l)};t(-2.3,.28,2.5,Math.PI/2),t(2.3,.28,2.5,-Math.PI/2),t(0,.28,.15,0),t(0,.28,4.85,Math.PI);for(const i of[-24,-12,-4,4,10,20,26])t(i,.42,17.65,0);const e=new k({color:"#c4312b",roughness:.45,metalness:.35}),n=new k({color:"#214d8a",roughness:.42,metalness:.45});for(const[i,r]of[[-11.6,8.2],[11.6,8.2],[-11.5,-13.5],[18.2,8.2]]){const o=new E(new gt(.065,.08,.34,8),e);o.position.set(i,.36,r),o.castShadow=!0,this.group.add(o);const a=new E(new Se(.072,8,6),e);a.position.set(i,.54,r),this.group.add(a)}for(const[i,r]of[[-11.6,-4.4],[11.6,7.6]]){const o=new E(new H(.24,.42,.22),n);o.position.set(i,.44,r),o.castShadow=!0,this.group.add(o);const a=new E(new gt(.11,.11,.24,8),n);a.rotation.z=Math.PI/2,a.position.set(i,.65,r),this.group.add(a)}}buildArtistsEasels(){const t=new k({color:"#7a5230",roughness:.75}),e=[[-5.2,-2.55,.25,0],[5.4,-2.55,-.3,1],[-7.6,-2.5,.18,2]];for(const[n,i,r,o]of e){const a=new It;for(const h of[-.14,.14]){const u=new E(new H(.03,.82,.03),t);u.position.set(h,.4,.06),u.rotation.x=-.18,a.add(u)}const l=new E(new H(.03,.8,.03),t);l.position.set(0,.39,-.14),l.rotation.x=.25,a.add(l);const c=new E(new H(.42,.48,.03),new k({map:Ft.getMiniPainting(o+4),roughness:.55}));c.position.set(0,.58,.06),c.rotation.x=-.18,c.castShadow=!0,a.add(c),a.position.set(n,.14,i),a.rotation.y=r,this.group.add(a)}}update(t){const e=1+t.rainFactor*.9;for(const r of this.swayItems){const o=Math.sin(t.time*r.speed+r.phase)*r.amp*e,a=Math.cos(t.time*r.speed*.72+r.phase*1.4)*r.amp*.55*e;r.obj.rotation.z=r.baseRotZ+o,r.obj.rotation.x=r.baseRotX+a}const n=pe.clamp(t.goldenFactor*.72+t.nightFactor*1.1,0,1.05);for(const r of this.flames){const o=.88+.12*Math.sin(t.time*9.5+r.phase)*Math.cos(t.time*5.2+r.phase*1.7);r.mesh.visible=n>.08,r.mesh.scale.set(.85,1.15*o,.85),r.halo.material.opacity=n*.62*o;const a=(.75+n*.65)*(.94+.06*o);r.halo.scale.set(a,a,1)}const i=t.goldenFactor*.35+t.nightFactor*1;for(const r of this.streetLights)r.light.intensity=r.baseIntensity*i}}class Pg{group=new It;steamboat=new It;paddlewheel;steamboatFlag;steamboatDeckLightMats=[];steamboatWinMats=[];steamboatX=-6;steamboatSpeed=1.45;smokestackOffsets=[new P(2.3,3.85,-.52),new P(2.3,3.85,.52)];tugGroup=new It;tugX=16;tugSpeed=.95;mooredSkiff=new It;streetcar=new It;streetcarX=2;streetcarDir=1;streetcarSpeed=0;streetcarPauseTimer=0;streetcarStopCooldown=0;streetcarHeadFront;streetcarHeadRear;streetcarWinMat;streetcarBellPulse=0;streetcarBellHalo;carriage=new It;carriageWheels=[];horseLegs=[];horseHead;carriageLanternMats=[];carriagePathPoints=[];carriageProgress=.08;cars=[];constructor(t){this.buildSteamboatNatchez(),this.buildTugboatAndBarge(),this.buildMooredSkiff(),this.buildHeritageStreetcar(),this.buildHorseCarriage(),this.buildDecaturCars(),t.add(this.group)}getSteamboatStackWorldPositions(){return this.smokestackOffsets.map(t=>t.clone().applyMatrix4(this.steamboat.matrixWorld))}getStreetcarPosition(){return this.streetcar.position.clone()}pulseStreetcarBell(){this.streetcarBellPulse=1}buildSteamboatNatchez(){const t=new k({color:"#faf6ec",roughness:.62}),e=new k({color:"#9c714d",roughness:.78}),n=new k({color:"#c42e28",roughness:.45,metalness:.15}),i=new k({color:"#1b1d20",roughness:.42,metalness:.55}),r=new k({color:"#e2b84f",roughness:.3,metalness:.85}),o=new k({color:"#2c3d4d",emissive:new rt("#ffd076"),emissiveIntensity:.35,roughness:.25});this.steamboatWinMats.push(o);const a=new $i;a.moveTo(-4.6,-1.25),a.lineTo(2.9,-1.25),a.quadraticCurveTo(4.7,-.75,5.2,0),a.quadraticCurveTo(4.7,.75,2.9,1.25),a.lineTo(-4.6,1.25),a.closePath();const l=new Yn(a,{depth:.55,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04});l.rotateX(Math.PI/2);const c=new E(l,t);c.position.y=.42,c.castShadow=!0,c.receiveShadow=!0,this.steamboat.add(c);const h=new Yn(a,{depth:.16,bevelEnabled:!1});h.rotateX(Math.PI/2);const u=new E(h,n);u.position.set(0,.14,0),u.scale.set(1.01,1,1.02),this.steamboat.add(u);const f=new E(new H(8.2,.08,2.38),e);f.position.set(-.4,.46,0),this.steamboat.add(f);const d=new E(new H(6.8,.72,1.72),t);d.position.set(-.3,.85,0),d.castShadow=!0,this.steamboat.add(d);const g=new E(new H(7.7,.08,2.26),t);g.position.set(-.2,1.24,0),g.castShadow=!0,this.steamboat.add(g);const _=new E(new H(5.6,.68,1.56),t);_.position.set(-.2,1.62,0),_.castShadow=!0,this.steamboat.add(_);const m=new E(new H(6.1,.08,1.92),t);m.position.set(-.1,2,0),m.castShadow=!0,this.steamboat.add(m);const p=new E(new H(1.5,.76,1.16),t);p.position.set(.75,2.42,0),p.castShadow=!0,this.steamboat.add(p);const w=new E(new H(1.75,.1,1.38),n);w.position.set(.75,2.84,0),this.steamboat.add(w);for(const S of[-1,1]){for(let U=-3;U<=2.4;U+=.68){const B=new E(new Ht(.36,.38),o);B.position.set(U,.88,S*.87),S<0&&(B.rotation.y=Math.PI),this.steamboat.add(B)}for(let U=-2.4;U<=2;U+=.68){const B=new E(new Ht(.34,.34),o);B.position.set(U,1.64,S*.79),S<0&&(B.rotation.y=Math.PI),this.steamboat.add(B)}const M=new E(new Ht(1.15,.36),o);M.position.set(.75,2.48,S*.59),S<0&&(M.rotation.y=Math.PI),this.steamboat.add(M);const R=Ft.getSign("natchez_board","NATCHEZ",null,"#b82824","#fff7e0","#e6bd56",256,64),F=new E(new H(1.9,.34,.04),new k({map:R,roughness:.4}));F.position.set(-.2,2.18,S*.96),this.steamboat.add(F)}const x=new E(new Ht(.88,.36),o);x.position.set(1.51,2.48,0),x.rotation.y=Math.PI/2,this.steamboat.add(x);const v=new Se(.055,6,6);for(const S of[-1,1]){const M=new E(new H(7.2,.045,.04),t);M.position.set(-.2,1.5,S*1.1),this.steamboat.add(M);const R=new E(new H(5.8,.045,.04),t);R.position.set(-.1,2.24,S*.93),this.steamboat.add(R)}for(let S=0;S<5;S++){const M=new E(new gt(.032,.032,.34+S*.07,6),r);M.position.set(-1.75+S*.12,2.24+S*.035,0),this.steamboat.add(M)}for(let S=-3.6;S<=3.1;S+=.95)for(const M of[-1,1]){const R=new E(new gt(.02,.02,.76,5),t);R.position.set(S,.85,M*1.1),this.steamboat.add(R);const F=new Ae({color:"#ffe08a"});this.steamboatDeckLightMats.push(F);const U=new E(v,F);U.position.set(S,1.24,M*1.14),this.steamboat.add(U)}for(const S of[-.52,.52]){const M=new E(new gt(.15,.17,2.45,10),i);M.position.set(2.3,2.58,S),M.castShadow=!0,this.steamboat.add(M);const R=new E(new gt(.21,.16,.2,8),r);R.position.set(2.3,3.78,S),this.steamboat.add(R)}const C=new E(new H(.06,.06,1.04),i);C.position.set(2.3,3.15,0),this.steamboat.add(C);const y=new E(new gt(.025,.032,1.45,6),t);y.position.set(4.5,1.1,0),this.steamboat.add(y),this.steamboatFlag=new E(new Ht(.62,.28),new k({color:"#c92e2e",side:_e,roughness:.7})),this.steamboatFlag.position.set(4.18,1.66,0),this.steamboat.add(this.steamboatFlag),this.paddlewheel=new It;const A=new E(new gt(.12,.12,1.95,8),n);A.rotation.x=Math.PI/2,this.paddlewheel.add(A);for(const S of[-.88,0,.88]){const M=new E(new wn(.76,.045,6,16),n);M.position.z=S,this.paddlewheel.add(M)}const D=10;for(let S=0;S<D;S++){const M=S/D*Math.PI*2,R=new E(new H(.05,1.5,.05),n);R.rotation.z=M,R.position.z=.88,this.paddlewheel.add(R);const F=R.clone();F.position.z=-.88,this.paddlewheel.add(F);const U=new E(new H(.18,.05,1.82),n);U.position.set(Math.cos(M)*.78,Math.sin(M)*.78,0),U.rotation.z=M+Math.PI/2,U.castShadow=!0,this.paddlewheel.add(U)}this.paddlewheel.position.set(-4.85,.56,0),this.steamboat.add(this.paddlewheel),this.steamboat.position.set(this.steamboatX,we.WATER_Y,21.65),Je(this.steamboat,"steamboat"),this.group.add(this.steamboat)}buildTugboatAndBarge(){const t=new k({color:"#24292e",roughness:.65}),e=new k({color:"#a8362c",roughness:.58}),n=new k({color:"#ebe2cf",roughness:.68}),i=new k({color:"#543f32",roughness:.85}),r=new E(new H(2.15,.45,1.05),t);r.position.set(1.2,.22,0),r.castShadow=!0,this.tugGroup.add(r);const o=new E(new H(1.5,.48,.84),e);o.position.set(1.15,.66,0),o.castShadow=!0,this.tugGroup.add(o);const a=new E(new H(.75,.54,.68),n);a.position.set(1,1.15,0),a.castShadow=!0,this.tugGroup.add(a);const l=new E(new gt(.11,.13,.65,8),e);l.position.set(1.62,1.18,0),this.tugGroup.add(l);const c=new E(new H(2.6,.34,1.15),i);c.position.set(-1.25,.18,0),c.castShadow=!0,this.tugGroup.add(c),["#c88e42","#4c7566","#b05644"].forEach((u,f)=>{const d=new E(new H(.65,.32,.72),new k({color:u,roughness:.75}));d.position.set(-2.05+f*.78,.48,0),d.castShadow=!0,this.tugGroup.add(d)}),this.tugGroup.position.set(this.tugX,we.WATER_Y,24.05),this.group.add(this.tugGroup)}buildMooredSkiff(){const t=new k({color:"#9c6e46",roughness:.82}),e=new k({color:"#2b5e66",roughness:.65}),n=new E(new H(1.45,.24,.58),t);n.position.y=.08,n.castShadow=!0,this.mooredSkiff.add(n);const i=new E(new H(1.5,.06,.62),e);i.position.y=.2,this.mooredSkiff.add(i);const r=new E(new H(.18,.04,.54),t);r.position.set(0,.16,0),this.mooredSkiff.add(r),this.mooredSkiff.position.set(-16.5,we.WATER_Y+.04,20.42),this.mooredSkiff.rotation.y=.08,this.group.add(this.mooredSkiff)}buildHeritageStreetcar(){const t=new k({color:"#a82323",roughness:.36,metalness:.25}),e=new k({color:"#f3e7cf",roughness:.52}),n=new k({color:"#5c4b3d",roughness:.65}),i=new k({color:"#dfba55",roughness:.28,metalness:.85}),r=new k({color:"#1e2124",roughness:.45,metalness:.72});this.streetcarWinMat=new k({color:"#2e3b47",emissive:new rt("#ffd480"),emissiveIntensity:.45,roughness:.2});const o=new E(new H(3.6,.22,.72),r);o.position.y=.24,this.streetcar.add(o);const a=new gt(.13,.13,.08,12);a.rotateX(Math.PI/2);for(const p of[-1.4,-.9,.9,1.4])for(const w of[-.32,.32]){const x=new E(a,r);x.position.set(p,.14,w),this.streetcar.add(x)}const l=new E(new H(4.45,.56,.94),t);l.position.y=.62,l.castShadow=!0,l.receiveShadow=!0,this.streetcar.add(l);const c=new E(new H(4.5,.06,.97),i);c.position.y=.9,this.streetcar.add(c);const h=new E(new H(4.36,.5,.9),e);h.position.y=1.15,h.castShadow=!0,this.streetcar.add(h);for(const p of[-1,1])for(let w=0;w<7;w++){const x=-1.68+w*.56,v=new E(new Ht(.4,.36),this.streetcarWinMat);v.position.set(x,1.15,p*.46),p<0&&(v.rotation.y=Math.PI),this.streetcar.add(v)}for(const p of[-1,1]){const w=new E(new Ht(.7,.38),this.streetcarWinMat);w.position.set(p*2.19,1.15,0),w.rotation.y=p*Math.PI/2,this.streetcar.add(w);const x=new E(new H(.18,.12,.86),r);x.position.set(p*2.3,.32,0),this.streetcar.add(x)}const u=new E(new H(4.56,.14,.98),n);u.position.y=1.46,u.castShadow=!0,this.streetcar.add(u);const f=new E(new H(3.55,.18,.56),t);f.position.y=1.62,this.streetcar.add(f);const d=new It;d.position.set(0,1.72,0);const g=new E(new gt(.018,.022,1.32,6),r);g.position.set(-.48,.36,0),g.rotation.z=.92,d.add(g),this.streetcar.add(d),this.streetcarHeadFront=new Ae({color:"#fff3b8"}),this.streetcarHeadRear=new Ae({color:"#e63a35"});const _=new E(new Se(.09,8,8),this.streetcarHeadFront);_.position.set(2.25,.66,0),this.streetcar.add(_);const m=new E(new Se(.09,8,8),this.streetcarHeadRear);m.position.set(-2.25,.66,0),this.streetcar.add(m),this.streetcarBellHalo=new gs(new Gi({map:Ft.getSoftGlow(),color:"#ffe585",transparent:!0,opacity:0,blending:oi,depthWrite:!1})),this.streetcarBellHalo.position.set(0,2.05,0),this.streetcar.add(this.streetcarBellHalo),this.streetcar.position.set(this.streetcarX,.34,16.7),Je(this.streetcar,"streetcar"),this.group.add(this.streetcar)}buildHorseCarriage(){const t=new k({color:"#7a1f2b",roughness:.58}),e=new k({color:"#f0e2c4",roughness:.7}),n=new k({color:"#3b2516",roughness:.72}),i=new k({color:"#7d5438",roughness:.82}),r=new k({color:"#2b1b12",roughness:.9}),o=new E(new H(.68,.36,1.15),t);o.position.set(0,.44,-.35),o.castShadow=!0,this.carriage.add(o);const a=new E(new H(.76,.08,1.12),t);a.position.set(0,1.06,-.38),a.castShadow=!0,this.carriage.add(a);const l=new E(new H(.78,.06,1.14),e);l.position.set(0,1,-.38),this.carriage.add(l);for(const C of[-.32,.32])for(const y of[-.88,.14]){const A=new E(new gt(.016,.016,.52,5),n);A.position.set(C,.78,y),this.carriage.add(A)}const c=new wn(.22,.03,6,12),h=[[-.38,.24,-.78],[.38,.24,-.78],[-.38,.2,.08],[.38,.2,.08]];for(const[C,y,A]of h){const D=new E(c,n);D.rotation.y=Math.PI/2,D.position.set(C,y,A),A>0&&D.scale.setScalar(.84),this.carriage.add(D),this.carriageWheels.push(D)}for(const C of[-.34,.34]){const y=new Ae({color:"#ffd97a"});this.carriageLanternMats.push(y);const A=new E(new Se(.045,6,6),y);A.position.set(C,.68,.24),this.carriage.add(A)}const u=new E(new gt(.08,.1,.28,6),new k({color:"#242c38",roughness:.75}));u.position.set(0,.68,.02),this.carriage.add(u);const f=new E(new Se(.07,6,6),new k({color:"#e6b896",roughness:.75}));f.position.set(0,.87,.02),this.carriage.add(f);const d=new E(new Ts(.14,.42,6,8),i);d.rotation.x=Math.PI/2,d.position.set(0,.52,.88),d.castShadow=!0,this.carriage.add(d),this.horseHead=new It,this.horseHead.position.set(0,.62,1.14);const g=new E(new gt(.075,.1,.26,6),i);g.position.set(0,.1,.06),g.rotation.x=.42,this.horseHead.add(g);const _=new E(new H(.1,.11,.24),i);_.position.set(0,.18,.18),_.rotation.x=.3,this.horseHead.add(_);for(const C of[-.04,.04]){const y=new E(new ge(.025,.1,4),i);y.position.set(C,.28,.11),this.horseHead.add(y)}this.carriage.add(this.horseHead);const m=new E(new ge(.045,.28,5),r);m.position.set(0,.44,.56),m.rotation.x=-.35,this.carriage.add(m);const p=new gt(.032,.024,.42,6);p.translate(0,-.21,0);const w=[[-.08,1.06],[.08,1.06],[-.08,.68],[.08,.68]];for(const[C,y]of w){const A=new E(p,i);A.position.set(C,.46,y),this.carriage.add(A),this.horseLegs.push(A)}const x=[new P(-10,.15,7.2),new P(-10,.15,-2.5),new P(-9.3,.15,-3.1),new P(9.3,.15,-3.1),new P(10,.15,-2.5),new P(10,.15,7.2),new P(9.3,.15,7.85),new P(-9.3,.15,7.85)],v=new vr(x,!0,"centripetal",.2);this.carriagePathPoints=v.getSpacedPoints(220),Je(this.carriage,"jackson-square"),this.group.add(this.carriage)}buildDecaturCars(){const t=[{bodyHex:"#f2be2c",roofHex:"#f2be2c",isTaxi:!0,dir:1,laneZ:11.05,startX:-18,speed:3.1},{bodyHex:"#7ac7b4",roofHex:"#f8f2e4",isTaxi:!1,dir:1,laneZ:11.05,startX:11,speed:3.1},{bodyHex:"#de6f5e",roofHex:"#faf4e6",isTaxi:!1,dir:-1,laneZ:9.55,startX:20,speed:2.85},{bodyHex:"#4f7fa8",roofHex:"#eef2f5",isTaxi:!1,dir:-1,laneZ:9.55,startX:-8,speed:2.85}],e=new k({color:"#1b1d20",roughness:.8}),n=new k({color:"#e2e6ea",roughness:.2,metalness:.92}),i=new k({color:"#2b3e4f",roughness:.18,metalness:.35});for(const r of t){const o=new It,a=new k({color:r.bodyHex,roughness:.34,metalness:.25}),l=new k({color:r.roofHex,roughness:.38,metalness:.18}),c=new E(new H(1.72,.34,.78),a);c.position.y=.28,c.castShadow=!0,o.add(c);const h=new E(new H(.92,.28,.68),l);h.position.set(-.08,.56,0),h.castShadow=!0,o.add(h);const u=new E(new H(.95,.2,.64),i);u.position.set(-.08,.54,0),o.add(u);for(const m of[-.88,.88]){const p=new E(new H(.08,.09,.82),n);p.position.set(m,.2,0),o.add(p)}if(r.isTaxi){const m=new E(new H(.24,.11,.32),new Ae({color:"#ffe678"}));m.position.set(-.05,.74,0),o.add(m)}const f=[],d=new gt(.14,.14,.1,10);d.rotateX(Math.PI/2);for(const m of[-.54,.54])for(const p of[-.38,.38]){const w=new E(d,e);w.position.set(m,.15,p),o.add(w),f.push(w)}const g=[],_=[];for(const m of[-.24,.24]){const p=new Ae({color:"#fff3c4"});g.push(p);const w=new E(new Se(.06,6,6),p);w.position.set(.87,.32,m),o.add(w);const x=new Ae({color:"#e6332e"});_.push(x);const v=new E(new Se(.055,6,6),x);v.position.set(-.87,.32,m),o.add(v)}o.rotation.y=r.dir===1?0:Math.PI,o.position.set(r.startX,.14,r.laneZ),this.group.add(o),this.cars.push({group:o,wheels:f,headlights:g,taillights:_,dir:r.dir,laneZ:r.laneZ,x:r.startX,speed:r.speed})}}update(t){const e=pe.clamp(t.goldenFactor*.55+t.nightFactor*1,0,1);this.steamboatX+=this.steamboatSpeed*t.dt,this.steamboatX>32.5&&(this.steamboatX=-32.5);const n=Math.abs(this.steamboatX),i=n>25.5?Math.max(.01,1-(n-25.5)/6.5):1;this.steamboat.scale.setScalar(i),this.steamboat.visible=i>.04,this.steamboat.position.set(this.steamboatX,we.WATER_Y+Math.sin(t.time*1.6)*.045,21.65),this.steamboat.rotation.z=Math.sin(t.time*1.1)*.015,this.steamboat.rotation.x=Math.cos(t.time*1.35)*.018,this.paddlewheel.rotation.z-=t.dt*2.85,this.steamboatFlag.rotation.y=Math.sin(t.time*5.2)*.22;const r=new rt().lerpColors(new rt("#c7bba6"),new rt("#ffe082"),e);for(const x of this.steamboatDeckLightMats)x.color.copy(r);for(const x of this.steamboatWinMats)x.emissiveIntensity=.1+e*1.3;this.tugX-=this.tugSpeed*t.dt,this.tugX<-31.5&&(this.tugX=31.5);const o=Math.abs(this.tugX),a=o>25.5?Math.max(.01,1-(o-25.5)/5.5):1;if(this.tugGroup.scale.setScalar(a),this.tugGroup.visible=a>.04,this.tugGroup.position.set(this.tugX,we.WATER_Y+Math.cos(t.time*1.85)*.035,24.05),this.tugGroup.rotation.x=Math.sin(t.time*1.5)*.02,this.mooredSkiff.position.y=we.WATER_Y+.04+Math.sin(t.time*2.1+1)*.038,this.mooredSkiff.rotation.z=Math.sin(t.time*1.7)*.045,this.streetcarStopCooldown=Math.max(0,this.streetcarStopCooldown-t.dt),this.streetcarPauseTimer>0)this.streetcarPauseTimer-=t.dt,this.streetcarSpeed=pe.lerp(this.streetcarSpeed,0,Math.min(1,t.dt*5));else{const v=Math.abs(this.streetcarX-12.2),C=this.streetcarDir===1&&this.streetcarX>22.5||this.streetcarDir===-1&&this.streetcarX<-22.5;this.streetcarStopCooldown<=0&&v<.25?(this.streetcarPauseTimer=3.4,this.streetcarStopCooldown=12,this.pulseStreetcarBell()):this.streetcarDir===1&&this.streetcarX>=26.2?(this.streetcarDir=-1,this.streetcarPauseTimer=2):this.streetcarDir===-1&&this.streetcarX<=-26.2&&(this.streetcarDir=1,this.streetcarPauseTimer=2);const y=this.streetcarStopCooldown<=0&&v<2.8||C?3.2*.42:3.2;this.streetcarSpeed=pe.lerp(this.streetcarSpeed,y,Math.min(1,t.dt*2.4))}this.streetcarX+=this.streetcarDir*this.streetcarSpeed*t.dt,this.streetcar.position.x=this.streetcarX,this.streetcar.position.y=.34+Math.sin(t.time*14)*.005*(this.streetcarSpeed/3.2);const l=new rt("#fff5bf"),c=new rt("#e0312b");if(this.streetcarHeadFront.color.copy(this.streetcarDir===1?l:c),this.streetcarHeadRear.color.copy(this.streetcarDir===-1?l:c),this.streetcarWinMat.emissiveIntensity=.14+e*1.35,this.streetcarBellPulse>0){this.streetcarBellPulse=Math.max(0,this.streetcarBellPulse-t.dt*1.4);const x=.5+(1-this.streetcarBellPulse)*2.4;this.streetcarBellHalo.scale.set(x,x,1),this.streetcarBellHalo.material.opacity=this.streetcarBellPulse*.85}else this.streetcarBellHalo.material.opacity=0;this.carriageProgress=(this.carriageProgress+t.dt*.017)%1;const h=this.carriagePathPoints,u=this.carriageProgress*(h.length-1),f=Math.floor(u),d=(f+1)%h.length,g=(f+4)%h.length,_=u-f,m=h[f].clone().lerp(h[d],_),p=h[g];this.carriage.position.copy(m),this.carriage.rotation.y=Math.atan2(p.x-m.x,p.z-m.z);for(const x of this.carriageWheels)x.rotation.x+=t.dt*3.6;const w=t.time*6.5;this.horseLegs[0].rotation.x=Math.sin(w)*.42,this.horseLegs[1].rotation.x=-Math.sin(w)*.42,this.horseLegs[2].rotation.x=-Math.sin(w)*.38,this.horseLegs[3].rotation.x=Math.sin(w)*.38,this.horseHead.rotation.x=Math.sin(w*2)*.09;for(const x of this.carriageLanternMats)x.color.set(e>.25?"#ffe082":"#baa885");for(const x of this.cars){x.x+=x.dir*x.speed*t.dt,x.x>29.8&&(x.x=-29.8),x.x<-29.8&&(x.x=29.8);const v=Math.abs(x.x),C=v>27.2?Math.max(.01,1-(v-27.2)/2.4):1;x.group.scale.setScalar(C),x.group.visible=C>.04,x.group.position.x=x.x,x.group.position.y=.14+Math.sin(t.time*18+x.laneZ)*.005;for(const D of x.wheels)D.rotation.z-=t.dt*x.speed*3.2;const y=e>.2?"#fff4c4":"#d5d0c4",A=e>.2?"#ff352e":"#8f2925";for(const D of x.headlights)D.color.set(y);for(const D of x.taillights)D.color.set(A)}}}const ze=["#f1c7a6","#e0ac84","#c68b59","#99603a","#6b4024","#d8a07c"],pn=["#d9534f","#3b7ea1","#e6a83a","#2d6a4f","#8c4a82","#d97b54","#4e6e81","#c75b7a","#e0c98b","#325949"],Ii=["#c93b3b","#e5b23a","#2e7d75","#7b4899","#d97254","#38639c"];class Lg{group=new It;walkers=[];secondLineMembers=[];secondLinePath=[];secondLineProgress=.15;secondLineExcitement=0;performers=[];umbrellaGroups=[];legGeo=new gt(.036,.03,.24,6);torsoGeo=new gt(.075,.095,.26,7);armGeo=new gt(.026,.022,.21,5);headGeo=new Se(.072,8,8);brassMat=new k({color:"#ebc14b",roughness:.22,metalness:.92});darkPantsMat=new k({color:"#2b2d34",roughness:.85});constructor(t){this.legGeo.translate(0,-.12,0),this.armGeo.translate(0,-.1,0),this.buildSecondLineParade(),this.buildCathedralJazzTrio(),this.buildJacksonSquareArtists(),this.buildCafeDuMondeScene(),this.buildBalconyRevelers(),this.buildStrollingPedestrians(),this.buildBenchSitters(),t.add(this.group)}getSecondLineCenter(){const t=Math.floor(this.secondLineProgress*(this.secondLinePath.length-1));return this.secondLinePath[t].clone()}boostSecondLine(){this.secondLineExcitement=1}createPerson(t){const e=new It,n=new k({color:t.skinHex??ze[Math.floor(Math.random()*ze.length)],roughness:.78}),i=new k({color:t.shirtHex,roughness:.78}),r=t.pantsHex?new k({color:t.pantsHex,roughness:.85}):this.darkPantsMat,o=new E(this.legGeo,r);o.position.set(-.044,.24,0),o.castShadow=!0,e.add(o);const a=new E(this.legGeo,r);a.position.set(.044,.24,0),a.castShadow=!0,e.add(a),t.seated&&(o.rotation.x=-Math.PI*.45,a.rotation.x=-Math.PI*.45);const l=new It;l.position.y=.24,e.add(l);const c=new E(this.torsoGeo,i);c.position.y=.13,c.castShadow=!0,l.add(c);const h=new E(this.headGeo,n);if(h.position.y=.34,h.castShadow=!0,l.add(h),t.hatHex){const m=new k({color:t.hatHex,roughness:.72}),p=new E(new gt(.115,.115,.018,8),m);p.position.y=.39,l.add(p);const w=new E(new gt(.068,.075,.075,8),m);w.position.y=.43,l.add(w)}const u=new It;u.position.set(-.1,.23,0);const f=new E(this.armGeo,i);u.add(f),l.add(u);const d=new It;d.position.set(.1,.23,0);const g=new E(this.armGeo,i);d.add(g),l.add(d);let _;if(t.withUmbrella){_=new It;const m=new E(new gt(.01,.01,.44,5),new k({color:"#2b241f"}));m.position.y=.22,_.add(m);const p=new E(new ge(.26,.14,8),new k({color:t.umbrellaColor??"#c93b3b",roughness:.65,side:_e}));p.position.y=.43,p.castShadow=!0,_.add(p),_.position.set(.12,.18,.04),_.scale.setScalar(.001),l.add(_),this.umbrellaGroups.push(_)}return t.scale&&e.scale.setScalar(t.scale),{root:e,leftLeg:o,rightLeg:a,leftArm:u,rightArm:d,torso:l,umbrella:_}}buildSecondLineParade(){const t=[new P(-21,.14,-14.95),new P(0,.14,-14.95),new P(21,.14,-14.95),new P(23.5,.14,-15.7),new P(21,.14,-16.45),new P(0,.14,-16.45),new P(-21,.14,-16.45),new P(-23.5,.14,-15.7)],e=new vr(t,!0,"centripetal",.25);this.secondLinePath=e.getSpacedPoints(320);const n=new It;[{role:"marshal",shirt:"#faf6ec",pants:"#faf6ec",hat:"#faf6ec",offset:0,lat:0},{role:"sousaphone",shirt:"#1d222b",pants:"#1d222b",hat:"#1d222b",offset:.014,lat:-.22},{role:"trumpet",shirt:"#faf6ec",pants:"#1d222b",hat:"#262b36",offset:.015,lat:.24},{role:"trombone",shirt:"#faf6ec",pants:"#1d222b",hat:"#1d222b",offset:.027,lat:-.22},{role:"drummer",shirt:"#1d222b",pants:"#1d222b",hat:"#c92e2e",offset:.028,lat:.24},{role:"dancer",shirt:"#e6b83a",pants:"#34495e",hat:"#8c38c9",offset:.043,lat:-.28},{role:"dancer",shirt:"#d94c6a",pants:"#2b2d34",hat:"#e6b83a",offset:.045,lat:.26},{role:"dancer",shirt:"#2b8a57",pants:"#faf6ec",hat:"#d94c6a",offset:.058,lat:-.18},{role:"dancer",shirt:"#7d3fb5",pants:"#faf6ec",hat:"#2b8a57",offset:.06,lat:.24}].forEach((r,o)=>{const a=this.createPerson({shirtHex:r.shirt,pantsHex:r.pants,skinHex:ze[(o+2)%ze.length],hatHex:r.hat,scale:1.08});let l,c;if(r.role==="marshal"){l=new It;const h=new E(new gt(.014,.014,.65,5),this.brassMat);h.position.y=.28,l.add(h);const u=new E(new ge(.32,.16,10),new k({color:"#c92e3a",roughness:.6,side:_e}));u.position.y=.58,u.castShadow=!0,l.add(u);const f=new E(new wn(.31,.025,5,12),this.brassMat);f.rotation.x=Math.PI/2,f.position.y=.51,l.add(f),l.position.set(.14,.24,.06),a.torso.add(l),a.rightArm.rotation.x=-2.4}else if(r.role==="sousaphone"){const h=new E(new wn(.16,.036,6,12),this.brassMat);h.position.set(0,.2,.02),h.rotation.y=Math.PI/4,a.torso.add(h);const u=new E(new ge(.16,.24,10),this.brassMat);u.position.set(-.08,.45,.12),u.rotation.x=-Math.PI/2+.35,a.torso.add(u),a.leftArm.rotation.x=-1.1,a.rightArm.rotation.x=-1.1}else if(r.role==="trumpet"||r.role==="trombone"){const h=r.role==="trombone"?.42:.26,u=new E(new gt(.018,.06,h,6),this.brassMat);u.rotation.x=Math.PI/2-.18,u.position.set(0,.3,.18+h*.35),a.torso.add(u),a.leftArm.rotation.x=-1.35,a.rightArm.rotation.x=-1.35}else if(r.role==="drummer"){const h=new E(new gt(.13,.13,.14,10),new k({color:"#f4ebd4",roughness:.55}));h.position.set(0,.08,.18),a.torso.add(h);const u=new E(new wn(.132,.016,5,10),this.brassMat);u.rotation.x=Math.PI/2,u.position.set(0,.14,.18),a.torso.add(u)}else r.role==="dancer"&&(c=new E(new Ht(.16,.16),new k({color:"#ffffff",side:_e,roughness:.7})),c.position.set(0,-.24,.02),a.rightArm.add(c),a.rightArm.rotation.x=-2.65);n.add(a.root),this.secondLineMembers.push({person:a,role:r.role,parasol:l,kerchief:c,offsetBehind:r.offset,lateralOffset:r.lat,phase:o*.9})}),Je(n,"second-line"),this.group.add(n)}buildCathedralJazzTrio(){const t=[{x:-.95,z:-4.45,rotY:.25,shirt:"#2b394a",instrument:"bass"},{x:0,z:-4.52,rotY:0,shirt:"#8c2d3b",instrument:"sax"},{x:.95,z:-4.45,rotY:-.25,shirt:"#315743",instrument:"trumpet"}],e=new k({color:"#7a4222",roughness:.55});t.forEach((i,r)=>{const o=this.createPerson({shirtHex:i.shirt,pantsHex:"#1f2329",skinHex:ze[(r+3)%ze.length],hatHex:"#e6d4b0",scale:1.06});if(i.instrument==="bass"){const a=new E(new Ts(.12,.34,6,8),e);a.position.set(.12,.22,.16),a.scale.set(1,1,.55),o.torso.add(a);const l=new E(new gt(.02,.025,.42,5),e);l.position.set(.12,.54,.14),o.torso.add(l)}else if(i.instrument==="sax"){const a=new E(new gt(.02,.045,.3,6),this.brassMat);a.position.set(.04,.22,.16),a.rotation.x=.45,o.torso.add(a)}else{const a=new E(new gt(.016,.055,.26,6),this.brassMat);a.rotation.x=Math.PI/2-.15,a.position.set(0,.32,.22),o.torso.add(a)}o.leftArm.rotation.x=-1.15,o.rightArm.rotation.x=-1.15,o.root.position.set(i.x,.15,i.z),o.root.rotation.y=i.rotY,Je(o.root,"jackson-square"),this.group.add(o.root),this.performers.push({person:o,mode:"jazz",baseY:.15,phase:r*1.4})}),[[-1.85,-2.55,2.75],[-.95,-2.35,3],[.15,-2.28,Math.PI],[1.15,-2.4,-2.9],[2.05,-2.6,-2.65]].forEach(([i,r,o],a)=>{const l=this.createPerson({shirtHex:pn[(a+2)%pn.length],skinHex:ze[a%ze.length],withUmbrella:!0,umbrellaColor:Ii[a%Ii.length]});l.root.position.set(i,.14,r),l.root.rotation.y=o,this.group.add(l.root),this.performers.push({person:l,mode:"listener",baseY:.14,phase:a*1.1})})}buildJacksonSquareArtists(){[[-5.35,-2.18,Math.PI+.2],[5.55,-2.18,Math.PI-.25],[-7.75,-2.12,Math.PI+.15]].forEach(([e,n,i],r)=>{const o=this.createPerson({shirtHex:r===1?"#5c4b8a":"#d67e4c",pantsHex:"#3c434d",hatHex:"#2b2420",withUmbrella:!0,umbrellaColor:Ii[(r+3)%Ii.length]});o.root.position.set(e,.14,n),o.root.rotation.y=i,this.group.add(o.root),this.performers.push({person:o,mode:"artist",baseY:.14,phase:r*2.1})})}buildCafeDuMondeScene(){[[9.05,13.2,Math.PI/2],[9.75,13.2,-Math.PI/2],[10.35,14.6,Math.PI/2],[11.05,14.6,-Math.PI/2],[12.45,14.67,Math.PI/2],[13.75,14.67,-Math.PI/2],[15.65,14.6,Math.PI/2],[16.35,14.6,-Math.PI/2],[16.85,13.2,Math.PI/2]].forEach(([n,i,r],o)=>{const a=this.createPerson({shirtHex:pn[(o+5)%pn.length],skinHex:ze[(o+1)%ze.length],seated:!0});a.root.position.set(n,.44,i),a.root.rotation.y=r,this.group.add(a.root),this.performers.push({person:a,mode:"diner",baseY:.44,phase:o*1.3})});const e=new k({color:"#d8dde2",roughness:.2,metalness:.85});for(const[n,i,r,o]of[[11.8,13.9,.5,0],[14.8,13.85,-.7,1]]){const a=this.createPerson({shirtHex:"#faf8f2",pantsHex:"#1f2329",hatHex:"#155436"}),l=new E(new gt(.14,.14,.02,8),e);l.position.set(.12,.24,.16),a.torso.add(l),a.rightArm.rotation.x=-1.25,a.root.position.set(n,.4,i),a.root.rotation.y=r,this.group.add(a.root),this.performers.push({person:a,mode:"waiter",baseY:.4,phase:o*2.5})}}buildBalconyRevelers(){[[-11.45,1.8,1.2,Math.PI/2],[-11.45,3.3,3.6,Math.PI/2],[11.45,1.8,2.2,-Math.PI/2],[-10.3,1.72,-18.2,0],[.3,1.72,-18.05,0],[10.9,3.2,-18.15,0],[-14.8,1.72,-4.95,0],[14.8,1.72,-4.95,0]].forEach(([e,n,i,r],o)=>{const a=this.createPerson({shirtHex:pn[(o+1)%pn.length],skinHex:ze[(o+2)%ze.length],hatHex:o%2===0?"#e5c158":void 0});a.root.position.set(e,n,i),a.root.rotation.y=r,this.group.add(a.root),this.performers.push({person:a,mode:"balcony",baseY:n,phase:o*1.7})})}buildStrollingPedestrians(){const t=[{pts:[[-7.6,.28,2.5],[-2,.28,2.5],[0,.28,.5],[2,.28,2.5],[7.6,.28,2.5],[2,.28,2.5],[0,.28,4.5],[-2,.28,2.5]],count:6,speed:.032},{pts:[[-26.5,.43,18.12],[26.5,.43,18.12],[26.5,.43,17.85],[-26.5,.43,17.85]],count:6,speed:.016},{pts:[[-16.5,.16,-2.25],[16.5,.16,-2.25],[16.5,.16,-4.45],[-16.5,.16,-4.45]],count:4,speed:.022},{pts:[[-24.5,.22,-17.85],[24.5,.22,-17.85],[24.5,.22,-13.6],[-24.5,.22,-13.6]],count:4,speed:.019},{pts:[[-19,.34,12.6],[-6.5,.34,12.6],[-6.5,.34,15.2],[-19,.34,15.2]],count:3,speed:.024}];let e=0;for(const n of t){const i=n.pts.map(([a,l,c])=>new P(a,l,c)),o=new vr(i,!0,"centripetal",.15).getSpacedPoints(160);for(let a=0;a<n.count;a++){const l=this.createPerson({shirtHex:pn[e%pn.length],skinHex:ze[e%ze.length],hatHex:e%3===0?"#e6d6b5":void 0,withUmbrella:!0,umbrellaColor:Ii[e%Ii.length]});this.group.add(l.root),this.walkers.push({person:l,waypoints:o,progress:(a/n.count+e*.07)%1,speed:n.speed*(.85+e%4*.1),phase:e*1.6}),e++}}}buildBenchSitters(){[[-2.22,.42,2.32,Math.PI/2],[2.22,.42,2.68,-Math.PI/2],[-.18,.42,4.78,Math.PI],[-12.15,.56,17.7,0],[4.15,.56,17.7,0],[20.1,.56,17.7,0]].forEach(([e,n,i,r],o)=>{const a=this.createPerson({shirtHex:pn[(o+3)%pn.length],skinHex:ze[(o+4)%ze.length],seated:!0});a.root.position.set(e,n,i),a.root.rotation.y=r,this.group.add(a.root),this.performers.push({person:a,mode:"sitter",baseY:n,phase:o*1.9})})}update(t){this.secondLineExcitement=Math.max(0,this.secondLineExcitement-t.dt*.35);const e=.0155*(1+this.secondLineExcitement*.45);this.secondLineProgress=(this.secondLineProgress+t.dt*e)%1;const n=this.secondLinePath,i=n.length,r=t.time*(7.8+this.secondLineExcitement*3.5);for(const a of this.secondLineMembers){const c=(this.secondLineProgress-a.offsetBehind+1)%1*(i-1),h=Math.floor(c),u=(h+1)%i,f=(h+3)%i,d=c-h,g=n[h].clone().lerp(n[u],d),_=n[f],m=_.x-g.x,p=_.z-g.z,w=Math.hypot(m,p)||1,x=-p/w,v=m/w,C=Math.abs(Math.sin(r+a.phase))*(a.role==="dancer"?.085:.045);a.person.root.position.set(g.x+x*a.lateralOffset,g.y+C,g.z+v*a.lateralOffset),a.person.root.rotation.y=Math.atan2(m,p);const y=Math.sin(r+a.phase)*.55;a.person.leftLeg.rotation.x=y,a.person.rightLeg.rotation.x=-y,a.role==="marshal"&&a.parasol?(a.parasol.rotation.y+=t.dt*(4.5+this.secondLineExcitement*5),a.person.torso.rotation.z=Math.sin(r+a.phase)*.1):a.role==="dancer"?(a.person.rightArm.rotation.z=Math.sin(r*1.2+a.phase)*.45-.25,a.person.leftArm.rotation.x=Math.cos(r+a.phase)*.5,a.person.torso.rotation.z=Math.sin(r+a.phase)*.14):a.role==="drummer"?(a.person.leftArm.rotation.x=-.95+Math.sin(r*2)*.4,a.person.rightArm.rotation.x=-.95-Math.sin(r*2)*.4):(a.person.torso.rotation.x=Math.sin(r*.5+a.phase)*.08,a.person.torso.rotation.z=Math.sin(r+a.phase)*.07)}for(const a of this.walkers){a.progress=(a.progress+t.dt*a.speed)%1;const l=a.waypoints,c=a.progress*(l.length-1),h=Math.floor(c),u=(h+1)%l.length,f=(h+2)%l.length,d=l[h].clone().lerp(l[u],c-h),g=l[f],_=t.time*6.8+a.phase;a.person.root.position.set(d.x,d.y+Math.abs(Math.sin(_))*.025,d.z),a.person.root.rotation.y=Math.atan2(g.x-d.x,g.z-d.z);const m=Math.sin(_)*.48;a.person.leftLeg.rotation.x=m,a.person.rightLeg.rotation.x=-m,a.person.leftArm.rotation.x=-m*.7,a.person.rightArm.rotation.x=t.rainFactor>.25?-.95:m*.7}for(const a of this.performers){const l=t.time;a.mode==="jazz"?(a.person.torso.rotation.z=Math.sin(l*3.4+a.phase)*.11,a.person.torso.rotation.x=Math.sin(l*1.9+a.phase)*.07,a.person.rightArm.rotation.x=-1.1+Math.sin(l*5+a.phase)*.18):a.mode==="artist"?(a.person.rightArm.rotation.x=-1.15+Math.sin(l*4.2+a.phase)*.24,a.person.rightArm.rotation.z=Math.cos(l*2.8+a.phase)*.16):a.mode==="balcony"?Math.sin(l*.7+a.phase)>.1?(a.person.rightArm.rotation.x=-2.4,a.person.rightArm.rotation.z=-.35+Math.sin(l*7.5+a.phase)*.35):(a.person.rightArm.rotation.x=pe.lerp(a.person.rightArm.rotation.x,-.3,t.dt*4),a.person.rightArm.rotation.z=pe.lerp(a.person.rightArm.rotation.z,0,t.dt*4)):a.mode==="diner"||a.mode==="sitter"?(a.person.torso.rotation.y=Math.sin(l*1.1+a.phase)*.14,a.person.rightArm.rotation.x=-.55+Math.sin(l*1.8+a.phase)*.18):a.mode==="waiter"?a.person.torso.rotation.y=Math.sin(l*.9+a.phase)*.45:a.mode==="listener"&&(a.person.torso.rotation.z=Math.sin(l*3.6+a.phase)*.06,a.person.root.position.y=a.baseY+Math.abs(Math.sin(l*3.6+a.phase))*.022)}const o=t.rainFactor>.18?pe.smoothstep(t.rainFactor,.18,.65):.001;for(const a of this.umbrellaGroups){const l=pe.lerp(a.scale.x,o,Math.min(1,t.dt*6.5));a.scale.setScalar(Math.max(.001,l)),a.visible=l>.02}}}class Dg{group=new It;steamPuffs=[];steamSpawnTimer=0;cafeSteamTimer=0;musicNotes=[];noteTimer=0;fireflies=[];rainLines;rainMat;rainVelocities=new Float32Array(0);doves=[];burstPieces=[];glowTex=Ft.getSoftGlow();noteTexA=Ft.getMusicNote("♪");noteTexB=Ft.getMusicNote("♫");constructor(t){this.buildFireflies(),this.buildRainSystem(),t.add(this.group)}buildFireflies(){const t=[{cx:0,cz:2.5,rx:8.5,rz:4.5,count:34},{cx:0,cz:-4.2,rx:10,rz:2.8,count:14},{cx:-16,cz:14,rx:10,rz:2.5,count:16},{cx:0,cz:-15.6,rx:18,rz:2.4,count:16}];let e=0;for(const n of t)for(let i=0;i<n.count;i++){const r=new Gi({map:this.glowTex,color:"#ffe47a",transparent:!0,opacity:.4,blending:oi,depthWrite:!1}),o=new gs(r),a=n.cx+(Math.random()-.5)*2*n.rx,l=n.cz+(Math.random()-.5)*2*n.rz,c=.9+Math.random()*3.1;o.position.set(a,c,l),o.scale.setScalar(.24),this.group.add(o),this.fireflies.push({sprite:o,anchor:new P(a,c,l),radius:.45+Math.random()*.9,speed:.45+Math.random()*.65,phase:e*1.13+Math.random()*Math.PI*2}),e++}}buildRainSystem(){const e=new Float32Array(4080);this.rainVelocities=new Float32Array(680);for(let i=0;i<680;i++){const r=(Math.random()-.5)*64,o=Math.random()*24,a=(Math.random()-.5)*54,l=.65+Math.random()*.45,c=.14,h=i*6;e[h]=r,e[h+1]=o,e[h+2]=a,e[h+3]=r+c,e[h+4]=o-l,e[h+5]=a+c*.4,this.rainVelocities[i]=17+Math.random()*7}const n=new Le;n.setAttribute("position",new tn(e,3)),this.rainMat=new xa({color:"#c6dbf0",transparent:!0,opacity:0,depthWrite:!1}),this.rainLines=new Tu(n,this.rainMat),this.rainLines.visible=!1,this.group.add(this.rainLines)}spawnSteamPuff(t,e=.45,n=1.15,i=.55){if(this.steamPuffs.length>90)return;const r=new Gi({map:this.glowTex,color:"#f5efe6",transparent:!0,opacity:i,depthWrite:!1}),o=new gs(r);o.position.copy(t),o.scale.setScalar(e),this.group.add(o),this.steamPuffs.push({sprite:o,vel:new P(-.35+(Math.random()-.5)*.25,n,(Math.random()-.5)*.22),age:0,maxAge:2.2+Math.random()*1.1,baseScale:e})}spawnMusicNote(t){if(this.musicNotes.length>35)return;const e=new Gi({map:Math.random()>.5?this.noteTexA:this.noteTexB,color:"#ffe896",transparent:!0,opacity:.9,depthWrite:!1}),n=new gs(e);n.position.copy(t).add(new P((Math.random()-.5)*.7,.75,(Math.random()-.5)*.7)),n.scale.setScalar(.38),this.group.add(n),this.musicNotes.push({sprite:n,vel:new P((Math.random()-.5)*.35,.85+Math.random()*.35,(Math.random()-.5)*.35),age:0,maxAge:2.3+Math.random()*.7,phase:Math.random()*Math.PI*2})}triggerSteamWhistleBurst(t){for(const e of t)for(let n=0;n<6;n++){const i=e.clone().add(new P((Math.random()-.5)*.2,n*.14,(Math.random()-.5)*.2));this.spawnSteamPuff(i,.65+n*.08,1.9+n*.22,.78)}}triggerCafeSteamBurst(){for(let t=0;t<10;t++){const e=new P(11.5+Math.random()*3.4,1.85+Math.random()*.4,13.4+Math.random()*.8);this.spawnSteamPuff(e,.42,1.35+Math.random()*.4,.62)}}releaseCathedralDoves(){const t=new k({color:"#ffffff",emissive:"#fff8e8",emissiveIntensity:.25,roughness:.5}),e=new ge(.06,.28,5);e.rotateX(Math.PI/2);const n=new H(.28,.02,.11);n.translate(.14,0,0);for(let i=0;i<12;i++){const r=new It,o=new E(e,t);r.add(o);const a=new E(n,t);a.scale.x=-1,r.add(a);const l=new E(n,t);r.add(l);const c=i/12*Math.PI*2;r.position.set((Math.random()-.5)*3.5,7.8+Math.random()*2.5,-6.6+(Math.random()-.5)*1.4),this.group.add(r),this.doves.push({group:r,leftWing:a,rightWing:l,vel:new P(Math.cos(c)*2.2,.85+Math.random()*.9,Math.sin(c)*2.2+1.8),age:0,maxAge:6.5+Math.random()*1.5,phase:i*.7})}}tossMardiGrasBeads(t){const e=["#9a38db","#f5c838","#22b35d"],n=new wn(.13,.028,5,10);for(let i=0;i<18;i++){const r=new k({color:e[i%3],roughness:.22,metalness:.65,emissive:e[i%3],emissiveIntensity:.2}),o=new E(n,r);o.position.copy(t).add(new P((Math.random()-.5)*3.2,0,(Math.random()-.5)*.8)),this.group.add(o),this.burstPieces.push({mesh:o,vel:new P((Math.random()-.5)*2.4,1.5+Math.random()*1.8,(Math.random()-.5)*2.4),spin:new P(Math.random()*8,Math.random()*8,Math.random()*8),age:0,maxAge:2.6+Math.random()*.8})}}burstSecondLineConfetti(t){const e=["#9a38db","#f5c838","#22b35d","#ff597b","#fff5dc"],n=new H(.11,.02,.11);for(let i=0;i<32;i++){const r=new Ae({color:e[i%e.length]}),o=new E(n,r);o.position.copy(t).add(new P((Math.random()-.5)*1.5,.7,(Math.random()-.5)*1)),this.group.add(o),this.burstPieces.push({mesh:o,vel:new P((Math.random()-.5)*3.2,2.2+Math.random()*2.6,(Math.random()-.5)*2.8),spin:new P(Math.random()*10,Math.random()*10,Math.random()*10),age:0,maxAge:2.4+Math.random()*.9})}for(let i=0;i<7;i++)this.spawnMusicNote(t)}update(t,e,n){if(this.steamSpawnTimer+=t.dt,this.steamSpawnTimer>.22&&Math.abs(t.steamboatX)<26){this.steamSpawnTimer=0;for(const r of e)this.spawnSteamPuff(r,.36,1.05,.44)}this.cafeSteamTimer+=t.dt,this.cafeSteamTimer>.65&&(this.cafeSteamTimer=0,this.spawnSteamPuff(new P(12.2+Math.random()*2,2.35,13.5),.24,.65,.2));for(let r=this.steamPuffs.length-1;r>=0;r--){const o=this.steamPuffs[r];if(o.age+=t.dt,o.age>=o.maxAge){this.group.remove(o.sprite),o.sprite.material.dispose(),this.steamPuffs.splice(r,1);continue}const a=o.age/o.maxAge;o.sprite.position.addScaledVector(o.vel,t.dt),o.vel.x-=.08*t.dt;const l=o.baseScale*(1+a*2.8);o.sprite.scale.setScalar(l);const c=o.sprite.material;c.opacity=Math.sin(a*Math.PI)*.42*(1-t.nightFactor*.35)}this.noteTimer+=t.dt,this.noteTimer>1.15&&(this.noteTimer=0,this.spawnMusicNote(n),Math.random()>.45&&this.spawnMusicNote(new P(0,.2,-4.45)));for(let r=this.musicNotes.length-1;r>=0;r--){const o=this.musicNotes[r];if(o.age+=t.dt,o.age>=o.maxAge){this.group.remove(o.sprite),o.sprite.material.dispose(),this.musicNotes.splice(r,1);continue}const a=o.age/o.maxAge;o.sprite.position.addScaledVector(o.vel,t.dt),o.sprite.position.x+=Math.sin(t.time*4+o.phase)*.25*t.dt,o.sprite.material.opacity=Math.sin(a*Math.PI)*.85,o.sprite.scale.setScalar(.32+a*.14)}const i=pe.clamp(t.goldenFactor*.35+t.nightFactor*1,0,1)*(1-t.rainFactor*.7);for(const r of this.fireflies){if(r.sprite.visible=i>.04,!r.sprite.visible)continue;const o=t.time*r.speed+r.phase;r.sprite.position.set(r.anchor.x+Math.cos(o)*r.radius,r.anchor.y+Math.sin(o*1.6)*.36,r.anchor.z+Math.sin(o*.85)*r.radius);const a=.4+.6*Math.pow(.5+.5*Math.sin(t.time*2.6+r.phase*2),2),l=r.sprite.material;l.opacity=i*a*.92,r.sprite.scale.setScalar((.18+t.nightFactor*.16)*(.75+.5*a))}if(this.rainLines.visible=t.rainFactor>.02,this.rainLines.visible){this.rainMat.opacity=t.rainFactor*.44;const r=this.rainLines.geometry.attributes.position,o=r.array,a=this.rainVelocities.length;for(let l=0;l<a;l++){const c=l*6,h=this.rainVelocities[l]*t.dt,u=h*.12;if(o[c]+=u,o[c+1]-=h,o[c+3]+=u,o[c+4]-=h,o[c+1]<0){const f=(Math.random()-.5)*64,d=20+Math.random()*8,g=(Math.random()-.5)*54,_=.65+Math.random()*.45;o[c]=f,o[c+1]=d,o[c+2]=g,o[c+3]=f+.14,o[c+4]=d-_,o[c+5]=g+.05}}r.needsUpdate=!0}for(let r=this.doves.length-1;r>=0;r--){const o=this.doves[r];if(o.age+=t.dt,o.age>=o.maxAge){this.group.remove(o.group),this.doves.splice(r,1);continue}const a=t.dt*.85,l=o.vel.x*Math.cos(a)-o.vel.z*Math.sin(a),c=o.vel.x*Math.sin(a)+o.vel.z*Math.cos(a);o.vel.x=l,o.vel.z=c,o.group.position.addScaledVector(o.vel,t.dt),o.group.rotation.y=Math.atan2(o.vel.x,o.vel.z);const h=Math.sin(t.time*16+o.phase)*.72;o.leftWing.rotation.z=-h,o.rightWing.rotation.z=h;const u=o.age>o.maxAge-1.2?Math.max(.01,(o.maxAge-o.age)/1.2):1;o.group.scale.setScalar(u)}for(let r=this.burstPieces.length-1;r>=0;r--){const o=this.burstPieces[r];if(o.age+=t.dt,o.age>=o.maxAge){this.group.remove(o.mesh),o.mesh.material.dispose(),this.burstPieces.splice(r,1);continue}o.vel.y-=5.8*t.dt,o.mesh.position.addScaledVector(o.vel,t.dt),o.mesh.position.y<.2&&(o.mesh.position.y=.2,o.vel.y*=-.35,o.vel.x*=.65,o.vel.z*=.65),o.mesh.rotation.x+=o.spin.x*t.dt,o.mesh.rotation.y+=o.spin.y*t.dt,o.mesh.rotation.z+=o.spin.z*t.dt;const a=o.age>o.maxAge-.6?Math.max(.01,(o.maxAge-o.age)/.6):1;o.mesh.scale.setScalar(a)}}}class Ig{ctx=null;masterGain=null;riverGain=null;rainGain=null;cricketGain=null;enabled=!1;isEnabled(){return this.enabled}toggle(){return this.enabled=!this.enabled,this.enabled?(this.ensureInitialized(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume(),this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(.32,this.ctx.currentTime,.25)):this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(0,this.ctx.currentTime,.2),this.enabled}ensureInitialized(){if(this.ctx)return;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=0,this.masterGain.connect(this.ctx.destination);const e=this.ctx.sampleRate*3,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);let r=0;for(let d=0;d<e;d++){const g=Math.random()*2-1;r=(r+.03*g)/1.03,i[d]=r*3.5}const o=this.ctx.createBufferSource();o.buffer=n,o.loop=!0;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=340,this.riverGain=this.ctx.createGain(),this.riverGain.gain.value=.28,o.connect(a).connect(this.riverGain).connect(this.masterGain),o.start();const l=this.ctx.createBufferSource();l.buffer=n,l.loop=!0;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=1850,c.Q.value=.7,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,l.connect(c).connect(this.rainGain).connect(this.masterGain),l.start();const h=this.ctx.createOscillator();h.type="sine",h.frequency.value=4150;const u=this.ctx.createOscillator();u.frequency.value=14;const f=this.ctx.createGain();f.gain.value=.015,this.cricketGain=this.ctx.createGain(),this.cricketGain.gain.value=0,u.connect(f),f.connect(this.cricketGain.gain),h.connect(this.cricketGain).connect(this.masterGain),h.start(),u.start()}update(t){if(!this.enabled||!this.ctx||!this.rainGain||!this.cricketGain)return;const e=this.ctx.currentTime;this.rainGain.gain.setTargetAtTime(t.rainFactor*.26,e,.25);const n=Math.max(0,t.nightFactor-.35)*(1-t.rainFactor*.8);this.cricketGain.gain.setTargetAtTime(n*.016,e,.3)}playStreetcarBell(){if(!this.enabled||!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;for(const e of[0,.19]){const n=this.ctx.createOscillator(),i=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="triangle",i.type="sine",n.frequency.setValueAtTime(1046,t+e),i.frequency.setValueAtTime(2120,t+e),r.gain.setValueAtTime(.001,t+e),r.gain.exponentialRampToValueAtTime(.22,t+e+.015),r.gain.exponentialRampToValueAtTime(8e-4,t+e+.65),n.connect(r),i.connect(r),r.connect(this.masterGain),n.start(t+e),i.start(t+e),n.stop(t+e+.68),i.stop(t+e+.68)}}playSteamWhistle(){if(!this.enabled||!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime,e=[261.6,329.6,392];for(const n of e){const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sawtooth",i.frequency.setValueAtTime(n*.98,t),i.frequency.exponentialRampToValueAtTime(n,t+.12);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=680,r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.07,t+.15),r.gain.setValueAtTime(.07,t+.85),r.gain.exponentialRampToValueAtTime(8e-4,t+1.45),i.connect(o).connect(r).connect(this.masterGain),i.start(t),i.stop(t+1.5)}}playJazzFlourish(){if(!this.enabled||!this.ctx||!this.masterGain)return;const t=this.ctx.currentTime;[233.08,293.66,349.23,392,466.16].forEach((n,i)=>{if(!this.ctx||!this.masterGain)return;const r=t+i*.085,o=this.ctx.createOscillator(),a=this.ctx.createBiquadFilter(),l=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(n,r),a.type="lowpass",a.frequency.value=1100,l.gain.setValueAtTime(.001,r),l.gain.linearRampToValueAtTime(.16,r+.02),l.gain.exponentialRampToValueAtTime(.001,r+.28),o.connect(a).connect(l).connect(this.masterGain),o.start(r),o.stop(r+.3)})}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}class Ug{container;renderer;scene;camera;controls;composer;bloomPass;sunLight;fillLight;hemiLight;fog;env;terrain;water;landmarks;creoleQuarter;nature;vehicles;inhabitants;effects;audio;mood="golden";weather="clear";activePreset="overview";paused=!1;speedMultiplier=1;selectedLandmark=null;morningFactor=0;goldenFactor=1;nightFactor=0;rainFactor=0;simTime=0;cameraFlight=null;pointerDownPos=new tt;raycaster=new pd;pointerNdc=new tt;rafId=0;lastFrameMs=0;listeners=new Set;constructor(t){this.container=t;const e=t.clientWidth||window.innerWidth,n=t.clientHeight||window.innerHeight;this.renderer=new Q0({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,n),this.renderer.toneMapping=oa,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ql,this.renderer.outputColorSpace=qe,t.appendChild(this.renderer.domElement),this.scene=new Ac,this.fog=new _a("#d8a87e",.0042),this.scene.fog=this.fog,this.camera=new Ke(36,e/n,.25,360);const i=ia[0];this.camera.position.set(...i.position),this.controls=new eg(this.camera,this.renderer.domElement),this.controls.target.set(...i.target),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.minDistance=8.5,this.controls.maxDistance=86,this.controls.maxPolarAngle=Math.PI*.47,this.controls.minPolarAngle=.14,this.controls.panSpeed=.85,this.controls.rotateSpeed=.72,this.controls.update(),this.controls.addEventListener("start",()=>{this.cameraFlight&&(this.cameraFlight=null),this.activePreset!==null&&(this.activePreset=null,this.emitState())}),this.hemiLight=new ld("#ffdcb0","#4a3d4e",.85),this.scene.add(this.hemiLight),this.sunLight=new Ml("#ffc982",2.4),this.sunLight.position.set(-34,24,22),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=6,this.sunLight.shadow.camera.far=125,this.sunLight.shadow.camera.left=-38,this.sunLight.shadow.camera.right=38,this.sunLight.shadow.camera.top=34,this.sunLight.shadow.camera.bottom=-34,this.sunLight.shadow.bias=-45e-5,this.sunLight.shadow.normalBias=.035,this.scene.add(this.sunLight),this.fillLight=new Ml("#7ea6e0",.6),this.fillLight.position.set(32,18,-26),this.scene.add(this.fillLight);const r=new on(e,n,{samples:4,type:xn});this.composer=new xg(this.renderer,r),this.composer.addPass(new Mg(this.scene,this.camera)),this.bloomPass=new Ji(new tt(e,n),.24,.45,.86),this.composer.addPass(this.bloomPass),this.composer.addPass(new yg),this.env=new bg(this.scene,this.renderer),this.terrain=new Tg(this.scene),this.water=new we(this.scene),this.landmarks=new Ag(this.scene),this.creoleQuarter=new Rg(this.scene),this.nature=new Cg(this.scene),this.vehicles=new Pg(this.scene),this.inhabitants=new Lg(this.scene),this.effects=new Dg(this.scene),this.audio=new Ig,window.addEventListener("resize",this.handleResize),this.renderer.domElement.addEventListener("pointerdown",this.handlePointerDown),this.renderer.domElement.addEventListener("pointerup",this.handlePointerUp),this.renderer.domElement.addEventListener("pointermove",this.handlePointerMove),window.__DIORAMA__=this,this.lastFrameMs=performance.now(),this.animate(this.lastFrameMs)}subscribe(t){return this.listeners.add(t),t(this.getStateSnapshot()),()=>this.listeners.delete(t)}getStateSnapshot(){return{mood:this.mood,weather:this.weather,activePreset:this.activePreset,paused:this.paused,speedMultiplier:this.speedMultiplier,audioEnabled:this.audio.isEnabled(),selectedLandmark:this.selectedLandmark}}emitState(){const t=this.getStateSnapshot();for(const e of this.listeners)e(t)}setMood(t,e=!1){this.mood=t,e&&(this.morningFactor=t==="morning"?1:0,this.goldenFactor=t==="golden"?1:0,this.nightFactor=t==="night"?1:0),this.emitState()}setWeather(t,e=!1){this.weather=t,e&&(this.rainFactor=t==="rain"?1:0),this.emitState()}togglePause(){this.paused=!this.paused,this.emitState()}toggleAudio(){this.audio.toggle(),this.emitState()}selectCameraPreset(t,e=!1){const n=ia.find(i=>i.id===t);n&&(this.activePreset=t,e?(this.cameraFlight=null,this.camera.position.set(...n.position),this.controls.target.set(...n.target),this.controls.update()):this.flyTo(new P(...n.position),new P(...n.target),1.15),this.emitState())}clearLandmarkSelection(){this.selectedLandmark=null,this.emitState()}focusLandmark(t,e=!0,n=!1){const i=sa[t];if(!i)return;this.selectedLandmark=i,this.activePreset=null;const r=new P(...i.cameraPos),o=new P(...i.cameraTarget);if(t==="steamboat"){const a=pe.clamp(this.vehicles.steamboatX,-18,18);o.set(a,1.4,21.65),r.set(a-10,8.6,33.2)}else if(t==="streetcar"){const a=pe.clamp(this.vehicles.streetcarX,-20,20);o.set(a,1.2,16.7),r.set(a+8.5,6.8,25)}else if(t==="second-line"){const a=this.inhabitants.getSecondLineCenter();o.copy(a).add(new P(0,.9,0)),r.copy(a).add(new P(-8.5,6.8,9.2))}n?(this.cameraFlight=null,this.camera.position.copy(r),this.controls.target.copy(o),this.controls.update()):this.flyTo(r,o,1.05),e&&this.triggerLandmarkSurprise(t),this.emitState()}triggerLandmarkSurprise(t){switch(t){case"cathedral":this.effects.releaseCathedralDoves(),this.audio.playJazzFlourish();break;case"steamboat":this.effects.triggerSteamWhistleBurst(this.vehicles.getSteamboatStackWorldPositions()),this.audio.playSteamWhistle();break;case"streetcar":this.vehicles.pulseStreetcarBell(),this.audio.playStreetcarBell();break;case"second-line":this.inhabitants.boostSecondLine(),this.effects.burstSecondLineConfetti(this.inhabitants.getSecondLineCenter()),this.audio.playJazzFlourish();break;case"pontalba":this.effects.tossMardiGrasBeads(new P(-11.2,3.3,2.5)),this.audio.playJazzFlourish();break;case"royal-jazz":this.effects.tossMardiGrasBeads(new P(-4,3.4,-18)),this.effects.spawnMusicNote(new P(-10.3,2.2,-18)),this.audio.playJazzFlourish();break;case"cafe-du-monde":this.effects.triggerCafeSteamBurst(),this.audio.playStreetcarBell();break;case"jackson-square":for(let e=0;e<6;e++)this.effects.spawnMusicNote(new P((Math.random()-.5)*2,.5,-4.45));this.audio.playJazzFlourish();break}}flyTo(t,e,n=1.1){this.cameraFlight={startPos:this.camera.position.clone(),endPos:t,startTarget:this.controls.target.clone(),endTarget:e,elapsed:0,duration:n}}pickLandmarkAt(t,e){const n=this.renderer.domElement.getBoundingClientRect();this.pointerNdc.x=(t-n.left)/n.width*2-1,this.pointerNdc.y=-((e-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const i=[this.landmarks.group,this.creoleQuarter.group,this.vehicles.group,this.inhabitants.group],r=this.raycaster.intersectObjects(i,!0);for(const o of r){const a=o.object.userData?.landmarkId;if(a)return a}return null}handlePointerDown=t=>{this.pointerDownPos.set(t.clientX,t.clientY)};handlePointerUp=t=>{if(Math.hypot(t.clientX-this.pointerDownPos.x,t.clientY-this.pointerDownPos.y)>6)return;const n=this.pickLandmarkAt(t.clientX,t.clientY);n&&this.focusLandmark(n,!0)};handlePointerMove=t=>{if(t.buttons!==0){this.renderer.domElement.style.cursor="grabbing";return}const e=this.pickLandmarkAt(t.clientX,t.clientY);this.renderer.domElement.style.cursor=e?"pointer":"grab"};handleResize=()=>{const t=this.container.clientWidth||window.innerWidth,e=this.container.clientHeight||window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer.setSize(t,e),this.bloomPass.setSize(t,e)};updateLighting(t){const e=this.mood==="morning"?1:0,n=this.mood==="golden"?1:0,i=this.mood==="night"?1:0,r=this.weather==="rain"?1:0,o=Math.min(1,t*2.4);this.morningFactor=pe.lerp(this.morningFactor,e,o),this.goldenFactor=pe.lerp(this.goldenFactor,n,o),this.nightFactor=pe.lerp(this.nightFactor,i,o),this.rainFactor=pe.lerp(this.rainFactor,r,o);const a=this.morningFactor+this.goldenFactor+this.nightFactor||1,l=this.morningFactor/a,c=this.goldenFactor/a,h=this.nightFactor/a,u=new P(36,30,18),f=new P(-36,17,24),d=new P(24,34,-22);this.sunLight.position.set(0,0,0).addScaledVector(u,l).addScaledVector(f,c).addScaledVector(d,h);const g=new rt("#fff4df"),_=new rt("#ffbd6e"),m=new rt("#7fa3e6");this.sunLight.color.setRGB(g.r*l+_.r*c+m.r*h,g.g*l+_.g*c+m.g*h,g.b*l+_.b*c+m.b*h);const p=1-this.rainFactor*.42;this.sunLight.intensity=(2.65*l+2.55*c+.52*h)*p;const w=new rt("#b8daf2"),x=new rt("#ffd3a8"),v=new rt("#283c6b");this.hemiLight.color.setRGB(w.r*l+x.r*c+v.r*h,w.g*l+x.g*c+v.g*h,w.b*l+x.b*c+v.b*h);const C=new rt("#6b5f52"),y=new rt("#4f3c4a"),A=new rt("#1a1628");this.hemiLight.groundColor.setRGB(C.r*l+y.r*c+A.r*h,C.g*l+y.g*c+A.g*h,C.b*l+y.b*c+A.b*h),this.hemiLight.intensity=(1.15*l+.88*c+.45*h)*(1-this.rainFactor*.15),this.fillLight.intensity=.65*l+.58*c+.25*h;const D=new rt("#dfdedc"),S=new rt("#e0a578"),M=new rt("#151a30");if(this.fog.color.setRGB(D.r*l+S.r*c+M.r*h,D.g*l+S.g*c+M.g*h,D.b*l+S.b*c+M.b*h),this.rainFactor>.01){const R=new rt(h>.5?"#121828":"#7b8794");this.fog.color.lerp(R,this.rainFactor*.55)}this.fog.density=.0036+l*.001+h*.0014+this.rainFactor*.0046,this.bloomPass.strength=.12*l+.24*c+.54*h,this.bloomPass.threshold=.92*l+.86*c+.72*h,this.renderer.toneMappingExposure=1.06*l+1.09*c+1.04*h}animate=t=>{this.rafId=requestAnimationFrame(this.animate);const e=Math.min((t-this.lastFrameMs)/1e3,.08);if(this.lastFrameMs=t,this.cameraFlight){this.cameraFlight.elapsed+=e;const r=Math.min(1,this.cameraFlight.elapsed/this.cameraFlight.duration),o=r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2;this.camera.position.lerpVectors(this.cameraFlight.startPos,this.cameraFlight.endPos,o),this.controls.target.lerpVectors(this.cameraFlight.startTarget,this.cameraFlight.endTarget,o),r>=1&&(this.cameraFlight=null)}this.controls.update(),this.updateLighting(e);const n=this.paused?0:e*this.speedMultiplier;this.simTime+=n;const i={time:this.simTime,dt:n,mood:this.mood,morningFactor:this.morningFactor,goldenFactor:this.goldenFactor,nightFactor:this.nightFactor,rainFactor:this.rainFactor,sunDirection:this.sunLight.position.clone().normalize(),steamboatX:this.vehicles.steamboatX,tugX:this.vehicles.tugX,streetcarX:this.vehicles.streetcarX};this.env.update(i),this.terrain.update(i),this.water.update(i),this.landmarks.update(i),this.creoleQuarter.update(i),this.nature.update(i),this.vehicles.update(i),this.inhabitants.update(i),this.effects.update(i,this.vehicles.getSteamboatStackWorldPositions(),this.inhabitants.getSecondLineCenter()),this.audio.update(i),this.composer.render()};dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.renderer.domElement.removeEventListener("pointerdown",this.handlePointerDown),this.renderer.domElement.removeEventListener("pointerup",this.handlePointerUp),this.renderer.domElement.removeEventListener("pointermove",this.handlePointerMove),this.controls.dispose(),this.audio.dispose(),this.renderer.dispose()}}class Ng{root;engine;guideOpen=!1;hintDismissed=!1;presetButtons=new Map;moodButtons=new Map;weatherBtn;soundBtn;pauseBtn;guideBtn;guideDrawer;postcardEl;hintEl;constructor(t,e){this.root=t,this.engine=e,this.renderShell(),this.engine.subscribe(i=>this.sync(i));const n=()=>{this.hintDismissed||(this.hintDismissed=!0,this.hintEl.classList.add("is-hidden"),window.removeEventListener("pointerdown",n))};window.addEventListener("pointerdown",n)}renderShell(){this.root.innerHTML="";const t=document.createElement("header");t.className="hud-title-card",t.innerHTML=`
      <div class="hud-kicker">The Miniature American City</div>
      <h1 class="hud-city-name">New Orleans</h1>
      <div class="hud-city-sub">Louisiana · The French Quarter &amp; Mississippi Riverfront</div>
    `,this.root.appendChild(t);const e=document.createElement("div");e.className="hud-top-actions",this.soundBtn=this.makeButton("hud-icon-btn","Sound Off",()=>this.engine.toggleAudio()),this.soundBtn.setAttribute("aria-label","Toggle procedural ambient sound"),this.pauseBtn=this.makeButton("hud-icon-btn","Pause",()=>this.engine.togglePause()),this.pauseBtn.setAttribute("aria-label","Pause or resume miniature animation"),this.guideBtn=this.makeButton("hud-icon-btn","Landmarks",()=>{this.guideOpen=!this.guideOpen,this.guideDrawer.classList.toggle("is-open",this.guideOpen),this.guideBtn.classList.toggle("is-active",this.guideOpen)}),e.append(this.soundBtn,this.pauseBtn,this.guideBtn),this.root.appendChild(e),this.guideDrawer=document.createElement("aside"),this.guideDrawer.className="hud-guide-drawer";const n=document.createElement("div");n.className="hud-guide-header",n.innerHTML=`
      <span>Click to Visit &amp; Trigger Surprises</span>
    `,this.guideDrawer.appendChild(n);const i=document.createElement("div");i.className="hud-guide-list";for(const f of Object.keys(sa)){const d=sa[f],g=document.createElement("button");g.type="button",g.className="hud-guide-item",g.innerHTML=`
        <span class="hud-guide-name">${d.name}</span>
        <span class="hud-guide-action">${d.actionLabel} →</span>
      `,g.addEventListener("click",()=>{this.engine.focusLandmark(f,!0),this.guideOpen=!1,this.guideDrawer.classList.remove("is-open"),this.guideBtn.classList.remove("is-active")}),i.appendChild(g)}this.guideDrawer.appendChild(i),this.root.appendChild(this.guideDrawer),this.postcardEl=document.createElement("section"),this.postcardEl.className="hud-postcard",this.root.appendChild(this.postcardEl),this.hintEl=document.createElement("div"),this.hintEl.className="hud-hint-pill",this.hintEl.textContent="Drag to orbit · Scroll to zoom · Right-drag to pan · Click landmarks for surprises",this.root.appendChild(this.hintEl);const r=document.createElement("nav");r.className="hud-dock",r.setAttribute("aria-label","Diorama camera and atmosphere controls");const o=document.createElement("div");o.className="hud-dock-group";for(const f of ia){const d=this.makeButton("hud-pill",f.label,()=>this.engine.selectCameraPreset(f.id));this.presetButtons.set(f.id,d),o.appendChild(d)}const a=document.createElement("div");a.className="hud-sep";const l=document.createElement("div");l.className="hud-dock-group";const c=[{id:"morning",label:"Morning"},{id:"golden",label:"Golden Hour"},{id:"night",label:"Jazz Night"}];for(const f of c){const d=this.makeButton("hud-pill",f.label,()=>this.engine.setMood(f.id));this.moodButtons.set(f.id,d),l.appendChild(d)}const h=document.createElement("div");h.className="hud-sep";const u=document.createElement("div");u.className="hud-dock-group",this.weatherBtn=this.makeButton("hud-pill hud-weather-pill","Sunshower",()=>{const f=this.engine.getStateSnapshot().weather==="clear"?"rain":"clear";this.engine.setWeather(f)}),u.appendChild(this.weatherBtn),r.append(o,a,l,h,u),this.root.appendChild(r)}makeButton(t,e,n){const i=document.createElement("button");return i.type="button",i.className=t,i.textContent=e,i.addEventListener("click",n),i}sync(t){for(const[e,n]of this.presetButtons)n.classList.toggle("is-active",t.activePreset===e);for(const[e,n]of this.moodButtons)n.classList.toggle("is-active",t.mood===e);if(this.weatherBtn.classList.toggle("is-active",t.weather==="rain"),this.weatherBtn.textContent=t.weather==="rain"?"Sunshower: On":"Bayou Sunshower",this.soundBtn.classList.toggle("is-active",t.audioEnabled),this.soundBtn.textContent=t.audioEnabled?"Sound On":"Sound Off",this.pauseBtn.classList.toggle("is-active",t.paused),this.pauseBtn.textContent=t.paused?"Resume":"Pause",t.selectedLandmark){const e=t.selectedLandmark;this.postcardEl.innerHTML=`
        <div class="hud-postcard-top">
          <div>
            <div class="hud-postcard-sub">${e.subtitle}</div>
            <h2 class="hud-postcard-title">${e.name}</h2>
          </div>
          <button type="button" class="hud-close-btn" aria-label="Close landmark card">&times;</button>
        </div>
        <p class="hud-postcard-desc">${e.description}</p>
        <div class="hud-postcard-actions">
          <button type="button" class="hud-action-btn">${e.actionLabel}</button>
        </div>
      `,this.postcardEl.querySelector(".hud-close-btn")?.addEventListener("click",()=>{this.engine.clearLandmarkSelection()}),this.postcardEl.querySelector(".hud-action-btn")?.addEventListener("click",()=>{this.engine.triggerLandmarkSurprise(e.id)}),this.postcardEl.classList.add("is-visible")}else this.postcardEl.classList.remove("is-visible")}}function Fg(){const s=document.getElementById("canvas-container"),t=document.getElementById("hud-root");if(!s||!t)throw new Error("Missing #canvas-container or #hud-root mount elements.");try{const e=new Ug(s);new Ng(t,e)}catch(e){const n=e instanceof Error?e.message:String(e);s.innerHTML=`
      <div style="display:flex;height:100%;align-items:center;justify-content:center;padding:24px;color:#f8f1e3;text-align:center;">
        <div>
          <h2 style="font-family:Georgia,serif;margin-bottom:8px;">WebGL Unavailable</h2>
          <p style="opacity:0.78;font-size:14px;">Could not initialize the 3D New Orleans miniature: ${n}</p>
        </div>
      </div>
    `}}Fg();
