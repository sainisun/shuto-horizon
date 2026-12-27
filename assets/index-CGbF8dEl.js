(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Io="172",$i={ROTATE:0,DOLLY:1,PAN:2},ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Th=0,nl=1,Eh=2,Ic=1,Uc=2,Hn=3,Kn=0,Xt=1,wt=2,Xn=0,Zi=1,Ti=2,il=3,sl=4,Ah=5,Si=100,Rh=101,Ch=102,Ph=103,Lh=104,Dh=200,Ih=201,Uh=202,Nh=203,Ga=204,Va=205,Fh=206,Oh=207,kh=208,Bh=209,Hh=210,zh=211,Gh=212,Vh=213,Wh=214,Wa=0,Xa=1,qa=2,ts=3,Ka=4,ja=5,Ya=6,$a=7,Nc=0,Xh=1,qh=2,hi=0,Kh=1,jh=2,Yh=3,Fc=4,$h=5,Zh=6,Qh=7,rl="attached",Jh="detached",Oc=300,ns=301,is=302,kr=303,Za=304,Kr=306,et=1e3,Rn=1001,Br=1002,Qt=1003,kc=1004,Ds=1005,Ot=1006,Pr=1007,Cn=1008,jn=1009,Bc=1010,Hc=1011,Bs=1012,Uo=1013,Ei=1014,nn=1015,ln=1016,No=1017,Fo=1018,ss=1020,zc=35902,Gc=1021,Vc=1022,pn=1023,Wc=1024,Xc=1025,Qi=1026,rs=1027,Oo=1028,ko=1029,qc=1030,Bo=1031,Ho=1033,Lr=33776,Dr=33777,Ir=33778,Ur=33779,Qa=35840,Ja=35841,eo=35842,to=35843,no=36196,io=37492,so=37496,ro=37808,ao=37809,oo=37810,lo=37811,co=37812,ho=37813,uo=37814,fo=37815,po=37816,mo=37817,go=37818,_o=37819,vo=37820,yo=37821,Nr=36492,Mo=36494,xo=36495,Kc=36283,So=36284,bo=36285,wo=36286,Hs=2300,zs=2301,ea=2302,al=2400,ol=2401,ll=2402,ed=2500,td=0,jc=1,To=2,nd=3200,id=3201,Yc=0,sd=1,tn="",Ze="srgb",Ht="srgb-linear",Hr="linear",_t="srgb",Pi=7680,cl=519,rd=512,ad=513,od=514,$c=515,ld=516,cd=517,hd=518,dd=519,Eo=35044,hl="300 es",Wn=2e3,zr=2001;class Ai{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dl=1234567;const Us=Math.PI/180,as=180/Math.PI;function wn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[r&255]+zt[r>>8&255]+zt[r>>16&255]+zt[r>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Ke(r,e,t){return Math.max(e,Math.min(t,r))}function zo(r,e){return(r%e+e)%e}function ud(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function fd(r,e,t){return r!==e?(t-r)/(e-r):0}function Ns(r,e,t){return(1-t)*r+t*e}function pd(r,e,t,n){return Ns(r,e,1-Math.exp(-t*n))}function md(r,e=1){return e-Math.abs(zo(r,e*2)-e)}function gd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function _d(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function vd(r,e){return r+Math.floor(Math.random()*(e-r+1))}function yd(r,e){return r+Math.random()*(e-r)}function Md(r){return r*(.5-Math.random())}function xd(r){r!==void 0&&(dl=r);let e=dl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sd(r){return r*Us}function bd(r){return r*as}function wd(r){return(r&r-1)===0&&r!==0}function Td(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ed(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ad(r,e,t,n,i){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),u=a((e-n)/2),f=s((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*d,l*u,o*c);break;case"YZY":r.set(l*u,o*h,l*d,o*c);break;case"ZXZ":r.set(l*d,l*u,o*h,o*c);break;case"XZX":r.set(o*h,l*m,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*m,o*c);break;case"ZYZ":r.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function pt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const xe={DEG2RAD:Us,RAD2DEG:as,generateUUID:wn,clamp:Ke,euclideanModulo:zo,mapLinear:ud,inverseLerp:fd,lerp:Ns,damp:pd,pingpong:md,smoothstep:gd,smootherstep:_d,randInt:vd,randFloat:yd,randFloatSpread:Md,seededRandom:xd,degToRad:Sd,radToDeg:bd,isPowerOfTwo:wd,ceilPowerOfTwo:Td,floorPowerOfTwo:Ed,setQuaternionFromProperEuler:Ad,normalize:pt,denormalize:Sn};class we{constructor(e=0,t=0){we.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,n,i,s,a,o,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],y=i[1],M=i[4],v=i[7],T=i[2],E=i[5],A=i[8];return s[0]=a*_+o*y+l*T,s[3]=a*g+o*M+l*E,s[6]=a*p+o*v+l*A,s[1]=c*_+h*y+d*T,s[4]=c*g+h*M+d*E,s[7]=c*p+h*v+d*A,s[2]=u*_+f*y+m*T,s[5]=u*g+f*M+m*E,s[8]=u*p+f*v+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,m=t*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=d*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=u*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ta.makeScale(e,t)),this}rotate(e){return this.premultiply(ta.makeRotation(-e)),this}translate(e,t){return this.premultiply(ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ta=new We;function Zc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Gs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Rd(){const r=Gs("canvas");return r.style.display="block",r}const ul={};function Ki(r){r in ul||(ul[r]=!0,console.warn(r))}function Cd(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Pd(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ld(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const fl=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){const r={enabled:!0,workingColorSpace:Ht,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===_t&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===tn?Hr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ht]:{primaries:e,whitePoint:n,transfer:Hr,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:fl,fromXYZ:pl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),r}const tt=Dd();function qn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ji(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Li;class Id{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Li===void 0&&(Li=Gs("canvas")),Li.width=e.width,Li.height=e.height;const n=Li.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Li}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Gs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=qn(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qn(t[n]/255)*255):t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ud=0;class Qc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=wn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(na(i[a].image)):s.push(na(i[a]))}else s=na(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function na(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Id.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nd=0;class Dt extends Ai{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,n=Rn,i=Rn,s=Ot,a=Cn,o=pn,l=jn,c=Dt.DEFAULT_ANISOTROPY,h=tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=wn(),this.name="",this.source=new Qc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case et:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case et:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Oc;Dt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,n=0,i=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,v=(f+1)/2,T=(p+1)/2,E=(h+u)/4,A=(d+_)/4,R=(m+g)/4;return M>v&&M>T?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=E/n,s=A/n):v>T?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=E/i,s=R/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=A/s,i=R/s),this.set(n,i,s,t),this}let y=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fd extends Ai{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Dt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Qc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tn extends Fd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Jc extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Od extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[a+0],f=s[a+1],m=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(d!==_||l!==u||c!==f||h!==m){let g=1-o;const p=l*u+c*f+h*m+d*_,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),E=Math.atan2(T,p*y);g=Math.sin(g*E)/T,o=Math.sin(o*E)/T}const v=o*y;if(l=l*g+u*v,c=c*g+f*v,h=h*g+m*v,d=d*g+_*v,g===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],u=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),f=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ml.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ia.copy(this).projectOnVector(e),this.sub(ia)}reflect(e){return this.sub(ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ia=new C,ml=new Vt;class Yn{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gn):gn.fromBufferAttribute(s,a),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),tr.subVectors(this.max,xs),Di.subVectors(e.a,xs),Ii.subVectors(e.b,xs),Ui.subVectors(e.c,xs),Zn.subVectors(Ii,Di),Qn.subVectors(Ui,Ii),pi.subVectors(Di,Ui);let t=[0,-Zn.z,Zn.y,0,-Qn.z,Qn.y,0,-pi.z,pi.y,Zn.z,0,-Zn.x,Qn.z,0,-Qn.x,pi.z,0,-pi.x,-Zn.y,Zn.x,0,-Qn.y,Qn.x,0,-pi.y,pi.x,0];return!sa(t,Di,Ii,Ui,tr)||(t=[1,0,0,0,1,0,0,0,1],!sa(t,Di,Ii,Ui,tr))?!1:(nr.crossVectors(Zn,Qn),t=[nr.x,nr.y,nr.z],sa(t,Di,Ii,Ui,tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const In=[new C,new C,new C,new C,new C,new C,new C,new C],gn=new C,er=new Yn,Di=new C,Ii=new C,Ui=new C,Zn=new C,Qn=new C,pi=new C,xs=new C,tr=new C,nr=new C,mi=new C;function sa(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){mi.fromArray(r,s);const o=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const kd=new Yn,Ss=new C,ra=new C;class Ln{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):kd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);const t=Ss.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ss,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(ra)),this.expandByPoint(Ss.copy(e.center).sub(ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new C,aa=new C,ir=new C,Jn=new C,oa=new C,sr=new C,la=new C;class Ws{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){aa.copy(e).add(t).multiplyScalar(.5),ir.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(aa);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ir),o=Jn.dot(this.direction),l=-Jn.dot(ir),c=Jn.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=s*h,d>=0)if(u>=-m)if(u<=m){const _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(aa).addScaledVector(ir,u),f}intersectSphere(e,t){Un.subVectors(e.center,this.origin);const n=Un.dot(this.direction),i=Un.dot(Un)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,i,s){oa.subVectors(t,e),sr.subVectors(n,e),la.crossVectors(oa,sr);let a=this.direction.dot(la),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jn.subVectors(this.origin,e);const l=o*this.direction.dot(sr.crossVectors(Jn,sr));if(l<0)return null;const c=o*this.direction.dot(oa.cross(Jn));if(c<0||l+c>a)return null;const h=-o*Jn.dot(la);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Be{constructor(e,t,n,i,s,a,o,l,c,h,d,u,f,m,_,g){Be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,d,u,f,m,_,g)}set(e,t,n,i,s,a,o,l,c,h,d,u,f,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Be().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ni.setFromMatrixColumn(e,0).length(),s=1/Ni.setFromMatrixColumn(e,1).length(),a=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=a*h,f=a*d,m=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,m=c*h,_=c*d;t[0]=u+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,m=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,m=o*h,_=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-_*d}else if(e.order==="XZY"){const u=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bd,e,Hd)}lookAt(e,t,n){const i=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),ei.crossVectors(n,an),ei.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ei.crossVectors(n,an)),ei.normalize(),rr.crossVectors(an,ei),i[0]=ei.x,i[4]=rr.x,i[8]=an.x,i[1]=ei.y,i[5]=rr.y,i[9]=an.y,i[2]=ei.z,i[6]=rr.z,i[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],y=n[3],M=n[7],v=n[11],T=n[15],E=i[0],A=i[4],R=i[8],S=i[12],x=i[1],L=i[5],N=i[9],F=i[13],H=i[2],G=i[6],I=i[10],Y=i[14],W=i[3],ne=i[7],se=i[11],pe=i[15];return s[0]=a*E+o*x+l*H+c*W,s[4]=a*A+o*L+l*G+c*ne,s[8]=a*R+o*N+l*I+c*se,s[12]=a*S+o*F+l*Y+c*pe,s[1]=h*E+d*x+u*H+f*W,s[5]=h*A+d*L+u*G+f*ne,s[9]=h*R+d*N+u*I+f*se,s[13]=h*S+d*F+u*Y+f*pe,s[2]=m*E+_*x+g*H+p*W,s[6]=m*A+_*L+g*G+p*ne,s[10]=m*R+_*N+g*I+p*se,s[14]=m*S+_*F+g*Y+p*pe,s[3]=y*E+M*x+v*H+T*W,s[7]=y*A+M*L+v*G+T*ne,s[11]=y*R+M*N+v*I+T*se,s[15]=y*S+M*F+v*Y+T*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+s*l*d-i*c*d-s*o*u+n*c*u+i*o*f-n*l*f)+_*(+t*l*f-t*c*u+s*a*u-i*a*f+i*c*h-s*l*h)+g*(+t*c*d-t*o*f-s*a*d+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-t*l*d+t*o*u+i*a*d-n*a*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],y=d*g*c-_*u*c+_*l*f-o*g*f-d*l*p+o*u*p,M=m*u*c-h*g*c-m*l*f+a*g*f+h*l*p-a*u*p,v=h*_*c-m*d*c+m*o*f-a*_*f-h*o*p+a*d*p,T=m*d*l-h*_*l-m*o*u+a*_*u+h*o*g-a*d*g,E=t*y+n*M+i*v+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=y*A,e[1]=(_*u*s-d*g*s-_*i*f+n*g*f+d*i*p-n*u*p)*A,e[2]=(o*g*s-_*l*s+_*i*c-n*g*c-o*i*p+n*l*p)*A,e[3]=(d*l*s-o*u*s-d*i*c+n*u*c+o*i*f-n*l*f)*A,e[4]=M*A,e[5]=(h*g*s-m*u*s+m*i*f-t*g*f-h*i*p+t*u*p)*A,e[6]=(m*l*s-a*g*s-m*i*c+t*g*c+a*i*p-t*l*p)*A,e[7]=(a*u*s-h*l*s+h*i*c-t*u*c-a*i*f+t*l*f)*A,e[8]=v*A,e[9]=(m*d*s-h*_*s-m*n*f+t*_*f+h*n*p-t*d*p)*A,e[10]=(a*_*s-m*o*s+m*n*c-t*_*c-a*n*p+t*o*p)*A,e[11]=(h*o*s-a*d*s-h*n*c+t*d*c+a*n*f-t*o*f)*A,e[12]=T*A,e[13]=(h*_*i-m*d*i+m*n*u-t*_*u-h*n*g+t*d*g)*A,e[14]=(m*o*i-a*_*i-m*n*l+t*_*l+a*n*g-t*o*g)*A,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*u+t*o*u)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,m=s*d,_=a*h,g=a*d,p=o*d,y=l*c,M=l*h,v=l*d,T=n.x,E=n.y,A=n.z;return i[0]=(1-(_+p))*T,i[1]=(f+v)*T,i[2]=(m-M)*T,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(u+p))*E,i[6]=(g+y)*E,i[7]=0,i[8]=(m+M)*A,i[9]=(g-y)*A,i[10]=(1-(u+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Ni.set(i[0],i[1],i[2]).length();const a=Ni.set(i[4],i[5],i[6]).length(),o=Ni.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],_n.copy(this);const c=1/s,h=1/a,d=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,t.setFromRotationMatrix(_n),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=Wn){const l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let f,m;if(o===Wn)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===zr)f=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Wn){const l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-s),u=(t+e)*c,f=(n+i)*h;let m,_;if(o===Wn)m=(a+s)*d,_=-2*d;else if(o===zr)m=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ni=new C,_n=new Be,Bd=new C(0,0,0),Hd=new C(1,1,1),ei=new C,rr=new C,an=new C,gl=new Be,_l=new Vt;class En{constructor(e=0,t=0,n=0,i=En.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _l.setFromEuler(this),this.setFromQuaternion(_l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class eh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zd=0;const vl=new C,Fi=new Vt,Nn=new Be,ar=new C,bs=new C,Gd=new C,Vd=new Vt,yl=new C(1,0,0),Ml=new C(0,1,0),xl=new C(0,0,1),Sl={type:"added"},Wd={type:"removed"},Oi={type:"childadded",child:null},ca={type:"childremoved",child:null};class xt extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new C,t=new En,n=new Vt,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Be},normalMatrix:{value:new We}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(yl,e)}rotateY(e){return this.rotateOnAxis(Ml,e)}rotateZ(e){return this.rotateOnAxis(xl,e)}translateOnAxis(e,t){return vl.copy(e).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yl,e)}translateY(e){return this.translateOnAxis(Ml,e)}translateZ(e){return this.translateOnAxis(xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ar.copy(e):ar.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(bs,ar,this.up):Nn.lookAt(ar,bs,this.up),this.quaternion.setFromRotationMatrix(Nn),i&&(Nn.extractRotation(i.matrixWorld),Fi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sl),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wd),ca.child=e,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sl),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,Gd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Vd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}xt.DEFAULT_UP=new C(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new C,Fn=new C,ha=new C,On=new C,ki=new C,Bi=new C,bl=new C,da=new C,ua=new C,fa=new C,pa=new lt,ma=new lt,ga=new lt;class bn{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),vn.subVectors(e,t),i.cross(vn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){vn.subVectors(i,t),Fn.subVectors(n,t),ha.subVectors(e,t);const a=vn.dot(vn),o=vn.dot(Fn),l=vn.dot(ha),c=Fn.dot(Fn),h=Fn.dot(ha),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,n),ga.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(pa,s.x),a.addScaledVector(ma,s.y),a.addScaledVector(ga,s.z),a}static isFrontFacing(e,t,n,i){return vn.subVectors(n,t),Fn.subVectors(e,t),vn.cross(Fn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),vn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;ki.subVectors(i,n),Bi.subVectors(s,n),da.subVectors(e,n);const l=ki.dot(da),c=Bi.dot(da);if(l<=0&&c<=0)return t.copy(n);ua.subVectors(e,i);const h=ki.dot(ua),d=Bi.dot(ua);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ki,a);fa.subVectors(e,s);const f=ki.dot(fa),m=Bi.dot(fa);if(m>=0&&f<=m)return t.copy(s);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Bi,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return bl.subVectors(s,i),o=(d-h)/(d-h+(f-m)),t.copy(i).addScaledVector(bl,o);const p=1/(g+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector(ki,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},or={h:0,s:0,l:0};function _a(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Me{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=zo(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=_a(a,s,e+1/3),this.g=_a(a,s,e),this.b=_a(a,s,e-1/3)}return tt.toWorkingColorSpace(this,i),this}setStyle(e,t=Ze){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ze){const n=th[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ze){return tt.fromWorkingColorSpace(Gt.copy(this),e),Math.round(Ke(Gt.r*255,0,255))*65536+Math.round(Ke(Gt.g*255,0,255))*256+Math.round(Ke(Gt.b*255,0,255))}getHexString(e=Ze){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Gt.copy(this),t);const n=Gt.r,i=Gt.g,s=Gt.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Ze){tt.fromWorkingColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,i=Gt.b;return e!==Ze?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(or);const n=Ns(ti.h,or.h,t),i=Ns(ti.s,or.s,t),s=Ns(ti.l,or.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new Me;Me.NAMES=th;let Xd=0;class Pn extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=Zi,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Va,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ga&&(n.blendSrc=this.blendSrc),this.blendDst!==Va&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class yt extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gn=qd();function qd(){const r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Kd(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Ke(r,-65504,65504),Gn.floatView[0]=r;const e=Gn.uint32View[0],t=e>>23&511;return Gn.baseTable[t]+((e&8388607)>>Gn.shiftTable[t])}function jd(r){const e=r>>10;return Gn.uint32View[0]=Gn.mantissaTable[Gn.offsetTable[e]+(r&1023)]+Gn.exponentTable[e],Gn.floatView[0]}const lr={toHalfFloat:Kd,fromHalfFloat:jd},Pt=new C,cr=new we;class gt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eo,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Eo&&(e.usage=this.usage),e}}class nh extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ih extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ut extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Yd=0;const un=new Be,va=new xt,Hi=new C,on=new Yn,ws=new Yn,Nt=new C;class Mt extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zc(e)?ih:nh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return va.lookAt(e),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];on.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(on.min,ws.min),on.expandByPoint(Nt),Nt.addVectors(on.max,ws.max),on.expandByPoint(Nt)):(on.expandByPoint(ws.min),on.expandByPoint(ws.max))}on.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Nt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Nt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nt.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(e,c),Nt.add(Hi)),i=Math.max(i,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new C,l[R]=new C;const c=new C,h=new C,d=new C,u=new we,f=new we,m=new we,_=new C,g=new C;function p(R,S,x){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,x),u.fromBufferAttribute(s,R),f.fromBufferAttribute(s,S),m.fromBufferAttribute(s,x),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(L),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),o[R].add(_),o[S].add(_),o[x].add(_),l[R].add(g),l[S].add(g),l[x].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,S=y.length;R<S;++R){const x=y[R],L=x.start,N=x.count;for(let F=L,H=L+N;F<H;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const M=new C,v=new C,T=new C,E=new C;function A(R){T.fromBufferAttribute(i,R),E.copy(T);const S=o[R];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(E,S);const L=v.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,S=y.length;R<S;++R){const x=y[R],L=x.start,N=x.count;for(let F=L,H=L+N;F<H;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new C,s=new C,a=new C,o=new C,l=new C,c=new C,h=new C,d=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new gt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wl=new Be,gi=new Ws,hr=new Ln,Tl=new C,dr=new C,ur=new C,fr=new C,ya=new C,pr=new C,El=new C,mr=new C;class B extends xt{constructor(e=new Mt,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){pr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(ya.fromBufferAttribute(d,e),a?pr.addScaledVector(ya,h):pr.addScaledVector(ya.sub(t),h))}t.add(pr)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(s),gi.copy(e.ray).recast(e.near),!(hr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(hr,Tl)===null||gi.origin.distanceToSquared(Tl)>(e.far-e.near)**2))&&(wl.copy(s).invert(),gi.copy(e.ray).applyMatrix4(wl),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,T=M;v<T;v+=3){const E=o.getX(v),A=o.getX(v+1),R=o.getX(v+2);i=gr(this,p,e,n,c,h,d,E,A,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const y=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);i=gr(this,a,e,n,c,h,d,y,M,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,T=M;v<T;v+=3){const E=v,A=v+1,R=v+2;i=gr(this,p,e,n,c,h,d,E,A,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const y=g,M=g+1,v=g+2;i=gr(this,a,e,n,c,h,d,y,M,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function $d(r,e,t,n,i,s,a,o){let l;if(e.side===Xt?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===Kn,o),l===null)return null;mr.copy(o),mr.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(mr);return c<t.near||c>t.far?null:{distance:c,point:mr.clone(),object:r}}function gr(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,dr),r.getVertexPosition(l,ur),r.getVertexPosition(c,fr);const h=$d(r,e,t,n,dr,ur,fr,El);if(h){const d=new C;bn.getBarycoord(El,dr,ur,fr,d),i&&(h.uv=bn.getInterpolatedAttribute(i,o,l,c,d,new we)),s&&(h.uv1=bn.getInterpolatedAttribute(s,o,l,c,d,new we)),a&&(h.normal=bn.getInterpolatedAttribute(a,o,l,c,d,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new C,materialIndex:0};bn.getNormal(dr,ur,fr,u.normal),h.face=u,h.barycoord=d}return h}class re extends Mt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(d,2));function m(_,g,p,y,M,v,T,E,A,R,S){const x=v/A,L=T/R,N=v/2,F=T/2,H=E/2,G=A+1,I=R+1;let Y=0,W=0;const ne=new C;for(let se=0;se<I;se++){const pe=se*L-F;for(let Ee=0;Ee<G;Ee++){const Ue=Ee*x-N;ne[_]=Ue*y,ne[g]=pe*M,ne[p]=H,c.push(ne.x,ne.y,ne.z),ne[_]=0,ne[g]=0,ne[p]=E>0?1:-1,h.push(ne.x,ne.y,ne.z),d.push(Ee/A),d.push(1-se/R),Y+=1}}for(let se=0;se<R;se++)for(let pe=0;pe<A;pe++){const Ee=u+pe+G*se,Ue=u+pe+G*(se+1),K=u+(pe+1)+G*(se+1),te=u+(pe+1)+G*se;l.push(Ee,Ue,te),l.push(Ue,K,te),W+=6}o.addGroup(f,W,S),f+=W,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new re(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function os(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function $t(r){const e={};for(let t=0;t<r.length;t++){const n=os(r[t]);for(const i in n)e[i]=n[i]}return e}function Zd(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function sh(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Gr={clone:os,merge:$t};var Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wt extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=Zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class rh extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Wn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new C,Al=new we,Rl=new we;class Zt extends rh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=as*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Al,Rl),t.subVectors(Rl,Al)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Us*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const zi=-90,Gi=1;class eu extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Zt(zi,Gi,e,t);i.layers=this.layers,this.add(i);const s=new Zt(zi,Gi,e,t);s.layers=this.layers,this.add(s);const a=new Zt(zi,Gi,e,t);a.layers=this.layers,this.add(a);const o=new Zt(zi,Gi,e,t);o.layers=this.layers,this.add(o);const l=new Zt(zi,Gi,e,t);l.layers=this.layers,this.add(l);const c=new Zt(zi,Gi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ah extends Dt{constructor(e,t,n,i,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ns,super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tu extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ah(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ot}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new re(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Xn});s.uniforms.tEquirect.value=t;const a=new B(i,s),o=t.minFilter;return t.minFilter===Cn&&(t.minFilter=Ot),new eu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}class jr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Me(e),this.density=t}clone(){return new jr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Go extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class nu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eo,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const jt=new C;class Vo{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Vo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Cl=new C,Pl=new lt,Ll=new lt,iu=new C,Dl=new Be,_r=new C,Ma=new Ln,Il=new Be,xa=new Ws;class su extends B{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rl,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_r),this.boundingBox.expandByPoint(_r)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_r),this.boundingSphere.expandByPoint(_r)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),e.ray.intersectsSphere(Ma)!==!1&&(Il.copy(i).invert(),xa.copy(e.ray).applyMatrix4(Il),!(this.boundingBox!==null&&xa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Pl.fromBufferAttribute(i.attributes.skinIndex,e),Ll.fromBufferAttribute(i.attributes.skinWeight,e),Cl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=Ll.getComponent(s);if(a!==0){const o=Pl.getComponent(s);Dl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(iu.copy(Cl).applyMatrix4(Dl),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class oh extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Wo extends Dt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=Qt,h=Qt,d,u){super(null,a,o,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ul=new Be,ru=new Be;class Xo{constructor(e=[],t=[]){this.uuid=wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:ru;Ul.multiplyMatrices(o,t[s]),Ul.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Xo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Wo(t,e,e,pn,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new oh),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Ao extends gt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vi=new Be,Nl=new Be,vr=[],Fl=new Yn,au=new Be,Ts=new B,Es=new Ln;class ou extends B{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,au)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),Fl.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Fl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),Es.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(Es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),e.ray.intersectsSphere(Es)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Vi),Nl.multiplyMatrices(n,Vi),Ts.matrixWorld=Nl,Ts.raycast(e,vr);for(let a=0,o=vr.length;a<o;a++){const l=vr[a];l.instanceId=s,l.object=this,t.push(l)}vr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wo(new Float32Array(i*this.count),i,this.count,Oo,nn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Sa=new C,lu=new C,cu=new We;class ai{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Sa.subVectors(n,t).cross(lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Sa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||cu.getNormalMatrix(e),i=this.coplanarPoint(Sa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new Ln,yr=new C;class qo{constructor(e=new ai,t=new ai,n=new ai,i=new ai,s=new ai,a=new ai){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn){const n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],m=i[9],_=i[10],g=i[11],p=i[12],y=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-s,u-c,g-f,v-p).normalize(),n[1].setComponents(l+s,u+c,g+f,v+p).normalize(),n[2].setComponents(l+a,u+h,g+m,v+y).normalize(),n[3].setComponents(l-a,u-h,g-m,v-y).normalize(),n[4].setComponents(l-o,u-d,g-_,v-M).normalize(),t===Wn)n[5].setComponents(l+o,u+d,g+_,v+M).normalize();else if(t===zr)n[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(yr.x=i.normal.x>0?e.max.x:e.min.x,yr.y=i.normal.y>0?e.max.y:e.min.y,yr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ko extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Vr=new C,Wr=new C,Ol=new Be,As=new Ws,Mr=new Ln,ba=new C,kl=new C;class jo extends xt{constructor(e=new Mt,t=new Ko){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Vr.fromBufferAttribute(t,i-1),Wr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Vr.distanceTo(Wr);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(i),Mr.radius+=s,e.ray.intersectsSphere(Mr)===!1)return;Ol.copy(i).invert(),As.copy(e.ray).applyMatrix4(Ol);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=h.getX(_),y=h.getX(_+1),M=xr(this,e,As,l,p,y);M&&t.push(M)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=xr(this,e,As,l,_,g);p&&t.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=xr(this,e,As,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){const _=xr(this,e,As,l,m-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function xr(r,e,t,n,i,s){const a=r.geometry.attributes.position;if(Vr.fromBufferAttribute(a,i),Wr.fromBufferAttribute(a,s),t.distanceSqToSegment(Vr,Wr,ba,kl)>n)return;ba.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(ba);if(!(l<e.near||l>e.far))return{distance:l,point:kl.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Bl=new C,Hl=new C;class lh extends jo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Bl.fromBufferAttribute(t,i),Hl.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bl.distanceTo(Hl);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hu extends jo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Yr extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zl=new Be,Ro=new Ws,Sr=new Ln,br=new C;class Yo extends xt{constructor(e=new Mt,t=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(i),Sr.radius+=s,e.ray.intersectsSphere(Sr)===!1)return;zl.copy(i).invert(),Ro.copy(e.ray).applyMatrix4(zl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,_=f;m<_;m++){const g=c.getX(m);br.fromBufferAttribute(d,g),Gl(br,g,l,i,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,_=f;m<_;m++)br.fromBufferAttribute(d,m),Gl(br,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Gl(r,e,t,n,i,s,a){const o=Ro.distanceSqToPoint(r);if(o<t){const l=new C;Ro.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class nt extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Et extends Dt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ch extends Dt{constructor(e,t,n,i,s,a,o,l,c,h=Qi){if(h!==Qi&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qi&&(n=Ei),n===void 0&&h===rs&&(n=ss),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Qt,this.minFilter=l!==void 0?l:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Xs extends Mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new C,h=new we;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ft extends Mt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let m=0;const _=[],g=n/2;let p=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ut(d,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(f,2));function y(){const v=new C,T=new C;let E=0;const A=(t-e)/n;for(let R=0;R<=s;R++){const S=[],x=R/s,L=x*(t-e)+e;for(let N=0;N<=i;N++){const F=N/i,H=F*l+o,G=Math.sin(H),I=Math.cos(H);T.x=L*G,T.y=-x*n+g,T.z=L*I,d.push(T.x,T.y,T.z),v.set(G,A,I).normalize(),u.push(v.x,v.y,v.z),f.push(F,1-x),S.push(m++)}_.push(S)}for(let R=0;R<i;R++)for(let S=0;S<s;S++){const x=_[S][R],L=_[S+1][R],N=_[S+1][R+1],F=_[S][R+1];(e>0||S!==0)&&(h.push(x,L,F),E+=3),(t>0||S!==s-1)&&(h.push(L,N,F),E+=3)}c.addGroup(p,E,0),p+=E}function M(v){const T=m,E=new we,A=new C;let R=0;const S=v===!0?e:t,x=v===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,g*x,0),u.push(0,x,0),f.push(.5,.5),m++;const L=m;for(let N=0;N<=i;N++){const H=N/i*l+o,G=Math.cos(H),I=Math.sin(H);A.x=S*I,A.y=g*x,A.z=S*G,d.push(A.x,A.y,A.z),u.push(0,x,0),E.x=G*.5+.5,E.y=I*.5*x+.5,f.push(E.x,E.y),m++}for(let N=0;N<i;N++){const F=T+N,H=L+N;v===!0?h.push(H,H+1,F):h.push(H+1,H,F),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vn extends Ft{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Vn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $r extends Mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new C,v=new C,T=new C;for(let E=0;E<t.length;E+=3)f(t[E+0],M),f(t[E+1],v),f(t[E+2],T),l(M,v,T,y)}function l(y,M,v,T){const E=T+1,A=[];for(let R=0;R<=E;R++){A[R]=[];const S=y.clone().lerp(v,R/E),x=M.clone().lerp(v,R/E),L=E-R;for(let N=0;N<=L;N++)N===0&&R===E?A[R][N]=S:A[R][N]=S.clone().lerp(x,N/L)}for(let R=0;R<E;R++)for(let S=0;S<2*(E-R)-1;S++){const x=Math.floor(S/2);S%2===0?(u(A[R][x+1]),u(A[R+1][x]),u(A[R][x])):(u(A[R][x+1]),u(A[R+1][x+1]),u(A[R+1][x]))}}function c(y){const M=new C;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(y),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function h(){const y=new C;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];const v=g(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;a.push(v,1-T)}m(),d()}function d(){for(let y=0;y<a.length;y+=6){const M=a[y+0],v=a[y+2],T=a[y+4],E=Math.max(M,v,T),A=Math.min(M,v,T);E>.9&&A<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function f(y,M){const v=y*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function m(){const y=new C,M=new C,v=new C,T=new C,E=new we,A=new we,R=new we;for(let S=0,x=0;S<s.length;S+=9,x+=6){y.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),E.set(a[x+0],a[x+1]),A.set(a[x+2],a[x+3]),R.set(a[x+4],a[x+5]),T.copy(y).add(M).add(v).divideScalar(3);const L=g(T);_(E,x+0,y,L),_(A,x+2,M,L),_(R,x+4,v,L)}}function _(y,M,v,T){T<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.vertices,e.indices,e.radius,e.details)}}class Xr extends $r{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xr(e.radius,e.detail)}}class $o extends $r{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $o(e.radius,e.detail)}}class sn extends Mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const y=p*u-a;for(let M=0;M<c;M++){const v=M*d-s;m.push(v,-y,0),_.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const M=y+c*p,v=y+c*(p+1),T=y+1+c*(p+1),E=y+1+c*p;f.push(M,v,E),f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.width,e.height,e.widthSegments,e.heightSegments)}}class qr extends Mt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new C,u=new C,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const y=[],M=p/n;let v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){const E=T/t;d.x=-e*Math.cos(i+E*s)*Math.sin(a+M*o),d.y=e*Math.cos(a+M*o),d.z=e*Math.sin(i+E*s)*Math.sin(a+M*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(E+v,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const M=h[p][y+1],v=h[p][y],T=h[p+1][y],E=h[p+1][y+1];(p!==0||a>0)&&f.push(M,v,E),(p!==n-1||l<Math.PI)&&f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class oi extends Mt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new C,d=new C,u=new C;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const _=m/i*s,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const _=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,y=(i+1)*f+m;a.push(_,g,y),a.push(g,p,y)}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class be extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bt extends be{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class du extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class uu extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function wr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function fu(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function pu(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Vl(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function hh(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}class qs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class mu extends qs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ol:s=e,o=2*t-n;break;case ll:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ol:a=e,l=2*n-t;break;case ll:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,y=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,M=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let T=0;T!==o;++T)s[T]=p*a[h+T]+y*a[c+T]+M*a[l+T]+v*a[d+T];return s}}class gu extends qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}}class _u extends qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Dn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wr(t,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wr(e.times,Array),values:wr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case zs:t=this.InterpolantFactoryMethodLinear;break;case ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return zs;case this.InterpolantFactoryMethodSmooth:return ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&fu(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ea,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){const _=t[d+m];if(_!==t[u+m]||_!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=zs;class us extends Dn{constructor(e,t,n){super(e,t,n)}}us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Hs;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;class dh extends Dn{}dh.prototype.ValueTypeName="color";class ls extends Dn{}ls.prototype.ValueTypeName="number";class vu extends qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Vt.slerpFlat(s,0,a,c-o,a,c,l);return s}}class cs extends Dn{InterpolantFactoryMethodLinear(e){return new vu(this.times,this.values,this.getValueSize(),e)}}cs.prototype.ValueTypeName="quaternion";cs.prototype.InterpolantFactoryMethodSmooth=void 0;class fs extends Dn{constructor(e,t,n){super(e,t,n)}}fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Hs;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;class hs extends Dn{}hs.prototype.ValueTypeName="vector";class yu{constructor(e="",t=-1,n=[],i=ed){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=wn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(xu(n[a]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(Dn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=pu(l);l=Vl(l,1,h),c=Vl(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new ls(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(s);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,m,_){if(f.length!==0){const g=[],p=[];hh(f,g,p,m),g.length!==0&&_.push(new d(u,g,p))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let _=0;_<u[m].morphTargets.length;_++)f[u[m].morphTargets[_]]=-1;for(const _ in f){const g=[],p=[];for(let y=0;y!==u[m].morphTargets.length;++y){const M=u[m];g.push(M.time),p.push(M.morphTarget===_?1:0)}i.push(new ls(".morphTargetInfluence["+_+"]",g,p))}l=f.length*a}else{const f=".bones["+t[d].name+"]";n(hs,f+".position",u,"pos",i),n(cs,f+".quaternion",u,"rot",i),n(hs,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Mu(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ls;case"vector":case"vector2":case"vector3":case"vector4":return hs;case"color":return dh;case"quaternion":return cs;case"bool":case"boolean":return us;case"string":return fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function xu(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Mu(r.type);if(r.times===void 0){const t=[],n=[];hh(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const ci={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Su{constructor(e,t,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const bu=new Su;class di{constructor(e){this.manager=e!==void 0?e:bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}di.DEFAULT_MATERIAL_NAME="__DEFAULT";const kn={};class wu extends Error{constructor(e,t){super(e),this.response=t}}class Vs extends di{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=ci.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(kn[e]!==void 0){kn[e].push({onLoad:t,onProgress:n,onError:i});return}kn[e]=[],kn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=kn[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0;let _=0;const g=new ReadableStream({start(p){y();function y(){d.read().then(({done:M,value:v})=>{if(M)p.close();else{_+=v.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let E=0,A=h.length;E<A;E++){const R=h[E];R.onProgress&&R.onProgress(T)}p.enqueue(v),y()}},M=>{p.error(M)})}}});return new Response(g)}else throw new wu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{ci.add(e,c);const h=kn[e];delete kn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=kn[e];if(h===void 0)throw this.manager.itemError(e),c;delete kn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Tu extends di{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=ci.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o=Gs("img");function l(){h(),ci.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),i&&i(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class Eu extends di{constructor(e){super(e)}load(e,t,n,i){const s=this,a=new Wo,o=new Vs(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Rn,a.wrapT=c.wrapT!==void 0?c.wrapT:Rn,a.magFilter=c.magFilter!==void 0?c.magFilter:Ot,a.minFilter=c.minFilter!==void 0?c.minFilter:Ot,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=Cn),c.mipmapCount===1&&(a.minFilter=Ot),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},n,i),a}}class Au extends di{constructor(e){super(e)}load(e,t,n,i){const s=new Dt,a=new Tu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Ks extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class uh extends Ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const wa=new Be,Wl=new C,Xl=new C;class Zo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qo,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Wl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wl),Xl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xl),t.updateMatrixWorld(),wa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ru extends Zo{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=as*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class fh extends Ks{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ru}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ql=new Be,Rs=new C,Ta=new C;class Cu extends Zo{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Rs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Rs),Ta.copy(n.position),Ta.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ta),n.updateMatrixWorld(),i.makeTranslation(-Rs.x,-Rs.y,-Rs.z),ql.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql)}}class Pu extends Ks{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Zr extends rh{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Lu extends Zo{constructor(){super(new Zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fs extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Lu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Du extends Ks{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Os{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Iu extends di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=ci.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ci.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ci.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});ci.add(e,l),s.manager.itemStart(e)}}class Uu extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Nu{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Kl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Kl(){return performance.now()}const Qo="\\[\\]\\.:\\/",Fu=new RegExp("["+Qo+"]","g"),Jo="[^"+Qo+"]",Ou="[^"+Qo.replace("\\.","")+"]",ku=/((?:WC+[\/:])*)/.source.replace("WC",Jo),Bu=/(WCOD+)?/.source.replace("WCOD",Ou),Hu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jo),zu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jo),Gu=new RegExp("^"+ku+Bu+Hu+zu+"$"),Vu=["material","materials","bones","map"];class Wu{constructor(e,t,n){const i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new mt.Composite(e,t,n):new mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fu,"")}static parseTrackName(e){const t=Gu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Vu.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=Wu;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class jl{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Xu extends Ai{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Yl(r,e,t,n){const i=qu(n);switch(t){case Gc:return r*e;case Wc:return r*e;case Xc:return r*e*2;case Oo:return r*e/i.components*i.byteLength;case ko:return r*e/i.components*i.byteLength;case qc:return r*e*2/i.components*i.byteLength;case Bo:return r*e*2/i.components*i.byteLength;case Vc:return r*e*3/i.components*i.byteLength;case pn:return r*e*4/i.components*i.byteLength;case Ho:return r*e*4/i.components*i.byteLength;case Lr:case Dr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Ur:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ja:case to:return Math.max(r,16)*Math.max(e,8)/4;case Qa:case eo:return Math.max(r,8)*Math.max(e,8)/2;case no:case io:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case so:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case oo:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case lo:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case co:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ho:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case uo:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case fo:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case po:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case mo:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case go:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case _o:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case vo:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case yo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Nr:case Mo:case xo:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Kc:case So:return Math.ceil(r/4)*Math.ceil(e/4)*8;case bo:case wo:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qu(r){switch(r){case jn:case Bc:return{byteLength:1,components:1};case Bs:case Hc:case ln:return{byteLength:2,components:1};case No:case Fo:return{byteLength:2,components:4};case Ei:case Uo:case nn:return{byteLength:4,components:1};case zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Io}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Io);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ph(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Ku(r){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const _=d[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yu=`#ifdef USE_ALPHAHASH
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
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ef=`#ifdef USE_AOMAP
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
#endif`,tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lf=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vf=`#define PI 3.141592653589793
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
} // validated`,yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mf=`vec3 transformedNormal = objectNormal;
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
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,If=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ff=`#ifdef USE_GRADIENTMAP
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
}`,Of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hf=`uniform bool receiveShadow;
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
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qf=`PhysicalMaterial material;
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
#endif`,Kf=`struct PhysicalMaterial {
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
}`,jf=`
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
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
#endif`,$f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sp=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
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
#endif`,dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ip=`float getShadowMask() {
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
}`,Up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
}`,nm=`#define DISTANCE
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
}`,im=`#define DISTANCE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,dm=`#define LAMBERT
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
}`,um=`#define MATCAP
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
}`,fm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,_m=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,Mm=`#define TOON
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
}`,xm=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,bm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Tm=`uniform vec3 color;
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
}`,Em=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:ju,alphahash_pars_fragment:Yu,alphamap_fragment:$u,alphamap_pars_fragment:Zu,alphatest_fragment:Qu,alphatest_pars_fragment:Ju,aomap_fragment:ef,aomap_pars_fragment:tf,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:af,bsdfs:of,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:df,clipping_planes_pars_vertex:uf,clipping_planes_vertex:ff,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:_f,common:vf,cube_uv_reflection_fragment:yf,defaultnormal_vertex:Mf,displacementmap_pars_vertex:xf,displacementmap_vertex:Sf,emissivemap_fragment:bf,emissivemap_pars_fragment:wf,colorspace_fragment:Tf,colorspace_pars_fragment:Ef,envmap_fragment:Af,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Cf,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:zf,envmap_vertex:Lf,fog_vertex:Df,fog_pars_vertex:If,fog_fragment:Uf,fog_pars_fragment:Nf,gradientmap_pars_fragment:Ff,lightmap_pars_fragment:Of,lights_lambert_fragment:kf,lights_lambert_pars_fragment:Bf,lights_pars_begin:Hf,lights_toon_fragment:Gf,lights_toon_pars_fragment:Vf,lights_phong_fragment:Wf,lights_phong_pars_fragment:Xf,lights_physical_fragment:qf,lights_physical_pars_fragment:Kf,lights_fragment_begin:jf,lights_fragment_maps:Yf,lights_fragment_end:$f,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:ep,map_fragment:tp,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphinstance_vertex:op,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:hp,morphtarget_vertex:dp,normal_fragment_begin:up,normal_fragment_maps:fp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:yp,clearcoat_pars_fragment:Mp,iridescence_pars_fragment:xp,opaque_fragment:Sp,packing:bp,premultiplied_alpha_fragment:wp,project_vertex:Tp,dithering_fragment:Ep,dithering_pars_fragment:Ap,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Lp,shadowmap_vertex:Dp,shadowmask_pars_fragment:Ip,skinbase_vertex:Up,skinning_pars_vertex:Np,skinning_vertex:Fp,skinnormal_vertex:Op,specularmap_fragment:kp,specularmap_pars_fragment:Bp,tonemapping_fragment:Hp,tonemapping_pars_fragment:zp,transmission_fragment:Gp,transmission_pars_fragment:Vp,uv_pars_fragment:Wp,uv_pars_vertex:Xp,uv_vertex:qp,worldpos_vertex:Kp,background_vert:jp,background_frag:Yp,backgroundCube_vert:$p,backgroundCube_frag:Zp,cube_vert:Qp,cube_frag:Jp,depth_vert:em,depth_frag:tm,distanceRGBA_vert:nm,distanceRGBA_frag:im,equirect_vert:sm,equirect_frag:rm,linedashed_vert:am,linedashed_frag:om,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:hm,meshlambert_frag:dm,meshmatcap_vert:um,meshmatcap_frag:fm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:_m,meshphysical_vert:vm,meshphysical_frag:ym,meshtoon_vert:Mm,meshtoon_frag:xm,points_vert:Sm,points_frag:bm,shadow_vert:wm,shadow_frag:Tm,sprite_vert:Em,sprite_frag:Am},ce={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},An={basic:{uniforms:$t([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:$t([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Me(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:$t([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:$t([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:$t([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Me(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:$t([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:$t([ce.points,ce.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:$t([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:$t([ce.common,ce.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:$t([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:$t([ce.sprite,ce.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:$t([ce.common,ce.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:$t([ce.lights,ce.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};An.physical={uniforms:$t([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Tr={r:0,b:0,g:0},vi=new En,Rm=new Be;function Cm(r,e,t,n,i,s,a){const o=new Me(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1;const T=m(M);T===null?p(o,l):T&&T.isColor&&(p(T,1),v=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(M,v){const T=m(v);T&&(T.isCubeTexture||T.mapping===Kr)?(h===void 0&&(h=new B(new re(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:os(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),vi.copy(v.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(vi)),h.material.toneMapped=tt.getTransfer(T.colorSpace)!==_t,(d!==T||u!==T.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=T,u=T.version,f=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new B(new sn(2,2),new Wt({name:"BackgroundMaterial",uniforms:os(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=tt.getTransfer(T.colorSpace)!==_t,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||u!==T.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=T,u=T.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Tr,sh(r)),n.buffers.color.setClear(Tr.r,Tr.g,Tr.b,v,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:_,addToRenderList:g,dispose:y}}function Pm(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,a=!1;function o(x,L,N,F,H){let G=!1;const I=d(F,N,L);s!==I&&(s=I,c(s.object)),G=f(x,F,N,H),G&&m(x,F,N,H),H!==null&&e.update(H,r.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(x,L,N,F),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return r.createVertexArray()}function c(x){return r.bindVertexArray(x)}function h(x){return r.deleteVertexArray(x)}function d(x,L,N){const F=N.wireframe===!0;let H=n[x.id];H===void 0&&(H={},n[x.id]=H);let G=H[L.id];G===void 0&&(G={},H[L.id]=G);let I=G[F];return I===void 0&&(I=u(l()),G[F]=I),I}function u(x){const L=[],N=[],F=[];for(let H=0;H<t;H++)L[H]=0,N[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:F,object:x,attributes:{},index:null}}function f(x,L,N,F){const H=s.attributes,G=L.attributes;let I=0;const Y=N.getAttributes();for(const W in Y)if(Y[W].location>=0){const se=H[W];let pe=G[W];if(pe===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(pe=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(pe=x.instanceColor)),se===void 0||se.attribute!==pe||pe&&se.data!==pe.data)return!0;I++}return s.attributesNum!==I||s.index!==F}function m(x,L,N,F){const H={},G=L.attributes;let I=0;const Y=N.getAttributes();for(const W in Y)if(Y[W].location>=0){let se=G[W];se===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(se=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(se=x.instanceColor));const pe={};pe.attribute=se,se&&se.data&&(pe.data=se.data),H[W]=pe,I++}s.attributes=H,s.attributesNum=I,s.index=F}function _(){const x=s.newAttributes;for(let L=0,N=x.length;L<N;L++)x[L]=0}function g(x){p(x,0)}function p(x,L){const N=s.newAttributes,F=s.enabledAttributes,H=s.attributeDivisors;N[x]=1,F[x]===0&&(r.enableVertexAttribArray(x),F[x]=1),H[x]!==L&&(r.vertexAttribDivisor(x,L),H[x]=L)}function y(){const x=s.newAttributes,L=s.enabledAttributes;for(let N=0,F=L.length;N<F;N++)L[N]!==x[N]&&(r.disableVertexAttribArray(N),L[N]=0)}function M(x,L,N,F,H,G,I){I===!0?r.vertexAttribIPointer(x,L,N,H,G):r.vertexAttribPointer(x,L,N,F,H,G)}function v(x,L,N,F){_();const H=F.attributes,G=N.getAttributes(),I=L.defaultAttributeValues;for(const Y in G){const W=G[Y];if(W.location>=0){let ne=H[Y];if(ne===void 0&&(Y==="instanceMatrix"&&x.instanceMatrix&&(ne=x.instanceMatrix),Y==="instanceColor"&&x.instanceColor&&(ne=x.instanceColor)),ne!==void 0){const se=ne.normalized,pe=ne.itemSize,Ee=e.get(ne);if(Ee===void 0)continue;const Ue=Ee.buffer,K=Ee.type,te=Ee.bytesPerElement,me=K===r.INT||K===r.UNSIGNED_INT||ne.gpuType===Uo;if(ne.isInterleavedBufferAttribute){const ae=ne.data,Ce=ae.stride,Pe=ne.offset;if(ae.isInstancedInterleavedBuffer){for(let Ne=0;Ne<W.locationSize;Ne++)p(W.location+Ne,ae.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ne=0;Ne<W.locationSize;Ne++)g(W.location+Ne);r.bindBuffer(r.ARRAY_BUFFER,Ue);for(let Ne=0;Ne<W.locationSize;Ne++)M(W.location+Ne,pe/W.locationSize,K,se,Ce*te,(Pe+pe/W.locationSize*Ne)*te,me)}else{if(ne.isInstancedBufferAttribute){for(let ae=0;ae<W.locationSize;ae++)p(W.location+ae,ne.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ae=0;ae<W.locationSize;ae++)g(W.location+ae);r.bindBuffer(r.ARRAY_BUFFER,Ue);for(let ae=0;ae<W.locationSize;ae++)M(W.location+ae,pe/W.locationSize,K,se,pe*te,pe/W.locationSize*ae*te,me)}}else if(I!==void 0){const se=I[Y];if(se!==void 0)switch(se.length){case 2:r.vertexAttrib2fv(W.location,se);break;case 3:r.vertexAttrib3fv(W.location,se);break;case 4:r.vertexAttrib4fv(W.location,se);break;default:r.vertexAttrib1fv(W.location,se)}}}}y()}function T(){R();for(const x in n){const L=n[x];for(const N in L){const F=L[N];for(const H in F)h(F[H].object),delete F[H];delete L[N]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;const L=n[x.id];for(const N in L){const F=L[N];for(const H in F)h(F[H].object),delete F[H];delete L[N]}delete n[x.id]}function A(x){for(const L in n){const N=n[L];if(N[x.id]===void 0)continue;const F=N[x.id];for(const H in F)h(F[H].object),delete F[H];delete N[x.id]}}function R(){S(),a=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function Lm(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*u[_];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Dm(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==pn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==jn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==nn&&!R)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function Im(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new ai,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=r.get(d);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const y=s?0:n,M=y*4;let v=p.clippingState||null;l.value=v,v=h(m,u,M,f);for(let T=0;T!==M;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=f;M!==_;++M,v+=4)a.copy(d[M]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Um(r){let e=new WeakMap;function t(a,o){return o===kr?a.mapping=ns:o===Za&&(a.mapping=is),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===kr||o===Za)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new tu(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Yi=4,$l=[.125,.215,.35,.446,.526,.582],bi=20,Ea=new Zr,Zl=new Me;let Aa=null,Ra=0,Ca=0,Pa=!1;const xi=(1+Math.sqrt(5))/2,Wi=1/xi,Ql=[new C(-xi,Wi,0),new C(xi,Wi,0),new C(-Wi,0,xi),new C(Wi,0,xi),new C(0,xi,-Wi),new C(0,xi,Wi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class Co{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Aa=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Ca=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Aa,Ra,Ca),this._renderer.xr.enabled=Pa,e.scissorTest=!1,Er(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Aa=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Ca=this._renderer.getActiveMipmapLevel(),Pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ot,minFilter:Ot,generateMipmaps:!1,type:ln,format:pn,colorSpace:Ht,depthBuffer:!1},i=Jl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jl(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nm(s)),this._blurMaterial=Fm(s,e,t)}return i}_compileMaterial(e){const t=new B(this._lodPlanes[0],e);this._renderer.compile(t,Ea)}_sceneToCubeUV(e,t,n,i){const o=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Zl),h.toneMapping=hi,h.autoClear=!1;const f=new yt({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),m=new B(new re,f);let _=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(Zl),_=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;Er(i,y*M,p>2?M:0,M,M),h.setRenderTarget(i),_&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ns||e.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ec());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new B(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Er(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ea)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ql[(i-s-1)%Ql.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new B(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*bi-1),_=s/m,g=isFinite(s)?1+Math.floor(h*_):bi;g>bi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bi}`);const p=[];let y=0;for(let A=0;A<bi;++A){const R=A/_,S=Math.exp(-R*R/2);p.push(S),A===0?y+=S:A<g&&(y+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-n;const v=this._sizeLods[i],T=3*v*(i>M-Yi?i-M+Yi:0),E=4*(this._cubeSize-v);Er(t,T,E,3*v,2*v),l.setRenderTarget(t),l.render(d,Ea)}}function Nm(r){const e=[],t=[],n=[];let i=r;const s=r-Yi+1+$l.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>r-Yi?l=$l[a-r+Yi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,_=3,g=2,p=1,y=new Float32Array(_*m*f),M=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,R=E>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(S,_*m*E),M.set(u,g*m*E);const x=[E,E,E,E,E,E];v.set(x,p*m*E)}const T=new Mt;T.setAttribute("position",new gt(y,_)),T.setAttribute("uv",new gt(M,g)),T.setAttribute("faceIndex",new gt(v,p)),e.push(T),i>Yi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jl(r,e,t){const n=new Tn(r,e,t);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Er(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Fm(r,e,t){const n=new Float32Array(bi),i=new C(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:el(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function ec(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function tc(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function Om(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===kr||l===Za,h=l===ns||l===is;if(c||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Co(r)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Co(r)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function km(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ki("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Bm(r,e,t,n){const i={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete i[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],r.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,m=d.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let M=0,v=y.length;M<v;M+=3){const T=y[M+0],E=y[M+1],A=y[M+2];u.push(T,E,E,A,A,T)}}else if(m!==void 0){const y=m.array;_=m.version;for(let M=0,v=y.length/3-1;M<v;M+=3){const T=M+0,E=M+1,A=M+2;u.push(T,E,E,A,A,T)}}else return;const g=new(Zc(u)?ih:nh)(u,1);g.version=_;const p=s.get(d);p&&e.remove(p),s.set(d,g)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Hm(r,e,t){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*a),t.update(f,n,1)}function c(u,f,m){m!==0&&(r.drawElementsInstanced(n,f,s,u*a,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function d(u,f,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,_,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*_[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function zm(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Gm(r,e,t){const n=new WeakMap,i=new lt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let x=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let T=o.attributes.position.count*v,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const A=new Float32Array(T*E*4*d),R=new Jc(A,T,E,d);R.type=nn,R.needsUpdate=!0;const S=v*4;for(let L=0;L<d;L++){const N=p[L],F=y[L],H=M[L],G=T*E*4*L;for(let I=0;I<N.count;I++){const Y=I*S;m===!0&&(i.fromBufferAttribute(N,I),A[G+Y+0]=i.x,A[G+Y+1]=i.y,A[G+Y+2]=i.z,A[G+Y+3]=0),_===!0&&(i.fromBufferAttribute(F,I),A[G+Y+4]=i.x,A[G+Y+5]=i.y,A[G+Y+6]=i.z,A[G+Y+7]=0),g===!0&&(i.fromBufferAttribute(H,I),A[G+Y+8]=i.x,A[G+Y+9]=i.y,A[G+Y+10]=i.z,A[G+Y+11]=H.itemSize===4?i.w:1)}}u={count:d,texture:R,size:new we(T,E)},n.set(o,u),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Vm(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const mh=new Dt,nc=new ch(1,1),gh=new Jc,_h=new Od,vh=new ah,ic=[],sc=[],rc=new Float32Array(16),ac=new Float32Array(9),oc=new Float32Array(4);function ps(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=ic[i];if(s===void 0&&(s=new Float32Array(i),ic[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function It(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Ut(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Qr(r,e){let t=sc[e];t===void 0&&(t=new Int32Array(e),sc[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Wm(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Xm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;r.uniform2fv(this.addr,e),Ut(t,e)}}function qm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;r.uniform3fv(this.addr,e),Ut(t,e)}}function Km(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;r.uniform4fv(this.addr,e),Ut(t,e)}}function jm(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,n))return;oc.set(n),r.uniformMatrix2fv(this.addr,!1,oc),Ut(t,n)}}function Ym(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,n))return;ac.set(n),r.uniformMatrix3fv(this.addr,!1,ac),Ut(t,n)}}function $m(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,n))return;rc.set(n),r.uniformMatrix4fv(this.addr,!1,rc),Ut(t,n)}}function Zm(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Qm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;r.uniform2iv(this.addr,e),Ut(t,e)}}function Jm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;r.uniform3iv(this.addr,e),Ut(t,e)}}function eg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;r.uniform4iv(this.addr,e),Ut(t,e)}}function tg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ng(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;r.uniform2uiv(this.addr,e),Ut(t,e)}}function ig(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;r.uniform3uiv(this.addr,e),Ut(t,e)}}function sg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;r.uniform4uiv(this.addr,e),Ut(t,e)}}function rg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(nc.compareFunction=$c,s=nc):s=mh,t.setTexture2D(e||s,i)}function ag(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||_h,i)}function og(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||vh,i)}function lg(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||gh,i)}function cg(r){switch(r){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return Km;case 35674:return jm;case 35675:return Ym;case 35676:return $m;case 5124:case 35670:return Zm;case 35667:case 35671:return Qm;case 35668:case 35672:return Jm;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}function hg(r,e){r.uniform1fv(this.addr,e)}function dg(r,e){const t=ps(e,this.size,2);r.uniform2fv(this.addr,t)}function ug(r,e){const t=ps(e,this.size,3);r.uniform3fv(this.addr,t)}function fg(r,e){const t=ps(e,this.size,4);r.uniform4fv(this.addr,t)}function pg(r,e){const t=ps(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function mg(r,e){const t=ps(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function gg(r,e){const t=ps(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function _g(r,e){r.uniform1iv(this.addr,e)}function vg(r,e){r.uniform2iv(this.addr,e)}function yg(r,e){r.uniform3iv(this.addr,e)}function Mg(r,e){r.uniform4iv(this.addr,e)}function xg(r,e){r.uniform1uiv(this.addr,e)}function Sg(r,e){r.uniform2uiv(this.addr,e)}function bg(r,e){r.uniform3uiv(this.addr,e)}function wg(r,e){r.uniform4uiv(this.addr,e)}function Tg(r,e,t){const n=this.cache,i=e.length,s=Qr(t,i);It(n,s)||(r.uniform1iv(this.addr,s),Ut(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||mh,s[a])}function Eg(r,e,t){const n=this.cache,i=e.length,s=Qr(t,i);It(n,s)||(r.uniform1iv(this.addr,s),Ut(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||_h,s[a])}function Ag(r,e,t){const n=this.cache,i=e.length,s=Qr(t,i);It(n,s)||(r.uniform1iv(this.addr,s),Ut(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||vh,s[a])}function Rg(r,e,t){const n=this.cache,i=e.length,s=Qr(t,i);It(n,s)||(r.uniform1iv(this.addr,s),Ut(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||gh,s[a])}function Cg(r){switch(r){case 5126:return hg;case 35664:return dg;case 35665:return ug;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return xg;case 36294:return Sg;case 36295:return bg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}class Pg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cg(t.type)}}class Lg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cg(t.type)}}class Dg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const La=/(\w+)(\])?(\[|\.)?/g;function lc(r,e){r.seq.push(e),r.map[e.id]=e}function Ig(r,e,t){const n=r.name,i=n.length;for(La.lastIndex=0;;){const s=La.exec(n),a=La.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){lc(t,c===void 0?new Pg(o,r,e):new Lg(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new Dg(o),lc(t,d)),t=d}}}class Fr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);Ig(s,a,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function cc(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const Ug=37297;let Ng=0;function Fg(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const hc=new We;function Og(r){tt._getMatrix(hc,tt.workingColorSpace,r);const e=`mat3( ${hc.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(r)){case Hr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function dc(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Fg(r.getShaderSource(e),a)}else return i}function kg(r,e){const t=Og(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bg(r,e){let t;switch(e){case Kh:t="Linear";break;case jh:t="Reinhard";break;case Yh:t="Cineon";break;case Fc:t="ACESFilmic";break;case Zh:t="AgX";break;case Qh:t="Neutral";break;case $h:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ar=new C;function Hg(){tt.getLuminanceCoefficients(Ar);const r=Ar.x.toFixed(4),e=Ar.y.toFixed(4),t=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function Gg(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vg(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Is(r){return r!==""}function uc(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Po(r){return r.replace(Wg,qg)}const Xg=new Map;function qg(r,e){let t=qe[e];if(t===void 0){const n=Xg.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Po(t)}const Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pc(r){return r.replace(Kg,jg)}function jg(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function mc(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Yg(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ic?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Uc?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function $g(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ns:case is:e="ENVMAP_TYPE_CUBE";break;case Kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zg(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case is:e="ENVMAP_MODE_REFRACTION";break}return e}function Qg(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Nc:e="ENVMAP_BLENDING_MULTIPLY";break;case Xh:e="ENVMAP_BLENDING_MIX";break;case qh:e="ENVMAP_BLENDING_ADD";break}return e}function Jg(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function e0(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Yg(t),c=$g(t),h=Zg(t),d=Qg(t),u=Jg(t),f=zg(t),m=Gg(s),_=i.createProgram();let g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Is).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(g=[mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?qe.tonemapping_pars_fragment:"",t.toneMapping!==hi?Bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,kg("linearToOutputTexel",t.outputColorSpace),Hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),a=Po(a),a=uc(a,t),a=fc(a,t),o=Po(o),o=uc(o,t),o=fc(o,t),a=pc(a),o=pc(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+g+a,v=y+p+o,T=cc(i,i.VERTEX_SHADER,M),E=cc(i,i.FRAGMENT_SHADER,v);i.attachShader(_,T),i.attachShader(_,E),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(L){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(T).trim(),H=i.getShaderInfoLog(E).trim();let G=!0,I=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,T,E);else{const Y=dc(i,T,"vertex"),W=dc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+Y+`
`+W)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||H==="")&&(I=!1);I&&(L.diagnostics={runnable:G,programLog:N,vertexShader:{log:F,prefix:g},fragmentShader:{log:H,prefix:p}})}i.deleteShader(T),i.deleteShader(E),R=new Fr(i,_),S=Vg(i,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,Ug)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ng++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}let t0=0;class n0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new i0(e),t.set(e,n)),n}}class i0{constructor(e){this.id=t0++,this.code=e,this.usedTimes=0}}function s0(r,e,t,n,i,s,a){const o=new eh,l=new n0,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,x,L,N,F){const H=N.fog,G=F.geometry,I=S.isMeshStandardMaterial?N.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||I),W=Y&&Y.mapping===Kr?Y.image.height:null,ne=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pe=se!==void 0?se.length:0;let Ee=0;G.morphAttributes.position!==void 0&&(Ee=1),G.morphAttributes.normal!==void 0&&(Ee=2),G.morphAttributes.color!==void 0&&(Ee=3);let Ue,K,te,me;if(ne){const ie=An[ne];Ue=ie.vertexShader,K=ie.fragmentShader}else Ue=S.vertexShader,K=S.fragmentShader,l.update(S),te=l.getVertexShaderID(S),me=l.getFragmentShaderID(S);const ae=r.getRenderTarget(),Ce=r.state.buffers.depth.getReversed(),Pe=F.isInstancedMesh===!0,Ne=F.isBatchedMesh===!0,Xe=!!S.map,Oe=!!S.matcap,at=!!Y,D=!!S.aoMap,qt=!!S.lightMap,je=!!S.bumpMap,Ye=!!S.normalMap,Le=!!S.displacementMap,ft=!!S.emissiveMap,Re=!!S.metalnessMap,P=!!S.roughnessMap,b=S.anisotropy>0,z=S.clearcoat>0,Z=S.dispersion>0,Q=S.iridescence>0,j=S.sheen>0,Te=S.transmission>0,he=b&&!!S.anisotropyMap,ve=z&&!!S.clearcoatMap,Je=z&&!!S.clearcoatNormalMap,ee=z&&!!S.clearcoatRoughnessMap,ge=Q&&!!S.iridescenceMap,De=Q&&!!S.iridescenceThicknessMap,ke=j&&!!S.sheenColorMap,_e=j&&!!S.sheenRoughnessMap,$e=!!S.specularMap,Ve=!!S.specularColorMap,ot=!!S.specularIntensityMap,U=Te&&!!S.transmissionMap,oe=Te&&!!S.thicknessMap,q=!!S.gradientMap,$=!!S.alphaMap,ue=S.alphaTest>0,de=!!S.alphaHash,He=!!S.extensions;let St=hi;S.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(St=r.toneMapping);const Rt={shaderID:ne,shaderType:S.type,shaderName:S.name,vertexShader:Ue,fragmentShader:K,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:me,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ne,batchingColor:Ne&&F._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&F.instanceColor!==null,instancingMorph:Pe&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ae===null?r.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Ht,alphaToCoverage:!!S.alphaToCoverage,map:Xe,matcap:Oe,envMap:at,envMapMode:at&&Y.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:qt,bumpMap:je,normalMap:Ye,displacementMap:u&&Le,emissiveMap:ft,normalMapObjectSpace:Ye&&S.normalMapType===sd,normalMapTangentSpace:Ye&&S.normalMapType===Yc,metalnessMap:Re,roughnessMap:P,anisotropy:b,anisotropyMap:he,clearcoat:z,clearcoatMap:ve,clearcoatNormalMap:Je,clearcoatRoughnessMap:ee,dispersion:Z,iridescence:Q,iridescenceMap:ge,iridescenceThicknessMap:De,sheen:j,sheenColorMap:ke,sheenRoughnessMap:_e,specularMap:$e,specularColorMap:Ve,specularIntensityMap:ot,transmission:Te,transmissionMap:U,thicknessMap:oe,gradientMap:q,opaque:S.transparent===!1&&S.blending===Zi&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:ue,alphaHash:de,combine:S.combine,mapUv:Xe&&_(S.map.channel),aoMapUv:D&&_(S.aoMap.channel),lightMapUv:qt&&_(S.lightMap.channel),bumpMapUv:je&&_(S.bumpMap.channel),normalMapUv:Ye&&_(S.normalMap.channel),displacementMapUv:Le&&_(S.displacementMap.channel),emissiveMapUv:ft&&_(S.emissiveMap.channel),metalnessMapUv:Re&&_(S.metalnessMap.channel),roughnessMapUv:P&&_(S.roughnessMap.channel),anisotropyMapUv:he&&_(S.anisotropyMap.channel),clearcoatMapUv:ve&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Je&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:De&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:_e&&_(S.sheenRoughnessMap.channel),specularMapUv:$e&&_(S.specularMap.channel),specularColorMapUv:Ve&&_(S.specularColorMap.channel),specularIntensityMapUv:ot&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:oe&&_(S.thicknessMap.channel),alphaMapUv:$&&_(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ye||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(Xe||$),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ce,skinning:F.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ee,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:St,decodeVideoTexture:Xe&&S.map.isVideoTexture===!0&&tt.getTransfer(S.map.colorSpace)===_t,decodeVideoTextureEmissive:ft&&S.emissiveMap.isVideoTexture===!0&&tt.getTransfer(S.emissiveMap.colorSpace)===_t,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===wt,flipSided:S.side===Xt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:He&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&S.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)x.push(L),x.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(y(x,S),M(x,S),x.push(r.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function y(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function M(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const x=m[S.type];let L;if(x){const N=An[x];L=Gr.clone(N.uniforms)}else L=S.uniforms;return L}function T(S,x){let L;for(let N=0,F=h.length;N<F;N++){const H=h[N];if(H.cacheKey===x){L=H,++L.usedTimes;break}}return L===void 0&&(L=new e0(r,x,S,s),h.push(L)),L}function E(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:R}}function r0(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function a0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function gc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function _c(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(d,u,f,m,_,g){let p=r[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},r[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),e++,p}function o(d,u,f,m,_,g){const p=a(d,u,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(d,u,f,m,_,g){const p=a(d,u,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||a0),n.length>1&&n.sort(u||gc),i.length>1&&i.sort(u||gc)}function h(){for(let d=e,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function o0(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new _c,r.set(n,[a])):i>=s.length?(a=new _c,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function l0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Me};break;case"SpotLight":t={position:new C,direction:new C,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new C,halfWidth:new C,halfHeight:new C};break}return r[e.id]=t,t}}}function c0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let h0=0;function d0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function u0(r){const e=new l0,t=c0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,s=new Be,a=new Be;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,y=0,M=0,v=0,T=0,E=0,A=0;c.sort(d0);for(let S=0,x=c.length;S<x;S++){const L=c[S],N=L.color,F=L.intensity,H=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=N.r*F,d+=N.g*F,u+=N.b*F;else if(L.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(L.sh.coefficients[I],F);A++}else if(L.isDirectionalLight){const I=e.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,W=t.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=L.shadow.matrix,y++}n.directional[f]=I,f++}else if(L.isSpotLight){const I=e.get(L);I.position.setFromMatrixPosition(L.matrixWorld),I.color.copy(N).multiplyScalar(F),I.distance=H,I.coneCos=Math.cos(L.angle),I.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),I.decay=L.decay,n.spot[_]=I;const Y=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,Y.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[_]=Y.matrix,L.castShadow){const W=t.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=G,v++}_++}else if(L.isRectAreaLight){const I=e.get(L);I.color.copy(N).multiplyScalar(F),I.halfWidth.set(L.width*.5,0,0),I.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=I,g++}else if(L.isPointLight){const I=e.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),I.distance=L.distance,I.decay=L.decay,L.castShadow){const Y=L.shadow,W=t.get(L);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=L.shadow.matrix,M++}n.point[m]=I,m++}else if(L.isHemisphereLight){const I=e.get(L);I.skyColor.copy(L.color).multiplyScalar(F),I.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[p]=I,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=A,n.version=h0++)}function l(c,h){let d=0,u=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const M=c[p];if(M.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function vc(r){const e=new u0(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function f0(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new vc(r),e.set(i,[o])):s>=a.length?(o=new vc(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const p0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m0=`uniform sampler2D shadow_pass;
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
}`;function g0(r,e,t){let n=new qo;const i=new we,s=new we,a=new lt,o=new du({depthPacking:id}),l=new uu,c={},h=t.maxTextureSize,d={[Kn]:Xt,[Xt]:Kn,[wt]:wt},u=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:p0,fragmentShader:m0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Mt;m.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new B(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ic;let p=this.type;this.render=function(E,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const S=r.getRenderTarget(),x=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Xn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=p!==Hn&&this.type===Hn,H=p===Hn&&this.type!==Hn;for(let G=0,I=E.length;G<I;G++){const Y=E[G],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ne=W.getFrameExtents();if(i.multiply(ne),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ne.x),i.x=s.x*ne.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ne.y),i.y=s.y*ne.y,W.mapSize.y=s.y)),W.map===null||F===!0||H===!0){const pe=this.type!==Hn?{minFilter:Qt,magFilter:Qt}:{};W.map!==null&&W.map.dispose(),W.map=new Tn(i.x,i.y,pe),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const se=W.getViewportCount();for(let pe=0;pe<se;pe++){const Ee=W.getViewport(pe);a.set(s.x*Ee.x,s.y*Ee.y,s.x*Ee.z,s.y*Ee.w),N.viewport(a),W.updateMatrices(Y,pe),n=W.getFrustum(),v(A,R,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===Hn&&y(W,R),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(S,x,L)};function y(E,A){const R=e.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Tn(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(A,null,R,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(A,null,R,f,_,null)}function M(E,A,R,S){let x=null;const L=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)x=L;else if(x=R.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=x.uuid,F=A.uuid;let H=c[N];H===void 0&&(H={},c[N]=H);let G=H[F];G===void 0&&(G=x.clone(),H[F]=G,A.addEventListener("dispose",T)),x=G}if(x.visible=A.visible,x.wireframe=A.wireframe,S===Hn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:d[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=r.properties.get(x);N.light=R}return x}function v(E,A,R,S,x){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Hn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const F=e.update(E),H=E.material;if(Array.isArray(H)){const G=F.groups;for(let I=0,Y=G.length;I<Y;I++){const W=G[I],ne=H[W.materialIndex];if(ne&&ne.visible){const se=M(E,ne,S,x);E.onBeforeShadow(r,E,A,R,F,se,W),r.renderBufferDirect(R,null,F,se,E,W),E.onAfterShadow(r,E,A,R,F,se,W)}}}else if(H.visible){const G=M(E,H,S,x);E.onBeforeShadow(r,E,A,R,F,G,null),r.renderBufferDirect(R,null,F,G,E,null),E.onAfterShadow(r,E,A,R,F,G,null)}}const N=E.children;for(let F=0,H=N.length;F<H;F++)v(N[F],A,R,S,x)}function T(E){E.target.removeEventListener("dispose",T);for(const R in c){const S=c[R],x=E.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const _0={[Wa]:Xa,[qa]:Ya,[Ka]:$a,[ts]:ja,[Xa]:Wa,[Ya]:qa,[$a]:Ka,[ja]:ts};function v0(r,e){function t(){let U=!1;const oe=new lt;let q=null;const $=new lt(0,0,0,0);return{setMask:function(ue){q!==ue&&!U&&(r.colorMask(ue,ue,ue,ue),q=ue)},setLocked:function(ue){U=ue},setClear:function(ue,de,He,St,Rt){Rt===!0&&(ue*=St,de*=St,He*=St),oe.set(ue,de,He,St),$.equals(oe)===!1&&(r.clearColor(ue,de,He,St),$.copy(oe))},reset:function(){U=!1,q=null,$.set(-1,0,0,0)}}}function n(){let U=!1,oe=!1,q=null,$=null,ue=null;return{setReversed:function(de){if(oe!==de){const He=e.get("EXT_clip_control");oe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);const St=ue;ue=null,this.setClear(St)}oe=de},getReversed:function(){return oe},setTest:function(de){de?ae(r.DEPTH_TEST):Ce(r.DEPTH_TEST)},setMask:function(de){q!==de&&!U&&(r.depthMask(de),q=de)},setFunc:function(de){if(oe&&(de=_0[de]),$!==de){switch(de){case Wa:r.depthFunc(r.NEVER);break;case Xa:r.depthFunc(r.ALWAYS);break;case qa:r.depthFunc(r.LESS);break;case ts:r.depthFunc(r.LEQUAL);break;case Ka:r.depthFunc(r.EQUAL);break;case ja:r.depthFunc(r.GEQUAL);break;case Ya:r.depthFunc(r.GREATER);break;case $a:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}$=de}},setLocked:function(de){U=de},setClear:function(de){ue!==de&&(oe&&(de=1-de),r.clearDepth(de),ue=de)},reset:function(){U=!1,q=null,$=null,ue=null,oe=!1}}}function i(){let U=!1,oe=null,q=null,$=null,ue=null,de=null,He=null,St=null,Rt=null;return{setTest:function(ie){U||(ie?ae(r.STENCIL_TEST):Ce(r.STENCIL_TEST))},setMask:function(ie){oe!==ie&&!U&&(r.stencilMask(ie),oe=ie)},setFunc:function(ie,le,Ae){(q!==ie||$!==le||ue!==Ae)&&(r.stencilFunc(ie,le,Ae),q=ie,$=le,ue=Ae)},setOp:function(ie,le,Ae){(de!==ie||He!==le||St!==Ae)&&(r.stencilOp(ie,le,Ae),de=ie,He=le,St=Ae)},setLocked:function(ie){U=ie},setClear:function(ie){Rt!==ie&&(r.clearStencil(ie),Rt=ie)},reset:function(){U=!1,oe=null,q=null,$=null,ue=null,de=null,He=null,St=null,Rt=null}}}const s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,y=null,M=null,v=null,T=null,E=null,A=new Me(0,0,0),R=0,S=!1,x=null,L=null,N=null,F=null,H=null;const G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,Y=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),I=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),I=Y>=2);let ne=null,se={};const pe=r.getParameter(r.SCISSOR_BOX),Ee=r.getParameter(r.VIEWPORT),Ue=new lt().fromArray(pe),K=new lt().fromArray(Ee);function te(U,oe,q,$){const ue=new Uint8Array(4),de=r.createTexture();r.bindTexture(U,de),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let He=0;He<q;He++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(oe,0,r.RGBA,1,1,$,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage2D(oe+He,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue);return de}const me={};me[r.TEXTURE_2D]=te(r.TEXTURE_2D,r.TEXTURE_2D,1),me[r.TEXTURE_CUBE_MAP]=te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[r.TEXTURE_2D_ARRAY]=te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),me[r.TEXTURE_3D]=te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(r.DEPTH_TEST),a.setFunc(ts),je(!1),Ye(nl),ae(r.CULL_FACE),D(Xn);function ae(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function Ce(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Pe(U,oe){return d[U]!==oe?(r.bindFramebuffer(U,oe),d[U]=oe,U===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=oe),U===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ne(U,oe){let q=f,$=!1;if(U){q=u.get(oe),q===void 0&&(q=[],u.set(oe,q));const ue=U.textures;if(q.length!==ue.length||q[0]!==r.COLOR_ATTACHMENT0){for(let de=0,He=ue.length;de<He;de++)q[de]=r.COLOR_ATTACHMENT0+de;q.length=ue.length,$=!0}}else q[0]!==r.BACK&&(q[0]=r.BACK,$=!0);$&&r.drawBuffers(q)}function Xe(U){return m!==U?(r.useProgram(U),m=U,!0):!1}const Oe={[Si]:r.FUNC_ADD,[Rh]:r.FUNC_SUBTRACT,[Ch]:r.FUNC_REVERSE_SUBTRACT};Oe[Ph]=r.MIN,Oe[Lh]=r.MAX;const at={[Dh]:r.ZERO,[Ih]:r.ONE,[Uh]:r.SRC_COLOR,[Ga]:r.SRC_ALPHA,[Hh]:r.SRC_ALPHA_SATURATE,[kh]:r.DST_COLOR,[Fh]:r.DST_ALPHA,[Nh]:r.ONE_MINUS_SRC_COLOR,[Va]:r.ONE_MINUS_SRC_ALPHA,[Bh]:r.ONE_MINUS_DST_COLOR,[Oh]:r.ONE_MINUS_DST_ALPHA,[zh]:r.CONSTANT_COLOR,[Gh]:r.ONE_MINUS_CONSTANT_COLOR,[Vh]:r.CONSTANT_ALPHA,[Wh]:r.ONE_MINUS_CONSTANT_ALPHA};function D(U,oe,q,$,ue,de,He,St,Rt,ie){if(U===Xn){_===!0&&(Ce(r.BLEND),_=!1);return}if(_===!1&&(ae(r.BLEND),_=!0),U!==Ah){if(U!==g||ie!==S){if((p!==Si||v!==Si)&&(r.blendEquation(r.FUNC_ADD),p=Si,v=Si),ie)switch(U){case Zi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ti:r.blendFunc(r.ONE,r.ONE);break;case il:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case sl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Zi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ti:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case il:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case sl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,M=null,T=null,E=null,A.set(0,0,0),R=0,g=U,S=ie}return}ue=ue||oe,de=de||q,He=He||$,(oe!==p||ue!==v)&&(r.blendEquationSeparate(Oe[oe],Oe[ue]),p=oe,v=ue),(q!==y||$!==M||de!==T||He!==E)&&(r.blendFuncSeparate(at[q],at[$],at[de],at[He]),y=q,M=$,T=de,E=He),(St.equals(A)===!1||Rt!==R)&&(r.blendColor(St.r,St.g,St.b,Rt),A.copy(St),R=Rt),g=U,S=!1}function qt(U,oe){U.side===wt?Ce(r.CULL_FACE):ae(r.CULL_FACE);let q=U.side===Xt;oe&&(q=!q),je(q),U.blending===Zi&&U.transparent===!1?D(Xn):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const $=U.stencilWrite;o.setTest($),$&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ft(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(r.SAMPLE_ALPHA_TO_COVERAGE):Ce(r.SAMPLE_ALPHA_TO_COVERAGE)}function je(U){x!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),x=U)}function Ye(U){U!==Th?(ae(r.CULL_FACE),U!==L&&(U===nl?r.cullFace(r.BACK):U===Eh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ce(r.CULL_FACE),L=U}function Le(U){U!==N&&(I&&r.lineWidth(U),N=U)}function ft(U,oe,q){U?(ae(r.POLYGON_OFFSET_FILL),(F!==oe||H!==q)&&(r.polygonOffset(oe,q),F=oe,H=q)):Ce(r.POLYGON_OFFSET_FILL)}function Re(U){U?ae(r.SCISSOR_TEST):Ce(r.SCISSOR_TEST)}function P(U){U===void 0&&(U=r.TEXTURE0+G-1),ne!==U&&(r.activeTexture(U),ne=U)}function b(U,oe,q){q===void 0&&(ne===null?q=r.TEXTURE0+G-1:q=ne);let $=se[q];$===void 0&&($={type:void 0,texture:void 0},se[q]=$),($.type!==U||$.texture!==oe)&&(ne!==q&&(r.activeTexture(q),ne=q),r.bindTexture(U,oe||me[U]),$.type=U,$.texture=oe)}function z(){const U=se[ne];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Je(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(U){Ue.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Ue.copy(U))}function _e(U){K.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function $e(U,oe){let q=c.get(oe);q===void 0&&(q=new WeakMap,c.set(oe,q));let $=q.get(U);$===void 0&&($=r.getUniformBlockIndex(oe,U.name),q.set(U,$))}function Ve(U,oe){const $=c.get(oe).get(U);l.get(oe)!==$&&(r.uniformBlockBinding(oe,$,U.__bindingPointIndex),l.set(oe,$))}function ot(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},ne=null,se={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,y=null,M=null,v=null,T=null,E=null,A=new Me(0,0,0),R=0,S=!1,x=null,L=null,N=null,F=null,H=null,Ue.set(0,0,r.canvas.width,r.canvas.height),K.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:Ce,bindFramebuffer:Pe,drawBuffers:Ne,useProgram:Xe,setBlending:D,setMaterial:qt,setFlipSided:je,setCullFace:Ye,setLineWidth:Le,setPolygonOffset:ft,setScissorTest:Re,activeTexture:P,bindTexture:b,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:ge,texImage3D:De,updateUBOMapping:$e,uniformBlockBinding:Ve,texStorage2D:Je,texStorage3D:ee,texSubImage2D:j,texSubImage3D:Te,compressedTexSubImage2D:he,compressedTexSubImage3D:ve,scissor:ke,viewport:_e,reset:ot}}function y0(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return f?new OffscreenCanvas(P,b):Gs("canvas")}function _(P,b,z){let Z=1;const Q=Re(P);if((Q.width>z||Q.height>z)&&(Z=z/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(Z*Q.width),Te=Math.floor(Z*Q.height);d===void 0&&(d=m(j,Te));const he=b?m(j,Te):d;return he.width=j,he.height=Te,he.getContext("2d").drawImage(P,0,0,j,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+Te+")."),he}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(P,b,z,Z,Q=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=b;if(b===r.RED&&(z===r.FLOAT&&(j=r.R32F),z===r.HALF_FLOAT&&(j=r.R16F),z===r.UNSIGNED_BYTE&&(j=r.R8)),b===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.R8UI),z===r.UNSIGNED_SHORT&&(j=r.R16UI),z===r.UNSIGNED_INT&&(j=r.R32UI),z===r.BYTE&&(j=r.R8I),z===r.SHORT&&(j=r.R16I),z===r.INT&&(j=r.R32I)),b===r.RG&&(z===r.FLOAT&&(j=r.RG32F),z===r.HALF_FLOAT&&(j=r.RG16F),z===r.UNSIGNED_BYTE&&(j=r.RG8)),b===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RG8UI),z===r.UNSIGNED_SHORT&&(j=r.RG16UI),z===r.UNSIGNED_INT&&(j=r.RG32UI),z===r.BYTE&&(j=r.RG8I),z===r.SHORT&&(j=r.RG16I),z===r.INT&&(j=r.RG32I)),b===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RGB8UI),z===r.UNSIGNED_SHORT&&(j=r.RGB16UI),z===r.UNSIGNED_INT&&(j=r.RGB32UI),z===r.BYTE&&(j=r.RGB8I),z===r.SHORT&&(j=r.RGB16I),z===r.INT&&(j=r.RGB32I)),b===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),z===r.UNSIGNED_INT&&(j=r.RGBA32UI),z===r.BYTE&&(j=r.RGBA8I),z===r.SHORT&&(j=r.RGBA16I),z===r.INT&&(j=r.RGBA32I)),b===r.RGB&&z===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),b===r.RGBA){const Te=Q?Hr:tt.getTransfer(Z);z===r.FLOAT&&(j=r.RGBA32F),z===r.HALF_FLOAT&&(j=r.RGBA16F),z===r.UNSIGNED_BYTE&&(j=Te===_t?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(P,b){let z;return P?b===null||b===Ei||b===ss?z=r.DEPTH24_STENCIL8:b===nn?z=r.DEPTH32F_STENCIL8:b===Bs&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ei||b===ss?z=r.DEPTH_COMPONENT24:b===nn?z=r.DEPTH_COMPONENT32F:b===Bs&&(z=r.DEPTH_COMPONENT16),z}function T(P,b){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qt&&P.minFilter!==Ot?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function E(P){const b=P.target;b.removeEventListener("dispose",E),R(b),b.isVideoTexture&&h.delete(b)}function A(P){const b=P.target;b.removeEventListener("dispose",A),x(b)}function R(P){const b=n.get(P);if(b.__webglInit===void 0)return;const z=P.source,Z=u.get(z);if(Z){const Q=Z[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(P),Object.keys(Z).length===0&&u.delete(z)}n.remove(P)}function S(P){const b=n.get(P);r.deleteTexture(b.__webglTexture);const z=P.source,Z=u.get(z);delete Z[b.__cacheKey],a.memory.textures--}function x(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let Q=0;Q<b.__webglFramebuffer[Z].length;Q++)r.deleteFramebuffer(b.__webglFramebuffer[Z][Q]);else r.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)r.deleteFramebuffer(b.__webglFramebuffer[Z]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=P.textures;for(let Z=0,Q=z.length;Z<Q;Z++){const j=n.get(z[Z]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(z[Z])}n.remove(P)}let L=0;function N(){L=0}function F(){const P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function H(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function G(P,b){const z=n.get(P);if(P.isVideoTexture&&Le(P),P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,P,b);return}}t.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+b)}function I(P,b){const z=n.get(P);if(P.version>0&&z.__version!==P.version){K(z,P,b);return}t.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+b)}function Y(P,b){const z=n.get(P);if(P.version>0&&z.__version!==P.version){K(z,P,b);return}t.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+b)}function W(P,b){const z=n.get(P);if(P.version>0&&z.__version!==P.version){te(z,P,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+b)}const ne={[et]:r.REPEAT,[Rn]:r.CLAMP_TO_EDGE,[Br]:r.MIRRORED_REPEAT},se={[Qt]:r.NEAREST,[kc]:r.NEAREST_MIPMAP_NEAREST,[Ds]:r.NEAREST_MIPMAP_LINEAR,[Ot]:r.LINEAR,[Pr]:r.LINEAR_MIPMAP_NEAREST,[Cn]:r.LINEAR_MIPMAP_LINEAR},pe={[rd]:r.NEVER,[dd]:r.ALWAYS,[ad]:r.LESS,[$c]:r.LEQUAL,[od]:r.EQUAL,[hd]:r.GEQUAL,[ld]:r.GREATER,[cd]:r.NOTEQUAL};function Ee(P,b){if(b.type===nn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Ot||b.magFilter===Pr||b.magFilter===Ds||b.magFilter===Cn||b.minFilter===Ot||b.minFilter===Pr||b.minFilter===Ds||b.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,ne[b.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,ne[b.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,ne[b.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,se[b.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,se[b.minFilter]),b.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,pe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Qt||b.minFilter!==Ds&&b.minFilter!==Cn||b.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ue(P,b){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",E));const Z=b.source;let Q=u.get(Z);Q===void 0&&(Q={},u.set(Z,Q));const j=H(b);if(j!==P.__cacheKey){Q[j]===void 0&&(Q[j]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[j].usedTimes++;const Te=Q[P.__cacheKey];Te!==void 0&&(Q[P.__cacheKey].usedTimes--,Te.usedTimes===0&&S(b)),P.__cacheKey=j,P.__webglTexture=Q[j].texture}return z}function K(P,b,z){let Z=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=r.TEXTURE_3D);const Q=Ue(P,b),j=b.source;t.bindTexture(Z,P.__webglTexture,r.TEXTURE0+z);const Te=n.get(j);if(j.version!==Te.__version||Q===!0){t.activeTexture(r.TEXTURE0+z);const he=tt.getPrimaries(tt.workingColorSpace),ve=b.colorSpace===tn?null:tt.getPrimaries(b.colorSpace),Je=b.colorSpace===tn||he===ve?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let ee=_(b.image,!1,i.maxTextureSize);ee=ft(b,ee);const ge=s.convert(b.format,b.colorSpace),De=s.convert(b.type);let ke=M(b.internalFormat,ge,De,b.colorSpace,b.isVideoTexture);Ee(Z,b);let _e;const $e=b.mipmaps,Ve=b.isVideoTexture!==!0,ot=Te.__version===void 0||Q===!0,U=j.dataReady,oe=T(b,ee);if(b.isDepthTexture)ke=v(b.format===rs,b.type),ot&&(Ve?t.texStorage2D(r.TEXTURE_2D,1,ke,ee.width,ee.height):t.texImage2D(r.TEXTURE_2D,0,ke,ee.width,ee.height,0,ge,De,null));else if(b.isDataTexture)if($e.length>0){Ve&&ot&&t.texStorage2D(r.TEXTURE_2D,oe,ke,$e[0].width,$e[0].height);for(let q=0,$=$e.length;q<$;q++)_e=$e[q],Ve?U&&t.texSubImage2D(r.TEXTURE_2D,q,0,0,_e.width,_e.height,ge,De,_e.data):t.texImage2D(r.TEXTURE_2D,q,ke,_e.width,_e.height,0,ge,De,_e.data);b.generateMipmaps=!1}else Ve?(ot&&t.texStorage2D(r.TEXTURE_2D,oe,ke,ee.width,ee.height),U&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ee.width,ee.height,ge,De,ee.data)):t.texImage2D(r.TEXTURE_2D,0,ke,ee.width,ee.height,0,ge,De,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ve&&ot&&t.texStorage3D(r.TEXTURE_2D_ARRAY,oe,ke,$e[0].width,$e[0].height,ee.depth);for(let q=0,$=$e.length;q<$;q++)if(_e=$e[q],b.format!==pn)if(ge!==null)if(Ve){if(U)if(b.layerUpdates.size>0){const ue=Yl(_e.width,_e.height,b.format,b.type);for(const de of b.layerUpdates){const He=_e.data.subarray(de*ue/_e.data.BYTES_PER_ELEMENT,(de+1)*ue/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,de,_e.width,_e.height,1,ge,He)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,_e.width,_e.height,ee.depth,ge,_e.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,q,ke,_e.width,_e.height,ee.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?U&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,_e.width,_e.height,ee.depth,ge,De,_e.data):t.texImage3D(r.TEXTURE_2D_ARRAY,q,ke,_e.width,_e.height,ee.depth,0,ge,De,_e.data)}else{Ve&&ot&&t.texStorage2D(r.TEXTURE_2D,oe,ke,$e[0].width,$e[0].height);for(let q=0,$=$e.length;q<$;q++)_e=$e[q],b.format!==pn?ge!==null?Ve?U&&t.compressedTexSubImage2D(r.TEXTURE_2D,q,0,0,_e.width,_e.height,ge,_e.data):t.compressedTexImage2D(r.TEXTURE_2D,q,ke,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?U&&t.texSubImage2D(r.TEXTURE_2D,q,0,0,_e.width,_e.height,ge,De,_e.data):t.texImage2D(r.TEXTURE_2D,q,ke,_e.width,_e.height,0,ge,De,_e.data)}else if(b.isDataArrayTexture)if(Ve){if(ot&&t.texStorage3D(r.TEXTURE_2D_ARRAY,oe,ke,ee.width,ee.height,ee.depth),U)if(b.layerUpdates.size>0){const q=Yl(ee.width,ee.height,b.format,b.type);for(const $ of b.layerUpdates){const ue=ee.data.subarray($*q/ee.data.BYTES_PER_ELEMENT,($+1)*q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,$,ee.width,ee.height,1,ge,De,ue)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,De,ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ke,ee.width,ee.height,ee.depth,0,ge,De,ee.data);else if(b.isData3DTexture)Ve?(ot&&t.texStorage3D(r.TEXTURE_3D,oe,ke,ee.width,ee.height,ee.depth),U&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,De,ee.data)):t.texImage3D(r.TEXTURE_3D,0,ke,ee.width,ee.height,ee.depth,0,ge,De,ee.data);else if(b.isFramebufferTexture){if(ot)if(Ve)t.texStorage2D(r.TEXTURE_2D,oe,ke,ee.width,ee.height);else{let q=ee.width,$=ee.height;for(let ue=0;ue<oe;ue++)t.texImage2D(r.TEXTURE_2D,ue,ke,q,$,0,ge,De,null),q>>=1,$>>=1}}else if($e.length>0){if(Ve&&ot){const q=Re($e[0]);t.texStorage2D(r.TEXTURE_2D,oe,ke,q.width,q.height)}for(let q=0,$=$e.length;q<$;q++)_e=$e[q],Ve?U&&t.texSubImage2D(r.TEXTURE_2D,q,0,0,ge,De,_e):t.texImage2D(r.TEXTURE_2D,q,ke,ge,De,_e);b.generateMipmaps=!1}else if(Ve){if(ot){const q=Re(ee);t.texStorage2D(r.TEXTURE_2D,oe,ke,q.width,q.height)}U&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ge,De,ee)}else t.texImage2D(r.TEXTURE_2D,0,ke,ge,De,ee);g(b)&&p(Z),Te.__version=j.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function te(P,b,z){if(b.image.length!==6)return;const Z=Ue(P,b),Q=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+z);const j=n.get(Q);if(Q.version!==j.__version||Z===!0){t.activeTexture(r.TEXTURE0+z);const Te=tt.getPrimaries(tt.workingColorSpace),he=b.colorSpace===tn?null:tt.getPrimaries(b.colorSpace),ve=b.colorSpace===tn||Te===he?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Je=b.isCompressedTexture||b.image[0].isCompressedTexture,ee=b.image[0]&&b.image[0].isDataTexture,ge=[];for(let $=0;$<6;$++)!Je&&!ee?ge[$]=_(b.image[$],!0,i.maxCubemapSize):ge[$]=ee?b.image[$].image:b.image[$],ge[$]=ft(b,ge[$]);const De=ge[0],ke=s.convert(b.format,b.colorSpace),_e=s.convert(b.type),$e=M(b.internalFormat,ke,_e,b.colorSpace),Ve=b.isVideoTexture!==!0,ot=j.__version===void 0||Z===!0,U=Q.dataReady;let oe=T(b,De);Ee(r.TEXTURE_CUBE_MAP,b);let q;if(Je){Ve&&ot&&t.texStorage2D(r.TEXTURE_CUBE_MAP,oe,$e,De.width,De.height);for(let $=0;$<6;$++){q=ge[$].mipmaps;for(let ue=0;ue<q.length;ue++){const de=q[ue];b.format!==pn?ke!==null?Ve?U&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,0,0,de.width,de.height,ke,de.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,$e,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,0,0,de.width,de.height,ke,_e,de.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,$e,de.width,de.height,0,ke,_e,de.data)}}}else{if(q=b.mipmaps,Ve&&ot){q.length>0&&oe++;const $=Re(ge[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,oe,$e,$.width,$.height)}for(let $=0;$<6;$++)if(ee){Ve?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ge[$].width,ge[$].height,ke,_e,ge[$].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,$e,ge[$].width,ge[$].height,0,ke,_e,ge[$].data);for(let ue=0;ue<q.length;ue++){const He=q[ue].image[$].image;Ve?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,0,0,He.width,He.height,ke,_e,He.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,$e,He.width,He.height,0,ke,_e,He.data)}}else{Ve?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ke,_e,ge[$]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,$e,ke,_e,ge[$]);for(let ue=0;ue<q.length;ue++){const de=q[ue];Ve?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,0,0,ke,_e,de.image[$]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,$e,ke,_e,de.image[$])}}}g(b)&&p(r.TEXTURE_CUBE_MAP),j.__version=Q.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function me(P,b,z,Z,Q,j){const Te=s.convert(z.format,z.colorSpace),he=s.convert(z.type),ve=M(z.internalFormat,Te,he,z.colorSpace),Je=n.get(b),ee=n.get(z);if(ee.__renderTarget=b,!Je.__hasExternalTextures){const ge=Math.max(1,b.width>>j),De=Math.max(1,b.height>>j);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?t.texImage3D(Q,j,ve,ge,De,b.depth,0,Te,he,null):t.texImage2D(Q,j,ve,ge,De,0,Te,he,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),Ye(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Z,Q,ee.__webglTexture,0,je(b)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Z,Q,ee.__webglTexture,j),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ae(P,b,z){if(r.bindRenderbuffer(r.RENDERBUFFER,P),b.depthBuffer){const Z=b.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,j=v(b.stencilBuffer,Q),Te=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=je(b);Ye(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,he,j,b.width,b.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,he,j,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,j,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Te,r.RENDERBUFFER,P)}else{const Z=b.textures;for(let Q=0;Q<Z.length;Q++){const j=Z[Q],Te=s.convert(j.format,j.colorSpace),he=s.convert(j.type),ve=M(j.internalFormat,Te,he,j.colorSpace),Je=je(b);z&&Ye(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Je,ve,b.width,b.height):Ye(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Je,ve,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ve,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ce(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);const Q=Z.__webglTexture,j=je(b);if(b.depthTexture.format===Qi)Ye(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(b.depthTexture.format===rs)Ye(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Pe(P){const b=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=Z}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ce(b.__webglFramebuffer,P)}else if(z){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=r.createRenderbuffer(),ae(b.__webglDepthbuffer[Z],P,!1);else{const Q=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[Z];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,j)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),ae(b.__webglDepthbuffer,P,!1);else{const Z=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,Q)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ne(P,b,z){const Z=n.get(P);b!==void 0&&me(Z.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&Pe(P)}function Xe(P){const b=P.texture,z=n.get(P),Z=n.get(b);P.addEventListener("dispose",A);const Q=P.textures,j=P.isWebGLCubeRenderTarget===!0,Te=Q.length>1;if(Te||(Z.__webglTexture===void 0&&(Z.__webglTexture=r.createTexture()),Z.__version=b.version,a.memory.textures++),j){z.__webglFramebuffer=[];for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[he]=[];for(let ve=0;ve<b.mipmaps.length;ve++)z.__webglFramebuffer[he][ve]=r.createFramebuffer()}else z.__webglFramebuffer[he]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)z.__webglFramebuffer[he]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(Te)for(let he=0,ve=Q.length;he<ve;he++){const Je=n.get(Q[he]);Je.__webglTexture===void 0&&(Je.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&Ye(P)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let he=0;he<Q.length;he++){const ve=Q[he];z.__webglColorRenderbuffer[he]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[he]);const Je=s.convert(ve.format,ve.colorSpace),ee=s.convert(ve.type),ge=M(ve.internalFormat,Je,ee,ve.colorSpace,P.isXRRenderTarget===!0),De=je(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,De,ge,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.RENDERBUFFER,z.__webglColorRenderbuffer[he])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){t.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture),Ee(r.TEXTURE_CUBE_MAP,b);for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)me(z.__webglFramebuffer[he][ve],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve);else me(z.__webglFramebuffer[he],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(b)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let he=0,ve=Q.length;he<ve;he++){const Je=Q[he],ee=n.get(Je);t.bindTexture(r.TEXTURE_2D,ee.__webglTexture),Ee(r.TEXTURE_2D,Je),me(z.__webglFramebuffer,P,Je,r.COLOR_ATTACHMENT0+he,r.TEXTURE_2D,0),g(Je)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let he=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(he,Z.__webglTexture),Ee(he,b),b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)me(z.__webglFramebuffer[ve],P,b,r.COLOR_ATTACHMENT0,he,ve);else me(z.__webglFramebuffer,P,b,r.COLOR_ATTACHMENT0,he,0);g(b)&&p(he),t.unbindTexture()}P.depthBuffer&&Pe(P)}function Oe(P){const b=P.textures;for(let z=0,Z=b.length;z<Z;z++){const Q=b[z];if(g(Q)){const j=y(P),Te=n.get(Q).__webglTexture;t.bindTexture(j,Te),p(j),t.unbindTexture()}}}const at=[],D=[];function qt(P){if(P.samples>0){if(Ye(P)===!1){const b=P.textures,z=P.width,Z=P.height;let Q=r.COLOR_BUFFER_BIT;const j=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Te=n.get(P),he=b.length>1;if(he)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),he){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const Je=n.get(b[ve]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Je,0)}r.blitFramebuffer(0,0,z,Z,0,0,z,Z,Q,r.NEAREST),l===!0&&(at.length=0,D.length=0,at.push(r.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.resolveDepthBuffer===!1&&(at.push(j),D.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),he)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const Je=n.get(b[ve]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,Je,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function je(P){return Math.min(i.maxSamples,P.samples)}function Ye(P){const b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Le(P){const b=a.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function ft(P,b){const z=P.colorSpace,Z=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Ht&&z!==tn&&(tt.getTransfer(z)===_t?(Z!==pn||Q!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function Re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=I,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=Ne,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Ye}function M0(r,e){function t(n,i=tn){let s;const a=tt.getTransfer(i);if(n===jn)return r.UNSIGNED_BYTE;if(n===No)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===zc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return r.BYTE;if(n===Hc)return r.SHORT;if(n===Bs)return r.UNSIGNED_SHORT;if(n===Uo)return r.INT;if(n===Ei)return r.UNSIGNED_INT;if(n===nn)return r.FLOAT;if(n===ln)return r.HALF_FLOAT;if(n===Gc)return r.ALPHA;if(n===Vc)return r.RGB;if(n===pn)return r.RGBA;if(n===Wc)return r.LUMINANCE;if(n===Xc)return r.LUMINANCE_ALPHA;if(n===Qi)return r.DEPTH_COMPONENT;if(n===rs)return r.DEPTH_STENCIL;if(n===Oo)return r.RED;if(n===ko)return r.RED_INTEGER;if(n===qc)return r.RG;if(n===Bo)return r.RG_INTEGER;if(n===Ho)return r.RGBA_INTEGER;if(n===Lr||n===Dr||n===Ir||n===Ur)if(a===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Lr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Lr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===Ja||n===eo||n===to)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===no||n===io)return a===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===so)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===vo||n===yo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ro)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ao)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oo)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lo)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===co)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ho)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uo)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fo)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===po)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mo)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===go)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vo)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yo)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nr||n===Mo||n===xo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Nr)return a===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===So||n===bo||n===wo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Nr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===So)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const x0={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const S0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b0=`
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

}`;class w0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Dt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Wt({vertexShader:S0,fragmentShader:b0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T0 extends Ai{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const _=new w0,g=t.getContextAttributes();let p=null,y=null;const M=[],v=[],T=new we;let E=null;const A=new Zt;A.viewport=new lt;const R=new Zt;R.viewport=new lt;const S=[A,R],x=new Uu;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=M[K];return te===void 0&&(te=new Da,M[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=M[K];return te===void 0&&(te=new Da,M[K]=te),te.getGripSpace()},this.getHand=function(K){let te=M[K];return te===void 0&&(te=new Da,M[K]=te),te.getHandSpace()};function F(K){const te=v.indexOf(K.inputSource);if(te===-1)return;const me=M[te];me!==void 0&&(me.update(K.inputSource,K.frame,c||a),me.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",G);for(let K=0;K<M.length;K++){const te=v[K];te!==null&&(v[K]=null,M[K].disconnect(te))}L=null,N=null,_.reset(),e.setRenderTarget(p),f=null,u=null,d=null,i=null,y=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",H),i.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let me=null,ae=null,Ce=null;g.depth&&(Ce=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=g.stencil?rs:Qi,ae=g.stencil?ss:Ei);const Pe={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(Pe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Tn(u.textureWidth,u.textureHeight,{format:pn,type:jn,depthTexture:new ch(u.textureWidth,u.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const me={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Tn(f.framebufferWidth,f.framebufferHeight,{format:pn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ue.setContext(i),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(K){for(let te=0;te<K.removed.length;te++){const me=K.removed[te],ae=v.indexOf(me);ae>=0&&(v[ae]=null,M[ae].disconnect(me))}for(let te=0;te<K.added.length;te++){const me=K.added[te];let ae=v.indexOf(me);if(ae===-1){for(let Pe=0;Pe<M.length;Pe++)if(Pe>=v.length){v.push(me),ae=Pe;break}else if(v[Pe]===null){v[Pe]=me,ae=Pe;break}if(ae===-1)break}const Ce=M[ae];Ce&&Ce.connect(me)}}const I=new C,Y=new C;function W(K,te,me){I.setFromMatrixPosition(te.matrixWorld),Y.setFromMatrixPosition(me.matrixWorld);const ae=I.distanceTo(Y),Ce=te.projectionMatrix.elements,Pe=me.projectionMatrix.elements,Ne=Ce[14]/(Ce[10]-1),Xe=Ce[14]/(Ce[10]+1),Oe=(Ce[9]+1)/Ce[5],at=(Ce[9]-1)/Ce[5],D=(Ce[8]-1)/Ce[0],qt=(Pe[8]+1)/Pe[0],je=Ne*D,Ye=Ne*qt,Le=ae/(-D+qt),ft=Le*-D;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ft),K.translateZ(Le),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ce[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Re=Ne+Le,P=Xe+Le,b=je-ft,z=Ye+(ae-ft),Z=Oe*Xe/P*Re,Q=at*Xe/P*Re;K.projectionMatrix.makePerspective(b,z,Z,Q,Re,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ne(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let te=K.near,me=K.far;_.texture!==null&&(_.depthNear>0&&(te=_.depthNear),_.depthFar>0&&(me=_.depthFar)),x.near=R.near=A.near=te,x.far=R.far=A.far=me,(L!==x.near||N!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,N=x.far),A.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,x.layers.mask=A.layers.mask|R.layers.mask;const ae=K.parent,Ce=x.cameras;ne(x,ae);for(let Pe=0;Pe<Ce.length;Pe++)ne(Ce[Pe],ae);Ce.length===2?W(x,A,R):x.projectionMatrix.copy(A.projectionMatrix),se(K,x,ae)};function se(K,te,me){me===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=as*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let pe=null;function Ee(K,te){if(h=te.getViewerPose(c||a),m=te,h!==null){const me=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ae=!1;me.length!==x.cameras.length&&(x.cameras.length=0,ae=!0);for(let Pe=0;Pe<me.length;Pe++){const Ne=me[Pe];let Xe=null;if(f!==null)Xe=f.getViewport(Ne);else{const at=d.getViewSubImage(u,Ne);Xe=at.viewport,Pe===0&&(e.setRenderTargetTextures(y,at.colorTexture,u.ignoreDepthValues?void 0:at.depthStencilTexture),e.setRenderTarget(y))}let Oe=S[Pe];Oe===void 0&&(Oe=new Zt,Oe.layers.enable(Pe),Oe.viewport=new lt,S[Pe]=Oe),Oe.matrix.fromArray(Ne.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ne.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Pe===0&&(x.matrix.copy(Oe.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ae===!0&&x.cameras.push(Oe)}const Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Pe=d.getDepthInformation(me[0]);Pe&&Pe.isValid&&Pe.texture&&_.init(e,Pe,i.renderState)}}for(let me=0;me<M.length;me++){const ae=v[me],Ce=M[me];ae!==null&&Ce!==void 0&&Ce.update(ae,te,c||a)}pe&&pe(K,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}const Ue=new ph;Ue.setAnimationLoop(Ee),this.setAnimationLoop=function(K){pe=K},this.dispose=function(){}}}const yi=new En,E0=new Be;function A0(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,sh(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),M=y.envMap,v=y.envMapRotation;M&&(g.envMap.value=M,yi.copy(v),yi.x*=-1,yi.y*=-1,yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),g.envMapRotation.value.setFromMatrix4(E0.makeRotationFromEuler(yi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function R0(r,e,t,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const v=M.program;n.uniformBlockBinding(y,v)}function c(y,M){let v=i[y.id];v===void 0&&(m(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",g));const T=M.program;n.updateUBOMapping(y,T);const E=e.render.frame;s[y.id]!==E&&(u(y),s[y.id]=E)}function h(y){const M=d();y.__bindingPointIndex=M;const v=r.createBuffer(),T=y.__size,E=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,T,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,v),v}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const M=i[y.id],v=y.uniforms,T=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let E=0,A=v.length;E<A;E++){const R=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,x=R.length;S<x;S++){const L=R[S];if(f(L,E,S,T)===!0){const N=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let H=0;for(let G=0;G<F.length;G++){const I=F[G],Y=_(I);typeof I=="number"||typeof I=="boolean"?(L.__data[0]=I,r.bufferSubData(r.UNIFORM_BUFFER,N+H,L.__data)):I.isMatrix3?(L.__data[0]=I.elements[0],L.__data[1]=I.elements[1],L.__data[2]=I.elements[2],L.__data[3]=0,L.__data[4]=I.elements[3],L.__data[5]=I.elements[4],L.__data[6]=I.elements[5],L.__data[7]=0,L.__data[8]=I.elements[6],L.__data[9]=I.elements[7],L.__data[10]=I.elements[8],L.__data[11]=0):(I.toArray(L.__data,H),H+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,M,v,T){const E=y.value,A=M+"_"+v;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{const R=T[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return T[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(y){const M=y.uniforms;let v=0;const T=16;for(let A=0,R=M.length;A<R;A++){const S=Array.isArray(M[A])?M[A]:[M[A]];for(let x=0,L=S.length;x<L;x++){const N=S[x],F=Array.isArray(N.value)?N.value:[N.value];for(let H=0,G=F.length;H<G;H++){const I=F[H],Y=_(I),W=v%T,ne=W%Y.boundary,se=W+ne;v+=ne,se!==0&&T-se<Y.storage&&(v+=T-se),N.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=Y.storage}}}const E=v%T;return E>0&&(v+=T-E),y.__size=v,y.__cache={},this}function _(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function g(y){const M=y.target;M.removeEventListener("dispose",g);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const y in i)r.deleteBuffer(i[y]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}class C0{constructor(e={}){const{canvas:t=Rd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=hi,this.toneMappingExposure=1;const v=this;let T=!1,E=0,A=0,R=null,S=-1,x=null;const L=new lt,N=new lt;let F=null;const H=new Me(0);let G=0,I=t.width,Y=t.height,W=1,ne=null,se=null;const pe=new lt(0,0,I,Y),Ee=new lt(0,0,I,Y);let Ue=!1;const K=new qo;let te=!1,me=!1;this.transmissionResolutionScale=1;const ae=new Be,Ce=new Be,Pe=new C,Ne=new lt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function at(){return R===null?W:1}let D=n;function qt(w,O){return t.getContext(w,O)}try{const w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Io}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",de,!1),D===null){const O="webgl2";if(D=qt(O,w),D===null)throw qt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let je,Ye,Le,ft,Re,P,b,z,Z,Q,j,Te,he,ve,Je,ee,ge,De,ke,_e,$e,Ve,ot,U;function oe(){je=new km(D),je.init(),Ve=new M0(D,je),Ye=new Dm(D,je,e,Ve),Le=new v0(D,je),Ye.reverseDepthBuffer&&u&&Le.buffers.depth.setReversed(!0),ft=new zm(D),Re=new r0,P=new y0(D,je,Le,Re,Ye,Ve,ft),b=new Um(v),z=new Om(v),Z=new Ku(D),ot=new Pm(D,Z),Q=new Bm(D,Z,ft,ot),j=new Vm(D,Q,Z,ft),ke=new Gm(D,Ye,P),ee=new Im(Re),Te=new s0(v,b,z,je,Ye,ot,ee),he=new A0(v,Re),ve=new o0,Je=new f0(je),De=new Cm(v,b,z,Le,j,f,l),ge=new g0(v,j,Ye),U=new R0(D,ft,Ye,Le),_e=new Lm(D,je,ft),$e=new Hm(D,je,ft),ft.programs=Te.programs,v.capabilities=Ye,v.extensions=je,v.properties=Re,v.renderLists=ve,v.shadowMap=ge,v.state=Le,v.info=ft}oe();const q=new T0(v,D);this.xr=q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=je.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=je.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(I,Y,!1))},this.getSize=function(w){return w.set(I,Y)},this.setSize=function(w,O,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=w,Y=O,t.width=Math.floor(w*W),t.height=Math.floor(O*W),V===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(I*W,Y*W).floor()},this.setDrawingBufferSize=function(w,O,V){I=w,Y=O,W=V,t.width=Math.floor(w*V),t.height=Math.floor(O*V),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(pe)},this.setViewport=function(w,O,V,X){w.isVector4?pe.set(w.x,w.y,w.z,w.w):pe.set(w,O,V,X),Le.viewport(L.copy(pe).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Ee)},this.setScissor=function(w,O,V,X){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,O,V,X),Le.scissor(N.copy(Ee).multiplyScalar(W).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(w){Le.setScissorTest(Ue=w)},this.setOpaqueSort=function(w){ne=w},this.setTransparentSort=function(w){se=w},this.getClearColor=function(w){return w.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(w=!0,O=!0,V=!0){let X=0;if(w){let k=!1;if(R!==null){const J=R.texture.format;k=J===Ho||J===Bo||J===ko}if(k){const J=R.texture.type,fe=J===jn||J===Ei||J===Bs||J===ss||J===No||J===Fo,ye=De.getClearColor(),Se=De.getClearAlpha(),ze=ye.r,Ge=ye.g,Ie=ye.b;fe?(m[0]=ze,m[1]=Ge,m[2]=Ie,m[3]=Se,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=ze,_[1]=Ge,_[2]=Ie,_[3]=Se,D.clearBufferiv(D.COLOR,0,_))}else X|=D.COLOR_BUFFER_BIT}O&&(X|=D.DEPTH_BUFFER_BIT),V&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",de,!1),De.dispose(),ve.dispose(),Je.dispose(),Re.dispose(),b.dispose(),z.dispose(),j.dispose(),ot.dispose(),U.dispose(),Te.dispose(),q.dispose(),q.removeEventListener("sessionstart",ct),q.removeEventListener("sessionend",it),At.stop()};function $(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=ft.autoReset,O=ge.enabled,V=ge.autoUpdate,X=ge.needsUpdate,k=ge.type;oe(),ft.autoReset=w,ge.enabled=O,ge.autoUpdate=V,ge.needsUpdate=X,ge.type=k}function de(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function He(w){const O=w.target;O.removeEventListener("dispose",He),St(O)}function St(w){Rt(w),Re.remove(w)}function Rt(w){const O=Re.get(w).programs;O!==void 0&&(O.forEach(function(V){Te.releaseProgram(V)}),w.isShaderMaterial&&Te.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,V,X,k,J){O===null&&(O=Xe);const fe=k.isMesh&&k.matrixWorld.determinant()<0,ye=$s(w,O,V,X,k);Le.setMaterial(X,fe);let Se=V.index,ze=1;if(X.wireframe===!0){if(Se=Q.getWireframeAttribute(V),Se===void 0)return;ze=2}const Ge=V.drawRange,Ie=V.attributes.position;let st=Ge.start*ze,ht=(Ge.start+Ge.count)*ze;J!==null&&(st=Math.max(st,J.start*ze),ht=Math.min(ht,(J.start+J.count)*ze)),Se!==null?(st=Math.max(st,0),ht=Math.min(ht,Se.count)):Ie!=null&&(st=Math.max(st,0),ht=Math.min(ht,Ie.count));const Ct=ht-st;if(Ct<0||Ct===1/0)return;ot.setup(k,X,ye,V,Se);let Tt,rt=_e;if(Se!==null&&(Tt=Z.get(Se),rt=$e,rt.setIndex(Tt)),k.isMesh)X.wireframe===!0?(Le.setLineWidth(X.wireframeLinewidth*at()),rt.setMode(D.LINES)):rt.setMode(D.TRIANGLES);else if(k.isLine){let Fe=X.linewidth;Fe===void 0&&(Fe=1),Le.setLineWidth(Fe*at()),k.isLineSegments?rt.setMode(D.LINES):k.isLineLoop?rt.setMode(D.LINE_LOOP):rt.setMode(D.LINE_STRIP)}else k.isPoints?rt.setMode(D.POINTS):k.isSprite&&rt.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)rt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))rt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Fe=k._multiDrawStarts,kt=k._multiDrawCounts,dt=k._multiDrawCount,mn=Se?Z.get(Se).bytesPerElement:1,Ci=Re.get(X).currentProgram.getUniforms();for(let rn=0;rn<dt;rn++)Ci.setValue(D,"_gl_DrawID",rn),rt.render(Fe[rn]/mn,kt[rn])}else if(k.isInstancedMesh)rt.renderInstances(st,Ct,k.count);else if(V.isInstancedBufferGeometry){const Fe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,kt=Math.min(V.instanceCount,Fe);rt.renderInstances(st,Ct,kt)}else rt.render(st,Ct)};function ie(w,O,V){w.transparent===!0&&w.side===wt&&w.forceSinglePass===!1?(w.side=Xt,w.needsUpdate=!0,ui(w,O,V),w.side=Kn,w.needsUpdate=!0,ui(w,O,V),w.side=wt):ui(w,O,V)}this.compile=function(w,O,V=null){V===null&&(V=w),p=Je.get(V),p.init(O),M.push(p),V.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==V&&w.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const X=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const J=k.material;if(J)if(Array.isArray(J))for(let fe=0;fe<J.length;fe++){const ye=J[fe];ie(ye,V,k),X.add(ye)}else ie(J,V,k),X.add(J)}),M.pop(),p=null,X},this.compileAsync=function(w,O,V=null){const X=this.compile(w,O,V);return new Promise(k=>{function J(){if(X.forEach(function(fe){Re.get(fe).currentProgram.isReady()&&X.delete(fe)}),X.size===0){k(w);return}setTimeout(J,10)}je.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let le=null;function Ae(w){le&&le(w)}function ct(){At.stop()}function it(){At.start()}const At=new ph;At.setAnimationLoop(Ae),typeof self<"u"&&At.setContext(self),this.setAnimationLoop=function(w){le=w,q.setAnimationLoop(w),w===null?At.stop():At.start()},q.addEventListener("sessionstart",ct),q.addEventListener("sessionend",it),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,O,R),p=Je.get(w,M.length),p.init(O),M.push(p),Ce.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),K.setFromProjectionMatrix(Ce),me=this.localClippingEnabled,te=ee.init(this.clippingPlanes,me),g=ve.get(w,y.length),g.init(),y.push(g),q.enabled===!0&&q.isPresenting===!0){const J=v.xr.getDepthSensingMesh();J!==null&&cn(J,O,-1/0,v.sortObjects)}cn(w,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ne,se),Oe=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Oe&&De.addToRenderList(g,w),this.info.render.frame++,te===!0&&ee.beginShadows();const V=p.state.shadowsArray;ge.render(V,w,O),te===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,k=g.transmissive;if(p.setupLights(),O.isArrayCamera){const J=O.cameras;if(k.length>0)for(let fe=0,ye=J.length;fe<ye;fe++){const Se=J[fe];Ri(X,k,w,Se)}Oe&&De.render(w);for(let fe=0,ye=J.length;fe<ye;fe++){const Se=J[fe];ms(g,w,Se,Se.viewport)}}else k.length>0&&Ri(X,k,w,O),Oe&&De.render(w),ms(g,w,O);R!==null&&A===0&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(v,w,O),ot.resetDefaultState(),S=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],te===!0&&ee.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function cn(w,O,V,X){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){X&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);const fe=j.update(w),ye=w.material;ye.visible&&g.push(w,fe,ye,V,Ne.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){const fe=j.update(w),ye=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ne.copy(fe.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)),Array.isArray(ye)){const Se=fe.groups;for(let ze=0,Ge=Se.length;ze<Ge;ze++){const Ie=Se[ze],st=ye[Ie.materialIndex];st&&st.visible&&g.push(w,fe,st,V,Ne.z,Ie)}}else ye.visible&&g.push(w,fe,ye,V,Ne.z,null)}}const J=w.children;for(let fe=0,ye=J.length;fe<ye;fe++)cn(J[fe],O,V,X)}function ms(w,O,V,X){const k=w.opaque,J=w.transmissive,fe=w.transparent;p.setupLightsView(V),te===!0&&ee.setGlobalState(v.clippingPlanes,V),X&&Le.viewport(L.copy(X)),k.length>0&&$n(k,O,V),J.length>0&&$n(J,O,V),fe.length>0&&$n(fe,O,V),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function Ri(w,O,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Tn(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?ln:jn,minFilter:Cn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const J=p.state.transmissionRenderTarget[X.id],fe=X.viewport||L;J.setSize(fe.z*v.transmissionResolutionScale,fe.w*v.transmissionResolutionScale);const ye=v.getRenderTarget();v.setRenderTarget(J),v.getClearColor(H),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Oe&&De.render(V);const Se=v.toneMapping;v.toneMapping=hi;const ze=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),te===!0&&ee.setGlobalState(v.clippingPlanes,X),$n(w,V,X),P.updateMultisampleRenderTarget(J),P.updateRenderTargetMipmap(J),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ie=0,st=O.length;Ie<st;Ie++){const ht=O[Ie],Ct=ht.object,Tt=ht.geometry,rt=ht.material,Fe=ht.group;if(rt.side===wt&&Ct.layers.test(X.layers)){const kt=rt.side;rt.side=Xt,rt.needsUpdate=!0,gs(Ct,V,X,Tt,rt,Fe),rt.side=kt,rt.needsUpdate=!0,Ge=!0}}Ge===!0&&(P.updateMultisampleRenderTarget(J),P.updateRenderTargetMipmap(J))}v.setRenderTarget(ye),v.setClearColor(H,G),ze!==void 0&&(X.viewport=ze),v.toneMapping=Se}function $n(w,O,V){const X=O.isScene===!0?O.overrideMaterial:null;for(let k=0,J=w.length;k<J;k++){const fe=w[k],ye=fe.object,Se=fe.geometry,ze=X===null?fe.material:X,Ge=fe.group;ye.layers.test(V.layers)&&gs(ye,O,V,Se,ze,Ge)}}function gs(w,O,V,X,k,J){w.onBeforeRender(v,O,V,X,k,J),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(v,O,V,X,w,J),k.transparent===!0&&k.side===wt&&k.forceSinglePass===!1?(k.side=Xt,k.needsUpdate=!0,v.renderBufferDirect(V,O,X,k,w,J),k.side=Kn,k.needsUpdate=!0,v.renderBufferDirect(V,O,X,k,w,J),k.side=wt):v.renderBufferDirect(V,O,X,k,w,J),w.onAfterRender(v,O,V,X,k,J)}function ui(w,O,V){O.isScene!==!0&&(O=Xe);const X=Re.get(w),k=p.state.lights,J=p.state.shadowsArray,fe=k.state.version,ye=Te.getParameters(w,k.state,J,O,V),Se=Te.getProgramCacheKey(ye);let ze=X.programs;X.environment=w.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(w.isMeshStandardMaterial?z:b).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",He),ze=new Map,X.programs=ze);let Ge=ze.get(Se);if(Ge!==void 0){if(X.currentProgram===Ge&&X.lightsStateVersion===fe)return _s(w,ye),Ge}else ye.uniforms=Te.getUniforms(w),w.onBeforeCompile(ye,v),Ge=Te.acquireProgram(ye,Se),ze.set(Se,Ge),X.uniforms=ye.uniforms;const Ie=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=ee.uniform),_s(w,ye),X.needsLights=Qs(w),X.lightsStateVersion=fe,X.needsLights&&(Ie.ambientLightColor.value=k.state.ambient,Ie.lightProbe.value=k.state.probe,Ie.directionalLights.value=k.state.directional,Ie.directionalLightShadows.value=k.state.directionalShadow,Ie.spotLights.value=k.state.spot,Ie.spotLightShadows.value=k.state.spotShadow,Ie.rectAreaLights.value=k.state.rectArea,Ie.ltc_1.value=k.state.rectAreaLTC1,Ie.ltc_2.value=k.state.rectAreaLTC2,Ie.pointLights.value=k.state.point,Ie.pointLightShadows.value=k.state.pointShadow,Ie.hemisphereLights.value=k.state.hemi,Ie.directionalShadowMap.value=k.state.directionalShadowMap,Ie.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ie.spotShadowMap.value=k.state.spotShadowMap,Ie.spotLightMatrix.value=k.state.spotLightMatrix,Ie.spotLightMap.value=k.state.spotLightMap,Ie.pointShadowMap.value=k.state.pointShadowMap,Ie.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Ge,X.uniformsList=null,Ge}function Ys(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=Fr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function _s(w,O){const V=Re.get(w);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function $s(w,O,V,X,k){O.isScene!==!0&&(O=Xe),P.resetTextureUnits();const J=O.fog,fe=X.isMeshStandardMaterial?O.environment:null,ye=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ht,Se=(X.isMeshStandardMaterial?z:b).get(X.envMap||fe),ze=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ge=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ie=!!V.morphAttributes.position,st=!!V.morphAttributes.normal,ht=!!V.morphAttributes.color;let Ct=hi;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ct=v.toneMapping);const Tt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,rt=Tt!==void 0?Tt.length:0,Fe=Re.get(X),kt=p.state.lights;if(te===!0&&(me===!0||w!==x)){const Kt=w===x&&X.id===S;ee.setState(X,w,Kt)}let dt=!1;X.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==kt.state.version||Fe.outputColorSpace!==ye||k.isBatchedMesh&&Fe.batching===!1||!k.isBatchedMesh&&Fe.batching===!0||k.isBatchedMesh&&Fe.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Fe.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Fe.instancing===!1||!k.isInstancedMesh&&Fe.instancing===!0||k.isSkinnedMesh&&Fe.skinning===!1||!k.isSkinnedMesh&&Fe.skinning===!0||k.isInstancedMesh&&Fe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Fe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Fe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Fe.instancingMorph===!1&&k.morphTexture!==null||Fe.envMap!==Se||X.fog===!0&&Fe.fog!==J||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ee.numPlanes||Fe.numIntersection!==ee.numIntersection)||Fe.vertexAlphas!==ze||Fe.vertexTangents!==Ge||Fe.morphTargets!==Ie||Fe.morphNormals!==st||Fe.morphColors!==ht||Fe.toneMapping!==Ct||Fe.morphTargetsCount!==rt)&&(dt=!0):(dt=!0,Fe.__version=X.version);let mn=Fe.currentProgram;dt===!0&&(mn=ui(X,O,k));let Ci=!1,rn=!1,Ms=!1;const bt=mn.getUniforms(),hn=Fe.uniforms;if(Le.useProgram(mn.program)&&(Ci=!0,rn=!0,Ms=!0),X.id!==S&&(S=X.id,rn=!0),Ci||x!==w){Le.buffers.depth.getReversed()?(ae.copy(w.projectionMatrix),Pd(ae),Ld(ae),bt.setValue(D,"projectionMatrix",ae)):bt.setValue(D,"projectionMatrix",w.projectionMatrix),bt.setValue(D,"viewMatrix",w.matrixWorldInverse);const Jt=bt.map.cameraPosition;Jt!==void 0&&Jt.setValue(D,Pe.setFromMatrixPosition(w.matrixWorld)),Ye.logarithmicDepthBuffer&&bt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&bt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,rn=!0,Ms=!0)}if(k.isSkinnedMesh){bt.setOptional(D,k,"bindMatrix"),bt.setOptional(D,k,"bindMatrixInverse");const Kt=k.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),bt.setValue(D,"boneTexture",Kt.boneTexture,P))}k.isBatchedMesh&&(bt.setOptional(D,k,"batchingTexture"),bt.setValue(D,"batchingTexture",k._matricesTexture,P),bt.setOptional(D,k,"batchingIdTexture"),bt.setValue(D,"batchingIdTexture",k._indirectTexture,P),bt.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&bt.setValue(D,"batchingColorTexture",k._colorsTexture,P));const dn=V.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&ke.update(k,V,mn),(rn||Fe.receiveShadow!==k.receiveShadow)&&(Fe.receiveShadow=k.receiveShadow,bt.setValue(D,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(hn.envMap.value=Se,hn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(hn.envMapIntensity.value=O.environmentIntensity),rn&&(bt.setValue(D,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&Zs(hn,Ms),J&&X.fog===!0&&he.refreshFogUniforms(hn,J),he.refreshMaterialUniforms(hn,X,W,Y,p.state.transmissionRenderTarget[w.id]),Fr.upload(D,Ys(Fe),hn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Fr.upload(D,Ys(Fe),hn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&bt.setValue(D,"center",k.center),bt.setValue(D,"modelViewMatrix",k.modelViewMatrix),bt.setValue(D,"normalMatrix",k.normalMatrix),bt.setValue(D,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Kt=X.uniformsGroups;for(let Jt=0,Jr=Kt.length;Jt<Jr;Jt++){const fi=Kt[Jt];U.update(fi,mn),U.bind(fi,mn)}}return mn}function Zs(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Qs(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,O,V){Re.get(w.texture).__webglTexture=O,Re.get(w.depthTexture).__webglTexture=V;const X=Re.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){const V=Re.get(w);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0};const Js=D.createFramebuffer();this.setRenderTarget=function(w,O=0,V=0){R=w,E=O,A=V;let X=!0,k=null,J=!1,fe=!1;if(w){const Se=Re.get(w);if(Se.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Se.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(Se.__hasExternalTextures)P.rebindTextures(w,Re.get(w.texture).__webglTexture,Re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ie=w.depthTexture;if(Se.__boundDepthTexture!==Ie){if(Ie!==null&&Re.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}const ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(fe=!0);const Ge=Re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?k=Ge[O][V]:k=Ge[O],J=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?k=Re.get(w).__webglMultisampledFramebuffer:Array.isArray(Ge)?k=Ge[V]:k=Ge,L.copy(w.viewport),N.copy(w.scissor),F=w.scissorTest}else L.copy(pe).multiplyScalar(W).floor(),N.copy(Ee).multiplyScalar(W).floor(),F=Ue;if(V!==0&&(k=Js),Le.bindFramebuffer(D.FRAMEBUFFER,k)&&X&&Le.drawBuffers(w,k),Le.viewport(L),Le.scissor(N),Le.setScissorTest(F),J){const Se=Re.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,V)}else if(fe){const Se=Re.get(w.texture),ze=O;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.__webglTexture,V,ze)}else if(w!==null&&V!==0){const Se=Re.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(w,O,V,X,k,J,fe){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(ye=ye[fe]),ye){Le.bindFramebuffer(D.FRAMEBUFFER,ye);try{const Se=w.texture,ze=Se.format,Ge=Se.type;if(!Ye.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-X&&V>=0&&V<=w.height-k&&D.readPixels(O,V,X,k,Ve.convert(ze),Ve.convert(Ge),J)}finally{const Se=R!==null?Re.get(R).__webglFramebuffer:null;Le.bindFramebuffer(D.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(w,O,V,X,k,J,fe){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(ye=ye[fe]),ye){const Se=w.texture,ze=Se.format,Ge=Se.type;if(!Ye.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-X&&V>=0&&V<=w.height-k){Le.bindFramebuffer(D.FRAMEBUFFER,ye);const Ie=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ie),D.bufferData(D.PIXEL_PACK_BUFFER,J.byteLength,D.STREAM_READ),D.readPixels(O,V,X,k,Ve.convert(ze),Ve.convert(Ge),0);const st=R!==null?Re.get(R).__webglFramebuffer:null;Le.bindFramebuffer(D.FRAMEBUFFER,st);const ht=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Cd(D,ht,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ie),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,J),D.deleteBuffer(Ie),D.deleteSync(ht),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,V=0){w.isTexture!==!0&&(Ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-V),k=Math.floor(w.image.width*X),J=Math.floor(w.image.height*X),fe=O!==null?O.x:0,ye=O!==null?O.y:0;P.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,fe,ye,k,J),Le.unbindTexture()};const vs=D.createFramebuffer(),ys=D.createFramebuffer();this.copyTextureToTexture=function(w,O,V=null,X=null,k=0,J=null){w.isTexture!==!0&&(Ki("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],O=arguments[2],J=arguments[3]||0,V=null),J===null&&(k!==0?(Ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=k,k=0):J=0);let fe,ye,Se,ze,Ge,Ie,st,ht,Ct;const Tt=w.isCompressedTexture?w.mipmaps[J]:w.image;if(V!==null)fe=V.max.x-V.min.x,ye=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,ze=V.min.x,Ge=V.min.y,Ie=V.isBox3?V.min.z:0;else{const dn=Math.pow(2,-k);fe=Math.floor(Tt.width*dn),ye=Math.floor(Tt.height*dn),w.isDataArrayTexture?Se=Tt.depth:w.isData3DTexture?Se=Math.floor(Tt.depth*dn):Se=1,ze=0,Ge=0,Ie=0}X!==null?(st=X.x,ht=X.y,Ct=X.z):(st=0,ht=0,Ct=0);const rt=Ve.convert(O.format),Fe=Ve.convert(O.type);let kt;O.isData3DTexture?(P.setTexture3D(O,0),kt=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),kt=D.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),kt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const dt=D.getParameter(D.UNPACK_ROW_LENGTH),mn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ci=D.getParameter(D.UNPACK_SKIP_PIXELS),rn=D.getParameter(D.UNPACK_SKIP_ROWS),Ms=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Tt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ge),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ie);const bt=w.isDataArrayTexture||w.isData3DTexture,hn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){const dn=Re.get(w),Kt=Re.get(O),Jt=Re.get(dn.__renderTarget),Jr=Re.get(Kt.__renderTarget);Le.bindFramebuffer(D.READ_FRAMEBUFFER,Jt.__webglFramebuffer),Le.bindFramebuffer(D.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let fi=0;fi<Se;fi++)bt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(w).__webglTexture,k,Ie+fi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(O).__webglTexture,J,Ct+fi)),D.blitFramebuffer(ze,Ge,fe,ye,st,ht,fe,ye,D.DEPTH_BUFFER_BIT,D.NEAREST);Le.bindFramebuffer(D.READ_FRAMEBUFFER,null),Le.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||Re.has(w)){const dn=Re.get(w),Kt=Re.get(O);Le.bindFramebuffer(D.READ_FRAMEBUFFER,vs),Le.bindFramebuffer(D.DRAW_FRAMEBUFFER,ys);for(let Jt=0;Jt<Se;Jt++)bt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dn.__webglTexture,k,Ie+Jt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dn.__webglTexture,k),hn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Kt.__webglTexture,J,Ct+Jt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Kt.__webglTexture,J),k!==0?D.blitFramebuffer(ze,Ge,fe,ye,st,ht,fe,ye,D.COLOR_BUFFER_BIT,D.NEAREST):hn?D.copyTexSubImage3D(kt,J,st,ht,Ct+Jt,ze,Ge,fe,ye):D.copyTexSubImage2D(kt,J,st,ht,ze,Ge,fe,ye);Le.bindFramebuffer(D.READ_FRAMEBUFFER,null),Le.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else hn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(kt,J,st,ht,Ct,fe,ye,Se,rt,Fe,Tt.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(kt,J,st,ht,Ct,fe,ye,Se,rt,Tt.data):D.texSubImage3D(kt,J,st,ht,Ct,fe,ye,Se,rt,Fe,Tt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,J,st,ht,fe,ye,rt,Fe,Tt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,J,st,ht,Tt.width,Tt.height,rt,Tt.data):D.texSubImage2D(D.TEXTURE_2D,J,st,ht,fe,ye,rt,Fe,Tt);D.pixelStorei(D.UNPACK_ROW_LENGTH,dt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ci),D.pixelStorei(D.UNPACK_SKIP_ROWS,rn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ms),J===0&&O.generateMipmaps&&D.generateMipmap(kt),Le.unbindTexture()},this.copyTextureToTexture3D=function(w,O,V=null,X=null,k=0){return w.isTexture!==!0&&(Ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,X=arguments[1]||null,w=arguments[2],O=arguments[3],k=arguments[4]||0),Ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,V,X,k)},this.initRenderTarget=function(w){Re.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),Le.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,Le.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}const yh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class js{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const P0=new Zr(-1,1,1,-1,0,1);class L0 extends Mt{constructor(){super(),this.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ut([0,2,0,0,2,0],2))}}const D0=new L0;class Mh{constructor(e){this._mesh=new B(D0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,P0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class I0 extends js{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Gr.clone(e.uniforms),this.material=new Wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Mh(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class yc extends js{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class U0 extends js{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class N0{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new we);this._width=n.width,this._height=n.height,t=new Tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ln}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new I0(yh),this.copyPass.material.blending=Xn,this.clock=new Nu}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}yc!==void 0&&(a instanceof yc?n=!0:a instanceof U0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class F0 extends js{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Me}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const O0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ds extends js{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new Me(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Tn(s,a,{type:ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Tn(s,a,{type:ln});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Tn(s,a,{type:ln});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=O0;this.highPassUniforms=Gr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new we(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=yh;this.copyUniforms=Gr.clone(h.uniforms),this.blendMaterial=new Wt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ti,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Me,this.oldClearAlpha=1,this.basic=new yt,this.fsQuad=new Mh(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new we(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Wt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ds.BlurDirectionX=new we(1,0);ds.BlurDirectionY=new we(0,1);const k0=JSON.parse('[{"id":"veyra_w16","name":"Veyra W16 Velocity","brand":"VEYRA","archetype":"hyper_curve","subtitle":"Quad-Turbo W16 AWD","priceCredits":0,"drivetrain":"AWD","isElectric":false,"massKg":1960,"gears":7,"gearRatios":[3.18,2.26,1.68,1.29,1.06,0.88,0.72],"finalDrive":3.45,"topSpeedKmh":438,"idleRpm":950,"redlineRpm":7100,"maxRpm":7600,"dragCoefficient":0.28,"frontalArea":2.08,"downforceFactor":1.45,"gripMu":1.42,"brakeForceN":29000,"wheelRadius":0.355,"wheelbase":2.71,"trackWidth":1.72,"cgHeight":0.44,"torqueCurve":[{"rpm":950,"torque":780},{"rpm":2000,"torque":1280},{"rpm":3500,"torque":1580},{"rpm":5500,"torque":1580},{"rpm":6800,"torque":1440},{"rpm":7600,"torque":1140}],"dimensions":{"length":4.8,"width":2.04,"height":1.21},"audioProfile":"v12_scream","defaultColor":"#1759d6","defaultCaliper":"#f2b705","defaultWheelTint":"#1b2028","defaultFinish":"metallic","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R","Exhaust_L2","Exhaust_R2"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":98,"acceleration":96,"handling":90,"braking":94}},{"id":"korsara_v12","name":"Korsara V12 Stradale","brand":"KORSARA","archetype":"wedge_v12","subtitle":"V12 Hybrid Stealth AWD","priceCredits":0,"drivetrain":"AWD","isElectric":false,"massKg":1765,"gears":8,"gearRatios":[3.52,2.48,1.88,1.48,1.2,0.99,0.84,0.72],"finalDrive":3.55,"topSpeedKmh":368,"idleRpm":1150,"redlineRpm":9250,"maxRpm":9800,"dragCoefficient":0.25,"frontalArea":2.02,"downforceFactor":1.64,"gripMu":1.46,"brakeForceN":28400,"wheelRadius":0.35,"wheelbase":2.78,"trackWidth":1.72,"cgHeight":0.41,"torqueCurve":[{"rpm":1150,"torque":490},{"rpm":3200,"torque":760},{"rpm":5500,"torque":920},{"rpm":7200,"torque":990},{"rpm":8500,"torque":960},{"rpm":9250,"torque":890},{"rpm":9800,"torque":710}],"dimensions":{"length":4.92,"width":2.04,"height":1.16},"audioProfile":"v12_scream","defaultColor":"#ff5a14","defaultCaliper":"#f2b705","defaultWheelTint":"#181a1f","defaultFinish":"pearlescent","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":93,"acceleration":95,"handling":94,"braking":94}},{"id":"kuroha_gt","name":"Kuroha R35 Spec-V","brand":"KUROHA","archetype":"jdm_coupe","subtitle":"Twin-Turbo Street GT AWD","priceCredits":0,"drivetrain":"AWD","isElectric":false,"massKg":1680,"gears":6,"gearRatios":[3.85,2.52,1.82,1.38,1.09,0.86],"finalDrive":3.7,"topSpeedKmh":332,"idleRpm":950,"redlineRpm":7400,"maxRpm":8000,"dragCoefficient":0.27,"frontalArea":2.12,"downforceFactor":1.38,"gripMu":1.48,"brakeForceN":27200,"wheelRadius":0.34,"wheelbase":2.74,"trackWidth":1.66,"cgHeight":0.45,"torqueCurve":[{"rpm":950,"torque":390},{"rpm":2800,"torque":690},{"rpm":4800,"torque":820},{"rpm":6400,"torque":810},{"rpm":8000,"torque":650}],"dimensions":{"length":4.7,"width":1.94,"height":1.34},"audioProfile":"jdm_turbo","defaultColor":"#d92828","defaultCaliper":"#f2b705","defaultWheelTint":"#2c3442","defaultFinish":"metallic","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":86,"acceleration":91,"handling":96,"braking":92}},{"id":"tempesta_v10","name":"Tempesta V10 Corsa","brand":"TEMPESTA","archetype":"track_gt","subtitle":"V10 Track Aero RWD","priceCredits":2500,"drivetrain":"RWD","isElectric":false,"massKg":1345,"gears":7,"gearRatios":[3.7,2.55,1.9,1.48,1.19,0.98,0.82],"finalDrive":3.68,"topSpeedKmh":348,"idleRpm":1300,"redlineRpm":8800,"maxRpm":9400,"dragCoefficient":0.28,"frontalArea":1.96,"downforceFactor":2.22,"gripMu":1.56,"brakeForceN":31000,"wheelRadius":0.34,"wheelbase":2.62,"trackWidth":1.68,"cgHeight":0.39,"torqueCurve":[{"rpm":1300,"torque":380},{"rpm":3200,"torque":550},{"rpm":5500,"torque":710},{"rpm":7200,"torque":765},{"rpm":8400,"torque":740},{"rpm":9400,"torque":590}],"dimensions":{"length":4.56,"width":1.96,"height":1.19},"audioProfile":"track_aero","defaultColor":"#24c45c","defaultCaliper":"#ff6b22","defaultWheelTint":"#18191e","defaultFinish":"metallic","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":90,"acceleration":94,"handling":100,"braking":100}},{"id":"voltara_ev","name":"Voltara Ion-X","brand":"VOLTARA","archetype":"hyper_curve","subtitle":"Quad-Motor Hyper EV AWD","priceCredits":4500,"drivetrain":"AWD","isElectric":true,"massKg":1950,"gears":2,"gearRatios":[1.85,0.96],"finalDrive":4.6,"topSpeedKmh":402,"idleRpm":0,"redlineRpm":16500,"maxRpm":18000,"dragCoefficient":0.22,"frontalArea":2.04,"downforceFactor":1.65,"gripMu":1.48,"brakeForceN":29800,"wheelRadius":0.35,"wheelbase":2.74,"trackWidth":1.7,"cgHeight":0.39,"torqueCurve":[{"rpm":0,"torque":1560},{"rpm":4000,"torque":1520},{"rpm":8000,"torque":1410},{"rpm":12000,"torque":1180},{"rpm":15000,"torque":940},{"rpm":18000,"torque":690}],"dimensions":{"length":4.68,"width":2.05,"height":1.18},"audioProfile":"ev_hyper","defaultColor":"#edf2f7","defaultCaliper":"#00d4ff","defaultWheelTint":"#2c3442","defaultFinish":"pearlescent","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":[],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":96,"acceleration":100,"handling":94,"braking":96}},{"id":"solare_f88","name":"Solare F88 Competizione","brand":"SOLARE","archetype":"wedge_v12","subtitle":"Twin-Turbo V8 Spider GT","priceCredits":6500,"drivetrain":"RWD","isElectric":false,"massKg":1430,"gears":7,"gearRatios":[3.48,2.4,1.8,1.4,1.12,0.92,0.78],"finalDrive":3.6,"topSpeedKmh":362,"idleRpm":1050,"redlineRpm":8400,"maxRpm":9000,"dragCoefficient":0.25,"frontalArea":1.98,"downforceFactor":1.78,"gripMu":1.52,"brakeForceN":29600,"wheelRadius":0.345,"wheelbase":2.66,"trackWidth":1.69,"cgHeight":0.4,"torqueCurve":[{"rpm":1050,"torque":460},{"rpm":3000,"torque":820},{"rpm":5500,"torque":910},{"rpm":7600,"torque":880},{"rpm":9000,"torque":720}],"dimensions":{"length":4.62,"width":1.98,"height":1.19},"audioProfile":"v12_scream","defaultColor":"#d92828","defaultCaliper":"#f2b705","defaultWheelTint":"#9ca5b5","defaultFinish":"pearlescent","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":92,"acceleration":95,"handling":98,"braking":97}},{"id":"bravura_v8","name":"Bravura V8 Apex","brand":"BRAVURA","archetype":"muscle_gt","subtitle":"Supercharged V8 Muscle GT","priceCredits":9000,"drivetrain":"RWD","isElectric":false,"massKg":1620,"gears":6,"gearRatios":[2.98,2.08,1.5,1.16,0.9,0.72],"finalDrive":3.55,"topSpeedKmh":356,"idleRpm":800,"redlineRpm":6800,"maxRpm":7300,"dragCoefficient":0.3,"frontalArea":2.15,"downforceFactor":1.32,"gripMu":1.44,"brakeForceN":28600,"wheelRadius":0.355,"wheelbase":2.72,"trackWidth":1.74,"cgHeight":0.46,"torqueCurve":[{"rpm":800,"torque":690},{"rpm":2600,"torque":980},{"rpm":4600,"torque":1120},{"rpm":6200,"torque":1060},{"rpm":7300,"torque":880}],"dimensions":{"length":4.86,"width":2.02,"height":1.29},"audioProfile":"jdm_turbo","defaultColor":"#f2b705","defaultCaliper":"#ef4444","defaultWheelTint":"#18191e","defaultFinish":"metallic","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R","Exhaust_L2","Exhaust_R2"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":91,"acceleration":97,"handling":88,"braking":92}},{"id":"aetheris_x1","name":"Aetheris X1 Prototype","brand":"AETHERIS","archetype":"track_gt","subtitle":"Endurance Hypercar Hybrid","priceCredits":14000,"drivetrain":"AWD","isElectric":false,"massKg":1180,"gears":8,"gearRatios":[3.5,2.45,1.85,1.46,1.2,0.99,0.83,0.7],"finalDrive":3.55,"topSpeedKmh":456,"idleRpm":1400,"redlineRpm":9600,"maxRpm":10200,"dragCoefficient":0.21,"frontalArea":1.86,"downforceFactor":2.45,"gripMu":1.62,"brakeForceN":33000,"wheelRadius":0.34,"wheelbase":2.75,"trackWidth":1.74,"cgHeight":0.36,"torqueCurve":[{"rpm":1400,"torque":620},{"rpm":4000,"torque":1080},{"rpm":6800,"torque":1320},{"rpm":9000,"torque":1280},{"rpm":10200,"torque":1040}],"dimensions":{"length":4.9,"width":2.08,"height":1.12},"audioProfile":"track_aero","defaultColor":"#15181f","defaultCaliper":"#00d4ff","defaultWheelTint":"#c9a15d","defaultFinish":"matte","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":100,"acceleration":100,"handling":100,"braking":100}}]'),xn={shuto:{id:"shuto",name:"Metro Neon C1",shortName:"METRO C1",regionLabel:"TOKYO NIGHT",biome:"city",description:"Elevated night metropolis viaduct with skyscrapers, glowing billboards, tunnels, and wet asphalt.",lanes:4,laneWidth:3.9,shoulderWidth:2.3,curvatureScale:.85,elevationScale:.72,bankingScale:.85,hasTunnels:!0,tunnelFrequency:.14,tunnelLength:2,hasSuspensionBridge:!1,hasWater:!1,hasMountains:!1,hasSnow:!1,hasCherryBlossoms:!1,defaultWeather:"night",recommendedSpeedKmh:280,signPrefix:"C1",signDestinations:["CENTRAL CITY","BAY DISTRICT","SKYLINE TOWER","EAST LOOP","METRO NORTH"],lampColor:"#ffb35a",lampSpacing:36,fogDensityScale:.92,rampIntervalChunks:12},wangan:{id:"wangan",name:"Bayshore Bridge Route",shortName:"BAYSHORE B",regionLabel:"COASTAL BAY",biome:"coastal",description:"Ultra-wide coastal straightaways over shimmering ocean water, red suspension bridge, and harbor cranes.",lanes:5,laneWidth:4,shoulderWidth:2.8,curvatureScale:.32,elevationScale:.85,bankingScale:.45,hasTunnels:!1,tunnelFrequency:0,tunnelLength:0,hasSuspensionBridge:!0,hasWater:!0,hasMountains:!1,hasSnow:!1,hasCherryBlossoms:!1,defaultWeather:"sunset",recommendedSpeedKmh:350,signPrefix:"B",signDestinations:["BAY PORT","HARBOR WEST","SUNSET PIER","OCEAN DRIVE","ISLAND LINK"],lampColor:"#ffe0a8",lampSpacing:46,fogDensityScale:.65,rampIntervalChunks:11},green_valley:{id:"green_valley",name:"Emerald Valley Highway",shortName:"EMERALD",regionLabel:"GREEN HILLS",biome:"mountain_green",description:"Lush sunlit mountain valley lined with towering green peaks, pine forests, meadows, and sweeping climbs.",lanes:4,laneWidth:3.9,shoulderWidth:2.2,curvatureScale:.95,elevationScale:1.4,bankingScale:1.05,hasTunnels:!1,tunnelFrequency:0,tunnelLength:0,hasSuspensionBridge:!1,hasWater:!0,hasMountains:!0,hasSnow:!1,hasCherryBlossoms:!1,defaultWeather:"day",recommendedSpeedKmh:260,signPrefix:"E7",signDestinations:["GREEN VALLEY","PINE RIDGE","CEDAR LAKE","HIGHLAND VIEW","MEADOW PASS"],lampColor:"#fff1cc",lampSpacing:52,fogDensityScale:.62,rampIntervalChunks:10},desert_hot:{id:"desert_hot",name:"Mirage Canyon Expressway",shortName:"MIRAGE",regionLabel:"HOT DESERT",biome:"desert",description:"Blazing sunlit desert highway past terracotta canyons, palm boulevards, and oasis resort towers.",lanes:4,laneWidth:4.1,shoulderWidth:2.6,curvatureScale:.52,elevationScale:.85,bankingScale:.6,hasTunnels:!1,tunnelFrequency:0,tunnelLength:0,hasSuspensionBridge:!1,hasWater:!1,hasMountains:!0,hasSnow:!1,hasCherryBlossoms:!1,defaultWeather:"hot_sunny",recommendedSpeedKmh:330,signPrefix:"D4",signDestinations:["SUN OASIS","RED CANYON","MIRAGE CITY","DUNE GATE","SOLAR BAY"],lampColor:"#ffd285",lampSpacing:50,fogDensityScale:.58,rampIntervalChunks:9},alpine_snow:{id:"alpine_snow",name:"Frostpeak Alpine Pass",shortName:"FROSTPEAK",regionLabel:"SNOW PEAKS",biome:"snow_alpine",description:"Winter mountain pass carving between snow-capped jagged peaks, frosted pines, and falling snow.",lanes:4,laneWidth:3.9,shoulderWidth:2.2,curvatureScale:.92,elevationScale:1.55,bankingScale:1.15,hasTunnels:!0,tunnelFrequency:.12,tunnelLength:2,hasSuspensionBridge:!1,hasWater:!1,hasMountains:!0,hasSnow:!0,hasCherryBlossoms:!1,defaultWeather:"snow",recommendedSpeedKmh:245,signPrefix:"S9",signDestinations:["FROST PEAK","GLACIER SUMMIT","ALPINE VILLAGE","ICE RIDGE","NORTH PASS"],lampColor:"#cfe9ff",lampSpacing:46,fogDensityScale:.72,rampIntervalChunks:10},hakone:{id:"hakone",name:"Sakura Ridge Turnpike",shortName:"SAKURA PASS",regionLabel:"MOUNTAIN",biome:"mountain_green",description:"Scenic winding mountain highway through cherry blossoms, pine cliffs, and misty high peaks.",lanes:3,laneWidth:3.95,shoulderWidth:2.1,curvatureScale:1.18,elevationScale:1.65,bankingScale:1.25,hasTunnels:!1,tunnelFrequency:0,tunnelLength:0,hasSuspensionBridge:!1,hasWater:!1,hasMountains:!0,hasSnow:!1,hasCherryBlossoms:!0,defaultWeather:"day",recommendedSpeedKmh:230,signPrefix:"H1",signDestinations:["SAKURA RIDGE","SUMMIT GATE","CLOUD VIEW","TEMPLE OVERLOOK","CEDAR PASS"],lampColor:"#fff1cc",lampSpacing:58,fogDensityScale:.74,rampIntervalChunks:10},osaka:{id:"osaka",name:"Harbor Loop 1",shortName:"HARBOR 1",regionLabel:"URBAN LOOP",biome:"city",description:"Dense urban expressway with amber-lit tunnels, concrete viaduct walls, and glowing downtown towers.",lanes:4,laneWidth:3.85,shoulderWidth:2,curvatureScale:.98,elevationScale:.85,bankingScale:1,hasTunnels:!0,tunnelFrequency:.3,tunnelLength:3,hasSuspensionBridge:!1,hasWater:!1,hasMountains:!1,hasSnow:!1,hasCherryBlossoms:!1,defaultWeather:"night",recommendedSpeedKmh:270,signPrefix:"1",signDestinations:["DOWNTOWN","PORT WEST","CIVIC PLAZA","OLD QUARTER","RING EAST"],lampColor:"#ff8a2b",lampSpacing:32,fogDensityScale:.92,rampIntervalChunks:11}},B0=[xn.shuto,xn.wangan,xn.green_valley,xn.desert_hot,xn.alpine_snow,xn.hakone,xn.osaka],wi=[{level:1,name:"Metro Warmup Sprint",cityTag:"METRO C1",highwayId:"shuto",weather:"night",distanceKm:1.8,rivalCount:3,rivalSkillMin:.56,rivalSkillMax:.7,trafficDensity:"light",rewardCredits:1200,rampDensity:"normal",description:"Beat 3 rival supercars across wide open night lanes with clean gaps."},{level:2,name:"Bayshore Sunset Run",cityTag:"COASTAL BAY",highwayId:"wangan",weather:"sunset",distanceKm:2.3,rivalCount:4,rivalSkillMin:.6,rivalSkillMax:.74,trafficDensity:"light",rewardCredits:1600,rampDensity:"normal",description:"5-lane ocean straightaways over the suspension bridge at sunset."},{level:3,name:"Emerald Valley Climb",cityTag:"GREEN HILLS",highwayId:"green_valley",weather:"day",distanceKm:2.6,rivalCount:4,rivalSkillMin:.64,rivalSkillMax:.78,trafficDensity:"light",rewardCredits:2100,rampDensity:"normal",description:"Carve through sunlit green mountains and launch over valley crests."},{level:4,name:"Mirage Heat Blitz",cityTag:"HOT DESERT",highwayId:"desert_hot",weather:"hot_sunny",distanceKm:2.9,rivalCount:5,rivalSkillMin:.68,rivalSkillMax:.81,trafficDensity:"light",rewardCredits:2800,rampDensity:"high",description:"Blazing canyon expressway with big high-speed air jump ramps."},{level:5,name:"Frostpeak Snow Dash",cityTag:"SNOW PEAKS",highwayId:"alpine_snow",weather:"snow",distanceKm:3.1,rivalCount:5,rivalSkillMin:.7,rivalSkillMax:.83,trafficDensity:"light",rewardCredits:3500,rampDensity:"normal",description:"Slippery winter grip between towering snow-covered alpine peaks."},{level:6,name:"Harbor Tunnel Express",cityTag:"URBAN LOOP",highwayId:"osaka",weather:"night",distanceKm:3.5,rivalCount:5,rivalSkillMin:.74,rivalSkillMax:.87,trafficDensity:"medium",rewardCredits:4200,rampDensity:"normal",description:"Navigate echoing sodium tunnels and outrun five fierce rivals."},{level:7,name:"Sakura Ridge Duel",cityTag:"MOUNTAIN",highwayId:"hakone",weather:"day",distanceKm:3.6,rivalCount:6,rivalSkillMin:.78,rivalSkillMax:.9,trafficDensity:"light",rewardCredits:5200,rampDensity:"high",description:"Technical mountain curves framed by cherry blossoms and steep drops."},{level:8,name:"Monsoon City Showdown",cityTag:"TOKYO RAIN",highwayId:"shuto",weather:"night_rain",distanceKm:4,rivalCount:6,rivalSkillMin:.82,rivalSkillMax:.94,trafficDensity:"medium",rewardCredits:6400,rampDensity:"normal",description:"Wet reflective asphalt and heavy spray demand full driver control."},{level:9,name:"Glacier Summit Endurance",cityTag:"SNOW PEAKS",highwayId:"alpine_snow",weather:"snow",distanceKm:4.5,rivalCount:7,rivalSkillMin:.86,rivalSkillMax:.97,trafficDensity:"light",rewardCredits:8200,rampDensity:"high",description:"Seven elite hypercars battling through a snowy mountain blizzard."},{level:10,name:"Horizon Grand Prix Finale",cityTag:"HOT DESERT",highwayId:"desert_hot",weather:"sunset",distanceKm:5.2,rivalCount:7,rivalSkillMin:.9,rivalSkillMax:1.02,trafficDensity:"light",rewardCredits:12e3,rampDensity:"high",description:"Championship finale with massive desert jumps and top-tier rivals."}];function Rr(r){const e=Math.max(1,Math.min(wi.length,Math.round(r)));return wi[e-1]}const si={low:{id:"low",label:"Low",dprMax:1,shadows:!1,shadowMapSize:512,bloom:!1,envMapSize:128,viewChunksAhead:14,viewChunksBehind:3,propDensity:.45,rainCount:0,maxParticles:160,trafficMultiplier:.85},medium:{id:"medium",label:"Medium",dprMax:1.35,shadows:!0,shadowMapSize:1024,bloom:!0,envMapSize:256,viewChunksAhead:17,viewChunksBehind:4,propDensity:.72,rainCount:450,maxParticles:280,trafficMultiplier:1},high:{id:"high",label:"High",dprMax:1.75,shadows:!0,shadowMapSize:2048,bloom:!0,envMapSize:256,viewChunksAhead:20,viewChunksBehind:4,propDensity:1,rainCount:900,maxParticles:420,trafficMultiplier:1.15},ultra:{id:"ultra",label:"Ultra",dprMax:2,shadows:!0,shadowMapSize:2048,bloom:!0,envMapSize:512,viewChunksAhead:24,viewChunksBehind:5,propDensity:1.25,rainCount:1500,maxParticles:600,trafficMultiplier:1.3}},Or=["low","medium","high","ultra"],li={day:{id:"day",label:"Day",skyTop:"#1f64aa",skyHorizon:"#cfe6f7",fogColor:"#c3dff2",fogDensity:.0017,sunColor:"#fff6e3",sunIntensity:2.75,sunElevation:48,sunAzimuth:35,hemiSky:"#b7daf7",hemiGround:"#4a5a44",hemiIntensity:1.08,ambientIntensity:.36,exposure:1.02,isNight:!1,isWet:!1,isSnow:!1,isHot:!1,gripMultiplier:1,bloomStrength:.2,bloomThreshold:.92,bloomRadius:.32,windowGlow:.08},hot_sunny:{id:"hot_sunny",label:"Hot Sun",skyTop:"#1d69c2",skyHorizon:"#f8d8a8",fogColor:"#edd0a4",fogDensity:.0014,sunColor:"#ffdfb0",sunIntensity:3.15,sunElevation:56,sunAzimuth:-20,hemiSky:"#ffe3bd",hemiGround:"#8b6240",hemiIntensity:1.12,ambientIntensity:.4,exposure:1.08,isNight:!1,isWet:!1,isSnow:!1,isHot:!0,gripMultiplier:1.03,bloomStrength:.28,bloomThreshold:.88,bloomRadius:.38,windowGlow:.06},snow:{id:"snow",label:"Winter Snow",skyTop:"#56789c",skyHorizon:"#dce8f2",fogColor:"#d0dee9",fogDensity:.0024,sunColor:"#eef5ff",sunIntensity:2.1,sunElevation:32,sunAzimuth:45,hemiSky:"#d4e4f4",hemiGround:"#8d9fb2",hemiIntensity:1.18,ambientIntensity:.48,exposure:1.04,isNight:!1,isWet:!1,isSnow:!0,isHot:!1,gripMultiplier:.78,bloomStrength:.25,bloomThreshold:.9,bloomRadius:.42,windowGlow:.42},sunset:{id:"sunset",label:"Sunset",skyTop:"#212a54",skyHorizon:"#f28b50",fogColor:"#b56c5d",fogDensity:.002,sunColor:"#ffad69",sunIntensity:2.45,sunElevation:12,sunAzimuth:-28,hemiSky:"#e89d80",hemiGround:"#2f2730",hemiIntensity:.88,ambientIntensity:.3,exposure:1.05,isNight:!1,isWet:!1,isSnow:!1,isHot:!1,gripMultiplier:1,bloomStrength:.36,bloomThreshold:.84,bloomRadius:.44,windowGlow:.55},night:{id:"night",label:"Night",skyTop:"#050914",skyHorizon:"#162442",fogColor:"#0e172a",fogDensity:.0023,sunColor:"#90b4e8",sunIntensity:.9,sunElevation:38,sunAzimuth:-40,hemiSky:"#3b537e",hemiGround:"#1c1816",hemiIntensity:.85,ambientIntensity:.34,exposure:1.18,isNight:!0,isWet:!1,isSnow:!1,isHot:!1,gripMultiplier:.98,bloomStrength:.62,bloomThreshold:.72,bloomRadius:.52,windowGlow:1},night_rain:{id:"night_rain",label:"Night Rain",skyTop:"#040812",skyHorizon:"#132138",fogColor:"#0c1524",fogDensity:.0028,sunColor:"#86addd",sunIntensity:.82,sunElevation:42,sunAzimuth:-20,hemiSky:"#364d70",hemiGround:"#1b1d22",hemiIntensity:.9,ambientIntensity:.36,exposure:1.24,isNight:!0,isWet:!0,isSnow:!1,isHot:!1,gripMultiplier:.85,bloomStrength:.72,bloomThreshold:.68,bloomRadius:.56,windowGlow:1.08}},ks=["day","hot_sunny","snow","sunset","night","night_rain"];class H0 extends Eu{constructor(e){super(e),this.type=ln}parse(e){const a=function(R,S){switch(R){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(S||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(S||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(S||""))}},d=function(R,S,x){S=S||1024;let N=R.pos,F=-1,H=0,G="",I=String.fromCharCode.apply(null,new Uint16Array(R.subarray(N,N+128)));for(;0>(F=I.indexOf(`
`))&&H<S&&N<R.byteLength;)G+=I,H+=I.length,N+=128,I+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(N,N+128)));return-1<F?(R.pos+=H+F+1,G+I.slice(0,F)):!1},u=function(R){const S=/^#\?(\S+)/,x=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,F=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,H={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let G,I;for((R.pos>=R.byteLength||!(G=d(R)))&&a(1,"no header found"),(I=G.match(S))||a(3,"bad initial token"),H.valid|=1,H.programtype=I[1],H.string+=G+`
`;G=d(R),G!==!1;){if(H.string+=G+`
`,G.charAt(0)==="#"){H.comments+=G+`
`;continue}if((I=G.match(x))&&(H.gamma=parseFloat(I[1])),(I=G.match(L))&&(H.exposure=parseFloat(I[1])),(I=G.match(N))&&(H.valid|=2,H.format=I[1]),(I=G.match(F))&&(H.valid|=4,H.height=parseInt(I[1],10),H.width=parseInt(I[2],10)),H.valid&2&&H.valid&4)break}return H.valid&2||a(3,"missing format specifier"),H.valid&4||a(3,"missing image size specifier"),H},f=function(R,S,x){const L=S;if(L<8||L>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);L!==(R[2]<<8|R[3])&&a(3,"wrong scanline width");const N=new Uint8Array(4*S*x);N.length||a(4,"unable to allocate buffer space");let F=0,H=0;const G=4*L,I=new Uint8Array(4),Y=new Uint8Array(G);let W=x;for(;W>0&&H<R.byteLength;){H+4>R.byteLength&&a(1),I[0]=R[H++],I[1]=R[H++],I[2]=R[H++],I[3]=R[H++],(I[0]!=2||I[1]!=2||(I[2]<<8|I[3])!=L)&&a(3,"bad rgbe scanline format");let ne=0,se;for(;ne<G&&H<R.byteLength;){se=R[H++];const Ee=se>128;if(Ee&&(se-=128),(se===0||ne+se>G)&&a(3,"bad scanline data"),Ee){const Ue=R[H++];for(let K=0;K<se;K++)Y[ne++]=Ue}else Y.set(R.subarray(H,H+se),ne),ne+=se,H+=se}const pe=L;for(let Ee=0;Ee<pe;Ee++){let Ue=0;N[F]=Y[Ee+Ue],Ue+=L,N[F+1]=Y[Ee+Ue],Ue+=L,N[F+2]=Y[Ee+Ue],Ue+=L,N[F+3]=Y[Ee+Ue],F+=4}W--}return N},m=function(R,S,x,L){const N=R[S+3],F=Math.pow(2,N-128)/255;x[L+0]=R[S+0]*F,x[L+1]=R[S+1]*F,x[L+2]=R[S+2]*F,x[L+3]=1},_=function(R,S,x,L){const N=R[S+3],F=Math.pow(2,N-128)/255;x[L+0]=lr.toHalfFloat(Math.min(R[S+0]*F,65504)),x[L+1]=lr.toHalfFloat(Math.min(R[S+1]*F,65504)),x[L+2]=lr.toHalfFloat(Math.min(R[S+2]*F,65504)),x[L+3]=lr.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;const p=u(g),y=p.width,M=p.height,v=f(g.subarray(g.pos),y,M);let T,E,A;switch(this.type){case nn:A=v.length/4;const R=new Float32Array(A*4);for(let x=0;x<A;x++)m(v,x*4,R,x*4);T=R,E=nn;break;case ln:A=v.length/4;const S=new Uint16Array(A*4);for(let x=0;x<A;x++)_(v,x*4,S,x*4);T=S,E=ln;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:y,height:M,data:T,header:p.string,gamma:p.gamma,exposure:p.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,n,i){function s(a,o){switch(a.type){case nn:case ln:a.colorSpace=Ht,a.minFilter=Ot,a.magFilter=Ot,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,s,n,i)}}class z0{pmrem;rgbeLoader=new H0;currentEnvRT=null;skyMesh;skyMaterial;constructor(e){this.pmrem=new Co(e),this.pmrem.compileEquirectangularShader(),this.skyMaterial=new Wt({side:Xt,depthWrite:!1,uniforms:{uTopColor:{value:new Me("#040812")},uHorizonColor:{value:new Me("#132138")},uSunDir:{value:new C(.4,.3,-.8).normalize()},uSunColor:{value:new Me("#ffb36b")},uIsNight:{value:1}},vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uIsNight;
        varying vec3 vWorldDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uTopColor, pow(h, 0.52));

          // Sun / Moon disc and atmospheric scattering halo
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          float glow = pow(sunDot, mix(14.0, 48.0, uIsNight)) * mix(0.65, 0.25, uIsNight);
          float disc = smoothstep(0.9965, 0.9992, sunDot) * mix(1.8, 0.7, uIsNight);
          col += uSunColor * (glow + disc);

          // Subtle stars at night
          if (uIsNight > 0.5 && dir.y > 0.08) {
            vec2 starUv = floor(dir.xz / (dir.y + 0.15) * 180.0);
            float s = hash(starUv);
            if (s > 0.9945) {
              col += vec3(0.75, 0.85, 1.0) * smoothstep(0.08, 0.5, dir.y) * (s - 0.9945) * 180.0 * uIsNight;
            }
          }

          // Subtle horizon city bounce glow at night
          if (uIsNight > 0.5) {
            float band = exp(-abs(dir.y) * 9.0);
            col += vec3(0.18, 0.10, 0.07) * band * uIsNight;
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.skyMesh=new B(new qr(950,32,20),this.skyMaterial),this.skyMesh.frustumCulled=!1}getSkyMesh(){return this.skyMesh}applyWeather(e,t,n=256){const i=xe.degToRad(t.sunElevation),s=xe.degToRad(t.sunAzimuth),a=new C(Math.cos(i)*Math.sin(s),Math.sin(i),-Math.cos(i)*Math.cos(s)).normalize();this.skyMaterial.uniforms.uTopColor.value.set(t.skyTop),this.skyMaterial.uniforms.uHorizonColor.value.set(t.skyHorizon),this.skyMaterial.uniforms.uSunDir.value.copy(a),this.skyMaterial.uniforms.uSunColor.value.set(t.sunColor),this.skyMaterial.uniforms.uIsNight.value=t.isNight?1:0;const o=new Go,l=new B(new qr(60,24,14),this.skyMaterial);o.add(l);const c=new sn(36,1.8),h=t.isNight?new Me("#ffbe6e").multiplyScalar(3.2):new Me("#ffffff").multiplyScalar(2.4),d=new yt({color:h,side:wt});for(let g=-2;g<=2;g++){const p=new B(c,d);p.position.set(g*12,16,-g*6),p.rotation.x=Math.PI/2,o.add(p)}if(t.isNight){const g=new yt({color:new Me("#42b6ff").multiplyScalar(2),side:wt}),p=new yt({color:new Me("#ff5540").multiplyScalar(1.8),side:wt}),y=new B(new sn(50,3),g);y.position.set(-28,3,0),y.lookAt(0,2,0),o.add(y);const M=new B(new sn(50,3),p);M.position.set(28,3,0),M.lookAt(0,2,0),o.add(M)}const u=new yt({color:t.isNight?"#1b2029":"#65696e"}),f=new B(new Xs(60,24),u);f.rotation.x=-Math.PI/2,f.position.y=-4,o.add(f);const m=this.currentEnvRT,_=this.pmrem.fromScene(o,.025,.1,100);this.currentEnvRT=_,e.environment=_.texture,m&&m.dispose(),c.dispose(),d.dispose(),f.geometry.dispose(),u.dispose()}async loadHDRI(e,t){try{const n=await this.rgbeLoader.loadAsync(e);n.mapping=kr;const i=this.pmrem.fromEquirectangular(n);return this.currentEnvRT&&this.currentEnvRT.dispose(),this.currentEnvRT=i,t.environment=i.texture,n.dispose(),!0}catch{return!1}}dispose(){this.currentEnvRT?.dispose(),this.pmrem.dispose(),this.skyMesh.geometry.dispose(),this.skyMaterial.dispose()}}function Yt(r,e){const t=document.createElement("canvas");t.width=r,t.height=e;const n=t.getContext("2d");return[t,n]}function Bn(r,e){const t=Math.sin(r*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Cs(r,e,t,n=2){const[i,s]=Yt(e,t),a=s.createImageData(e,t),o=a.data;for(let c=0;c<t;c++)for(let h=0;h<e;h++){const d=(h-1+e)%e,u=(h+1)%e,f=(c-1+t)%t,m=(c+1)%t,_=(r[c*e+u]-r[c*e+d])*n,g=(r[m*e+h]-r[f*e+h])*n,p=-_,y=-g,M=1,v=1/Math.sqrt(p*p+y*y+M*M),T=(c*e+h)*4;o[T]=Math.round((p*v*.5+.5)*255),o[T+1]=Math.round((y*v*.5+.5)*255),o[T+2]=Math.round((M*v*.5+.5)*255),o[T+3]=255}s.putImageData(a,0,0);const l=new Et(i);return l.wrapS=et,l.wrapT=et,l.colorSpace=tn,l}class G0{asphaltCache=new Map;concreteSet=null;guardrailSet=null;tunnelTileSet=null;buildingWindowSet=null;signCache=new Map;billboardTextures=null;maxAniso;constructor(e=8){this.maxAniso=Math.min(8,Math.max(1,e))}getRoadTextures(e,t){const n=`${e}_${t?"wet":"dry"}`,i=this.asphaltCache.get(n);if(i)return i;const s=1024,a=512,[o,l]=Yt(s,a),[c,h]=Yt(s,a),[d,u]=Yt(s,a),f=new Float32Array(s*a);l.fillStyle=t?"#171a20":"#24272e",l.fillRect(0,0,s,a),h.fillStyle=t?"#6a6a6a":"#d2d2d2",h.fillRect(0,0,s,a),u.fillStyle="#000000",u.fillRect(0,0,s,a);const m=l.getImageData(0,0,s,a),_=h.getImageData(0,0,s,a),g=m.data,p=_.data,y=.085,M=1-y*2;for(let N=0;N<a;N++)for(let F=0;F<s;F++){const H=F/s,G=N/a,I=Bn(F*.7,N*.7),Y=Bn(Math.floor(F/3),Math.floor(N/3)),W=(I*.65+Y*.35-.5)*24;let ne=0;if(H>y&&H<1-y){const me=(H-y)/M*e,ae=me-Math.floor(me),Ce=Math.abs(ae-.28),Pe=Math.abs(ae-.72);ne=Math.max(0,1-Ce*7.5)+Math.max(0,1-Pe*7.5),ne=Math.min(1,ne)}let se=0;if(t){const me=Math.sin(H*Math.PI*6+Math.sin(G*Math.PI*2)*1.4)*Math.cos(G*Math.PI*4-H*4)+.35*Math.sin(H*Math.PI*14-G*Math.PI*6);se=Math.max(0,Math.min(1,(me-.08)*1.7))}const pe=(N*s+F)*4,Ee=t?23:39,Ue=se*7+ne*6;g[pe]=Math.max(8,Math.min(255,Ee-Ue+W*.45)),g[pe+1]=Math.max(8,Math.min(255,Ee+1-Ue+W*.45)),g[pe+2]=Math.max(10,Math.min(255,Ee+5-Ue+W*.48)),g[pe+3]=255;let K=t?102-ne*34-se*82:212-ne*30;K+=(I-.5)*18;const te=Math.max(12,Math.min(245,K));p[pe]=te,p[pe+1]=te,p[pe+2]=te,p[pe+3]=255,f[N*s+F]=(I*.7+Y*.3)*(1-se*.88)}l.putImageData(m,0,0),h.putImageData(_,0,0),l.fillStyle="rgba(0,0,0,0.28)",l.fillRect(Math.floor(s*y),0,3,a),l.fillRect(Math.floor(s*(1-y)),0,3,a);const v=Math.floor(s*y),T=Math.floor(s*(1-y));l.fillStyle="#e8ecf2",l.fillRect(v-7,0,10,a),l.fillRect(T-3,0,10,a),h.fillStyle="#808080",h.fillRect(v-7,0,10,a),h.fillRect(T-3,0,10,a);for(let N=0;N<a;N+=22)l.fillStyle="#c8c4b8",l.fillRect(v-26,N,12,8),l.fillRect(T+14,N,12,8);const E=e>=5?2:1;for(let N=1;N<e;N++){const F=Math.floor(s*(y+M*N/e));if(N===E){l.fillStyle="#f2b705",l.fillRect(F-9,0,6,a),l.fillRect(F+3,0,6,a),h.fillStyle="#707070",h.fillRect(F-9,0,18,a),u.fillStyle="#ffaa22";for(let G=32;G<a;G+=64)u.fillRect(F-3,G-4,6,8)}else{l.fillStyle="#e8edf5";for(let G=0;G<a;G+=128)l.fillRect(F-4,G+16,8,68);for(let G=64;G<a;G+=128)u.fillStyle="#d8f0ff",u.fillRect(F-3,G-5,6,10),l.fillStyle="#ffffff",l.fillRect(F-3,G-4,6,8)}}for(let N=40;N<a;N+=128)u.fillStyle="#ff6a33",u.fillRect(v-6,N,6,9),u.fillStyle="#e8f6ff",u.fillRect(T+1,N,6,9);const A=new Et(o);A.wrapS=et,A.wrapT=et,A.colorSpace=Ze,A.anisotropy=this.maxAniso;const R=new Et(c);R.wrapS=et,R.wrapT=et,R.colorSpace=tn,R.anisotropy=this.maxAniso;const S=new Et(d);S.wrapS=et,S.wrapT=et,S.colorSpace=Ze;const x=Cs(f,s,a,t?1.1:1.85);x.anisotropy=this.maxAniso;const L={map:A,normalMap:x,roughnessMap:R,emissiveMap:S};return this.asphaltCache.set(n,L),L}getConcreteTextures(){if(this.concreteSet)return this.concreteSet;const e=512,t=256,[n,i]=Yt(e,t),[s,a]=Yt(e,t),o=new Float32Array(e*t);i.fillStyle="#6c7076",i.fillRect(0,0,e,t),a.fillStyle="#dcdcdc",a.fillRect(0,0,e,t);const l=i.getImageData(0,0,e,t);for(let u=0;u<t;u++)for(let f=0;f<e;f++){const m=Bn(f*.8,u*.8),_=Math.sin(f/e*Math.PI*18)*4+u/t*-18,g=Math.max(45,Math.min(185,118+(m-.5)*26+_)),p=(u*e+f)*4;l.data[p]=g,l.data[p+1]=g+2,l.data[p+2]=g+5,l.data[p+3]=255,o[u*e+f]=m}i.putImageData(l,0,0),i.strokeStyle="rgba(30,32,36,0.55)",i.lineWidth=3;for(let u=0;u<e;u+=128)i.beginPath(),i.moveTo(u,0),i.lineTo(u,t),i.stroke();for(let u=0;u<e;u+=64)i.fillStyle=u/64%2===0?"#d9dde2":"#cf4738",i.fillRect(u,12,32,12);const c=new Et(n);c.wrapS=et,c.wrapT=et,c.colorSpace=Ze,c.anisotropy=this.maxAniso;const h=new Et(s);h.wrapS=et,h.wrapT=et,h.colorSpace=tn;const d=Cs(o,e,t,1.4);return this.concreteSet={map:c,normalMap:d,roughnessMap:h},this.concreteSet}getGuardrailTextures(){if(this.guardrailSet)return this.guardrailSet;const e=256,t=128,[n,i]=Yt(e,t),[s,a]=Yt(e,t),o=new Float32Array(e*t),l=i.createLinearGradient(0,0,0,t);l.addColorStop(0,"#c8cfd8"),l.addColorStop(.25,"#8c949f"),l.addColorStop(.5,"#d7dde5"),l.addColorStop(.75,"#7e8690"),l.addColorStop(1,"#b5bcc7"),i.fillStyle=l,i.fillRect(0,0,e,t),a.fillStyle="#5e5e5e",a.fillRect(0,0,e,t);for(let u=0;u<t;u++){const f=Math.sin(u/t*Math.PI*4)*.5+.5;for(let m=0;m<e;m++)o[u*e+m]=f+(Bn(m,u)-.5)*.1}const c=new Et(n);c.wrapS=et,c.wrapT=et,c.colorSpace=Ze;const h=new Et(s);h.wrapS=et,h.wrapT=et,h.colorSpace=tn;const d=Cs(o,e,t,2.2);return this.guardrailSet={map:c,normalMap:d,roughnessMap:h},this.guardrailSet}getTunnelTileTextures(){if(this.tunnelTileSet)return this.tunnelTileSet;const e=512,t=512,[n,i]=Yt(e,t),[s,a]=Yt(e,t),o=new Float32Array(e*t);i.fillStyle="#757678",i.fillRect(0,0,e,t),a.fillStyle="#999999",a.fillRect(0,0,e,t),i.fillStyle="#9ca1a6",i.fillRect(0,t*.45,e,t*.55),i.strokeStyle="rgba(35,38,42,0.55)",i.lineWidth=2;for(let d=0;d<t;d+=32)i.beginPath(),i.moveTo(0,d),i.lineTo(e,d),i.stroke();for(let d=0;d<e;d+=64)i.beginPath(),i.moveTo(d,0),i.lineTo(d,t),i.stroke();i.fillStyle="#d98a2b",i.fillRect(0,t*.72,e,14);for(let d=0;d<t;d++)for(let u=0;u<e;u++){const f=d%32<2||u%64<2?-.3:0;o[d*e+u]=.5+f+(Bn(u,d)-.5)*.08}const l=new Et(n);l.wrapS=et,l.wrapT=et,l.colorSpace=Ze,l.anisotropy=this.maxAniso;const c=new Et(s);c.wrapS=et,c.wrapT=et,c.colorSpace=tn;const h=Cs(o,e,t,1.5);return this.tunnelTileSet={map:l,normalMap:h,roughnessMap:c},this.tunnelTileSet}getBuildingWindowTextures(){if(this.buildingWindowSet)return this.buildingWindowSet;const e=512,t=512,[n,i]=Yt(e,t),[s,a]=Yt(e,t),[o,l]=Yt(e,t),c=new Float32Array(e*t);i.fillStyle="#181e28",i.fillRect(0,0,e,t),a.fillStyle="#000000",a.fillRect(0,0,e,t),l.fillStyle="#404040",l.fillRect(0,0,e,t);const h=12,d=20,u=e/h,f=t/d,m=["#ffe4b5","#ffd394","#cce6ff","#a8d8ff","#fff5e0","#ffb870"];for(let M=0;M<d;M++){const v=Bn(M*3.1,9.7);for(let T=0;T<h;T++){const E=T*u+5,A=M*f+5,R=u-10,S=f-9,L=Bn(T*1.7+4,M*2.3+11)<.34+v*.22;if(i.fillStyle=L?"#3a4a62":"#0f1520",i.fillRect(E,A,R,S),l.fillStyle="#1e1e1e",l.fillRect(E,A,R,S),L){const N=m[Math.floor(Bn(T,M)*m.length)];a.fillStyle=N,a.globalAlpha=.55+Bn(T+9,M+3)*.45,a.fillRect(E+2,A+2,R-4,S-4),a.globalAlpha=1}}}for(let M=0;M<t;M++)for(let v=0;v<e;v++){const T=v%Math.floor(u)<4||M%Math.floor(f)<4;c[M*e+v]=T?.9:.2}const _=new Et(n);_.wrapS=et,_.wrapT=et,_.colorSpace=Ze;const g=new Et(s);g.wrapS=et,g.wrapT=et,g.colorSpace=Ze;const p=new Et(o);p.wrapS=et,p.wrapT=et,p.colorSpace=tn;const y=Cs(c,e,t,1.2);return this.buildingWindowSet={map:_,normalMap:y,roughnessMap:p,emissiveMap:g},this.buildingWindowSet}getHighwaySignTexture(e,t){const n=`${e.id}_${t}`,i=this.signCache.get(n);if(i)return i;const s=1024,a=256,[o,l]=Yt(s,a);l.fillStyle="#0e5b3a",l.fillRect(0,0,s,a),l.strokeStyle="#f2f5f3",l.lineWidth=10,l.strokeRect(12,12,s-24,a-24),l.fillStyle=e.id==="shuto"?"#0b4a90":e.id==="wangan"?"#0f7a8f":e.id==="hakone"?"#1f7245":"#b84f18",l.fillRect(42,46,152,164),l.strokeStyle="#f2f5f3",l.lineWidth=5,l.strokeRect(42,46,152,164),l.fillStyle="#ffffff",l.font="bold 64px Inter, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(e.signPrefix,118,128);const c=e.signDestinations[t%e.signDestinations.length],h=e.signDestinations[(t+1)%e.signDestinations.length];l.textAlign="left",l.font="bold 58px Inter, sans-serif",l.fillText(c,234,102),l.font="600 40px Inter, sans-serif",l.fillStyle="#d4e9dd",l.fillText(`${h}   →`,234,174),l.fillStyle="#f2f5f3";for(let u=0;u<2;u++){const f=s-180+u*90;l.fillRect(f-8,70,16,86),l.beginPath(),l.moveTo(f,194),l.lineTo(f-28,144),l.lineTo(f+28,144),l.closePath(),l.fill()}const d=new Et(o);return d.colorSpace=Ze,d.anisotropy=this.maxAniso,this.signCache.set(n,d),d}getBillboardTextures(){if(this.billboardTextures)return this.billboardTextures;const e=[{bg:"#0c1729",accent:"#00d9ff",line1:"APEX MOTORSPORT",line2:"東京スピード"},{bg:"#220b12",accent:"#ff4252",line1:"KUROHA TURBO",line2:"黒羽ターボ R35"},{bg:"#1e1306",accent:"#ffb02e",line1:"SHUTO EXPRESS",line2:"首都高速 24H"},{bg:"#091f1a",accent:"#3ef0b4",line1:"SOLAR EV-X",line2:"次世代ハイパー"},{bg:"#1b1c24",accent:"#f2f5f8",line1:"VALKYRIE AERO",line2:"極限ダウンフォース"}];return this.billboardTextures=e.map(t=>{const[n,i]=Yt(512,256);i.fillStyle=t.bg,i.fillRect(0,0,512,256),i.fillStyle=t.accent,i.fillRect(0,0,512,16),i.fillRect(0,240,512,16),i.fillRect(28,56,8,144),i.textAlign="left",i.font="bold 48px Inter, sans-serif",i.fillStyle="#ffffff",i.fillText(t.line1,56,114),i.font="bold 42px Inter, sans-serif",i.fillStyle=t.accent,i.fillText(t.line2,56,178);const s=new Et(n);return s.colorSpace=Ze,s}),this.billboardTextures}dispose(){const e=t=>{t&&(t.map.dispose(),t.normalMap.dispose(),t.roughnessMap.dispose(),t.emissiveMap?.dispose())};this.asphaltCache.forEach(e),this.asphaltCache.clear(),e(this.concreteSet),e(this.guardrailSet),e(this.tunnelTileSet),e(this.buildingWindowSet),this.signCache.forEach(t=>t.dispose()),this.signCache.clear(),this.billboardTextures?.forEach(t=>t.dispose())}}function Mc(r,e){if(e===td)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===To||e===jc){let t=r.getIndex();if(t===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===To)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class V0 extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new j0(t)}),this.register(function(t){return new Y0(t)}),this.register(function(t){return new s_(t)}),this.register(function(t){return new r_(t)}),this.register(function(t){return new a_(t)}),this.register(function(t){return new Z0(t)}),this.register(function(t){return new Q0(t)}),this.register(function(t){return new J0(t)}),this.register(function(t){return new e_(t)}),this.register(function(t){return new K0(t)}),this.register(function(t){return new t_(t)}),this.register(function(t){return new $0(t)}),this.register(function(t){return new i_(t)}),this.register(function(t){return new n_(t)}),this.register(function(t){return new X0(t)}),this.register(function(t){return new o_(t)}),this.register(function(t){return new l_(t)})}load(e,t,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Os.extractUrlBase(e);a=Os.resolveURL(c,this.path)}else a=Os.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Vs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===xh){try{a[Qe.KHR_BINARY_GLTF]=new c_(e)}catch(d){i&&i(d);return}s=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new S_(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case Qe.KHR_MATERIALS_UNLIT:a[d]=new q0;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[d]=new h_(s,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[d]=new d_;break;case Qe.KHR_MESH_QUANTIZATION:a[d]=new u_;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function W0(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class X0{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new Me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ht);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Fs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Pu(h),c.distance=d;break;case"spot":c=new fh(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,zn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class q0{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return yt}extendParams(e,t,n){const i=[];e.color=new Me(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ht),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Ze))}return Promise.all(i)}}class K0{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class j0{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(o,o)}return Promise.all(s)}}class Y0{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class $0{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class Z0{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ht)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ze)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class Q0{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class J0{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(o[0],o[1],o[2],Ht),Promise.all(s)}}class e_{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class t_{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(o[0],o[1],o[2],Ht),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ze)),Promise.all(s)}}class n_{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class i_{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class s_{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class r_{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class a_{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class o_{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class l_{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==fn.TRIANGLES&&c.mode!==fn.TRIANGLE_STRIP&&c.mode!==fn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(const m of d){const _=new Be,g=new C,p=new Vt,y=new C(1,1,1),M=new ou(m.geometry,m.material,u);for(let v=0;v<u;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,_.compose(g,p,y));for(const v in l)if(v==="_COLOR_0"){const T=l[v];M.instanceColor=new Ao(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);xt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const xh="glTF",Ps=12,xc={JSON:1313821514,BIN:5130562};class c_{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ps),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ps,s=new DataView(e,Ps);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===xc.JSON){const c=new Uint8Array(e,Ps+a,o);this.content=n.decode(c)}else if(l===xc.BIN){const c=Ps+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class h_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const d=Lo[h]||h.toLowerCase();o[d]=a[h]}for(const h in e.attributes){const d=Lo[h]||h.toLowerCase();if(a[h]!==void 0){const u=n.accessors[e.attributes[h]],f=es[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const _=f.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}d(f)},o,c,Ht,u)})})}}class d_{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class u_{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}}class Sh extends qs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,m=e*c,_=m-c,g=-2*f+3*u,p=f-u,y=1-g,M=p-u+d;for(let v=0;v!==o;v++){const T=a[_+v+o],E=a[_+v+l]*h,A=a[m+v+o],R=a[m+v]*h;s[v]=y*T+M*E+g*A+p*R}return s}}const f_=new Vt;class p_ extends Sh{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return f_.fromArray(s).normalize().toArray(s),s}}const fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},es={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sc={9728:Qt,9729:Ot,9984:kc,9985:Pr,9986:Ds,9987:Cn},bc={33071:Rn,33648:Br,10497:et},Ia={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ii={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},m_={CUBICSPLINE:void 0,LINEAR:zs,STEP:Hs},Ua={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function g_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new be({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Kn})),r.DefaultMaterial}function Mi(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function zn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function __(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;a.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;o.push(u)}if(s){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],u=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function v_(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function y_(r){let e;const t=r.extensions&&r.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Na(t.attributes):e=r.indices+":"+Na(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Na(r.targets[n]);return e}function Na(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Do(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function M_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const x_=new Be;class S_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new W0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Au(this.options.manager):this.textureLoader=new Iu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Vs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Mi(s,o,i),zn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(Os.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Ia[i.type],o=es[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new gt(c,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=Ia[i.type],c=es[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(f&&f!==d){const p=Math.floor(u/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let M=t.cache.get(y);M||(_=new c(o,p*f,i.count*f/h),M=new nu(_,f/h),t.cache.add(y,M)),g=new Vo(M,l,u%f/h,m)}else o===null?_=new c(i.count*l):_=new c(o,u,i.count*l),g=new gt(_,l,m);if(i.sparse!==void 0){const p=Ia.SCALAR,y=es[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,T=new y(a[1],M,i.sparse.count*p),E=new c(a[2],v,i.sparse.count*l);o!==null&&(g=new gt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,R=T.length;A<R;A++){const S=T[A];if(g.setX(S,E[A*l]),l>=2&&g.setY(S,E[A*l+1]),l>=3&&g.setZ(S,E[A*l+2]),l>=4&&g.setW(S,E[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const u=(s.samplers||{})[a.sampler]||{};return h.magFilter=Sc[u.magFilter]||Ot,h.minFilter=Sc[u.minFilter]||Cn,h.wrapS=bc[u.wrapS]||et,h.wrapT=bc[u.wrapT]||et,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==Ot,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const u=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(u,f){let m=u;t.isImageBitmapLoader===!0&&(m=function(_){const g=new Dt(_);g.needsUpdate=!0,u(g)}),t.load(Os.resolveURL(d,s.path),m,void 0,f)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),zn(d,a),d.userData.mimeType=a.mimeType||M_(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Qe.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Yr,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Ko,Pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return be}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let a;const o={},l=s.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){const d=i[Qe.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,s,t))}else{const d=s.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Ht),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Ze)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=wt);const h=s.alphaMode||Ua.OPAQUE;if(h===Ua.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ua.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==yt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new we(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==yt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==yt){const d=s.emissiveFactor;o.emissive=new Me().setRGB(d[0],d[1],d[2],Ht)}return s.emissiveTexture!==void 0&&a!==yt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ze)),Promise.all(c).then(function(){const d=new a(o);return s.name&&(d.name=s.name),zn(d,s),t.associations.set(d,{materials:e}),s.extensions&&Mi(i,d,s),d})}createUniqueName(e){const t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return wc(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=y_(c),d=i[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=wc(new Mt,c,t),i[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?g_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,m=h.length;f<m;f++){const _=h[f],g=a[f];let p;const y=c[f];if(g.mode===fn.TRIANGLES||g.mode===fn.TRIANGLE_STRIP||g.mode===fn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new su(_,y):new B(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===fn.TRIANGLE_STRIP?p.geometry=Mc(p.geometry,jc):g.mode===fn.TRIANGLE_FAN&&(p.geometry=Mc(p.geometry,To));else if(g.mode===fn.LINES)p=new lh(_,y);else if(g.mode===fn.LINE_STRIP)p=new jo(_,y);else if(g.mode===fn.LINE_LOOP)p=new hu(_,y);else if(g.mode===fn.POINTS)p=new Yo(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&v_(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),zn(p,s),g.extensions&&Mi(i,p,g),t.assignFinalMaterial(p),d.push(p)}for(let f=0,m=d.length;f<m;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&Mi(i,d[0],s),d[0];const u=new nt;s.extensions&&Mi(i,u,s),t.associations.set(u,{meshes:e});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(xe.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Zr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),zn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const d=a[c];if(d){o.push(d);const u=new Be;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Xo(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],m=i.samplers[f.sampler],_=f.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(m),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],m=d[2],_=d[3],g=d[4],p=[];for(let y=0,M=u.length;y<M;y++){const v=u[y],T=f[y],E=m[y],A=_[y],R=g[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const S=n._createAnimationTracks(v,T,E,A,R);if(S)for(let x=0;x<S.length;x++)p.push(S[x])}return new yu(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,x_)});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new oh:c.length>1?h=new nt:c.length===1?h=c[0]:h=new xt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(s.name&&(h.userData.name=s.name,h.name=a),zn(h,s),s.extensions&&Mi(n,h,s),s.matrix!==void 0){const d=new Be;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new nt;n.name&&(s.name=i.createUniqueName(n.name)),zn(s,n),n.extensions&&Mi(t,s,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++)s.add(l[h]);const c=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof Pn||u instanceof Dt)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const a=[],o=e.name?e.name:e.uuid,l=[];ii[s.path]===ii.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let c;switch(ii[s.path]){case ii.weights:c=ls;break;case ii.rotation:c=cs;break;case ii.position:case ii.scale:c=hs;break;default:switch(n.itemSize){case 1:c=ls;break;case 2:case 3:default:c=hs;break}break}const h=i.interpolation!==void 0?m_[i.interpolation]:zs,d=this._getArrayFromAccessor(n);for(let u=0,f=l.length;u<f;u++){const m=new c(l[u]+"."+ii[s.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Do(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof cs?p_:Sh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function b_(r,e,t){const n=e.attributes,i=new Yn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){const h=Do(es[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new C,l=new C;for(let c=0,h=s.length;c<h;c++){const d=s[c];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){const _=Do(es[u.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new Ln;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function wc(r,e,t){const n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in n){const o=Lo[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){const a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return tt.workingColorSpace!==Ht&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),zn(r,e),b_(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?__(r,e.targets,t):r})}const Fa=new WeakMap;class w_ extends di{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){const s=new Vs(this.manager);s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,a=>{this.parse(a,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Ze,n).catch(n)}decodeDracoFile(e,t,n,i,s=Ht,a=()=>{}){const o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:s};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){const n=JSON.stringify(t);if(Fa.has(e)){const l=Fa.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i;const s=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(s,a).then(l=>(i=l,new Promise((c,h)=>{i._callbacks[s]={resolve:c,reject:h},i.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{i&&s&&this._releaseTask(i,s)}),Fa.set(e,{key:n,promise:o}),o}_createGeometry(e){const t=new Mt;e.index&&t.setIndex(new gt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const i=e.attributes[n],s=i.name,a=i.array,o=i.itemSize,l=new gt(a,o);s==="color"&&(this._assignVertexColorSpace(l,i.vertexColorSpace),l.normalized=!(a instanceof Float32Array)),t.setAttribute(s,l)}return t}_assignVertexColorSpace(e,t){if(t!==Ze)return;const n=new Me;for(let i=0,s=e.count;i<s;i++)n.fromBufferAttribute(e,i),tt.toWorkingColorSpace(n,Ze),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new Vs(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,s)=>{n.load(e,i,void 0,s)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{const i=n[0];e||(this.decoderConfig.wasmBinary=n[1]);const s=T_.toString(),a=["/* draco decoder */",i,"","/* worker */",s.substring(s.indexOf("{")+1,s.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(s){const a=s.data;switch(a.type){case"decode":i._callbacks[a.id].resolve(a);break;case"error":i._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,s){return i._taskLoad>s._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function T_(){let r,e;onmessage=function(a){const o=a.data;switch(o.type){case"init":r=o.decoderConfig,e=new Promise(function(h){r.onModuleLoaded=function(d){h({draco:d})},DracoDecoderModule(r)});break;case"decode":const l=o.buffer,c=o.taskConfig;e.then(h=>{const d=h.draco,u=new d.Decoder;try{const f=t(d,u,new Int8Array(l),c),m=f.attributes.map(_=>_.array.buffer);f.index&&m.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},m)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{d.destroy(u)}});break}};function t(a,o,l,c){const h=c.attributeIDs,d=c.attributeTypes;let u,f;const m=o.GetEncodedGeometryType(l);if(m===a.TRIANGULAR_MESH)u=new a.Mesh,f=o.DecodeArrayToMesh(l,l.byteLength,u);else if(m===a.POINT_CLOUD)u=new a.PointCloud,f=o.DecodeArrayToPointCloud(l,l.byteLength,u);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||u.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const _={index:null,attributes:[]};for(const g in h){const p=self[d[g]];let y,M;if(c.useUniqueIDs)M=h[g],y=o.GetAttributeByUniqueId(u,M);else{if(M=o.GetAttributeId(u,a[h[g]]),M===-1)continue;y=o.GetAttribute(u,M)}const v=i(a,o,u,g,p,y);g==="color"&&(v.vertexColorSpace=c.vertexColorSpace),_.attributes.push(v)}return m===a.TRIANGULAR_MESH&&(_.index=n(a,o,u)),a.destroy(u),_}function n(a,o,l){const h=l.num_faces()*3,d=h*4,u=a._malloc(d);o.GetTrianglesUInt32Array(l,d,u);const f=new Uint32Array(a.HEAPF32.buffer,u,h).slice();return a._free(u),{array:f,itemSize:1}}function i(a,o,l,c,h,d){const u=d.num_components(),m=l.num_points()*u,_=m*h.BYTES_PER_ELEMENT,g=s(a,h),p=a._malloc(_);o.GetAttributeDataArrayForAllPoints(l,d,g,_,p);const y=new h(a.HEAPF32.buffer,p,m).slice();return a._free(p),{name:c,array:y,itemSize:u}}function s(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}function Tc(r,e=28){const t=r.length,n=[],i=[],s=[];for(let c=0;c<t;c++){const h=r[c],d=c/(t-1);for(let u=0;u<=e;u++){const f=u/e,m=f*Math.PI*2,_=Math.sin(m),g=Math.cos(m);let p=0,y=0;if(g>=0){const M=Math.pow(g,.7),v=h.halfWMid*(1-M*.25)+h.halfWTop*(M*.25);p=Math.sign(_)*Math.pow(Math.abs(_),.74)*v;const T=(1-Math.abs(_))*h.crown;y=h.yMid+Math.pow(g,.62)*(h.yTop-h.yMid)+T*g}else{const M=-g,v=Math.pow(M,.85),T=h.halfWMid*(1-v*.14)+h.halfWBottom*(v*.14);p=Math.sign(_)*Math.pow(Math.abs(_),.78)*T,y=h.yMid-Math.pow(M,.74)*(h.yMid-h.yBottom)}n.push(p,y,h.z),i.push(f,d)}}const a=e+1;for(let c=0;c<t-1;c++)for(let h=0;h<e;h++){const d=c*a+h,u=d+1,f=d+a,m=f+1;s.push(d,f,u,u,f,m)}const o=(c,h)=>{const d=r[c],u=n.length/3;n.push(0,(d.yBottom+d.yTop)*.5,d.z),i.push(.5,.5);const f=c*a;for(let m=0;m<e;m++)h?s.push(u,f+m+1,f+m):s.push(u,f+m,f+m+1)};o(0,!1),o(t-1,!0);const l=new Mt;return l.setAttribute("position",new ut(n,3)),l.setAttribute("uv",new ut(i,2)),l.setIndex(s),l.computeVertexNormals(),l}function E_(){const r=document.createElement("canvas");r.width=128,r.height=256;const e=r.getContext("2d"),t=e.createRadialGradient(64,128,18,64,128,62);t.addColorStop(0,"rgba(0,0,0,0.92)"),t.addColorStop(.55,"rgba(0,0,0,0.52)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.save(),e.scale(1,2),e.fillRect(0,0,128,128),e.restore();const n=new Et(r);return n.colorSpace=Ze,n}function A_(){const r=document.createElement("canvas");r.width=64,r.height=64;const e=r.getContext("2d");e.fillStyle="#12151a",e.fillRect(0,0,64,64);for(let n=0;n<64;n+=8)for(let i=0;i<64;i+=8)e.fillStyle=(i+n)/8%2===0?"#242a34":"#14171d",e.fillRect(i,n,6,4),e.fillStyle=(i+n)/8%2===0?"#181c23":"#2a313c",e.fillRect(i,n+4,6,4);const t=new Et(r);return t.wrapS=et,t.wrapT=et,t.repeat.set(6,6),t.colorSpace=Ze,t}function R_(){const r=document.createElement("canvas");r.width=128,r.height=64;const e=r.getContext("2d");e.clearRect(0,0,128,64);for(let n=0;n<28;n++){e.strokeStyle=n%3===0?"rgba(180,190,200,0.8)":"rgba(18,18,22,0.85)",e.lineWidth=1+Math.random()*2.5;const i=8+Math.random()*48;e.beginPath(),e.moveTo(4+Math.random()*20,i),e.lineTo(75+Math.random()*48,i+(Math.random()-.5)*14),e.stroke()}const t=new Et(r);return t.colorSpace=Ze,t}class C_{gltfLoader;dracoLoader;shadowTex;carbonTex;scrapeTex;constructor(){this.gltfLoader=new V0,this.dracoLoader=new w_,this.dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/"),this.gltfLoader.setDRACOLoader(this.dracoLoader),this.shadowTex=E_(),this.carbonTex=A_(),this.scrapeTex=R_()}async loadVehicle(e,t){if(e.glbPath&&e.glbPath.trim().length>0)try{const i=await this.gltfLoader.loadAsync(e.glbPath),s=this.bindGLTFVehicle(i.scene,e);return this.applyPaint(s,t??{color:e.defaultColor,finish:e.defaultFinish,caliperColor:e.defaultCaliper,wheelTint:e.defaultWheelTint}),s}catch(i){console.warn(`[VehicleLoader] Failed loading ${e.glbPath}, using procedural hypercar:`,i)}const n=this.buildHypercar(e);return this.applyPaint(n,t??{color:e.defaultColor,finish:e.defaultFinish,caliperColor:e.defaultCaliper,wheelTint:e.defaultWheelTint}),n}bindGLTFVehicle(e,t){const n=new nt,i=new nt;n.add(i),i.add(e);const s=[],a=[],o=[];e.traverse(y=>{if(y instanceof B){y.castShadow=!0,y.receiveShadow=!0;const M=Array.isArray(y.material)?y.material:[y.material];for(const v of M)v.name===t.nodes.bodyMaterial&&v instanceof Bt?s.push(v):v.name===t.nodes.headlights&&v instanceof be?a.push(v):v.name===t.nodes.brakeLights&&v instanceof be&&o.push(v)}});const l=y=>{const M=e.getObjectByName(y)??new nt,v=new nt;return v.position.copy(M.position),M.position.set(0,0,0),v.add(M),i.add(v),{pivot:v,spinner:M}},c=l(t.nodes.wheels.fl),h=l(t.nodes.wheels.fr),d=l(t.nodes.wheels.rl),u=l(t.nodes.wheels.rr),f=e.getObjectByName(t.nodes.steeringWheel)??new nt,m=e.getObjectByName(t.nodes.cockpitAnchor)??new xt;m.parent||(m.position.set(-.34,1,-.05),i.add(m));const{canvas:_,ctx:g,texture:p}=this.createDashCanvas();return{root:n,bodyGroup:i,bodyMesh:null,bodyOrigPositions:null,wingGroup:null,scrapeDecals:[],damage:{front:0,rear:0,left:0,right:0,total:0},bodyMaterials:s,wheelPivots:{fl:c.pivot,fr:h.pivot,rl:d.pivot,rr:u.pivot},wheelSpinners:{fl:c.spinner,fr:h.spinner,rl:d.spinner,rr:u.spinner},wheelMaterials:[],caliperMaterials:[],brakeDiscMaterials:[],steeringWheel:f,headlightMeshes:[],headlightMaterials:a,brakeLightMaterials:o,headlightBeams:[],headlightCones:[],exhaustTips:[],nitroFlames:[],exteriorCabinMeshes:[],cockpitAnchor:m,dashSpeedCanvas:_,dashSpeedCtx:g,dashSpeedTexture:p,spec:t}}createDashCanvas(){const e=document.createElement("canvas");e.width=256,e.height=96;const t=e.getContext("2d"),n=new Et(e);return n.colorSpace=Ze,{canvas:e,ctx:t,texture:n}}updateDashDisplay(e,t,n,i){const s=e.dashSpeedCtx;s.fillStyle="#070b12",s.fillRect(0,0,256,96);const a=Math.round(232*Math.min(1,Math.max(0,i)));s.fillStyle="#182233",s.fillRect(12,10,232,10),s.fillStyle=i>.88?"#ff3a3a":i>.65?"#ffaa2b":"#28d8ff",s.fillRect(12,10,a,10),s.fillStyle="#f4f8ff",s.font='bold 50px "JetBrains Mono", monospace',s.textAlign="right",s.fillText(Math.round(t).toString(),170,74),s.fillStyle="#7a90b0",s.font="bold 14px Inter, sans-serif",s.textAlign="left",s.fillText("KM/H",176,52),s.fillStyle="#ffb347",s.font='bold 30px "Chakra Petch", sans-serif',s.fillText(n<=0?"N":`G${n}`,176,80),e.dashSpeedTexture.needsUpdate=!0}buildHypercar(e){const t=new nt,n=new nt;t.add(n);const{length:i,width:s,height:a}=e.dimensions,o=s*.5,l=i*.5,c=e.archetype==="hyper_curve",h=e.archetype==="wedge_v12",d=e.archetype==="track_gt",u=e.archetype==="jdm_coupe",f=e.archetype==="muscle_gt",m=c,_=h||d,g=d,p=h,y=c&&!e.isElectric,M=new Bt({color:e.defaultColor,metalness:.88,roughness:.12,clearcoat:1,clearcoatRoughness:.025,reflectivity:1,envMapIntensity:1.85}),v=new Bt({color:"#11151d",metalness:.72,roughness:.18,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.5}),T=new be({map:this.carbonTex,color:"#1b1f27",metalness:.44,roughness:.3,envMapIntensity:1.25}),E=new be({color:"#e5ecf6",metalness:.96,roughness:.1}),A=new be({color:"#090b0f",metalness:.3,roughness:.72}),R=new Bt({color:"#09111f",metalness:.38,roughness:.03,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.92,envMapIntensity:2.2}),S=new be({color:"#f5fbff",emissive:"#dff2ff",emissiveIntensity:4,roughness:.08}),x=new be({color:"#7a0a10",emissive:"#ff1b2d",emissiveIntensity:3.2,roughness:.14}),L=new be({color:e.defaultWheelTint,metalness:.92,roughness:.18,envMapIntensity:1.6}),N=new be({color:"#14161a",metalness:.06,roughness:.78}),F=new be({color:e.defaultCaliper,metalness:.55,roughness:.24}),H=new be({color:"#8f98a6",metalness:.92,roughness:.22,emissive:"#ff4a00",emissiveIntensity:0}),G=new be({color:"#181b21",roughness:.85}),I=m?.88:.8,Y=m?.48:.4,W=m?.92:.87,ne=[{z:-l,halfWBottom:o*.76,halfWMid:o*.82,halfWTop:o*(m?.68:.72),yBottom:.19,yMid:.3,yTop:Y,crown:m?.06:.02},{z:-l+.36,halfWBottom:o*.93,halfWMid:o*.98,halfWTop:o*.88,yBottom:.17,yMid:.4,yTop:Y+.14,crown:m?.07:.03},{z:-l+.98,halfWBottom:o*.98,halfWMid:o*1.05,halfWTop:o*.95,yBottom:.17,yMid:.52,yTop:I-.11,crown:.05},{z:-.78,halfWBottom:o*.92,halfWMid:o*.96,halfWTop:o*.88,yBottom:.17,yMid:.52,yTop:I-.05,crown:.04},{z:0,halfWBottom:o*W,halfWMid:o*(W+.03),halfWTop:o*.88,yBottom:.17,yMid:.52,yTop:I-.03,crown:.03},{z:.88,halfWBottom:o*1,halfWMid:o*1.08,halfWTop:o*.99,yBottom:.18,yMid:.55,yTop:I+.03,crown:.04},{z:l-.52,halfWBottom:o*.98,halfWMid:o*1.04,halfWTop:o*.96,yBottom:.21,yMid:.54,yTop:I-.01,crown:.03},{z:l-.08,halfWBottom:o*.9,halfWMid:o*.96,halfWTop:o*.88,yBottom:.25,yMid:.5,yTop:I-.08,crown:.02},{z:l,halfWBottom:o*.86,halfWMid:o*.9,halfWTop:o*.82,yBottom:.26,yMid:.48,yTop:I-.12,crown:.01}],se=Tc(ne,_?18:28),pe=new Float32Array(se.getAttribute("position").array),Ee=new B(se,M);if(Ee.castShadow=!0,Ee.receiveShadow=!0,n.add(Ee),m){for(const ct of[-1,1]){const it=new B(new oi(.46,.032,10,24,Math.PI*1.15),E);it.rotation.y=ct>0?Math.PI/2:-Math.PI/2,it.rotation.z=(ct>0,-Math.PI*.58),it.position.set(ct*(o*.96),.56,.05),n.add(it);const At=new B(new re(.08,.48,1.38),v);At.position.set(ct*(o*.95),.54,.92),n.add(At)}const ie=new B(new oi(.24,.038,10,22,Math.PI*1.2),E);ie.rotation.z=-Math.PI*.1,ie.position.set(0,.34,-l-.01);const le=new B(new Xs(.23,18),A);le.position.set(0,.34,-l-.02),le.rotation.y=Math.PI,n.add(ie,le);const Ae=new B(new re(.05,.06,1.45),E);Ae.position.set(0,a-.02,.85),Ae.rotation.x=.18,n.add(Ae)}const Ue=[{z:m?-1.16:-1.32,halfWBottom:o*.72,halfWMid:o*.68,halfWTop:o*.54,yBottom:I-.1,yMid:I-.04,yTop:I+.02,crown:.03},{z:-.44,halfWBottom:o*.76,halfWMid:o*.72,halfWTop:o*.55,yBottom:I-.05,yMid:I+.18,yTop:a-.03,crown:.05},{z:.22,halfWBottom:o*.75,halfWMid:o*.7,halfWTop:o*.53,yBottom:I-.04,yMid:I+.19,yTop:a,crown:.05},{z:.9,halfWBottom:o*.72,halfWMid:o*.66,halfWTop:o*.48,yBottom:I-.03,yMid:I+.1,yTop:a-.17,crown:.03},{z:1.62,halfWBottom:o*.62,halfWMid:o*.56,halfWTop:o*.42,yBottom:I-.06,yMid:I-.01,yTop:I+.03,crown:.02}],K=new B(Tc(Ue,_?14:20),R);K.castShadow=!0,n.add(K);const te=new B(new re(s*.5,.052,m?.92:.78),g?T:m?v:M);if(te.position.set(0,a+.005,-.06),te.castShadow=!0,n.add(te),_){for(let ie=0;ie<5;ie++){const le=new B(new re(s*.48,.028,.13),T);le.position.set(0,a-.18-ie*.048,.92+ie*.21),le.rotation.x=.24,n.add(le)}for(const ie of[-1,1]){const le=new B(new re(.11,.34,.76),T);le.position.set(ie*(o*.95),.48,.2),le.rotation.y=ie*.12,n.add(le)}}const me=new B(new re(s*1.04,.045,.58),T);me.position.set(0,.15,-l+.16),n.add(me);const ae=new B(new re(s*1.02,.018,.08),F);ae.position.set(0,.152,-l-.11),n.add(ae);for(const ie of[-1,1]){const le=new B(new re(.15,.052,e.wheelbase-.32),T);le.position.set(ie*(o*.98),.16,0);const Ae=new B(new re(.22,.068,.16),T);Ae.position.set(ie*(o*.96),I+.04,-.68);const ct=new B(new re(.16,.032,.06),T);ct.position.set(ie*(o*.84),I-.01,-.68),n.add(le,Ae,ct)}const Ce=new B(new re(s*.92,.23,.34),T);Ce.position.set(0,.24,l-.02),n.add(Ce);for(let ie=-3;ie<=3;ie++){const le=new B(new re(.032,.22,.38),A);le.position.set(ie*(s*.125),.24,l+.05),n.add(le)}let Pe=null;if(g||p||y||u||f){Pe=new nt;const ie=g?s*1.12:u?s*.98:p?s*.96:s*.9,le=g?a+.07:u?I+.32:p?I+.28:f?I+.1:I+.16,Ae=g?.42:u?.32:.26,ct=new B(new re(ie,.042,Ae),f?M:T);ct.position.set(0,le,l-.12),ct.rotation.x=g?.14:.08,ct.castShadow=!0,Pe.add(ct);for(const it of[-1,1]){const At=new B(new re(.04,le-I+.1,.2),T);At.position.set(it*(ie*.28),(le+I-.04)*.5,l-.16);const cn=new B(new re(.035,g?.34:.18,Ae+.12),g||u?M:T);cn.position.set(it*(ie*.5),le-.02,l-.12),Pe.add(At,cn)}n.add(Pe)}if(f)for(const ie of[-.18,.18]){const le=new B(new re(.22,.02,i*.92),v);le.position.set(ie,I-.01,0),n.add(le)}if(g){const ie=new B(new re(.045,.26,1),T);ie.position.set(0,a-.14,.9),n.add(ie)}const Ne=[],Xe=m?.52:.44,Oe=-l+.28;for(const ie of[-1,1])if(_){const le=new B(new re(.42,.048,.12),S);le.position.set(ie*(o*.65),Xe,Oe-.06),le.rotation.y=ie*-.26;const Ae=new B(new re(.24,.042,.1),S);Ae.position.set(ie*(o*.56),Xe+.055,Oe-.02),Ae.rotation.z=ie*.52,n.add(le,Ae),Ne.push(le)}else if(u||f){const le=new B(new re(.46,.1,.12),S);le.position.set(ie*(o*.66),Xe+.04,Oe-.05),n.add(le),Ne.push(le)}else for(let le=0;le<4;le++){const Ae=new B(new re(.075,.048,.09),S);Ae.position.set(ie*(o*.52+le*.095),Xe,Oe-.06+le*.025),n.add(Ae),le===0&&Ne.push(Ae)}const at=new B(new re(s*.88,.28,.1),A);at.position.set(0,I-.24,l+.02),n.add(at);const D=l+.08;if(m){const ie=new B(new re(s*.84,.058,.08),x);ie.position.set(0,I-.21,D),n.add(ie);for(const le of[-1,1]){const Ae=new B(new re(.18,.09,.09),x);Ae.position.set(le*(o*.72),I-.21,D+.004),n.add(Ae)}}else if(u)for(const ie of[-1,1])for(const le of[.46,.72]){const Ae=new B(new oi(.082,.022,8,20),x);Ae.position.set(ie*(o*le),I-.22,D),n.add(Ae)}else if(f)for(const ie of[-1,1])for(const le of[.42,.58,.74]){const Ae=new B(new re(.06,.16,.08),x);Ae.position.set(ie*(o*le),I-.22,D),n.add(Ae)}else for(const ie of[-1,1]){const le=new B(new re(.26,.052,.08),x);le.position.set(ie*(o*.44),I-.22,D);const Ae=new B(new re(.26,.048,.08),x);Ae.position.set(ie*(o*.68),I-.15,D),Ae.rotation.z=ie*.48;const ct=new B(new re(.26,.048,.08),x);ct.position.set(ie*(o*.68),I-.29,D),ct.rotation.z=ie*-.48,n.add(le,Ae,ct)}const qt=[],je=[],Ye=new Ft(.062,.068,.2,_?6:16);Ye.rotateX(Math.PI/2);const Le=new be({color:"#dce4ef",metalness:.96,roughness:.14}),ft=new Vn(.11,1.4,12);ft.rotateX(Math.PI/2),ft.translate(0,0,.68);const Re=new yt({color:e.isElectric?"#00e5ff":"#35a8ff",transparent:!0,opacity:0,blending:Ti,depthWrite:!1}),P=y||f?[-.3,-.14,.14,.3]:p||u?[-.26,.26]:g?[-.18,.18]:[],b=p?I-.22:g?.38:.27;for(const ie of P){const le=new B(Ye,Le);le.position.set(ie,b,l+.11),n.add(le),qt.push(le);const Ae=new B(ft,Re.clone());Ae.position.copy(le.position),Ae.visible=!1,n.add(Ae),je.push(Ae)}const z=new yt({map:this.scrapeTex,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),Z=[],Q=(ie,le,Ae,ct)=>{const it=new B(new sn(ie,le),z.clone());it.position.set(Ae[0],Ae[1],Ae[2]),it.rotation.y=ct,it.visible=!1,n.add(it),Z.push(it)};Q(1.1,.36,[0,.42,-l-.04],Math.PI),Q(1.2,.36,[0,.48,l+.12],0),Q(1.4,.38,[-o-.02,.48,-.15],-Math.PI/2),Q(1.4,.38,[o+.02,.48,-.15],Math.PI/2);const j=Math.max(I-.02,a-.28),Te=new B(new re(s*.68,.22,.4),G);Te.position.set(0,j-.08,-.68),n.add(Te);const{canvas:he,ctx:ve,texture:Je}=this.createDashCanvas(),ee=new B(new sn(.34,.125),new yt({map:Je}));ee.position.set(-.34,j+.05,-.49),ee.rotation.x=-.14,n.add(ee);const ge=new nt;ge.position.set(-.34,j-.02,-.34),ge.add(new B(new oi(.145,.019,10,24),T),new B(new re(.11,.07,.03),G));const De=new B(new re(.025,.042,.04),F);De.position.set(0,.145,0),ge.add(De),n.add(ge);const ke=new xt;ke.position.set(-.34,j+.22,.12),n.add(ke);const _e=(ie,le)=>{const Ae=new nt,ct=new nt,it=e.wheelRadius,At=le?.35:.29,cn=ie?-1:1,ms=new Ft(it,it,At,32);ms.rotateZ(Math.PI/2);const Ri=new B(ms,N);Ri.castShadow=!0,Ri.receiveShadow=!0,ct.add(Ri);const $n=new B(new oi(it*.75,.02,10,28),E);$n.rotation.y=Math.PI/2,$n.position.x=cn*(At*.48),ct.add($n);const gs=new Ft(it*.73,it*.73,At*.9,24,1,!0);gs.rotateZ(Math.PI/2),ct.add(new B(gs,L));const ui=_?5:10,Ys=new re(.036,it*.7,_?.068:.034);for(let vs=0;vs<ui;vs++){const ys=vs/ui*Math.PI*2,w=new B(Ys,L);w.position.set(cn*(At*.39),Math.cos(ys)*it*.35,Math.sin(ys)*it*.35),w.rotation.x=ys,ct.add(w)}const _s=new Ft(it*.16,it*.18,.06,16);_s.rotateZ(Math.PI/2);const $s=new B(_s,F);$s.position.x=cn*(At*.42),ct.add($s);const Zs=new Ft(it*.56,it*.56,.04,24);Zs.rotateZ(Math.PI/2);const Qs=new B(Zs,H);Qs.position.x=cn*(At*.16),ct.add(Qs);const Js=new B(new re(.1,it*.44,it*.25),F);return Js.position.set(cn*(At*.22),.06,le?-it*.38:it*.38),Ae.add(Js),Ae.add(ct),{pivot:Ae,spinner:ct}},$e=-e.wheelbase*.5,Ve=e.wheelbase*.5,ot=e.trackWidth*.5+.1,U=_e(!0,!1);U.pivot.position.set(-ot,e.wheelRadius,$e);const oe=_e(!1,!1);oe.pivot.position.set(ot,e.wheelRadius,$e);const q=_e(!0,!0);q.pivot.position.set(-ot-.04,e.wheelRadius,Ve);const $=_e(!1,!0);$.pivot.position.set(ot+.04,e.wheelRadius,Ve),t.add(U.pivot,oe.pivot,q.pivot,$.pivot);const ue=[],de=[],He=new Vn(3.2,26,20,1,!0);He.rotateX(Math.PI/2),He.translate(0,0,-13);const St=new Wt({transparent:!0,depthWrite:!1,blending:Ti,side:wt,uniforms:{uColor:{value:new Me("#dceeff")}},vertexShader:`
        varying vec2 vUv; varying vec3 vNormal; varying vec3 vViewDir;
        void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vNormal = normalize(normalMatrix * normal); vViewDir = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }
      `,fragmentShader:`
        uniform vec3 uColor; varying vec2 vUv; varying vec3 vNormal; varying vec3 vViewDir;
        void main() { float df = pow(clamp(vUv.y, 0.0, 1.0), 1.8) * (1.0 - smoothstep(0.92, 1.0, vUv.y)); float ef = pow(abs(dot(vNormal, vViewDir)), 1.65); gl_FragColor = vec4(uColor, df * ef * 0.14); }
      `});for(const ie of[-1,1]){const le=new fh("#eef6ff",42,72,Math.PI*.22,.62,1.25);le.position.set(ie*(o*.66),Xe,Oe-.15),le.target.position.set(ie*1.1,0,-36),n.add(le,le.target),ue.push(le);const Ae=new B(He,St);Ae.position.set(ie*(o*.66),Xe-.02,Oe-.22),Ae.rotation.x=-.07,n.add(Ae),de.push(Ae)}const Rt=new B(new sn(s*1.38,i*1.24),new yt({map:this.shadowTex,transparent:!0,depthWrite:!1,opacity:.72}));return Rt.rotation.x=-Math.PI/2,Rt.position.y=.025,t.add(Rt),{root:t,bodyGroup:n,bodyMesh:Ee,bodyOrigPositions:pe,wingGroup:Pe,scrapeDecals:Z,damage:{front:0,rear:0,left:0,right:0,total:0},bodyMaterials:[M],wheelPivots:{fl:U.pivot,fr:oe.pivot,rl:q.pivot,rr:$.pivot},wheelSpinners:{fl:U.spinner,fr:oe.spinner,rl:q.spinner,rr:$.spinner},wheelMaterials:[L],caliperMaterials:[F],brakeDiscMaterials:[H],steeringWheel:ge,headlightMeshes:Ne,headlightMaterials:[S],brakeLightMaterials:[x],headlightBeams:ue,headlightCones:de,exhaustTips:qt,nitroFlames:je,exteriorCabinMeshes:[K,te],cockpitAnchor:ke,dashSpeedCanvas:he,dashSpeedCtx:ve,dashSpeedTexture:Je,spec:e}}applyImpactDamage(e,t,n){const i=Math.max(.06,n*.36),s=Math.min(1,e.damage[t]+i);e.damage[t]=s,e.damage.total=Math.min(1,e.damage.total+n*.28);const a=t==="front"?0:t==="rear"?1:t==="left"?2:3,o=e.scrapeDecals[a];if(o&&(o.visible=s>.1,o.material.opacity=Math.min(.92,s*1.15)),t==="rear"&&e.wingGroup&&s>.25&&(e.wingGroup.rotation.z=.08*s,e.wingGroup.rotation.x=-.06*s),t==="front"&&s>.55&&e.headlightMeshes[0]&&(e.headlightMeshes[0].visible=!1),!e.bodyMesh||!e.bodyOrigPositions)return;const l=e.bodyMesh.geometry.getAttribute("position"),c=l.array,h=e.bodyOrigPositions,{length:d,width:u}=e.spec.dimensions,f=d*.5,m=u*.5;for(let _=0;_<l.count;_++){const g=_*3,p=h[g],y=h[g+1],M=h[g+2];let v=0;const T=.65+.35*Math.sin(p*17.3+M*13.7+y*9.1);if(t==="front"&&M<-f*.45){const E=xe.clamp((-M-f*.45)/(f*.55),0,1);v=E*E*s*.28*T,c[g+2]=Math.max(c[g+2],M+v),c[g+1]=y+v*.14}else if(t==="rear"&&M>f*.45){const E=xe.clamp((M-f*.45)/(f*.55),0,1);v=E*E*s*.24*T,c[g+2]=Math.min(c[g+2],M-v)}else t==="left"&&p<-m*.55?(v=xe.clamp((-p-m*.55)/(m*.52),0,1)*s*.22*T,c[g]=Math.max(c[g],p+v)):t==="right"&&p>m*.55&&(v=xe.clamp((p-m*.55)/(m*.52),0,1)*s*.22*T,c[g]=Math.min(c[g],p-v))}l.needsUpdate=!0,e.bodyMesh.geometry.computeVertexNormals()}repairVehicle(e){if(e.damage={front:0,rear:0,left:0,right:0,total:0},e.bodyMesh&&e.bodyOrigPositions){const t=e.bodyMesh.geometry.getAttribute("position");t.array.set(e.bodyOrigPositions),t.needsUpdate=!0,e.bodyMesh.geometry.computeVertexNormals()}e.wingGroup&&e.wingGroup.rotation.set(0,0,0);for(const t of e.headlightMeshes)t.visible=!0;for(const t of e.scrapeDecals)t.visible=!1,t.material.opacity=0}applyPaint(e,t){const i={metallic:{metalness:.88,roughness:.12,clearcoat:1,clearcoatRoughness:.025,iridescence:0},matte:{metalness:.18,roughness:.68,clearcoat:.1,clearcoatRoughness:.45,iridescence:0},pearlescent:{metalness:.78,roughness:.1,clearcoat:1,clearcoatRoughness:.02,iridescence:1}}[t.finish];for(const s of e.bodyMaterials)s.color.set(t.color),s.metalness=i.metalness,s.roughness=i.roughness,s.clearcoat=i.clearcoat,s.clearcoatRoughness=i.clearcoatRoughness,s.iridescence=i.iridescence,s.needsUpdate=!0;for(const s of e.caliperMaterials)s.color.set(t.caliperColor);for(const s of e.wheelMaterials)s.color.set(t.wheelTint)}setLightsState(e,t,n,i){const s=t?i?4.2:1.6:.08;for(const o of e.headlightMaterials)o.emissiveIntensity=s;for(const o of e.headlightBeams)o.visible=t&&i;for(const o of e.headlightCones)o.visible=t&&i;const a=n?7:t?3.2:1.2;for(const o of e.brakeLightMaterials)o.emissiveIntensity=a}disposeRig(e){e.dashSpeedTexture.dispose(),e.root.traverse(t=>{if(t instanceof B){t.geometry.dispose();const n=Array.isArray(t.material)?t.material:[t.material];for(const i of n)i.dispose()}})}}class P_{ctx=null;masterGain=null;engineGain=null;engineFilter=null;dryGain=null;wetGain=null;osc1=null;osc2=null;oscSub=null;evOsc=null;windGain=null;windFilter=null;screechGain=null;screechFilter=null;noiseBuffer=null;volume=.7;muted=!1;profile="jdm_turbo";initialized=!1;lastWhooshTime=0;unlock(){if(this.initialized){this.ctx?.state==="suspended"&&this.ctx.resume();return}try{const e=window.AudioContext||window.webkitAudioContext,t=new e;this.ctx=t;const n=t.createGain();n.gain.value=this.muted?0:this.volume,n.connect(t.destination),this.masterGain=n;const i=t.createGain();i.gain.value=1,i.connect(n),this.dryGain=i;const s=t.createGain();s.gain.value=0;const a=t.createConvolver();a.buffer=this.createTunnelImpulse(t,1.35),s.connect(a),a.connect(n),this.wetGain=s,this.noiseBuffer=this.createNoiseBuffer(t,2);const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=900,o.Q.value=2.2;const l=t.createGain();l.gain.value=.001,o.connect(l),l.connect(i),l.connect(s),this.engineFilter=o,this.engineGain=l;const c=t.createOscillator();c.type="sawtooth";const h=t.createOscillator();h.type="triangle";const d=t.createOscillator();d.type="sine";const u=t.createOscillator();u.type="sine";const f=t.createGain();f.gain.value=.45;const m=t.createGain();m.gain.value=0,c.connect(o),h.connect(o),d.connect(f),f.connect(o),u.connect(m),m.connect(o),c.start(),h.start(),d.start(),u.start(),this.osc1=c,this.osc2=h,this.oscSub=d,this.evOsc=u;const _=t.createBufferSource();_.buffer=this.noiseBuffer,_.loop=!0;const g=t.createBiquadFilter();g.type="bandpass",g.frequency.value=500,g.Q.value=.8;const p=t.createGain();p.gain.value=0,_.connect(g),g.connect(p),p.connect(i),_.start(),this.windFilter=g,this.windGain=p;const y=t.createBufferSource();y.buffer=this.noiseBuffer,y.loop=!0;const M=t.createBiquadFilter();M.type="bandpass",M.frequency.value=1850,M.Q.value=6.5;const v=t.createGain();v.gain.value=0,y.connect(M),M.connect(v),v.connect(i),v.connect(s),y.start(),this.screechFilter=M,this.screechGain=v,this.initialized=!0}catch{}}createNoiseBuffer(e,t){const n=Math.floor(e.sampleRate*t),i=e.createBuffer(1,n,e.sampleRate),s=i.getChannelData(0);for(let a=0;a<n;a++)s[a]=Math.random()*2-1;return i}createTunnelImpulse(e,t){const n=Math.floor(e.sampleRate*t),i=e.createBuffer(2,n,e.sampleRate);for(let s=0;s<2;s++){const a=i.getChannelData(s);for(let o=0;o<n;o++)a[o]=(Math.random()*2-1)*Math.pow(1-o/n,2.3)}return i}setProfile(e){this.profile=e}setVolume(e,t){this.volume=Math.max(0,Math.min(1,e)),this.muted=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.04)}update(e,t,n,i,s,a,o,l,c){if(!this.initialized||!this.ctx||!this.engineGain||!this.osc1||!this.osc2||!this.oscSub||!this.evOsc||!this.engineFilter)return;const h=this.ctx.currentTime;if(!c){this.engineGain.gain.setTargetAtTime(.001,h,.1),this.windGain?.gain.setTargetAtTime(0,h,.1),this.screechGain?.gain.setTargetAtTime(0,h,.1);return}const d=Math.max(.05,Math.min(1.1,t/Math.max(1e3,n)));if(this.profile==="ev_hyper"){const m=120+d*1150;this.osc1.type="sine",this.osc2.type="triangle",this.osc1.frequency.setTargetAtTime(m,h,.03),this.osc2.frequency.setTargetAtTime(m*2.02,h,.03),this.oscSub.frequency.setTargetAtTime(m*.5,h,.03),this.evOsc.frequency.setTargetAtTime(m*1.5,h,.03),this.engineFilter.frequency.setTargetAtTime(600+d*2200,h,.04),this.engineGain.gain.setTargetAtTime(.04+i*.08+(a?.05:0),h,.05)}else{const m=this.profile==="v12_scream"?78+d*290:this.profile==="track_aero"?88+d*315:54+d*205;this.osc1.type="sawtooth",this.osc2.type=this.profile==="jdm_turbo"?"square":"sawtooth",this.osc1.frequency.setTargetAtTime(m,h,.025),this.osc2.frequency.setTargetAtTime(m*(this.profile==="v12_scream"?1.5:1.008),h,.025),this.oscSub.frequency.setTargetAtTime(m*.5,h,.025),this.evOsc.frequency.setTargetAtTime(m*2,h,.025),this.engineFilter.frequency.setTargetAtTime(340+d*2100+i*900+(a?800:0),h,.04),this.engineGain.gain.setTargetAtTime(.08+i*.14+d*.06+(a?.05:0),h,.04)}this.wetGain?.gain.setTargetAtTime(o?.58:.02,h,.18),this.dryGain?.gain.setTargetAtTime(o?.85:1,h,.18);const u=Math.max(0,Math.min(.22,(e-50)/300*.2));this.windGain?.gain.setTargetAtTime(u,h,.08),this.windFilter?.frequency.setTargetAtTime(320+e*4.2,h,.08);const f=s?Math.min(.11,.04+e/260*.06):0;this.screechGain?.gain.setTargetAtTime(f,h,.05),this.screechFilter?.frequency.setTargetAtTime(1600+Math.min(800,e*2.2),h,.05),l<7&&e>120&&h-this.lastWhooshTime>.35&&(this.playTrafficWhoosh(e),this.lastWhooshTime=h)}playShiftPop(){if(!this.ctx||!this.noiseBuffer||!this.dryGain||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(this.profile==="jdm_turbo"?2400:1200,e),n.frequency.exponentialRampToValueAtTime(420,e+.16),n.Q.value=3.2;const i=this.ctx.createGain();i.gain.setValueAtTime(.18,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(n),n.connect(i),i.connect(this.dryGain),t.start(e),t.stop(e+.19)}playCollision(e){if(!this.ctx||!this.noiseBuffer||!this.dryGain||this.muted)return;const t=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(700+e*900,t),i.frequency.exponentialRampToValueAtTime(120,t+.25);const s=this.ctx.createGain();s.gain.setValueAtTime(.28*e,t),s.gain.exponentialRampToValueAtTime(.001,t+.26),n.connect(i),i.connect(s),s.connect(this.dryGain),n.start(t),n.stop(t+.28)}playTrafficWhoosh(e){if(!this.ctx||!this.noiseBuffer||!this.dryGain||this.muted)return;const t=this.ctx.currentTime,n=this.ctx.createBufferSource();n.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass";const s=600+e*3;i.frequency.setValueAtTime(s,t),i.frequency.exponentialRampToValueAtTime(220,t+.34),i.Q.value=1.6;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(.14,t+.06),a.gain.exponentialRampToValueAtTime(.001,t+.35),n.connect(i),i.connect(a),a.connect(this.dryGain),n.start(t),n.stop(t+.36)}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}const Oa=["chase_near","chase_far","bumper","cockpit"],L_={chase_near:"Chase Near",chase_far:"Chase Far",bumper:"Hood / Bumper",cockpit:"Cockpit"};class D_{mode="chase_near";shakeIntensity=0;currentPos=new C(0,14,10);currentLook=new C(0,11,-10);desiredPos=new C;desiredLook=new C;tmpOffset=new C;tmpLookOffset=new C;baseFov=62;cycleMode(){const e=Oa.indexOf(this.mode);return this.mode=Oa[(e+1)%Oa.length],this.mode}addShake(e){this.shakeIntensity=Math.min(1,this.shakeIntensity+e)}snapTo(e,t,n){this.computeTargets(t,n),this.currentPos.copy(this.desiredPos),this.currentLook.copy(this.desiredLook),e.position.copy(this.currentPos),e.lookAt(this.currentLook)}computeTargets(e,t){const n=e.worldQuat,i=e.worldPos,s=xe.clamp(e.getSpeedKmh()/350,0,1);this.mode==="chase_near"?(this.tmpOffset.set(0,2.25+s*.25,6.2+(e.nitroActive?.85:0)+s*.55),this.tmpLookOffset.set(0,1.05,-14),this.desiredPos.copy(i).add(this.tmpOffset.applyQuaternion(n)),this.desiredLook.copy(i).add(this.tmpLookOffset.applyQuaternion(n))):this.mode==="chase_far"?(this.tmpOffset.set(0,3.4+s*.4,9.2+(e.nitroActive?1.1:0)+s*.8),this.tmpLookOffset.set(0,1.1,-18),this.desiredPos.copy(i).add(this.tmpOffset.applyQuaternion(n)),this.desiredLook.copy(i).add(this.tmpLookOffset.applyQuaternion(n))):this.mode==="bumper"?(this.tmpOffset.set(0,.92,-1.65),this.tmpLookOffset.set(0,.78,-28),this.desiredPos.copy(i).add(this.tmpOffset.applyQuaternion(n)),this.desiredLook.copy(i).add(this.tmpLookOffset.applyQuaternion(n))):(t.cockpitAnchor.getWorldPosition(this.desiredPos),this.tmpLookOffset.set(-.34,t.cockpitAnchor.position.y-.04,-26),this.desiredLook.copy(i).add(this.tmpLookOffset.applyQuaternion(n)))}update(e,t,n,i){this.computeTargets(n,i);const s=this.mode==="bumper"||this.mode==="cockpit";if(s)this.currentPos.copy(this.desiredPos),this.currentLook.copy(this.desiredLook);else{const f=1-Math.exp(-10.5*e),m=1-Math.exp(-14*e);this.currentPos.lerp(this.desiredPos,f),this.currentLook.lerp(this.desiredLook,m)}const a=n.getSpeedKmh(),o=this.baseFov+xe.clamp(a/350,0,1)*(s?16:13)+(n.nitroActive?8.5:0);t.fov=xe.lerp(t.fov,o,Math.min(1,e*6)),t.updateProjectionMatrix(),this.shakeIntensity=Math.max(0,this.shakeIntensity-e*3.2);const l=(Math.random()-.5)*this.shakeIntensity*.48,c=(Math.random()-.5)*this.shakeIntensity*.42,h=a>250?(a-250)/150*.025:0,d=(Math.random()-.5)*h,u=(Math.random()-.5)*h;t.position.set(this.currentPos.x+l+d,this.currentPos.y+c+u,this.currentPos.z),t.lookAt(this.currentLook)}}class I_{points;pool=[];maxCount;positions;colors;sizes;cursor=0;constructor(e=500){this.maxCount=e,this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*3),this.sizes=new Float32Array(e);for(let i=0;i<e;i++)this.pool.push({active:!1,life:0,maxLife:1,pos:new C(0,-1e3,0),vel:new C,size:1,color:new Me(1,1,1),gravity:0,kind:"smoke"}),this.positions[i*3+1]=-1e3;const t=new Mt;t.setAttribute("position",new gt(this.positions,3)),t.setAttribute("color",new gt(this.colors,3)),t.setAttribute("size",new gt(this.sizes,1));const n=new Yr({size:.72,map:this.createSoftParticleTexture(),vertexColors:!0,transparent:!0,opacity:.62,blending:Ti,depthWrite:!1,sizeAttenuation:!0});this.points=new Yo(t,n),this.points.frustumCulled=!1}createSoftParticleTexture(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,30);n.addColorStop(0,"rgba(255,255,255,1.0)"),n.addColorStop(.35,"rgba(255,255,255,0.55)"),n.addColorStop(.7,"rgba(255,255,255,0.14)"),n.addColorStop(1,"rgba(255,255,255,0.0)"),t.fillStyle=n,t.fillRect(0,0,64,64);const i=new Et(e);return i.colorSpace=Ze,i}alloc(){const e=this.pool[this.cursor];return this.cursor=(this.cursor+1)%this.maxCount,e.active=!0,e}emitSparks(e,t,n=18){for(let i=0;i<n;i++){const s=this.alloc();s.kind="spark",s.life=0,s.maxLife=.25+Math.random()*.35,s.pos.copy(e),s.vel.set(t.x*(4+Math.random()*8)+(Math.random()-.5)*9,2+Math.random()*6,t.z*(4+Math.random()*8)+(Math.random()-.5)*9),s.gravity=-16,s.size=.55,s.color.setRGB(2.8,1.5+Math.random()*.8,.3)}}emitSmoke(e,t=1){const n=this.alloc();n.kind="smoke",n.life=0,n.maxLife=.55+Math.random()*.45,n.pos.copy(e),n.vel.set((Math.random()-.5)*1.4,.8+Math.random()*1.1,(Math.random()-.5)*1.4),n.gravity=.6,n.size=1.2*t,n.color.setRGB(.45,.47,.52)}emitSpray(e,t=1){for(let n=0;n<t;n++){const i=this.alloc();i.kind="spray",i.life=0,i.maxLife=.28+Math.random()*.22,i.pos.copy(e),i.vel.set((Math.random()-.5)*1.8,1+Math.random()*1.8,(Math.random()-.5)*1.6),i.gravity=-4.5,i.size=.65,i.color.setRGB(.28,.36,.48)}}emitNitroFlame(e,t){const n=this.alloc();n.kind="flame",n.life=0,n.maxLife=.14+Math.random()*.08,n.pos.copy(e),n.vel.set((Math.random()-.5)*.8,(Math.random()-.5)*.8,(Math.random()-.5)*.8),n.gravity=0,n.size=.85,t?n.color.setRGB(.2,2.2,3):n.color.setRGB(.5,1.5,3)}update(e){for(let t=0;t<this.maxCount;t++){const n=this.pool[t];if(!n.active)continue;if(n.life+=e,n.life>=n.maxLife){n.active=!1,this.positions[t*3+1]=-1e3,this.colors[t*3]=0,this.colors[t*3+1]=0,this.colors[t*3+2]=0;continue}n.vel.y+=n.gravity*e,n.pos.addScaledVector(n.vel,e);const i=1-n.life/n.maxLife;this.positions[t*3]=n.pos.x,this.positions[t*3+1]=n.pos.y,this.positions[t*3+2]=n.pos.z,this.colors[t*3]=n.color.r*i,this.colors[t*3+1]=n.color.g*i,this.colors[t*3+2]=n.color.b*i,this.sizes[t]=n.size*i}this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("color").needsUpdate=!0,this.points.geometry.getAttribute("size").needsUpdate=!0}dispose(){this.points.geometry.dispose(),this.points.material.dispose()}}class U_{mesh;maxSegments=480;cursor=0;positions;lastLeft=new C;lastRight=new C;hasLast=!1;constructor(){this.positions=new Float32Array(this.maxSegments*6*3);const e=new Mt;e.setAttribute("position",new gt(this.positions,3));const t=new yt({color:"#090a0d",transparent:!0,opacity:.56,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});this.mesh=new B(e,t),this.mesh.frustumCulled=!1}pushQuad(e,t,n,i){const s=i*.5,a=e.x-n.x*s,o=e.y,l=e.z-n.z*s,c=e.x+n.x*s,h=e.y,d=e.z+n.z*s,u=t.x-n.x*s,f=t.y,m=t.z-n.z*s,_=t.x+n.x*s,g=t.y,p=t.z+n.z*s,y=this.cursor*18,M=this.positions;M[y]=a,M[y+1]=o,M[y+2]=l,M[y+3]=c,M[y+4]=h,M[y+5]=d,M[y+6]=u,M[y+7]=f,M[y+8]=m,M[y+9]=c,M[y+10]=h,M[y+11]=d,M[y+12]=_,M[y+13]=g,M[y+14]=p,M[y+15]=u,M[y+16]=f,M[y+17]=m,this.cursor=(this.cursor+1)%this.maxSegments}emit(e,t,n,i){if(!i){this.hasLast=!1;return}if(this.hasLast){const s=e.distanceTo(this.lastLeft);s>.35&&s<8&&(this.pushQuad(this.lastLeft,e,n,.28),this.pushQuad(this.lastRight,t,n,.28),this.mesh.geometry.getAttribute("position").needsUpdate=!0)}this.lastLeft.copy(e),this.lastRight.copy(t),this.hasLast=!0}clear(){this.positions.fill(0),this.hasLast=!1,this.mesh.geometry.getAttribute("position").needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}}class N_{rainLines;snowPoints;maxDrops;rainPositions;rainOffsets;activeDrops=0;maxFlakes=900;snowPositions;snowOffsets;activeFlakes=0;snowTime=0;speedCanvas;speedCtx;speedAngles=[];speedSeeds=[];constructor(e,t=1500){this.maxDrops=t,this.rainPositions=new Float32Array(t*2*3),this.rainOffsets=new Float32Array(t*3);for(let o=0;o<t;o++)this.rainOffsets[o*3]=(Math.random()-.5)*64,this.rainOffsets[o*3+1]=Math.random()*26,this.rainOffsets[o*3+2]=(Math.random()-.5)*76;const n=new Mt;n.setAttribute("position",new gt(this.rainPositions,3));const i=new Ko({color:"#a8cef5",transparent:!0,opacity:.36,depthWrite:!1,blending:Ti});this.rainLines=new lh(n,i),this.rainLines.frustumCulled=!1,this.rainLines.visible=!1,this.snowPositions=new Float32Array(this.maxFlakes*3),this.snowOffsets=new Float32Array(this.maxFlakes*3);for(let o=0;o<this.maxFlakes;o++)this.snowOffsets[o*3]=(Math.random()-.5)*70,this.snowOffsets[o*3+1]=Math.random()*28,this.snowOffsets[o*3+2]=(Math.random()-.5)*80;const s=new Mt;s.setAttribute("position",new gt(this.snowPositions,3));const a=new Yr({color:"#ffffff",size:.36,transparent:!0,opacity:.85,depthWrite:!1});this.snowPoints=new Yo(s,a),this.snowPoints.frustumCulled=!1,this.snowPoints.visible=!1,this.speedCanvas=e,this.speedCtx=e.getContext("2d");for(let o=0;o<42;o++)this.speedAngles.push(o/42*Math.PI*2+Math.random()*.14),this.speedSeeds.push(Math.random());this.resizeSpeedCanvas()}resizeSpeedCanvas(){const e=Math.min(window.devicePixelRatio||1,1.5);this.speedCanvas.width=Math.floor(window.innerWidth*e),this.speedCanvas.height=Math.floor(window.innerHeight*e),this.speedCanvas.style.width="100%",this.speedCanvas.style.height="100%"}setRain(e,t){this.activeDrops=e?Math.min(this.maxDrops,t):0,this.rainLines.visible=this.activeDrops>0,this.rainLines.geometry.setDrawRange(0,this.activeDrops*2)}setSnow(e,t=650){this.activeFlakes=e?Math.min(this.maxFlakes,t):0,this.snowPoints.visible=this.activeFlakes>0,this.snowPoints.geometry.setDrawRange(0,this.activeFlakes)}updateRain(e,t,n,i){if(this.activeDrops>0&&(this.rainLines.visible=!i,!i)){const a=1.6+Math.min(2.8,n*.032),o=Math.min(1.6,n*.025);for(let l=0;l<this.activeDrops;l++){let c=this.rainOffsets[l*3],h=this.rainOffsets[l*3+1],d=this.rainOffsets[l*3+2];h-=30*e,d+=n*.55*e,h<-4&&(h=22+Math.random()*6,c=(Math.random()-.5)*64,d=-52+Math.random()*28),d>24&&(d-=76),this.rainOffsets[l*3]=c,this.rainOffsets[l*3+1]=h,this.rainOffsets[l*3+2]=d;const u=t.x+c,f=t.y+h,m=t.z+d,_=l*6;this.rainPositions[_]=u,this.rainPositions[_+1]=f,this.rainPositions[_+2]=m,this.rainPositions[_+3]=u,this.rainPositions[_+4]=f-a,this.rainPositions[_+5]=m+o}this.rainLines.geometry.getAttribute("position").needsUpdate=!0}if(this.activeFlakes>0&&(this.snowPoints.visible=!i,!i)){this.snowTime+=e;for(let s=0;s<this.activeFlakes;s++){let a=this.snowOffsets[s*3],o=this.snowOffsets[s*3+1],l=this.snowOffsets[s*3+2];o-=(3.8+s%5*.45)*e,a+=Math.sin(this.snowTime*1.4+s)*1.4*e,l+=n*.42*e,o<-3&&(o=22+Math.random()*6,a=(Math.random()-.5)*70,l=-55+Math.random()*30),l>25&&(l-=80),this.snowOffsets[s*3]=a,this.snowOffsets[s*3+1]=o,this.snowOffsets[s*3+2]=l,this.snowPositions[s*3]=t.x+a,this.snowPositions[s*3+1]=t.y+o,this.snowPositions[s*3+2]=t.z+l}this.snowPoints.geometry.getAttribute("position").needsUpdate=!0}}updateSpeedLines(e,t,n){const i=this.speedCtx,s=this.speedCanvas.width,a=this.speedCanvas.height;i.clearRect(0,0,s,a);const o=t?140:215;if(e<o)return;const l=Math.min(1,(e-o)/(t?110:140))*(t?1.2:.72),c=s*.5,h=a*.5,d=Math.min(s,a)*.36,u=Math.hypot(c,h);i.save(),i.lineCap="round";for(let f=0;f<this.speedAngles.length;f++){const m=this.speedAngles[f],_=(n*8+this.speedSeeds[f]*10)%1,g=d+_*(u-d)*.38,p=g+(u-d)*(.28+this.speedSeeds[f]*.34);i.strokeStyle=t?`rgba(110, 215, 255, ${.22*l*(1-_*.45)})`:`rgba(235, 244, 255, ${.14*l*(1-_*.45)})`,i.lineWidth=(1.2+this.speedSeeds[f]*1.8)*l,i.beginPath(),i.moveTo(c+Math.cos(m)*g,h+Math.sin(m)*g),i.lineTo(c+Math.cos(m)*p,h+Math.sin(m)*p),i.stroke()}i.restore()}dispose(){this.rainLines.geometry.dispose(),this.rainLines.material.dispose(),this.snowPoints.geometry.dispose(),this.snowPoints.material.dispose()}}const Ec={type:"change"},tl={type:"start"},bh={type:"end"},Cr=new Ws,Ac=new ai,F_=Math.cos(70*xe.DEG2RAD),Lt=new C,en=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ka=1e-6;class O_ extends Xu{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Vt,this._lastTargetPosition=new C,this._quat=new Vt().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jl,this._sphericalDelta=new jl,this._scale=1,this._panOffset=new C,this._rotateStart=new we,this._rotateEnd=new we,this._rotateDelta=new we,this._panStart=new we,this._panEnd=new we,this._panDelta=new we,this._dollyStart=new we,this._dollyEnd=new we,this._dollyDelta=new we,this._dollyDirection=new C,this._mouse=new we,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=B_.bind(this),this._onPointerDown=k_.bind(this),this._onPointerUp=H_.bind(this),this._onContextMenu=K_.bind(this),this._onMouseWheel=V_.bind(this),this._onKeyDown=W_.bind(this),this._onTouchStart=X_.bind(this),this._onTouchMove=q_.bind(this),this._onMouseDown=z_.bind(this),this._onMouseMove=G_.bind(this),this._interceptControlDown=j_.bind(this),this._interceptControlUp=Y_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ec),this.update(),this.state=vt.NONE}update(e=null){const t=this.object.position;Lt.copy(t).sub(this.target),Lt.applyQuaternion(this._quat),this._spherical.setFromVector3(Lt),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=en:n>Math.PI&&(n-=en),i<-Math.PI?i+=en:i>Math.PI&&(i-=en),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Lt.setFromSpherical(this._spherical),Lt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Lt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Lt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Lt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Cr.origin.copy(this.object.position),Cr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cr.direction))<F_?this.object.lookAt(this.target):(Ac.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cr.intersectPlane(Ac,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ka||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ka||this._lastTargetPosition.distanceToSquared(this.target)>ka?(this.dispatchEvent(Ec),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?en/60*this.autoRotateSpeed*e:en/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Lt.setFromMatrixColumn(t,0),Lt.multiplyScalar(-e),this._panOffset.add(Lt)}_panUp(e,t){this.screenSpacePanning===!0?Lt.setFromMatrixColumn(t,1):(Lt.setFromMatrixColumn(t,0),Lt.crossVectors(this.object.up,Lt)),Lt.multiplyScalar(e),this._panOffset.add(Lt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Lt.copy(i).sub(this.target);let s=Lt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(en*this._rotateDelta.x/t.clientHeight),this._rotateUp(en*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(en*this._rotateDelta.x/t.clientHeight),this._rotateUp(en*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new we,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function k_(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function B_(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function H_(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bh),this.state=vt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function z_(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=vt.DOLLY;break;case $i.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=vt.ROTATE}break;case $i.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(tl)}function G_(r){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function V_(r){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(r.preventDefault(),this.dispatchEvent(tl),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(bh))}function W_(r){this.enabled!==!1&&this._handleKeyDown(r)}function X_(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=vt.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=vt.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(tl)}function q_(r){switch(this._trackPointer(r),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=vt.NONE}}function K_(r){this.enabled!==!1&&r.preventDefault()}function j_(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Y_(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class $_{scene=new Go;carMount=new nt;controls=null;turntableAngle=.55;autoRotate=!0;lightRingMat;disposed=!1;constructor(e,t){this.scene.background=new Me("#090d14"),this.scene.fog=new jr("#090d14",.028);const n=new uh("#c4daf7","#1a1c22",.85);this.scene.add(n);const i=new Fs("#fff5e6",2.4);i.position.set(6,10,8),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),i.shadow.camera.near=1,i.shadow.camera.far=30;const s=6;i.shadow.camera.left=-s,i.shadow.camera.right=s,i.shadow.camera.top=s,i.shadow.camera.bottom=-s,this.scene.add(i);const a=new Fs("#4ba8ff",1.5);a.position.set(-7,5,-7),this.scene.add(a);const o=new Fs("#ff9a4a",1);o.position.set(7,3,-6),this.scene.add(o);const l=new be({color:"#141922",roughness:.32,metalness:.55}),c=new B(new Xs(36,48),l);c.rotation.x=-Math.PI/2,c.receiveShadow=!0,this.scene.add(c);const h=new B(new Ft(3.45,3.65,.22,64),new be({color:"#202630",roughness:.28,metalness:.65}));h.position.y=.11,h.receiveShadow=!0,this.scene.add(h),this.lightRingMat=new yt({color:new Me(1.4,1.8,2.2)});const d=new B(new oi(3.52,.035,12,96),this.lightRingMat);d.rotation.x=Math.PI/2,d.position.y=.22,this.scene.add(d);const u=new sn(7.2,.75),f=new yt({color:new Me(2.1,2.2,2.4),side:wt});for(let _=-1;_<=1;_++){const g=new B(u,f);g.position.set(_*2.4,5.2,0),g.rotation.x=Math.PI/2,this.scene.add(g)}const m=new B(new Ft(16,16,10,48,1,!0),new be({color:"#10151f",roughness:.82,metalness:.18,side:Xt}));m.position.y=5,this.scene.add(m),this.carMount.position.set(0,.22,0),this.scene.add(this.carMount),this.controls=new O_(e,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.enablePan=!1,this.controls.minDistance=4.6,this.controls.maxDistance=11.2,this.controls.minPolarAngle=.22,this.controls.maxPolarAngle=Math.PI*.48,this.controls.target.set(0,.9,0),this.controls.addEventListener("start",()=>{this.autoRotate=!1})}activate(e,t){this.scene.environment=t,this.autoRotate=!0,e.fov=44,e.position.set(5.4,2.25,5.6),e.updateProjectionMatrix(),this.controls&&(this.controls.enabled=!0,this.controls.target.set(0,.9,0),this.controls.update())}deactivate(){this.controls&&(this.controls.enabled=!1)}update(e){this.disposed||(this.autoRotate&&(this.turntableAngle+=e*.22),this.carMount.rotation.y=this.turntableAngle,this.controls?.update())}dispose(){this.disposed=!0,this.controls?.dispose(),this.scene.traverse(e=>{if(e instanceof B){e.geometry.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t)n.dispose()}})}}class Z_{tmpPos=new C;tmpNormal=new C;resolve(e,t,n,i,s,a){const o=t.halfRoadWidth,l=e.spec.dimensions.width*.5,c=e.spec.dimensions.length*.5,h=o-l-.14;if(Math.abs(e.lateral)>h){const m=Math.sign(e.lateral),_=Math.abs(e.lateral)-h;e.lateral=m*h;const g=Math.abs(e.speedLateral)+Math.abs(e.headingOffset)*e.speedForward*.65,p=xe.clamp((g+_*9)/22,.12,.92);e.headingOffset*=.4,e.speedLateral=-m*Math.min(4.2,Math.abs(e.speedLateral)*.45+1.2),e.speedForward*=1-xe.clamp(.015+p*.08,0,.12),this.tmpPos.copy(e.worldPos).addScaledVector(e.currentFrame.right,m*l),this.tmpNormal.copy(e.currentFrame.right).multiplyScalar(-m),s({type:"guardrail",zone:m>0?"right":"left",intensity:p,relSpeedMs:g,worldPos:this.tmpPos.clone(),normal:this.tmpNormal.clone()})}const d=Math.min(e.prevS,e.s),u=Math.max(e.prevS,e.s),f=e.getSpeedKmh();for(const m of n.pool){if(!m.active)continue;const _=c+m.length*.5,g=l+m.width*.5,p=u>=m.s-_&&d<=m.s+_,y=Math.abs(e.lateral-m.lateral),M=e.heightAboveRoad>m.height*.85;if(p&&y<g&&!M){const v=e.lateral>=m.lateral?1:-1;if(m.isOncoming){const T=e.speedForward+Math.abs(m.speedMs),E=xe.clamp(T/68,.55,1);e.lateral=xe.clamp(m.lateral+v*(g+.35),-h,h),e.speedLateral=v*6.5,e.speedForward=Math.max(8,e.speedForward*.38),s({type:"traffic",zone:"front",intensity:E,relSpeedMs:T,worldPos:e.worldPos.clone().addScaledVector(e.currentFrame.tangent,c),normal:e.currentFrame.tangent.clone().negate()})}else if(e.prevS-m.s<-_*.65&&e.speedForward>m.speedMs){const A=Math.max(4,e.speedForward-m.speedMs);e.s=m.s-_-.16,e.speedForward=Math.max(8,e.speedForward-A*.56-4),e.speedLateral+=v*4.2;const R=xe.clamp(A/46,.25,1);s({type:"traffic",zone:"front",intensity:R,relSpeedMs:A,worldPos:e.worldPos.clone().addScaledVector(e.currentFrame.tangent,c),normal:e.currentFrame.tangent.clone().negate()})}else{const A=Math.max(3,Math.abs(e.speedLateral)+Math.abs(e.speedForward-m.speedMs)*.35);e.lateral=xe.clamp(m.lateral+v*(g+.14),-h,h),e.speedLateral=v*Math.max(3.8,Math.abs(e.speedLateral)*.55),e.headingOffset=v*-.1,e.speedForward*=.88;const R=xe.clamp(A/28,.22,.82);s({type:"traffic",zone:v>0?"left":"right",intensity:R,relSpeedMs:A,worldPos:e.worldPos.clone().addScaledVector(e.currentFrame.right,-v*l),normal:e.currentFrame.right.clone().multiplyScalar(v)})}m.nearMissedByPlayer=!0}else if(!m.nearMissedByPlayer&&f>95&&e.s>m.s+_*.35&&e.prevS<=m.s+_*1.1&&y>=g&&y<g+2.4){m.nearMissedByPlayer=!0;const v=m.isOncoming?1.8:1,T=Math.round(f*1.4*v);a(T)}}if(i)for(const m of i.racers){if(!m.active)continue;const _=c+2.35,g=l+1.02,p=u>=m.s-_&&d<=m.s+_,y=Math.abs(e.lateral-m.lateral),M=Math.abs(e.heightAboveRoad-m.heightAboveRoad)>1.25;if(p&&y<g&&!M){const v=e.lateral>=m.lateral?1:-1,T=Math.max(2,Math.abs(e.speedForward-m.speedMs)),E=xe.clamp(T/38+.14,.16,.72);e.lateral=xe.clamp(m.lateral+v*(g+.12),-h,h),m.lateral=xe.clamp(m.lateral-v*.45,-h,h),e.speedLateral=v*3.5;const A=e.prevS<m.s-_*.6;A&&e.speedForward>m.speedMs&&(e.speedForward=Math.max(10,e.speedForward-T*.35),m.speedMs=Math.min(m.maxSpeedMs*1.05,m.speedMs+T*.25)),s({type:"rival",zone:A?"front":v>0?"left":"right",intensity:E,relSpeedMs:T,worldPos:e.worldPos.clone().addScaledVector(e.currentFrame.right,-v*l),normal:e.currentFrame.right.clone().multiplyScalar(v)})}}}}const Mn=50,ri=5,Ba=Mn/ri;class Q_{config;rampDensityScale=1;chunkFrames=new Map;tunnelCache=new Map;bridgeCache=new Map;rampCache=new Map;seed;lastChunkEnd=new Map;constructor(e,t=42,n=1){this.config=e,this.seed=t,this.rampDensityScale=n;for(let i=-4;i<=26;i++)this.ensureChunk(i)}get roadWidth(){return this.config.lanes*this.config.laneWidth+this.config.shoulderWidth*2}get halfRoadWidth(){return this.roadWidth*.5}getLaneOffset(e){return-(this.config.lanes*this.config.laneWidth)*.5+(e+.5)*this.config.laneWidth}hash(e){const t=Math.sin((e+this.seed)*127.1+311.7)*43758.5453123;return t-Math.floor(t)}getRampsForChunk(e){const t=this.rampCache.get(e);if(t)return t;const n=[];if(e<5||this.isChunkTunnel(e))return this.rampCache.set(e,n),n;const i=Math.max(5,Math.round(this.config.rampIntervalChunks/this.rampDensityScale));if((e%i+i)%i===0){const o=this.hash(e*7.13+3.1)>.42,l=e*Mn;if(o){const c=this.config.lanes>=5?2:1,h=Math.max(1,this.config.lanes-c),d=c+Math.floor(this.hash(e*11.3)*h),u=this.config.laneWidth*.62,f=xe.clamp(this.getLaneOffset(d),-this.halfRoadWidth+u+1,this.halfRoadWidth-u-1);n.push({kind:"jump_ramp",sStart:l+10,length:13.5,height:1.55,lateralCenter:f,halfWidth:u,chunkIndex:e})}else n.push({kind:"speed_breaker",sStart:l+20,length:4.8,height:.42,lateralCenter:0,halfWidth:this.halfRoadWidth-.6,chunkIndex:e})}return this.rampCache.set(e,n),n}sampleRampAt(e,t){const n=Math.floor(e/Mn);for(let i=n-1;i<=n;i++){const s=this.getRampsForChunk(i);for(const a of s)if(e>=a.sStart&&e<=a.sStart+a.length&&Math.abs(t-a.lateralCenter)<=a.halfWidth){const o=(e-a.sStart)/a.length;if(a.kind==="jump_ramp"){const l=a.height*Math.pow(o,1.35),c=a.height*1.35*Math.pow(Math.max(.05,o),.35)/a.length;return{height:l,slope:c,ramp:a}}else{const l=a.height*Math.sin(o*Math.PI),c=a.height*Math.PI*Math.cos(o*Math.PI)/a.length;return{height:l,slope:c,ramp:a}}}}return{height:0,slope:0,ramp:null}}evalCurvature(e,t){const n=this.config.curvatureScale,i=Math.sin(e*.0052+.7)*.0038,s=Math.sin(e*.0118+2.1)*.0029,a=Math.cos(e*.0027-.5)*.0022;let o=(i+s+a)*n;const l=this.config.id==="hakone"||this.config.id==="alpine_snow"?.92:this.config.id==="wangan"?.38:.72;return Math.abs(t)>l*.55&&(o-=t*.0034),xe.clamp(o,-.009,.009)}evalHeight(e){const t=this.config.elevationScale;if(this.config.id==="hakone"||this.config.id==="alpine_snow")return Math.sin(e*.0042)*14*t+Math.sin(e*.0095+1.3)*5.8*t+Math.cos(e*.0021)*9*t;if(this.config.id==="green_valley")return 6+Math.sin(e*.0038)*11*t+Math.sin(e*.0085+.9)*4.5*t;if(this.config.id==="desert_hot")return 4+Math.sin(e*.0032)*7.5*t+Math.cos(e*.0074)*3*t;if(this.config.id==="wangan"){const n=(e%1600+1600)%1600;return 12+(n>350&&n<1050?Math.sin((n-350)/700*Math.PI)*18:0)+Math.sin(e*.0025)*2.5*t}return 10+Math.sin(e*.0038+.5)*5*t+Math.sin(e*.0082)*2.2*t}isChunkTunnel(e){if(!this.config.hasTunnels||e<4)return!1;const t=this.tunnelCache.get(e);if(t!==void 0)return t;const n=this.config.id==="osaka"?11:18,i=(e%n+n)%n,s=Math.floor(e/n),o=this.hash(s*3.7)<(this.config.id==="osaka"?.85:.65)&&i>=2&&i<2+this.config.tunnelLength;return this.tunnelCache.set(e,o),o}isChunkBridge(e){if(!this.config.hasSuspensionBridge)return!1;const t=this.bridgeCache.get(e);if(t!==void 0)return t;const i=((e+.5)*Mn%1600+1600)%1600,s=i>=350&&i<=1050;return this.bridgeCache.set(e,s),s}ensureChunk(e){const t=this.chunkFrames.get(e);if(t)return t;let n,i;if(e===0)n=new C(0,this.evalHeight(0),0),i=0;else if(e>0){const d=this.lastChunkEnd.get(e-1);if(d)n=d.pos.clone(),i=d.yaw;else{const u=this.ensureChunk(e-1),f=u[u.length-1];n=f.position.clone(),i=f.yaw}}else{const u=this.ensureChunk(e+1)[0];i=0,n=new C(u.position.x,this.evalHeight(e*Mn),u.position.z+Mn)}const s=[],a=n.clone();let o=i;const l=this.isChunkTunnel(e),c=this.isChunkBridge(e);for(let d=0;d<=Ba;d++){const u=e*Mn+d*ri,f=this.evalHeight(u);a.y=f;const m=e<0?0:this.evalCurvature(u,o),_=this.evalHeight(u+ri),g=Math.atan2(_-f,ri),p=Math.cos(g),y=Math.sin(g),M=-Math.sin(o)*p,v=y,T=-Math.cos(o)*p,E=new C(M,v,T).normalize(),A=l?0:xe.clamp(-m*14*this.config.bankingScale,-.14,.14),R=new C(Math.cos(o),0,-Math.sin(o)),S=new C().crossVectors(R,E).normalize();S.y<0&&S.negate();const x=R.clone().applyAxisAngle(E,A).normalize(),L=new C().crossVectors(x,E).normalize();s.push({s:u,position:a.clone(),tangent:E,right:x,up:L,curvature:m,bank:A,yaw:o,inTunnel:l,onBridge:c}),d<Ba&&(o+=m*ri,a.x+=-Math.sin(o)*ri,a.z+=-Math.cos(o)*ri)}this.chunkFrames.set(e,s);const h=s[s.length-1];return this.lastChunkEnd.set(e,{pos:h.position.clone(),yaw:h.yaw,y:h.position.y}),s}pruneBefore(e){for(const t of this.chunkFrames.keys())t<e-1&&(this.chunkFrames.delete(t),this.lastChunkEnd.delete(t),this.rampCache.delete(t))}sampleAt(e,t){const n=Math.floor(e/Mn),i=this.ensureChunk(n),s=e-n*Mn,a=xe.clamp(s/ri,0,Ba-1e-4),o=Math.floor(a),l=o+1,c=a-o,h=i[o],d=i[l];return t.s=e,t.position.lerpVectors(h.position,d.position,c),t.tangent.lerpVectors(h.tangent,d.tangent,c).normalize(),t.right.lerpVectors(h.right,d.right,c).normalize(),t.up.lerpVectors(h.up,d.up,c).normalize(),t.curvature=xe.lerp(h.curvature,d.curvature,c),t.bank=xe.lerp(h.bank,d.bank,c),t.yaw=xe.lerp(h.yaw,d.yaw,c),t.inTunnel=h.inTunnel,t.onBridge=h.onBridge,t}getWorldPoint(e,t,n,i){const s=i??this.sampleAt(e,wh());i&&this.sampleAt(e,i),n.copy(s.position).addScaledVector(s.right,t)}}function wh(){return{s:0,position:new C,tangent:new C(0,0,-1),right:new C(1,0,0),up:new C(0,1,0),curvature:0,bank:0,yaw:0,inTunnel:!1,onBridge:!1}}const Rc=1.225,J_=15.8;class ev{spec;s=20;prevS=20;lateral=0;prevLateral=0;headingOffset=0;heightAboveRoad=0;verticalVel=0;airborne=!1;airPitch=0;airTime=0;jumpStartS=0;lastJumpDistanceM=0;bestJumpDistanceM=0;justLandedIntensity=0;justLandedDistanceM=0;wrecked=!1;speedForward=0;speedLateral=0;angularVel=0;gear=1;rpm=1e3;shiftCooldown=0;manualMode=!1;nitro=1;nitroActive=!1;bodyPitch=0;bodyPitchVel=0;bodyRoll=0;bodyRollVel=0;wheelSpinAngle=0;visualSteerAngle=0;brakeTemp=0;drifting=!1;slipAngle=0;throttle=0;brake=0;distanceM=0;peakSpeedKmh=0;shiftPopEvent=!1;worldPos=new C;worldQuat=new Vt;currentFrame=wh();prevRampHeight=0;prevRampSlope=0;rampLaunchCooldown=0;tmpBasis=new Be;tmpForward=new C;tmpRight=new C;tmpUp=new C;tmpQuatYaw=new Vt;tmpQuatPitch=new Vt;tmpQuatLocal=new Vt;tmpEuler=new En(0,0,0,"YXZ");yAxis=new C(0,1,0);xAxis=new C(1,0,0);constructor(e){this.spec=e,this.reset(20,0)}setSpec(e){this.spec=e,this.gear=Math.min(this.gear,e.gears),this.rpm=Math.max(e.idleRpm,this.rpm)}reset(e,t=0,n=0){this.s=e,this.prevS=e,this.lateral=t,this.prevLateral=t,this.headingOffset=0,this.speedForward=Math.max(0,n),this.speedLateral=0,this.angularVel=0,this.heightAboveRoad=0,this.verticalVel=0,this.airborne=!1,this.airPitch=0,this.airTime=0,this.jumpStartS=e,this.lastJumpDistanceM=0,this.justLandedIntensity=0,this.justLandedDistanceM=0,this.prevRampHeight=0,this.prevRampSlope=0,this.rampLaunchCooldown=0,this.wrecked=!1,this.gear=n>18?2:1,this.rpm=Math.max(this.spec.idleRpm,n>18?this.spec.redlineRpm*.45:this.spec.idleRpm),this.shiftCooldown=0,this.bodyPitch=0,this.bodyPitchVel=0,this.bodyRoll=0,this.bodyRollVel=0,this.drifting=!1,this.slipAngle=0,this.brakeTemp=0}lookupTorque(e,t){if(t<=e[0].rpm)return e[0].torque;for(let n=0;n<e.length-1;n++){const i=e[n],s=e[n+1];if(t<=s.rpm){const a=(t-i.rpm)/Math.max(1,s.rpm-i.rpm);return i.torque+(s.torque-i.torque)*a}}return e[e.length-1].torque}step(e,t,n,i=1,s=!1){this.prevS=this.s,this.prevLateral=this.lateral,this.shiftPopEvent=!1,this.justLandedIntensity=0,this.justLandedDistanceM=0,this.rampLaunchCooldown=Math.max(0,this.rampLaunchCooldown-e),n.sampleAt(this.s,this.currentFrame);const a=this.spec,o=Math.max(0,this.speedForward),l=o*3.6,c=s||this.wrecked?0:t.throttle,h=s?0:this.wrecked?.65:t.brake,d=s||this.wrecked?0:t.steer,u=!s&&!this.wrecked&&t.nitro,f=!s&&(this.wrecked||t.handbrake);if(this.throttle=c,this.brake=h,u&&this.nitro>.03)this.nitroActive=!0,this.nitro=Math.max(0,this.nitro-e*.22);else{this.nitroActive=!1;const Ne=this.drifting?.14:0;this.nitro=Math.min(1,this.nitro+e*(.12+Ne+Math.min(.06,l/4800)))}this.shiftCooldown=Math.max(0,this.shiftCooldown-e),this.manualMode&&!s&&!this.wrecked&&(t.shiftUpPressed&&this.gear<a.gears&&this.shiftCooldown<=0&&(this.gear++,this.shiftCooldown=.12,this.shiftPopEvent=!0),t.shiftDownPressed&&this.gear>1&&this.shiftCooldown<=0&&(this.gear--,this.shiftCooldown=.12));const m=a.gearRatios[Math.max(0,Math.min(a.gears-1,this.gear-1))],_=o/(2*Math.PI*a.wheelRadius)*60,g=Math.max(a.idleRpm+c*1400,_*m*a.finalDrive);if(this.rpm=xe.lerp(this.rpm,Math.min(a.maxRpm,g),Math.min(1,e*18)),!this.manualMode&&this.shiftCooldown<=0&&!this.airborne){const Ne=a.isElectric?a.redlineRpm*.88:a.redlineRpm*.92,Xe=a.isElectric?a.redlineRpm*.34:a.redlineRpm*.42;this.rpm>=Ne&&this.gear<a.gears&&(c>.1||this.nitroActive)?(this.gear++,this.shiftCooldown=.14,a.isElectric||(this.shiftPopEvent=!0)):this.rpm<Xe&&this.gear>1&&(this.gear--,this.shiftCooldown=.14)}const p=this.airborne?0:xe.clamp(i,.65,1.1),y=this.lookupTorque(a.torqueCurve,this.rpm)*1.55,M=this.nitroActive?Math.max(c,1):c,v=this.shiftCooldown>.08&&!a.isElectric?.65:1,T=M>.1&&l<110?a.massKg*8.2*M:0,E=Math.max(T,y*m*a.finalDrive*.92/a.wheelRadius*M*v)*p,A=(a.topSpeedKmh+(this.nitroActive?45:0))/3.6,R=o>A-10?xe.clamp((A-o)/10,0,1):1,S=this.nitroActive&&!this.airborne?a.massKg*11.4*p:this.nitroActive?a.massKg*2.2:0,x=.5*Rc*a.dragCoefficient*a.frontalArea*o*o*.62,L=.5*Rc*a.downforceFactor*a.frontalArea*o*o,N=this.airborne?0:.008*(a.massKg*9.81+L)*(o>.1?1:0);let F=h*a.brakeForceN*1.25*p;f&&!this.airborne&&(F+=a.brakeForceN*.45*p);const H=!this.airborne&&M<.05&&o>.5?a.massKg*.65:0;let G=E*R+S-x-N-H;h>.05&&(G-=F);const I=G/a.massKg;this.speedForward=Math.max(0,this.speedForward+I*e),this.speedForward<.08&&M<.05&&(this.speedForward=0);const Y=h*xe.clamp(l/120,0,1);this.brakeTemp=xe.clamp(this.brakeTemp+(Y*2-.35)*e,0,1);const W=xe.clamp(d,-1,1),ne=-W*xe.degToRad(26);this.visualSteerAngle=xe.lerp(this.visualSteerAngle,ne,Math.min(1,e*14));const se=xe.clamp(l/35,.22,1);if(this.airborne)this.speedLateral=xe.lerp(this.speedLateral,W*1.8,Math.min(1,e*.6)),this.headingOffset=xe.lerp(this.headingOffset,-W*.08,Math.min(1,e*.8));else{const Ne=f?1.38:1,Xe=xe.clamp(i,.72,1.05),Oe=W*(14.2+Math.min(9,l/34))*se*Ne*(.9+.1*Xe),at=f?4.8:11*Xe;this.speedLateral=xe.lerp(this.speedLateral,Oe,Math.min(1,e*at));const D=xe.clamp(-W*(f?.38:.17)*se,-.48,.48);this.headingOffset=xe.lerp(this.headingOffset,D,Math.min(1,e*9.5*Xe)),this.angularVel=(D-this.headingOffset)*8}this.slipAngle=Math.atan2(this.speedLateral,Math.max(6,this.speedForward)),this.drifting=!this.airborne&&l>52&&(f||i<.88&&Math.abs(W)>.55&&l>130||Math.abs(W)>.85&&l>175);const pe=this.speedForward*e,Ee=this.speedLateral*e;this.s+=pe,this.lateral+=Ee,pe>0&&(this.distanceM+=pe);const Ue=n.sampleRampAt(this.s,this.lateral),K=Ue.height;if(this.airborne){this.airTime+=e,this.verticalVel-=J_*e,this.heightAboveRoad+=this.verticalVel*e;const Ne=xe.clamp(this.verticalVel/Math.max(26,this.speedForward*.75),-.26,.32);if(this.airPitch=xe.lerp(this.airPitch,Ne,Math.min(1,e*4.5)),this.heightAboveRoad<=K&&this.verticalVel<0){const Xe=Math.abs(this.verticalVel);this.heightAboveRoad=K,this.verticalVel=0,this.airborne=!1;const Oe=Math.max(0,this.s-this.jumpStartS);this.lastJumpDistanceM=Oe,Oe>this.bestJumpDistanceM&&(this.bestJumpDistanceM=Oe),this.justLandedDistanceM=Oe,this.justLandedIntensity=xe.clamp(Xe/18,.15,1),this.bodyPitchVel-=this.justLandedIntensity*1.4,this.airPitch*=.2,this.airTime=0}}else{const Xe=this.prevRampHeight>.04&&Ue.height<this.prevRampHeight-.15,Oe=Ue.ramp?.kind==="speed_breaker"&&this.speedForward>28&&Ue.slope>.04&&this.rampLaunchCooldown<=0;if(Xe&&this.prevRampSlope>.05&&this.speedForward>16)this.airborne=!0,this.verticalVel=xe.clamp(this.speedForward*Math.max(.14,this.prevRampSlope*1.45),6.5,23),this.heightAboveRoad=this.prevRampHeight,this.airTime=0,this.jumpStartS=this.s,this.airPitch=xe.clamp(this.prevRampSlope*1.65,.12,.34),this.rampLaunchCooldown=.7;else if(Oe&&this.prevRampSlope>.08&&Ue.slope<this.prevRampSlope){const at=xe.clamp((this.speedForward-18)*.24,5.2,16.5);this.airborne=!0,this.verticalVel=at,this.heightAboveRoad=Math.max(this.heightAboveRoad,K),this.airTime=0,this.jumpStartS=this.s,this.airPitch=xe.clamp(at*.018,.1,.28),this.rampLaunchCooldown=.65}else{this.heightAboveRoad=K;const at=xe.clamp(Math.atan(Ue.slope)*.85,-.18,.24);this.airPitch=xe.lerp(this.airPitch,at,Math.min(1,e*18))}}this.prevRampHeight=K,this.prevRampSlope=Ue.slope;const me=((this.airborne?0:xe.clamp(I*-.0046+(this.nitroActive?-.015:0),-.06,.06))-this.bodyPitch)*68-this.bodyPitchVel*12;this.bodyPitchVel+=me*e,this.bodyPitch+=this.bodyPitchVel*e;const Ce=((this.airborne?0:xe.clamp(W*se*.055,-.08,.08))-this.bodyRoll)*64-this.bodyRollVel*11;this.bodyRollVel+=Ce*e,this.bodyRoll+=this.bodyRollVel*e,this.airborne?this.wheelSpinAngle+=this.speedForward/a.wheelRadius*e*.4:this.wheelSpinAngle+=this.speedForward/a.wheelRadius*e;const Pe=this.speedForward*3.6;Pe>this.peakSpeedKmh&&(this.peakSpeedKmh=Pe),this.updateWorldTransform(n)}updateWorldTransform(e){e.sampleAt(this.s,this.currentFrame);const t=this.currentFrame;this.worldPos.copy(t.position).addScaledVector(t.right,this.lateral).addScaledVector(t.up,this.heightAboveRoad),this.tmpForward.copy(t.tangent).negate(),this.tmpRight.copy(t.right),this.tmpUp.copy(t.up),this.tmpBasis.makeBasis(this.tmpRight,this.tmpUp,this.tmpForward),this.worldQuat.setFromRotationMatrix(this.tmpBasis),this.tmpQuatYaw.setFromAxisAngle(this.yAxis,this.headingOffset),this.worldQuat.multiply(this.tmpQuatYaw),this.tmpQuatPitch.setFromAxisAngle(this.xAxis,this.airPitch),this.worldQuat.multiply(this.tmpQuatPitch)}getBodyLocalQuat(){return this.tmpEuler.set(this.bodyPitch,0,this.bodyRoll,"YXZ"),this.tmpQuatLocal.setFromEuler(this.tmpEuler),this.tmpQuatLocal}getSpeedKmh(){return Math.max(0,this.speedForward*3.6)}}const Cc="shuto_horizon_save_v2",Xi={lifetimeDistanceKm:0,credits:1500,unlockedCars:["veyra_w16","korsara_v12","kuroha_gt"],unlockedLevel:1,selectedLevel:1,playMode:"race",levelBestStars:{},levelBestTimes:{},totalWins:0,bestJumpM:0,perHighwayTopSpeed:{shuto:0,wangan:0,hakone:0,green_valley:0,desert_hot:0,alpine_snow:0,osaka:0},bestNearMissStreak:0,selectedCar:"veyra_w16",selectedHighway:"shuto",carPaints:{},weather:"night",trafficDensity:"light",quality:"high",volume:.7,muted:!1,manualTransmission:!1};class tv{data;constructor(){this.data=this.load()}load(){try{const e=window.localStorage.getItem(Cc);if(!e)return structuredClone(Xi);const t=JSON.parse(e),n=new Set(["veyra_w16","korsara_v12","kuroha_gt","tempesta_v10","voltara_ev","solare_f88","bravura_v8","aetheris_x1"]),i=t.selectedCar&&n.has(t.selectedCar)?t.selectedCar:Xi.selectedCar,s=Array.isArray(t.unlockedCars)?t.unlockedCars.filter(a=>n.has(a)):[...Xi.unlockedCars];return s.includes("veyra_w16")||s.push("veyra_w16"),s.includes("korsara_v12")||s.push("korsara_v12"),s.includes("kuroha_gt")||s.push("kuroha_gt"),{...structuredClone(Xi),...t,selectedCar:i,unlockedCars:s,perHighwayTopSpeed:{...Xi.perHighwayTopSpeed,...t.perHighwayTopSpeed??{}},levelBestStars:{...t.levelBestStars??{}},levelBestTimes:{...t.levelBestTimes??{}},carPaints:{...t.carPaints??{}}}}catch{return structuredClone(Xi)}}get(){return this.data}update(e){Object.assign(this.data,e),this.persist()}setCarPaint(e,t){this.data.carPaints[e]={...t},this.persist()}getCarPaint(e){return this.data.carPaints[e]}unlockCar(e,t){return this.data.unlockedCars.includes(e)?!0:this.data.credits<t?!1:(this.data.credits-=t,this.data.unlockedCars.push(e),this.persist(),!0)}recordRaceFinish(e,t,n,i,s,a){this.data.credits+=Math.max(0,Math.round(s)),t===1&&this.data.totalWins++,a>this.data.bestJumpM&&(this.data.bestJumpM=Math.round(a));const o=this.data.levelBestStars[e]??0;i>o&&(this.data.levelBestStars[e]=i);const l=this.data.levelBestTimes[e];let c=!1;(l===void 0||n<l)&&(this.data.levelBestTimes[e]=Number(n.toFixed(2)),c=!0);let h=!1;return e>=this.data.unlockedLevel&&e<10&&i>=1&&(this.data.unlockedLevel=e+1,h=!0),this.persist(),{unlockedNext:h,newRecord:c}}recordDriveStats(e,t,n,i,s=0){t>0&&Number.isFinite(t)&&(this.data.lifetimeDistanceKm+=t),n>(this.data.perHighwayTopSpeed[e]??0)&&(this.data.perHighwayTopSpeed[e]=Math.round(n)),i>this.data.bestNearMissStreak&&(this.data.bestNearMissStreak=i),s>this.data.bestJumpM&&(this.data.bestJumpM=Math.round(s)),this.persist()}persist(){try{window.localStorage.setItem(Cc,JSON.stringify(this.data))}catch{}}}const nv=["#1759d6","#ff5a14","#24c45c","#edf2f7","#d92828","#f2b705","#15181f","#06b6d4"],iv=["#f2b705","#ff5a14","#ef4444","#00d4ff","#22c55e","#f5f7fb"],sv=["#18191e","#2f3542","#9ca5b5","#c9a15d"],rv=[{id:"metallic",label:"Metal"},{id:"pearlescent",label:"Pearl"},{id:"matte",label:"Matte"}];class av{root;layer;cars;cb;currentCar;currentHighway;currentPaint;activeTab="levels";showInstallBtn=!0;constructor(e,t,n,i){this.root=e,this.cars=t,this.cb=i,this.currentCar=t.find(a=>a.id===n.selectedCar)??t[0],this.currentHighway=n.selectedHighway,this.currentPaint=n.carPaints[this.currentCar.id]??{color:this.currentCar.defaultColor,finish:this.currentCar.defaultFinish,caliperColor:this.currentCar.defaultCaliper,wheelTint:this.currentCar.defaultWheelTint};const s=window.matchMedia("(display-mode: standalone)").matches||window.matchMedia("(display-mode: fullscreen)").matches||navigator.standalone===!0;this.showInstallBtn=!s,this.root.innerHTML='<div class="garage-layer" id="garage-layer"></div>',this.layer=this.root.querySelector("#garage-layer"),this.render(n)}setVisible(e){this.layer.classList.toggle("hidden",!e)}render(e){const t=this.currentCar,n=e.unlockedCars.includes(t.id)||t.priceCredits===0,i=e.credits>=t.priceCredits,s=wi.find(a=>a.level===e.selectedLevel)??wi[0];this.layer.innerHTML=`
      <div class="garage-header">
        <div class="garage-brand">
          <h1>SHUTO<span>HORIZON</span></h1>
          <p>10-Level Highway Racing • 8 Supercars • Multi-Biome World</p>
        </div>
        <div class="garage-header-right">
          ${this.showInstallBtn?'<button class="install-app-btn" id="garage-install-btn" type="button">⬇ Install</button>':""}
          <div class="garage-lifetime-card">
            <div class="hud-stat">
              <span class="hud-stat-label">Credits</span>
              <span class="hud-stat-value accent">CR ${e.credits.toLocaleString()}</span>
            </div>
            <div class="hud-stat">
              <span class="hud-stat-label">Levels</span>
              <span class="hud-stat-value">${e.unlockedLevel}/10</span>
            </div>
            <div class="hud-stat">
              <span class="hud-stat-label">Wins</span>
              <span class="hud-stat-value">${e.totalWins}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="garage-mid">
        <div class="garage-panel compact-hub">
          <div class="hub-tabs">
            <button type="button" class="hub-tab-btn ${this.activeTab==="levels"?"active":""}" data-tab="levels">LEVELS (1-10)</button>
            <button type="button" class="hub-tab-btn ${this.activeTab==="cars"?"active":""}" data-tab="cars">CARS (${this.cars.length})</button>
            <button type="button" class="hub-tab-btn ${this.activeTab==="freeroam"?"active":""}" data-tab="freeroam">FREE ROAM</button>
          </div>

          <div class="hub-content">
            ${this.activeTab==="levels"?this.renderLevelsTab(e):""}
            ${this.activeTab==="cars"?this.renderCarsTab(e,n,i):""}
            ${this.activeTab==="freeroam"?this.renderFreeRoamTab(e):""}
          </div>
        </div>
      </div>

      <div class="garage-footer">
        <div class="garage-selected-strip">
          <span class="sel-car-name">${t.name}</span>
          <span class="sel-car-meta">${t.drivetrain} • ${t.topSpeedKmh} km/h • ${n?"READY":`LOCKED (${t.priceCredits.toLocaleString()} CR)`}</span>
        </div>
        ${n?this.activeTab==="freeroam"?'<button type="button" class="drive-cta-btn" id="garage-free-btn">FREE DRIVE →</button>':`<button type="button" class="drive-cta-btn" id="garage-race-btn">RACE LEVEL ${s.level} →</button>`:`<button type="button" class="drive-cta-btn ${i?"buy":"locked"}" id="garage-buy-btn" ${i?"":"disabled"}>BUY ${t.priceCredits.toLocaleString()} CR</button>`}
      </div>
    `,this.bindHandlers(e)}renderLevelsTab(e){const t=wi.find(n=>n.level===e.selectedLevel)??wi[0];return`
      <div class="level-grid">
        ${wi.map(n=>{const i=n.level<=e.unlockedLevel,s=n.level===e.selectedLevel,a=e.levelBestStars[n.level]??0,o=a>0?"★".repeat(a)+"☆".repeat(3-a):"";return`
            <button type="button" class="level-cell ${s?"active":""} ${i?"":"locked"}" data-level="${n.level}" ${i?"":"disabled"}>
              <div class="lv-num">${i?`L${n.level}`:"🔒"}</div>
              <div class="lv-city">${n.cityTag}</div>
              <div class="lv-stars">${o||`${n.distanceKm}km`}</div>
            </button>
          `}).join("")}
      </div>
      <div class="level-detail-box">
        <div class="ld-top">
          <strong>Level ${t.level}: ${t.name}</strong>
          <span class="ld-reward">+${t.rewardCredits.toLocaleString()} CR</span>
        </div>
        <div class="ld-meta">${t.cityTag} • ${li[t.weather].label} • ${t.distanceKm} km • ${t.rivalCount} Rivals • ${t.trafficDensity.toUpperCase()} traffic</div>
        <div class="ld-desc">${t.description}</div>
      </div>
    `}renderCarsTab(e,t,n){const i=this.currentCar;return`
      <div class="car-list-grid">
        ${this.cars.map(s=>{const a=e.unlockedCars.includes(s.id)||s.priceCredits===0;return`
            <button type="button" class="car-mini-card ${s.id===i.id?"active":""} ${a?"":"locked"}" data-car="${s.id}">
              <div class="cmc-top">
                <span class="cmc-dot" style="background:${s.defaultColor}"></span>
                <span class="cmc-brand">${s.brand}</span>
              </div>
              <div class="cmc-name">${s.name}</div>
              <div class="cmc-meta">${s.topSpeedKmh} km/h • ${a?"OWNED":`${s.priceCredits.toLocaleString()} CR`}</div>
            </button>
          `}).join("")}
      </div>

      <div class="car-stats-compact">
        ${this.statBar("Speed",i.stats.speed)}
        ${this.statBar("Accel",i.stats.acceleration)}
        ${this.statBar("Handling",i.stats.handling)}
        ${this.statBar("Braking",i.stats.braking)}
      </div>

      ${t?`
        <div class="custom-group">
          <div class="panel-eyebrow">Paint & Finish</div>
          <div class="swatch-row">
            ${nv.map(s=>`<button type="button" class="swatch-btn ${this.currentPaint.color.toLowerCase()===s?"active":""}" data-paint="${s}" style="background:${s}"></button>`).join("")}
          </div>
          <div class="seg-row">
            ${rv.map(s=>`<button type="button" class="seg-btn ${this.currentPaint.finish===s.id?"active":""}" data-finish="${s.id}">${s.label}</button>`).join("")}
          </div>
          <div class="swatch-row" style="margin-top:6px">
            ${iv.map(s=>`<button type="button" class="swatch-btn sm ${this.currentPaint.caliperColor.toLowerCase()===s?"active":""}" data-caliper="${s}" style="background:${s}" title="Caliper"></button>`).join("")}
            ${sv.map(s=>`<button type="button" class="swatch-btn sm ${this.currentPaint.wheelTint.toLowerCase()===s?"active":""}" data-wheel="${s}" style="background:${s}" title="Rim"></button>`).join("")}
          </div>
        </div>
      `:`
        <div class="unlock-note">${n?"Ready to purchase with your credits!":`Win races to earn ${(i.priceCredits-e.credits).toLocaleString()} more CR.`}</div>
      `}
    `}renderFreeRoamTab(e){return`
      <div class="panel-eyebrow">Select Highway / Biome</div>
      <div class="hw-list">
        ${B0.map(t=>`
          <button type="button" class="hw-btn ${t.id===this.currentHighway?"active":""}" data-hw="${t.id}">
            <div class="hw-btn-top">
              <span>${t.name}</span>
              <span class="hw-btn-jp">${t.regionLabel}</span>
            </div>
            <div class="hw-btn-sub">${t.lanes} Lanes • ${t.biome.replace("_"," ")}</div>
          </button>`).join("")}
      </div>
      <div class="panel-eyebrow" style="margin-top:8px">Weather</div>
      <div class="seg-grid">
        ${ks.map(t=>`<button type="button" class="seg-btn ${e.weather===t?"active":""}" data-weather="${t}">${li[t].label}</button>`).join("")}
      </div>
      <div class="panel-eyebrow" style="margin-top:8px">Traffic Density</div>
      <div class="seg-row">
        ${["empty","light","medium","heavy"].map(t=>`<button type="button" class="seg-btn ${e.trafficDensity===t?"active":""}" data-traffic="${t}">${t==="empty"?"Off":t==="light"?"Low":t==="medium"?"Med":"High"}</button>`).join("")}
      </div>
    `}bindHandlers(e){this.layer.querySelector("#garage-install-btn")?.addEventListener("click",this.cb.onInstallApp),this.layer.querySelectorAll("[data-tab]").forEach(t=>{t.addEventListener("click",()=>{this.activeTab=t.getAttribute("data-tab"),this.render(e)})}),this.layer.querySelectorAll("[data-level]").forEach(t=>{t.addEventListener("click",()=>{const n=parseInt(t.getAttribute("data-level"),10);this.cb.onSelectLevel(n),this.render({...e,selectedLevel:n})})}),this.layer.querySelectorAll("[data-car]").forEach(t=>{t.addEventListener("click",()=>{const n=t.getAttribute("data-car"),i=this.cars.find(s=>s.id===n);i&&(this.currentCar=i,this.currentPaint=e.carPaints[i.id]??{color:i.defaultColor,finish:i.defaultFinish,caliperColor:i.defaultCaliper,wheelTint:i.defaultWheelTint},this.cb.onSelectCar(n),this.render(e))})}),this.layer.querySelectorAll("[data-hw]").forEach(t=>{t.addEventListener("click",()=>{const n=t.getAttribute("data-hw");this.currentHighway=n,this.cb.onSelectHighway(n),this.render(e)})}),this.layer.querySelectorAll("[data-weather]").forEach(t=>{t.addEventListener("click",()=>{const n=t.getAttribute("data-weather");this.cb.onSelectWeather(n),this.render({...e,weather:n})})}),this.layer.querySelectorAll("[data-traffic]").forEach(t=>{t.addEventListener("click",()=>{const n=t.getAttribute("data-traffic");this.cb.onSelectTraffic(n),this.render({...e,trafficDensity:n})})}),this.layer.querySelectorAll("[data-paint]").forEach(t=>{t.addEventListener("click",()=>{this.currentPaint={...this.currentPaint,color:t.getAttribute("data-paint")},this.cb.onPaintChange(this.currentPaint),this.render(e)})}),this.layer.querySelectorAll("[data-finish]").forEach(t=>{t.addEventListener("click",()=>{this.currentPaint={...this.currentPaint,finish:t.getAttribute("data-finish")},this.cb.onPaintChange(this.currentPaint),this.render(e)})}),this.layer.querySelectorAll("[data-caliper]").forEach(t=>{t.addEventListener("click",()=>{this.currentPaint={...this.currentPaint,caliperColor:t.getAttribute("data-caliper")},this.cb.onPaintChange(this.currentPaint),this.render(e)})}),this.layer.querySelectorAll("[data-wheel]").forEach(t=>{t.addEventListener("click",()=>{this.currentPaint={...this.currentPaint,wheelTint:t.getAttribute("data-wheel")},this.cb.onPaintChange(this.currentPaint),this.render(e)})}),this.layer.querySelector("#garage-buy-btn")?.addEventListener("click",()=>{this.cb.onBuyCar(this.currentCar.id,this.currentCar.priceCredits)&&this.render(e)}),this.layer.querySelector("#garage-race-btn")?.addEventListener("click",()=>this.cb.onStartPlay("race")),this.layer.querySelector("#garage-free-btn")?.addEventListener("click",()=>this.cb.onStartPlay("freeroam"))}statBar(e,t){return`
      <div class="stat-row">
        <span class="stat-label">${e}</span>
        <div class="stat-track"><div class="stat-fill" style="width:${t}%"></div></div>
        <span class="stat-num">${t}</span>
      </div>`}}function ov(r){const e=Math.floor(r),t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}class lv{root;layer;vignette;modeBadge;posBadge;hwName;hpFill;hpText;progressWrap;progressFill;progressText;tunnelBadge;elapsedEl;distEl;creditsEl;speedEl;gearEl;rpmFill;nitroFill;fpsEl;nearMissToast;nearMissStreakEl;nearMissBonusEl;jumpToast;jumpDistEl;countdownEl;camBtn;weatherBtn;trafficBtn;transBtn;muteBtn;constructor(e,t){this.root=e,this.vignette=document.createElement("div"),this.vignette.className="collision-vignette",document.body.appendChild(this.vignette),this.root.innerHTML=`
      <div class="hud-layer hidden" id="hud-layer">
        <div class="hud-top-row">
          <div class="hud-left-stack">
            <div class="hud-badge-line">
              <span class="hud-mode-badge" id="hud-mode-badge">LVL 1</span>
              <span class="hud-pos-badge" id="hud-pos-badge">P1 / 4</span>
              <span class="highway-name" id="hud-hw-name">Metro Neon</span>
              <span class="tunnel-indicator" id="hud-tunnel-badge" style="display:none">TUNNEL</span>
            </div>

            <div class="hud-bars-line">
              <div class="hud-mini-bar">
                <span class="mini-label">HP</span>
                <div class="mini-track"><div class="mini-fill hp" id="hud-hp-fill" style="width:100%"></div></div>
                <span class="mini-val" id="hud-hp-text">100%</span>
              </div>

              <div class="hud-mini-bar" id="hud-progress-wrap">
                <span class="mini-label">RACE</span>
                <div class="mini-track"><div class="mini-fill prog" id="hud-prog-fill" style="width:0%"></div></div>
                <span class="mini-val" id="hud-prog-text">0.0/1.8km</span>
              </div>
            </div>

            <div class="hud-stats-strip">
              <span class="hud-chip-val" id="hud-elapsed">00:00</span>
              <span class="hud-chip-sep">•</span>
              <span class="hud-chip-val" id="hud-dist">0.00 km</span>
              <span class="hud-chip-sep">•</span>
              <span class="hud-chip-val accent" id="hud-credits">CR 1,500</span>
            </div>
          </div>

          <div class="hud-quick-bar">
            <button class="hud-icon-btn" id="hud-btn-cam" type="button" title="Camera (C)">CAM</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-weather" type="button" title="Weather">NIGHT</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-traffic" type="button" title="Traffic">LIGHT</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-trans" type="button" title="Transmission">AUTO</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-mute" type="button" title="Audio">SFX</button>
            <button class="hud-icon-btn" id="hud-btn-garage" type="button" title="Change Car / Levels">CARS</button>
            <button class="hud-icon-btn accent" id="hud-btn-pause" type="button" title="Pause (Esc)">PAUSE</button>
          </div>
        </div>

        <div class="hud-center-alerts">
          <div class="countdown-banner" id="hud-countdown"></div>
          <div class="jump-toast" id="hud-jump-toast">
            <span class="jump-label">AIR JUMP</span>
            <span class="jump-dist" id="hud-jump-dist">0m</span>
          </div>
          <div class="near-miss-toast" id="hud-nearmiss">
            <span class="near-miss-title">NEAR MISS</span>
            <span class="near-miss-streak" id="hud-nm-streak">×1</span>
            <span class="hud-stat-label" id="hud-nm-bonus">+180</span>
          </div>
        </div>

        <div class="hud-bottom-row">
          <div class="hud-hints">
            <span><kbd>W</kbd>/<kbd>↑</kbd> Gas</span>
            <span><kbd>S</kbd>/<kbd>↓</kbd> Brake</span>
            <span><kbd>A</kbd><kbd>D</kbd> Steer</span>
            <span><kbd>SPACE</kbd> Drift</span>
            <span><kbd>SHIFT</kbd> Nitro</span>
            <span><kbd>C</kbd> Cam</span>
            <span><kbd>P</kbd> Pause</span>
          </div>

          <div class="hud-cluster">
            <div class="fps-pill" id="hud-fps">60 FPS</div>
            <div class="rpm-bar-wrap">
              <div class="rpm-bar-fill" id="hud-rpm-fill"></div>
            </div>
            <div class="speed-row">
              <div class="speed-digits" id="hud-speed">0</div>
              <div class="speed-unit-col">
                <div class="gear-badge" id="hud-gear">1</div>
                <div class="speed-unit">KM/H</div>
              </div>
            </div>
            <div class="nitro-row">
              <span class="nitro-label">NOS</span>
              <div class="nitro-track">
                <div class="nitro-fill" id="hud-nitro-fill"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,this.layer=this.root.querySelector("#hud-layer"),this.modeBadge=this.root.querySelector("#hud-mode-badge"),this.posBadge=this.root.querySelector("#hud-pos-badge"),this.hwName=this.root.querySelector("#hud-hw-name"),this.hpFill=this.root.querySelector("#hud-hp-fill"),this.hpText=this.root.querySelector("#hud-hp-text"),this.progressWrap=this.root.querySelector("#hud-progress-wrap"),this.progressFill=this.root.querySelector("#hud-prog-fill"),this.progressText=this.root.querySelector("#hud-prog-text"),this.tunnelBadge=this.root.querySelector("#hud-tunnel-badge"),this.elapsedEl=this.root.querySelector("#hud-elapsed"),this.distEl=this.root.querySelector("#hud-dist"),this.creditsEl=this.root.querySelector("#hud-credits"),this.speedEl=this.root.querySelector("#hud-speed"),this.gearEl=this.root.querySelector("#hud-gear"),this.rpmFill=this.root.querySelector("#hud-rpm-fill"),this.nitroFill=this.root.querySelector("#hud-nitro-fill"),this.fpsEl=this.root.querySelector("#hud-fps"),this.nearMissToast=this.root.querySelector("#hud-nearmiss"),this.nearMissStreakEl=this.root.querySelector("#hud-nm-streak"),this.nearMissBonusEl=this.root.querySelector("#hud-nm-bonus"),this.jumpToast=this.root.querySelector("#hud-jump-toast"),this.jumpDistEl=this.root.querySelector("#hud-jump-dist"),this.countdownEl=this.root.querySelector("#hud-countdown"),this.camBtn=this.root.querySelector("#hud-btn-cam"),this.weatherBtn=this.root.querySelector("#hud-btn-weather"),this.trafficBtn=this.root.querySelector("#hud-btn-traffic"),this.transBtn=this.root.querySelector("#hud-btn-trans"),this.muteBtn=this.root.querySelector("#hud-btn-mute"),this.camBtn.addEventListener("click",t.onCycleCamera),this.weatherBtn.addEventListener("click",t.onCycleWeather),this.trafficBtn.addEventListener("click",t.onCycleTraffic),this.transBtn.addEventListener("click",t.onToggleTransmission),this.muteBtn.addEventListener("click",t.onToggleMute),this.root.querySelector("#hud-btn-garage").addEventListener("click",t.onGarage),this.root.querySelector("#hud-btn-pause").addEventListener("click",t.onPause)}setVisible(e){this.layer.classList.toggle("hidden",!e)}setQuickLabels(e,t,n,i){this.weatherBtn.textContent=e,this.trafficBtn.textContent=t,this.muteBtn.textContent=i?"MUTE":"SFX",this.muteBtn.classList.toggle("active",i)}update(e){if(e.playMode==="race"){this.modeBadge.textContent=`LVL ${e.levelNumber}`,this.posBadge.style.display="inline-flex",this.posBadge.textContent=`P${e.racePosition}/${e.totalRacers}`,this.posBadge.classList.toggle("lead",e.racePosition===1),this.progressWrap.style.display="flex";const i=Math.max(0,Math.min(100,e.distanceKm/Math.max(.1,e.raceDistanceKm)*100));this.progressFill.style.width=`${i}%`,this.progressText.textContent=`${e.distanceKm.toFixed(1)}/${e.raceDistanceKm.toFixed(1)}km`}else this.modeBadge.textContent="FREE",this.posBadge.style.display="none",this.progressWrap.style.display="none";this.hwName.textContent=e.highwayName,this.tunnelBadge.style.display=e.inTunnel?"inline-flex":"none";const t=Math.max(0,Math.min(100,Math.round(e.healthPct)));this.hpFill.style.width=`${t}%`,this.hpFill.classList.toggle("warn",t<=55&&t>25),this.hpFill.classList.toggle("crit",t<=25),this.hpText.textContent=`${t}%`,this.elapsedEl.textContent=ov(e.elapsedSeconds),this.distEl.textContent=`${e.distanceKm.toFixed(2)} km`,this.creditsEl.textContent=`CR ${e.credits.toLocaleString()}`,this.speedEl.textContent=Math.round(e.speedKmh).toString(),this.gearEl.textContent=e.gear<=0?"N":`${e.gear}`;const n=Math.max(4,Math.min(100,e.rpm/Math.max(1e3,e.maxRpm)*100));this.rpmFill.style.width=`${n}%`,this.rpmFill.classList.toggle("redline",e.rpm>=e.redlineRpm*.96),this.rpmFill.classList.toggle("high",e.rpm>=e.redlineRpm*.72&&e.rpm<e.redlineRpm*.96),this.nitroFill.style.width=`${Math.round(e.nitro*100)}%`,this.fpsEl.textContent=`${e.fps} FPS`,this.camBtn.textContent=L_[e.cameraMode].split(" ")[0].toUpperCase(),this.transBtn.textContent=e.manualMode?"MAN":"AUTO",this.transBtn.classList.toggle("active",e.manualMode),e.countdownVal>=0?(this.countdownEl.classList.add("visible"),this.countdownEl.textContent=e.countdownVal===0?"GO!":`${e.countdownVal}`,this.countdownEl.classList.toggle("go",e.countdownVal===0)):this.countdownEl.classList.remove("visible"),e.jumpToastTimer>0&&e.lastJumpM>=8?(this.jumpToast.classList.add("visible"),this.jumpDistEl.textContent=`${Math.round(e.lastJumpM)}m`):this.jumpToast.classList.remove("visible"),e.nearMissTimer>0?(this.nearMissToast.classList.add("visible"),this.nearMissStreakEl.textContent=`×${e.nearMissStreak}`,this.nearMissBonusEl.textContent=`+${e.lastNearMissBonus}`):this.nearMissToast.classList.remove("visible"),this.vignette.style.opacity=e.collisionFlash.toFixed(2)}}const cv=[{id:"empty",label:"Off"},{id:"light",label:"Low"},{id:"medium",label:"Med"},{id:"heavy",label:"High"}];function hv(r){const e=Math.floor(r/60),t=(r%60).toFixed(1).padStart(4,"0");return`${e}:${t}`}class dv{root;layer;cb;constructor(e,t){this.root=e,this.cb=t,this.root.innerHTML='<div class="pause-layer hidden" id="pause-layer"></div>',this.layer=this.root.querySelector("#pause-layer")}show(e,t,n){this.layer.innerHTML=`
      <div class="pause-card">
        <div class="pause-header-row">
          <div class="pause-title">PAUSED</div>
          <button type="button" class="seg-btn mini ${n?"active":""}" id="pause-tilt-btn">TILT: ${n?"ON":"OFF"}</button>
        </div>

        <div class="setting-row">
          <div class="setting-label">Weather</div>
          <div class="seg-grid">
            ${ks.map(i=>`<button type="button" class="seg-btn ${e.weather===i?"active":""}" data-weather="${i}">${li[i].label}</button>`).join("")}
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label">Traffic</div>
          <div class="seg-row">
            ${cv.map(i=>`<button type="button" class="seg-btn ${e.trafficDensity===i.id?"active":""}" data-traffic="${i.id}">${i.label}</button>`).join("")}
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label">Graphics Quality</div>
          <div class="seg-row">
            ${Or.map(i=>`<button type="button" class="seg-btn ${e.quality===i?"active":""}" data-quality="${i}">${si[i].label}</button>`).join("")}
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label-row">
            <span class="setting-label">Audio (${e.muted?"Muted":`${Math.round(e.volume*100)}%`})</span>
            <button type="button" class="seg-btn mini ${e.muted?"active":""}" id="pause-mute-btn">${e.muted?"UNMUTE":"MUTE"}</button>
          </div>
          <input type="range" min="0" max="1" step="0.05" value="${e.volume}" class="volume-slider" id="pause-vol-slider" />
        </div>

        <div class="pause-actions">
          <button type="button" class="pause-btn primary" id="pause-resume-btn">▶ Resume</button>
          <button type="button" class="pause-btn" id="pause-restart-btn">Restart</button>
          ${t?'<button type="button" class="pause-btn" id="pause-repair-btn">Repair Car</button>':'<button type="button" class="pause-btn" id="pause-garage-btn-sm">Garage / Cars</button>'}
          <button type="button" class="pause-btn span2" id="pause-garage-btn">Garage / Levels (1–10)</button>
        </div>
      </div>
    `,this.layer.classList.remove("hidden"),this.layer.querySelectorAll("[data-weather]").forEach(i=>{i.addEventListener("click",()=>{const s=i.getAttribute("data-weather");this.cb.onWeather(s),this.show({...e,weather:s},t,n)})}),this.layer.querySelectorAll("[data-traffic]").forEach(i=>{i.addEventListener("click",()=>{const s=i.getAttribute("data-traffic");this.cb.onTraffic(s),this.show({...e,trafficDensity:s},t,n)})}),this.layer.querySelectorAll("[data-quality]").forEach(i=>{i.addEventListener("click",()=>{const s=i.getAttribute("data-quality");this.cb.onQuality(s),this.show({...e,quality:s},t,n)})}),this.layer.querySelector("#pause-vol-slider").addEventListener("input",i=>{const s=parseFloat(i.target.value);this.cb.onVolume(s)}),this.layer.querySelector("#pause-mute-btn").addEventListener("click",()=>{this.cb.onToggleMute(),this.show({...e,muted:!e.muted},t,n)}),this.layer.querySelector("#pause-tilt-btn").addEventListener("click",async()=>{const i=await this.cb.onToggleTilt();this.show(e,t,i)}),this.layer.querySelector("#pause-repair-btn")?.addEventListener("click",this.cb.onRepairCar),this.layer.querySelector("#pause-resume-btn").addEventListener("click",this.cb.onResume),this.layer.querySelector("#pause-restart-btn").addEventListener("click",this.cb.onRestart),this.layer.querySelector("#pause-garage-btn").addEventListener("click",this.cb.onReturnToGarage),this.layer.querySelector("#pause-garage-btn-sm")?.addEventListener("click",this.cb.onReturnToGarage)}showRaceFinish(e){const t="★".repeat(e.stars)+"☆".repeat(Math.max(0,3-e.stars)),n=e.position===1?"1ST":e.position===2?"2ND":e.position===3?"3RD":`${e.position}TH`,i=e.position===1;this.layer.innerHTML=`
      <div class="pause-card result-card">
        <div class="result-eyebrow">LEVEL ${e.level} COMPLETE ${e.newRecord?"• NEW RECORD":""}</div>
        <div class="result-title ${i?"win":""}">${n} PLACE</div>
        <div class="result-stars">${t}</div>
        <div class="result-sub">${e.levelName}</div>

        <div class="result-grid">
          <div class="res-box"><span>TIME</span><strong>${hv(e.timeSeconds)}</strong></div>
          <div class="res-box"><span>TOP SPEED</span><strong>${Math.round(e.peakSpeedKmh)} km/h</strong></div>
          <div class="res-box"><span>BEST JUMP</span><strong>${Math.round(e.bestJumpM)} m</strong></div>
          <div class="res-box"><span>DAMAGE</span><strong>${e.damagePct}%</strong></div>
        </div>

        <div class="reward-breakdown">
          <div class="rw-line"><span>Base Reward</span><span>+${e.baseReward.toLocaleString()} CR</span></div>
          ${e.positionBonus>0?`<div class="rw-line"><span>Podium Bonus</span><span>+${e.positionBonus.toLocaleString()} CR</span></div>`:""}
          ${e.jumpBonus>0?`<div class="rw-line"><span>Air Jump Bonus</span><span>+${e.jumpBonus.toLocaleString()} CR</span></div>`:""}
          ${e.cleanBonus>0?`<div class="rw-line"><span>Clean Car Bonus</span><span>+${e.cleanBonus.toLocaleString()} CR</span></div>`:""}
          <div class="rw-total"><span>TOTAL REWARD</span><span>+${e.totalReward.toLocaleString()} CR</span></div>
        </div>

        ${e.unlockedNextLevel?`<div class="unlock-banner">Level ${e.level+1} Unlocked!</div>`:""}

        <div class="pause-actions">
          ${e.level<10?`<button type="button" class="pause-btn primary" id="res-next-btn">Next Level (${e.level+1}) →</button>`:'<button type="button" class="pause-btn primary" id="res-again-btn">Race Again</button>'}
          <button type="button" class="pause-btn" id="res-retry-btn">Replay</button>
          <button type="button" class="pause-btn" id="res-garage-btn">Garage / Cars</button>
        </div>
      </div>
    `,this.layer.classList.remove("hidden"),this.layer.querySelector("#res-next-btn")?.addEventListener("click",this.cb.onNextLevel),this.layer.querySelector("#res-again-btn")?.addEventListener("click",this.cb.onRestart),this.layer.querySelector("#res-retry-btn")?.addEventListener("click",this.cb.onRestart),this.layer.querySelector("#res-garage-btn")?.addEventListener("click",this.cb.onReturnToGarage)}showWrecked(e,t,n,i){this.layer.innerHTML=`
      <div class="pause-card result-card wrecked">
        <div class="result-eyebrow wrecked">TOTALED • OUT</div>
        <div class="result-title wrecked">CAR WRECKED</div>
        <div class="result-sub">${i}</div>

        <div class="result-grid">
          <div class="res-box"><span>DISTANCE</span><strong>${e.toFixed(2)} km</strong></div>
          <div class="res-box"><span>TOP SPEED</span><strong>${Math.round(t)} km/h</strong></div>
          <div class="res-box"><span>BEST JUMP</span><strong>${Math.round(n)} m</strong></div>
          <div class="res-box"><span>DAMAGE</span><strong>100%</strong></div>
        </div>

        <div class="pause-actions">
          <button type="button" class="pause-btn primary" id="wrk-retry-btn">↻ Retry</button>
          <button type="button" class="pause-btn span2" id="wrk-garage-btn">Garage / Change Car</button>
        </div>
      </div>
    `,this.layer.classList.remove("hidden"),this.layer.querySelector("#wrk-retry-btn").addEventListener("click",this.cb.onRestart),this.layer.querySelector("#wrk-garage-btn").addEventListener("click",this.cb.onReturnToGarage)}hide(){this.layer.classList.add("hidden")}}class uv{state={left:!1,right:!1,gas:!1,brake:!1,nitro:!1,drift:!1,tiltEnabled:!1,tiltSteer:0};layer;isTouchDevice;tiltCalibAngle=null;activePointers=new Map;orientationListening=!1;constructor(e){this.isTouchDevice="ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia("(pointer: coarse)").matches,e.innerHTML=`
      <div class="touch-layer" id="touch-layer">
        <div class="touch-bottom-controls">
          <div class="touch-group touch-left-group">
            <button class="touch-btn steer-btn" data-t="left" type="button" aria-label="Steer Left">◀</button>
            <button class="touch-btn steer-btn" data-t="right" type="button" aria-label="Steer Right">▶</button>
            <button class="touch-btn drift-btn" data-t="drift" type="button" aria-label="Drift">DRFT</button>
          </div>
          <div class="touch-group touch-right-group">
            <button class="touch-btn nitro" data-t="nitro" type="button" aria-label="Nitro">NOS</button>
            <button class="touch-btn brake" data-t="brake" type="button" aria-label="Brake">BRK</button>
            <button class="touch-btn gas" data-t="gas" type="button" aria-label="Gas">GAS</button>
          </div>
        </div>
      </div>
    `,this.layer=e.querySelector("#touch-layer"),this.layer.querySelectorAll("[data-t]").forEach(t=>{const n=t,i=n.getAttribute("data-t");this.activePointers.set(i,new Set);const s=()=>{const l=(this.activePointers.get(i)?.size??0)>0;this.state[i]=l,n.classList.toggle("pressed",l)},a=l=>{l.preventDefault(),l.stopPropagation();try{n.setPointerCapture(l.pointerId)}catch{}this.activePointers.get(i).add(l.pointerId),s()},o=l=>{l.preventDefault(),l.stopPropagation(),this.activePointers.get(i).delete(l.pointerId),s()};n.addEventListener("pointerdown",a),n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o),n.addEventListener("lostpointercapture",o),n.addEventListener("contextmenu",l=>l.preventDefault())}),window.addEventListener("blur",()=>this.clearAllButtons()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clearAllButtons()})}clearAllButtons(){this.activePointers.forEach((e,t)=>{e.clear();const n=t;this.state[n]=!1}),this.layer.querySelectorAll(".touch-btn.pressed").forEach(e=>e.classList.remove("pressed"))}async toggleTilt(){if(this.state.tiltEnabled)return this.state.tiltEnabled=!1,this.state.tiltSteer=0,this.tiltCalibAngle=null,!1;if(typeof DeviceOrientationEvent>"u")return!1;const e=DeviceOrientationEvent;if(typeof e.requestPermission=="function")try{if(await e.requestPermission()!=="granted")return!1}catch{return!1}return this.state.tiltEnabled=!0,this.tiltCalibAngle=null,this.enableOrientationListener(),!0}enableOrientationListener(){this.orientationListening||(this.orientationListening=!0,window.addEventListener("deviceorientation",e=>{if(!this.state.tiltEnabled||e.gamma===null&&e.beta===null)return;const t=(screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:window.orientation??0)%360;let n=0;t===90?n=e.beta??0:t===270||t===-90?n=-(e.beta??0):n=e.gamma??0,this.tiltCalibAngle===null&&(this.tiltCalibAngle=Math.abs(n)<12?n:0);const i=n-(this.tiltCalibAngle??0),s=2,a=17.5;let o=0;if(Math.abs(i)>s){const l=Math.min(1,(Math.abs(i)-s)/(a-s));o=Math.sign(i)*l}this.state.tiltSteer=this.state.tiltSteer*.68+o*.32}))}setDrivingVisible(e){this.layer.classList.toggle("enabled",e&&this.isTouchDevice),e||this.clearAllButtons()}}function yn(r){const e=Math.sin(r*127.1+311.7)*43758.5453;return e-Math.floor(e)}function Pc(r,e){const t=document.createElement("canvas");t.width=256,t.height=128;const n=t.getContext("2d");n.fillStyle=r,n.fillRect(0,0,256,128),n.fillStyle=e;for(let s=-256;s<512;s+=48)n.beginPath(),n.moveTo(s,0),n.lineTo(s+24,0),n.lineTo(s+88,128),n.lineTo(s+64,128),n.closePath(),n.fill();const i=new Et(t);return i.wrapS=et,i.wrapT=et,i.colorSpace=Ze,i}function fv(){const r=document.createElement("canvas");r.width=512,r.height=96;const e=r.getContext("2d"),t=24;for(let i=0;i<96;i+=t)for(let s=0;s<512;s+=t)e.fillStyle=(s/t+i/t)%2===0?"#f8fafc":"#111827",e.fillRect(s,i,t,t);e.fillStyle="rgba(245, 158, 11, 0.92)",e.fillRect(156,18,200,60),e.fillStyle="#090d14",e.font="bold 40px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("FINISH",256,50);const n=new Et(r);return n.colorSpace=Ze,n}class pv{concreteMat;darkSteelMat;lampGlowMat;tunnelLightMat;tunnelWallMat;buildingMat;desertBuildingMat;buildingRoofMat;billboardMats;bridgeRedMat;pineLeafMat;snowPineMat;snowCapMat;greenHillMat;desertSandMat;desertMesaMat;palmLeafMat;sakuraLeafMat;trunkMat;rockMat;snowRockMat;pillarMat;tollRoofMat;signBackMat;speedBreakerMat;jumpRampMat;jumpRampSideMat;finishBannerMat;snowGroundMat;poleGeo;armGeo;lampHeadGeo;pillarGeo;boxGeo;pineGeo;pineTopGeo;mountainGeo;mountainCapGeo;mesaGeo;trunkGeo;palmTrunkGeo;palmFrondGeo;sakuraGeo;rockGeo;textures;localTextures=[];constructor(e,t){this.textures=e;const n=e.getConcreteTextures(),i=e.getTunnelTileTextures(),s=e.getBuildingWindowTextures(),a=Pc("#facc15","#17191f"),o=Pc("#f97316","#f8fafc"),l=fv();this.localTextures.push(a,o,l),this.concreteMat=new be({map:n.map,normalMap:n.normalMap,roughnessMap:n.roughnessMap,roughness:.9,metalness:.05}),this.darkSteelMat=new be({color:"#2b323d",metalness:.72,roughness:.42}),this.lampGlowMat=new be({color:t.lampColor,emissive:t.lampColor,emissiveIntensity:3.4,roughness:.2}),this.tunnelLightMat=new be({color:t.id==="osaka"?"#ff9d42":"#d8eeff",emissive:t.id==="osaka"?"#ff8b2e":"#b7deff",emissiveIntensity:3.2,roughness:.2}),this.tunnelWallMat=new be({map:i.map,normalMap:i.normalMap,roughnessMap:i.roughnessMap,roughness:.78,metalness:.08,side:wt}),this.buildingMat=new be({map:s.map,normalMap:s.normalMap,roughnessMap:s.roughnessMap,emissive:"#ffffff",emissiveMap:s.emissiveMap,emissiveIntensity:1.35,roughness:.35,metalness:.55}),this.desertBuildingMat=new be({map:s.map,color:"#e8d4b5",roughness:.52,metalness:.25}),this.buildingRoofMat=new be({color:"#22262e",roughness:.8,metalness:.25}),this.billboardMats=e.getBillboardTextures().map(c=>new yt({map:c,color:new Me(1.4,1.4,1.4)})),this.bridgeRedMat=new be({color:"#c94032",metalness:.45,roughness:.48}),this.pineLeafMat=new be({color:"#1d4f32",roughness:.92}),this.snowPineMat=new be({color:"#284a40",roughness:.92}),this.snowCapMat=new be({color:"#f2f7fc",roughness:.68,metalness:.04}),this.snowGroundMat=new be({color:"#e6eff7",roughness:.82,side:wt}),this.greenHillMat=new be({color:"#2d6636",roughness:.94,flatShading:!0,side:wt}),this.desertSandMat=new be({color:"#d4a36e",roughness:.96,side:wt}),this.desertMesaMat=new be({color:"#a85a3a",roughness:.94,flatShading:!0}),this.palmLeafMat=new be({color:"#3b7a38",roughness:.88}),this.sakuraLeafMat=new be({color:"#f2b8c9",roughness:.82}),this.trunkMat=new be({color:"#4c382a",roughness:.95}),this.rockMat=new be({color:"#586068",roughness:.95,flatShading:!0}),this.snowRockMat=new be({color:"#7b8a99",roughness:.9,flatShading:!0}),this.pillarMat=new be({color:"#565c64",roughness:.9,metalness:.08}),this.tollRoofMat=new be({color:"#d8dee6",roughness:.42,metalness:.4}),this.signBackMat=new be({color:"#283038",roughness:.65,metalness:.4}),this.speedBreakerMat=new be({map:a,roughness:.58,metalness:.12,emissive:"#facc15",emissiveIntensity:.18}),this.jumpRampMat=new be({map:o,roughness:.36,metalness:.35,emissive:"#f97316",emissiveIntensity:.32}),this.jumpRampSideMat=new be({color:"#1f2937",metalness:.72,roughness:.4}),this.finishBannerMat=new yt({map:l,side:wt}),this.poleGeo=new Ft(.11,.15,7.6,8),this.armGeo=new re(2.6,.14,.18),this.lampHeadGeo=new re(.9,.12,.34),this.pillarGeo=new re(2.8,36,2.8),this.boxGeo=new re(1,1,1),this.pineGeo=new Vn(2.6,7.2,7),this.pineTopGeo=new Vn(1.75,4.4,7),this.mountainGeo=new Vn(42,74,8),this.mountainCapGeo=new Vn(17.5,29,8),this.mesaGeo=new Ft(18,32,34,7),this.trunkGeo=new Ft(.28,.42,3.2,6),this.palmTrunkGeo=new Ft(.22,.36,9.2,6),this.palmFrondGeo=new Vn(2.6,2.2,6),this.sakuraGeo=new Xr(2.9,1),this.rockGeo=new Xr(1,0)}getSignMaterial(e,t){const n=this.textures.getHighwaySignTexture(e,t);return new yt({map:n,color:new Me(1.05,1.05,1.05)})}setWindowGlow(e,t){this.buildingMat.emissiveIntensity=e*(t?1.45:.25),this.lampGlowMat.emissiveIntensity=t?3.8:.18;for(const n of this.billboardMats){const i=t?1.45:.95;n.color.setRGB(i,i,i)}}dispose(){this.localTextures.forEach(t=>t.dispose()),[this.concreteMat,this.darkSteelMat,this.lampGlowMat,this.tunnelLightMat,this.tunnelWallMat,this.buildingMat,this.desertBuildingMat,this.buildingRoofMat,this.bridgeRedMat,this.pineLeafMat,this.snowPineMat,this.snowCapMat,this.snowGroundMat,this.greenHillMat,this.desertSandMat,this.desertMesaMat,this.palmLeafMat,this.sakuraLeafMat,this.trunkMat,this.rockMat,this.snowRockMat,this.pillarMat,this.tollRoofMat,this.signBackMat,this.speedBreakerMat,this.jumpRampMat,this.jumpRampSideMat,this.finishBannerMat,...this.billboardMats].forEach(t=>t.dispose()),[this.poleGeo,this.armGeo,this.lampHeadGeo,this.pillarGeo,this.boxGeo,this.pineGeo,this.pineTopGeo,this.mountainGeo,this.mountainCapGeo,this.mesaGeo,this.trunkGeo,this.palmTrunkGeo,this.palmFrondGeo,this.sakuraGeo,this.rockGeo].forEach(t=>t.dispose())}}function mv(r,e,t,n,i,s,a){const o=t[Math.floor(t.length/2)],l=o.inTunnel,c=o.onBridge,h=new Be,d=(u,f,m,_)=>{u.position.copy(f.position).addScaledVector(f.right,m).addScaledVector(f.up,_),h.makeBasis(f.right,f.up,f.tangent.clone().negate()),u.quaternion.setFromRotationMatrix(h)};if((n.biome==="city"||n.biome==="coastal")&&!c)for(const u of[.25,.75]){const f=t[Math.floor(u*(t.length-1))],m=new B(i.pillarGeo,i.pillarMat);m.position.copy(f.position),m.position.y-=18.8,m.rotation.y=f.yaw,r.add(m)}if(!l){const u=n.biome==="mountain_green"||n.biome==="snow_alpine"?1:2;for(let f=0;f<u;f++){const m=t[Math.min(t.length-1,Math.floor((f+.5)/u*t.length))],_=u===1?[e%2===0?-1:1]:[-1,1];for(const g of _){const p=new nt,y=new B(i.poleGeo,i.darkSteelMat);y.position.y=3.8;const M=new B(i.armGeo,i.darkSteelMat);M.position.set(-g*1.25,7.55,0);const v=new B(i.lampHeadGeo,i.lampGlowMat);v.position.set(-g*2.25,7.45,0),p.add(y,M,v),d(p,m,g*(s+.45),0),r.add(p)}}}if(!l&&e>1&&e%4===0){const u=new nt,f=s*2+2.4;for(const v of[-1,1]){const T=new B(i.boxGeo,i.darkSteelMat);T.scale.set(.42,8.8,.42),T.position.set(v*(s+.9),4.4,0),u.add(T)}const m=new B(i.boxGeo,i.darkSteelMat);m.scale.set(f,.52,.52),m.position.set(0,8.2,0),u.add(m);const _=Math.min(11.5,s*1.45),g=_*.25,p=new re(_,g,.22),y=i.getSignMaterial(n,Math.abs(e)),M=new B(p,[i.signBackMat,i.signBackMat,i.signBackMat,i.signBackMat,y,i.signBackMat]);M.position.set(0,7.9,.38),u.add(M),d(u,o,0,0),r.add(u)}if(n.id==="shuto"&&!l&&e>2&&e%16===0){const u=new nt,f=new B(i.boxGeo,i.tollRoofMat);f.scale.set(s*2+4,1.3,8.5),f.position.set(0,7.2,0);const m=new B(i.boxGeo,i.lampGlowMat);m.scale.set(s*2+3.8,.28,.28),m.position.set(0,6.45,4.3),u.add(f,m);for(const _ of[-1,1]){const g=new B(i.boxGeo,i.concreteMat);g.scale.set(1.2,7.2,2.2),g.position.set(_*(s+1.2),3.6,0),u.add(g)}d(u,o,0,0),r.add(u)}if(n.biome==="city"){const u=Math.max(3,Math.round((n.id==="shuto"?7:6)*a));for(let f=0;f<u;f++){const m=yn(e*17.3+f*5.1),_=yn(e*29.7+f*9.3),g=yn(e*43.1+f*2.9),p=f%2===0?-1:1,y=p*(s+13+m*30),M=11+_*16,v=12+g*16,T=28+m*80,E=t[Math.min(t.length-1,Math.floor(f/u*t.length))],A=new B(i.boxGeo,i.buildingMat);A.scale.set(M,T,v),A.position.copy(E.position).addScaledVector(E.right,y),A.position.y=T*.5-24,A.rotation.y=E.yaw,r.add(A);const R=new B(i.boxGeo,i.buildingRoofMat);if(R.scale.set(M*.58,3.2+g*5,v*.58),R.position.copy(A.position),R.position.y=T-24+(3.2+g*5)*.5,R.rotation.y=E.yaw,r.add(R),f<2&&!l&&g>.32){const S=i.billboardMats[Math.floor(_*i.billboardMats.length)],x=new B(i.boxGeo,[S,S,i.darkSteelMat,i.darkSteelMat,i.darkSteelMat,i.darkSteelMat]);x.scale.set(.55,5.8,11.5),x.position.copy(E.position).addScaledVector(E.right,p*(s+10.5)),x.position.y+=10+m*12,x.rotation.y=E.yaw,r.add(x)}}}else if(n.biome==="coastal"){if(c&&e%4===0){const u=new nt,f=68;for(const p of[-1,1]){const y=new B(i.boxGeo,i.bridgeRedMat);y.scale.set(2.4,f,3.6),y.position.set(p*(s+2.2),f*.5-12,0),u.add(y)}const m=new B(i.boxGeo,i.bridgeRedMat);m.scale.set((s+2.2)*2+2.4,3,2.8),m.position.set(0,f-18,0);const _=new B(i.boxGeo,i.bridgeRedMat);_.scale.set((s+2.2)*2+2,2.2,2.4),_.position.set(0,22,0);const g=new B(i.boxGeo,i.lampGlowMat);g.scale.set(2.2,2.2,2.2),g.position.set(0,f-11,0),u.add(m,_,g),d(u,o,0,0),r.add(u)}if(!c&&e%2===0&&a>.3){const u=e%4===0?-1:1,f=yn(e*11.7),m=new nt,_=new B(i.boxGeo,i.bridgeRedMat);_.scale.set(2.5,28,2.5),_.position.y=14;const g=new B(i.boxGeo,i.bridgeRedMat);g.scale.set(24,1.8,1.8),g.position.set(-u*8,26,0),g.rotation.z=u*.14,m.add(_,g),m.position.copy(o.position).addScaledVector(o.right,u*(s+32+f*24)),m.position.y=-4,m.rotation.y=o.yaw,r.add(m);const p=32+f*48,y=new B(i.boxGeo,i.buildingMat);y.scale.set(18,p,20),y.position.copy(o.position).addScaledVector(o.right,-u*(s+48+f*25)),y.position.y=p*.5-6,y.rotation.y=o.yaw,r.add(y)}}else if(n.biome==="mountain_green"){const u=Math.max(6,Math.round(14*a));for(let f=0;f<u;f++){const m=yn(e*13.7+f*3.1),_=yn(e*31.3+f*7.9),g=f%2===0?-1:1,p=t[Math.min(t.length-1,Math.floor(f/u*t.length))],y=s+4.2+m*24,M=n.hasCherryBlossoms&&_>.56,v=new nt,T=new B(i.trunkGeo,i.trunkMat);if(T.position.y=1.6,v.add(T),M){const E=new B(i.sakuraGeo,i.sakuraLeafMat);E.position.y=4.6,E.scale.setScalar(.85+m*.55),v.add(E)}else{const E=new B(i.pineGeo,i.pineLeafMat);E.position.y=5.4,E.scale.setScalar(.85+m*.65),v.add(E)}v.position.copy(p.position).addScaledVector(p.right,g*y),v.position.y-=.9,r.add(v)}for(const f of[-1,1]){const m=yn(e*19.3+f*7.7),_=new B(i.mountainGeo,i.greenHillMat),g=.85+m*.9,p=.65+m*1.1;_.scale.set(g,p,g*1.15),_.position.copy(o.position).addScaledVector(o.right,f*(s+56+m*36)),_.position.y+=p*22-22,_.rotation.y=m*Math.PI,r.add(_)}}else if(n.biome==="snow_alpine"){const u=Math.max(6,Math.round(13*a));for(let f=0;f<u;f++){const m=yn(e*15.1+f*3.7),_=f%2===0?-1:1,g=t[Math.min(t.length-1,Math.floor(f/u*t.length))],p=s+4.4+m*22,y=new nt,M=new B(i.trunkGeo,i.trunkMat);M.position.y=1.6;const v=new B(i.pineGeo,i.snowPineMat);v.position.y=5;const T=new B(i.pineTopGeo,i.snowCapMat);T.position.y=6.9,y.add(M,v,T),y.scale.setScalar(.85+m*.55),y.position.copy(g.position).addScaledVector(g.right,_*p),y.position.y-=.8,r.add(y)}for(const f of[-1,1]){const m=yn(e*23.1+f*9.3),_=new nt,g=new B(i.mountainGeo,i.snowRockMat),p=new B(i.mountainCapGeo,i.snowCapMat);p.position.y=22.8,_.add(g,p);const y=.9+m*.85,M=.95+m*1.15;_.scale.set(y,M,y*1.1),_.position.copy(o.position).addScaledVector(o.right,f*(s+52+m*30)),_.position.y+=M*26-24,_.rotation.y=m*Math.PI*2,r.add(_)}}else if(n.biome==="desert"){const u=Math.max(3,Math.round(7*a));for(let f=0;f<u;f++){const m=yn(e*11.9+f*6.3),_=f%2===0?-1:1,g=t[Math.min(t.length-1,Math.floor(f/u*t.length))],p=new nt,y=new B(i.palmTrunkGeo,i.trunkMat);y.position.y=4.6,p.add(y);for(let M=0;M<6;M++){const v=M/6*Math.PI*2+m,T=new B(i.boxGeo,i.palmLeafMat);T.scale.set(.65,.08,3.6),T.position.set(Math.sin(v)*1.55,8.95,Math.cos(v)*1.55),T.rotation.y=v,T.rotation.x=.42,p.add(T)}p.position.copy(g.position).addScaledVector(g.right,_*(s+5.5+m*10)),p.position.y-=.6,r.add(p)}for(const f of[-1,1]){const m=yn(e*27.7+f*4.1);if(m>.35){const _=new B(i.mesaGeo,i.desertMesaMat);_.scale.set(.8+m*1.3,.8+m*1.4,.9+m*1.2),_.position.copy(o.position).addScaledVector(o.right,f*(s+48+m*35)),_.position.y+=8*m-6,_.rotation.y=m*Math.PI,r.add(_)}else{const _=26+m*62,g=new B(i.boxGeo,i.desertBuildingMat);g.scale.set(16,_,18),g.position.copy(o.position).addScaledVector(o.right,f*(s+28+m*18)),g.position.y=_*.5-6,g.rotation.y=o.yaw,r.add(g)}}}}class gv{root=new nt;spline;config;palette;chunks=new Map;roadMat;barrierMat;guardrailMat;waterMesh=null;finishArch=null;textures;propDensity;currentIsWet=!1;constructor(e,t,n,i,s=1){this.config=e,this.textures=t,this.propDensity=i,this.currentIsWet=n,this.spline=new Q_(e,42,s),this.palette=new pv(t,e);const a=t.getRoadTextures(e.lanes,n);this.roadMat=new be({map:a.map,normalMap:a.normalMap,roughnessMap:a.roughnessMap,emissive:"#ffffff",emissiveMap:a.emissiveMap,emissiveIntensity:.9,roughness:n?.42:.88,metalness:n?.25:.04,side:wt});const o=t.getConcreteTextures();this.barrierMat=new be({map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,roughness:.85,metalness:.06,side:wt});const l=t.getGuardrailTextures();if(this.guardrailMat=new be({map:l.map,normalMap:l.normalMap,roughnessMap:l.roughnessMap,roughness:.36,metalness:.78,side:wt}),e.hasWater){const c=new sn(1800,1800,1,1);c.rotateX(-Math.PI/2);const h=new be({color:e.biome==="mountain_green"?"#1c657d":"#0e2842",roughness:.14,metalness:.82});this.waterMesh=new B(c,h),this.waterMesh.position.y=e.biome==="mountain_green"?-18:-4,this.root.add(this.waterMesh)}}setFinishLine(e){if(this.finishArch&&(this.root.remove(this.finishArch),this.finishArch=null),e===null)return;const t=new nt,n=this.spline.halfRoadWidth,i=n*2+2.4;for(const c of[-1,1]){const h=new B(this.palette.boxGeo,this.palette.darkSteelMat);h.scale.set(.75,11.5,.75),h.position.set(c*(n+.85),5.75,0),t.add(h);const d=new B(this.palette.boxGeo,this.palette.lampGlowMat);d.scale.set(1.2,1.2,1.2),d.position.set(c*(n+.85),11.8,0),t.add(d)}const s=new B(this.palette.boxGeo,this.palette.finishBannerMat);s.scale.set(i,2.8,.45),s.position.set(0,9.6,0),t.add(s);const a=new B(new sn(n*2,3.2),this.palette.finishBannerMat);a.rotation.x=-Math.PI/2,a.position.set(0,.04,0),t.add(a);const o={s:e,position:new C,tangent:new C,right:new C,up:new C,curvature:0,bank:0,yaw:0,inTunnel:!1,onBridge:!1};this.spline.sampleAt(e,o),t.position.copy(o.position);const l=new Be().makeBasis(o.right,o.up,o.tangent.clone().negate());t.quaternion.setFromRotationMatrix(l),this.finishArch=t,this.root.add(t)}setWetness(e,t,n){if(this.palette.setWindowGlow(n,t),this.roadMat.emissiveIntensity=t?1.15:.12,this.currentIsWet===e)return;this.currentIsWet=e;const i=this.textures.getRoadTextures(this.config.lanes,e);this.roadMat.map=i.map,this.roadMat.normalMap=i.normalMap,this.roadMat.roughnessMap=i.roughnessMap,this.roadMat.emissiveMap=i.emissiveMap??null,this.roadMat.roughness=e?.36:.88,this.roadMat.metalness=e?.28:.04,this.roadMat.needsUpdate=!0}update(e,t,n,i){const s=Math.floor(e/Mn),a=s-i,o=s+n;for(const[l,c]of this.chunks.entries())if(l<a||l>o){this.root.remove(c.group);for(const h of c.disposables)h.dispose();this.chunks.delete(l)}this.spline.pruneBefore(a);for(let l=a;l<=o;l++)if(!this.chunks.has(l)){const c=this.buildChunk(l);this.chunks.set(l,c),this.root.add(c.group)}this.waterMesh&&(this.waterMesh.position.x=t.x,this.waterMesh.position.z=t.z-220)}buildChunk(e){const t=new nt,n=[],i=this.spline.ensureChunk(e),s=this.spline.halfRoadWidth,a=i[0].inTunnel,o=this.buildRibbonGeometry(i,-s,s,0,0,Mn/14);n.push(o);const l=new B(o,this.roadMat);if(l.receiveShadow=!0,t.add(l),this.config.biome==="city"||this.config.biome==="coastal"){const u=this.buildRibbonGeometry(i,-s-.8,s+.8,-1.2,-1.2,1);n.push(u);const f=new B(u,this.palette.concreteMat);t.add(f)}else{const u=this.config.biome==="snow_alpine"?this.palette.snowGroundMat:this.config.biome==="desert"?this.palette.desertSandMat:this.palette.greenHillMat;for(const f of[-1,1]){const m=f*s,_=f*(s+135),g=this.config.biome==="desert"?-2:4.5,p=this.buildRibbonGeometry(i,Math.min(m,_),Math.max(m,_),f<0?g:-.45,f<0?-.45:g,2);n.push(p);const y=new B(p,u);y.receiveShadow=!0,t.add(y)}}const c=this.config.biome==="mountain_green"||this.config.biome==="snow_alpine"?this.guardrailMat:this.barrierMat,h=this.config.id==="osaka"?1.55:1.18;for(const u of[-1,1]){const f=u*s,m=this.buildVerticalWallGeometry(i,f,0,h,u);n.push(m);const _=new B(m,c);_.castShadow=!0,_.receiveShadow=!0,t.add(_)}if(this.config.hasSnow&&!a)for(const u of[-1,1]){const f=this.buildRibbonGeometry(i,u*(s-.5)-.45,u*(s-.5)+.45,.08,.24,2);n.push(f),t.add(new B(f,this.palette.snowCapMat))}const d=this.spline.getRampsForChunk(e);for(const u of d)this.buildRampMesh(t,n,u);if(a){const u=this.buildTunnelArchGeometry(i,s+.4,7.6);n.push(u),t.add(new B(u,this.palette.tunnelWallMat));const f=this.buildRibbonGeometry(i,-.75,.75,7.32,7.32,1);n.push(f),t.add(new B(f,this.palette.tunnelLightMat));for(const m of[-1,1]){const _=this.buildRibbonGeometry(i,m*(s-.6)-.25,m*(s-.6)+.25,5.4,5.4,1);n.push(_),t.add(new B(_,this.palette.tunnelLightMat))}}return mv(t,e,i,this.config,this.palette,s,this.propDensity),{chunkIndex:e,group:t,disposables:n}}buildRampMesh(e,t,n){const s=[],a=[],o=[],l={s:0,position:new C,tangent:new C,right:new C,up:new C,curvature:0,bank:0,yaw:0,inTunnel:!1,onBridge:!1},c=new C,h=new C;for(let f=0;f<=10;f++){const m=f/10,_=n.sStart+m*n.length,g=n.kind==="jump_ramp"?n.height*Math.pow(m,1.35):n.height*Math.sin(m*Math.PI);if(this.spline.sampleAt(_,l),c.copy(l.position).addScaledVector(l.right,n.lateralCenter-n.halfWidth).addScaledVector(l.up,g+.04),h.copy(l.position).addScaledVector(l.right,n.lateralCenter+n.halfWidth).addScaledVector(l.up,g+.04),s.push(c.x,c.y,c.z,h.x,h.y,h.z),a.push(0,m*2,1,m*2),f<10){const p=f*2,y=p+1,M=p+2,v=p+3;o.push(p,y,M,y,v,M)}}const d=new Mt;d.setAttribute("position",new ut(s,3)),d.setAttribute("uv",new ut(a,2)),d.setIndex(o),d.computeVertexNormals(),t.push(d);const u=new B(d,n.kind==="jump_ramp"?this.palette.jumpRampMat:this.palette.speedBreakerMat);if(u.receiveShadow=!0,e.add(u),n.kind==="jump_ramp"){const f={s:n.sStart+n.length,position:new C,tangent:new C,right:new C,up:new C,curvature:0,bank:0,yaw:0,inTunnel:!1,onBridge:!1};this.spline.sampleAt(n.sStart+n.length,f);const m=new re(n.halfWidth*2,n.height,.25);t.push(m);const _=new B(m,this.palette.jumpRampSideMat);_.position.copy(f.position).addScaledVector(f.right,n.lateralCenter).addScaledVector(f.up,n.height*.5);const g=new Be().makeBasis(f.right,f.up,f.tangent.clone().negate());_.quaternion.setFromRotationMatrix(g),e.add(_)}}buildRibbonGeometry(e,t,n,i,s,a){const o=e.length,l=new Float32Array(o*2*3),c=new Float32Array(o*2*2),h=[],d=new C;for(let f=0;f<o;f++){const m=e[f],_=f/(o-1)*a;if(d.copy(m.position).addScaledVector(m.right,t).addScaledVector(m.up,i),l[f*6]=d.x,l[f*6+1]=d.y,l[f*6+2]=d.z,d.copy(m.position).addScaledVector(m.right,n).addScaledVector(m.up,s),l[f*6+3]=d.x,l[f*6+4]=d.y,l[f*6+5]=d.z,c[f*4]=0,c[f*4+1]=_,c[f*4+2]=1,c[f*4+3]=_,f<o-1){const g=f*2,p=g+1,y=g+2,M=g+3;h.push(g,p,y,p,M,y)}}const u=new Mt;return u.setAttribute("position",new gt(l,3)),u.setAttribute("uv",new gt(c,2)),u.setIndex(h),u.computeVertexNormals(),u}buildVerticalWallGeometry(e,t,n,i,s){const a=e.length,l=t+s*.55,c=new Float32Array(a*4*3),h=new Float32Array(a*4*2),d=[],u=new C;for(let m=0;m<a;m++){const _=e[m],g=m/(a-1)*4,p=[[t,n,0],[t,i,.5],[l,i,.75],[l,n,1]];for(let y=0;y<4;y++){u.copy(_.position).addScaledVector(_.right,p[y][0]).addScaledVector(_.up,p[y][1]);const M=(m*4+y)*3;c[M]=u.x,c[M+1]=u.y,c[M+2]=u.z;const v=(m*4+y)*2;h[v]=g,h[v+1]=p[y][2]}if(m<a-1){const y=m*4,M=(m+1)*4;for(let v=0;v<3;v++)d.push(y+v,y+v+1,M+v),d.push(y+v+1,M+v+1,M+v)}}const f=new Mt;return f.setAttribute("position",new gt(c,3)),f.setAttribute("uv",new gt(h,2)),f.setIndex(d),f.computeVertexNormals(),f}buildTunnelArchGeometry(e,t,n){const i=e.length,s=12,a=new Float32Array(i*(s+1)*3),o=new Float32Array(i*(s+1)*2),l=[],c=new C;for(let d=0;d<i;d++){const u=e[d],f=d/(i-1)*4;for(let m=0;m<=s;m++){const _=m/s*Math.PI,g=Math.cos(_)*t,p=Math.sin(_)*n;c.copy(u.position).addScaledVector(u.right,g).addScaledVector(u.up,p);const y=(d*(s+1)+m)*3;a[y]=c.x,a[y+1]=c.y,a[y+2]=c.z;const M=(d*(s+1)+m)*2;o[M]=m/s,o[M+1]=f}if(d<i-1)for(let m=0;m<s;m++){const _=d*(s+1)+m,g=_+1,p=_+(s+1),y=p+1;l.push(_,p,g,g,p,y)}}const h=new Mt;return h.setAttribute("position",new gt(a,3)),h.setAttribute("uv",new gt(o,2)),h.setIndex(l),h.computeVertexNormals(),h}dispose(){for(const e of this.chunks.values()){this.root.remove(e.group);for(const t of e.disposables)t.dispose()}this.chunks.clear(),this.roadMat.dispose(),this.barrierMat.dispose(),this.guardrailMat.dispose(),this.palette.dispose(),this.waterMesh&&(this.waterMesh.geometry.dispose(),this.waterMesh.material.dispose())}}const Lc=[{name:"APEX-01",color:"#ef4444",accent:"#f8fafc"},{name:"NOVA-07",color:"#f97316",accent:"#111827"},{name:"ZENITH-4",color:"#22c55e",accent:"#0f172a"},{name:"PULSE-9",color:"#06b6d4",accent:"#f8fafc"},{name:"KRONOS-2",color:"#eab308",accent:"#111827"},{name:"STRIKE-5",color:"#ec4899",accent:"#f8fafc"},{name:"SPECTRE-8",color:"#e2e8f0",accent:"#2563eb"}];class _v{root=new nt;racers=[];config;maxPool=7;glassMat=new Bt({color:"#09111f",roughness:.04,metalness:.72,clearcoat:1});carbonMat=new be({color:"#171b22",roughness:.35,metalness:.55});tireMat=new be({color:"#14161a",roughness:.85});rimMat=new be({color:"#cbd5e1",roughness:.2,metalness:.92});headlightMat=new be({color:"#f4fbff",emissive:"#e0f2fe",emissiveIntensity:3.4});taillightMat=new be({color:"#7f1d1d",emissive:"#ff1f2d",emissiveIntensity:3.2});wheelGeo=new Ft(.35,.35,.32,16);tmpPos=new C;tmpBasis=new Be;tmpForward=new C;tmpQuatPitch=new Vt;xAxis=new C(1,0,0);tmpFrame={s:0,position:new C,tangent:new C,right:new C,up:new C,curvature:0,bank:0,yaw:0,inTunnel:!1,onBridge:!1};constructor(e){this.config=e,this.wheelGeo.rotateZ(Math.PI/2);for(let t=0;t<this.maxPool;t++){const n=Lc[t%Lc.length],i=this.createRivalMesh(n.color,n.accent);i.group.visible=!1,this.root.add(i.group),this.racers.push({id:t,name:n.name,color:n.color,group:i.group,wheelMeshes:i.wheels,s:0,lateral:0,targetLane:1,speedMs:0,maxSpeedMs:90,skill:.75,heightAboveRoad:0,verticalVel:0,airborne:!1,airPitch:0,laneChangeTimer:2,finished:!1,finishTimeSec:0,active:!1})}}createRivalMesh(e,t){const n=new nt,i=new Bt({color:e,metalness:.82,roughness:.14,clearcoat:1,clearcoatRoughness:.03}),s=new be({color:t,roughness:.3,metalness:.4}),a=new B(new re(2.02,.46,4.72),i);a.position.set(0,.46,0),a.castShadow=!0;const o=new B(new re(1.9,.24,1.35),i);o.position.set(0,.56,-1.75),o.rotation.x=.14;const l=new B(new re(1.48,.4,1.92),this.glassMat);l.position.set(0,.88,-.02);const c=new B(new re(1.26,.06,1.1),s);c.position.set(0,1.1,.06);const h=new B(new re(2.06,.05,.52),this.carbonMat);h.position.set(0,.18,-2.28);const d=new B(new re(1.96,.05,.34),this.carbonMat);d.position.set(0,1.04,2.18);const u=new B(new re(.28,.03,4.4),s);u.position.set(0,.7,0),n.add(a,o,l,c,h,d,u);for(const g of[-1,1]){const p=new B(new re(.05,.38,.18),this.carbonMat);p.position.set(g*.56,.84,2.12);const y=new B(new re(.42,.09,.1),this.headlightMat);y.position.set(g*.68,.52,-2.35);const M=new B(new re(.56,.08,.1),this.taillightMat);M.position.set(g*.62,.6,2.38),n.add(p,y,M)}const f=new yt({color:e,transparent:!0,opacity:.92}),m=new B(new $o(.24,0),f);m.position.set(0,2.05,0),n.add(m);const _=[];for(const g of[-1,1])for(const p of[-1.42,1.42]){const y=new B(this.wheelGeo,this.tireMat);y.position.set(g*.98,.35,p);const M=new B(new Ft(.21,.21,.34,12).rotateZ(Math.PI/2),this.rimMat);y.add(M),n.add(y),_.push(y)}return{group:n,wheels:_}}setupRace(e,t,n,i,s,a){const o=this.config.lanes>=5?2:1,l=o,c=Math.max(1,this.config.lanes-o),h=Math.max(0,Math.min(this.maxPool,e));for(let d=0;d<this.racers.length;d++){const u=this.racers[d];if(d>=h){u.active=!1,u.group.visible=!1;continue}const f=h<=1?.5:d/(h-1);u.skill=i+f*(s-i),u.maxSpeedMs=Math.max(66,n.topSpeedKmh/3.6*u.skill);const m=l+d%c;u.targetLane=m,u.lateral=a.getLaneOffset(m),u.s=t+10+Math.floor(d/2)*10+d%2*4,u.speedMs=0,u.heightAboveRoad=0,u.verticalVel=0,u.airborne=!1,u.airPitch=0,u.laneChangeTimer=1.8+Math.random()*2.5,u.finished=!1,u.finishTimeSec=0,u.active=!0,u.group.visible=!0,this.syncTransform(u,a)}}hideAll(){for(const e of this.racers)e.active=!1,e.group.visible=!1}update(e,t,n,i,s,a,o){const c=this.config.lanes>=5?2:1,h=this.config.lanes-1;for(const d of this.racers){if(!d.active)continue;if(!o){this.syncTransform(d,s);continue}const u=d.s-t;let f=d.maxSpeedMs;u>180?f*=.86:u<-150&&(f*=1.09),d.finished&&(f=Math.min(f,42)),d.laneChangeTimer-=e;let m=!1;for(const M of a){if(!M.active)continue;const v=M.s-d.s;if(v>4&&v<42&&Math.abs(M.lateral-d.lateral)<2.1){m=!0,v<16&&(f=Math.min(f,28));break}}if((m||d.laneChangeTimer<=0)&&c<h){d.laneChangeTimer=2.4+Math.random()*2.8;const M=d.targetLane<h?d.targetLane+1:d.targetLane-1;d.targetLane=Math.max(c,Math.min(h,M))}const _=d.airborne?0:d.speedMs<f?14.5*d.skill:-12;d.speedMs=xe.clamp(d.speedMs+_*e,10,d.maxSpeedMs*1.12),d.s+=d.speedMs*e;const p=s.getLaneOffset(d.targetLane)-d.lateral;Math.abs(p)>.05&&!d.airborne&&(d.lateral+=Math.sign(p)*Math.min(Math.abs(p),e*6.2));const y=s.sampleRampAt(d.s,d.lateral);d.airborne?(d.verticalVel-=15.8*e,d.heightAboveRoad+=d.verticalVel*e,d.airPitch=xe.lerp(d.airPitch,d.verticalVel*.015,Math.min(1,e*6)),d.heightAboveRoad<=y.height&&d.verticalVel<0&&(d.heightAboveRoad=y.height,d.verticalVel=0,d.airborne=!1)):(y.ramp&&y.slope>.08&&d.speedMs>28?(d.heightAboveRoad=y.height,y.ramp.kind==="jump_ramp"&&d.s>y.ramp.sStart+y.ramp.length*.88&&(d.airborne=!0,d.verticalVel=xe.clamp(d.speedMs*y.slope*1.2,6,16))):d.heightAboveRoad=xe.lerp(d.heightAboveRoad,y.height,Math.min(1,e*16)),d.airPitch=xe.lerp(d.airPitch,y.slope*.65,Math.min(1,e*12))),!d.finished&&d.s>=n&&(d.finished=!0,d.finishTimeSec=i);for(const M of d.wheelMeshes)M.rotation.x-=d.speedMs/.35*e;this.syncTransform(d,s)}}getPlayerPosition(e){let t=0,n=1;for(const i of this.racers)i.active&&(n++,i.s>e&&t++);return{position:t+1,total:n}}syncTransform(e,t){t.sampleAt(e.s,this.tmpFrame),this.tmpPos.copy(this.tmpFrame.position).addScaledVector(this.tmpFrame.right,e.lateral).addScaledVector(this.tmpFrame.up,e.heightAboveRoad),e.group.position.copy(this.tmpPos),this.tmpForward.copy(this.tmpFrame.tangent).negate(),this.tmpBasis.makeBasis(this.tmpFrame.right,this.tmpFrame.up,this.tmpForward),e.group.quaternion.setFromRotationMatrix(this.tmpBasis),this.tmpQuatPitch.setFromAxisAngle(this.xAxis,e.airPitch),e.group.quaternion.multiply(this.tmpQuatPitch)}dispose(){this.wheelGeo.dispose(),this.glassMat.dispose(),this.carbonMat.dispose(),this.tireMat.dispose(),this.rimMat.dispose(),this.headlightMat.dispose(),this.taillightMat.dispose(),this.root.traverse(e=>{if(e instanceof B){e.geometry.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t)n.dispose()}})}}const Dc={sedan:{l:4.7,w:1.88,h:1.44,speedMin:82/3.6,speedMax:118/3.6,colors:["#eef2f6","#1e242e","#b82528","#1a569e","#34495e","#d6d9df","#2c6b4f"]},suv:{l:4.95,w:2,h:1.86,speedMin:78/3.6,speedMax:108/3.6,colors:["#f2f4f7","#262b33","#495a4b","#8d96a2","#324861"]},truck:{l:7.4,w:2.28,h:3.05,speedMin:66/3.6,speedMax:90/3.6,colors:["#f0f2f5","#2a5a96","#d9532b","#e5a428"]},bus:{l:10.6,w:2.52,h:3.22,speedMin:66/3.6,speedMax:88/3.6,colors:["#edf1f5","#1d5e96","#cc4a28"]}};class vv{root=new nt;pool=[];maxPoolSize=34;activeTargetCount=14;config;blinkPhase=0;glassMat=new be({color:"#0d1522",roughness:.06,metalness:.78});darkTrimMat=new be({color:"#16191f",roughness:.65,metalness:.35});tireMat=new be({color:"#141518",roughness:.85});rimMat=new be({color:"#cbd3df",roughness:.22,metalness:.92});plateMat=new yt({color:"#eef2f5"});headlightMat=new be({color:"#f4fbff",emissive:"#e6f5ff",emissiveIntensity:3.8});wheelGeo=new Ft(.35,.35,.28,16);rimGeo=new Ft(.2,.2,.3,14);tmpPos=new C;tmpBasis=new Be;tmpForward=new C;tmpFlipQuat=new Vt().setFromAxisAngle(new C(0,1,0),Math.PI);tmpFrame={s:0,position:new C,tangent:new C,right:new C,up:new C,curvature:0,bank:0,yaw:0,inTunnel:!1,onBridge:!1};constructor(e){this.config=e,this.wheelGeo.rotateZ(Math.PI/2),this.rimGeo.rotateZ(Math.PI/2);const t=["sedan","sedan","suv","sedan","truck","suv","bus"];for(let n=0;n<this.maxPoolSize;n++){const i=t[n%t.length],s=this.createVehicle(n,i);s.group.visible=!1,this.pool.push(s),this.root.add(s.group)}}setConfig(e,t,n){this.config=e;for(const i of this.pool)i.active=!1,i.group.visible=!1;this.seedAround(t,n)}setDensityCount(e){this.activeTargetCount=Math.max(0,Math.min(this.maxPoolSize,e));let t=0;for(const n of this.pool)n.active&&(t++,t>this.activeTargetCount&&(n.active=!1,n.group.visible=!1))}getOncomingLaneCount(){return this.config.lanes>=5?2:1}isSpotClear(e,t,n,i){const s=n.getLaneOffset(t);for(const a of this.pool){if(!a.active||a.id===i)continue;const o=Math.abs(a.s-e),l=Math.abs(a.lateral-s);if(l<2.4&&o<125||l>=2.4&&o<42)return!1}return!0}placeVehicle(e,t,n,i,s){const a=this.getOncomingLaneCount(),o=i<a,l=Dc[e.kind],c=l.speedMin+Math.random()*(l.speedMax-l.speedMin);let h=i,d=t+n;for(let u=0;u<10&&!this.isSpotClear(d,h,s,e.id);u++)h=(h+1)%this.config.lanes,d+=48;e.s=d,e.targetLane=h,e.lateral=s.getLaneOffset(h),e.isOncoming=h<a,e.targetSpeedMs=o?-(c*.85):c,e.speedMs=e.targetSpeedMs,e.signalDir=0,e.laneChangeTimer=8+Math.random()*10,e.nearMissedByPlayer=!1,e.active=!0,e.group.visible=!0}seedAround(e,t){let n=0;for(const i of this.pool){if(n>=this.activeTargetCount){i.active=!1,i.group.visible=!1;continue}const s=n%this.config.lanes,a=95+n*78+Math.random()*32;this.placeVehicle(i,e,a,s,t),n++}}createVehicle(e,t){const n=Dc[t],i=n.colors[e%n.colors.length],s=new nt,a=new Bt({color:i,metalness:t==="sedan"||t==="suv"?.72:.25,roughness:t==="sedan"||t==="suv"?.2:.48,clearcoat:t==="sedan"||t==="suv"?.9:.15}),o=new be({color:"#eceff4",roughness:.55,metalness:.18}),l=new be({color:"#5a0c10",emissive:"#ff1f2d",emissiveIntensity:2.2}),c=new yt({color:"#442600"}),h=new yt({color:"#442600"});if(t==="sedan"){const m=new B(new re(n.w,.58,n.l),a);m.position.set(0,.54,0),m.castShadow=!0;const _=new B(new re(n.w*.96,.14,1.38),a);_.position.set(0,.84,-n.l*.3),_.rotation.x=.08;const g=new B(new re(n.w*.94,.14,1.05),a);g.position.set(0,.86,n.l*.34);const p=new B(new re(n.w*.82,.48,2.15),this.glassMat);p.position.set(0,1.06,.16);const y=new B(new re(n.w*.78,.08,1.55),a);y.position.set(0,1.32,.18);const M=new B(new re(n.w*.62,.24,.08),this.darkTrimMat);M.position.set(0,.48,-n.l*.5-.01);for(const v of[-1,1]){const T=new B(new re(.18,.08,.14),a);T.position.set(v*(n.w*.52),.92,-.58),s.add(T)}s.add(m,_,g,p,y,M)}else if(t==="suv"){const m=new B(new re(n.w,.74,n.l),a);m.position.set(0,.66,0),m.castShadow=!0;const _=new B(new re(n.w*.88,.66,n.l*.66),this.glassMat);_.position.set(0,1.3,.32);const g=new B(new re(n.w*.86,.1,n.l*.6),a);g.position.set(0,1.66,.34);const p=new B(new re(n.w*.72,.32,.1),this.darkTrimMat);p.position.set(0,.66,-n.l*.5-.01);for(const y of[-1,1]){const M=new B(new re(.06,.06,2.2),this.darkTrimMat);M.position.set(y*.62,1.74,.34),s.add(M)}s.add(m,_,g,p)}else if(t==="truck"){const m=new B(new re(n.w*.92,1.78,1.95),a);m.position.set(0,1.24,-n.l*.36),m.castShadow=!0;const _=new B(new re(n.w*.86,.68,.12),this.glassMat);_.position.set(0,1.56,-n.l*.36-.95);const g=new B(new re(n.w*.78,.42,.1),this.darkTrimMat);g.position.set(0,.78,-n.l*.36-.96);const p=new B(new re(n.w,2.22,5.15),o);p.position.set(0,1.72,n.l*.14),p.castShadow=!0;const y=new B(new re(n.w+.03,.18,5.1),a);y.position.set(0,1.38,n.l*.14);const M=new B(new re(n.w*.92,.18,.18),this.darkTrimMat);M.position.set(0,.44,n.l*.5);const v=new B(new re(n.w*.72,.24,n.l*.94),this.darkTrimMat);v.position.set(0,.48,0),s.add(m,_,g,p,y,M,v)}else{const m=new B(new re(n.w,2.68,n.l),a);m.position.set(0,1.72,0),m.castShadow=!0;const _=new B(new re(n.w+.04,.98,n.l*.92),this.glassMat);_.position.set(0,2.18,-.05);const g=new B(new re(1.4,.26,3.8),o);g.position.set(0,3.16,.4),s.add(m,_,g)}const d=t==="truck"||t==="bus"?[-n.l*.34,n.l*.26]:[-n.l*.31,n.l*.31],u=n.w*.48;for(const m of[-1,1])for(const _ of d){const g=new B(this.wheelGeo,this.tireMat);g.position.set(m*u,.35,_);const p=new B(this.rimGeo,this.rimMat);p.position.copy(g.position),s.add(g,p)}const f=new B(new sn(.36,.16),this.plateMat);f.position.set(0,.58,n.l*.5+.035),s.add(f);for(const m of[-1,1]){const _=new B(new re(.4,.16,.1),this.headlightMat);_.position.set(m*(n.w*.35),.68,-n.l*.5-.03);const g=new B(new re(.44,.15,.1),l);g.position.set(m*(n.w*.33),.72,n.l*.5+.03);const p=new B(new re(.18,.13,.11),m<0?c:h);p.position.set(m*(n.w*.46),.72,n.l*.5+.035),s.add(_,g,p)}return{id:e,kind:t,group:s,brakeMat:l,leftSignalMat:c,rightSignalMat:h,s:0,lateral:0,targetLane:0,speedMs:25,targetSpeedMs:25,isOncoming:!1,length:n.l,width:n.w,height:n.h,laneChangeTimer:6,signalDir:0,active:!1,nearMissedByPlayer:!1,braking:!1}}update(e,t,n,i){this.blinkPhase+=e*4.2;const s=Math.sin(this.blinkPhase*Math.PI)>0;this.headlightMat.emissiveIntensity=i?4.2:1.5;let a=0;for(const l of this.pool)l.active&&a++;const o=this.getOncomingLaneCount();for(const l of this.pool){if(!l.active&&a<this.activeTargetCount){const h=Math.floor(Math.random()*this.config.lanes);this.placeVehicle(l,t,190+Math.random()*240,h,n),a++}if(!l.active)continue;if(l.s<t-45||l.s>t+490){const h=Math.floor(Math.random()*this.config.lanes);this.placeVehicle(l,t,220+Math.random()*240,h,n)}let c=l.targetSpeedMs;l.braking=!1;for(const h of this.pool){if(!h.active||h.id===l.id||h.isOncoming!==l.isOncoming)continue;const d=l.isOncoming?l.s-h.s:h.s-l.s;d>0&&d<40&&Math.abs(h.lateral-l.lateral)<2.2&&(c=Math.abs(h.speedMs)*.9*(l.isOncoming?-1:1),l.braking=!0)}if(l.speedMs=xe.lerp(l.speedMs,c,Math.min(1,e*3)),l.s+=l.speedMs*e,!l.isOncoming&&this.config.lanes-o>=2){l.laneChangeTimer-=e;const d=n.getLaneOffset(l.targetLane)-l.lateral;if(l.laneChangeTimer<=0&&Math.abs(d)<.08){l.laneChangeTimer=7+Math.random()*8;const u=Math.random()>.5?1:-1,f=l.targetLane+u;f>=o&&f<this.config.lanes&&this.isSpotClear(l.s,f,n,l.id)&&(l.targetLane=f,l.signalDir=u>0?1:-1)}Math.abs(d)>.05?l.lateral+=Math.sign(d)*Math.min(Math.abs(d),e*2.1):l.signalDir=0}l.brakeMat.emissiveIntensity=l.braking?5.2:i?2.4:.9,l.leftSignalMat.color.set(l.signalDir===-1&&s?"#ffaa00":"#3a2200"),l.rightSignalMat.color.set(l.signalDir===1&&s?"#ffaa00":"#3a2200"),n.sampleAt(l.s,this.tmpFrame),this.tmpPos.copy(this.tmpFrame.position).addScaledVector(this.tmpFrame.right,l.lateral),l.group.position.copy(this.tmpPos),this.tmpForward.copy(this.tmpFrame.tangent).negate(),this.tmpBasis.makeBasis(this.tmpFrame.right,this.tmpFrame.up,this.tmpForward),l.group.quaternion.setFromRotationMatrix(this.tmpBasis),l.isOncoming&&l.group.quaternion.multiply(this.tmpFlipQuat)}}getClosestPassingDistance(e){let t=1/0;for(const n of this.pool){if(!n.active)continue;const i=Math.abs(n.s-e.s);if(i<14){const s=Math.hypot(i,Math.abs(n.lateral-e.lateral));s<t&&(t=s)}}return t}dispose(){this.wheelGeo.dispose(),this.rimGeo.dispose(),this.glassMat.dispose(),this.darkTrimMat.dispose(),this.tireMat.dispose(),this.rimMat.dispose(),this.plateMat.dispose(),this.headlightMat.dispose(),this.root.traverse(e=>{if(e instanceof B){e.geometry.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const n of t)n.dispose()}})}}const qi=k0,Ha=1/120,Ls=24,yv={empty:0,light:4,medium:8,heavy:13},Mv={empty:"OFF",light:"LOW",medium:"MED",heavy:"HIGH"},za=["empty","light","medium","heavy"];class xv{renderer;driveScene=new Go;camera;composer;renderPass;bloomPass;sunLight;hemiLight;ambientLight;tunnelAmbientBoost=0;saveManager=new tv;textures;envLoader;vehicleLoader=new C_;audio=new P_;cameraRig=new D_;collision=new Z_;particles;skidMarks;weatherEffects;garageScene;streamer;traffic;rivals;physics;vehicleRig;hud;garageUI;pauseMenu;touchControls;mode="garage";playMode="race";currentLevel=1;raceFinishS=1800;countdownTimer=0;countdownVal=-1;goBannerTimer=0;headlightsOn=!0;currentCarSpec;currentHighwayId;currentWeather;currentTrafficDensity;currentQuality;keys=new Set;shiftUpQueue=!1;shiftDownQueue=!1;input={throttle:0,brake:0,steer:0,handbrake:!1,nitro:!1,shiftUpPressed:!1,shiftDownPressed:!1};rafId=0;lastFrameTime=0;accumulator=0;elapsedDriveSec=0;totalTimeSec=0;lastSavedDistanceKm=0;saveTimer=0;nearMissCount=0;nearMissStreak=0;nearMissTimer=0;nearMissDecayTimer=0;lastNearMissBonus=0;jumpToastTimer=0;lastJumpToastM=0;collisionFlash=0;fpsFrames=0;fpsClock=0;currentFps=60;dashUpdateTimer=0;tmpVecA=new C;tmpVecB=new C;tmpVecC=new C;loadingOverlay;loadingFill;deferredInstallPrompt=null;constructor(){const e=document.getElementById("game-canvas"),t=document.getElementById("speedlines-canvas");this.loadingOverlay=document.getElementById("loading-overlay"),this.loadingFill=document.getElementById("loading-bar-fill");const n=this.saveManager.get();this.currentCarSpec=qi.find(s=>s.id===n.selectedCar)??qi[0],this.currentHighwayId=n.selectedHighway,this.currentWeather=n.weather,this.currentTrafficDensity=n.trafficDensity,this.currentQuality=n.quality,this.currentLevel=n.selectedLevel,this.playMode=n.playMode,this.renderer=new C0({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Ze,this.renderer.toneMapping=Fc,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Uc,this.renderer.setSize(window.innerWidth,window.innerHeight),this.camera=new Zt(62,window.innerWidth/window.innerHeight,.25,1300),this.composer=new N0(this.renderer),this.renderPass=new F0(this.driveScene,this.camera),this.bloomPass=new ds(new we(window.innerWidth,window.innerHeight),.55,.48,.74),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.sunLight=new Fs("#fff2dd",1.8),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=160;const i=48;this.sunLight.shadow.camera.left=-i,this.sunLight.shadow.camera.right=i,this.sunLight.shadow.camera.top=i,this.sunLight.shadow.camera.bottom=-i,this.driveScene.add(this.sunLight,this.sunLight.target),this.hemiLight=new uh("#8cb8e8","#222630",.9),this.driveScene.add(this.hemiLight),this.ambientLight=new Du("#202a3c",.3),this.driveScene.add(this.ambientLight),this.textures=new G0(this.renderer.capabilities.getMaxAnisotropy()),this.envLoader=new z0(this.renderer),this.driveScene.add(this.envLoader.getSkyMesh()),this.particles=new I_(600),this.driveScene.add(this.particles.points),this.skidMarks=new U_,this.driveScene.add(this.skidMarks.mesh),this.weatherEffects=new N_(t,1500),this.driveScene.add(this.weatherEffects.rainLines),this.driveScene.add(this.weatherEffects.snowPoints),this.garageScene=new $_(this.camera,e),this.audio.setVolume(n.volume,n.muted),this.audio.setProfile(this.currentCarSpec.audioProfile),this.hud=new lv(document.getElementById("hud-root"),{onCycleCamera:()=>this.cameraRig.cycleMode(),onCycleWeather:()=>this.cycleWeather(),onCycleTraffic:()=>this.cycleTraffic(),onCycleQuality:()=>this.cycleQuality(),onToggleMute:()=>this.toggleMute(),onToggleTransmission:()=>this.toggleTransmission(),onGarage:()=>this.enterGarage(),onPause:()=>this.togglePause()}),this.garageUI=new av(document.getElementById("garage-root"),qi,n,{onSelectCar:s=>void this.selectCar(s),onBuyCar:(s,a)=>this.buyCar(s,a),onSelectHighway:s=>this.selectHighway(s),onSelectWeather:s=>this.applyWeather(s),onSelectTraffic:s=>this.applyTrafficDensity(s),onSelectLevel:s=>this.selectLevel(s),onPaintChange:s=>this.applyPaint(s),onInstallApp:()=>void this.installApp(),onStartPlay:s=>this.startSession(s)}),this.pauseMenu=new dv(document.getElementById("pause-root"),{onResume:()=>this.resumeDriving(),onRestart:()=>this.startSession(this.playMode),onRepairCar:()=>{this.repairCar(),this.resumeDriving()},onNextLevel:()=>{this.currentLevel<10&&(this.currentLevel++,this.saveManager.update({selectedLevel:this.currentLevel})),this.startSession("race")},onReturnToGarage:()=>this.enterGarage(),onToggleTilt:()=>this.touchControls.toggleTilt(),onInstallApp:()=>void this.installApp(),onWeather:s=>this.applyWeather(s),onTraffic:s=>this.applyTrafficDensity(s),onQuality:s=>this.applyQuality(s),onVolume:s=>{this.saveManager.update({volume:s,muted:s===0}),this.audio.setVolume(s,s===0),this.syncHUDLabels()},onToggleMute:()=>this.toggleMute()}),this.touchControls=new uv(document.getElementById("touch-root")),this.bindEvents()}async init(){this.setLoadingProgress(30),this.physics=new ev(this.currentCarSpec),this.physics.manualMode=this.saveManager.get().manualTransmission,this.buildHighwayWorld(this.currentHighwayId,1),this.setLoadingProgress(65),await this.loadCurrentCar(),this.setLoadingProgress(88),this.applyQuality(this.currentQuality),this.applyWeather(this.currentWeather),this.syncHUDLabels(),this.enterGarage(),this.setLoadingProgress(100),setTimeout(()=>{this.loadingOverlay.classList.add("hidden")},260),window.__SHUTO_DEBUG__={getMode:()=>this.mode,getPlayMode:()=>this.playMode,getLevel:()=>this.currentLevel,getCar:()=>this.currentCarSpec.id,getHighway:()=>this.currentHighwayId,getWeather:()=>this.currentWeather,getSpeedKmh:()=>Math.round(this.physics.getSpeedKmh()),getDamagePct:()=>Math.round((this.vehicleRig?.damage.total??0)*100),getCredits:()=>this.saveManager.get().credits,getAirborne:()=>this.physics.airborne,getHeight:()=>Number(this.physics.heightAboveRoad.toFixed(2)),getBestJump:()=>Math.round(this.physics.bestJumpDistanceM),getFPS:()=>this.currentFps,getActiveTraffic:()=>this.traffic.pool.filter(e=>e.active).length,getActiveRivals:()=>this.rivals.racers.filter(e=>e.active).length,startRace:(e=1)=>{this.currentLevel=e,this.startSession("race")},startFreeRoam:(e,t)=>{this.currentHighwayId=e,t&&(this.currentWeather=t),this.startSession("freeroam")},enterGarage:()=>this.enterGarage(),selectCar:e=>this.selectCar(e),setWeather:e=>this.applyWeather(e),setQuality:e=>this.applyQuality(e),triggerJump:()=>{this.physics.airborne=!0,this.physics.verticalVel=15,this.physics.jumpStartS=this.physics.s,this.physics.speedForward=90},triggerWreck:()=>{this.vehicleRig&&(this.vehicleLoader.applyImpactDamage(this.vehicleRig,"front",1),this.vehicleRig.damage.total=1,this.handleWrecked("High-speed head-on impact"))},finishNow:()=>{this.playMode==="race"&&(this.physics.s=this.raceFinishS+5,this.handleRaceFinish())}},this.lastFrameTime=performance.now(),this.rafId=requestAnimationFrame(this.loop)}setLoadingProgress(e){this.loadingFill.style.width=`${e}%`}buildHighwayWorld(e,t=1){this.streamer&&(this.driveScene.remove(this.streamer.root),this.streamer.dispose()),this.traffic&&(this.driveScene.remove(this.traffic.root),this.traffic.dispose()),this.rivals&&(this.driveScene.remove(this.rivals.root),this.rivals.dispose());const n=xn[e],i=si[this.currentQuality],s=li[this.currentWeather];this.streamer=new gv(n,this.textures,s.isWet,i.propDensity,t),this.driveScene.add(this.streamer.root),this.traffic=new vv(n),this.driveScene.add(this.traffic.root),this.rivals=new _v(n),this.driveScene.add(this.rivals.root),this.physics.reset(Ls,0),this.physics.updateWorldTransform(this.streamer.spline),this.streamer.update(this.physics.s,this.physics.worldPos,i.viewChunksAhead,i.viewChunksBehind),this.applyTrafficDensity(this.currentTrafficDensity),this.traffic.seedAround(this.physics.s,this.streamer.spline),this.skidMarks.clear()}async loadCurrentCar(){this.vehicleRig&&(this.garageScene.carMount.remove(this.vehicleRig.root),this.driveScene.remove(this.vehicleRig.root),this.vehicleLoader.disposeRig(this.vehicleRig));const e=this.saveManager.getCarPaint(this.currentCarSpec.id);this.vehicleRig=await this.vehicleLoader.loadVehicle(this.currentCarSpec,e),this.physics.setSpec(this.currentCarSpec),this.audio.setProfile(this.currentCarSpec.audioProfile),this.mode==="garage"?(this.vehicleRig.root.position.set(0,0,0),this.vehicleRig.root.quaternion.identity(),this.vehicleRig.bodyGroup.quaternion.identity(),this.garageScene.carMount.add(this.vehicleRig.root),this.vehicleLoader.setLightsState(this.vehicleRig,!0,!1,!0)):(this.driveScene.add(this.vehicleRig.root),this.cameraRig.snapTo(this.camera,this.physics,this.vehicleRig))}async selectCar(e){const t=qi.find(n=>n.id===e);!t||t.id===this.currentCarSpec.id||(this.currentCarSpec=t,(this.saveManager.get().unlockedCars.includes(e)||t.priceCredits===0)&&this.saveManager.update({selectedCar:e}),await this.loadCurrentCar())}buyCar(e,t){const n=this.saveManager.unlockCar(e,t);return n&&(this.saveManager.update({selectedCar:e}),this.garageUI.render(this.saveManager.get())),n}selectLevel(e){this.currentLevel=e;const t=Rr(e);this.saveManager.update({selectedLevel:e,selectedHighway:t.highwayId,weather:t.weather})}selectHighway(e){this.currentHighwayId=e,this.currentWeather=xn[e].defaultWeather,this.saveManager.update({selectedHighway:e,weather:this.currentWeather}),this.buildHighwayWorld(e,1),this.applyWeather(this.currentWeather),this.syncHUDLabels()}applyPaint(e){this.saveManager.setCarPaint(this.currentCarSpec.id,e),this.vehicleRig&&this.vehicleLoader.applyPaint(this.vehicleRig,e)}applyWeather(e){this.currentWeather=e,this.saveManager.update({weather:e});const t=li[e],n=xn[this.currentHighwayId],i=si[this.currentQuality];this.driveScene.fog=new jr(t.fogColor,t.fogDensity*n.fogDensityScale),this.driveScene.background=new Me(t.fogColor),this.sunLight.color.set(t.sunColor),this.sunLight.intensity=t.sunIntensity,this.hemiLight.color.set(t.hemiSky),this.hemiLight.groundColor.set(t.hemiGround),this.hemiLight.intensity=t.hemiIntensity,this.ambientLight.intensity=t.ambientIntensity,this.renderer.toneMappingExposure=t.exposure,this.bloomPass.strength=t.bloomStrength,this.bloomPass.threshold=t.bloomThreshold,this.bloomPass.radius=t.bloomRadius,this.envLoader.applyWeather(this.driveScene,t,i.envMapSize),this.mode==="garage"&&(this.garageScene.scene.environment=this.driveScene.environment),this.streamer.setWetness(t.isWet,t.isNight,t.windowGlow),this.weatherEffects.setRain(t.isWet,i.rainCount),this.weatherEffects.setSnow(t.isSnow,680),this.syncHUDLabels()}applyTrafficDensity(e){this.currentTrafficDensity=e,this.saveManager.update({trafficDensity:e});const t=si[this.currentQuality].trafficMultiplier,n=Math.round(yv[e]*t);this.traffic.setDensityCount(n),this.syncHUDLabels()}applyQuality(e){this.currentQuality=e,this.saveManager.update({quality:e});const t=si[e],n=li[this.currentWeather];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.dprMax)),this.renderer.shadowMap.enabled=t.shadows,this.bloomPass.enabled=t.bloom,this.weatherEffects.setRain(n.isWet,t.rainCount),this.weatherEffects.setSnow(n.isSnow,t.id==="low"?320:680),this.applyTrafficDensity(this.currentTrafficDensity),this.syncHUDLabels()}cycleWeather(){const e=ks.indexOf(this.currentWeather);this.applyWeather(ks[(e+1)%ks.length])}cycleTraffic(){const e=za.indexOf(this.currentTrafficDensity);this.applyTrafficDensity(za[(e+1)%za.length])}cycleQuality(){const e=Or.indexOf(this.currentQuality);this.applyQuality(Or[(e+1)%Or.length])}toggleMute(){const e=this.saveManager.get(),t=!e.muted;this.saveManager.update({muted:t}),this.audio.setVolume(e.volume,t),this.syncHUDLabels()}toggleTransmission(){this.physics.manualMode=!this.physics.manualMode,this.saveManager.update({manualTransmission:this.physics.manualMode})}syncHUDLabels(){this.hud.setQuickLabels(li[this.currentWeather].label.toUpperCase(),Mv[this.currentTrafficDensity],si[this.currentQuality].label.toUpperCase(),this.saveManager.get().muted)}enterGarage(){this.saveDriveProgress(),this.mode="garage",this.pauseMenu.hide(),this.hud.setVisible(!1),this.touchControls.setDrivingVisible(!1);const e=this.saveManager.get();if(!e.unlockedCars.includes(this.currentCarSpec.id)&&this.currentCarSpec.priceCredits>0){const t=qi.find(n=>e.unlockedCars.includes(n.id))??qi[0];this.currentCarSpec=t,this.loadCurrentCar()}if(this.garageUI.render(this.saveManager.get()),this.garageUI.setVisible(!0),this.weatherEffects.updateSpeedLines(0,!1,0),this.vehicleRig){this.driveScene.remove(this.vehicleRig.root),this.vehicleRig.root.position.set(0,0,0),this.vehicleRig.root.quaternion.identity(),this.vehicleRig.bodyGroup.quaternion.identity(),this.vehicleLoader.repairVehicle(this.vehicleRig);for(const t of this.vehicleRig.exteriorCabinMeshes)t.visible=!0;this.garageScene.carMount.add(this.vehicleRig.root),this.vehicleLoader.setLightsState(this.vehicleRig,!0,!1,!0)}this.renderPass.scene=this.garageScene.scene,this.garageScene.activate(this.camera,this.driveScene.environment)}startSession(e){if(this.audio.unlock(),this.playMode=e,this.saveManager.update({playMode:e}),e==="race"){const i=Rr(this.currentLevel);this.currentHighwayId=i.highwayId,this.currentWeather=i.weather,this.currentTrafficDensity=i.trafficDensity,this.raceFinishS=Ls+i.distanceKm*1e3,this.buildHighwayWorld(i.highwayId,i.rampDensity==="high"?1.45:1),this.streamer.setFinishLine(this.raceFinishS),this.applyWeather(i.weather),this.applyTrafficDensity(i.trafficDensity),this.rivals.setupRace(i.rivalCount,Ls,this.currentCarSpec,i.rivalSkillMin,i.rivalSkillMax,this.streamer.spline),this.countdownTimer=2.6,this.countdownVal=3,this.goBannerTimer=0,this.mode="countdown"}else this.buildHighwayWorld(this.currentHighwayId,1.15),this.streamer.setFinishLine(null),this.rivals.hideAll(),this.applyWeather(this.currentWeather),this.applyTrafficDensity(this.currentTrafficDensity),this.countdownTimer=0,this.countdownVal=-1,this.goBannerTimer=0,this.mode="driving";this.garageScene.deactivate(),this.garageUI.setVisible(!1),this.pauseMenu.hide(),this.hud.setVisible(!0),this.touchControls.setDrivingVisible(!0),this.elapsedDriveSec=0,this.nearMissCount=0,this.nearMissStreak=0,this.nearMissTimer=0,this.jumpToastTimer=0,this.lastSavedDistanceKm=0,this.physics.distanceM=0,this.physics.peakSpeedKmh=0,this.physics.bestJumpDistanceM=0,this.repairCar();const t=Math.max(0,this.streamer.config.lanes-1),n=this.streamer.spline.getLaneOffset(t);this.physics.reset(Ls,n,e==="race"?0:12),this.physics.updateWorldTransform(this.streamer.spline),this.skidMarks.clear(),this.traffic.seedAround(this.physics.s,this.streamer.spline),this.vehicleRig&&(this.garageScene.carMount.remove(this.vehicleRig.root),this.driveScene.add(this.vehicleRig.root),this.vehicleRig.root.position.copy(this.physics.worldPos),this.vehicleRig.root.quaternion.copy(this.physics.worldQuat)),this.renderPass.scene=this.driveScene,this.cameraRig.snapTo(this.camera,this.physics,this.vehicleRig),this.lastFrameTime=performance.now()}togglePause(){this.mode==="driving"||this.mode==="countdown"?(this.mode="paused",this.saveDriveProgress(),this.touchControls.setDrivingVisible(!1),this.pauseMenu.show(this.saveManager.get(),this.playMode==="freeroam",this.touchControls.state.tiltEnabled)):this.mode==="paused"&&this.resumeDriving()}resumeDriving(){this.mode=this.countdownTimer>0?"countdown":"driving",this.pauseMenu.hide(),this.touchControls.setDrivingVisible(!0),this.lastFrameTime=performance.now()}repairCar(){this.vehicleRig&&this.vehicleLoader.repairVehicle(this.vehicleRig),this.physics.wrecked=!1}handleWrecked(e){this.mode==="wrecked"||this.mode==="finished"||(this.physics.wrecked=!0,this.mode="wrecked",this.touchControls.setDrivingVisible(!1),this.saveDriveProgress(),this.audio.playCollision(1),this.cameraRig.addShake(1),this.collisionFlash=.85,this.pauseMenu.showWrecked(this.physics.distanceM/1e3,this.physics.peakSpeedKmh,this.physics.bestJumpDistanceM,e))}handleRaceFinish(){if(this.mode==="finished"||this.mode==="wrecked")return;this.mode="finished",this.touchControls.setDrivingVisible(!1);const e=Rr(this.currentLevel),t=this.rivals.getPlayerPosition(this.physics.s),n=Math.round((this.vehicleRig?.damage.total??0)*100),i=t.position===1?3:t.position<=3?2:1,s=Math.round(e.rewardCredits*.55),a=t.position===1?e.rewardCredits:t.position===2?Math.round(e.rewardCredits*.5):t.position===3?Math.round(e.rewardCredits*.25):0,o=Math.round(Math.min(1e3,this.physics.bestJumpDistanceM*8)),l=n<20?Math.round(e.rewardCredits*.25):0,c=s+a+o+l,{unlockedNext:h,newRecord:d}=this.saveManager.recordRaceFinish(this.currentLevel,t.position,this.elapsedDriveSec,i,c,this.physics.bestJumpDistanceM);this.pauseMenu.showRaceFinish({level:this.currentLevel,levelName:e.name,position:t.position,totalRacers:t.total,timeSeconds:this.elapsedDriveSec,peakSpeedKmh:this.physics.peakSpeedKmh,bestJumpM:this.physics.bestJumpDistanceM,damagePct:n,stars:i,baseReward:s,positionBonus:a,jumpBonus:o,cleanBonus:l,totalReward:c,unlockedNextLevel:h,newRecord:d})}async installApp(){if(this.deferredInstallPrompt){await this.deferredInstallPrompt.prompt(),await this.deferredInstallPrompt.userChoice,this.deferredInstallPrompt=null;return}window.alert('To install: open browser menu → "Add to Home Screen" / "Install app".')}saveDriveProgress(){if(!this.physics)return;const e=this.physics.distanceM/1e3,t=Math.max(0,e-this.lastSavedDistanceKm);this.lastSavedDistanceKm=e,this.saveManager.recordDriveStats(this.currentHighwayId,t,this.physics.peakSpeedKmh,this.nearMissStreak,this.physics.bestJumpDistanceM)}sampleInput(){const e=this.touchControls.state,t=this.keys.has("KeyS")||this.keys.has("ArrowDown")||e.brake,n=this.keys.has("KeyW")||this.keys.has("ArrowUp")||e.gas,i=this.keys.has("KeyA")||this.keys.has("ArrowLeft")||e.left,a=(this.keys.has("KeyD")||this.keys.has("ArrowRight")||e.right?1:0)-(i?1:0),o=a!==0?a:e.tiltEnabled?e.tiltSteer:0;this.input.throttle=n?1:0,this.input.brake=t?1:0,this.input.steer=xe.clamp(o,-1,1),this.input.handbrake=this.keys.has("Space")||e.drift,this.input.nitro=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||e.nitro,this.input.shiftUpPressed=this.shiftUpQueue,this.input.shiftDownPressed=this.shiftDownQueue,this.shiftUpQueue=!1,this.shiftDownQueue=!1}loop=e=>{this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,Math.max(1e-4,(e-this.lastFrameTime)/1e3));if(this.lastFrameTime=e,this.totalTimeSec+=t,this.fpsFrames++,this.fpsClock+=t,this.fpsClock>=.45&&(this.currentFps=Math.round(this.fpsFrames/this.fpsClock),this.fpsFrames=0,this.fpsClock=0),this.mode==="garage"){this.garageScene.update(t),this.audio.update(0,0,8e3,0,!1,!1,!1,999,!1),this.renderActiveFrame();return}if(this.mode==="paused"||this.mode==="finished"||this.mode==="wrecked"){this.mode==="wrecked"&&this.vehicleRig&&Math.random()<.6&&(this.tmpVecA.set(0,.72,-this.currentCarSpec.dimensions.length*.35).applyQuaternion(this.physics.worldQuat).add(this.physics.worldPos),this.particles.emitSmoke(this.tmpVecA,1.3),this.particles.update(t)),this.audio.update(0,0,8e3,0,!1,!1,!1,999,!1),this.renderActiveFrame();return}this.mode==="countdown"?(this.countdownTimer-=t,this.countdownTimer>1.7?this.countdownVal=3:this.countdownTimer>.85?this.countdownVal=2:this.countdownTimer>0?this.countdownVal=1:(this.countdownVal=0,this.goBannerTimer=.85,this.mode="driving")):this.goBannerTimer>0?(this.goBannerTimer-=t,this.countdownVal=this.goBannerTimer>0?0:-1):this.countdownVal=-1,this.mode==="driving"&&(this.elapsedDriveSec+=t),this.saveTimer+=t,this.saveTimer>=5&&(this.saveTimer=0,this.saveDriveProgress()),this.sampleInput();const n=li[this.currentWeather],i=si[this.currentQuality],s=this.mode==="countdown";this.accumulator+=t;let a=0;for(;this.accumulator>=Ha&&a<6;){if(this.physics.step(Ha,this.input,this.streamer.spline,n.gripMultiplier,s),this.physics.shiftPopEvent&&this.audio.playShiftPop(),this.physics.justLandedIntensity>0){const g=this.physics.justLandedIntensity,p=this.physics.justLandedDistanceM;this.cameraRig.addShake(g*.55),this.audio.playCollision(g*.5),p>=8&&(this.lastJumpToastM=p,this.jumpToastTimer=2),g>.55&&(this.particles.emitSparks(this.physics.worldPos,new C(0,1,0),Math.round(g*14)),this.vehicleRig&&g>.85&&this.vehicleLoader.applyImpactDamage(this.vehicleRig,"front",(g-.75)*.35))}s||this.collision.resolve(this.physics,this.streamer.spline,this.traffic,this.playMode==="race"?this.rivals:null,g=>{if(this.particles.emitSparks(g.worldPos,g.normal,Math.round(10+g.intensity*18)),this.cameraRig.addShake(g.intensity*.75),this.collisionFlash=Math.min(.9,.28+g.intensity*.62),this.audio.playCollision(g.intensity),this.nearMissStreak=0,this.vehicleRig&&g.intensity>.14&&(this.vehicleLoader.applyImpactDamage(this.vehicleRig,g.zone,g.intensity),this.vehicleRig.damage.total>=1)){const p=g.type==="traffic"?"Severe traffic collision":g.type==="rival"?"High-speed racing crash":"Catastrophic barrier impact";this.handleWrecked(p);return}},g=>{this.nearMissCount++,this.nearMissStreak++,this.lastNearMissBonus=g*Math.min(5,this.nearMissStreak),this.nearMissTimer=1.9,this.nearMissDecayTimer=6.5}),this.accumulator-=Ha,a++}this.playMode==="race"&&this.mode==="driving"&&this.physics.s>=this.raceFinishS&&this.handleRaceFinish(),this.nearMissTimer=Math.max(0,this.nearMissTimer-t),this.nearMissDecayTimer=Math.max(0,this.nearMissDecayTimer-t),this.nearMissDecayTimer<=0&&(this.nearMissStreak=0),this.jumpToastTimer=Math.max(0,this.jumpToastTimer-t),this.collisionFlash=Math.max(0,this.collisionFlash-t*2.8),this.streamer.update(this.physics.s,this.physics.worldPos,i.viewChunksAhead,i.viewChunksBehind),this.traffic.update(t,this.physics.s,this.streamer.spline,n.isNight),this.playMode==="race"&&this.rivals.update(t,this.physics.s,this.raceFinishS,this.elapsedDriveSec,this.streamer.spline,this.traffic.pool,this.mode==="driving"),this.syncVehicleVisuals(t,n.isNight,n.isWet),this.envLoader.getSkyMesh().position.copy(this.physics.worldPos);const o=xe.degToRad(n.sunElevation),l=xe.degToRad(n.sunAzimuth);this.sunLight.position.set(this.physics.worldPos.x+Math.cos(o)*Math.sin(l)*70,this.physics.worldPos.y+Math.sin(o)*70,this.physics.worldPos.z-Math.cos(o)*Math.cos(l)*70),this.sunLight.target.position.copy(this.physics.worldPos);const c=this.physics.currentFrame.inTunnel;this.tunnelAmbientBoost=xe.lerp(this.tunnelAmbientBoost,c?1:0,Math.min(1,t*3.5)),this.renderer.toneMappingExposure=n.exposure+this.tunnelAmbientBoost*.24,this.ambientLight.intensity=n.ambientIntensity+this.tunnelAmbientBoost*.45,this.particles.update(t),this.weatherEffects.updateRain(t,this.physics.worldPos,this.physics.speedForward,c),this.weatherEffects.updateSpeedLines(this.physics.getSpeedKmh(),this.physics.nitroActive,this.totalTimeSec),this.cameraRig.update(t,this.camera,this.physics,this.vehicleRig);const h=this.traffic.getClosestPassingDistance(this.physics);this.audio.update(this.physics.getSpeedKmh(),this.physics.rpm,this.physics.spec.maxRpm,this.physics.throttle,this.physics.drifting,this.physics.nitroActive,c,h,!0);const d=xn[this.currentHighwayId],u=Rr(this.currentLevel),f=this.playMode==="race"?this.rivals.getPlayerPosition(this.physics.s):{position:1,total:1},m=Math.round((this.vehicleRig?.damage.total??0)*100),_={speedKmh:this.physics.getSpeedKmh(),rpm:this.physics.rpm,redlineRpm:this.physics.spec.redlineRpm,maxRpm:this.physics.spec.maxRpm,gear:this.physics.gear,throttle:this.physics.throttle,brake:this.physics.brake,steerAngle:this.physics.visualSteerAngle,nitro:this.physics.nitro,nitroActive:this.physics.nitroActive,drifting:this.physics.drifting,slipAngle:this.physics.slipAngle,airborne:this.physics.airborne,airHeightM:this.physics.heightAboveRoad,lastJumpM:this.lastJumpToastM,jumpToastTimer:this.jumpToastTimer,inTunnel:c,headlightsOn:this.headlightsOn,distanceKm:Math.max(0,(this.physics.s-Ls)/1e3),elapsedSeconds:this.elapsedDriveSec,peakSpeedKmh:this.physics.peakSpeedKmh,nearMissCount:this.nearMissCount,nearMissStreak:this.nearMissStreak,nearMissTimer:this.nearMissTimer,lastNearMissBonus:this.lastNearMissBonus,manualMode:this.physics.manualMode,fps:this.currentFps,damagePct:m,healthPct:Math.max(0,100-m),collisionFlash:this.collisionFlash,cameraMode:this.cameraRig.mode,highwayName:d.shortName,highwayRegion:d.regionLabel,carName:this.currentCarSpec.name,playMode:this.playMode,levelNumber:this.currentLevel,levelName:u.name,raceDistanceKm:u.distanceKm,racePosition:f.position,totalRacers:f.total,countdownVal:this.countdownVal,credits:this.saveManager.get().credits,weatherLabel:n.label};this.hud.update(_),this.vehicleRig&&this.vehicleRig.damage.total>.42&&Math.random()<.38&&(this.tmpVecA.set(0,.72,-this.currentCarSpec.dimensions.length*.38).applyQuaternion(this.physics.worldQuat).add(this.physics.worldPos),this.particles.emitSmoke(this.tmpVecA,this.vehicleRig.damage.total>.72?1.15:.75)),this.renderActiveFrame()};syncVehicleVisuals(e,t,n){const i=this.vehicleRig,s=this.physics;i.root.position.copy(s.worldPos),i.root.quaternion.copy(s.worldQuat),i.bodyGroup.quaternion.copy(s.getBodyLocalQuat()),i.wheelPivots.fl.rotation.y=s.visualSteerAngle,i.wheelPivots.fr.rotation.y=s.visualSteerAngle,i.wheelSpinners.fl.rotation.x=-s.wheelSpinAngle,i.wheelSpinners.fr.rotation.x=-s.wheelSpinAngle,i.wheelSpinners.rl.rotation.x=-s.wheelSpinAngle,i.wheelSpinners.rr.rotation.x=-s.wheelSpinAngle,i.steeringWheel.rotation.z=s.visualSteerAngle*2.4;const a=this.cameraRig.mode==="cockpit";for(const h of i.exteriorCabinMeshes)h.visible=!a;for(const h of i.brakeDiscMaterials)h.emissiveIntensity=s.brakeTemp*1.65;this.vehicleLoader.setLightsState(i,this.headlightsOn,s.brake>.1||this.input.handbrake,t||s.currentFrame.inTunnel);for(const h of i.nitroFlames)if(h.visible=s.nitroActive,s.nitroActive){const d=.78+Math.random()*.45;h.scale.set(.95,.95,d),h.material.opacity=.72,h.getWorldPosition(this.tmpVecA),this.particles.emitNitroFlame(this.tmpVecA,s.spec.isElectric)}const o=s.spec.trackWidth*.5+.08,l=s.spec.wheelbase*.5;this.tmpVecA.set(-o,.06,l).applyQuaternion(s.worldQuat).add(s.worldPos),this.tmpVecB.set(o,.06,l).applyQuaternion(s.worldQuat).add(s.worldPos),this.tmpVecC.set(1,0,0).applyQuaternion(s.worldQuat);const c=!s.airborne&&(s.drifting||s.brake>.75&&s.getSpeedKmh()>80);this.skidMarks.emit(this.tmpVecA,this.tmpVecB,this.tmpVecC,c),c&&!n&&(this.particles.emitSmoke(this.tmpVecA,1),this.particles.emitSmoke(this.tmpVecB,1)),!s.airborne&&n&&s.getSpeedKmh()>65&&!s.currentFrame.inTunnel&&(this.particles.emitSpray(this.tmpVecA,1),this.particles.emitSpray(this.tmpVecB,1)),this.dashUpdateTimer+=e,this.dashUpdateTimer>=.065&&(this.dashUpdateTimer=0,this.vehicleLoader.updateDashDisplay(i,s.getSpeedKmh(),s.gear,s.rpm/Math.max(1e3,s.spec.maxRpm)))}renderActiveFrame(){si[this.currentQuality].bloom?this.composer.render():this.renderer.render(this.renderPass.scene,this.camera)}bindEvents(){window.addEventListener("resize",()=>{const e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.composer.setSize(e,t),this.bloomPass.setSize(e,t),this.weatherEffects.resizeSpeedCanvas()}),window.addEventListener("keydown",e=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault(),this.keys.add(e.code),!e.repeat&&(e.code==="KeyC"&&(this.mode==="driving"||this.mode==="countdown")?this.cameraRig.cycleMode():e.code==="KeyL"&&this.mode==="driving"?this.headlightsOn=!this.headlightsOn:e.code==="KeyR"&&(this.mode==="driving"||this.mode==="wrecked")?this.startSession(this.playMode):e.code==="KeyE"&&this.mode==="driving"?this.shiftUpQueue=!0:e.code==="KeyQ"&&this.mode==="driving"?this.shiftDownQueue=!0:(e.code==="Escape"||e.code==="KeyP")&&(this.mode==="driving"||this.mode==="countdown"||this.mode==="paused")&&this.togglePause())}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("beforeunload",()=>{this.saveDriveProgress()}),window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),this.deferredInstallPrompt=e})}dispose(){cancelAnimationFrame(this.rafId),this.saveDriveProgress(),this.streamer.dispose(),this.traffic.dispose(),this.rivals.dispose(),this.vehicleLoader.disposeRig(this.vehicleRig),this.envLoader.dispose(),this.textures.dispose(),this.particles.dispose(),this.skidMarks.dispose(),this.weatherEffects.dispose(),this.garageScene.dispose(),this.audio.dispose(),this.renderer.dispose()}}document.addEventListener("contextmenu",r=>r.preventDefault());document.addEventListener("selectstart",r=>{const e=r.target?.tagName;e!=="INPUT"&&e!=="TEXTAREA"&&r.preventDefault()});"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});const Sv=new xv;Sv.init().catch(r=>{console.error("[ShutoHorizon] Initialization failed:",r)});
