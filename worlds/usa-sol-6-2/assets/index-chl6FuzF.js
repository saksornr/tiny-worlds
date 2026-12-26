import{c as Vo,N as Nt,S as to,C as Ke,F as no,V as De,R as ko,a as Et,w as yn,M as tn,W as Hi,b as nn,d as st,L as cn,H as Vn,U as Yt,D as St,B as At,e as mn,f as kn,p as zo,E as Wo,g as We,P as Dn,A as Xo,h as Zn,i as Ut,j as Fn,k as Ci,l as _n,m as gn,n as io,o as Yo,q as Zt,r as Bn,s as Ko,t as qo,u as sn,O as Zo,v as $o,x as jo,y as Qo,z as Jo,G as er,I as tr,J as nr,K as ir,Q as ar,T as or,X as rr,Y as sr,Z as cr,_ as lr,$ as fr,a0 as dr,a1 as ur,a2 as $n,a3 as $t,a4 as bn,a5 as pr,a6 as dn,a7 as hr,a8 as mr,a9 as _r,aa as gr,ab as ao,ac as vr,ad as Er,ae as Sr,af as oo,ag as Ye,ah as Mr,ai as Tr,aj as xr,ak as wt,al as Ot,am as un,an as pt,ao as ro,ap as Xt,aq as Lt,ar as Gn,as as so,at as co,au as Sn,av as br,aw as Ar,ax as Rr,ay as lo,az as Wt,aA as Cr,aB as Pr,aC as wr,aD as fo,aE as yr,aF as uo,aG as po,aH as jn,aI as Qn,aJ as Jn,aK as ei,aL as tt,aM as Vi,aN as ki,aO as zi,aP as Wi,aQ as Xi,aR as Yi,aS as Ki,aT as qi,aU as Zi,aV as $i,aW as ji,aX as Qi,aY as Ji,aZ as ea,a_ as ta,a$ as na,b0 as ia,b1 as aa,b2 as oa,b3 as ra,b4 as sa,b5 as ti,b6 as ca,b7 as la,b8 as Dr,b9 as fa,ba as da,bb as ua,bc as ui,bd as pi,be as hi,bf as mi,bg as _i,bh as gi,bi as vi,bj as Lr,bk as pa,bl as Ur,bm as Ln,bn as Ir,bo as ha,bp as ma,bq as _a,br as Ei,bs as Si,bt as Nr,bu as ho,bv as Or,bw as zn,bx as Fr,by as Br,bz as mo,bA as Mn,bB as ga,bC as Pi,bD as _o,bE as va,bF as go,bG as vn,bH as an,bI as vo,bJ as Wn,bK as Gr,bL as Hr,bM as Vr,bN as Ea,bO as vt,bP as kr,bQ as Eo,bR as zr,bS as Wr,bT as Xr,bU as So,bV as Yr,bW as Kr,bX as qr,bY as Zr,bZ as $r,b_ as jr,b$ as Qr,c0 as Jr,c1 as es,c2 as ts,c3 as ns,c4 as is,c5 as Jt,c6 as jt,c7 as Mi,c8 as Ti,c9 as as,ca as $e,cb as Mo,cc as To,cd as os,ce as xo,cf as pn,cg as wi,ch as bo,ci as Ao,cj as rs,ck as Hn,cl as ss,cm as Ro,cn as cs,co as It,cp as En,cq as Sa,cr as ls,cs as fs,ct as ds,cu as us,cv as ps,cw as hs,cx as ms,cy as _s}from"./three-core-Btc1_6y7.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const m of a.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&i(m)}).observe(document,{childList:!0,subtree:!0});function n(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=n(r);fetch(r.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Co(){let e=null,t=!1,n=null,i=null;function r(a,m){n(a,m),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function gs(e){const t=new WeakMap;function n(d,T){const v=d.array,_=d.usage,S=v.byteLength,R=e.createBuffer();e.bindBuffer(T,R),e.bufferData(T,v,_),d.onUploadCallback();let w;if(v instanceof Float32Array)w=e.FLOAT;else if(typeof Float16Array<"u"&&v instanceof Float16Array)w=e.HALF_FLOAT;else if(v instanceof Uint16Array)d.isFloat16BufferAttribute?w=e.HALF_FLOAT:w=e.UNSIGNED_SHORT;else if(v instanceof Int16Array)w=e.SHORT;else if(v instanceof Uint32Array)w=e.UNSIGNED_INT;else if(v instanceof Int32Array)w=e.INT;else if(v instanceof Int8Array)w=e.BYTE;else if(v instanceof Uint8Array)w=e.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)w=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:R,type:w,bytesPerElement:v.BYTES_PER_ELEMENT,version:d.version,size:S}}function i(d,T,v){const _=T.array,S=T.updateRanges;if(e.bindBuffer(v,d),S.length===0)e.bufferSubData(v,0,_);else{S.sort((w,I)=>w.start-I.start);let R=0;for(let w=1;w<S.length;w++){const I=S[R],C=S[w];C.start<=I.start+I.count+1?I.count=Math.max(I.count,C.start+C.count-I.start):(++R,S[R]=C)}S.length=R+1;for(let w=0,I=S.length;w<I;w++){const C=S[w];e.bufferSubData(v,C.start*_.BYTES_PER_ELEMENT,_,C.start,C.count)}T.clearUpdateRanges()}T.onUploadCallback()}function r(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function a(d){d.isInterleavedBufferAttribute&&(d=d.data);const T=t.get(d);T&&(e.deleteBuffer(T.buffer),t.delete(d))}function m(d,T){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=t.get(d);(!_||_.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const v=t.get(d);if(v===void 0)t.set(d,n(d,T));else if(v.version<d.version){if(v.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(v.buffer,d,T),v.version=d.version}}return{get:r,remove:a,update:m}}var vs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Es=`#ifdef USE_ALPHAHASH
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
#endif`,Ss=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ms=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ts=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bs=`#ifdef USE_AOMAP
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
#endif`,As=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rs=`#ifdef USE_BATCHING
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
#endif`,Cs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ps=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ws=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ys=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ds=`#ifdef USE_IRIDESCENCE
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
#endif`,Ls=`#ifdef USE_BUMPMAP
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
#endif`,Us=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Is=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ns=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Os=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fs=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hs=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vs=`#define PI 3.141592653589793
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
} // validated`,ks=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zs=`vec3 transformedNormal = objectNormal;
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
#endif`,Ws=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ys=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ks=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qs="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$s=`#ifdef USE_ENVMAP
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
#endif`,js=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qs=`#ifdef USE_ENVMAP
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
#endif`,Js=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ec=`#ifdef USE_ENVMAP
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
#endif`,tc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ic=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ac=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oc=`#ifdef USE_GRADIENTMAP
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
}`,rc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lc=`uniform bool receiveShadow;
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
#endif`,fc=`#ifdef USE_ENVMAP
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
#endif`,dc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mc=`PhysicalMaterial material;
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
#endif`,_c=`struct PhysicalMaterial {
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
}`,gc=`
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
#endif`,vc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ec=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sc=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mc=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tc=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xc=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ac=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cc=`#if defined( USE_POINTS_UV )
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
#endif`,Pc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uc=`#ifdef USE_MORPHTARGETS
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
#endif`,Ic=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Oc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hc=`#ifdef USE_NORMALMAP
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
#endif`,Vc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$c=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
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
#endif`,el=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nl=`float getShadowMask() {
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
}`,il=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,al=`#ifdef USE_SKINNING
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
#endif`,ol=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rl=`#ifdef USE_SKINNING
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
#endif`,sl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ll=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dl=`#ifdef USE_TRANSMISSION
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
#endif`,ul=`#ifdef USE_TRANSMISSION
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
#endif`,pl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ml=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_l=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vl=`uniform sampler2D t2D;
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
}`,El=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ml=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xl=`#include <common>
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
}`,bl=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,Al=`#define DISTANCE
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
}`,Rl=`#define DISTANCE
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
}`,Cl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wl=`uniform float scale;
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
}`,yl=`uniform vec3 diffuse;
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
}`,Dl=`#include <common>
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
}`,Ll=`uniform vec3 diffuse;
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
}`,Ul=`#define LAMBERT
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
}`,Il=`#define LAMBERT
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
}`,Nl=`#define MATCAP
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
}`,Ol=`#define MATCAP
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
}`,Fl=`#define NORMAL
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
}`,Bl=`#define NORMAL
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
}`,Gl=`#define PHONG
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
}`,Hl=`#define PHONG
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
}`,Vl=`#define STANDARD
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
}`,kl=`#define STANDARD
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
}`,zl=`#define TOON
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
}`,Wl=`#define TOON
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
}`,Xl=`uniform float size;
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
}`,Yl=`uniform vec3 diffuse;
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
}`,Kl=`#include <common>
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
}`,ql=`uniform vec3 color;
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
}`,Zl=`uniform float rotation;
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
}`,$l=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:vs,alphahash_pars_fragment:Es,alphamap_fragment:Ss,alphamap_pars_fragment:Ms,alphatest_fragment:Ts,alphatest_pars_fragment:xs,aomap_fragment:bs,aomap_pars_fragment:As,batching_pars_vertex:Rs,batching_vertex:Cs,begin_vertex:Ps,beginnormal_vertex:ws,bsdfs:ys,iridescence_fragment:Ds,bumpmap_pars_fragment:Ls,clipping_planes_fragment:Us,clipping_planes_pars_fragment:Is,clipping_planes_pars_vertex:Ns,clipping_planes_vertex:Os,color_fragment:Fs,color_pars_fragment:Bs,color_pars_vertex:Gs,color_vertex:Hs,common:Vs,cube_uv_reflection_fragment:ks,defaultnormal_vertex:zs,displacementmap_pars_vertex:Ws,displacementmap_vertex:Xs,emissivemap_fragment:Ys,emissivemap_pars_fragment:Ks,colorspace_fragment:qs,colorspace_pars_fragment:Zs,envmap_fragment:$s,envmap_common_pars_fragment:js,envmap_pars_fragment:Qs,envmap_pars_vertex:Js,envmap_physical_pars_fragment:fc,envmap_vertex:ec,fog_vertex:tc,fog_pars_vertex:nc,fog_fragment:ic,fog_pars_fragment:ac,gradientmap_pars_fragment:oc,lightmap_pars_fragment:rc,lights_lambert_fragment:sc,lights_lambert_pars_fragment:cc,lights_pars_begin:lc,lights_toon_fragment:dc,lights_toon_pars_fragment:uc,lights_phong_fragment:pc,lights_phong_pars_fragment:hc,lights_physical_fragment:mc,lights_physical_pars_fragment:_c,lights_fragment_begin:gc,lights_fragment_maps:vc,lights_fragment_end:Ec,logdepthbuf_fragment:Sc,logdepthbuf_pars_fragment:Mc,logdepthbuf_pars_vertex:Tc,logdepthbuf_vertex:xc,map_fragment:bc,map_pars_fragment:Ac,map_particle_fragment:Rc,map_particle_pars_fragment:Cc,metalnessmap_fragment:Pc,metalnessmap_pars_fragment:wc,morphinstance_vertex:yc,morphcolor_vertex:Dc,morphnormal_vertex:Lc,morphtarget_pars_vertex:Uc,morphtarget_vertex:Ic,normal_fragment_begin:Nc,normal_fragment_maps:Oc,normal_pars_fragment:Fc,normal_pars_vertex:Bc,normal_vertex:Gc,normalmap_pars_fragment:Hc,clearcoat_normal_fragment_begin:Vc,clearcoat_normal_fragment_maps:kc,clearcoat_pars_fragment:zc,iridescence_pars_fragment:Wc,opaque_fragment:Xc,packing:Yc,premultiplied_alpha_fragment:Kc,project_vertex:qc,dithering_fragment:Zc,dithering_pars_fragment:$c,roughnessmap_fragment:jc,roughnessmap_pars_fragment:Qc,shadowmap_pars_fragment:Jc,shadowmap_pars_vertex:el,shadowmap_vertex:tl,shadowmask_pars_fragment:nl,skinbase_vertex:il,skinning_pars_vertex:al,skinning_vertex:ol,skinnormal_vertex:rl,specularmap_fragment:sl,specularmap_pars_fragment:cl,tonemapping_fragment:ll,tonemapping_pars_fragment:fl,transmission_fragment:dl,transmission_pars_fragment:ul,uv_pars_fragment:pl,uv_pars_vertex:hl,uv_vertex:ml,worldpos_vertex:_l,background_vert:gl,background_frag:vl,backgroundCube_vert:El,backgroundCube_frag:Sl,cube_vert:Ml,cube_frag:Tl,depth_vert:xl,depth_frag:bl,distanceRGBA_vert:Al,distanceRGBA_frag:Rl,equirect_vert:Cl,equirect_frag:Pl,linedashed_vert:wl,linedashed_frag:yl,meshbasic_vert:Dl,meshbasic_frag:Ll,meshlambert_vert:Ul,meshlambert_frag:Il,meshmatcap_vert:Nl,meshmatcap_frag:Ol,meshnormal_vert:Fl,meshnormal_frag:Bl,meshphong_vert:Gl,meshphong_frag:Hl,meshphysical_vert:Vl,meshphysical_frag:kl,meshtoon_vert:zl,meshtoon_frag:Wl,points_vert:Xl,points_frag:Yl,shadow_vert:Kl,shadow_frag:ql,sprite_vert:Zl,sprite_frag:$l},ue={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Pt={basic:{uniforms:vt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:vt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ke(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:vt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:vt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:vt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ke(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:vt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:vt([ue.points,ue.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:vt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:vt([ue.common,ue.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:vt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:vt([ue.sprite,ue.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:vt([ue.common,ue.displacementmap,{referencePosition:{value:new De},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:vt([ue.lights,ue.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Pt.physical={uniforms:vt([Pt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const An={r:0,b:0,g:0},Gt=new Pi,jl=new tn;function Ql(e,t,n,i,r,a,m){const d=new Ke(0);let T=a===!0?0:1,v,_,S=null,R=0,w=null;function I(b){let A=b.isScene===!0?b.background:null;return A&&A.isTexture&&(A=(b.backgroundBlurriness>0?n:t).get(A)),A}function C(b){let A=!1;const B=I(b);B===null?o(d,T):B&&B.isColor&&(o(B,1),A=!0);const U=e.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,m):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,m),(e.autoClear||A)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function f(b,A){const B=I(A);B&&(B.isCubeTexture||B.mapping===zn)?(_===void 0&&(_=new pt(new Mn(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:ga(Pt.backgroundCube.uniforms),vertexShader:Pt.backgroundCube.vertexShader,fragmentShader:Pt.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(U,G,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(_)),Gt.copy(A.backgroundRotation),Gt.x*=-1,Gt.y*=-1,Gt.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Gt.y*=-1,Gt.z*=-1),_.material.uniforms.envMap.value=B,_.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(jl.makeRotationFromEuler(Gt)),_.material.toneMapped=st.getTransfer(B.colorSpace)!==tt,(S!==B||R!==B.version||w!==e.toneMapping)&&(_.material.needsUpdate=!0,S=B,R=B.version,w=e.toneMapping),_.layers.enableAll(),b.unshift(_,_.geometry,_.material,0,0,null)):B&&B.isTexture&&(v===void 0&&(v=new pt(new Sn(2,2),new wt({name:"BackgroundMaterial",uniforms:ga(Pt.background.uniforms),vertexShader:Pt.background.vertexShader,fragmentShader:Pt.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),Object.defineProperty(v.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(v)),v.material.uniforms.t2D.value=B,v.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,v.material.toneMapped=st.getTransfer(B.colorSpace)!==tt,B.matrixAutoUpdate===!0&&B.updateMatrix(),v.material.uniforms.uvTransform.value.copy(B.matrix),(S!==B||R!==B.version||w!==e.toneMapping)&&(v.material.needsUpdate=!0,S=B,R=B.version,w=e.toneMapping),v.layers.enableAll(),b.unshift(v,v.geometry,v.material,0,0,null))}function o(b,A){b.getRGB(An,mo(e)),i.buffers.color.setClear(An.r,An.g,An.b,A,m)}function D(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0)}return{getClearColor:function(){return d},setClearColor:function(b,A=1){d.set(b),T=A,o(d,T)},getClearAlpha:function(){return T},setClearAlpha:function(b){T=b,o(d,T)},render:C,addToRenderList:f,dispose:D}}function Jl(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=R(null);let a=r,m=!1;function d(p,M,j,$,K){let ne=!1;const Z=S($,j,M);a!==Z&&(a=Z,v(a.object)),ne=w(p,$,j,K),ne&&I(p,$,j,K),K!==null&&t.update(K,e.ELEMENT_ARRAY_BUFFER),(ne||m)&&(m=!1,A(p,M,j,$),K!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function T(){return e.createVertexArray()}function v(p){return e.bindVertexArray(p)}function _(p){return e.deleteVertexArray(p)}function S(p,M,j){const $=j.wireframe===!0;let K=i[p.id];K===void 0&&(K={},i[p.id]=K);let ne=K[M.id];ne===void 0&&(ne={},K[M.id]=ne);let Z=ne[$];return Z===void 0&&(Z=R(T()),ne[$]=Z),Z}function R(p){const M=[],j=[],$=[];for(let K=0;K<n;K++)M[K]=0,j[K]=0,$[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:j,attributeDivisors:$,object:p,attributes:{},index:null}}function w(p,M,j,$){const K=a.attributes,ne=M.attributes;let Z=0;const ie=j.getAttributes();for(const X in ie)if(ie[X].location>=0){const s=K[X];let c=ne[X];if(c===void 0&&(X==="instanceMatrix"&&p.instanceMatrix&&(c=p.instanceMatrix),X==="instanceColor"&&p.instanceColor&&(c=p.instanceColor)),s===void 0||s.attribute!==c||c&&s.data!==c.data)return!0;Z++}return a.attributesNum!==Z||a.index!==$}function I(p,M,j,$){const K={},ne=M.attributes;let Z=0;const ie=j.getAttributes();for(const X in ie)if(ie[X].location>=0){let s=ne[X];s===void 0&&(X==="instanceMatrix"&&p.instanceMatrix&&(s=p.instanceMatrix),X==="instanceColor"&&p.instanceColor&&(s=p.instanceColor));const c={};c.attribute=s,s&&s.data&&(c.data=s.data),K[X]=c,Z++}a.attributes=K,a.attributesNum=Z,a.index=$}function C(){const p=a.newAttributes;for(let M=0,j=p.length;M<j;M++)p[M]=0}function f(p){o(p,0)}function o(p,M){const j=a.newAttributes,$=a.enabledAttributes,K=a.attributeDivisors;j[p]=1,$[p]===0&&(e.enableVertexAttribArray(p),$[p]=1),K[p]!==M&&(e.vertexAttribDivisor(p,M),K[p]=M)}function D(){const p=a.newAttributes,M=a.enabledAttributes;for(let j=0,$=M.length;j<$;j++)M[j]!==p[j]&&(e.disableVertexAttribArray(j),M[j]=0)}function b(p,M,j,$,K,ne,Z){Z===!0?e.vertexAttribIPointer(p,M,j,K,ne):e.vertexAttribPointer(p,M,j,$,K,ne)}function A(p,M,j,$){C();const K=$.attributes,ne=j.getAttributes(),Z=M.defaultAttributeValues;for(const ie in ne){const X=ne[ie];if(X.location>=0){let _e=K[ie];if(_e===void 0&&(ie==="instanceMatrix"&&p.instanceMatrix&&(_e=p.instanceMatrix),ie==="instanceColor"&&p.instanceColor&&(_e=p.instanceColor)),_e!==void 0){const s=_e.normalized,c=_e.itemSize,g=t.get(_e);if(g===void 0)continue;const y=g.buffer,N=g.type,P=g.bytesPerElement,H=N===e.INT||N===e.UNSIGNED_INT||_e.gpuType===lo;if(_e.isInterleavedBufferAttribute){const k=_e.data,q=k.stride,ee=_e.offset;if(k.isInstancedInterleavedBuffer){for(let oe=0;oe<X.locationSize;oe++)o(X.location+oe,k.meshPerAttribute);p.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let oe=0;oe<X.locationSize;oe++)f(X.location+oe);e.bindBuffer(e.ARRAY_BUFFER,y);for(let oe=0;oe<X.locationSize;oe++)b(X.location+oe,c/X.locationSize,N,s,q*P,(ee+c/X.locationSize*oe)*P,H)}else{if(_e.isInstancedBufferAttribute){for(let k=0;k<X.locationSize;k++)o(X.location+k,_e.meshPerAttribute);p.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let k=0;k<X.locationSize;k++)f(X.location+k);e.bindBuffer(e.ARRAY_BUFFER,y);for(let k=0;k<X.locationSize;k++)b(X.location+k,c/X.locationSize,N,s,c*P,c/X.locationSize*k*P,H)}}else if(Z!==void 0){const s=Z[ie];if(s!==void 0)switch(s.length){case 2:e.vertexAttrib2fv(X.location,s);break;case 3:e.vertexAttrib3fv(X.location,s);break;case 4:e.vertexAttrib4fv(X.location,s);break;default:e.vertexAttrib1fv(X.location,s)}}}}D()}function B(){Y();for(const p in i){const M=i[p];for(const j in M){const $=M[j];for(const K in $)_($[K].object),delete $[K];delete M[j]}delete i[p]}}function U(p){if(i[p.id]===void 0)return;const M=i[p.id];for(const j in M){const $=M[j];for(const K in $)_($[K].object),delete $[K];delete M[j]}delete i[p.id]}function G(p){for(const M in i){const j=i[M];if(j[p.id]===void 0)continue;const $=j[p.id];for(const K in $)_($[K].object),delete $[K];delete j[p.id]}}function Y(){u(),m=!0,a!==r&&(a=r,v(a.object))}function u(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:d,reset:Y,resetDefaultState:u,dispose:B,releaseStatesOfGeometry:U,releaseStatesOfProgram:G,initAttributes:C,enableAttribute:f,disableUnusedAttributes:D}}function ef(e,t,n){let i;function r(v){i=v}function a(v,_){e.drawArrays(i,v,_),n.update(_,i,1)}function m(v,_,S){S!==0&&(e.drawArraysInstanced(i,v,_,S),n.update(_,i,S))}function d(v,_,S){if(S===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,v,0,_,0,S);let w=0;for(let I=0;I<S;I++)w+=_[I];n.update(w,i,1)}function T(v,_,S,R){if(S===0)return;const w=t.get("WEBGL_multi_draw");if(w===null)for(let I=0;I<v.length;I++)m(v[I],_[I],R[I]);else{w.multiDrawArraysInstancedWEBGL(i,v,0,_,0,R,0,S);let I=0;for(let C=0;C<S;C++)I+=_[C]*R[C];n.update(I,i,1)}}this.setMode=r,this.render=a,this.renderInstances=m,this.renderMultiDraw=d,this.renderMultiDrawInstances=T}function tf(e,t,n,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const G=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function m(G){return!(G!==Ut&&i.convert(G)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(G){const Y=G===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(G!==Yt&&i.convert(G)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&G!==Wt&&!Y)}function T(G){if(G==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";G="mediump"}return G==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let v=n.precision!==void 0?n.precision:"highp";const _=T(v);_!==v&&(console.warn("THREE.WebGLRenderer:",v,"not supported, using",_,"instead."),v=_);const S=n.logarithmicDepthBuffer===!0,R=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),w=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),I=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),o=e.getParameter(e.MAX_VERTEX_ATTRIBS),D=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),A=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),B=I>0,U=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:T,textureFormatReadable:m,textureTypeReadable:d,precision:v,logarithmicDepthBuffer:S,reversedDepthBuffer:R,maxTextures:w,maxVertexTextures:I,maxTextureSize:C,maxCubemapSize:f,maxAttributes:o,maxVertexUniforms:D,maxVaryings:b,maxFragmentUniforms:A,vertexTextures:B,maxSamples:U}}function nf(e){const t=this;let n=null,i=0,r=!1,a=!1;const m=new oo,d=new Ye,T={value:null,needsUpdate:!1};this.uniform=T,this.numPlanes=0,this.numIntersection=0,this.init=function(S,R){const w=S.length!==0||R||i!==0||r;return r=R,i=S.length,w},this.beginShadows=function(){a=!0,_(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(S,R){n=_(S,R,0)},this.setState=function(S,R,w){const I=S.clippingPlanes,C=S.clipIntersection,f=S.clipShadows,o=e.get(S);if(!r||I===null||I.length===0||a&&!f)a?_(null):v();else{const D=a?0:i,b=D*4;let A=o.clippingState||null;T.value=A,A=_(I,R,b,w);for(let B=0;B!==b;++B)A[B]=n[B];o.clippingState=A,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=D}};function v(){T.value!==n&&(T.value=n,T.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function _(S,R,w,I){const C=S!==null?S.length:0;let f=null;if(C!==0){if(f=T.value,I!==!0||f===null){const o=w+C*4,D=R.matrixWorldInverse;d.getNormalMatrix(D),(f===null||f.length<o)&&(f=new Float32Array(o));for(let b=0,A=w;b!==C;++b,A+=4)m.copy(S[b]).applyMatrix4(D,d),m.normal.toArray(f,A),f[A+3]=m.constant}T.value=f,T.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,f}}function af(e){let t=new WeakMap;function n(m,d){return d===Ei?m.mapping=vn:d===Si&&(m.mapping=an),m}function i(m){if(m&&m.isTexture){const d=m.mapping;if(d===Ei||d===Si)if(t.has(m)){const T=t.get(m).texture;return n(T,m.mapping)}else{const T=m.image;if(T&&T.height>0){const v=new Nr(T.height);return v.fromEquirectangularTexture(e,m),t.set(m,v),m.addEventListener("dispose",r),n(v.texture,m.mapping)}else return null}}return m}function r(m){const d=m.target;d.removeEventListener("dispose",r);const T=t.get(d);T!==void 0&&(t.delete(d),T.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const Qt=4,Ma=[.125,.215,.35,.446,.526,.582],zt=20,ni=new vo,Ta=new Ke;let ii=null,ai=0,oi=0,ri=!1;const kt=(1+Math.sqrt(5))/2,qt=1/kt,xa=[new De(-kt,qt,0),new De(kt,qt,0),new De(-qt,0,kt),new De(qt,0,kt),new De(0,kt,-qt),new De(0,kt,qt),new De(-1,1,-1),new De(1,1,-1),new De(-1,1,1),new De(1,1,1)],of=new De;class ba{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,a={}){const{size:m=256,position:d=of}=a;ii=this._renderer.getRenderTarget(),ai=this._renderer.getActiveCubeFace(),oi=this._renderer.getActiveMipmapLevel(),ri=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(m);const T=this._allocateTargets();return T.depthBuffer=!0,this._sceneToCubeUV(t,i,r,T,d),n>0&&this._blur(T,0,0,n),this._applyPMREM(T),this._cleanup(T),T}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ca(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ra(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ii,ai,oi),this._renderer.xr.enabled=ri,t.scissorTest=!1,Rn(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===vn||t.mapping===an?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ii=this._renderer.getRenderTarget(),ai=this._renderer.getActiveCubeFace(),oi=this._renderer.getActiveMipmapLevel(),ri=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Vn,format:Ut,colorSpace:kn,depthBuffer:!1},r=Aa(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Aa(t,n,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rf(a)),this._blurMaterial=sf(a,t,n)}return r}_compileMaterial(t){const n=new pt(this._lodPlanes[0],t);this._renderer.compile(n,ni)}_sceneToCubeUV(t,n,i,r,a){const T=new Dn(90,1,n,i),v=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],S=this._renderer,R=S.autoClear,w=S.toneMapping;S.getClearColor(Ta),S.toneMapping=Nt,S.autoClear=!1,S.state.buffers.depth.getReversed()&&(S.setRenderTarget(r),S.clearDepth(),S.setRenderTarget(null));const C=new Wn({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),f=new pt(new Mn,C);let o=!1;const D=t.background;D?D.isColor&&(C.color.copy(D),t.background=null,o=!0):(C.color.copy(Ta),o=!0);for(let b=0;b<6;b++){const A=b%3;A===0?(T.up.set(0,v[b],0),T.position.set(a.x,a.y,a.z),T.lookAt(a.x+_[b],a.y,a.z)):A===1?(T.up.set(0,0,v[b]),T.position.set(a.x,a.y,a.z),T.lookAt(a.x,a.y+_[b],a.z)):(T.up.set(0,v[b],0),T.position.set(a.x,a.y,a.z),T.lookAt(a.x,a.y,a.z+_[b]));const B=this._cubeSize;Rn(r,A*B,b>2?B:0,B,B),S.setRenderTarget(r),o&&S.render(f,T),S.render(t,T)}f.geometry.dispose(),f.material.dispose(),S.toneMapping=w,S.autoClear=R,t.background=D}_textureToCubeUV(t,n){const i=this._renderer,r=t.mapping===vn||t.mapping===an;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ca()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ra());const a=r?this._cubemapMaterial:this._equirectMaterial,m=new pt(this._lodPlanes[0],a),d=a.uniforms;d.envMap.value=t;const T=this._cubeSize;Rn(n,0,0,3*T,2*T),i.setRenderTarget(n),i.render(m,ni)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const m=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),d=xa[(r-a-1)%xa.length];this._blur(t,a-1,a,m,d)}n.autoClear=i}_blur(t,n,i,r,a){const m=this._pingPongRenderTarget;this._halfBlur(t,m,n,i,r,"latitudinal",a),this._halfBlur(m,t,i,i,r,"longitudinal",a)}_halfBlur(t,n,i,r,a,m,d){const T=this._renderer,v=this._blurMaterial;m!=="latitudinal"&&m!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,S=new pt(this._lodPlanes[r],v),R=v.uniforms,w=this._sizeLods[i]-1,I=isFinite(a)?Math.PI/(2*w):2*Math.PI/(2*zt-1),C=a/I,f=isFinite(a)?1+Math.floor(_*C):zt;f>zt&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${zt}`);const o=[];let D=0;for(let G=0;G<zt;++G){const Y=G/C,u=Math.exp(-Y*Y/2);o.push(u),G===0?D+=u:G<f&&(D+=2*u)}for(let G=0;G<o.length;G++)o[G]=o[G]/D;R.envMap.value=t.texture,R.samples.value=f,R.weights.value=o,R.latitudinal.value=m==="latitudinal",d&&(R.poleAxis.value=d);const{_lodMax:b}=this;R.dTheta.value=I,R.mipInt.value=b-i;const A=this._sizeLods[r],B=3*A*(r>b-Qt?r-b+Qt:0),U=4*(this._cubeSize-A);Rn(n,B,U,3*A,2*A),T.setRenderTarget(n),T.render(S,ni)}}function rf(e){const t=[],n=[],i=[];let r=e;const a=e-Qt+1+Ma.length;for(let m=0;m<a;m++){const d=Math.pow(2,r);n.push(d);let T=1/d;m>e-Qt?T=Ma[m-e+Qt-1]:m===0&&(T=0),i.push(T);const v=1/(d-2),_=-v,S=1+v,R=[_,_,S,_,S,S,_,_,S,S,_,S],w=6,I=6,C=3,f=2,o=1,D=new Float32Array(C*I*w),b=new Float32Array(f*I*w),A=new Float32Array(o*I*w);for(let U=0;U<w;U++){const G=U%3*2/3-1,Y=U>2?0:-1,u=[G,Y,0,G+2/3,Y,0,G+2/3,Y+1,0,G,Y,0,G+2/3,Y+1,0,G,Y+1,0];D.set(u,C*I*U),b.set(R,f*I*U);const p=[U,U,U,U,U,U];A.set(p,o*I*U)}const B=new Ot;B.setAttribute("position",new un(D,C)),B.setAttribute("uv",new un(b,f)),B.setAttribute("faceIndex",new un(A,o)),t.push(B),r>Qt&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Aa(e,t,n){const i=new nn(e,t,n);return i.texture.mapping=zn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rn(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function sf(e,t,n){const i=new Float32Array(zt),r=new De(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:zt,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:yi(),fragmentShader:`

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
		`,blending:Xt,depthTest:!1,depthWrite:!1})}function Ra(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yi(),fragmentShader:`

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
		`,blending:Xt,depthTest:!1,depthWrite:!1})}function Ca(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xt,depthTest:!1,depthWrite:!1})}function yi(){return`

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
	`}function cf(e){let t=new WeakMap,n=null;function i(d){if(d&&d.isTexture){const T=d.mapping,v=T===Ei||T===Si,_=T===vn||T===an;if(v||_){let S=t.get(d);const R=S!==void 0?S.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==R)return n===null&&(n=new ba(e)),S=v?n.fromEquirectangular(d,S):n.fromCubemap(d,S),S.texture.pmremVersion=d.pmremVersion,t.set(d,S),S.texture;if(S!==void 0)return S.texture;{const w=d.image;return v&&w&&w.height>0||_&&w&&r(w)?(n===null&&(n=new ba(e)),S=v?n.fromEquirectangular(d):n.fromCubemap(d),S.texture.pmremVersion=d.pmremVersion,t.set(d,S),d.addEventListener("dispose",a),S.texture):null}}}return d}function r(d){let T=0;const v=6;for(let _=0;_<v;_++)d[_]!==void 0&&T++;return T===v}function a(d){const T=d.target;T.removeEventListener("dispose",a);const v=t.get(T);v!==void 0&&(t.delete(T),v.dispose())}function m(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:m}}function lf(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&yn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ff(e,t,n,i){const r={},a=new WeakMap;function m(S){const R=S.target;R.index!==null&&t.remove(R.index);for(const I in R.attributes)t.remove(R.attributes[I]);R.removeEventListener("dispose",m),delete r[R.id];const w=a.get(R);w&&(t.remove(w),a.delete(R)),i.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,n.memory.geometries--}function d(S,R){return r[R.id]===!0||(R.addEventListener("dispose",m),r[R.id]=!0,n.memory.geometries++),R}function T(S){const R=S.attributes;for(const w in R)t.update(R[w],e.ARRAY_BUFFER)}function v(S){const R=[],w=S.index,I=S.attributes.position;let C=0;if(w!==null){const D=w.array;C=w.version;for(let b=0,A=D.length;b<A;b+=3){const B=D[b+0],U=D[b+1],G=D[b+2];R.push(B,U,U,G,G,B)}}else if(I!==void 0){const D=I.array;C=I.version;for(let b=0,A=D.length/3-1;b<A;b+=3){const B=b+0,U=b+1,G=b+2;R.push(B,U,U,G,G,B)}}else return;const f=new(Vr(R)?Gr:Hr)(R,1);f.version=C;const o=a.get(S);o&&t.remove(o),a.set(S,f)}function _(S){const R=a.get(S);if(R){const w=S.index;w!==null&&R.version<w.version&&v(S)}else v(S);return a.get(S)}return{get:d,update:T,getWireframeAttribute:_}}function df(e,t,n){let i;function r(R){i=R}let a,m;function d(R){a=R.type,m=R.bytesPerElement}function T(R,w){e.drawElements(i,w,a,R*m),n.update(w,i,1)}function v(R,w,I){I!==0&&(e.drawElementsInstanced(i,w,a,R*m,I),n.update(w,i,I))}function _(R,w,I){if(I===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,w,0,a,R,0,I);let f=0;for(let o=0;o<I;o++)f+=w[o];n.update(f,i,1)}function S(R,w,I,C){if(I===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let o=0;o<R.length;o++)v(R[o]/m,w[o],C[o]);else{f.multiDrawElementsInstancedWEBGL(i,w,0,a,R,0,C,0,I);let o=0;for(let D=0;D<I;D++)o+=w[D]*C[D];n.update(o,i,1)}}this.setMode=r,this.setIndex=d,this.render=T,this.renderInstances=v,this.renderMultiDraw=_,this.renderMultiDrawInstances=S}function uf(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,m,d){switch(n.calls++,m){case e.TRIANGLES:n.triangles+=d*(a/3);break;case e.LINES:n.lines+=d*(a/2);break;case e.LINE_STRIP:n.lines+=d*(a-1);break;case e.LINE_LOOP:n.lines+=d*a;break;case e.POINTS:n.points+=d*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",m);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function pf(e,t,n){const i=new WeakMap,r=new Et;function a(m,d,T){const v=m.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,S=_!==void 0?_.length:0;let R=i.get(d);if(R===void 0||R.count!==S){let u=function(){G.dispose(),i.delete(d),d.removeEventListener("dispose",u)};R!==void 0&&R.texture.dispose();const w=d.morphAttributes.position!==void 0,I=d.morphAttributes.normal!==void 0,C=d.morphAttributes.color!==void 0,f=d.morphAttributes.position||[],o=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let b=0;w===!0&&(b=1),I===!0&&(b=2),C===!0&&(b=3);let A=d.attributes.position.count*b,B=1;A>t.maxTextureSize&&(B=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const U=new Float32Array(A*B*4*S),G=new ho(U,A,B,S);G.type=Wt,G.needsUpdate=!0;const Y=b*4;for(let p=0;p<S;p++){const M=f[p],j=o[p],$=D[p],K=A*B*4*p;for(let ne=0;ne<M.count;ne++){const Z=ne*Y;w===!0&&(r.fromBufferAttribute(M,ne),U[K+Z+0]=r.x,U[K+Z+1]=r.y,U[K+Z+2]=r.z,U[K+Z+3]=0),I===!0&&(r.fromBufferAttribute(j,ne),U[K+Z+4]=r.x,U[K+Z+5]=r.y,U[K+Z+6]=r.z,U[K+Z+7]=0),C===!0&&(r.fromBufferAttribute($,ne),U[K+Z+8]=r.x,U[K+Z+9]=r.y,U[K+Z+10]=r.z,U[K+Z+11]=$.itemSize===4?r.w:1)}}R={count:S,texture:G,size:new We(A,B)},i.set(d,R),d.addEventListener("dispose",u)}if(m.isInstancedMesh===!0&&m.morphTexture!==null)T.getUniforms().setValue(e,"morphTexture",m.morphTexture,n);else{let w=0;for(let C=0;C<v.length;C++)w+=v[C];const I=d.morphTargetsRelative?1:1-w;T.getUniforms().setValue(e,"morphTargetBaseInfluence",I),T.getUniforms().setValue(e,"morphTargetInfluences",v)}T.getUniforms().setValue(e,"morphTargetsTexture",R.texture,n),T.getUniforms().setValue(e,"morphTargetsTextureSize",R.size)}return{update:a}}function hf(e,t,n,i){let r=new WeakMap;function a(T){const v=i.render.frame,_=T.geometry,S=t.get(T,_);if(r.get(S)!==v&&(t.update(S),r.set(S,v)),T.isInstancedMesh&&(T.hasEventListener("dispose",d)===!1&&T.addEventListener("dispose",d),r.get(T)!==v&&(n.update(T.instanceMatrix,e.ARRAY_BUFFER),T.instanceColor!==null&&n.update(T.instanceColor,e.ARRAY_BUFFER),r.set(T,v))),T.isSkinnedMesh){const R=T.skeleton;r.get(R)!==v&&(R.update(),r.set(R,v))}return S}function m(){r=new WeakMap}function d(T){const v=T.target;v.removeEventListener("dispose",d),n.remove(v.instanceMatrix),v.instanceColor!==null&&n.remove(v.instanceColor)}return{update:a,dispose:m}}const Po=new _o,Pa=new io(1,1),wo=new ho,yo=new $r,Do=new Zr,wa=[],ya=[],Da=new Float32Array(16),La=new Float32Array(9),Ua=new Float32Array(4);function on(e,t,n){const i=e[0];if(i<=0||i>0)return e;const r=t*n;let a=wa[r];if(a===void 0&&(a=new Float32Array(r),wa[r]=a),t!==0){i.toArray(a,0);for(let m=1,d=0;m!==t;++m)d+=n,e[m].toArray(a,d)}return a}function ft(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function dt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Xn(e,t){let n=ya[t];n===void 0&&(n=new Int32Array(t),ya[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function mf(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _f(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ft(n,t))return;e.uniform2fv(this.addr,t),dt(n,t)}}function gf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ft(n,t))return;e.uniform3fv(this.addr,t),dt(n,t)}}function vf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ft(n,t))return;e.uniform4fv(this.addr,t),dt(n,t)}}function Ef(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(ft(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),dt(n,t)}else{if(ft(n,i))return;Ua.set(i),e.uniformMatrix2fv(this.addr,!1,Ua),dt(n,i)}}function Sf(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(ft(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),dt(n,t)}else{if(ft(n,i))return;La.set(i),e.uniformMatrix3fv(this.addr,!1,La),dt(n,i)}}function Mf(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(ft(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),dt(n,t)}else{if(ft(n,i))return;Da.set(i),e.uniformMatrix4fv(this.addr,!1,Da),dt(n,i)}}function Tf(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ft(n,t))return;e.uniform2iv(this.addr,t),dt(n,t)}}function bf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ft(n,t))return;e.uniform3iv(this.addr,t),dt(n,t)}}function Af(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ft(n,t))return;e.uniform4iv(this.addr,t),dt(n,t)}}function Rf(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Cf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ft(n,t))return;e.uniform2uiv(this.addr,t),dt(n,t)}}function Pf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ft(n,t))return;e.uniform3uiv(this.addr,t),dt(n,t)}}function wf(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ft(n,t))return;e.uniform4uiv(this.addr,t),dt(n,t)}}function yf(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?(Pa.compareFunction=ao,a=Pa):a=Po,n.setTexture2D(t||a,r)}function Df(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||yo,r)}function Lf(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||Do,r)}function Uf(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||wo,r)}function If(e){switch(e){case 5126:return mf;case 35664:return _f;case 35665:return gf;case 35666:return vf;case 35674:return Ef;case 35675:return Sf;case 35676:return Mf;case 5124:case 35670:return Tf;case 35667:case 35671:return xf;case 35668:case 35672:return bf;case 35669:case 35673:return Af;case 5125:return Rf;case 36294:return Cf;case 36295:return Pf;case 36296:return wf;case 35678:case 36198:case 36298:case 36306:case 35682:return yf;case 35679:case 36299:case 36307:return Df;case 35680:case 36300:case 36308:case 36293:return Lf;case 36289:case 36303:case 36311:case 36292:return Uf}}function Nf(e,t){e.uniform1fv(this.addr,t)}function Of(e,t){const n=on(t,this.size,2);e.uniform2fv(this.addr,n)}function Ff(e,t){const n=on(t,this.size,3);e.uniform3fv(this.addr,n)}function Bf(e,t){const n=on(t,this.size,4);e.uniform4fv(this.addr,n)}function Gf(e,t){const n=on(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Hf(e,t){const n=on(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Vf(e,t){const n=on(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function kf(e,t){e.uniform1iv(this.addr,t)}function zf(e,t){e.uniform2iv(this.addr,t)}function Wf(e,t){e.uniform3iv(this.addr,t)}function Xf(e,t){e.uniform4iv(this.addr,t)}function Yf(e,t){e.uniform1uiv(this.addr,t)}function Kf(e,t){e.uniform2uiv(this.addr,t)}function qf(e,t){e.uniform3uiv(this.addr,t)}function Zf(e,t){e.uniform4uiv(this.addr,t)}function $f(e,t,n){const i=this.cache,r=t.length,a=Xn(n,r);ft(i,a)||(e.uniform1iv(this.addr,a),dt(i,a));for(let m=0;m!==r;++m)n.setTexture2D(t[m]||Po,a[m])}function jf(e,t,n){const i=this.cache,r=t.length,a=Xn(n,r);ft(i,a)||(e.uniform1iv(this.addr,a),dt(i,a));for(let m=0;m!==r;++m)n.setTexture3D(t[m]||yo,a[m])}function Qf(e,t,n){const i=this.cache,r=t.length,a=Xn(n,r);ft(i,a)||(e.uniform1iv(this.addr,a),dt(i,a));for(let m=0;m!==r;++m)n.setTextureCube(t[m]||Do,a[m])}function Jf(e,t,n){const i=this.cache,r=t.length,a=Xn(n,r);ft(i,a)||(e.uniform1iv(this.addr,a),dt(i,a));for(let m=0;m!==r;++m)n.setTexture2DArray(t[m]||wo,a[m])}function ed(e){switch(e){case 5126:return Nf;case 35664:return Of;case 35665:return Ff;case 35666:return Bf;case 35674:return Gf;case 35675:return Hf;case 35676:return Vf;case 5124:case 35670:return kf;case 35667:case 35671:return zf;case 35668:case 35672:return Wf;case 35669:case 35673:return Xf;case 5125:return Yf;case 36294:return Kf;case 36295:return qf;case 36296:return Zf;case 35678:case 36198:case 36298:case 36306:case 35682:return $f;case 35679:case 36299:case 36307:return jf;case 35680:case 36300:case 36308:case 36293:return Qf;case 36289:case 36303:case 36311:case 36292:return Jf}}class td{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=If(n.type)}}class nd{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ed(n.type)}}class id{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const r=this.seq;for(let a=0,m=r.length;a!==m;++a){const d=r[a];d.setValue(t,n[d.id],i)}}}const si=/(\w+)(\])?(\[|\.)?/g;function Ia(e,t){e.seq.push(t),e.map[t.id]=t}function ad(e,t,n){const i=e.name,r=i.length;for(si.lastIndex=0;;){const a=si.exec(i),m=si.lastIndex;let d=a[1];const T=a[2]==="]",v=a[3];if(T&&(d=d|0),v===void 0||v==="["&&m+2===r){Ia(n,v===void 0?new td(d,e,t):new nd(d,e,t));break}else{let S=n.map[d];S===void 0&&(S=new id(d),Ia(n,S)),n=S}}}class Un{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(n,r),m=t.getUniformLocation(n,a.name);ad(a,m,this)}}setValue(t,n,i,r){const a=this.map[n];a!==void 0&&a.setValue(t,i,r)}setOptional(t,n,i){const r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let a=0,m=n.length;a!==m;++a){const d=n[a],T=i[d.id];T.needsUpdate!==!1&&d.setValue(t,T.value,r)}}static seqWithValue(t,n){const i=[];for(let r=0,a=t.length;r!==a;++r){const m=t[r];m.id in n&&i.push(m)}return i}}function Na(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const od=37297;let rd=0;function sd(e,t){const n=e.split(`
`),i=[],r=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let m=r;m<a;m++){const d=m+1;i.push(`${d===t?">":" "} ${d}: ${n[m]}`)}return i.join(`
`)}const Oa=new Ye;function cd(e){st._getMatrix(Oa,st.workingColorSpace,e);const t=`mat3( ${Oa.elements.map(n=>n.toFixed(4))} )`;switch(st.getTransfer(e)){case go:return[t,"LinearTransferOETF"];case tt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Fa(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const m=/ERROR: 0:(\d+)/.exec(a);if(m){const d=parseInt(m[1]);return n.toUpperCase()+`

`+a+`

`+sd(e.getShaderSource(t),d)}else return a}function ld(e,t){const n=cd(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function fd(e,t){let n;switch(t){case qr:n="Linear";break;case Kr:n="Reinhard";break;case Yr:n="Cineon";break;case So:n="ACESFilmic";break;case Xr:n="AgX";break;case Wr:n="Neutral";break;case zr:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Cn=new De;function dd(){st.getLuminanceCoefficients(Cn);const e=Cn.x.toFixed(4),t=Cn.y.toFixed(4),n=Cn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ud(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ln).join(`
`)}function pd(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function hd(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(t,r),m=a.name;let d=1;a.type===e.FLOAT_MAT2&&(d=2),a.type===e.FLOAT_MAT3&&(d=3),a.type===e.FLOAT_MAT4&&(d=4),n[m]={type:a.type,location:e.getAttribLocation(t,m),locationSize:d}}return n}function ln(e){return e!==""}function Ba(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ga(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const md=/^[ \t]*#include +<([\w\d./]+)>/gm;function xi(e){return e.replace(md,gd)}const _d=new Map;function gd(e,t){let n=He[t];if(n===void 0){const i=_d.get(t);if(i!==void 0)n=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return xi(n)}const vd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ha(e){return e.replace(vd,Ed)}function Ed(e,t,n,i){let r="";for(let a=parseInt(t);a<parseInt(n);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Va(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Sd(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ro?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Eo?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Lt&&(t="SHADOWMAP_TYPE_VSM"),t}function Md(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case vn:case an:t="ENVMAP_TYPE_CUBE";break;case zn:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Td(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case an:t="ENVMAP_MODE_REFRACTION";break}return t}function xd(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case es:t="ENVMAP_BLENDING_MULTIPLY";break;case Jr:t="ENVMAP_BLENDING_MIX";break;case Qr:t="ENVMAP_BLENDING_ADD";break}return t}function bd(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Ad(e,t,n,i){const r=e.getContext(),a=n.defines;let m=n.vertexShader,d=n.fragmentShader;const T=Sd(n),v=Md(n),_=Td(n),S=xd(n),R=bd(n),w=ud(n),I=pd(a),C=r.createProgram();let f,o,D=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,I].filter(ln).join(`
`),f.length>0&&(f+=`
`),o=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,I].filter(ln).join(`
`),o.length>0&&(o+=`
`)):(f=[Va(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,I,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+_:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+T:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ln).join(`
`),o=[Va(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,I,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+v:"",n.envMap?"#define "+_:"",n.envMap?"#define "+S:"",R?"#define CUBEUV_TEXEL_WIDTH "+R.texelWidth:"",R?"#define CUBEUV_TEXEL_HEIGHT "+R.texelHeight:"",R?"#define CUBEUV_MAX_MIP "+R.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+T:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Nt?"#define TONE_MAPPING":"",n.toneMapping!==Nt?He.tonemapping_pars_fragment:"",n.toneMapping!==Nt?fd("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,ld("linearToOutputTexel",n.outputColorSpace),dd(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ln).join(`
`)),m=xi(m),m=Ba(m,n),m=Ga(m,n),d=xi(d),d=Ba(d,n),d=Ga(d,n),m=Ha(m),d=Ha(d),n.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,f=[w,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,o=["#define varying in",n.glslVersion===Ea?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ea?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+o);const b=D+f+m,A=D+o+d,B=Na(r,r.VERTEX_SHADER,b),U=Na(r,r.FRAGMENT_SHADER,A);r.attachShader(C,B),r.attachShader(C,U),n.index0AttributeName!==void 0?r.bindAttribLocation(C,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(C,0,"position"),r.linkProgram(C);function G(M){if(e.debug.checkShaderErrors){const j=r.getProgramInfoLog(C)||"",$=r.getShaderInfoLog(B)||"",K=r.getShaderInfoLog(U)||"",ne=j.trim(),Z=$.trim(),ie=K.trim();let X=!0,_e=!0;if(r.getProgramParameter(C,r.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,C,B,U);else{const s=Fa(r,B,"vertex"),c=Fa(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(C,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+ne+`
`+s+`
`+c)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(Z===""||ie==="")&&(_e=!1);_e&&(M.diagnostics={runnable:X,programLog:ne,vertexShader:{log:Z,prefix:f},fragmentShader:{log:ie,prefix:o}})}r.deleteShader(B),r.deleteShader(U),Y=new Un(r,C),u=hd(r,C)}let Y;this.getUniforms=function(){return Y===void 0&&G(this),Y};let u;this.getAttributes=function(){return u===void 0&&G(this),u};let p=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=r.getProgramParameter(C,od)),p},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(C),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rd++,this.cacheKey=t,this.usedTimes=1,this.program=C,this.vertexShader=B,this.fragmentShader=U,this}let Rd=0;class Cd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),a=this._getShaderStage(i),m=this._getShaderCacheForMaterial(t);return m.has(r)===!1&&(m.add(r),r.usedTimes++),m.has(a)===!1&&(m.add(a),a.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Pd(t),n.set(t,i)),i}}class Pd{constructor(t){this.id=Rd++,this.code=t,this.usedTimes=0}}function wd(e,t,n,i,r,a,m){const d=new kr,T=new Cd,v=new Set,_=[],S=r.logarithmicDepthBuffer,R=r.vertexTextures;let w=r.precision;const I={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(u){return v.add(u),u===0?"uv":`uv${u}`}function f(u,p,M,j,$){const K=j.fog,ne=$.geometry,Z=u.isMeshStandardMaterial?j.environment:null,ie=(u.isMeshStandardMaterial?n:t).get(u.envMap||Z),X=ie&&ie.mapping===zn?ie.image.height:null,_e=I[u.type];u.precision!==null&&(w=r.getMaxPrecision(u.precision),w!==u.precision&&console.warn("THREE.WebGLProgram.getParameters:",u.precision,"not supported, using",w,"instead."));const s=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,c=s!==void 0?s.length:0;let g=0;ne.morphAttributes.position!==void 0&&(g=1),ne.morphAttributes.normal!==void 0&&(g=2),ne.morphAttributes.color!==void 0&&(g=3);let y,N,P,H;if(_e){const qe=Pt[_e];y=qe.vertexShader,N=qe.fragmentShader}else y=u.vertexShader,N=u.fragmentShader,T.update(u),P=T.getVertexShaderID(u),H=T.getFragmentShaderID(u);const k=e.getRenderTarget(),q=e.state.buffers.depth.getReversed(),ee=$.isInstancedMesh===!0,oe=$.isBatchedMesh===!0,we=!!u.map,be=!!u.matcap,x=!!ie,Oe=!!u.aoMap,xe=!!u.lightMap,ke=!!u.bumpMap,Se=!!u.normalMap,nt=!!u.displacementMap,Ee=!!u.emissiveMap,Ve=!!u.metalnessMap,ut=!!u.roughnessMap,rt=u.anisotropy>0,E=u.clearcoat>0,l=u.dispersion>0,V=u.iridescence>0,J=u.sheen>0,ae=u.transmission>0,Q=rt&&!!u.anisotropyMap,Pe=E&&!!u.clearcoatMap,fe=E&&!!u.clearcoatNormalMap,Ae=E&&!!u.clearcoatRoughnessMap,Re=V&&!!u.iridescenceMap,ce=V&&!!u.iridescenceThicknessMap,me=J&&!!u.sheenColorMap,Ie=J&&!!u.sheenRoughnessMap,Ce=!!u.specularMap,pe=!!u.specularColorMap,Ge=!!u.specularIntensityMap,L=ae&&!!u.transmissionMap,le=ae&&!!u.thicknessMap,de=!!u.gradientMap,ve=!!u.alphaMap,re=u.alphaTest>0,te=!!u.alphaHash,Te=!!u.extensions;let Fe=Nt;u.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Fe=e.toneMapping);const Je={shaderID:_e,shaderType:u.type,shaderName:u.name,vertexShader:y,fragmentShader:N,defines:u.defines,customVertexShaderID:P,customFragmentShaderID:H,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:w,batching:oe,batchingColor:oe&&$._colorsTexture!==null,instancing:ee,instancingColor:ee&&$.instanceColor!==null,instancingMorph:ee&&$.morphTexture!==null,supportsVertexTextures:R,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:kn,alphaToCoverage:!!u.alphaToCoverage,map:we,matcap:be,envMap:x,envMapMode:x&&ie.mapping,envMapCubeUVHeight:X,aoMap:Oe,lightMap:xe,bumpMap:ke,normalMap:Se,displacementMap:R&&nt,emissiveMap:Ee,normalMapObjectSpace:Se&&u.normalMapType===Br,normalMapTangentSpace:Se&&u.normalMapType===Fr,metalnessMap:Ve,roughnessMap:ut,anisotropy:rt,anisotropyMap:Q,clearcoat:E,clearcoatMap:Pe,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ae,dispersion:l,iridescence:V,iridescenceMap:Re,iridescenceThicknessMap:ce,sheen:J,sheenColorMap:me,sheenRoughnessMap:Ie,specularMap:Ce,specularColorMap:pe,specularIntensityMap:Ge,transmission:ae,transmissionMap:L,thicknessMap:le,gradientMap:de,opaque:u.transparent===!1&&u.blending===Ln&&u.alphaToCoverage===!1,alphaMap:ve,alphaTest:re,alphaHash:te,combine:u.combine,mapUv:we&&C(u.map.channel),aoMapUv:Oe&&C(u.aoMap.channel),lightMapUv:xe&&C(u.lightMap.channel),bumpMapUv:ke&&C(u.bumpMap.channel),normalMapUv:Se&&C(u.normalMap.channel),displacementMapUv:nt&&C(u.displacementMap.channel),emissiveMapUv:Ee&&C(u.emissiveMap.channel),metalnessMapUv:Ve&&C(u.metalnessMap.channel),roughnessMapUv:ut&&C(u.roughnessMap.channel),anisotropyMapUv:Q&&C(u.anisotropyMap.channel),clearcoatMapUv:Pe&&C(u.clearcoatMap.channel),clearcoatNormalMapUv:fe&&C(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&C(u.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&C(u.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&C(u.iridescenceThicknessMap.channel),sheenColorMapUv:me&&C(u.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&C(u.sheenRoughnessMap.channel),specularMapUv:Ce&&C(u.specularMap.channel),specularColorMapUv:pe&&C(u.specularColorMap.channel),specularIntensityMapUv:Ge&&C(u.specularIntensityMap.channel),transmissionMapUv:L&&C(u.transmissionMap.channel),thicknessMapUv:le&&C(u.thicknessMap.channel),alphaMapUv:ve&&C(u.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Se||rt),vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!ne.attributes.uv&&(we||ve),fog:!!K,useFog:u.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:u.flatShading===!0&&u.wireframe===!1,sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:q,skinning:$.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:c,morphTextureStride:g,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:m.numPlanes,numClipIntersection:m.numIntersection,dithering:u.dithering,shadowMapEnabled:e.shadowMap.enabled&&M.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:we&&u.map.isVideoTexture===!0&&st.getTransfer(u.map.colorSpace)===tt,decodeVideoTextureEmissive:Ee&&u.emissiveMap.isVideoTexture===!0&&st.getTransfer(u.emissiveMap.colorSpace)===tt,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===St,flipSided:u.side===At,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Te&&u.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&u.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Je.vertexUv1s=v.has(1),Je.vertexUv2s=v.has(2),Je.vertexUv3s=v.has(3),v.clear(),Je}function o(u){const p=[];if(u.shaderID?p.push(u.shaderID):(p.push(u.customVertexShaderID),p.push(u.customFragmentShaderID)),u.defines!==void 0)for(const M in u.defines)p.push(M),p.push(u.defines[M]);return u.isRawShaderMaterial===!1&&(D(p,u),b(p,u),p.push(e.outputColorSpace)),p.push(u.customProgramCacheKey),p.join()}function D(u,p){u.push(p.precision),u.push(p.outputColorSpace),u.push(p.envMapMode),u.push(p.envMapCubeUVHeight),u.push(p.mapUv),u.push(p.alphaMapUv),u.push(p.lightMapUv),u.push(p.aoMapUv),u.push(p.bumpMapUv),u.push(p.normalMapUv),u.push(p.displacementMapUv),u.push(p.emissiveMapUv),u.push(p.metalnessMapUv),u.push(p.roughnessMapUv),u.push(p.anisotropyMapUv),u.push(p.clearcoatMapUv),u.push(p.clearcoatNormalMapUv),u.push(p.clearcoatRoughnessMapUv),u.push(p.iridescenceMapUv),u.push(p.iridescenceThicknessMapUv),u.push(p.sheenColorMapUv),u.push(p.sheenRoughnessMapUv),u.push(p.specularMapUv),u.push(p.specularColorMapUv),u.push(p.specularIntensityMapUv),u.push(p.transmissionMapUv),u.push(p.thicknessMapUv),u.push(p.combine),u.push(p.fogExp2),u.push(p.sizeAttenuation),u.push(p.morphTargetsCount),u.push(p.morphAttributeCount),u.push(p.numDirLights),u.push(p.numPointLights),u.push(p.numSpotLights),u.push(p.numSpotLightMaps),u.push(p.numHemiLights),u.push(p.numRectAreaLights),u.push(p.numDirLightShadows),u.push(p.numPointLightShadows),u.push(p.numSpotLightShadows),u.push(p.numSpotLightShadowsWithMaps),u.push(p.numLightProbes),u.push(p.shadowMapType),u.push(p.toneMapping),u.push(p.numClippingPlanes),u.push(p.numClipIntersection),u.push(p.depthPacking)}function b(u,p){d.disableAll(),p.supportsVertexTextures&&d.enable(0),p.instancing&&d.enable(1),p.instancingColor&&d.enable(2),p.instancingMorph&&d.enable(3),p.matcap&&d.enable(4),p.envMap&&d.enable(5),p.normalMapObjectSpace&&d.enable(6),p.normalMapTangentSpace&&d.enable(7),p.clearcoat&&d.enable(8),p.iridescence&&d.enable(9),p.alphaTest&&d.enable(10),p.vertexColors&&d.enable(11),p.vertexAlphas&&d.enable(12),p.vertexUv1s&&d.enable(13),p.vertexUv2s&&d.enable(14),p.vertexUv3s&&d.enable(15),p.vertexTangents&&d.enable(16),p.anisotropy&&d.enable(17),p.alphaHash&&d.enable(18),p.batching&&d.enable(19),p.dispersion&&d.enable(20),p.batchingColor&&d.enable(21),p.gradientMap&&d.enable(22),u.push(d.mask),d.disableAll(),p.fog&&d.enable(0),p.useFog&&d.enable(1),p.flatShading&&d.enable(2),p.logarithmicDepthBuffer&&d.enable(3),p.reversedDepthBuffer&&d.enable(4),p.skinning&&d.enable(5),p.morphTargets&&d.enable(6),p.morphNormals&&d.enable(7),p.morphColors&&d.enable(8),p.premultipliedAlpha&&d.enable(9),p.shadowMapEnabled&&d.enable(10),p.doubleSided&&d.enable(11),p.flipSided&&d.enable(12),p.useDepthPacking&&d.enable(13),p.dithering&&d.enable(14),p.transmission&&d.enable(15),p.sheen&&d.enable(16),p.opaque&&d.enable(17),p.pointsUvs&&d.enable(18),p.decodeVideoTexture&&d.enable(19),p.decodeVideoTextureEmissive&&d.enable(20),p.alphaToCoverage&&d.enable(21),u.push(d.mask)}function A(u){const p=I[u.type];let M;if(p){const j=Pt[p];M=Or.clone(j.uniforms)}else M=u.uniforms;return M}function B(u,p){let M;for(let j=0,$=_.length;j<$;j++){const K=_[j];if(K.cacheKey===p){M=K,++M.usedTimes;break}}return M===void 0&&(M=new Ad(e,p,u,a),_.push(M)),M}function U(u){if(--u.usedTimes===0){const p=_.indexOf(u);_[p]=_[_.length-1],_.pop(),u.destroy()}}function G(u){T.remove(u)}function Y(){T.dispose()}return{getParameters:f,getProgramCacheKey:o,getUniforms:A,acquireProgram:B,releaseProgram:U,releaseShaderCache:G,programs:_,dispose:Y}}function yd(){let e=new WeakMap;function t(m){return e.has(m)}function n(m){let d=e.get(m);return d===void 0&&(d={},e.set(m,d)),d}function i(m){e.delete(m)}function r(m,d,T){e.get(m)[d]=T}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:a}}function Dd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function ka(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function za(){const e=[];let t=0;const n=[],i=[],r=[];function a(){t=0,n.length=0,i.length=0,r.length=0}function m(S,R,w,I,C,f){let o=e[t];return o===void 0?(o={id:S.id,object:S,geometry:R,material:w,groupOrder:I,renderOrder:S.renderOrder,z:C,group:f},e[t]=o):(o.id=S.id,o.object=S,o.geometry=R,o.material=w,o.groupOrder=I,o.renderOrder=S.renderOrder,o.z=C,o.group=f),t++,o}function d(S,R,w,I,C,f){const o=m(S,R,w,I,C,f);w.transmission>0?i.push(o):w.transparent===!0?r.push(o):n.push(o)}function T(S,R,w,I,C,f){const o=m(S,R,w,I,C,f);w.transmission>0?i.unshift(o):w.transparent===!0?r.unshift(o):n.unshift(o)}function v(S,R){n.length>1&&n.sort(S||Dd),i.length>1&&i.sort(R||ka),r.length>1&&r.sort(R||ka)}function _(){for(let S=t,R=e.length;S<R;S++){const w=e[S];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:n,transmissive:i,transparent:r,init:a,push:d,unshift:T,finish:_,sort:v}}function Ld(){let e=new WeakMap;function t(i,r){const a=e.get(i);let m;return a===void 0?(m=new za,e.set(i,[m])):r>=a.length?(m=new za,a.push(m)):m=a[r],m}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ud(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new De,color:new Ke};break;case"SpotLight":n={position:new De,direction:new De,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new De,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":n={direction:new De,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":n={color:new Ke,position:new De,halfWidth:new De,halfHeight:new De};break}return e[t.id]=n,n}}}function Id(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let Nd=0;function Od(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Fd(e){const t=new Ud,n=Id(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)i.probe.push(new De);const r=new De,a=new tn,m=new tn;function d(v){let _=0,S=0,R=0;for(let u=0;u<9;u++)i.probe[u].set(0,0,0);let w=0,I=0,C=0,f=0,o=0,D=0,b=0,A=0,B=0,U=0,G=0;v.sort(Od);for(let u=0,p=v.length;u<p;u++){const M=v[u],j=M.color,$=M.intensity,K=M.distance,ne=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)_+=j.r*$,S+=j.g*$,R+=j.b*$;else if(M.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(M.sh.coefficients[Z],$);G++}else if(M.isDirectionalLight){const Z=t.get(M);if(Z.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const ie=M.shadow,X=n.get(M);X.shadowIntensity=ie.intensity,X.shadowBias=ie.bias,X.shadowNormalBias=ie.normalBias,X.shadowRadius=ie.radius,X.shadowMapSize=ie.mapSize,i.directionalShadow[w]=X,i.directionalShadowMap[w]=ne,i.directionalShadowMatrix[w]=M.shadow.matrix,D++}i.directional[w]=Z,w++}else if(M.isSpotLight){const Z=t.get(M);Z.position.setFromMatrixPosition(M.matrixWorld),Z.color.copy(j).multiplyScalar($),Z.distance=K,Z.coneCos=Math.cos(M.angle),Z.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),Z.decay=M.decay,i.spot[C]=Z;const ie=M.shadow;if(M.map&&(i.spotLightMap[B]=M.map,B++,ie.updateMatrices(M),M.castShadow&&U++),i.spotLightMatrix[C]=ie.matrix,M.castShadow){const X=n.get(M);X.shadowIntensity=ie.intensity,X.shadowBias=ie.bias,X.shadowNormalBias=ie.normalBias,X.shadowRadius=ie.radius,X.shadowMapSize=ie.mapSize,i.spotShadow[C]=X,i.spotShadowMap[C]=ne,A++}C++}else if(M.isRectAreaLight){const Z=t.get(M);Z.color.copy(j).multiplyScalar($),Z.halfWidth.set(M.width*.5,0,0),Z.halfHeight.set(0,M.height*.5,0),i.rectArea[f]=Z,f++}else if(M.isPointLight){const Z=t.get(M);if(Z.color.copy(M.color).multiplyScalar(M.intensity),Z.distance=M.distance,Z.decay=M.decay,M.castShadow){const ie=M.shadow,X=n.get(M);X.shadowIntensity=ie.intensity,X.shadowBias=ie.bias,X.shadowNormalBias=ie.normalBias,X.shadowRadius=ie.radius,X.shadowMapSize=ie.mapSize,X.shadowCameraNear=ie.camera.near,X.shadowCameraFar=ie.camera.far,i.pointShadow[I]=X,i.pointShadowMap[I]=ne,i.pointShadowMatrix[I]=M.shadow.matrix,b++}i.point[I]=Z,I++}else if(M.isHemisphereLight){const Z=t.get(M);Z.skyColor.copy(M.color).multiplyScalar($),Z.groundColor.copy(M.groundColor).multiplyScalar($),i.hemi[o]=Z,o++}}f>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=_,i.ambient[1]=S,i.ambient[2]=R;const Y=i.hash;(Y.directionalLength!==w||Y.pointLength!==I||Y.spotLength!==C||Y.rectAreaLength!==f||Y.hemiLength!==o||Y.numDirectionalShadows!==D||Y.numPointShadows!==b||Y.numSpotShadows!==A||Y.numSpotMaps!==B||Y.numLightProbes!==G)&&(i.directional.length=w,i.spot.length=C,i.rectArea.length=f,i.point.length=I,i.hemi.length=o,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=D,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=A+B-U,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=G,Y.directionalLength=w,Y.pointLength=I,Y.spotLength=C,Y.rectAreaLength=f,Y.hemiLength=o,Y.numDirectionalShadows=D,Y.numPointShadows=b,Y.numSpotShadows=A,Y.numSpotMaps=B,Y.numLightProbes=G,i.version=Nd++)}function T(v,_){let S=0,R=0,w=0,I=0,C=0;const f=_.matrixWorldInverse;for(let o=0,D=v.length;o<D;o++){const b=v[o];if(b.isDirectionalLight){const A=i.directional[S];A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(f),S++}else if(b.isSpotLight){const A=i.spot[w];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(f),w++}else if(b.isRectAreaLight){const A=i.rectArea[I];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(f),m.identity(),a.copy(b.matrixWorld),a.premultiply(f),m.extractRotation(a),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(m),A.halfHeight.applyMatrix4(m),I++}else if(b.isPointLight){const A=i.point[R];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(f),R++}else if(b.isHemisphereLight){const A=i.hemi[C];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(f),C++}}}return{setup:d,setupView:T,state:i}}function Wa(e){const t=new Fd(e),n=[],i=[];function r(_){v.camera=_,n.length=0,i.length=0}function a(_){n.push(_)}function m(_){i.push(_)}function d(){t.setup(n)}function T(_){t.setupView(n,_)}const v={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:v,setupLights:d,setupLightsView:T,pushLight:a,pushShadow:m}}function Bd(e){let t=new WeakMap;function n(r,a=0){const m=t.get(r);let d;return m===void 0?(d=new Wa(e),t.set(r,[d])):a>=m.length?(d=new Wa(e),m.push(d)):d=m[a],d}function i(){t=new WeakMap}return{get:n,dispose:i}}const Gd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hd=`uniform sampler2D shadow_pass;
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
}`;function Vd(e,t,n){let i=new no;const r=new We,a=new We,m=new Et,d=new Mr({depthPacking:Tr}),T=new xr,v={},_=n.maxTextureSize,S={[mn]:At,[At]:mn,[St]:St},R=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Gd,fragmentShader:Hd}),w=R.clone();w.defines.HORIZONTAL_PASS=1;const I=new Ot;I.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new pt(I,R),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let o=this.type;this.render=function(U,G,Y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||U.length===0)return;const u=e.getRenderTarget(),p=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),j=e.state;j.setBlending(Xt),j.buffers.depth.getReversed()?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const $=o!==Lt&&this.type===Lt,K=o===Lt&&this.type!==Lt;for(let ne=0,Z=U.length;ne<Z;ne++){const ie=U[ne],X=ie.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const _e=X.getFrameExtents();if(r.multiply(_e),a.copy(X.mapSize),(r.x>_||r.y>_)&&(r.x>_&&(a.x=Math.floor(_/_e.x),r.x=a.x*_e.x,X.mapSize.x=a.x),r.y>_&&(a.y=Math.floor(_/_e.y),r.y=a.y*_e.y,X.mapSize.y=a.y)),X.map===null||$===!0||K===!0){const c=this.type!==Lt?{minFilter:dn,magFilter:dn}:{};X.map!==null&&X.map.dispose(),X.map=new nn(r.x,r.y,c),X.map.texture.name=ie.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();const s=X.getViewportCount();for(let c=0;c<s;c++){const g=X.getViewport(c);m.set(a.x*g.x,a.y*g.y,a.x*g.z,a.y*g.w),j.viewport(m),X.updateMatrices(ie,c),i=X.getFrustum(),A(G,Y,X.camera,ie,this.type)}X.isPointLightShadow!==!0&&this.type===Lt&&D(X,Y),X.needsUpdate=!1}o=this.type,f.needsUpdate=!1,e.setRenderTarget(u,p,M)};function D(U,G){const Y=t.update(C);R.defines.VSM_SAMPLES!==U.blurSamples&&(R.defines.VSM_SAMPLES=U.blurSamples,w.defines.VSM_SAMPLES=U.blurSamples,R.needsUpdate=!0,w.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new nn(r.x,r.y)),R.uniforms.shadow_pass.value=U.map.texture,R.uniforms.resolution.value=U.mapSize,R.uniforms.radius.value=U.radius,e.setRenderTarget(U.mapPass),e.clear(),e.renderBufferDirect(G,null,Y,R,C,null),w.uniforms.shadow_pass.value=U.mapPass.texture,w.uniforms.resolution.value=U.mapSize,w.uniforms.radius.value=U.radius,e.setRenderTarget(U.map),e.clear(),e.renderBufferDirect(G,null,Y,w,C,null)}function b(U,G,Y,u){let p=null;const M=Y.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(M!==void 0)p=M;else if(p=Y.isPointLight===!0?T:d,e.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0||G.alphaToCoverage===!0){const j=p.uuid,$=G.uuid;let K=v[j];K===void 0&&(K={},v[j]=K);let ne=K[$];ne===void 0&&(ne=p.clone(),K[$]=ne,G.addEventListener("dispose",B)),p=ne}if(p.visible=G.visible,p.wireframe=G.wireframe,u===Lt?p.side=G.shadowSide!==null?G.shadowSide:G.side:p.side=G.shadowSide!==null?G.shadowSide:S[G.side],p.alphaMap=G.alphaMap,p.alphaTest=G.alphaToCoverage===!0?.5:G.alphaTest,p.map=G.map,p.clipShadows=G.clipShadows,p.clippingPlanes=G.clippingPlanes,p.clipIntersection=G.clipIntersection,p.displacementMap=G.displacementMap,p.displacementScale=G.displacementScale,p.displacementBias=G.displacementBias,p.wireframeLinewidth=G.wireframeLinewidth,p.linewidth=G.linewidth,Y.isPointLight===!0&&p.isMeshDistanceMaterial===!0){const j=e.properties.get(p);j.light=Y}return p}function A(U,G,Y,u,p){if(U.visible===!1)return;if(U.layers.test(G.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&p===Lt)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,U.matrixWorld);const $=t.update(U),K=U.material;if(Array.isArray(K)){const ne=$.groups;for(let Z=0,ie=ne.length;Z<ie;Z++){const X=ne[Z],_e=K[X.materialIndex];if(_e&&_e.visible){const s=b(U,_e,u,p);U.onBeforeShadow(e,U,G,Y,$,s,X),e.renderBufferDirect(Y,null,$,s,U,X),U.onAfterShadow(e,U,G,Y,$,s,X)}}}else if(K.visible){const ne=b(U,K,u,p);U.onBeforeShadow(e,U,G,Y,$,ne,null),e.renderBufferDirect(Y,null,$,ne,U,null),U.onAfterShadow(e,U,G,Y,$,ne,null)}}const j=U.children;for(let $=0,K=j.length;$<K;$++)A(j[$],G,Y,u,p)}function B(U){U.target.removeEventListener("dispose",B);for(const Y in v){const u=v[Y],p=U.target.uuid;p in u&&(u[p].dispose(),delete u[p])}}}const kd={[vi]:gi,[_i]:pi,[mi]:ui,[Bn]:hi,[gi]:vi,[pi]:_i,[ui]:mi,[hi]:Bn};function zd(e,t){function n(){let L=!1;const le=new Et;let de=null;const ve=new Et(0,0,0,0);return{setMask:function(re){de!==re&&!L&&(e.colorMask(re,re,re,re),de=re)},setLocked:function(re){L=re},setClear:function(re,te,Te,Fe,Je){Je===!0&&(re*=Fe,te*=Fe,Te*=Fe),le.set(re,te,Te,Fe),ve.equals(le)===!1&&(e.clearColor(re,te,Te,Fe),ve.copy(le))},reset:function(){L=!1,de=null,ve.set(-1,0,0,0)}}}function i(){let L=!1,le=!1,de=null,ve=null,re=null;return{setReversed:function(te){if(le!==te){const Te=t.get("EXT_clip_control");te?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),le=te;const Fe=re;re=null,this.setClear(Fe)}},getReversed:function(){return le},setTest:function(te){te?k(e.DEPTH_TEST):q(e.DEPTH_TEST)},setMask:function(te){de!==te&&!L&&(e.depthMask(te),de=te)},setFunc:function(te){if(le&&(te=kd[te]),ve!==te){switch(te){case vi:e.depthFunc(e.NEVER);break;case gi:e.depthFunc(e.ALWAYS);break;case _i:e.depthFunc(e.LESS);break;case Bn:e.depthFunc(e.LEQUAL);break;case mi:e.depthFunc(e.EQUAL);break;case hi:e.depthFunc(e.GEQUAL);break;case pi:e.depthFunc(e.GREATER);break;case ui:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ve=te}},setLocked:function(te){L=te},setClear:function(te){re!==te&&(le&&(te=1-te),e.clearDepth(te),re=te)},reset:function(){L=!1,de=null,ve=null,re=null,le=!1}}}function r(){let L=!1,le=null,de=null,ve=null,re=null,te=null,Te=null,Fe=null,Je=null;return{setTest:function(qe){L||(qe?k(e.STENCIL_TEST):q(e.STENCIL_TEST))},setMask:function(qe){le!==qe&&!L&&(e.stencilMask(qe),le=qe)},setFunc:function(qe,yt,Rt){(de!==qe||ve!==yt||re!==Rt)&&(e.stencilFunc(qe,yt,Rt),de=qe,ve=yt,re=Rt)},setOp:function(qe,yt,Rt){(te!==qe||Te!==yt||Fe!==Rt)&&(e.stencilOp(qe,yt,Rt),te=qe,Te=yt,Fe=Rt)},setLocked:function(qe){L=qe},setClear:function(qe){Je!==qe&&(e.clearStencil(qe),Je=qe)},reset:function(){L=!1,le=null,de=null,ve=null,re=null,te=null,Te=null,Fe=null,Je=null}}}const a=new n,m=new i,d=new r,T=new WeakMap,v=new WeakMap;let _={},S={},R=new WeakMap,w=[],I=null,C=!1,f=null,o=null,D=null,b=null,A=null,B=null,U=null,G=new Ke(0,0,0),Y=0,u=!1,p=null,M=null,j=null,$=null,K=null;const ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,ie=0;const X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=ie>=1):X.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=ie>=2);let _e=null,s={};const c=e.getParameter(e.SCISSOR_BOX),g=e.getParameter(e.VIEWPORT),y=new Et().fromArray(c),N=new Et().fromArray(g);function P(L,le,de,ve){const re=new Uint8Array(4),te=e.createTexture();e.bindTexture(L,te),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Te=0;Te<de;Te++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(le,0,e.RGBA,1,1,ve,0,e.RGBA,e.UNSIGNED_BYTE,re):e.texImage2D(le+Te,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,re);return te}const H={};H[e.TEXTURE_2D]=P(e.TEXTURE_2D,e.TEXTURE_2D,1),H[e.TEXTURE_CUBE_MAP]=P(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[e.TEXTURE_2D_ARRAY]=P(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),H[e.TEXTURE_3D]=P(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),m.setClear(1),d.setClear(0),k(e.DEPTH_TEST),m.setFunc(Bn),ke(!1),Se(pa),k(e.CULL_FACE),Oe(Xt);function k(L){_[L]!==!0&&(e.enable(L),_[L]=!0)}function q(L){_[L]!==!1&&(e.disable(L),_[L]=!1)}function ee(L,le){return S[L]!==le?(e.bindFramebuffer(L,le),S[L]=le,L===e.DRAW_FRAMEBUFFER&&(S[e.FRAMEBUFFER]=le),L===e.FRAMEBUFFER&&(S[e.DRAW_FRAMEBUFFER]=le),!0):!1}function oe(L,le){let de=w,ve=!1;if(L){de=R.get(le),de===void 0&&(de=[],R.set(le,de));const re=L.textures;if(de.length!==re.length||de[0]!==e.COLOR_ATTACHMENT0){for(let te=0,Te=re.length;te<Te;te++)de[te]=e.COLOR_ATTACHMENT0+te;de.length=re.length,ve=!0}}else de[0]!==e.BACK&&(de[0]=e.BACK,ve=!0);ve&&e.drawBuffers(de)}function we(L){return I!==L?(e.useProgram(L),I=L,!0):!1}const be={[sn]:e.FUNC_ADD,[qo]:e.FUNC_SUBTRACT,[Ko]:e.FUNC_REVERSE_SUBTRACT};be[ts]=e.MIN,be[ns]=e.MAX;const x={[lr]:e.ZERO,[cr]:e.ONE,[sr]:e.SRC_COLOR,[rr]:e.SRC_ALPHA,[or]:e.SRC_ALPHA_SATURATE,[ar]:e.DST_COLOR,[ir]:e.DST_ALPHA,[nr]:e.ONE_MINUS_SRC_COLOR,[tr]:e.ONE_MINUS_SRC_ALPHA,[er]:e.ONE_MINUS_DST_COLOR,[Jo]:e.ONE_MINUS_DST_ALPHA,[Qo]:e.CONSTANT_COLOR,[jo]:e.ONE_MINUS_CONSTANT_COLOR,[$o]:e.CONSTANT_ALPHA,[Zo]:e.ONE_MINUS_CONSTANT_ALPHA};function Oe(L,le,de,ve,re,te,Te,Fe,Je,qe){if(L===Xt){C===!0&&(q(e.BLEND),C=!1);return}if(C===!1&&(k(e.BLEND),C=!0),L!==Ir){if(L!==f||qe!==u){if((o!==sn||A!==sn)&&(e.blendEquation(e.FUNC_ADD),o=sn,A=sn),qe)switch(L){case Ln:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _a:e.blendFunc(e.ONE,e.ONE);break;case ma:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ha:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ln:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _a:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ma:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ha:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}D=null,b=null,B=null,U=null,G.set(0,0,0),Y=0,f=L,u=qe}return}re=re||le,te=te||de,Te=Te||ve,(le!==o||re!==A)&&(e.blendEquationSeparate(be[le],be[re]),o=le,A=re),(de!==D||ve!==b||te!==B||Te!==U)&&(e.blendFuncSeparate(x[de],x[ve],x[te],x[Te]),D=de,b=ve,B=te,U=Te),(Fe.equals(G)===!1||Je!==Y)&&(e.blendColor(Fe.r,Fe.g,Fe.b,Je),G.copy(Fe),Y=Je),f=L,u=!1}function xe(L,le){L.side===St?q(e.CULL_FACE):k(e.CULL_FACE);let de=L.side===At;le&&(de=!de),ke(de),L.blending===Ln&&L.transparent===!1?Oe(Xt):Oe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),m.setFunc(L.depthFunc),m.setTest(L.depthTest),m.setMask(L.depthWrite),a.setMask(L.colorWrite);const ve=L.stencilWrite;d.setTest(ve),ve&&(d.setMask(L.stencilWriteMask),d.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),d.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ee(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?k(e.SAMPLE_ALPHA_TO_COVERAGE):q(e.SAMPLE_ALPHA_TO_COVERAGE)}function ke(L){p!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),p=L)}function Se(L){L!==Lr?(k(e.CULL_FACE),L!==M&&(L===pa?e.cullFace(e.BACK):L===Ur?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):q(e.CULL_FACE),M=L}function nt(L){L!==j&&(Z&&e.lineWidth(L),j=L)}function Ee(L,le,de){L?(k(e.POLYGON_OFFSET_FILL),($!==le||K!==de)&&(e.polygonOffset(le,de),$=le,K=de)):q(e.POLYGON_OFFSET_FILL)}function Ve(L){L?k(e.SCISSOR_TEST):q(e.SCISSOR_TEST)}function ut(L){L===void 0&&(L=e.TEXTURE0+ne-1),_e!==L&&(e.activeTexture(L),_e=L)}function rt(L,le,de){de===void 0&&(_e===null?de=e.TEXTURE0+ne-1:de=_e);let ve=s[de];ve===void 0&&(ve={type:void 0,texture:void 0},s[de]=ve),(ve.type!==L||ve.texture!==le)&&(_e!==de&&(e.activeTexture(de),_e=de),e.bindTexture(L,le||H[L]),ve.type=L,ve.texture=le)}function E(){const L=s[_e];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function l(){try{e.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{e.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{e.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{e.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{e.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(){try{e.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{e.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{e.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{e.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(){try{e.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(L){y.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),y.copy(L))}function Ie(L){N.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),N.copy(L))}function Ce(L,le){let de=v.get(le);de===void 0&&(de=new WeakMap,v.set(le,de));let ve=de.get(L);ve===void 0&&(ve=e.getUniformBlockIndex(le,L.name),de.set(L,ve))}function pe(L,le){const ve=v.get(le).get(L);T.get(le)!==ve&&(e.uniformBlockBinding(le,ve,L.__bindingPointIndex),T.set(le,ve))}function Ge(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),m.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),_={},_e=null,s={},S={},R=new WeakMap,w=[],I=null,C=!1,f=null,o=null,D=null,b=null,A=null,B=null,U=null,G=new Ke(0,0,0),Y=0,u=!1,p=null,M=null,j=null,$=null,K=null,y.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),a.reset(),m.reset(),d.reset()}return{buffers:{color:a,depth:m,stencil:d},enable:k,disable:q,bindFramebuffer:ee,drawBuffers:oe,useProgram:we,setBlending:Oe,setMaterial:xe,setFlipSided:ke,setCullFace:Se,setLineWidth:nt,setPolygonOffset:Ee,setScissorTest:Ve,activeTexture:ut,bindTexture:rt,unbindTexture:E,compressedTexImage2D:l,compressedTexImage3D:V,texImage2D:Re,texImage3D:ce,updateUBOMapping:Ce,uniformBlockBinding:pe,texStorage2D:fe,texStorage3D:Ae,texSubImage2D:J,texSubImage3D:ae,compressedTexSubImage2D:Q,compressedTexSubImage3D:Pe,scissor:me,viewport:Ie,reset:Ge}}function Wd(e,t,n,i,r,a,m){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,T=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new We,_=new WeakMap;let S;const R=new WeakMap;let w=!1;try{w=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function I(E,l){return w?new OffscreenCanvas(E,l):jr("canvas")}function C(E,l,V){let J=1;const ae=rt(E);if((ae.width>V||ae.height>V)&&(J=V/Math.max(ae.width,ae.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Q=Math.floor(J*ae.width),Pe=Math.floor(J*ae.height);S===void 0&&(S=I(Q,Pe));const fe=l?I(Q,Pe):S;return fe.width=Q,fe.height=Pe,fe.getContext("2d").drawImage(E,0,0,Q,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Q+"x"+Pe+")."),fe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),E;return E}function f(E){return E.generateMipmaps}function o(E){e.generateMipmap(E)}function D(E){return E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?e.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(E,l,V,J,ae=!1){if(E!==null){if(e[E]!==void 0)return e[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Q=l;if(l===e.RED&&(V===e.FLOAT&&(Q=e.R32F),V===e.HALF_FLOAT&&(Q=e.R16F),V===e.UNSIGNED_BYTE&&(Q=e.R8)),l===e.RED_INTEGER&&(V===e.UNSIGNED_BYTE&&(Q=e.R8UI),V===e.UNSIGNED_SHORT&&(Q=e.R16UI),V===e.UNSIGNED_INT&&(Q=e.R32UI),V===e.BYTE&&(Q=e.R8I),V===e.SHORT&&(Q=e.R16I),V===e.INT&&(Q=e.R32I)),l===e.RG&&(V===e.FLOAT&&(Q=e.RG32F),V===e.HALF_FLOAT&&(Q=e.RG16F),V===e.UNSIGNED_BYTE&&(Q=e.RG8)),l===e.RG_INTEGER&&(V===e.UNSIGNED_BYTE&&(Q=e.RG8UI),V===e.UNSIGNED_SHORT&&(Q=e.RG16UI),V===e.UNSIGNED_INT&&(Q=e.RG32UI),V===e.BYTE&&(Q=e.RG8I),V===e.SHORT&&(Q=e.RG16I),V===e.INT&&(Q=e.RG32I)),l===e.RGB_INTEGER&&(V===e.UNSIGNED_BYTE&&(Q=e.RGB8UI),V===e.UNSIGNED_SHORT&&(Q=e.RGB16UI),V===e.UNSIGNED_INT&&(Q=e.RGB32UI),V===e.BYTE&&(Q=e.RGB8I),V===e.SHORT&&(Q=e.RGB16I),V===e.INT&&(Q=e.RGB32I)),l===e.RGBA_INTEGER&&(V===e.UNSIGNED_BYTE&&(Q=e.RGBA8UI),V===e.UNSIGNED_SHORT&&(Q=e.RGBA16UI),V===e.UNSIGNED_INT&&(Q=e.RGBA32UI),V===e.BYTE&&(Q=e.RGBA8I),V===e.SHORT&&(Q=e.RGBA16I),V===e.INT&&(Q=e.RGBA32I)),l===e.RGB&&V===e.UNSIGNED_INT_5_9_9_9_REV&&(Q=e.RGB9_E5),l===e.RGBA){const Pe=ae?go:st.getTransfer(J);V===e.FLOAT&&(Q=e.RGBA32F),V===e.HALF_FLOAT&&(Q=e.RGBA16F),V===e.UNSIGNED_BYTE&&(Q=Pe===tt?e.SRGB8_ALPHA8:e.RGBA8),V===e.UNSIGNED_SHORT_4_4_4_4&&(Q=e.RGBA4),V===e.UNSIGNED_SHORT_5_5_5_1&&(Q=e.RGB5_A1)}return(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function A(E,l){let V;return E?l===null||l===gn||l===_n?V=e.DEPTH24_STENCIL8:l===Wt?V=e.DEPTH32F_STENCIL8:l===Gn&&(V=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):l===null||l===gn||l===_n?V=e.DEPTH_COMPONENT24:l===Wt?V=e.DEPTH_COMPONENT32F:l===Gn&&(V=e.DEPTH_COMPONENT16),V}function B(E,l){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==dn&&E.minFilter!==$t?Math.log2(Math.max(l.width,l.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?l.mipmaps.length:1}function U(E){const l=E.target;l.removeEventListener("dispose",U),Y(l),l.isVideoTexture&&_.delete(l)}function G(E){const l=E.target;l.removeEventListener("dispose",G),p(l)}function Y(E){const l=i.get(E);if(l.__webglInit===void 0)return;const V=E.source,J=R.get(V);if(J){const ae=J[l.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&u(E),Object.keys(J).length===0&&R.delete(V)}i.remove(E)}function u(E){const l=i.get(E);e.deleteTexture(l.__webglTexture);const V=E.source,J=R.get(V);delete J[l.__cacheKey],m.memory.textures--}function p(E){const l=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(l.__webglFramebuffer[J]))for(let ae=0;ae<l.__webglFramebuffer[J].length;ae++)e.deleteFramebuffer(l.__webglFramebuffer[J][ae]);else e.deleteFramebuffer(l.__webglFramebuffer[J]);l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer[J])}else{if(Array.isArray(l.__webglFramebuffer))for(let J=0;J<l.__webglFramebuffer.length;J++)e.deleteFramebuffer(l.__webglFramebuffer[J]);else e.deleteFramebuffer(l.__webglFramebuffer);if(l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer),l.__webglMultisampledFramebuffer&&e.deleteFramebuffer(l.__webglMultisampledFramebuffer),l.__webglColorRenderbuffer)for(let J=0;J<l.__webglColorRenderbuffer.length;J++)l.__webglColorRenderbuffer[J]&&e.deleteRenderbuffer(l.__webglColorRenderbuffer[J]);l.__webglDepthRenderbuffer&&e.deleteRenderbuffer(l.__webglDepthRenderbuffer)}const V=E.textures;for(let J=0,ae=V.length;J<ae;J++){const Q=i.get(V[J]);Q.__webglTexture&&(e.deleteTexture(Q.__webglTexture),m.memory.textures--),i.remove(V[J])}i.remove(E)}let M=0;function j(){M=0}function $(){const E=M;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),M+=1,E}function K(E){const l=[];return l.push(E.wrapS),l.push(E.wrapT),l.push(E.wrapR||0),l.push(E.magFilter),l.push(E.minFilter),l.push(E.anisotropy),l.push(E.internalFormat),l.push(E.format),l.push(E.type),l.push(E.generateMipmaps),l.push(E.premultiplyAlpha),l.push(E.flipY),l.push(E.unpackAlignment),l.push(E.colorSpace),l.join()}function ne(E,l){const V=i.get(E);if(E.isVideoTexture&&Ve(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){const J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(V,E,l);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+l)}function Z(E,l){const V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){H(V,E,l);return}n.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+l)}function ie(E,l){const V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){H(V,E,l);return}n.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+l)}function X(E,l){const V=i.get(E);if(E.version>0&&V.__version!==E.version){k(V,E,l);return}n.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+l)}const _e={[ur]:e.REPEAT,[dr]:e.CLAMP_TO_EDGE,[fr]:e.MIRRORED_REPEAT},s={[dn]:e.NEAREST,[pr]:e.NEAREST_MIPMAP_NEAREST,[bn]:e.NEAREST_MIPMAP_LINEAR,[$t]:e.LINEAR,[$n]:e.LINEAR_MIPMAP_NEAREST,[cn]:e.LINEAR_MIPMAP_LINEAR},c={[Sr]:e.NEVER,[Er]:e.ALWAYS,[vr]:e.LESS,[ao]:e.LEQUAL,[gr]:e.EQUAL,[_r]:e.GEQUAL,[mr]:e.GREATER,[hr]:e.NOTEQUAL};function g(E,l){if(l.type===Wt&&t.has("OES_texture_float_linear")===!1&&(l.magFilter===$t||l.magFilter===$n||l.magFilter===bn||l.magFilter===cn||l.minFilter===$t||l.minFilter===$n||l.minFilter===bn||l.minFilter===cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(E,e.TEXTURE_WRAP_S,_e[l.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,_e[l.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,_e[l.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,s[l.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,s[l.minFilter]),l.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,c[l.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(l.magFilter===dn||l.minFilter!==bn&&l.minFilter!==cn||l.type===Wt&&t.has("OES_texture_float_linear")===!1)return;if(l.anisotropy>1||i.get(l).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(l.anisotropy,r.getMaxAnisotropy())),i.get(l).__currentAnisotropy=l.anisotropy}}}function y(E,l){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,l.addEventListener("dispose",U));const J=l.source;let ae=R.get(J);ae===void 0&&(ae={},R.set(J,ae));const Q=K(l);if(Q!==E.__cacheKey){ae[Q]===void 0&&(ae[Q]={texture:e.createTexture(),usedTimes:0},m.memory.textures++,V=!0),ae[Q].usedTimes++;const Pe=ae[E.__cacheKey];Pe!==void 0&&(ae[E.__cacheKey].usedTimes--,Pe.usedTimes===0&&u(l)),E.__cacheKey=Q,E.__webglTexture=ae[Q].texture}return V}function N(E,l,V){return Math.floor(Math.floor(E/V)/l)}function P(E,l,V,J){const Q=E.updateRanges;if(Q.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,l.width,l.height,V,J,l.data);else{Q.sort((ce,me)=>ce.start-me.start);let Pe=0;for(let ce=1;ce<Q.length;ce++){const me=Q[Pe],Ie=Q[ce],Ce=me.start+me.count,pe=N(Ie.start,l.width,4),Ge=N(me.start,l.width,4);Ie.start<=Ce+1&&pe===Ge&&N(Ie.start+Ie.count-1,l.width,4)===pe?me.count=Math.max(me.count,Ie.start+Ie.count-me.start):(++Pe,Q[Pe]=Ie)}Q.length=Pe+1;const fe=e.getParameter(e.UNPACK_ROW_LENGTH),Ae=e.getParameter(e.UNPACK_SKIP_PIXELS),Re=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,l.width);for(let ce=0,me=Q.length;ce<me;ce++){const Ie=Q[ce],Ce=Math.floor(Ie.start/4),pe=Math.ceil(Ie.count/4),Ge=Ce%l.width,L=Math.floor(Ce/l.width),le=pe,de=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ge),e.pixelStorei(e.UNPACK_SKIP_ROWS,L),n.texSubImage2D(e.TEXTURE_2D,0,Ge,L,le,de,V,J,l.data)}E.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,fe),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ae),e.pixelStorei(e.UNPACK_SKIP_ROWS,Re)}}function H(E,l,V){let J=e.TEXTURE_2D;(l.isDataArrayTexture||l.isCompressedArrayTexture)&&(J=e.TEXTURE_2D_ARRAY),l.isData3DTexture&&(J=e.TEXTURE_3D);const ae=y(E,l),Q=l.source;n.bindTexture(J,E.__webglTexture,e.TEXTURE0+V);const Pe=i.get(Q);if(Q.version!==Pe.__version||ae===!0){n.activeTexture(e.TEXTURE0+V);const fe=st.getPrimaries(st.workingColorSpace),Ae=l.colorSpace===Zt?null:st.getPrimaries(l.colorSpace),Re=l.colorSpace===Zt||fe===Ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ce=C(l.image,!1,r.maxTextureSize);ce=ut(l,ce);const me=a.convert(l.format,l.colorSpace),Ie=a.convert(l.type);let Ce=b(l.internalFormat,me,Ie,l.colorSpace,l.isVideoTexture);g(J,l);let pe;const Ge=l.mipmaps,L=l.isVideoTexture!==!0,le=Pe.__version===void 0||ae===!0,de=Q.dataReady,ve=B(l,ce);if(l.isDepthTexture)Ce=A(l.format===Fn,l.type),le&&(L?n.texStorage2D(e.TEXTURE_2D,1,Ce,ce.width,ce.height):n.texImage2D(e.TEXTURE_2D,0,Ce,ce.width,ce.height,0,me,Ie,null));else if(l.isDataTexture)if(Ge.length>0){L&&le&&n.texStorage2D(e.TEXTURE_2D,ve,Ce,Ge[0].width,Ge[0].height);for(let re=0,te=Ge.length;re<te;re++)pe=Ge[re],L?de&&n.texSubImage2D(e.TEXTURE_2D,re,0,0,pe.width,pe.height,me,Ie,pe.data):n.texImage2D(e.TEXTURE_2D,re,Ce,pe.width,pe.height,0,me,Ie,pe.data);l.generateMipmaps=!1}else L?(le&&n.texStorage2D(e.TEXTURE_2D,ve,Ce,ce.width,ce.height),de&&P(l,ce,me,Ie)):n.texImage2D(e.TEXTURE_2D,0,Ce,ce.width,ce.height,0,me,Ie,ce.data);else if(l.isCompressedTexture)if(l.isCompressedArrayTexture){L&&le&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ve,Ce,Ge[0].width,Ge[0].height,ce.depth);for(let re=0,te=Ge.length;re<te;re++)if(pe=Ge[re],l.format!==Ut)if(me!==null)if(L){if(de)if(l.layerUpdates.size>0){const Te=va(pe.width,pe.height,l.format,l.type);for(const Fe of l.layerUpdates){const Je=pe.data.subarray(Fe*Te/pe.data.BYTES_PER_ELEMENT,(Fe+1)*Te/pe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,Fe,pe.width,pe.height,1,me,Je)}l.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,pe.width,pe.height,ce.depth,me,pe.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,re,Ce,pe.width,pe.height,ce.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?de&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,pe.width,pe.height,ce.depth,me,Ie,pe.data):n.texImage3D(e.TEXTURE_2D_ARRAY,re,Ce,pe.width,pe.height,ce.depth,0,me,Ie,pe.data)}else{L&&le&&n.texStorage2D(e.TEXTURE_2D,ve,Ce,Ge[0].width,Ge[0].height);for(let re=0,te=Ge.length;re<te;re++)pe=Ge[re],l.format!==Ut?me!==null?L?de&&n.compressedTexSubImage2D(e.TEXTURE_2D,re,0,0,pe.width,pe.height,me,pe.data):n.compressedTexImage2D(e.TEXTURE_2D,re,Ce,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?de&&n.texSubImage2D(e.TEXTURE_2D,re,0,0,pe.width,pe.height,me,Ie,pe.data):n.texImage2D(e.TEXTURE_2D,re,Ce,pe.width,pe.height,0,me,Ie,pe.data)}else if(l.isDataArrayTexture)if(L){if(le&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ve,Ce,ce.width,ce.height,ce.depth),de)if(l.layerUpdates.size>0){const re=va(ce.width,ce.height,l.format,l.type);for(const te of l.layerUpdates){const Te=ce.data.subarray(te*re/ce.data.BYTES_PER_ELEMENT,(te+1)*re/ce.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,te,ce.width,ce.height,1,me,Ie,Te)}l.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,me,Ie,ce.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ce,ce.width,ce.height,ce.depth,0,me,Ie,ce.data);else if(l.isData3DTexture)L?(le&&n.texStorage3D(e.TEXTURE_3D,ve,Ce,ce.width,ce.height,ce.depth),de&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,me,Ie,ce.data)):n.texImage3D(e.TEXTURE_3D,0,Ce,ce.width,ce.height,ce.depth,0,me,Ie,ce.data);else if(l.isFramebufferTexture){if(le)if(L)n.texStorage2D(e.TEXTURE_2D,ve,Ce,ce.width,ce.height);else{let re=ce.width,te=ce.height;for(let Te=0;Te<ve;Te++)n.texImage2D(e.TEXTURE_2D,Te,Ce,re,te,0,me,Ie,null),re>>=1,te>>=1}}else if(Ge.length>0){if(L&&le){const re=rt(Ge[0]);n.texStorage2D(e.TEXTURE_2D,ve,Ce,re.width,re.height)}for(let re=0,te=Ge.length;re<te;re++)pe=Ge[re],L?de&&n.texSubImage2D(e.TEXTURE_2D,re,0,0,me,Ie,pe):n.texImage2D(e.TEXTURE_2D,re,Ce,me,Ie,pe);l.generateMipmaps=!1}else if(L){if(le){const re=rt(ce);n.texStorage2D(e.TEXTURE_2D,ve,Ce,re.width,re.height)}de&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,me,Ie,ce)}else n.texImage2D(e.TEXTURE_2D,0,Ce,me,Ie,ce);f(l)&&o(J),Pe.__version=Q.version,l.onUpdate&&l.onUpdate(l)}E.__version=l.version}function k(E,l,V){if(l.image.length!==6)return;const J=y(E,l),ae=l.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+V);const Q=i.get(ae);if(ae.version!==Q.__version||J===!0){n.activeTexture(e.TEXTURE0+V);const Pe=st.getPrimaries(st.workingColorSpace),fe=l.colorSpace===Zt?null:st.getPrimaries(l.colorSpace),Ae=l.colorSpace===Zt||Pe===fe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Re=l.isCompressedTexture||l.image[0].isCompressedTexture,ce=l.image[0]&&l.image[0].isDataTexture,me=[];for(let te=0;te<6;te++)!Re&&!ce?me[te]=C(l.image[te],!0,r.maxCubemapSize):me[te]=ce?l.image[te].image:l.image[te],me[te]=ut(l,me[te]);const Ie=me[0],Ce=a.convert(l.format,l.colorSpace),pe=a.convert(l.type),Ge=b(l.internalFormat,Ce,pe,l.colorSpace),L=l.isVideoTexture!==!0,le=Q.__version===void 0||J===!0,de=ae.dataReady;let ve=B(l,Ie);g(e.TEXTURE_CUBE_MAP,l);let re;if(Re){L&&le&&n.texStorage2D(e.TEXTURE_CUBE_MAP,ve,Ge,Ie.width,Ie.height);for(let te=0;te<6;te++){re=me[te].mipmaps;for(let Te=0;Te<re.length;Te++){const Fe=re[Te];l.format!==Ut?Ce!==null?L?de&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,0,0,Fe.width,Fe.height,Ce,Fe.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,Ge,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?de&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,0,0,Fe.width,Fe.height,Ce,pe,Fe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,Ge,Fe.width,Fe.height,0,Ce,pe,Fe.data)}}}else{if(re=l.mipmaps,L&&le){re.length>0&&ve++;const te=rt(me[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ve,Ge,te.width,te.height)}for(let te=0;te<6;te++)if(ce){L?de&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,me[te].width,me[te].height,Ce,pe,me[te].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ge,me[te].width,me[te].height,0,Ce,pe,me[te].data);for(let Te=0;Te<re.length;Te++){const Je=re[Te].image[te].image;L?de&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,0,0,Je.width,Je.height,Ce,pe,Je.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,Ge,Je.width,Je.height,0,Ce,pe,Je.data)}}else{L?de&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ce,pe,me[te]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ge,Ce,pe,me[te]);for(let Te=0;Te<re.length;Te++){const Fe=re[Te];L?de&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,0,0,Ce,pe,Fe.image[te]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,Ge,Ce,pe,Fe.image[te])}}}f(l)&&o(e.TEXTURE_CUBE_MAP),Q.__version=ae.version,l.onUpdate&&l.onUpdate(l)}E.__version=l.version}function q(E,l,V,J,ae,Q){const Pe=a.convert(V.format,V.colorSpace),fe=a.convert(V.type),Ae=b(V.internalFormat,Pe,fe,V.colorSpace),Re=i.get(l),ce=i.get(V);if(ce.__renderTarget=l,!Re.__hasExternalTextures){const me=Math.max(1,l.width>>Q),Ie=Math.max(1,l.height>>Q);ae===e.TEXTURE_3D||ae===e.TEXTURE_2D_ARRAY?n.texImage3D(ae,Q,Ae,me,Ie,l.depth,0,Pe,fe,null):n.texImage2D(ae,Q,Ae,me,Ie,0,Pe,fe,null)}n.bindFramebuffer(e.FRAMEBUFFER,E),Ee(l)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,J,ae,ce.__webglTexture,0,nt(l)):(ae===e.TEXTURE_2D||ae>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,J,ae,ce.__webglTexture,Q),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ee(E,l,V){if(e.bindRenderbuffer(e.RENDERBUFFER,E),l.depthBuffer){const J=l.depthTexture,ae=J&&J.isDepthTexture?J.type:null,Q=A(l.stencilBuffer,ae),Pe=l.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=nt(l);Ee(l)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe,Q,l.width,l.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe,Q,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,Q,l.width,l.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Pe,e.RENDERBUFFER,E)}else{const J=l.textures;for(let ae=0;ae<J.length;ae++){const Q=J[ae],Pe=a.convert(Q.format,Q.colorSpace),fe=a.convert(Q.type),Ae=b(Q.internalFormat,Pe,fe,Q.colorSpace),Re=nt(l);V&&Ee(l)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Re,Ae,l.width,l.height):Ee(l)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Re,Ae,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,Ae,l.width,l.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function oe(E,l){if(l&&l.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(l.depthTexture&&l.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(l.depthTexture);J.__renderTarget=l,(!J.__webglTexture||l.depthTexture.image.width!==l.width||l.depthTexture.image.height!==l.height)&&(l.depthTexture.image.width=l.width,l.depthTexture.image.height=l.height,l.depthTexture.needsUpdate=!0),ne(l.depthTexture,0);const ae=J.__webglTexture,Q=nt(l);if(l.depthTexture.format===Ci)Ee(l)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ae,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ae,0);else if(l.depthTexture.format===Fn)Ee(l)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ae,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function we(E){const l=i.get(E),V=E.isWebGLCubeRenderTarget===!0;if(l.__boundDepthTexture!==E.depthTexture){const J=E.depthTexture;if(l.__depthDisposeCallback&&l.__depthDisposeCallback(),J){const ae=()=>{delete l.__boundDepthTexture,delete l.__depthDisposeCallback,J.removeEventListener("dispose",ae)};J.addEventListener("dispose",ae),l.__depthDisposeCallback=ae}l.__boundDepthTexture=J}if(E.depthTexture&&!l.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const J=E.texture.mipmaps;J&&J.length>0?oe(l.__webglFramebuffer[0],E):oe(l.__webglFramebuffer,E)}else if(V){l.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[J]),l.__webglDepthbuffer[J]===void 0)l.__webglDepthbuffer[J]=e.createRenderbuffer(),ee(l.__webglDepthbuffer[J],E,!1);else{const ae=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=l.__webglDepthbuffer[J];e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,Q)}}else{const J=E.texture.mipmaps;if(J&&J.length>0?n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),l.__webglDepthbuffer===void 0)l.__webglDepthbuffer=e.createRenderbuffer(),ee(l.__webglDepthbuffer,E,!1);else{const ae=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=l.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,Q)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(E,l,V){const J=i.get(E);l!==void 0&&q(J.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),V!==void 0&&we(E)}function x(E){const l=E.texture,V=i.get(E),J=i.get(l);E.addEventListener("dispose",G);const ae=E.textures,Q=E.isWebGLCubeRenderTarget===!0,Pe=ae.length>1;if(Pe||(J.__webglTexture===void 0&&(J.__webglTexture=e.createTexture()),J.__version=l.version,m.memory.textures++),Q){V.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(l.mipmaps&&l.mipmaps.length>0){V.__webglFramebuffer[fe]=[];for(let Ae=0;Ae<l.mipmaps.length;Ae++)V.__webglFramebuffer[fe][Ae]=e.createFramebuffer()}else V.__webglFramebuffer[fe]=e.createFramebuffer()}else{if(l.mipmaps&&l.mipmaps.length>0){V.__webglFramebuffer=[];for(let fe=0;fe<l.mipmaps.length;fe++)V.__webglFramebuffer[fe]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(Pe)for(let fe=0,Ae=ae.length;fe<Ae;fe++){const Re=i.get(ae[fe]);Re.__webglTexture===void 0&&(Re.__webglTexture=e.createTexture(),m.memory.textures++)}if(E.samples>0&&Ee(E)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let fe=0;fe<ae.length;fe++){const Ae=ae[fe];V.__webglColorRenderbuffer[fe]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[fe]);const Re=a.convert(Ae.format,Ae.colorSpace),ce=a.convert(Ae.type),me=b(Ae.internalFormat,Re,ce,Ae.colorSpace,E.isXRRenderTarget===!0),Ie=nt(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ie,me,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,V.__webglColorRenderbuffer[fe])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=e.createRenderbuffer(),ee(V.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Q){n.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),g(e.TEXTURE_CUBE_MAP,l);for(let fe=0;fe<6;fe++)if(l.mipmaps&&l.mipmaps.length>0)for(let Ae=0;Ae<l.mipmaps.length;Ae++)q(V.__webglFramebuffer[fe][Ae],E,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ae);else q(V.__webglFramebuffer[fe],E,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);f(l)&&o(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Pe){for(let fe=0,Ae=ae.length;fe<Ae;fe++){const Re=ae[fe],ce=i.get(Re);let me=e.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(me=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(me,ce.__webglTexture),g(me,Re),q(V.__webglFramebuffer,E,Re,e.COLOR_ATTACHMENT0+fe,me,0),f(Re)&&o(me)}n.unbindTexture()}else{let fe=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(fe=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(fe,J.__webglTexture),g(fe,l),l.mipmaps&&l.mipmaps.length>0)for(let Ae=0;Ae<l.mipmaps.length;Ae++)q(V.__webglFramebuffer[Ae],E,l,e.COLOR_ATTACHMENT0,fe,Ae);else q(V.__webglFramebuffer,E,l,e.COLOR_ATTACHMENT0,fe,0);f(l)&&o(fe),n.unbindTexture()}E.depthBuffer&&we(E)}function Oe(E){const l=E.textures;for(let V=0,J=l.length;V<J;V++){const ae=l[V];if(f(ae)){const Q=D(E),Pe=i.get(ae).__webglTexture;n.bindTexture(Q,Pe),o(Q),n.unbindTexture()}}}const xe=[],ke=[];function Se(E){if(E.samples>0){if(Ee(E)===!1){const l=E.textures,V=E.width,J=E.height;let ae=e.COLOR_BUFFER_BIT;const Q=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Pe=i.get(E),fe=l.length>1;if(fe)for(let Re=0;Re<l.length;Re++)n.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Ae=E.texture.mipmaps;Ae&&Ae.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Re=0;Re<l.length;Re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ae|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ae|=e.STENCIL_BUFFER_BIT)),fe){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const ce=i.get(l[Re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ce,0)}e.blitFramebuffer(0,0,V,J,0,0,V,J,ae,e.NEAREST),T===!0&&(xe.length=0,ke.length=0,xe.push(e.COLOR_ATTACHMENT0+Re),E.depthBuffer&&E.resolveDepthBuffer===!1&&(xe.push(Q),ke.push(Q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ke)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),fe)for(let Re=0;Re<l.length;Re++){n.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.RENDERBUFFER,Pe.__webglColorRenderbuffer[Re]);const ce=i.get(l[Re]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.TEXTURE_2D,ce,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&T){const l=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[l])}}}function nt(E){return Math.min(r.maxSamples,E.samples)}function Ee(E){const l=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&l.__useRenderToTexture!==!1}function Ve(E){const l=m.render.frame;_.get(E)!==l&&(_.set(E,l),E.update())}function ut(E,l){const V=E.colorSpace,J=E.format,ae=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==kn&&V!==Zt&&(st.getTransfer(V)===tt?(J!==Ut||ae!==Yt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),l}function rt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(v.width=E.naturalWidth||E.width,v.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(v.width=E.displayWidth,v.height=E.displayHeight):(v.width=E.width,v.height=E.height),v}this.allocateTextureUnit=$,this.resetTextureUnits=j,this.setTexture2D=ne,this.setTexture2DArray=Z,this.setTexture3D=ie,this.setTextureCube=X,this.rebindTextures=be,this.setupRenderTarget=x,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Ee}function Xd(e,t){function n(i,r=Zt){let a;const m=st.getTransfer(r);if(i===Yt)return e.UNSIGNED_BYTE;if(i===so)return e.UNSIGNED_SHORT_4_4_4_4;if(i===co)return e.UNSIGNED_SHORT_5_5_5_1;if(i===br)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ar)return e.BYTE;if(i===Rr)return e.SHORT;if(i===Gn)return e.UNSIGNED_SHORT;if(i===lo)return e.INT;if(i===gn)return e.UNSIGNED_INT;if(i===Wt)return e.FLOAT;if(i===Vn)return e.HALF_FLOAT;if(i===Cr)return e.ALPHA;if(i===Pr)return e.RGB;if(i===Ut)return e.RGBA;if(i===Ci)return e.DEPTH_COMPONENT;if(i===Fn)return e.DEPTH_STENCIL;if(i===wr)return e.RED;if(i===fo)return e.RED_INTEGER;if(i===yr)return e.RG;if(i===uo)return e.RG_INTEGER;if(i===po)return e.RGBA_INTEGER;if(i===jn||i===Qn||i===Jn||i===ei)if(m===tt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===jn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ei)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===jn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qn)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jn)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ei)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vi||i===ki||i===zi||i===Wi)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Vi)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ki)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zi)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wi)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xi||i===Yi||i===Ki)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Xi||i===Yi)return m===tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ki)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qi||i===Zi||i===$i||i===ji||i===Qi||i===Ji||i===ea||i===ta||i===na||i===ia||i===aa||i===oa||i===ra||i===sa)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===qi)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zi)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$i)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ji)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qi)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ji)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ea)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ta)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===na)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ia)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===aa)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oa)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ra)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sa)return m===tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ti||i===ca||i===la)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===ti)return m===tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ca)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===la)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dr||i===fa||i===da||i===ua)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===ti)return a.COMPRESSED_RED_RGTC1_EXT;if(i===fa)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===da)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ua)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_n?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}class Lo extends _o{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}}const Yd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kd=`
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

}`;class qd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new Lo(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new wt({vertexShader:Yd,fragmentShader:Kd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new pt(new Sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zd extends Wo{constructor(t,n){super();const i=this;let r=null,a=1,m=null,d="local-floor",T=1,v=null,_=null,S=null,R=null,w=null,I=null;const C=new qd,f={},o=n.getContextAttributes();let D=null,b=null;const A=[],B=[],U=new We;let G=null;const Y=new Dn;Y.viewport=new Et;const u=new Dn;u.viewport=new Et;const p=[Y,u],M=new Xo;let j=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let H=A[P];return H===void 0&&(H=new Zn,A[P]=H),H.getTargetRaySpace()},this.getControllerGrip=function(P){let H=A[P];return H===void 0&&(H=new Zn,A[P]=H),H.getGripSpace()},this.getHand=function(P){let H=A[P];return H===void 0&&(H=new Zn,A[P]=H),H.getHandSpace()};function K(P){const H=B.indexOf(P.inputSource);if(H===-1)return;const k=A[H];k!==void 0&&(k.update(P.inputSource,P.frame,v||m),k.dispatchEvent({type:P.type,data:P.inputSource}))}function ne(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",ne),r.removeEventListener("inputsourceschange",Z);for(let P=0;P<A.length;P++){const H=B[P];H!==null&&(B[P]=null,A[P].disconnect(H))}j=null,$=null,C.reset();for(const P in f)delete f[P];t.setRenderTarget(D),w=null,R=null,S=null,r=null,b=null,N.stop(),i.isPresenting=!1,t.setPixelRatio(G),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){a=P,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){d=P,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return v||m},this.setReferenceSpace=function(P){v=P},this.getBaseLayer=function(){return R!==null?R:w},this.getBinding=function(){return S},this.getFrame=function(){return I},this.getSession=function(){return r},this.setSession=async function(P){if(r=P,r!==null){if(D=t.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",ne),r.addEventListener("inputsourceschange",Z),o.xrCompatible!==!0&&await n.makeXRCompatible(),G=t.getPixelRatio(),t.getSize(U),typeof XRWebGLBinding<"u"&&(S=new XRWebGLBinding(r,n)),S!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,q=null,ee=null;o.depth&&(ee=o.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,k=o.stencil?Fn:Ci,q=o.stencil?_n:gn);const oe={colorFormat:n.RGBA8,depthFormat:ee,scaleFactor:a};R=S.createProjectionLayer(oe),r.updateRenderState({layers:[R]}),t.setPixelRatio(1),t.setSize(R.textureWidth,R.textureHeight,!1),b=new nn(R.textureWidth,R.textureHeight,{format:Ut,type:Yt,depthTexture:new io(R.textureWidth,R.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:o.stencil,colorSpace:t.outputColorSpace,samples:o.antialias?4:0,resolveDepthBuffer:R.ignoreDepthValues===!1,resolveStencilBuffer:R.ignoreDepthValues===!1})}else{const k={antialias:o.antialias,alpha:!0,depth:o.depth,stencil:o.stencil,framebufferScaleFactor:a};w=new XRWebGLLayer(r,n,k),r.updateRenderState({baseLayer:w}),t.setPixelRatio(1),t.setSize(w.framebufferWidth,w.framebufferHeight,!1),b=new nn(w.framebufferWidth,w.framebufferHeight,{format:Ut,type:Yt,colorSpace:t.outputColorSpace,stencilBuffer:o.stencil,resolveDepthBuffer:w.ignoreDepthValues===!1,resolveStencilBuffer:w.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(T),v=null,m=await r.requestReferenceSpace(d),N.setContext(r),N.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function Z(P){for(let H=0;H<P.removed.length;H++){const k=P.removed[H],q=B.indexOf(k);q>=0&&(B[q]=null,A[q].disconnect(k))}for(let H=0;H<P.added.length;H++){const k=P.added[H];let q=B.indexOf(k);if(q===-1){for(let oe=0;oe<A.length;oe++)if(oe>=B.length){B.push(k),q=oe;break}else if(B[oe]===null){B[oe]=k,q=oe;break}if(q===-1)break}const ee=A[q];ee&&ee.connect(k)}}const ie=new De,X=new De;function _e(P,H,k){ie.setFromMatrixPosition(H.matrixWorld),X.setFromMatrixPosition(k.matrixWorld);const q=ie.distanceTo(X),ee=H.projectionMatrix.elements,oe=k.projectionMatrix.elements,we=ee[14]/(ee[10]-1),be=ee[14]/(ee[10]+1),x=(ee[9]+1)/ee[5],Oe=(ee[9]-1)/ee[5],xe=(ee[8]-1)/ee[0],ke=(oe[8]+1)/oe[0],Se=we*xe,nt=we*ke,Ee=q/(-xe+ke),Ve=Ee*-xe;if(H.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(Ve),P.translateZ(Ee),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),ee[10]===-1)P.projectionMatrix.copy(H.projectionMatrix),P.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const ut=we+Ee,rt=be+Ee,E=Se-Ve,l=nt+(q-Ve),V=x*be/rt*ut,J=Oe*be/rt*ut;P.projectionMatrix.makePerspective(E,l,V,J,ut,rt),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}}function s(P,H){H===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(H.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(r===null)return;let H=P.near,k=P.far;C.texture!==null&&(C.depthNear>0&&(H=C.depthNear),C.depthFar>0&&(k=C.depthFar)),M.near=u.near=Y.near=H,M.far=u.far=Y.far=k,(j!==M.near||$!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),j=M.near,$=M.far),M.layers.mask=P.layers.mask|6,Y.layers.mask=M.layers.mask&3,u.layers.mask=M.layers.mask&5;const q=P.parent,ee=M.cameras;s(M,q);for(let oe=0;oe<ee.length;oe++)s(ee[oe],q);ee.length===2?_e(M,Y,u):M.projectionMatrix.copy(Y.projectionMatrix),c(P,M,q)};function c(P,H,k){k===null?P.matrix.copy(H.matrixWorld):(P.matrix.copy(k.matrixWorld),P.matrix.invert(),P.matrix.multiply(H.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(H.projectionMatrix),P.projectionMatrixInverse.copy(H.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Yo*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(R===null&&w===null))return T},this.setFoveation=function(P){T=P,R!==null&&(R.fixedFoveation=P),w!==null&&w.fixedFoveation!==void 0&&(w.fixedFoveation=P)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(M)},this.getCameraTexture=function(P){return f[P]};let g=null;function y(P,H){if(_=H.getViewerPose(v||m),I=H,_!==null){const k=_.views;w!==null&&(t.setRenderTargetFramebuffer(b,w.framebuffer),t.setRenderTarget(b));let q=!1;k.length!==M.cameras.length&&(M.cameras.length=0,q=!0);for(let be=0;be<k.length;be++){const x=k[be];let Oe=null;if(w!==null)Oe=w.getViewport(x);else{const ke=S.getViewSubImage(R,x);Oe=ke.viewport,be===0&&(t.setRenderTargetTextures(b,ke.colorTexture,ke.depthStencilTexture),t.setRenderTarget(b))}let xe=p[be];xe===void 0&&(xe=new Dn,xe.layers.enable(be),xe.viewport=new Et,p[be]=xe),xe.matrix.fromArray(x.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(x.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),be===0&&(M.matrix.copy(xe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),q===!0&&M.cameras.push(xe)}const ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){const be=S.getDepthInformation(k[0]);be&&be.isValid&&be.texture&&C.init(be,r.renderState)}if(ee&&ee.includes("camera-access")&&(t.state.unbindTexture(),S))for(let be=0;be<k.length;be++){const x=k[be].camera;if(x){let Oe=f[x];Oe||(Oe=new Lo,f[x]=Oe);const xe=S.getCameraImage(x);Oe.sourceTexture=xe}}}for(let k=0;k<A.length;k++){const q=B[k],ee=A[k];q!==null&&ee!==void 0&&ee.update(q,H,v||m)}g&&g(P,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),I=null}const N=new Co;N.setAnimationLoop(y),this.setAnimationLoop=function(P){g=P},this.dispose=function(){}}}const Ht=new Pi,$d=new tn;function jd(e,t){function n(f,o){f.matrixAutoUpdate===!0&&f.updateMatrix(),o.value.copy(f.matrix)}function i(f,o){o.color.getRGB(f.fogColor.value,mo(e)),o.isFog?(f.fogNear.value=o.near,f.fogFar.value=o.far):o.isFogExp2&&(f.fogDensity.value=o.density)}function r(f,o,D,b,A){o.isMeshBasicMaterial||o.isMeshLambertMaterial?a(f,o):o.isMeshToonMaterial?(a(f,o),S(f,o)):o.isMeshPhongMaterial?(a(f,o),_(f,o)):o.isMeshStandardMaterial?(a(f,o),R(f,o),o.isMeshPhysicalMaterial&&w(f,o,A)):o.isMeshMatcapMaterial?(a(f,o),I(f,o)):o.isMeshDepthMaterial?a(f,o):o.isMeshDistanceMaterial?(a(f,o),C(f,o)):o.isMeshNormalMaterial?a(f,o):o.isLineBasicMaterial?(m(f,o),o.isLineDashedMaterial&&d(f,o)):o.isPointsMaterial?T(f,o,D,b):o.isSpriteMaterial?v(f,o):o.isShadowMaterial?(f.color.value.copy(o.color),f.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function a(f,o){f.opacity.value=o.opacity,o.color&&f.diffuse.value.copy(o.color),o.emissive&&f.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(f.map.value=o.map,n(o.map,f.mapTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,n(o.alphaMap,f.alphaMapTransform)),o.bumpMap&&(f.bumpMap.value=o.bumpMap,n(o.bumpMap,f.bumpMapTransform),f.bumpScale.value=o.bumpScale,o.side===At&&(f.bumpScale.value*=-1)),o.normalMap&&(f.normalMap.value=o.normalMap,n(o.normalMap,f.normalMapTransform),f.normalScale.value.copy(o.normalScale),o.side===At&&f.normalScale.value.negate()),o.displacementMap&&(f.displacementMap.value=o.displacementMap,n(o.displacementMap,f.displacementMapTransform),f.displacementScale.value=o.displacementScale,f.displacementBias.value=o.displacementBias),o.emissiveMap&&(f.emissiveMap.value=o.emissiveMap,n(o.emissiveMap,f.emissiveMapTransform)),o.specularMap&&(f.specularMap.value=o.specularMap,n(o.specularMap,f.specularMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest);const D=t.get(o),b=D.envMap,A=D.envMapRotation;b&&(f.envMap.value=b,Ht.copy(A),Ht.x*=-1,Ht.y*=-1,Ht.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ht.y*=-1,Ht.z*=-1),f.envMapRotation.value.setFromMatrix4($d.makeRotationFromEuler(Ht)),f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=o.reflectivity,f.ior.value=o.ior,f.refractionRatio.value=o.refractionRatio),o.lightMap&&(f.lightMap.value=o.lightMap,f.lightMapIntensity.value=o.lightMapIntensity,n(o.lightMap,f.lightMapTransform)),o.aoMap&&(f.aoMap.value=o.aoMap,f.aoMapIntensity.value=o.aoMapIntensity,n(o.aoMap,f.aoMapTransform))}function m(f,o){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,o.map&&(f.map.value=o.map,n(o.map,f.mapTransform))}function d(f,o){f.dashSize.value=o.dashSize,f.totalSize.value=o.dashSize+o.gapSize,f.scale.value=o.scale}function T(f,o,D,b){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,f.size.value=o.size*D,f.scale.value=b*.5,o.map&&(f.map.value=o.map,n(o.map,f.uvTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,n(o.alphaMap,f.alphaMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest)}function v(f,o){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,f.rotation.value=o.rotation,o.map&&(f.map.value=o.map,n(o.map,f.mapTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,n(o.alphaMap,f.alphaMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest)}function _(f,o){f.specular.value.copy(o.specular),f.shininess.value=Math.max(o.shininess,1e-4)}function S(f,o){o.gradientMap&&(f.gradientMap.value=o.gradientMap)}function R(f,o){f.metalness.value=o.metalness,o.metalnessMap&&(f.metalnessMap.value=o.metalnessMap,n(o.metalnessMap,f.metalnessMapTransform)),f.roughness.value=o.roughness,o.roughnessMap&&(f.roughnessMap.value=o.roughnessMap,n(o.roughnessMap,f.roughnessMapTransform)),o.envMap&&(f.envMapIntensity.value=o.envMapIntensity)}function w(f,o,D){f.ior.value=o.ior,o.sheen>0&&(f.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),f.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(f.sheenColorMap.value=o.sheenColorMap,n(o.sheenColorMap,f.sheenColorMapTransform)),o.sheenRoughnessMap&&(f.sheenRoughnessMap.value=o.sheenRoughnessMap,n(o.sheenRoughnessMap,f.sheenRoughnessMapTransform))),o.clearcoat>0&&(f.clearcoat.value=o.clearcoat,f.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(f.clearcoatMap.value=o.clearcoatMap,n(o.clearcoatMap,f.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,n(o.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(f.clearcoatNormalMap.value=o.clearcoatNormalMap,n(o.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===At&&f.clearcoatNormalScale.value.negate())),o.dispersion>0&&(f.dispersion.value=o.dispersion),o.iridescence>0&&(f.iridescence.value=o.iridescence,f.iridescenceIOR.value=o.iridescenceIOR,f.iridescenceThicknessMinimum.value=o.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=o.iridescenceThicknessRange[1],o.iridescenceMap&&(f.iridescenceMap.value=o.iridescenceMap,n(o.iridescenceMap,f.iridescenceMapTransform)),o.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=o.iridescenceThicknessMap,n(o.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),o.transmission>0&&(f.transmission.value=o.transmission,f.transmissionSamplerMap.value=D.texture,f.transmissionSamplerSize.value.set(D.width,D.height),o.transmissionMap&&(f.transmissionMap.value=o.transmissionMap,n(o.transmissionMap,f.transmissionMapTransform)),f.thickness.value=o.thickness,o.thicknessMap&&(f.thicknessMap.value=o.thicknessMap,n(o.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=o.attenuationDistance,f.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(f.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(f.anisotropyMap.value=o.anisotropyMap,n(o.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=o.specularIntensity,f.specularColor.value.copy(o.specularColor),o.specularColorMap&&(f.specularColorMap.value=o.specularColorMap,n(o.specularColorMap,f.specularColorMapTransform)),o.specularIntensityMap&&(f.specularIntensityMap.value=o.specularIntensityMap,n(o.specularIntensityMap,f.specularIntensityMapTransform))}function I(f,o){o.matcap&&(f.matcap.value=o.matcap)}function C(f,o){const D=t.get(o).light;f.referencePosition.value.setFromMatrixPosition(D.matrixWorld),f.nearDistance.value=D.shadow.camera.near,f.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Qd(e,t,n,i){let r={},a={},m=[];const d=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function T(D,b){const A=b.program;i.uniformBlockBinding(D,A)}function v(D,b){let A=r[D.id];A===void 0&&(I(D),A=_(D),r[D.id]=A,D.addEventListener("dispose",f));const B=b.program;i.updateUBOMapping(D,B);const U=t.render.frame;a[D.id]!==U&&(R(D),a[D.id]=U)}function _(D){const b=S();D.__bindingPointIndex=b;const A=e.createBuffer(),B=D.__size,U=D.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,B,U),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,A),A}function S(){for(let D=0;D<d;D++)if(m.indexOf(D)===-1)return m.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function R(D){const b=r[D.id],A=D.uniforms,B=D.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let U=0,G=A.length;U<G;U++){const Y=Array.isArray(A[U])?A[U]:[A[U]];for(let u=0,p=Y.length;u<p;u++){const M=Y[u];if(w(M,U,u,B)===!0){const j=M.__offset,$=Array.isArray(M.value)?M.value:[M.value];let K=0;for(let ne=0;ne<$.length;ne++){const Z=$[ne],ie=C(Z);typeof Z=="number"||typeof Z=="boolean"?(M.__data[0]=Z,e.bufferSubData(e.UNIFORM_BUFFER,j+K,M.__data)):Z.isMatrix3?(M.__data[0]=Z.elements[0],M.__data[1]=Z.elements[1],M.__data[2]=Z.elements[2],M.__data[3]=0,M.__data[4]=Z.elements[3],M.__data[5]=Z.elements[4],M.__data[6]=Z.elements[5],M.__data[7]=0,M.__data[8]=Z.elements[6],M.__data[9]=Z.elements[7],M.__data[10]=Z.elements[8],M.__data[11]=0):(Z.toArray(M.__data,K),K+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,j,M.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function w(D,b,A,B){const U=D.value,G=b+"_"+A;if(B[G]===void 0)return typeof U=="number"||typeof U=="boolean"?B[G]=U:B[G]=U.clone(),!0;{const Y=B[G];if(typeof U=="number"||typeof U=="boolean"){if(Y!==U)return B[G]=U,!0}else if(Y.equals(U)===!1)return Y.copy(U),!0}return!1}function I(D){const b=D.uniforms;let A=0;const B=16;for(let G=0,Y=b.length;G<Y;G++){const u=Array.isArray(b[G])?b[G]:[b[G]];for(let p=0,M=u.length;p<M;p++){const j=u[p],$=Array.isArray(j.value)?j.value:[j.value];for(let K=0,ne=$.length;K<ne;K++){const Z=$[K],ie=C(Z),X=A%B,_e=X%ie.boundary,s=X+_e;A+=_e,s!==0&&B-s<ie.storage&&(A+=B-s),j.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=A,A+=ie.storage}}}const U=A%B;return U>0&&(A+=B-U),D.__size=A,D.__cache={},this}function C(D){const b={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(b.boundary=4,b.storage=4):D.isVector2?(b.boundary=8,b.storage=8):D.isVector3||D.isColor?(b.boundary=16,b.storage=12):D.isVector4?(b.boundary=16,b.storage=16):D.isMatrix3?(b.boundary=48,b.storage=48):D.isMatrix4?(b.boundary=64,b.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),b}function f(D){const b=D.target;b.removeEventListener("dispose",f);const A=m.indexOf(b.__bindingPointIndex);m.splice(A,1),e.deleteBuffer(r[b.id]),delete r[b.id],delete a[b.id]}function o(){for(const D in r)e.deleteBuffer(r[D]);m=[],r={},a={}}return{bind:T,update:v,dispose:o}}class Jd{constructor(t={}){const{canvas:n=Vo(),context:i=null,depth:r=!0,stencil:a=!1,alpha:m=!1,antialias:d=!1,premultipliedAlpha:T=!0,preserveDrawingBuffer:v=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:R=!1}=t;this.isWebGLRenderer=!0;let w;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=i.getContextAttributes().alpha}else w=m;const I=new Uint32Array(4),C=new Int32Array(4);let f=null,o=null;const D=[],b=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let B=!1;this._outputColorSpace=to;let U=0,G=0,Y=null,u=-1,p=null;const M=new Et,j=new Et;let $=null;const K=new Ke(0);let ne=0,Z=n.width,ie=n.height,X=1,_e=null,s=null;const c=new Et(0,0,Z,ie),g=new Et(0,0,Z,ie);let y=!1;const N=new no;let P=!1,H=!1;const k=new tn,q=new De,ee=new Et,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let we=!1;function be(){return Y===null?X:1}let x=i;function Oe(h,O){return n.getContext(h,O)}try{const h={alpha:!0,depth:r,stencil:a,antialias:d,premultipliedAlpha:T,preserveDrawingBuffer:v,powerPreference:_,failIfMajorPerformanceCaveat:S};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${ko}`),n.addEventListener("webglcontextlost",de,!1),n.addEventListener("webglcontextrestored",ve,!1),n.addEventListener("webglcontextcreationerror",re,!1),x===null){const O="webgl2";if(x=Oe(O,h),x===null)throw Oe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(h){throw console.error("THREE.WebGLRenderer: "+h.message),h}let xe,ke,Se,nt,Ee,Ve,ut,rt,E,l,V,J,ae,Q,Pe,fe,Ae,Re,ce,me,Ie,Ce,pe,Ge;function L(){xe=new lf(x),xe.init(),Ce=new Xd(x,xe),ke=new tf(x,xe,t,Ce),Se=new zd(x,xe),ke.reversedDepthBuffer&&R&&Se.buffers.depth.setReversed(!0),nt=new uf(x),Ee=new yd,Ve=new Wd(x,xe,Se,Ee,ke,Ce,nt),ut=new af(A),rt=new cf(A),E=new gs(x),pe=new Jl(x,E),l=new ff(x,E,nt,pe),V=new hf(x,l,E,nt),ce=new pf(x,ke,Ve),fe=new nf(Ee),J=new wd(A,ut,rt,xe,ke,pe,fe),ae=new jd(A,Ee),Q=new Ld,Pe=new Bd(xe),Re=new Ql(A,ut,rt,Se,V,w,T),Ae=new Vd(A,V,ke),Ge=new Qd(x,nt,ke,Se),me=new ef(x,xe,nt),Ie=new df(x,xe,nt),nt.programs=J.programs,A.capabilities=ke,A.extensions=xe,A.properties=Ee,A.renderLists=Q,A.shadowMap=Ae,A.state=Se,A.info=nt}L();const le=new Zd(A,x);this.xr=le,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){const h=xe.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){const h=xe.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(h){h!==void 0&&(X=h,this.setSize(Z,ie,!1))},this.getSize=function(h){return h.set(Z,ie)},this.setSize=function(h,O,z=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=h,ie=O,n.width=Math.floor(h*X),n.height=Math.floor(O*X),z===!0&&(n.style.width=h+"px",n.style.height=O+"px"),this.setViewport(0,0,h,O)},this.getDrawingBufferSize=function(h){return h.set(Z*X,ie*X).floor()},this.setDrawingBufferSize=function(h,O,z){Z=h,ie=O,X=z,n.width=Math.floor(h*z),n.height=Math.floor(O*z),this.setViewport(0,0,h,O)},this.getCurrentViewport=function(h){return h.copy(M)},this.getViewport=function(h){return h.copy(c)},this.setViewport=function(h,O,z,W){h.isVector4?c.set(h.x,h.y,h.z,h.w):c.set(h,O,z,W),Se.viewport(M.copy(c).multiplyScalar(X).round())},this.getScissor=function(h){return h.copy(g)},this.setScissor=function(h,O,z,W){h.isVector4?g.set(h.x,h.y,h.z,h.w):g.set(h,O,z,W),Se.scissor(j.copy(g).multiplyScalar(X).round())},this.getScissorTest=function(){return y},this.setScissorTest=function(h){Se.setScissorTest(y=h)},this.setOpaqueSort=function(h){_e=h},this.setTransparentSort=function(h){s=h},this.getClearColor=function(h){return h.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(h=!0,O=!0,z=!0){let W=0;if(h){let F=!1;if(Y!==null){const se=Y.texture.format;F=se===po||se===uo||se===fo}if(F){const se=Y.texture.type,he=se===Yt||se===gn||se===Gn||se===_n||se===so||se===co,Me=Re.getClearColor(),ge=Re.getClearAlpha(),Ue=Me.r,Ne=Me.g,ye=Me.b;he?(I[0]=Ue,I[1]=Ne,I[2]=ye,I[3]=ge,x.clearBufferuiv(x.COLOR,0,I)):(C[0]=Ue,C[1]=Ne,C[2]=ye,C[3]=ge,x.clearBufferiv(x.COLOR,0,C))}else W|=x.COLOR_BUFFER_BIT}O&&(W|=x.DEPTH_BUFFER_BIT),z&&(W|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),x.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",ve,!1),n.removeEventListener("webglcontextcreationerror",re,!1),Re.dispose(),Q.dispose(),Pe.dispose(),Ee.dispose(),ut.dispose(),rt.dispose(),V.dispose(),pe.dispose(),Ge.dispose(),J.dispose(),le.dispose(),le.removeEventListener("sessionstart",Rt),le.removeEventListener("sessionend",Ii),Ft.stop()};function de(h){h.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const h=nt.autoReset,O=Ae.enabled,z=Ae.autoUpdate,W=Ae.needsUpdate,F=Ae.type;L(),nt.autoReset=h,Ae.enabled=O,Ae.autoUpdate=z,Ae.needsUpdate=W,Ae.type=F}function re(h){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function te(h){const O=h.target;O.removeEventListener("dispose",te),Te(O)}function Te(h){Fe(h),Ee.remove(h)}function Fe(h){const O=Ee.get(h).programs;O!==void 0&&(O.forEach(function(z){J.releaseProgram(z)}),h.isShaderMaterial&&J.releaseShaderCache(h))}this.renderBufferDirect=function(h,O,z,W,F,se){O===null&&(O=oe);const he=F.isMesh&&F.matrixWorld.determinant()<0,Me=No(h,O,z,W,F);Se.setMaterial(W,he);let ge=z.index,Ue=1;if(W.wireframe===!0){if(ge=l.getWireframeAttribute(z),ge===void 0)return;Ue=2}const Ne=z.drawRange,ye=z.attributes.position;let ze=Ne.start*Ue,Ze=(Ne.start+Ne.count)*Ue;se!==null&&(ze=Math.max(ze,se.start*Ue),Ze=Math.min(Ze,(se.start+se.count)*Ue)),ge!==null?(ze=Math.max(ze,0),Ze=Math.min(Ze,ge.count)):ye!=null&&(ze=Math.max(ze,0),Ze=Math.min(Ze,ye.count));const ot=Ze-ze;if(ot<0||ot===1/0)return;pe.setup(F,W,Me,z,ge);let et,Qe=me;if(ge!==null&&(et=E.get(ge),Qe=Ie,Qe.setIndex(et)),F.isMesh)W.wireframe===!0?(Se.setLineWidth(W.wireframeLinewidth*be()),Qe.setMode(x.LINES)):Qe.setMode(x.TRIANGLES);else if(F.isLine){let Le=W.linewidth;Le===void 0&&(Le=1),Se.setLineWidth(Le*be()),F.isLineSegments?Qe.setMode(x.LINES):F.isLineLoop?Qe.setMode(x.LINE_LOOP):Qe.setMode(x.LINE_STRIP)}else F.isPoints?Qe.setMode(x.POINTS):F.isSprite&&Qe.setMode(x.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)yn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))Qe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Le=F._multiDrawStarts,it=F._multiDrawCounts,Xe=F._multiDrawCount,Mt=ge?E.get(ge).bytesPerElement:1,Kt=Ee.get(W).currentProgram.getUniforms();for(let Tt=0;Tt<Xe;Tt++)Kt.setValue(x,"_gl_DrawID",Tt),Qe.render(Le[Tt]/Mt,it[Tt])}else if(F.isInstancedMesh)Qe.renderInstances(ze,ot,F.count);else if(z.isInstancedBufferGeometry){const Le=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,it=Math.min(z.instanceCount,Le);Qe.renderInstances(ze,ot,it)}else Qe.render(ze,ot)};function Je(h,O,z){h.transparent===!0&&h.side===St&&h.forceSinglePass===!1?(h.side=At,h.needsUpdate=!0,xn(h,O,z),h.side=mn,h.needsUpdate=!0,xn(h,O,z),h.side=St):xn(h,O,z)}this.compile=function(h,O,z=null){z===null&&(z=h),o=Pe.get(z),o.init(O),b.push(o),z.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(o.pushLight(F),F.castShadow&&o.pushShadow(F))}),h!==z&&h.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(o.pushLight(F),F.castShadow&&o.pushShadow(F))}),o.setupLights();const W=new Set;return h.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const se=F.material;if(se)if(Array.isArray(se))for(let he=0;he<se.length;he++){const Me=se[he];Je(Me,z,F),W.add(Me)}else Je(se,z,F),W.add(se)}),o=b.pop(),W},this.compileAsync=function(h,O,z=null){const W=this.compile(h,O,z);return new Promise(F=>{function se(){if(W.forEach(function(he){Ee.get(he).currentProgram.isReady()&&W.delete(he)}),W.size===0){F(h);return}setTimeout(se,10)}xe.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let qe=null;function yt(h){qe&&qe(h)}function Rt(){Ft.stop()}function Ii(){Ft.start()}const Ft=new Co;Ft.setAnimationLoop(yt),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(h){qe=h,le.setAnimationLoop(h),h===null?Ft.stop():Ft.start()},le.addEventListener("sessionstart",Rt),le.addEventListener("sessionend",Ii),this.render=function(h,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(O),O=le.getCamera()),h.isScene===!0&&h.onBeforeRender(A,h,O,Y),o=Pe.get(h,b.length),o.init(O),b.push(o),k.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),N.setFromProjectionMatrix(k,Hi,O.reversedDepth),H=this.localClippingEnabled,P=fe.init(this.clippingPlanes,H),f=Q.get(h,D.length),f.init(),D.push(f),le.enabled===!0&&le.isPresenting===!0){const se=A.xr.getDepthSensingMesh();se!==null&&Kn(se,O,-1/0,A.sortObjects)}Kn(h,O,0,A.sortObjects),f.finish(),A.sortObjects===!0&&f.sort(_e,s),we=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,we&&Re.addToRenderList(f,h),this.info.render.frame++,P===!0&&fe.beginShadows();const z=o.state.shadowsArray;Ae.render(z,h,O),P===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=f.opaque,F=f.transmissive;if(o.setupLights(),O.isArrayCamera){const se=O.cameras;if(F.length>0)for(let he=0,Me=se.length;he<Me;he++){const ge=se[he];Oi(W,F,h,ge)}we&&Re.render(h);for(let he=0,Me=se.length;he<Me;he++){const ge=se[he];Ni(f,h,ge,ge.viewport)}}else F.length>0&&Oi(W,F,h,O),we&&Re.render(h),Ni(f,h,O);Y!==null&&G===0&&(Ve.updateMultisampleRenderTarget(Y),Ve.updateRenderTargetMipmap(Y)),h.isScene===!0&&h.onAfterRender(A,h,O),pe.resetDefaultState(),u=-1,p=null,b.pop(),b.length>0?(o=b[b.length-1],P===!0&&fe.setGlobalState(A.clippingPlanes,o.state.camera)):o=null,D.pop(),D.length>0?f=D[D.length-1]:f=null};function Kn(h,O,z,W){if(h.visible===!1)return;if(h.layers.test(O.layers)){if(h.isGroup)z=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(O);else if(h.isLight)o.pushLight(h),h.castShadow&&o.pushShadow(h);else if(h.isSprite){if(!h.frustumCulled||N.intersectsSprite(h)){W&&ee.setFromMatrixPosition(h.matrixWorld).applyMatrix4(k);const he=V.update(h),Me=h.material;Me.visible&&f.push(h,he,Me,z,ee.z,null)}}else if((h.isMesh||h.isLine||h.isPoints)&&(!h.frustumCulled||N.intersectsObject(h))){const he=V.update(h),Me=h.material;if(W&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),ee.copy(h.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),ee.copy(he.boundingSphere.center)),ee.applyMatrix4(h.matrixWorld).applyMatrix4(k)),Array.isArray(Me)){const ge=he.groups;for(let Ue=0,Ne=ge.length;Ue<Ne;Ue++){const ye=ge[Ue],ze=Me[ye.materialIndex];ze&&ze.visible&&f.push(h,he,ze,z,ee.z,ye)}}else Me.visible&&f.push(h,he,Me,z,ee.z,null)}}const se=h.children;for(let he=0,Me=se.length;he<Me;he++)Kn(se[he],O,z,W)}function Ni(h,O,z,W){const F=h.opaque,se=h.transmissive,he=h.transparent;o.setupLightsView(z),P===!0&&fe.setGlobalState(A.clippingPlanes,z),W&&Se.viewport(M.copy(W)),F.length>0&&Tn(F,O,z),se.length>0&&Tn(se,O,z),he.length>0&&Tn(he,O,z),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Oi(h,O,z,W){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;o.state.transmissionRenderTarget[W.id]===void 0&&(o.state.transmissionRenderTarget[W.id]=new nn(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Vn:Yt,minFilter:cn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const se=o.state.transmissionRenderTarget[W.id],he=W.viewport||M;se.setSize(he.z*A.transmissionResolutionScale,he.w*A.transmissionResolutionScale);const Me=A.getRenderTarget(),ge=A.getActiveCubeFace(),Ue=A.getActiveMipmapLevel();A.setRenderTarget(se),A.getClearColor(K),ne=A.getClearAlpha(),ne<1&&A.setClearColor(16777215,.5),A.clear(),we&&Re.render(z);const Ne=A.toneMapping;A.toneMapping=Nt;const ye=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),o.setupLightsView(W),P===!0&&fe.setGlobalState(A.clippingPlanes,W),Tn(h,z,W),Ve.updateMultisampleRenderTarget(se),Ve.updateRenderTargetMipmap(se),xe.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ze=0,ot=O.length;Ze<ot;Ze++){const et=O[Ze],Qe=et.object,Le=et.geometry,it=et.material,Xe=et.group;if(it.side===St&&Qe.layers.test(W.layers)){const Mt=it.side;it.side=At,it.needsUpdate=!0,Fi(Qe,z,W,Le,it,Xe),it.side=Mt,it.needsUpdate=!0,ze=!0}}ze===!0&&(Ve.updateMultisampleRenderTarget(se),Ve.updateRenderTargetMipmap(se))}A.setRenderTarget(Me,ge,Ue),A.setClearColor(K,ne),ye!==void 0&&(W.viewport=ye),A.toneMapping=Ne}function Tn(h,O,z){const W=O.isScene===!0?O.overrideMaterial:null;for(let F=0,se=h.length;F<se;F++){const he=h[F],Me=he.object,ge=he.geometry,Ue=he.group;let Ne=he.material;Ne.allowOverride===!0&&W!==null&&(Ne=W),Me.layers.test(z.layers)&&Fi(Me,O,z,ge,Ne,Ue)}}function Fi(h,O,z,W,F,se){h.onBeforeRender(A,O,z,W,F,se),h.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),F.onBeforeRender(A,O,z,W,h,se),F.transparent===!0&&F.side===St&&F.forceSinglePass===!1?(F.side=At,F.needsUpdate=!0,A.renderBufferDirect(z,O,W,F,h,se),F.side=mn,F.needsUpdate=!0,A.renderBufferDirect(z,O,W,F,h,se),F.side=St):A.renderBufferDirect(z,O,W,F,h,se),h.onAfterRender(A,O,z,W,F,se)}function xn(h,O,z){O.isScene!==!0&&(O=oe);const W=Ee.get(h),F=o.state.lights,se=o.state.shadowsArray,he=F.state.version,Me=J.getParameters(h,F.state,se,O,z),ge=J.getProgramCacheKey(Me);let Ue=W.programs;W.environment=h.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(h.isMeshStandardMaterial?rt:ut).get(h.envMap||W.environment),W.envMapRotation=W.environment!==null&&h.envMap===null?O.environmentRotation:h.envMapRotation,Ue===void 0&&(h.addEventListener("dispose",te),Ue=new Map,W.programs=Ue);let Ne=Ue.get(ge);if(Ne!==void 0){if(W.currentProgram===Ne&&W.lightsStateVersion===he)return Gi(h,Me),Ne}else Me.uniforms=J.getUniforms(h),h.onBeforeCompile(Me,A),Ne=J.acquireProgram(Me,ge),Ue.set(ge,Ne),W.uniforms=Me.uniforms;const ye=W.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(ye.clippingPlanes=fe.uniform),Gi(h,Me),W.needsLights=Fo(h),W.lightsStateVersion=he,W.needsLights&&(ye.ambientLightColor.value=F.state.ambient,ye.lightProbe.value=F.state.probe,ye.directionalLights.value=F.state.directional,ye.directionalLightShadows.value=F.state.directionalShadow,ye.spotLights.value=F.state.spot,ye.spotLightShadows.value=F.state.spotShadow,ye.rectAreaLights.value=F.state.rectArea,ye.ltc_1.value=F.state.rectAreaLTC1,ye.ltc_2.value=F.state.rectAreaLTC2,ye.pointLights.value=F.state.point,ye.pointLightShadows.value=F.state.pointShadow,ye.hemisphereLights.value=F.state.hemi,ye.directionalShadowMap.value=F.state.directionalShadowMap,ye.directionalShadowMatrix.value=F.state.directionalShadowMatrix,ye.spotShadowMap.value=F.state.spotShadowMap,ye.spotLightMatrix.value=F.state.spotLightMatrix,ye.spotLightMap.value=F.state.spotLightMap,ye.pointShadowMap.value=F.state.pointShadowMap,ye.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Ne,W.uniformsList=null,Ne}function Bi(h){if(h.uniformsList===null){const O=h.currentProgram.getUniforms();h.uniformsList=Un.seqWithValue(O.seq,h.uniforms)}return h.uniformsList}function Gi(h,O){const z=Ee.get(h);z.outputColorSpace=O.outputColorSpace,z.batching=O.batching,z.batchingColor=O.batchingColor,z.instancing=O.instancing,z.instancingColor=O.instancingColor,z.instancingMorph=O.instancingMorph,z.skinning=O.skinning,z.morphTargets=O.morphTargets,z.morphNormals=O.morphNormals,z.morphColors=O.morphColors,z.morphTargetsCount=O.morphTargetsCount,z.numClippingPlanes=O.numClippingPlanes,z.numIntersection=O.numClipIntersection,z.vertexAlphas=O.vertexAlphas,z.vertexTangents=O.vertexTangents,z.toneMapping=O.toneMapping}function No(h,O,z,W,F){O.isScene!==!0&&(O=oe),Ve.resetTextureUnits();const se=O.fog,he=W.isMeshStandardMaterial?O.environment:null,Me=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:kn,ge=(W.isMeshStandardMaterial?rt:ut).get(W.envMap||he),Ue=W.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ne=!!z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ye=!!z.morphAttributes.position,ze=!!z.morphAttributes.normal,Ze=!!z.morphAttributes.color;let ot=Nt;W.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ot=A.toneMapping);const et=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Qe=et!==void 0?et.length:0,Le=Ee.get(W),it=o.state.lights;if(P===!0&&(H===!0||h!==p)){const ht=h===p&&W.id===u;fe.setState(W,h,ht)}let Xe=!1;W.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==it.state.version||Le.outputColorSpace!==Me||F.isBatchedMesh&&Le.batching===!1||!F.isBatchedMesh&&Le.batching===!0||F.isBatchedMesh&&Le.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Le.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Le.instancing===!1||!F.isInstancedMesh&&Le.instancing===!0||F.isSkinnedMesh&&Le.skinning===!1||!F.isSkinnedMesh&&Le.skinning===!0||F.isInstancedMesh&&Le.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Le.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Le.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Le.instancingMorph===!1&&F.morphTexture!==null||Le.envMap!==ge||W.fog===!0&&Le.fog!==se||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==fe.numPlanes||Le.numIntersection!==fe.numIntersection)||Le.vertexAlphas!==Ue||Le.vertexTangents!==Ne||Le.morphTargets!==ye||Le.morphNormals!==ze||Le.morphColors!==Ze||Le.toneMapping!==ot||Le.morphTargetsCount!==Qe)&&(Xe=!0):(Xe=!0,Le.__version=W.version);let Mt=Le.currentProgram;Xe===!0&&(Mt=xn(W,O,F));let Kt=!1,Tt=!1,rn=!1;const at=Mt.getUniforms(),xt=Le.uniforms;if(Se.useProgram(Mt.program)&&(Kt=!0,Tt=!0,rn=!0),W.id!==u&&(u=W.id,Tt=!0),Kt||p!==h){Se.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),at.setValue(x,"projectionMatrix",h.projectionMatrix),at.setValue(x,"viewMatrix",h.matrixWorldInverse);const _t=at.map.cameraPosition;_t!==void 0&&_t.setValue(x,q.setFromMatrixPosition(h.matrixWorld)),ke.logarithmicDepthBuffer&&at.setValue(x,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&at.setValue(x,"isOrthographic",h.isOrthographicCamera===!0),p!==h&&(p=h,Tt=!0,rn=!0)}if(F.isSkinnedMesh){at.setOptional(x,F,"bindMatrix"),at.setOptional(x,F,"bindMatrixInverse");const ht=F.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),at.setValue(x,"boneTexture",ht.boneTexture,Ve))}F.isBatchedMesh&&(at.setOptional(x,F,"batchingTexture"),at.setValue(x,"batchingTexture",F._matricesTexture,Ve),at.setOptional(x,F,"batchingIdTexture"),at.setValue(x,"batchingIdTexture",F._indirectTexture,Ve),at.setOptional(x,F,"batchingColorTexture"),F._colorsTexture!==null&&at.setValue(x,"batchingColorTexture",F._colorsTexture,Ve));const bt=z.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0)&&ce.update(F,z,Mt),(Tt||Le.receiveShadow!==F.receiveShadow)&&(Le.receiveShadow=F.receiveShadow,at.setValue(x,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(xt.envMap.value=ge,xt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(xt.envMapIntensity.value=O.environmentIntensity),Tt&&(at.setValue(x,"toneMappingExposure",A.toneMappingExposure),Le.needsLights&&Oo(xt,rn),se&&W.fog===!0&&ae.refreshFogUniforms(xt,se),ae.refreshMaterialUniforms(xt,W,X,ie,o.state.transmissionRenderTarget[h.id]),Un.upload(x,Bi(Le),xt,Ve)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Un.upload(x,Bi(Le),xt,Ve),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&at.setValue(x,"center",F.center),at.setValue(x,"modelViewMatrix",F.modelViewMatrix),at.setValue(x,"normalMatrix",F.normalMatrix),at.setValue(x,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const ht=W.uniformsGroups;for(let _t=0,qn=ht.length;_t<qn;_t++){const Bt=ht[_t];Ge.update(Bt,Mt),Ge.bind(Bt,Mt)}}return Mt}function Oo(h,O){h.ambientLightColor.needsUpdate=O,h.lightProbe.needsUpdate=O,h.directionalLights.needsUpdate=O,h.directionalLightShadows.needsUpdate=O,h.pointLights.needsUpdate=O,h.pointLightShadows.needsUpdate=O,h.spotLights.needsUpdate=O,h.spotLightShadows.needsUpdate=O,h.rectAreaLights.needsUpdate=O,h.hemisphereLights.needsUpdate=O}function Fo(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(h,O,z){const W=Ee.get(h);W.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ee.get(h.texture).__webglTexture=O,Ee.get(h.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,O){const z=Ee.get(h);z.__webglFramebuffer=O,z.__useDefaultFramebuffer=O===void 0};const Bo=x.createFramebuffer();this.setRenderTarget=function(h,O=0,z=0){Y=h,U=O,G=z;let W=!0,F=null,se=!1,he=!1;if(h){const ge=Ee.get(h);if(ge.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(x.FRAMEBUFFER,null),W=!1;else if(ge.__webglFramebuffer===void 0)Ve.setupRenderTarget(h);else if(ge.__hasExternalTextures)Ve.rebindTextures(h,Ee.get(h.texture).__webglTexture,Ee.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){const ye=h.depthTexture;if(ge.__boundDepthTexture!==ye){if(ye!==null&&Ee.has(ye)&&(h.width!==ye.image.width||h.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(h)}}const Ue=h.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(he=!0);const Ne=Ee.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(Ne[O])?F=Ne[O][z]:F=Ne[O],se=!0):h.samples>0&&Ve.useMultisampledRTT(h)===!1?F=Ee.get(h).__webglMultisampledFramebuffer:Array.isArray(Ne)?F=Ne[z]:F=Ne,M.copy(h.viewport),j.copy(h.scissor),$=h.scissorTest}else M.copy(c).multiplyScalar(X).floor(),j.copy(g).multiplyScalar(X).floor(),$=y;if(z!==0&&(F=Bo),Se.bindFramebuffer(x.FRAMEBUFFER,F)&&W&&Se.drawBuffers(h,F),Se.viewport(M),Se.scissor(j),Se.setScissorTest($),se){const ge=Ee.get(h.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+O,ge.__webglTexture,z)}else if(he){const ge=O;for(let Ue=0;Ue<h.textures.length;Ue++){const Ne=Ee.get(h.textures[Ue]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+Ue,Ne.__webglTexture,z,ge)}}else if(h!==null&&z!==0){const ge=Ee.get(h.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,ge.__webglTexture,z)}u=-1},this.readRenderTargetPixels=function(h,O,z,W,F,se,he,Me=0){if(!(h&&h.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ee.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge){Se.bindFramebuffer(x.FRAMEBUFFER,ge);try{const Ue=h.textures[Me],Ne=Ue.format,ye=Ue.type;if(!ke.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=h.width-W&&z>=0&&z<=h.height-F&&(h.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+Me),x.readPixels(O,z,W,F,Ce.convert(Ne),Ce.convert(ye),se))}finally{const Ue=Y!==null?Ee.get(Y).__webglFramebuffer:null;Se.bindFramebuffer(x.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(h,O,z,W,F,se,he,Me=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ee.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge)if(O>=0&&O<=h.width-W&&z>=0&&z<=h.height-F){Se.bindFramebuffer(x.FRAMEBUFFER,ge);const Ue=h.textures[Me],Ne=Ue.format,ye=Ue.type;if(!ke.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ze=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,ze),x.bufferData(x.PIXEL_PACK_BUFFER,se.byteLength,x.STREAM_READ),h.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+Me),x.readPixels(O,z,W,F,Ce.convert(Ne),Ce.convert(ye),0);const Ze=Y!==null?Ee.get(Y).__webglFramebuffer:null;Se.bindFramebuffer(x.FRAMEBUFFER,Ze);const ot=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await zo(x,ot,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,ze),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,se),x.deleteBuffer(ze),x.deleteSync(ot),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,O=null,z=0){const W=Math.pow(2,-z),F=Math.floor(h.image.width*W),se=Math.floor(h.image.height*W),he=O!==null?O.x:0,Me=O!==null?O.y:0;Ve.setTexture2D(h,0),x.copyTexSubImage2D(x.TEXTURE_2D,z,0,0,he,Me,F,se),Se.unbindTexture()};const Go=x.createFramebuffer(),Ho=x.createFramebuffer();this.copyTextureToTexture=function(h,O,z=null,W=null,F=0,se=null){se===null&&(F!==0?(yn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=F,F=0):se=0);let he,Me,ge,Ue,Ne,ye,ze,Ze,ot;const et=h.isCompressedTexture?h.mipmaps[se]:h.image;if(z!==null)he=z.max.x-z.min.x,Me=z.max.y-z.min.y,ge=z.isBox3?z.max.z-z.min.z:1,Ue=z.min.x,Ne=z.min.y,ye=z.isBox3?z.min.z:0;else{const bt=Math.pow(2,-F);he=Math.floor(et.width*bt),Me=Math.floor(et.height*bt),h.isDataArrayTexture?ge=et.depth:h.isData3DTexture?ge=Math.floor(et.depth*bt):ge=1,Ue=0,Ne=0,ye=0}W!==null?(ze=W.x,Ze=W.y,ot=W.z):(ze=0,Ze=0,ot=0);const Qe=Ce.convert(O.format),Le=Ce.convert(O.type);let it;O.isData3DTexture?(Ve.setTexture3D(O,0),it=x.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ve.setTexture2DArray(O,0),it=x.TEXTURE_2D_ARRAY):(Ve.setTexture2D(O,0),it=x.TEXTURE_2D),x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,O.flipY),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),x.pixelStorei(x.UNPACK_ALIGNMENT,O.unpackAlignment);const Xe=x.getParameter(x.UNPACK_ROW_LENGTH),Mt=x.getParameter(x.UNPACK_IMAGE_HEIGHT),Kt=x.getParameter(x.UNPACK_SKIP_PIXELS),Tt=x.getParameter(x.UNPACK_SKIP_ROWS),rn=x.getParameter(x.UNPACK_SKIP_IMAGES);x.pixelStorei(x.UNPACK_ROW_LENGTH,et.width),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,et.height),x.pixelStorei(x.UNPACK_SKIP_PIXELS,Ue),x.pixelStorei(x.UNPACK_SKIP_ROWS,Ne),x.pixelStorei(x.UNPACK_SKIP_IMAGES,ye);const at=h.isDataArrayTexture||h.isData3DTexture,xt=O.isDataArrayTexture||O.isData3DTexture;if(h.isDepthTexture){const bt=Ee.get(h),ht=Ee.get(O),_t=Ee.get(bt.__renderTarget),qn=Ee.get(ht.__renderTarget);Se.bindFramebuffer(x.READ_FRAMEBUFFER,_t.__webglFramebuffer),Se.bindFramebuffer(x.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Bt=0;Bt<ge;Bt++)at&&(x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Ee.get(h).__webglTexture,F,ye+Bt),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Ee.get(O).__webglTexture,se,ot+Bt)),x.blitFramebuffer(Ue,Ne,he,Me,ze,Ze,he,Me,x.DEPTH_BUFFER_BIT,x.NEAREST);Se.bindFramebuffer(x.READ_FRAMEBUFFER,null),Se.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(F!==0||h.isRenderTargetTexture||Ee.has(h)){const bt=Ee.get(h),ht=Ee.get(O);Se.bindFramebuffer(x.READ_FRAMEBUFFER,Go),Se.bindFramebuffer(x.DRAW_FRAMEBUFFER,Ho);for(let _t=0;_t<ge;_t++)at?x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,bt.__webglTexture,F,ye+_t):x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,bt.__webglTexture,F),xt?x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,ht.__webglTexture,se,ot+_t):x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,ht.__webglTexture,se),F!==0?x.blitFramebuffer(Ue,Ne,he,Me,ze,Ze,he,Me,x.COLOR_BUFFER_BIT,x.NEAREST):xt?x.copyTexSubImage3D(it,se,ze,Ze,ot+_t,Ue,Ne,he,Me):x.copyTexSubImage2D(it,se,ze,Ze,Ue,Ne,he,Me);Se.bindFramebuffer(x.READ_FRAMEBUFFER,null),Se.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else xt?h.isDataTexture||h.isData3DTexture?x.texSubImage3D(it,se,ze,Ze,ot,he,Me,ge,Qe,Le,et.data):O.isCompressedArrayTexture?x.compressedTexSubImage3D(it,se,ze,Ze,ot,he,Me,ge,Qe,et.data):x.texSubImage3D(it,se,ze,Ze,ot,he,Me,ge,Qe,Le,et):h.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,se,ze,Ze,he,Me,Qe,Le,et.data):h.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,se,ze,Ze,et.width,et.height,Qe,et.data):x.texSubImage2D(x.TEXTURE_2D,se,ze,Ze,he,Me,Qe,Le,et);x.pixelStorei(x.UNPACK_ROW_LENGTH,Xe),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,Mt),x.pixelStorei(x.UNPACK_SKIP_PIXELS,Kt),x.pixelStorei(x.UNPACK_SKIP_ROWS,Tt),x.pixelStorei(x.UNPACK_SKIP_IMAGES,rn),se===0&&O.generateMipmaps&&x.generateMipmap(it),Se.unbindTexture()},this.copyTextureToTexture3D=function(h,O,z=null,W=null,F=0){return yn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(h,O,z,W,F)},this.initRenderTarget=function(h){Ee.get(h).__webglFramebuffer===void 0&&Ve.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?Ve.setTextureCube(h,0):h.isData3DTexture?Ve.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?Ve.setTexture2DArray(h,0):Ve.setTexture2D(h,0),Se.unbindTexture()},this.resetState=function(){U=0,G=0,Y=null,Se.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=st._getDrawingBufferColorSpace(t),n.unpackColorSpace=st._getUnpackColorSpace()}}const Xa={type:"change"},Di={type:"start"},Uo={type:"end"},Pn=new as,Ya=new oo,eu=Math.cos(70*$e.DEG2RAD),ct=new De,gt=2*Math.PI,je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ci=1e-6;class tu extends is{constructor(t,n=null){super(t,n),this.state=je.NONE,this.target=new De,this.cursor=new De,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jt.ROTATE,MIDDLE:Jt.DOLLY,RIGHT:Jt.PAN},this.touches={ONE:jt.ROTATE,TWO:jt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new De,this._lastQuaternion=new Mi,this._lastTargetPosition=new De,this._quat=new Mi().setFromUnitVectors(t.up,new De(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ti,this._sphericalDelta=new Ti,this._scale=1,this._panOffset=new De,this._rotateStart=new We,this._rotateEnd=new We,this._rotateDelta=new We,this._panStart=new We,this._panEnd=new We,this._panDelta=new We,this._dollyStart=new We,this._dollyEnd=new We,this._dollyDelta=new We,this._dollyDirection=new De,this._mouse=new We,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iu.bind(this),this._onPointerDown=nu.bind(this),this._onPointerUp=au.bind(this),this._onContextMenu=du.bind(this),this._onMouseWheel=su.bind(this),this._onKeyDown=cu.bind(this),this._onTouchStart=lu.bind(this),this._onTouchMove=fu.bind(this),this._onMouseDown=ou.bind(this),this._onMouseMove=ru.bind(this),this._interceptControlDown=uu.bind(this),this._interceptControlUp=pu.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xa),this.update(),this.state=je.NONE}update(t=null){const n=this.object.position;ct.copy(n).sub(this.target),ct.applyQuaternion(this._quat),this._spherical.setFromVector3(ct),this.autoRotate&&this.state===je.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=gt:i>Math.PI&&(i-=gt),r<-Math.PI?r+=gt:r>Math.PI&&(r-=gt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const m=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=m!=this._spherical.radius}if(ct.setFromSpherical(this._spherical),ct.applyQuaternion(this._quatInverse),n.copy(this.target).add(ct),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let m=null;if(this.object.isPerspectiveCamera){const d=ct.length();m=this._clampDistance(d*this._scale);const T=d-m;this.object.position.addScaledVector(this._dollyDirection,T),this.object.updateMatrixWorld(),a=!!T}else if(this.object.isOrthographicCamera){const d=new De(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const T=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=T!==this.object.zoom;const v=new De(this._mouse.x,this._mouse.y,0);v.unproject(this.object),this.object.position.sub(v).add(d),this.object.updateMatrixWorld(),m=ct.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;m!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(m).add(this.object.position):(Pn.origin.copy(this.object.position),Pn.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pn.direction))<eu?this.object.lookAt(this.target):(Ya.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pn.intersectPlane(Ya,this.target))))}else if(this.object.isOrthographicCamera){const m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),m!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>ci||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ci||this._lastTargetPosition.distanceToSquared(this.target)>ci?(this.dispatchEvent(Xa),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?gt/60*this.autoRotateSpeed*t:gt/60/60*this.autoRotateSpeed}_getZoomScale(t){const n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){ct.setFromMatrixColumn(n,0),ct.multiplyScalar(-t),this._panOffset.add(ct)}_panUp(t,n){this.screenSpacePanning===!0?ct.setFromMatrixColumn(n,1):(ct.setFromMatrixColumn(n,0),ct.crossVectors(this.object.up,ct)),ct.multiplyScalar(t),this._panOffset.add(ct)}_pan(t,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;ct.copy(r).sub(this.target);let a=ct.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*n*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=t-i.left,a=n-i.top,m=i.width,d=i.height;this._mouse.x=r/m*2-1,this._mouse.y=-(a/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(gt*this._rotateDelta.x/n.clientHeight),this._rotateUp(gt*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(t){const n=this._getSecondPointerPosition(t),i=t.pageX-n.x,r=t.pageY-n.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(gt*this._rotateDelta.x/n.clientHeight),this._rotateUp(gt*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const n=this._getSecondPointerPosition(t),i=t.pageX-n.x,r=t.pageY-n.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const m=(t.pageX+n.x)*.5,d=(t.pageY+n.y)*.5;this._updateZoomParameters(m,d)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new We,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){const n=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function nu(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function iu(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function au(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Uo),this.state=je.NONE;break;case 1:const t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function ou(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Jt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=je.DOLLY;break;case Jt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=je.ROTATE}break;case Jt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=je.PAN}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(Di)}function ru(e){switch(this.state){case je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function su(e){this.enabled===!1||this.enableZoom===!1||this.state!==je.NONE||(e.preventDefault(),this.dispatchEvent(Di),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Uo))}function cu(e){this.enabled!==!1&&this._handleKeyDown(e)}function lu(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case jt.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=je.TOUCH_ROTATE;break;case jt.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=je.TOUCH_PAN;break;default:this.state=je.NONE}break;case 2:switch(this.touches.TWO){case jt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=je.TOUCH_DOLLY_PAN;break;case jt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=je.TOUCH_DOLLY_ROTATE;break;default:this.state=je.NONE}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(Di)}function fu(e){switch(this._trackPointer(e),this.state){case je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=je.NONE}}function du(e){this.enabled!==!1&&e.preventDefault()}function uu(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function pu(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hu(e,t=!1){const n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),a={},m={},d=e[0].morphTargetsRelative,T=new Ot;let v=0;for(let _=0;_<e.length;++_){const S=e[_];let R=0;if(n!==(S.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const w in S.attributes){if(!i.has(w))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+'. All geometries must have compatible attributes; make sure "'+w+'" attribute exists among all geometries, or in none of them.'),null;a[w]===void 0&&(a[w]=[]),a[w].push(S.attributes[w]),R++}if(R!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". Make sure all geometries have the same number of attributes."),null;if(d!==S.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const w in S.morphAttributes){if(!r.has(w))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+".  .morphAttributes must be consistent throughout all geometries."),null;m[w]===void 0&&(m[w]=[]),m[w].push(S.morphAttributes[w])}if(t){let w;if(n)w=S.index.count;else if(S.attributes.position!==void 0)w=S.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". The geometry must have either an index or a position attribute"),null;T.addGroup(v,w,_),v+=w}}if(n){let _=0;const S=[];for(let R=0;R<e.length;++R){const w=e[R].index;for(let I=0;I<w.count;++I)S.push(w.getX(I)+_);_+=e[R].attributes.position.count}T.setIndex(S)}for(const _ in a){const S=Ka(a[_]);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" attribute."),null;T.setAttribute(_,S)}for(const _ in m){const S=m[_][0].length;if(S===0)break;T.morphAttributes=T.morphAttributes||{},T.morphAttributes[_]=[];for(let R=0;R<S;++R){const w=[];for(let C=0;C<m[_].length;++C)w.push(m[_][C][R]);const I=Ka(w);if(!I)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" morphAttribute."),null;T.morphAttributes[_].push(I)}}return T}function Ka(e){let t,n,i,r=-1,a=0;for(let v=0;v<e.length;++v){const _=e[v];if(t===void 0&&(t=_.array.constructor),t!==_.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=_.itemSize),n!==_.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=_.normalized),i!==_.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=_.gpuType),r!==_.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=_.count*n}const m=new t(a),d=new un(m,n,i);let T=0;for(let v=0;v<e.length;++v){const _=e[v];if(_.isInterleavedBufferAttribute){const S=T/n;for(let R=0,w=_.count;R<w;R++)for(let I=0;I<n;I++){const C=_.getComponent(R,I);d.setComponent(R+S,I,C)}}else m.set(_.array,T);T+=_.count*n}return r!==void 0&&(d.gpuType=r),d}function Yn(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function hn(e,t={}){return new Hn({color:e,roughness:.86,...t})}function mu(e){const t={box:new Mn(1,1,1),ball:new wi(.5,12,8),cylinder:new pn(.5,.5,1,12),cone:new xo(.5,1,9),oct:new os(.54,0),gable:new Mo(new To([new We(-.5,-.5),new We(.5,-.5),new We(0,.5)]),{depth:1,bevelEnabled:!1}).translate(0,0,-.5)},n=new Map,i=new Map,r=new Map,a=new bo,m=new De,d=new De,T=new De(0,1,0);function v(C){return C?.isMaterial?C:(n.has(C)||n.set(C,hn(C)),n.get(C))}function _(C,f,o,D,b,A,B,U,G=0,Y=0,u=0,p=!0){const M=v(f),j=C+":"+M.id+":"+p;i.has(j)||i.set(j,{geometry:t[C],material:M,matrices:[],shadow:p}),a.position.set(o,D,b),a.scale.set(A,B,U),a.rotation.set(G,Y,u),a.updateMatrix(),i.get(j).matrices.push(a.matrix.clone())}function S(C,f,o=!0){const D=new pt(C,v(f));return D.castShadow=o,D.receiveShadow=!0,e.add(D),D}function R(C,f,o,D,b="box",A=o){m.set(...C),d.set(...f).sub(m);const B=d.length();m.addScaledVector(d,.5);const U=new Pi().setFromQuaternion(new Mi().setFromUnitVectors(T,d.normalize()));_(b,D,...m,o,B,A,...U.toArray().slice(0,3))}function w(C,f){const o=v(f);r.has(o)||r.set(o,[]),r.get(o).push(C)}function I(){for(const[C,f]of r){S(hu(f),C,!1);for(const o of f)o.dispose()}r.clear();for(const{geometry:C,material:f,matrices:o,shadow:D}of i.values()){const b=new Ao(C,f,o.length);o.forEach((A,B)=>b.setMatrixAt(B,A)),b.castShadow=D,b.receiveShadow=!0,b.computeBoundingSphere(),e.add(b)}i.clear()}return{stamp:_,beam:R,mesh:S,surface:w,mat:v,finish:I}}function _u(e,t,n=36){return new ss(new Ro(e.map(i=>new De(...i))),n,t,6,!1)}function en(e,t,n,{background:i="#163d41",foreground:r="#fff0cf",size:a=54,border:m=!1}={}){const d=document.createElement("canvas");d.height=128,d.width=Math.max(128,Math.round(128*t/n));const T=d.getContext("2d");T.fillStyle=i,T.fillRect(0,0,d.width,128),m&&(T.strokeStyle=r,T.lineWidth=2,T.strokeRect(8,8,d.width-16,112)),T.fillStyle=r,T.font="bold "+a+"px Georgia, serif",T.textAlign="center",T.textBaseline="middle",T.fillText(e,d.width/2,65,d.width-35);const v=new rs(d);return v.colorSpace=to,v.anisotropy=4,new pt(new Sn(t,n),new Wn({map:v}))}function qa(e,t,n){const i=new To,r=e/2,a=t/2;return i.moveTo(-r+n,-a),i.lineTo(r-n,-a),i.quadraticCurveTo(r,-a,r,-a+n),i.lineTo(r,a-n),i.quadraticCurveTo(r,a,r-n,a),i.lineTo(-r+n,a),i.quadraticCurveTo(-r,a,-r,a-n),i.lineTo(-r,-a+n),i.quadraticCurveTo(-r,-a,-r+n,-a),i}const bi=[[-59,33],[-58,22],[-55,14],[-58,8],[-59,1],[-54,-8],[-48,-11],[-42,-13],[-35,-16],[-29,-16],[-23,-13],[-16,-15],[-10,-17],[-3,-14],[4,-13],[11,-16],[18,-15],[23,-13],[29,-12],[35,-9],[41,-4],[45,4],[47,13],[46,23],[48,31],[45,39],[33,42],[21,41],[9,43],[-6,42],[-20,43],[-36,41],[-50,40],[-56,38]],In=[[-60,-46],[-59,-38],[-56,-35],[-51,-35],[-48,-37],[-42,-38],[-36,-42],[-34,-46]],Ai=[[4,-30],[5,-34],[9,-37],[15,-37],[19,-34],[18,-31],[14,-28],[7,-28]];function Li(e,t,n){let i=1/0;for(let r=0;r<n.length;r++){const[a,m]=n[r],[d,T]=n[(r+1)%n.length],v=d-a,_=T-m,S=$e.clamp(((e-a)*v+(t-m)*_)/(v*v+_*_),0,1);i=Math.min(i,(e-a-v*S)**2+(t-m-_*S)**2)}return Math.sqrt(i)}function Be(e,t){const n=(r,a,m,d,T)=>T*Math.exp(-(((e-r)/m)**2+((t-a)/d)**2));return .77+$e.smoothstep(Li(e,t,bi),0,17)*(.32+n(-18,1,18,17,5.3)+n(15,-4,10,10,4.7)+n(-7,27,15,13,2.65)+n(-48,10,15,25,1.55)+.14*Math.sin(e*.27+t*.22))}function Ui(e,t){return .65+Math.min(1,Li(e,t,In)/4)*(2.5+1.45*Math.sin((e+60)*.142))}function Nn(e,t){return .78+2.7*Math.min(1,Li(e,t,Ai)/4)}function wn(e,t,n,i){const r=[];for(let a=0;a<e.length;a++){const m=e[a],d=e[(a+1)%e.length],T=i*(m[t]-n)>=0,v=i*(d[t]-n)>=0;if(T&&r.push(m),T!==v){const _=(n-m[t])/(d[t]-m[t]);r.push([$e.lerp(m[0],d[0],_),$e.lerp(m[1],d[1],_)])}}return r}function li(e,t,n,i){const r=[],a=[],m=Yn(167),d=new Ke(i);function T(o,D){for(const[b,A]of o){r.push(b,n(b,A),A);const B=D+.025*Math.sin(b*.29)*Math.cos(A*.33);a.push(d.r*B,d.g*B,d.b*B)}}const v=1.35,_=t.map(o=>o[0]),S=t.map(o=>o[1]);for(let o=Math.floor(Math.min(..._));o<Math.max(..._);o+=v){let D=wn(t,0,o,1);D=wn(D,0,o+v,-1);for(let b=Math.floor(Math.min(...S));b<Math.max(...S);b+=v){let A=wn(D,1,b,1);if(A=wn(A,1,b+v,-1),A.length<3)continue;const B=.962+m()*.076;for(let U=1;U<A.length-1;U++)T([A[0],A[U],A[U+1]],B)}}const R=new Ot;R.setAttribute("position",new It(r,3)),R.setAttribute("color",new It(a,3)),R.computeVertexNormals(),e.mesh(R,new Hn({vertexColors:!0,roughness:1,side:St}));const w=[],I=[],C=[[0,"#9b875f"],[.32,"#d5bb83"],[.7,"#bfab77"],[1,"#a89666"]];for(let o=0;o<t.length;o++){const D=t[o],b=t[(o+1)%t.length],A=Math.ceil(Math.hypot(b[0]-D[0],b[1]-D[1])/1.2);for(let B=0;B<A;B++){const U=u=>[$e.lerp(D[0],b[0],u),$e.lerp(D[1],b[1],u)],[G,Y]=[U(B/A),U((B+1)/A)];for(let u=0;u<C.length-1;u++){const p=([ne,Z],ie)=>$e.lerp(-.28,n(ne,Z),ie),[M,j]=C[u],[$]=C[u+1];w.push(G[0],p(G,M),G[1],Y[0],p(Y,M),Y[1],Y[0],p(Y,$),Y[1],G[0],p(G,M),G[1],Y[0],p(Y,$),Y[1],G[0],p(G,$),G[1]);const K=new Ke(j).multiplyScalar(.88+m()*.21);for(let ne=0;ne<6;ne++)I.push(K.r,K.g,K.b)}}}const f=new Ot;f.setAttribute("position",new It(w,3)),f.setAttribute("color",new It(I,3)),f.computeVertexNormals(),e.mesh(f,new Hn({vertexColors:!0,roughness:1,side:St}))}function mt(e,t,n,i,r,a=.09){const m=[],d=[],T=[],v=t.map(S=>new We(...S));v.forEach((S,R)=>{const w=v[Math.min(R+1,v.length-1)].clone().sub(v[Math.max(0,R-1)]).normalize(),I=new We(-w.y,w.x);for(const f of[-1,1]){const o=S.x+I.x*n*f/2,D=S.y+I.y*n*f/2;m.push(o,r(o,D)+a,D),T.push((f+1)/2,R)}const C=R*2;R>0&&d.push(C-2,C-1,C,C-1,C+1,C)});const _=new Ot;_.setAttribute("position",new It(m,3)),_.setAttribute("uv",new It(T,2)),_.setIndex(d),_.computeVertexNormals(),e.surface(_,i)}function Ct(e,t,n,i,r=.8){const a=Math.ceil(Math.hypot(n-e,i-t)/r);return Array.from({length:a+1},(m,d)=>[$e.lerp(e,n,d/a),$e.lerp(t,i,d/a)])}function gu(e,t){function n(v,_,S,R,w,I,C){const f=new Mo(qa(v,_,S),{depth:w,bevelEnabled:!0,bevelSize:I,bevelThickness:I,bevelSegments:2,curveSegments:12,steps:1}).rotateX(-Math.PI/2),o=t.mesh(f,C);o.position.y=R}n(126,97,6.5,-3.55,2.75,.55,"#284b4d"),n(125.5,96.5,6.4,-3.56,.21,.24,"#bc8a53"),n(125,96,6.5,-.77,.45,.25,"#467276");const i=en("SAN FRANCISCO",15.4,1.9,{background:"#caa36a",foreground:"#2b3d39",size:55,border:!0});i.position.set(-24,-1.85,49.08),e.add(i),li(t,bi,Be,"#91a86a"),li(t,In,Ui,"#9da463"),li(t,Ai,Nn,"#a9a271");const r=new wt({uniforms:{time:{value:0},deep:{value:new Ke("#287e8c")},shallow:{value:new Ke("#6db9b0")},shine:{value:new Ke("#b3d6b9")},lamps:{value:0}},vertexShader:`
      varying vec2 positionXZ;
      void main() {
        positionXZ = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 positionXZ;
      uniform float time;
      uniform vec3 deep;
      uniform vec3 shallow;
      uniform vec3 shine;
      uniform float lamps;
      float rand(vec2 n) {
        return fract(sin(dot(n, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 v) {
        vec2 a = floor(v);
        vec2 f = fract(v);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(rand(a), rand(a + vec2(1,0)), f.x),
          mix(rand(a + vec2(0,1)), rand(a + vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 p = positionXZ;
        float drift = noise(p * 0.088 + vec2(time * 0.039,0.));
        float swell = 0.26 + 0.47 * drift + 0.094 * sin(p.x * .15 + p.y * .16 + time * .22);
        float crosswind = noise(p * vec2(.28,.21) + vec2(time * .062,.73));
        float line = p.y * 2.55 + p.x * .55 + crosswind * 3.3 + drift * 3.6 + time * .96;
        float wave = pow(0.5 + 0.5 * sin(line), 16.0);
        float breakup = noise(p * vec2(1.13,.52) + vec2(-time * .34,time * .13));
        float ripples = pow(0.5 + 0.5 * sin(line * 1.51 + crosswind), 7.0) * breakup;
        float grain = rand(floor(p * 48.0)) * 0.015;
        vec3 color = mix(deep, shallow, swell + grain);
        color = mix(color, shine, wave * smoothstep(.33,.80,breakup) * .54 + ripples * .07);
        float dock = exp(-length((p-vec2(46.,11.))*vec2(.23,.13)));
        float bridge = exp(-length((p-vec2(-46.,-24.))*vec2(.2,.1)));
        color += vec3(.26,.12,.029) * (dock + bridge * .58) * lamps * (.09 + wave * breakup);
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),a=t.mesh(new cs(qa(124.8,95.8,6.6),20).rotateX(-Math.PI/2),r,!1);a.position.y=.035;const m=Yn(23),d=new Wn({color:"#bce0cf",transparent:!0,opacity:.46,depthWrite:!1});for(const v of[bi,In,Ai])for(let _=0;_<v.length;_++){const[S,R]=v[_],[w,I]=v[(_+1)%v.length],C=Math.hypot(w-S,I-R),f=v===In?1:-1,o=(R-I)/C*f,D=(w-S)/C*f;for(let b=0;b<C;b+=.8+m()*.85){const A=.13+m()*1.05,B=S+(w-S)*b/C+o*A,U=R+(I-R)*b/C+D*A;Math.abs(B)>61||Math.abs(U)>47||t.stamp("ball",d,B,.1,U,.65+m()*1.2,.025,.028+m()*.07,0,-Math.atan2(I-R,w-S),0,!1)}}const T=new pt(new Sn(160,122),new wt({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new Ke("#334b48")}},vertexShader:"varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v; uniform vec3 tint; void main(){vec2 p=abs(v-.5);vec2 q=max(p-vec2(.345,.337),0.);float a=(1.-smoothstep(.005,.14,length(q*vec2(1.,.95))))*.31;gl_FragColor=vec4(tint,a); #include <colorspace_fragment>
}`.replace("; #include",`;
#include`)}));return T.rotation.x=-Math.PI/2,T.position.set(1.3,-4.2,2.2),e.add(T),{water:r,surf:d}}const Ri="#646b67",Io="#d5c5a6",vu="#f1e0b0",Za="#4d5555",$a="#f3deaf",ja="#71563f",Qa=["#516f50","#648252","#769158","#869c60","#a0aa67"],Ja=["#d79073","#dbaf7c","#adc3a8","#e8c58f","#8faeae","#d3a9a4","#e1c9a3","#c2aa90"],Dt=(e,t)=>e[Math.floor(t()*e.length)],Eu=[{id:"bridge",name:"Golden Gate Bridge",district:"Golden Gate Strait",marker:[-44.2,20.8,-31.7],view:[-44,6,-24],zoom:2.02,fact:"International Orange stretches across the strait. Look for the twin towers, the curved cables, and the tiny traffic moving beneath them."},{id:"painted",name:"Painted Ladies",district:"Alamo Square",marker:[-9.8,11.5,24.5],view:[-10,3,24],zoom:2.32,fact:"Pastel Victorian houses line Steiner Street. Their bay windows and gingerbread trim face a lawn with a view of downtown."},{id:"coit",name:"Coit Tower",district:"Telegraph Hill",marker:[15,16.25,-7],view:[14,6,-5],zoom:2.3,fact:"The fluted tower rises above Telegraph Hill, where steep stairways and little gardens descend toward the waterfront."},{id:"ferry",name:"Ferry Building",district:"The Embarcadero",marker:[42.2,13.3,10],view:[40,3,10],zoom:2.18,fact:"A clock tower marks the meeting of Market Street and the bay. Ferries round the piers while people pass the waterfront stalls."},{id:"island",name:"Alcatraz Island",district:"San Francisco Bay",marker:[12.1,8.1,-33],view:[12,3,-33],zoom:2.42,fact:"The Rock sits out in the bay. Look for the lighthouse, the pale cellhouse, and the little landing below the bluff."}];function Su(e,t){const n=Yn(78),i=hn("#3d5c62",{emissive:"#e9a04f",emissiveIntensity:.08}),r=hn("#667c78",{emissive:"#ffd080",emissiveIntensity:.22}),a=hn("#ffe3aa",{emissive:"#ffad60",emissiveIntensity:.52}),m=[],d=[[-38,-10,39],[-24,-13,39],[-10,-14,39],[5,-11,39],[18,-11,39],[31,-8,39]],T=[[-8,-48,35],[5,-50,41],[17,-51,44],[30,-51,44],[39,-42,40]];function v(s,c,g,y,N=2.65){const P=Ct(s,c,g,y);mt(t,P,N+1.05,Io,Be,.106),mt(t,P,N,Ri,Be,.151);const H=Math.hypot(g-s,y-c);for(let k=2;k<H-2;k+=3.4){const q=oe=>s+(g-s)*oe/H,ee=oe=>c+(y-c)*oe/H;d.some(([oe])=>c===y&&Math.abs(oe-q(k))<2.05)||T.some(([oe])=>s===g&&Math.abs(oe-ee(k))<2.05)||mt(t,Ct(q(k),ee(k),q(k+.9),ee(k+.9)),.075,vu,Be,.19)}}for(const[s,c,g]of d)v(s,c,s,g,s===5?2.9:2.46);for(const[s,c,g]of T)v(c,s,g,s,s===17?3.2:2.55);v(40,-2,44,30,2.9),v(-52,-6,-45,5,2.5);for(const s of[-8,5,17,30])for(const c of[-24,-10,5,18,31])for(let g=-1;g<=1;g+=.48)mt(t,Ct(c+g,s+1.55,c+g,s+2.05),.16,"#e8dcc1",Be,.19);for(const s of[-.72,-.37,.37,.72])mt(t,Ct(5+s,-10,5+s,38),.075,"#abb2a3",Be,.21);for(const s of[-.72,-.37,.37,.72])mt(t,Ct(-38,5+s,5,5+s),.075,"#a7aea1",Be,.215);function _(s,c,g=1,y=Be,N="broad"){const P=y(s,c),H=Dt(Qa,n),k=Dt(Qa.slice(2),n);if(t.stamp("cylinder",ja,s,P+g*.76,c,g*.15,g*1.55,g*.16),N==="cypress"){t.stamp("ball",H,s+.09*g,P+1.98*g,c,g*.86,g*2.65,g*.89,0,0,-.1),t.stamp("ball",k,s+.27*g,P+2.67*g,c+.08,g*.62,g*1.65,g*.63,0,0,-.16);return}if(N==="pine"){for(let q=0;q<3;q++)t.stamp("cone",q%2?k:H,s,P+g*(1.53+q*.53),c,g*(1.46-q*.28),g*1.5,g*(1.44-q*.28),0,q,0);return}if(N==="palm"){const q=new En;q.position.set(s,P+g*1.68,c);const ee=t.mat("#5c8258"),oe=new wi(.5,9,5);for(let we=0;we<7;we++){const be=we*Math.PI*2/7,x=new pt(oe,ee);x.position.set(Math.sin(be)*g*.4,.07*g,Math.cos(be)*g*.4),x.rotation.set(.31,be,0,"YXZ"),x.scale.set(g*.28,g*.12,g*1.23),x.castShadow=!0,q.add(x)}e.add(q),m.push(q);return}t.stamp("ball",H,s,P+g*1.61,c,g*1.38,g*1.25,g*1.25),t.stamp("ball",k,s-g*.31,P+g*1.9,c-g*.18,g,g*1.04,g*.96,0,s,0),t.stamp("ball",H,s+g*.37,P+g*1.69,c+g*.1,g*.9,g*.94,g*.81)}function S(s,c,g=0,y=Be){const N=y(s,c);for(const P of[-1,1])t.stamp("box","#4a574b",s+Math.cos(g)*P*.34,N+.15,c-Math.sin(g)*P*.34,.075,.3,.35,0,g);t.stamp("box","#b37c53",s,N+.32,c,.99,.08,.37,0,g),t.stamp("box","#b37c53",s-.16*Math.sin(g),N+.53,c-.16*Math.cos(g),.99,.17,.064,0,g)}function R(s,c,g=Be,y=1){const N=g(s,c);t.stamp("cylinder","#39494a",s,N+.14*y,c,.26*y,.28*y,.26*y),t.stamp("cylinder","#39494a",s,N+.75*y,c,.11*y,1.5*y,.11*y),t.stamp("ball",a,s,N+1.57*y,c,.3*y,.32*y,.3*y,0,0,0,!1),t.stamp("cone","#39494a",s,N+1.76*y,c,.33*y,.15*y,.33*y)}function w(s,c,g,y,N,P,H=!1,k=!1){const q=Be(s,c),ee=k?-1:1,oe=c+ee*y/2,we=H?"#fae7c6":"#e8dace",be=k?-.52:.52;t.stamp("box","#a1957e",s,q+.08,c,g+.13,.68,y+.12),t.stamp("box",P,s,q+N/2,c,g,N,y),t.stamp("box",Za,s,q+N+.08,c,g+.19,.17,y+.22),t.stamp("gable",Za,s,q+N+.65,c,g+.18,1.13,y+.23),t.stamp("gable",we,s,q+N+.51,oe+ee*.12,g+.1,.91,.11),t.stamp("gable",P,s,q+N+.44,oe+ee*.187,g*.69,.69,.075),t.stamp("box","#896a5a",s-g*.27,q+N+.68,c-.55,.38,1,.43),t.stamp("box",we,s,q+N+.43,oe+ee*.24,.41,.39,.06),t.stamp("box",i,s,q+N+.43,oe+ee*.28,.28,.27,.045,0,0,0,!1),t.stamp("box",P,s+be,q+N*.54,oe+ee*.18,g*.42,N*.76,.48);for(const x of[.33,.64,.86]){const Oe=q+N*x;t.stamp("box",we,s,Oe-.31,oe+ee*.027,g+.06,.08,.12),t.stamp("box",we,s+be,Oe-.29,oe+ee*.39,g*.49,.1,.17);for(const xe of[-.22,.22])t.stamp("box",we,s+be+xe,Oe,oe+ee*.416,.39,.58,.08),t.stamp("box",Dt([i,r,i],n),s+be+xe,Oe,oe+ee*.47,.26,.43,.045,0,0,0,!1);x>.33&&(t.stamp("box",we,s-be*1.34,Oe,oe+ee*.035,.54,.65,.08),t.stamp("box",r,s-be*1.34,Oe+.01,oe+ee*.085,.37,.48,.035,0,0,0,!1))}for(const x of[-1,1]){t.stamp("box",we,s+x*g*.47,q+N*.52,oe+ee*.036,.105,N*.96,.1);for(const Oe of[.39,.7])for(const xe of[-1,1]){const ke=c+xe*y*.23;t.stamp("box",we,s+x*(g/2+.016),q+N*Oe,ke,.049,.58,.44,0,0,0,!1),t.stamp("box",i,s+x*(g/2+.048),q+N*Oe,ke,.028,.43,.3,0,0,0,!1)}}t.stamp("box","#4b5d56",s-be*1.32,q+.78,oe+ee*.035,.58,1.13,.09),t.stamp("box",we,s-be*1.32,q+1.36,oe+ee*.13,.77,.13,.26);for(let x=0;x<3;x++)t.stamp("box","#beaa91",s-be*1.32,q+.095+x*.07,oe+ee*(.54-x*.15),.78,.15+x*.15,.33);if(H){t.stamp("box","#f0e0c0",s,q+.63,oe+ee*.48,g*.88,.09,.09);for(let x=-.39;x<.43;x+=.13)t.stamp("box","#f0e0c0",s+x*g,q+.41,oe+ee*.48,.045,.42,.045)}}function I(s,c,g,y,N,P,H=!1){const k=Be(s,c);t.stamp("box","#a79e87",s,k+.13,c,g+.13,.72,y+.13),t.stamp("box",P,s,k+N/2,c,g,N,y),t.stamp("box",H?"#a7a398":"#807b72",s,k+N+.09,c,g+.18,.18,y+.18),t.stamp("box",P,s+.22,k+N+.33,c-.32,g*.48,.46,y*.45);for(let q=.8;q<N-.42;q+=H?.93:1.08){const ee=k+q;for(const oe of[-1,1]){for(let we=-g/2+.48;we<=g/2-.33;we+=.73)t.stamp("box",n()<.38?r:i,s+we,ee,c+oe*(y/2+.014),.42,.54,.045,0,0,0,!1);for(let we=-y/2+.45;we<=y/2-.35;we+=.74)t.stamp("box",n()<.34?r:i,s+oe*(g/2+.014),ee,c+we,.045,.53,.39,0,0,0,!1)}H&&t.stamp("box",P,s,ee-.38,c,g+.08,.12,y+.08,0,0,0,!1)}if(!H){const q=Dt(["#aa594e","#628071","#52788a","#bc7c50"],n);t.stamp("box",q,s,k+1.04,c+y/2+.28,g*.84,.12,.66,-.14);for(let ee=-g*.37;ee<g*.38;ee+=.34)t.stamp("box",$a,s+ee,k+1.065,c+y/2+.3,.13,.12,.6,-.14)}}for(const s of[-3.9,.95,9.6,13.2,22,25.8,34.6])for(const c of[-34,-30.5,-27,-20.4,-16.7,-13,-6.3,-2.4,1.4,8.8,12.1,15.3,21.7,25.3,28.5,34.8,38])if(!(s>=21&&s<=35&&c>=-21&&c<=4||c>=12&&c<=16&&s<2||c>=21&&c<=29&&s>=8&&s<17||c>=34&&s<1||c>=37&&s>29||n()<.11))if(n()<.14)_(c,s,.68+n()*.24);else if(c>20||n()>.72){const g=c>20&&s<26?4.1+n()*4.1:2.4+n()*1.1;I(c,s,2.55+n()*.34,2.55+n()*.32,g,Dt(Ja,n))}else w(c,s,2.42+n()*.34,2.55+n()*.2,2.85+n()*1.5,Dt(Ja,n),!1,[-3.9,9.6,22].includes(s));["#84a9a6","#d4a374","#99aeb5","#dd9d96","#dfbe87","#a2b797","#c88b75"].forEach((s,c)=>{w(-20.2+c*3.11+(c>2?1.35:0),25.75,2.64,3.32,4.45+c%3*.22,s,!0)});for(const s of[-22,-5.8,-1.7,2.7])_(s,27.8,.76,Be,"cypress");for(const s of[-20.5,-16.5,-12.5,-8.2,-4,.4])_(s,37,.79+n()*.43);for(const s of[-19.5,-12.3,-3.8])S(s,32.55,Math.PI);mt(t,Ct(-22,33.5,2.2,33.5),.62,"#d4be92",Be,.1),mt(t,Ct(-13.1,33.5,-13.1,38.5),.58,"#d4be92",Be,.1);for(const[s,c,g]of[[-17.2,35.35,"#c7866b"],[-7.24,36.15,"#e2c78e"],[-5.85,35.57,"#8da7a2"]]){const y=Be(s,c);t.stamp("box",g,s,y+.085,c,1.08,.035,.78,0,-.13,0,!1);for(let N=-.29;N<=.3;N+=.29)t.stamp("box","#e7dabe",s+N,y+.107,c,.045,.018,.76,0,-.13,0,!1);t.stamp("box","#ae865b",s-.23,y+.18,c+.21,.23,.18,.18)}for(let s=0;s<44;s++){const c=-22.1+n()*25.8,g=37.95+n()*.45;t.stamp("ball",Dt(["#e5b26b","#d69273","#eee0b9"],n),c,Be(c,g)+.14,g,.17,.23,.2,0,0,0,!1)}const f=en("ALAMO SQUARE",3.05,.56,{size:53});f.position.set(-15.4,Be(-15.4,32.2)+.77,32.2),e.add(f);for(const s of[-16.65,-14.16])t.stamp("cylinder",ja,s,f.position.y-.38,32.19,.075,.78,.075);for(let s=0;s<88;s++){const c=-54.7+n()*14.3,g=-5.6+n()*43;T.some(([y])=>Math.abs(y-g)<1.9)||g<4&&c<-50.8+g*.16&&c>-55.5||g<4&&Math.abs(c-(-52+(g+6)*7/11))<1.8||g<1&&c>-52&&c<-47||g>10&&g<28&&c<-47&&c>-52||_(c,g,.74+n()*.63,Be,Dt(["broad","pine","cypress"],n))}mt(t,Ct(-49,7,-49,36),.77,"#d2be91",Be),mt(t,Ct(-54,30,-42,24),.54,"#d2be91",Be),I(-43.7,11.2,4.1,3.5,2.3,"#d9bd8d"),I(-43.7,23.3,4,3.5,2.55,"#cb9d7f");for(const[s,c]of[[-50,12],[-50,22],[-49,34],[-33.2,-11.2],[-26,-13]])S(s,c,Math.PI/2);for(const s of[-6,2,8,14,19.4,27.7,32.8,37.2])for(const c of[-36.15,-22.25,-8.15,6.95,19.85,32.85])n()<.64?R(c,s,Be,.8):_(c,s,.61+n()*.19);I(22.25,10.25,4.1,4.1,10.5,"#879c9b",!0),I(28.25,12.1,4.5,4.7,12.9,"#a1a3a0",!0),I(34.7,22.6,4.2,3.6,9.8,"#91a3a1",!0),I(27.8,21.4,3.2,3.4,8.7,"#bdad90",!0);const o=25.7,D=8.15,b=Be(o,D);t.stamp("box","#ded2b8",o,b+1.25,D,4.25,2.5,4.25),t.stamp("box","#eae0c7",o,b+2.57,D,4.5,.3,4.52);const A=new pn(.16,3.07,15.9,4,1,!1,Math.PI/4);t.mesh(A,"#e9dfc7").position.set(o,b+10.65,D);for(let s=0;s<15;s++){const c=4.25-s*.272;for(const g of[-1,1])for(const y of[-.25,0,.25])t.stamp("box",i,o+c*y,b+3.32+s,D+g*c/2,c*.145,.18,.1,0,0,0,!1),t.stamp("box",i,o+g*c/2,b+3.32+s,D+c*y,.1,.18,c*.145,0,0,0,!1)}t.stamp("box","#ebe0c4",o-.33,b+10.3,D+1.45,.45,4.5,.44),t.stamp("cylinder","#f9e5bb",o,b+19.1,D,.11,1.2,.11);const B=15,U=-7,G=Be(B,U);for(let s=0;s<12;s++){const c=20.05-s*.42,g=-6+.17*Math.sin(s*.29);t.stamp("box","#d0b68d",c,Be(c,g)+.1,g,.48,.22,1.23)}t.stamp("cylinder","#bfb6a1",B,G+.28,U,4.05,.77,3.52),t.stamp("cylinder","#d6c9ad",B,G+1.15,U,2.55,1.5,2.45);const Y=new pn(.98,1.17,8.1,20);t.mesh(Y,"#e8d9bb").position.set(B,G+5.25,U);for(let s=0;s<12;s++){const c=s*Math.PI/6;t.stamp("cylinder","#e9dabb",B+Math.cos(c)*1.01,G+5.44,U+Math.sin(c)*1.01,.15,7,.15),t.stamp("box",i,B+Math.cos(c)*1.11,G+9.07,U+Math.sin(c)*1.11,.24,.68,.1,0,Math.PI/2-c,0,!1)}t.stamp("cylinder","#f1e1c3",B,G+8.64,U,2.32,.23,2.32),t.stamp("cylinder","#efdfc0",B,G+9.54,U,2.45,.25,2.45),t.stamp("cylinder","#dfcfad",B,G+9.77,U,2.25,.28,2.25);for(const[s,c]of[[12,-5],[12.4,-9.2],[17.8,-5],[16.8,-10],[18.6,-8.5],[8.6,-8],[10.4,-10.7]])_(s,c,.89,Be,"cypress");const u=42.2,p=10,M=1.77;t.stamp("box","#c9b58d",u,M-.45,p,7.4,.85,14.1),t.stamp("box","#d7c6a0",u,M+1.15,p,4.7,2.6,12.2),t.stamp("gable","#9b806e",u,M+2.82,p,4.95,.76,12.45);for(let s=-5.25;s<=5.25;s+=1.05)for(const c of[-1,1])t.stamp("box",i,u+c*2.36,M+.78,p+s,.1,1.12,.57,0,0,0,!1),t.stamp("ball",r,u+c*2.37,M+1.33,p+s,.1,.58,.57,0,0,0,!1),t.stamp("box","#ede0bc",u+c*2.42,M+1.6,p+s+.49,.17,2.16,.11);t.stamp("box","#ede1c0",u,M+4.28,p,2.18,5.1,2.18),t.stamp("box","#dfcca6",u,M+6.8,p,2.52,.36,2.52),t.stamp("box","#d9cbaa",u,M+7.68,p,1.92,1.4,1.92),t.stamp("cone","#a68672",u,M+8.75,p,2.12,1.3,2.12,0,Math.PI/4),t.stamp("cylinder","#d7aa63",u,M+9.54,p,.095,.65,.095);function j(s,c,g,y){const N=new En;N.rotation.y=y,N.position.set(s,c,g);const P=new pt(new Sa(.66,32),t.mat("#4f6059"));N.add(P);const H=new pt(new Sa(.57,32),t.mat("#f7e8c2"));H.position.z=.01,N.add(H);for(const[k,q]of[[-.7,.34],[1.26,.45]]){const ee=new pt(new Mn(.048,q,.045),t.mat("#435550"));ee.rotation.z=k,ee.position.set(-Math.sin(k)*q/2,Math.cos(k)*q/2,.035),N.add(ee)}e.add(N)}j(u,M+5.95,p+1.105,0),j(u+1.105,M+5.95,p,Math.PI/2),j(u-1.105,M+5.95,p,-Math.PI/2),j(u,M+5.95,p-1.105,Math.PI);const $=en("FERRY BUILDING",4.18,.46,{background:"#daccab",foreground:"#344e4c",size:69});$.rotation.y=Math.PI/2,$.position.set(u+2.43,M+2.13,p),e.add($);function K(s,c,g,y,N){t.stamp("box","#a98b69",s,.53,c,g,.46,y);for(let P=-g/2+.3;P<g/2;P+=.57)t.stamp("box","#927a5e",s+P,.775,c,.044,.025,y,0,0,0,!1);for(const P of[-1,1])for(let H=-g/2+.23;H<g/2;H+=1.56)t.stamp("cylinder","#6f6151",s+H,.4,c+P*(y/2-.19),.18,1.16,.18);if(N){t.stamp("box","#b9ad8f",s-.35,1.57,c,g*.58,1.63,y*.73),t.stamp("gable","#748180",s-.35,2.65,c,y*.84,.75,g*.67,0,Math.PI/2);for(let P=-g*.23;P<g*.23;P+=.91)for(const H of[-1,1])t.stamp("box",i,s+P,1.8,c+H*y*.37,.4,.49,.06,0,0,0,!1)}}K(49,8.3,10.3,4.25,!1),K(49.7,19.25,11.1,4.45,!0),K(48.5,24.6,8.7,2.3,!1),K(43.5,-1.75,10.4,3.9,!0),K(27.8,-13.2,7.65,2.08,!1),K(21.6,-15.7,7.1,2.25,!1),t.stamp("box","#af9274",50.9,.22,26.6,3.05,.17,1.35),t.stamp("box","#9e8668",52.2,.24,28.25,3.05,.17,1.18);for(const[s,c]of[[50.1,26.65],[51.65,26.55],[51.48,28.22],[52.52,28.38],[53.27,28.22]])t.stamp("ball","#766151",s,.45,c,.77,.27,.36,0,n(),-.16),t.stamp("ball","#836c54",s+.32,.56,c,.28,.26,.24,0,n(),-.25),t.stamp("ball","#675547",s-.2,.38,c+.15,.32,.1,.2);for(const s of[1.2,3.3,16.8,20.8,24,27]){const c=39.7+s*.1;_(c,s,1.08,Be,"palm"),R(c+1,s+.4),s>16&&S(c-.6,s+.68,-Math.PI/2)}const ne=en("PIER 39",2,.45,{background:"#ad6248",foreground:"#fff0cc",size:65,border:!0});ne.position.set(47.25,1.87,25.79),e.add(ne);for(const s of[-1,1])t.stamp("box","#765e4c",47.25+s*.9,1.31,25.72,.11,1.1,.11);for(const[s,c,g]of[[35.7,13.9,"#c0644f"],[36.98,14.22,"#dbad62"],[38.75,14.82,"#ba755c"]]){const y=Be(s,c);t.stamp("cylinder","#756759",s,y+.58,c,.065,1.12,.065),t.stamp("cone",g,s,y+1.24,c,1.02,.34,1.02),t.stamp("cylinder","#d6bc92",s,y+.45,c,.59,.085,.59)}function Z(s,c,g){const y=Be(s,c);t.stamp("box","#b9a27f",s,y+.39,c,1.25,.73,.61),t.stamp("box","#ede3be",s,y+.79,c,1.44,.11,.78),t.stamp("gable",g,s,y+1.61,c-.13,1.57,.34,1.08);for(const N of[-1,1])t.stamp("box","#807261",s+N*.62,y+1.04,c-.4,.07,1.1,.08);for(let N=-.48;N<.57;N+=.23)t.stamp("ball",Dt(["#e79357","#d9ad5f","#9fac66"],n),s+N,y+.93,c,.2,.23,.26)}Z(38,6.6,"#b76556"),Z(38.2,8.4,"#8da394"),Z(38.35,11.25,"#c59f61");function ie(s,c,g,y,N){const P=Nn(s,c);t.stamp("box","#c6b899",s,P+N/2,c,g,N,y),t.stamp("box","#8a8572",s,P+N,c,g+.15,.16,y+.15);for(let H=-g/2+.4;H<g/2-.1;H+=.56)t.stamp("box",i,s+H,P+N*.65,c+y/2+.02,.28,.49,.06,0,0,0,!1)}ie(11.6,-33.1,6.7,3.3,2),ie(12.2,-34.7,5,1.6,2.47),ie(16.2,-31,1.9,1.8,1.23),K(18.5,-32.35,3.75,1.31,!1);const X=Nn(8.15,-32.65);t.mesh(new pn(.33,.51,3.38,10),$a).position.set(8.15,X+1.69,-32.65),t.stamp("cylinder",a,8.15,X+3.61,-32.65,.57,.47,.57),t.stamp("cone","#5d6561",8.15,X+4,-32.65,.81,.43,.81);for(const[s,c]of[[6.3,-31.6],[8,-29.4],[10.1,-29.4],[12.8,-29.4],[16.9,-33.8],[16,-35.5]])_(s,c,.62,Nn,"cypress");for(let s=0;s<19;s++){const c=-57+n()*17.3,g=-45+n()*3.4;c>-45&&g>-44.2||_(c,g,.74+n()*.3,Ui,"pine")}const _e=Mu(e,t,a);return{glass:i,brightGlass:r,bulbs:a,foliage:m,bridge:_e}}function Mu(e,t,n){const a=Math.hypot(9,-36),m=-51,d=-7,T=4.75,v=17.3,_=4.55,S="#b84d32",R="#db6b46",w="#8b3c2b",I=Math.atan2(9,-36),C=(u,p,M)=>[m+u*Math.cos(I)+M*Math.sin(I),p,d-u*Math.sin(I)+M*Math.cos(I)],f=(u,p,M,j,$,K,ne,Z,ie=0)=>t.stamp(u,p,...C(M,j,$),K,ne,Z,ie,I),o=(u,p,M,j,$)=>t.beam(C(...u),C(...p),M,j,$);f("box",w,0,T-.29,a/2,_+.27,.69,a+.28),f("box","#62645b",0,T+.12,a/2,_-.43,.2,a),f("box","#dfbf8b",0,T+.231,a/2,.09,.027,a);for(const u of[-1,1]){f("box",R,u*_/2,T+.52,a/2,.12,.15,a+.12),f("box",S,u*_/2,T+.93,a/2,.09,.09,a+.12);for(let p=.5;p<a;p+=.92)f("box",S,u*_/2,T+.65,p,.08,.59,.08),p<a-.8&&o([u*2.17,T-.61,p],[u*2.17,T+.01,p+.84],.076,R)}const D=[8.75,a-8.75];for(const u of D){for(const p of[-1,1]){const M=p*2.13;f("box","#b9a686",M,.43,u,1.36,1.32,2.15),f("box",S,M,v/2+.39,u,.79,v,1.21),f("box",R,M+p*.41,v/2+.4,u,.14,v+.06,1.3),f("box",R,M,v+.51,u,1.04,.46,1.5),f("ball",n,M,v+.8,u+.12,.14,.14,.14)}for(const p of[3.55,7.91,10.65,13.68,16.14]){f("box",S,0,p,u,4.5,.63,.9),f("box",R,0,p+.27,u,4.45,.14,1.04);for(const M of[-1,1])o([M*1.96,p-.77,u],[M*1.24,p+.02,u],.22,S)}}function b(u){if(u<D[0])return 5.63+(v-5.63)*(u/D[0])**1.52;if(u>D[1])return 5.63+(v-5.63)*((a-u)/D[0])**1.52;const p=(u-D[0])/(D[1]-D[0]);return 6.47+(v-6.47)*(2*p-1)**2}for(const u of[-1,1]){const p=u*2.14;for(const[M,j]of[[0,D[0]],D,[D[1],a]]){const $=Array.from({length:19},(K,ne)=>{const Z=$e.lerp(M,j,ne/18);return C(p,b(Z),Z)});t.mesh(_u($,.12,38),R)}for(let M=1.05;M<a-.5;M+=1.02)o([p,T+.75,M],[p,b(M),M],.058,S,"cylinder");for(const M of[.38,a-.38])f("box","#bbaa87",u*2.14,T-.12,M,1.14,2.8,1.18)}for(let u=2.2;u<a-1;u+=2.82)for(const p of[-2.32,2.32])f("box",S,p,T+.93,u,.071,.84,.071),f("ball",n,p-Math.sign(p)*.1,T+1.35,u,.15,.12,.16);function A(u,p,M){const[j,,$]=C(0,0,u),[K,,ne]=C(0,0,p),Z=Ct(j,$,K,ne,.48),ie=(X,_e)=>{const s=$e.clamp(((X-j)*9+(_e-$)*-36)/(a*(p-u)),0,1);return $e.lerp(T+.22,M(X,_e)+.2,s)};mt(t,Z,_+.06,"#b4a183",ie,-.015),mt(t,Z,_-.42,Ri,ie,.003),mt(t,Z,.081,"#dfbf8b",ie,.026);for(const X of[-1,1]){const[_e,,s]=C(X*_*.5,0,u),[c,,g]=C(X*_*.5,0,p);o([X*_*.5,ie(_e,s)-.19,u],[X*_*.5,ie(c,g)-.19,p],.45,"#b4a183")}for(let X=.19;X<.9;X+=.22){const _e=$e.lerp(u,p,X),[s,,c]=C(0,0,_e),g=ie(s,c),y=M(s,c)-.15,N=Math.max(.12,g-y-.16);f("box","#afa183",0,y+N*.5,_e,3.28,N,.66)}}A(0,-9,Be),A(a,a+3.9,Ui);const[B,,U]=C(0,0,-9),G=new ls([new We(B,U),new We(-52.7,3.55),new We(-48,5)]).getPoints(16).map(u=>[u.x,u.y]);mt(t,G,3.9,Io,Be,.12),mt(t,G,3.18,Ri,Be,.19);for(const u of[.7,a-.75])f("box","#8b8c70",0,1.54,u,4.75,3.2,1.4);const Y=en("GOLDEN GATE",3.25,.43,{background:"#963b2c",foreground:"#ffebc6",size:57});return Y.position.set(...C(0,T+2.97,D[0]+.49)),Y.rotation.y=I,e.add(Y),{local:C,deck:T,length:a}}function Tu(e,t){const n=Yn(6025),i=new En,r={box:new Mn(1,1,1),ball:new wi(.5,10,7),cone:new xo(.5,1,12),cylinder:new pn(.5,.5,1,12)},a=new Map,m=new Map,d=[];e.add(i);function T(s=i){const c=new En;return s.add(c),c}function v(s,c,g,y,N,P,H,k,q,ee=!0){a.has(g)||a.set(g,g.isMaterial?g:hn(g));const oe=a.get(g),we=c+":"+oe.id+":"+ee;m.has(we)||m.set(we,{geo:r[c],mat:oe,nodes:[],shadow:ee});const be=new bo;return be.position.set(y,N,P),be.scale.set(H,k,q),s.add(be),m.get(we).nodes.push(be),be}const _=(s,c,g,y,N,P,H,k,q)=>v(s,"box",c,g,y,N,P,H,k,q),S=(s,c,g,y,N,P,H,k,q)=>v(s,"ball",c,g,y,N,P,H,k,q);function R(s,c=1){const g=T();g.scale.setScalar(c),_(g,"#536063",0,.29,0,.88,.31,1.71),_(g,s,0,.46,.05,.9,.32,1.64),_(g,"#3e565e",0,.68,-.07,.76,.34,.92),_(g,s,0,.87,-.12,.75,.1,.81);for(const y of[-1,1]){_(g,t.bulbs,y*.29,.45,.885,.16,.1,.048,!1),_(g,"#b84c44",y*.28,.46,-.805,.15,.1,.048,!1);for(const N of[-.5,.52]){const P=v(g,"cylinder","#3c4544",y*.44,.2,N,.35,.135,.35);P.rotation.z=Math.PI/2}}return g}function w(){const s=T(),c="#a64132",g="#ebce8f";_(s,"#3c4c49",0,.36,0,1.16,.19,2.89),_(s,c,0,.6,0,1.03,.48,2.7),_(s,"#796c54",0,1.61,0,1.22,.19,2.83),S(s,"#e5d3a7",0,1.71,0,1.15,.21,2.75),_(s,"#5c665b",0,1.04,0,.99,.58,1.02);for(const y of[-1,1]){_(s,g,y*.53,.86,0,.073,.13,2.7);for(const P of[-1.23,-.81,-.39,.02,.42,.83,1.23])_(s,g,y*.515,1.2,P,.084,.69,.085);for(const P of[-.67,.67]){const H=v(s,"cylinder","#424e49",y*.48,.23,P,.37,.14,.37);H.rotation.z=Math.PI/2}const N=en("POWELL & HYDE",1.62,.2,{background:"#a64132",foreground:"#fff2c9",size:78});N.rotation.y=y*Math.PI/2,N.position.set(y*.586,.65,0),s.add(N),_(s,t.bulbs,0,.78,y*1.38,.21,.14,.07,!1),_(s,g,0,.39,y*1.44,1.14,.1,.36)}return s}function I(s,c=1.45){const g=new ds,y=s.map((N,P)=>{const H=new De(N[0],0,N[1]),k=s[(P+s.length-1)%s.length],q=s[(P+1)%s.length],ee=([oe,we])=>new De(oe,0,we).sub(H).normalize().multiplyScalar(c).add(H);return[ee(k),H,ee(q)]});return y.forEach(([N,P,H],k)=>{g.add(new us(N,P,H)),g.add(new ps(H,y[(k+1)%y.length][0]))}),g}function C(s,c,g,y=0){s.rotation.set(-Math.atan2(y,Math.hypot(c,g)),Math.atan2(c,g),0,"YXZ")}const f=[[I([[-37.15,5.65],[-10.7,5.65],[-10.7,16.35],[-37.15,16.35]]),"#e5b654",.08],[I([[18.65,17.65],[30.4,17.65],[30.4,29.38],[18.65,29.38]]),"#8fafb4",.23],[I([[-23.37,17.65],[4.35,17.65],[4.35,29.34],[-23.37,29.34]]),"#e5d6ad",.63],[I([[-9.34,-7.37],[4.34,-7.37],[4.34,4.35],[-9.34,4.35]]),"#be6353",.75],[I([[18.65,5.65],[30.36,5.65],[30.36,16.32],[18.65,16.32]]),"#e7c07c",.18],[I([[31.67,5.65],[40.37,5.65],[41.58,16.34],[31.67,16.34]]),"#9db0a7",.84]];for(const[s,c,g]of f){const y=R(c),N=s.getLength();d.push(P=>{const H=(g+P*2.3/N)%1,k=s.getPointAt(H),q=s.getPointAt((H+.008)%1),ee=Be(k.x,k.z);y.position.set(k.x,ee+.17,k.z),C(y,q.x-k.x,q.z-k.z,Be(q.x,q.z)-ee)})}function o(s,c){const g=c%s/s*2,y=g>1?2-g:g,N=y<.09?y*y/.18+.045:y>.91?.955-(1-y)**2/.18:y;return $e.clamp((N-.045)/.91,0,1)}for(const[s,c]of[[4.46,0],[5.55,23]]){const g=w();d.push(y=>{const N=-7.9+44*o(49,y+c+6);g.position.set(s,Be(s,N)+.19,N),C(g,0,1,Be(s,N+.5)-Be(s,N-.5))})}const D=w();d.push(s=>{const g=-36.3+39.7*o(51,s+31);D.position.set(g,Be(g,5.57)+.19,5.57),C(D,1,0,Be(g+.5,5.57)-Be(g-.5,5.57))});const{bridge:b}=t;for(const[s,c,g]of[[.95,.28,"#d9b773"],[-.95,.41,"#e7d3ac"],[.95,.84,"#8caaab"],[-.95,.73,"#a35c49"]]){const y=R(g,.85),N=Math.sign(s);d.push(P=>{const H=(c+P*.048)%1,k=N>0?H*b.length:(1-H)*b.length,[q,ee,oe]=b.local(s,b.deck+.22,k),[we,,be]=b.local(s,b.deck,k+N);y.visible=k>.75&&k<b.length-.75,y.position.set(q,ee,oe),C(y,we-q,be-oe)})}function A(s,c,g){const y=T();y.scale.setScalar(g);const N=T(y),P=B(["#465b5d","#657263","#746659","#575967"]),H=[],k=[];_(N,s,0,.54,0,.24,.32,.16),S(N,c,0,.79,0,.19,.2,.19),S(N,"#4e4743",0,.855,-.018,.19,.086,.17);for(const q of[-1,1]){const ee=T(N);ee.position.set(q*.156,.663,0),_(ee,s,0,-.105,0,.086,.21,.1),S(ee,c,0,-.232,0,.085,.087,.088),H.push(ee);const oe=T(y);oe.position.set(q*.064,.4,0),_(oe,P,0,-.17,0,.102,.34,.112),_(oe,"#454c49",0,-.35,.027,.115,.085,.17),k.push(oe)}return{node:y,body:N,arms:H,legs:k}}function B(s){return s[Math.floor(n()*s.length)]}const U=["#a95146","#e7ad62","#7a9694","#a2a56d","#d17d6b","#dbcfaa","#548697"],G=["#d3a680","#b37d5c","#805a48","#e5b889"],Y=[[[-21.7,31],[2.8,31],[2.8,34.3],[-21.7,34.3]],[[-21.9,19],[-21.9,28.15],[-35.9,28.15],[-35.9,19]],[[7,18.95],[16,18.95],[16,28],[7,28]],[[19.85,6.85],[29.05,6.85],[29.05,15.15],[19.85,15.15]],[[37,15.1],[39,15.1],[40.7,28.6],[37,28.6]],[[-48.9,9.5],[-48.9,34.5],[-51.1,34.1],[-51,10.5]]];for(const[s,c]of Y.entries()){const g=I(c,.48);for(let y=0;y<(s===0||s===4?6:4);y++){const{node:N,body:P,arms:H,legs:k}=A(B(U),B(G),.94+n()*.2),q=.66+n()*.37,ee=n(),oe=y%2?1:-1,we=g.getLength();d.push(be=>{const x=(1+(ee+be*q*oe/we)%1)%1,Oe=g.getPointAt(x),xe=g.getPointAt((1+x+.006*oe)%1);N.position.set(Oe.x,Be(Oe.x,Oe.z)+.15,Oe.z),C(N,xe.x-Oe.x,xe.z-Oe.z);const ke=be*8.5*q+ee*17;P.position.y=Math.abs(Math.sin(ke))*.035;for(let Se=0;Se<2;Se++)k[Se].rotation.x=Math.sin(ke+Se*Math.PI)*.51,H[Se].rotation.x=-k[Se].rotation.x*.74})}}for(const[s,c,g]of[[-19.5,32.56,0],[-12.3,32.53,0],[-3.8,32.57,0],[38.98,6.75,2],[38.58,8.42,-1.1],[39.39,8.63,1.8],[38.7,12.05,-2],[17.7,-6.4,1.1]]){const{node:y,body:N,arms:P,legs:H}=A(B(U),B(G),1.02),k=c>32;if(y.position.set(s,Be(s,c)+(k?.18:.1),c),y.rotation.y=g,k){N.position.y=-.095;for(const q of H)q.position.y=.22,q.position.z=.105,q.rotation.x=-.72}d.push(q=>{N.rotation.y=Math.sin(q*1.35+s)*.1,P[0].rotation.x=.16+Math.sin(q*2.1+s)*(k?.15:.47)})}const u=T();S(u,"#b78054",0,.24,0,.22,.25,.52),S(u,"#9f6d4d",0,.34,.26,.2,.2,.22),S(u,"#f0dab7",0,.305,.345,.16,.125,.16);const p=v(u,"cylinder","#a87952",0,.3,-.32,.085,.24,.09);p.rotation.x=-.78;const M=[];for(const s of[-1,1])for(const c of[-.145,.145])M.push(_(u,"#c79a70",s*.067,.12,c,.065,.22,.077));d.push(s=>{const c=-8.5+Math.sin(s*.28)*2.1,g=34.96+Math.cos(s*.28)*.38;u.position.set(c,Be(c,g)+.13,g),C(u,Math.cos(s*.28)*2.1,-Math.sin(s*.28)*.38),p.rotation.z=Math.sin(s*15)*.41,M.forEach((y,N)=>{y.rotation.x=Math.sin(s*13+N*Math.PI*.58)*.44})});const j=new Wn({color:"#d7e9cb",opacity:.68,transparent:!0,depthWrite:!1});function $(s,c){const g=[];for(const P of[-1,1])for(let H=0;H<5;H++){const k=-.28*c-H*c*.46,q=P*(c*.2+H*c*.24);g.push(q,k,q+P*.38*c,k-c*.48,q+P*.15*c,k-c*.42)}const y=new Ot;y.setAttribute("position",new It(g.flatMap((P,H)=>H%2?[.027,P]:[P]),3));const N=new pt(y,j);N.material.side=St,s.add(N)}const K=new Ro([[53,-8],[54.8,11.7],[56.4,19.4],[58.2,12.5],[55,-17],[39,-31],[24,-35],[22,-23],[36,-19]].map(([s,c])=>new De(s,0,c)),!0);function ne(){const s=T(),c=T(s),g="#3f5960",y="#e8e2c5";S(c,g,0,.21,.07,1.53,.49,4.15),_(c,y,0,.47,-.05,1.34,.4,2.8),S(c,y,0,.46,1.04,1.29,.36,1.55),_(c,"#c4a46d",0,.68,-.08,1.43,.105,2.68),_(c,y,0,.97,-.05,1.16,.52,1.96),_(c,g,0,1.27,-.07,1.3,.09,2.05),_(c,y,0,1.41,-.12,.76,.21,.86),_(c,"#ba6649",0,1.65,-.37,.32,.35,.31),_(c,g,0,1.84,-.37,.35,.06,.34),_(c,t.bulbs,0,.97,.95,.35,.16,.07,!1);for(const N of[-1,1])for(let P=-.72;P<.92;P+=.34)_(c,t.glass,N*.589,1.02,P,.047,.25,.22,!1);return $(s,1.48),{node:s,ship:c}}const Z=ne();d.push(s=>{const c=(.41+s*.0091)%1,g=K.getPointAt(c),y=K.getPointAt((c+.006)%1);Z.node.position.set(g.x,.04,g.z),Z.ship.rotation.z=Math.sin(s*1.35)*.028,Z.ship.position.y=Math.sin(s*1.65)*.06,C(Z.node,y.x-g.x,y.z-g.z)});for(const[s,[c,g,y,N]]of[[-16,-26,7.2,5],[25,-24,6.1,4.7],[-28,-38,6.2,3]].entries()){const P=T();$(P,.62);const H=T(P);S(H,"#f4e3b5",0,.17,0,.61,.3,1.78),_(H,"#965c46",0,.306,-.06,.39,.09,.94),v(H,"cylinder","#877865",0,.93,.07,.058,1.35,.058);const k=new Ot;k.setAttribute("position",new It([.01,1.63,.02,.38,.43,-.61,.01,.43,.03,-.015,1.42,.11,-.33,.5,.62,-.015,.48,.1],3)),k.computeVertexNormals();const q=new pt(k,new Hn({color:s===1?"#e2a480":"#f3e5bd",side:St,roughness:1}));H.add(q),d.push(ee=>{const oe=ee*.088+s*2.1;P.position.set(c+y*Math.sin(oe),.028,g+N*Math.cos(oe)),H.rotation.z=Math.sin(ee*1.32+s)*.077-.12,C(P,y*Math.cos(oe),-N*Math.sin(oe))})}for(let s=0;s<9;s++){const c=T();S(c,"#f8ecd4",0,0,0,.22,.15,.46,!1);const g=[];for(const y of[-1,1]){const N=T(c),P=S(N,"#f8ecd4",y*.29,0,-.018,.69,.06,.24,!1);P.rotation.y=y*.15,S(N,"#6e7775",y*.59,0,-.06,.18,.052,.127,!1),g.push(N)}d.push(y=>{const N=y*(.28+s*.004)+s*2.4,P=-16+(10+s*2.5)*Math.sin(N),H=-21+(7.5+s*.58)*Math.cos(N);c.position.set(P,7.2+.44*s+Math.sin(N*2)*1.5,H),C(c,Math.cos(N)*(10+s*2.5),-Math.sin(N)*(7.5+s*.58));const k=.3+.68*Math.max(0,Math.sin(N*2+s)),q=Math.sin(y*9+s*1.2)*.7*k;g[0].rotation.z=q,g[1].rotation.z=-q})}const ie=new wt({uniforms:{time:{value:0},haze:{value:new Ke("#d7dacf")},opacity:{value:.19}},transparent:!0,depthWrite:!1,side:St,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec2 v;
      uniform float time;
      uniform vec3 haze;
      uniform float opacity;
      void main(){
        vec2 p=(v-.5)*2.;
        float billow=.78+.12*sin(p.x*9.+time*.4)+.1*cos(p.x*17.-time*.26);
        float a=(1.-smoothstep(.01,1.,length(vec2(p.x,p.y*(1.1+billow)))))*billow*opacity;
        gl_FragColor=vec4(haze,a);
        #include <colorspace_fragment>
      }
    `});for(let s=0;s<5;s++){const c=new pt(new Sn(9.5+s*1.1,1.65+s*.4),ie);c.rotation.y=.6,c.renderOrder=1,e.add(c),d.push(g=>{c.position.set(-45+s*6.05+Math.sin(g*.11+s)*2.2,2.1+s*.39,-31.3-s*2.45)})}const X=new tn().makeScale(0,0,0);for(const s of m.values())s.mesh=new Ao(s.geo,s.mat,s.nodes.length),s.mesh.castShadow=s.shadow,s.mesh.receiveShadow=!0,s.mesh.frustumCulled=!1,s.mesh.instanceMatrix.setUsage(fs),e.add(s.mesh);function _e(s){for(const c of d)c(s);for(const[c,g]of t.foliage.entries())g.rotation.x=Math.sin(s*1.08+c)*.055,g.rotation.z=Math.sin(s*1.2+c*1.3)*.052;ie.uniforms.time.value=s,i.updateMatrixWorld(!0);for(const{mesh:c,nodes:g}of m.values())g.forEach((y,N)=>{let P=!0;for(let H=y;H&&H!==i;H=H.parent)P&&=H.visible;c.setMatrixAt(N,P?y.matrixWorld:X)}),c.instanceMatrix.needsUpdate=!0}return{update:_e,mistMaterial:ie}}const lt=e=>document.getElementById(e),eo=lt("exhibit"),fi=lt("viewport"),di=lt("city"),On=lt("help-dialog"),Vt=matchMedia("(prefers-reduced-motion: reduce)");lt("help-open").addEventListener("click",()=>On.showModal());On.addEventListener("click",e=>{e.target===On&&On.close()});const fn={day:{sun:"#fff0d0",sky:"#e2f0f6",ground:"#a8a68a",sunPower:2.45,ambient:1.91,sunPosition:[-32,92,59],deep:"#267d92",shallow:"#6abbc0",shine:"#c2e6d6",haze:"#e4efed",mist:.36,window:.035,goldWindow:.105,bulbs:.26},gold:{sun:"#ffd19a",sky:"#e4edf3",ground:"#a8a293",sunPower:2.7,ambient:1.76,sunPosition:[-63,58,52],deep:"#267e8e",shallow:"#61adab",shine:"#c5debd",haze:"#f0e0c5",mist:.27,window:.075,goldWindow:.24,bulbs:.48},night:{sun:"#a1b4ff",sky:"#aabedb",ground:"#636579",sunPower:.85,ambient:.83,sunPosition:[42,80,-23],deep:"#142e51",shallow:"#356683",shine:"#82afc0",haze:"#a6b7cd",mist:.22,window:.45,goldWindow:1.7,bulbs:2.14}};for(const e of Object.values(fn)){for(const t of["sun","sky","ground","deep","shallow","shine","haze"])e[t]=new Ke(e[t]);e.sunPosition=new De(...e.sunPosition)}function xu(){let e;try{e=new Jd({canvas:di,alpha:!0,antialias:!0})}catch(c){lt("webgl-error").hidden=!1,console.error("WebGL initialization failed",c);return}e.setClearColor(0,0),e.toneMapping=So,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=Eo;const t=new hs,n=new En;t.add(n);const i=new ms,r=new _s;r.castShadow=!0,r.shadow.camera.left=-87,r.shadow.camera.right=87,r.shadow.camera.top=72,r.shadow.camera.bottom=-72,r.shadow.camera.near=5,r.shadow.camera.far=225,r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-17e-5,r.shadow.normalBias=.18,t.add(i,r,r.target);const a=mu(n),m=gu(n,a),d=Su(n,a);a.finish();const T=Tu(n,d);T.update(0);const v=new vo(-100,100,60,-60,.2,480),_=new tu(v,di),S=new De(-1.5,1,-.2),R=new De(.67,.85,1.19).normalize().multiplyScalar(188),w=matchMedia("(max-width: 720px)");_.target.copy(S),v.position.copy(S).add(R),_.enableDamping=!Vt.matches,_.dampingFactor=.11,_.minZoom=.58,_.maxZoom=3.7,_.minPolarAngle=.29,_.maxPolarAngle=Math.PI*.475,_.rotateSpeed=.67,_.zoomSpeed=.86,_.update();let I=1,C=1,f=null,o=null,D=Vt.matches,b=fn.gold,A=0,B=performance.now(),U=!0,G=!0;const Y=new De,u=lt("landmark-panel"),p=lt("pause"),M=Eu.map(c=>{const g=document.createElement("button");g.type="button",g.className="place",g.setAttribute("aria-pressed","false");const y=document.createElement("span");y.textContent=c.name;const N=document.createElement("span");N.setAttribute("aria-hidden","true"),N.textContent="↗",g.append(y,N),lt("landmark-list").append(g);const P=document.createElement("button");P.type="button",P.className="pin",P.setAttribute("aria-label",c.name),P.setAttribute("aria-pressed","false"),lt("pins").append(P);for(const H of[g,P])H.addEventListener("click",()=>ne(c));return{landmark:c,button:g,pin:P,point:new De(...c.marker)}});function j(){I=fi.clientWidth,C=fi.clientHeight;const c=w.matches?0:$e.clamp(I*.188,185,302),g=Math.min((I-c)/(w.matches?163:165),(C-103)/94);v.left=-I/(2*g),v.right=-v.left,v.top=C/(2*g),v.bottom=-v.top,v.setViewOffset(I,C,-c*.49,w.matches?-C*.054:-C*.008,I,C),e.setPixelRatio(Math.min(devicePixelRatio,w.matches?1.55:1.65)),e.setSize(I,C,!1),U=!0}new ResizeObserver(j).observe(fi),j();function $(c){D=c,p.setAttribute("aria-pressed",String(c)),p.setAttribute("aria-label",c?"Resume movement":"Pause movement"),p.title=c?"Resume movement":"Pause movement",lt("pause-symbol").setAttribute("d",c?"M9 6l9 6-9 6V6Z":"M9 6v12m6-12v12")}$(D),p.addEventListener("click",()=>$(!D)),Vt.addEventListener("change",c=>{_.enableDamping=!c.matches&&!f,c.matches&&$(!0)});function K(c,g,y=v.position.clone().sub(_.target)){if(_.enableDamping){const N=v.position.clone(),P=_.target.clone();_.enableDamping=!1,_.update(),v.position.copy(N),_.target.copy(P),_.update()}f={start:performance.now(),from:_.target.clone(),to:c.clone(),fromOffset:v.position.clone().sub(_.target),toOffset:y.clone(),fromZoom:v.zoom,toZoom:$e.clamp(g,_.minZoom,_.maxZoom)},U=!0}function ne(c){if(o=c,u.hidden=!c,c){lt("landmark-title").textContent=c.name,lt("landmark-district").textContent=c.district,lt("landmark-description").textContent=c.fact;const g=c.zoom*(w.matches?1.28:1),y=c.id==="bridge"?new De(.75,.66,1).normalize().multiplyScalar(188):R;K(new De(...c.view),g,y)}for(const{landmark:g,button:y,pin:N}of M){const P=g===o;for(const H of[y,N])H.classList.toggle("selected",P),H.setAttribute("aria-pressed",String(P))}}lt("landmark-close").addEventListener("click",()=>{const c=M.find(g=>g.landmark===o)?.button;ne(null),c?.focus()}),lt("reset").addEventListener("click",()=>{ne(null),K(S,1,R)});function Z(c){K(_.target,(f?.toZoom??v.zoom)*c)}lt("zoom-in").addEventListener("click",()=>Z(1.24)),lt("zoom-out").addEventListener("click",()=>Z(1/1.24)),_.addEventListener("start",()=>{f=null,_.enableDamping=!Vt.matches}),_.addEventListener("change",()=>{U=!0}),di.addEventListener("keydown",c=>{const g={ArrowLeft:[.15,0],ArrowRight:[-.15,0],ArrowUp:[0,-.105],ArrowDown:[0,.105]};if(g[c.key]){const[y,N]=g[c.key],P=new Ti().setFromVector3(v.position.clone().sub(_.target));P.theta+=y,P.phi=$e.clamp(P.phi+N,_.minPolarAngle,_.maxPolarAngle),K(_.target,v.zoom,new De().setFromSpherical(P))}else if(["+","="].includes(c.key))Z(1.23);else if(["-","_"].includes(c.key))Z(1/1.23);else if(c.key==="Home")lt("reset").click();else if(c.key==="Escape"&&o)ne(null);else return;c.preventDefault()});function ie(c){i.color.lerp(b.sky,c),i.groundColor.lerp(b.ground,c),i.intensity=$e.lerp(i.intensity,b.ambient,c),r.color.lerp(b.sun,c),r.position.lerp(b.sunPosition,c),r.intensity=$e.lerp(r.intensity,b.sunPower,c);for(const g of["deep","shallow","shine"])m.water.uniforms[g].value.lerp(b[g],c);T.mistMaterial.uniforms.haze.value.lerp(b.haze,c),T.mistMaterial.uniforms.opacity.value=$e.lerp(T.mistMaterial.uniforms.opacity.value,b.mist,c),d.glass.emissiveIntensity=$e.lerp(d.glass.emissiveIntensity,b.window,c),d.brightGlass.emissiveIntensity=$e.lerp(d.brightGlass.emissiveIntensity,b.goldWindow,c),d.bulbs.emissiveIntensity=$e.lerp(d.bulbs.emissiveIntensity,b.bulbs,c),m.water.uniforms.lamps.value=$e.lerp(m.water.uniforms.lamps.value,b===fn.night?1:0,c),m.surf.opacity=$e.lerp(m.surf.opacity,b===fn.night?.23:.46,c)}const X=Array.from(document.querySelectorAll("[data-mood]"));for(const c of X)c.addEventListener("click",()=>{b=fn[c.dataset.mood],eo.dataset.mood=c.dataset.mood;for(const g of X)g.setAttribute("aria-pressed",String(g===c));U=!0});ie(1);function _e(){for(const{pin:c,point:g}of M){Y.copy(g).project(v);const y=(Y.x+1)*I/2,N=(1-Y.y)*C/2,P=w.matches?N<218:y<282&&N<Math.min(610,C*.8),H=y>12&&y<I-18&&N>15&&N<C-57&&!P;c.classList.toggle("offscreen",!H),c.tabIndex=H?0:-1,H&&(c.style.transform="translate("+(y-9.5).toFixed(2)+"px,"+(N-9.5).toFixed(2)+"px)")}}function s(c){requestAnimationFrame(s);const g=Math.min((c-B)/1e3,.08);if(B=c,f){const y=Vt.matches?1:Math.min((c-f.start)/670,1),N=y*y*(3-2*y);_.target.lerpVectors(f.from,f.to,N),v.position.lerpVectors(f.fromOffset,f.toOffset,N).add(_.target),v.zoom=$e.lerp(f.fromZoom,f.toZoom,N),v.updateProjectionMatrix(),U=!0,y===1&&(f=null,_.enableDamping=!Vt.matches)}if(_.update(),D||(A+=g,T.update(A),m.water.uniforms.time.value=A,G=!0),Math.abs(i.intensity-b.ambient)>4e-4&&(ie(Vt.matches?1:1-Math.exp(-g*6)),G=!0),U||G){if(e.render(t,v),U){_e();const y=$e.smoothstep(v.zoom,1.04,1.45)+Math.min(.8,_.target.distanceTo(S)*.063);eo.style.setProperty("--guide-veil",Math.min(1,y).toFixed(2))}U=!1,G=!1}}requestAnimationFrame(s)}xu();
