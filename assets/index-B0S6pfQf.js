(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oo="172",os={ROTATE:0,DOLLY:1,PAN:2},rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Uh=0,cl=1,Fh=2,Gc=1,Vc=2,$i=3,tn=0,Qt=1,Rt=2,Qi=0,ls=1,Fi=2,hl=3,dl=4,Bh=5,Pn=100,Oh=101,zh=102,Hh=103,Gh=104,Vh=200,Wh=201,Xh=202,qh=203,Ka=204,$a=205,Kh=206,$h=207,jh=208,Yh=209,Zh=210,Jh=211,Qh=212,ed=213,td=214,ja=0,Ya=1,Za=2,us=3,Ja=4,Qa=5,eo=6,to=7,Wc=0,id=1,nd=2,vn=0,sd=1,rd=2,ad=3,Xc=4,od=5,ld=6,cd=7,ul="attached",hd="detached",qc=300,fs=301,ps=302,Vr=303,io=304,Yr=306,Ge=1e3,Ni=1001,Wr=1002,si=1003,Kc=1004,Bs=1005,Ht=1006,Ur=1007,Ui=1008,nn=1009,$c=1010,jc=1011,Xs=1012,zo=1013,kn=1014,hi=1015,yi=1016,Ho=1017,Go=1018,ms=1020,Yc=35902,Zc=1021,Jc=1022,bi=1023,Qc=1024,eh=1025,cs=1026,gs=1027,Vo=1028,Wo=1029,th=1030,Xo=1031,qo=1033,Fr=33776,Br=33777,Or=33778,zr=33779,no=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37808,uo=37809,fo=37810,po=37811,mo=37812,go=37813,yo=37814,_o=37815,vo=37816,Mo=37817,wo=37818,bo=37819,xo=37820,So=37821,Hr=36492,To=36494,Eo=36495,ih=36283,Ao=36284,Ro=36285,Co=36286,qs=2300,Ks=2301,na=2302,fl=2400,pl=2401,ml=2402,dd=2500,ud=0,nh=1,Po=2,fd=3200,pd=3201,sh=0,md=1,Zt="",Be="srgb",qt="srgb-linear",Xr="linear",wt="srgb",Bn=7680,gl=519,gd=512,yd=513,_d=514,rh=515,vd=516,Md=517,wd=518,bd=519,Lo=35044,yl="300 es",Ji=2e3,qr=2001;class Nn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const n=this._listeners[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}}const $t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _l=1234567;const zs=Math.PI/180,ys=180/Math.PI;function Li(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[r&255]+$t[r>>8&255]+$t[r>>16&255]+$t[r>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function Je(r,e,t){return Math.max(e,Math.min(t,r))}function Ko(r,e){return(r%e+e)%e}function xd(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function Sd(r,e,t){return r!==e?(t-r)/(e-r):0}function Hs(r,e,t){return(1-t)*r+t*e}function Td(r,e,t,i){return Hs(r,e,1-Math.exp(-t*i))}function Ed(r,e=1){return e-Math.abs(Ko(r,e*2)-e)}function Ad(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Rd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Cd(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Pd(r,e){return r+Math.random()*(e-r)}function Ld(r){return r*(.5-Math.random())}function Dd(r){r!==void 0&&(_l=r);let e=_l+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Id(r){return r*zs}function kd(r){return r*ys}function Nd(r){return(r&r-1)===0&&r!==0}function Ud(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Fd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Bd(r,e,t,i,n){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),d=a((e+i)/2),h=s((e-i)/2),u=a((e-i)/2),f=s((i-e)/2),g=a((i-e)/2);switch(n){case"XYX":r.set(o*d,l*h,l*u,o*c);break;case"YZY":r.set(l*u,o*d,l*h,o*c);break;case"ZXZ":r.set(l*h,l*u,o*d,o*c);break;case"XZX":r.set(o*d,l*g,l*f,o*c);break;case"YXY":r.set(l*f,o*d,l*g,o*c);break;case"ZYZ":r.set(l*g,l*f,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ci(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function vt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const oe={DEG2RAD:zs,RAD2DEG:ys,generateUUID:Li,clamp:Je,euclideanModulo:Ko,mapLinear:xd,inverseLerp:Sd,lerp:Hs,damp:Td,pingpong:Ed,smoothstep:Ad,smootherstep:Rd,randInt:Cd,randFloat:Pd,randFloatSpread:Ld,seededRandom:Dd,degToRad:Id,radToDeg:kd,isPowerOfTwo:Nd,ceilPowerOfTwo:Ud,floorPowerOfTwo:Fd,setQuaternionFromProperEuler:Bd,normalize:vt,denormalize:Ci};class Ce{constructor(e=0,t=0){Ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,i,n,s,a,o,l,c){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=n,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],g=i[8],y=n[0],m=n[3],p=n[6],_=n[1],M=n[4],v=n[7],x=n[2],E=n[5],R=n[8];return s[0]=a*y+o*_+l*x,s[3]=a*m+o*M+l*E,s[6]=a*p+o*v+l*R,s[1]=c*y+d*_+h*x,s[4]=c*m+d*M+h*E,s[7]=c*p+d*v+h*R,s[2]=u*y+f*_+g*x,s[5]=u*m+f*M+g*E,s[8]=u*p+f*v+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*s*d+i*o*l+n*s*c-n*a*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,u=o*l-d*s,f=c*s-a*l,g=t*h+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=h*y,e[1]=(n*c-d*i)*y,e[2]=(o*i-n*a)*y,e[3]=u*y,e[4]=(d*t-n*l)*y,e[5]=(n*s-o*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(sa.makeScale(e,t)),this}rotate(e){return this.premultiply(sa.makeRotation(-e)),this}translate(e,t){return this.premultiply(sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sa=new Ye;function ah(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function $s(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Od(){const r=$s("canvas");return r.style.display="block",r}const vl={};function ss(r){r in vl||(vl[r]=!0,console.warn(r))}function zd(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Hd(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gd(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ml=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){const r={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===wt&&(n.r=en(n.r),n.g=en(n.g),n.b=en(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(n.r=hs(n.r),n.g=hs(n.g),n.b=hs(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Zt?Xr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[qt]:{primaries:e,whitePoint:i,transfer:Xr,toXYZ:Ml,fromXYZ:wl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:Ml,fromXYZ:wl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),r}const at=Vd();function en(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function hs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let On;class Wd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{On===void 0&&(On=$s("canvas")),On.width=e.width,On.height=e.height;const i=On.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=On}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$s("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=en(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(en(t[i]/255)*255):t[i]=en(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Xd=0;class oh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(ra(n[a].image)):s.push(ra(n[a]))}else s=ra(n);i.url=s}return t||(e.images[this.uuid]=i),i}}function ra(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Wd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qd=0;class Ft extends Nn{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,i=Ni,n=Ni,s=Ht,a=Ui,o=bi,l=nn,c=Ft.DEFAULT_ANISOTROPY,d=Zt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Li(),this.name="",this.source=new oh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ge:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case Wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ge:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case Wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=qc;Ft.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,n=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,v=(f+1)/2,x=(p+1)/2,E=(d+u)/4,R=(h+y)/4,S=(g+m)/4;return M>v&&M>x?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=E/i,s=R/i):v>x?v<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(v),i=E/n,s=S/n):x<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(x),i=R/s,n=S/s),this.set(i,n,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-y)/_,this.z=(u-d)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kd extends Nn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Ft(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new oh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends Kd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class lh extends Ft{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=si,this.minFilter=si,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $d extends Ft{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=si,this.minFilter=si,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gt{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],d=i[n+2],h=i[n+3];const u=s[a+0],f=s[a+1],g=s[a+2],y=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==u||c!==f||d!==g){let m=1-o;const p=l*u+c*f+d*g+h*y,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const x=Math.sqrt(M),E=Math.atan2(x,p*_);m=Math.sin(m*E)/x,o=Math.sin(o*E)/x}const v=o*_;if(l=l*m+u*v,c=c*m+f*v,d=d*m+g*v,h=h*m+y*v,m===1-o){const x=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=x,c*=x,d*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,s,a){const o=i[n],l=i[n+1],c=i[n+2],d=i[n+3],h=s[a],u=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+d*h+l*f-c*u,e[t+1]=l*g+d*u+c*h-o*f,e[t+2]=c*g+d*f+o*u-l*h,e[t+3]=d*g-o*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(n/2),h=o(s/2),u=l(i/2),f=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=i+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+n*c-s*l,this._y=n*d+a*l+s*o-i*c,this._z=s*d+a*c+i*l-n*o,this._w=a*d-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,n=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*n+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=n*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,i=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),d=2*(o*t-s*n),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*d,this.y=i+l*d+o*c-s*h,this.z=n+l*h+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return aa.copy(this).projectOnVector(e),this.sub(aa)}reflect(e){return this.sub(aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const aa=new C,bl=new Gt;class sn{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(s,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ar.copy(i.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}const n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),or.subVectors(this.max,Cs),zn.subVectors(e.a,Cs),Hn.subVectors(e.b,Cs),Gn.subVectors(e.c,Cs),an.subVectors(Hn,zn),on.subVectors(Gn,Hn),bn.subVectors(zn,Gn);let t=[0,-an.z,an.y,0,-on.z,on.y,0,-bn.z,bn.y,an.z,0,-an.x,on.z,0,-on.x,bn.z,0,-bn.x,-an.y,an.x,0,-on.y,on.x,0,-bn.y,bn.x,0];return!oa(t,zn,Hn,Gn,or)||(t=[1,0,0,0,1,0,0,0,1],!oa(t,zn,Hn,Gn,or))?!1:(lr.crossVectors(an,on),t=[lr.x,lr.y,lr.z],oa(t,zn,Hn,Gn,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Hi=[new C,new C,new C,new C,new C,new C,new C,new C],Ti=new C,ar=new sn,zn=new C,Hn=new C,Gn=new C,an=new C,on=new C,bn=new C,Cs=new C,or=new C,lr=new C,xn=new C;function oa(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){xn.fromArray(r,s);const o=n.x*Math.abs(xn.x)+n.y*Math.abs(xn.y)+n.z*Math.abs(xn.z),l=e.dot(xn),c=t.dot(xn),d=i.dot(xn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const jd=new sn,Ps=new C,la=new C;class Oi{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):jd.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ps.subVectors(e,this.center);const t=Ps.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ps,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(la.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ps.copy(e.center).add(la)),this.expandByPoint(Ps.copy(e.center).sub(la))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gi=new C,ca=new C,cr=new C,ln=new C,ha=new C,hr=new C,da=new C;class Ys{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ca.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),ln.copy(this.origin).sub(ca);const s=e.distanceTo(t)*.5,a=-this.direction.dot(cr),o=ln.dot(this.direction),l=-ln.dot(cr),c=ln.lengthSq(),d=Math.abs(1-a*a);let h,u,f,g;if(d>0)if(h=a*l-o,u=a*o-l,g=s*d,h>=0)if(u>=-g)if(u<=g){const y=1/d;h*=y,u*=y,f=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=s,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-a*s+o)),u=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(h=Math.max(0,-(a*s+o)),u=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+u*(u+2*l)+c);else u=a>0?-s:s,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(ca).addScaledVector(cr,u),f}intersectSphere(e,t){Gi.subVectors(e.center,this.origin);const i=Gi.dot(this.direction),n=Gi.dot(Gi)-i*i,s=e.radius*e.radius;if(n>s)return null;const a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),d>=0?(s=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(s=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,i,n,s){ha.subVectors(t,e),hr.subVectors(i,e),da.crossVectors(ha,hr);let a=this.direction.dot(da),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ln.subVectors(this.origin,e);const l=o*this.direction.dot(hr.crossVectors(ln,hr));if(l<0)return null;const c=o*this.direction.dot(ha.cross(ln));if(c<0||l+c>a)return null;const d=-o*ln.dot(da);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze{constructor(e,t,i,n,s,a,o,l,c,d,h,u,f,g,y,m){ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,d,h,u,f,g,y,m)}set(e,t,i,n,s,a,o,l,c,d,h,u,f,g,y,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=n,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ze().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,n=1/Vn.setFromMatrixColumn(e,0).length(),s=1/Vn.setFromMatrixColumn(e,1).length(),a=1/Vn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=a*d,f=a*h,g=o*d,y=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*d,f=l*h,g=c*d,y=c*h;t[0]=u+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*d,f=l*h,g=c*d,y=c*h;t[0]=u-y*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*d,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*d,f=a*h,g=o*d,y=o*h;t[0]=l*d,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*h,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*d,t[4]=y-u*h,t[8]=g*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*h+g,t[10]=u-y*h}else if(e.order==="XZY"){const u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+y,t[5]=a*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*d,t[10]=y*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yd,e,Zd)}lookAt(e,t,i){const n=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),cn.crossVectors(i,fi),cn.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),cn.crossVectors(i,fi)),cn.normalize(),dr.crossVectors(fi,cn),n[0]=cn.x,n[4]=dr.x,n[8]=fi.x,n[1]=cn.y,n[5]=dr.y,n[9]=fi.y,n[2]=cn.z,n[6]=dr.z,n[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],_=i[3],M=i[7],v=i[11],x=i[15],E=n[0],R=n[4],S=n[8],b=n[12],w=n[1],P=n[5],k=n[9],N=n[13],z=n[2],H=n[6],U=n[10],$=n[14],W=n[3],ie=n[7],ne=n[11],de=n[15];return s[0]=a*E+o*w+l*z+c*W,s[4]=a*R+o*P+l*H+c*ie,s[8]=a*S+o*k+l*U+c*ne,s[12]=a*b+o*N+l*$+c*de,s[1]=d*E+h*w+u*z+f*W,s[5]=d*R+h*P+u*H+f*ie,s[9]=d*S+h*k+u*U+f*ne,s[13]=d*b+h*N+u*$+f*de,s[2]=g*E+y*w+m*z+p*W,s[6]=g*R+y*P+m*H+p*ie,s[10]=g*S+y*k+m*U+p*ne,s[14]=g*b+y*N+m*$+p*de,s[3]=_*E+M*w+v*z+x*W,s[7]=_*R+M*P+v*H+x*ie,s[11]=_*S+M*k+v*U+x*ne,s[15]=_*b+M*N+v*$+x*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+s*l*h-n*c*h-s*o*u+i*c*u+n*o*f-i*l*f)+y*(+t*l*f-t*c*u+s*a*u-n*a*f+n*c*d-s*l*d)+m*(+t*c*h-t*o*f-s*a*h+i*a*f+s*o*d-i*c*d)+p*(-n*o*d-t*l*h+t*o*u+n*a*h-i*a*u+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],_=h*m*c-y*u*c+y*l*f-o*m*f-h*l*p+o*u*p,M=g*u*c-d*m*c-g*l*f+a*m*f+d*l*p-a*u*p,v=d*y*c-g*h*c+g*o*f-a*y*f-d*o*p+a*h*p,x=g*h*l-d*y*l-g*o*u+a*y*u+d*o*m-a*h*m,E=t*_+i*M+n*v+s*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return e[0]=_*R,e[1]=(y*u*s-h*m*s-y*n*f+i*m*f+h*n*p-i*u*p)*R,e[2]=(o*m*s-y*l*s+y*n*c-i*m*c-o*n*p+i*l*p)*R,e[3]=(h*l*s-o*u*s-h*n*c+i*u*c+o*n*f-i*l*f)*R,e[4]=M*R,e[5]=(d*m*s-g*u*s+g*n*f-t*m*f-d*n*p+t*u*p)*R,e[6]=(g*l*s-a*m*s-g*n*c+t*m*c+a*n*p-t*l*p)*R,e[7]=(a*u*s-d*l*s+d*n*c-t*u*c-a*n*f+t*l*f)*R,e[8]=v*R,e[9]=(g*h*s-d*y*s-g*i*f+t*y*f+d*i*p-t*h*p)*R,e[10]=(a*y*s-g*o*s+g*i*c-t*y*c-a*i*p+t*o*p)*R,e[11]=(d*o*s-a*h*s-d*i*c+t*h*c+a*i*f-t*o*f)*R,e[12]=x*R,e[13]=(d*y*n-g*h*n+g*i*u-t*y*u-d*i*m+t*h*m)*R,e[14]=(g*o*n-a*y*n-g*i*l+t*y*l+a*i*m-t*o*m)*R,e[15]=(a*h*n-d*o*n+d*i*l-t*h*l-a*i*u+t*o*u)*R,this}scale(e){const t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,d*o+i,d*l-n*a,0,c*l-n*o,d*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,d=a+a,h=o+o,u=s*c,f=s*d,g=s*h,y=a*d,m=a*h,p=o*h,_=l*c,M=l*d,v=l*h,x=i.x,E=i.y,R=i.z;return n[0]=(1-(y+p))*x,n[1]=(f+v)*x,n[2]=(g-M)*x,n[3]=0,n[4]=(f-v)*E,n[5]=(1-(u+p))*E,n[6]=(m+_)*E,n[7]=0,n[8]=(g+M)*R,n[9]=(m-_)*R,n[10]=(1-(u+y))*R,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;let s=Vn.set(n[0],n[1],n[2]).length();const a=Vn.set(n[4],n[5],n[6]).length(),o=Vn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Ei.copy(this);const c=1/s,d=1/a,h=1/o;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=d,Ei.elements[5]*=d,Ei.elements[6]*=d,Ei.elements[8]*=h,Ei.elements[9]*=h,Ei.elements[10]*=h,t.setFromRotationMatrix(Ei),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=Ji){const l=this.elements,c=2*s/(t-e),d=2*s/(i-n),h=(t+e)/(t-e),u=(i+n)/(i-n);let f,g;if(o===Ji)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===qr)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=Ji){const l=this.elements,c=1/(t-e),d=1/(i-n),h=1/(a-s),u=(t+e)*c,f=(i+n)*d;let g,y;if(o===Ji)g=(a+s)*h,y=-2*h;else if(o===qr)g=s*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Vn=new C,Ei=new ze,Yd=new C(0,0,0),Zd=new C(1,1,1),cn=new C,dr=new C,fi=new C,xl=new ze,Sl=new Gt;class xi{constructor(e=0,t=0,i=0,n=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],d=n[9],h=n[2],u=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jd=0;const Tl=new C,Wn=new Gt,Vi=new ze,ur=new C,Ls=new C,Qd=new C,eu=new Gt,El=new C(1,0,0),Al=new C(0,1,0),Rl=new C(0,0,1),Cl={type:"added"},tu={type:"removed"},Xn={type:"childadded",child:null},ua={type:"childremoved",child:null};class St extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new C,t=new xi,i=new Gt,n=new C(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ye}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wn.setFromAxisAngle(e,t),this.quaternion.multiply(Wn),this}rotateOnWorldAxis(e,t){return Wn.setFromAxisAngle(e,t),this.quaternion.premultiply(Wn),this}rotateX(e){return this.rotateOnAxis(El,e)}rotateY(e){return this.rotateOnAxis(Al,e)}rotateZ(e){return this.rotateOnAxis(Rl,e)}translateOnAxis(e,t){return Tl.copy(e).applyQuaternion(this.quaternion),this.position.add(Tl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(El,e)}translateY(e){return this.translateOnAxis(Al,e)}translateZ(e){return this.translateOnAxis(Rl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ur.copy(e):ur.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Ls,ur,this.up):Vi.lookAt(ur,Ls,this.up),this.quaternion.setFromRotationMatrix(Vi),n&&(Vi.extractRotation(n.matrixWorld),Wn.setFromRotationMatrix(Vi),this.quaternion.premultiply(Wn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cl),Xn.child=e,this.dispatchEvent(Xn),Xn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tu),ua.child=e,this.dispatchEvent(ua),ua.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cl),Xn.child=e,this.dispatchEvent(Xn),Xn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,eu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}}St.DEFAULT_UP=new C(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ai=new C,Wi=new C,fa=new C,Xi=new C,qn=new C,Kn=new C,Pl=new C,pa=new C,ma=new C,ga=new C,ya=new ft,_a=new ft,va=new ft;class Pi{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Ai.subVectors(e,t),n.cross(Ai);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Ai.subVectors(n,t),Wi.subVectors(i,t),fa.subVectors(e,t);const a=Ai.dot(Ai),o=Ai.dot(Wi),l=Ai.dot(fa),c=Wi.dot(Wi),d=Wi.dot(fa),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const u=1/h,f=(c*l-o*d)*u,g=(a*d-o*l)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return ya.setScalar(0),_a.setScalar(0),va.setScalar(0),ya.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,i),va.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(ya,s.x),a.addScaledVector(_a,s.y),a.addScaledVector(va,s.z),a}static isFrontFacing(e,t,i,n){return Ai.subVectors(i,t),Wi.subVectors(e,t),Ai.cross(Wi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),Ai.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return Pi.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return Pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,s=this.c;let a,o;qn.subVectors(n,i),Kn.subVectors(s,i),pa.subVectors(e,i);const l=qn.dot(pa),c=Kn.dot(pa);if(l<=0&&c<=0)return t.copy(i);ma.subVectors(e,n);const d=qn.dot(ma),h=Kn.dot(ma);if(d>=0&&h<=d)return t.copy(n);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(qn,a);ga.subVectors(e,s);const f=qn.dot(ga),g=Kn.dot(ga);if(g>=0&&f<=g)return t.copy(s);const y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Kn,o);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return Pl.subVectors(s,n),o=(h-d)/(h-d+(f-g)),t.copy(n).addScaledVector(Pl,o);const p=1/(m+y+u);return a=y*p,o=u*p,t.copy(i).addScaledVector(qn,a).addScaledVector(Kn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Ma(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Be){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=at.workingColorSpace){if(e=Ko(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ma(a,s,e+1/3),this.g=Ma(a,s,e),this.b=Ma(a,s,e-1/3)}return at.toWorkingColorSpace(this,n),this}setStyle(e,t=Be){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Be){const i=hh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=en(e.r),this.g=en(e.g),this.b=en(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Be){return at.fromWorkingColorSpace(jt.copy(this),e),Math.round(Je(jt.r*255,0,255))*65536+Math.round(Je(jt.g*255,0,255))*256+Math.round(Je(jt.b*255,0,255))}getHexString(e=Be){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(jt.copy(this),t);const i=jt.r,n=jt.g,s=jt.b,a=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case i:l=(n-s)/h+(n<s?6:0);break;case n:l=(s-i)/h+2;break;case s:l=(i-n)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Be){at.fromWorkingColorSpace(jt.copy(this),e);const t=jt.r,i=jt.g,n=jt.b;return e!==Be?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(hn),this.setHSL(hn.h+e,hn.s+t,hn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hn),e.getHSL(fr);const i=Hs(hn.h,fr.h,t),n=Hs(hn.s,fr.s,t),s=Hs(hn.l,fr.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new ye;ye.NAMES=hh;let iu=0;class Bi extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=ls,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=$a,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bn,this.stencilZFail=Bn,this.stencilZPass=Bn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(i.blending=this.blending),this.side!==tn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ka&&(i.blendSrc=this.blendSrc),this.blendDst!==$a&&(i.blendDst=this.blendDst),this.blendEquation!==Pn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qe extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zi=nu();function nu(){const r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,s[l]=c|d}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}function su(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Je(r,-65504,65504),Zi.floatView[0]=r;const e=Zi.uint32View[0],t=e>>23&511;return Zi.baseTable[t]+((e&8388607)>>Zi.shiftTable[t])}function ru(r){const e=r>>10;return Zi.uint32View[0]=Zi.mantissaTable[Zi.offsetTable[e]+(r&1023)]+Zi.exponentTable[e],Zi.floatView[0]}const pr={toHalfFloat:su,fromHalfFloat:ru},kt=new C,mr=new Ce;class gt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lo,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lo&&(e.usage=this.usage),e}}class dh extends gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class uh extends gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class yt extends gt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let au=0;const Mi=new ze,wa=new St,$n=new C,pi=new sn,Ds=new sn,zt=new C;class xt extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ah(e)?uh:dh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,i){return Mi.makeTranslation(e,t,i),this.applyMatrix4(Mi),this}scale(e,t,i){return Mi.makeScale(e,t,i),this.applyMatrix4(Mi),this}lookAt(e){return wa.lookAt(e),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($n).negate(),this.translate($n.x,$n.y,$n.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,s=e.length;n<s;n++){const a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const s=t[i];pi.setFromBufferAttribute(s),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const i=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(pi.min,Ds.min),pi.expandByPoint(zt),zt.addVectors(pi.max,Ds.max),pi.expandByPoint(zt)):(pi.expandByPoint(Ds.min),pi.expandByPoint(Ds.max))}pi.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)zt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(zt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)zt.fromBufferAttribute(o,c),l&&($n.fromBufferAttribute(e,c),zt.add($n)),n=Math.max(n,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let S=0;S<i.count;S++)o[S]=new C,l[S]=new C;const c=new C,d=new C,h=new C,u=new Ce,f=new Ce,g=new Ce,y=new C,m=new C;function p(S,b,w){c.fromBufferAttribute(i,S),d.fromBufferAttribute(i,b),h.fromBufferAttribute(i,w),u.fromBufferAttribute(s,S),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,w),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(y.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(P),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(P),o[S].add(y),o[b].add(y),o[w].add(y),l[S].add(m),l[b].add(m),l[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let S=0,b=_.length;S<b;++S){const w=_[S],P=w.start,k=w.count;for(let N=P,z=P+k;N<z;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const M=new C,v=new C,x=new C,E=new C;function R(S){x.fromBufferAttribute(n,S),E.copy(x);const b=o[S];M.copy(b),M.sub(x.multiplyScalar(x.dot(b))).normalize(),v.crossVectors(E,b);const P=v.dot(l[S])<0?-1:1;a.setXYZW(S,M.x,M.y,M.z,P)}for(let S=0,b=_.length;S<b;++S){const w=_[S],P=w.start,k=w.count;for(let N=P,z=P+k;N<z;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new C,s=new C,a=new C,o=new C,l=new C,c=new C,d=new C,h=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),d.subVectors(a,s),h.subVectors(n,s),d.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,s),h.subVectors(n,s),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*d;for(let p=0;p<d;p++)u[g++]=c[f++]}return new gt(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xt,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(n[l]=d,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const n=e.attributes;for(const c in n){const d=n[c];this.setAttribute(c,d.clone(t))}const s=e.morphAttributes;for(const c in s){const d=[],h=s[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ll=new ze,Sn=new Ys,gr=new Oi,Dl=new C,yr=new C,_r=new C,vr=new C,ba=new C,Mr=new C,Il=new C,wr=new C;class D extends St{constructor(e=new xt,t=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(s&&o){Mr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],h=s[l];d!==0&&(ba.fromBufferAttribute(h,e),a?Mr.addScaledVector(ba,d):Mr.addScaledVector(ba.sub(t),d))}t.add(Mr)}return t}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gr.copy(i.boundingSphere),gr.applyMatrix4(s),Sn.copy(e.ray).recast(e.near),!(gr.containsPoint(Sn.origin)===!1&&(Sn.intersectSphere(gr,Dl)===null||Sn.origin.distanceToSquared(Dl)>(e.far-e.near)**2))&&(Ll.copy(s).invert(),Sn.copy(e.ray).applyMatrix4(Ll),!(i.boundingBox!==null&&Sn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Sn)))}_computeIntersections(e,t,i){let n;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){const m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,x=M;v<x;v+=3){const E=o.getX(v),R=o.getX(v+1),S=o.getX(v+2);n=br(this,p,e,i,c,d,h,E,R,S),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){const _=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);n=br(this,a,e,i,c,d,h,_,M,v),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){const m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,x=M;v<x;v+=3){const E=v,R=v+1,S=v+2;n=br(this,p,e,i,c,d,h,E,R,S),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){const _=m,M=m+1,v=m+2;n=br(this,a,e,i,c,d,h,_,M,v),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function ou(r,e,t,i,n,s,a,o){let l;if(e.side===Qt?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,e.side===tn,o),l===null)return null;wr.copy(o),wr.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(wr);return c<t.near||c>t.far?null:{distance:c,point:wr.clone(),object:r}}function br(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,yr),r.getVertexPosition(l,_r),r.getVertexPosition(c,vr);const d=ou(r,e,t,i,yr,_r,vr,Il);if(d){const h=new C;Pi.getBarycoord(Il,yr,_r,vr,h),n&&(d.uv=Pi.getInterpolatedAttribute(n,o,l,c,h,new Ce)),s&&(d.uv1=Pi.getInterpolatedAttribute(s,o,l,c,h,new Ce)),a&&(d.normal=Pi.getInterpolatedAttribute(a,o,l,c,h,new C),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new C,materialIndex:0};Pi.getNormal(yr,_r,vr,u.normal),d.face=u,d.barycoord=h}return d}class j extends xt{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,n,a,2),g("x","z","y",1,-1,e,i,-t,n,a,3),g("x","y","z",1,-1,e,t,i,n,s,4),g("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(h,2));function g(y,m,p,_,M,v,x,E,R,S,b){const w=v/R,P=x/S,k=v/2,N=x/2,z=E/2,H=R+1,U=S+1;let $=0,W=0;const ie=new C;for(let ne=0;ne<U;ne++){const de=ne*P-N;for(let be=0;be<H;be++){const Ae=be*w-k;ie[y]=Ae*_,ie[m]=de*M,ie[p]=z,c.push(ie.x,ie.y,ie.z),ie[y]=0,ie[m]=0,ie[p]=E>0?1:-1,d.push(ie.x,ie.y,ie.z),h.push(be/R),h.push(1-ne/S),$+=1}}for(let ne=0;ne<S;ne++)for(let de=0;de<R;de++){const be=u+de+H*ne,Ae=u+de+H*(ne+1),q=u+(de+1)+H*(ne+1),ee=u+(de+1)+H*ne;l.push(be,Ae,ee),l.push(Ae,q,ee),W+=6}o.addGroup(f,W,b),f+=W,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new j(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _s(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function ii(r){const e={};for(let t=0;t<r.length;t++){const i=_s(r[t]);for(const n in i)e[n]=i[n]}return e}function lu(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function fh(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Kr={clone:_s,merge:ii};var cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jt extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cu,this.fragmentShader=hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=lu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ph extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const dn=new C,kl=new Ce,Nl=new Ce;class ni extends ph{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dn.x,dn.y).multiplyScalar(-e/dn.z),dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dn.x,dn.y).multiplyScalar(-e/dn.z)}getViewSize(e,t){return this.getViewBounds(e,kl,Nl),t.subVectors(Nl,kl)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zs*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const jn=-90,Yn=1;class du extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ni(jn,Yn,e,t);n.layers=this.layers,this.add(n);const s=new ni(jn,Yn,e,t);s.layers=this.layers,this.add(s);const a=new ni(jn,Yn,e,t);a.layers=this.layers,this.add(a);const o=new ni(jn,Yn,e,t);o.layers=this.layers,this.add(o);const l=new ni(jn,Yn,e,t);l.layers=this.layers,this.add(l);const c=new ni(jn,Yn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,n),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class mh extends Ft{constructor(e,t,i,n,s,a,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:fs,super(e,t,i,n,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uu extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new mh(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ht}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new j(5,5,5),s=new Jt({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:Qi});s.uniforms.tEquirect.value=t;const a=new D(n,s),o=t.minFilter;return t.minFilter===Ui&&(t.minFilter=Ht),new du(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}}class In{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new In(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $o extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class fu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lo,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ti=new C;class jo{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ci(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new jo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ul=new C,Fl=new ft,Bl=new ft,pu=new C,Ol=new ze,xr=new C,xa=new Oi,zl=new ze,Sa=new Ys;class mu extends D{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ul,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,xr),this.boundingBox.expandByPoint(xr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Oi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,xr),this.boundingSphere.expandByPoint(xr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(n),e.ray.intersectsSphere(xa)!==!1&&(zl.copy(n).invert(),Sa.copy(e.ray).applyMatrix4(zl),!(this.boundingBox!==null&&Sa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ft,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,n=this.geometry;Fl.fromBufferAttribute(n.attributes.skinIndex,e),Bl.fromBufferAttribute(n.attributes.skinWeight,e),Ul.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const a=Bl.getComponent(s);if(a!==0){const o=Fl.getComponent(s);Ol.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(pu.copy(Ul).applyMatrix4(Ol),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class gh extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Yo extends Ft{constructor(e=null,t=1,i=1,n,s,a,o,l,c=si,d=si,h,u){super(null,a,o,l,c,d,n,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hl=new ze,gu=new ze;class Zo{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:gu;Hl.multiplyMatrices(o,t[s]),Hl.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Zo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Yo(t,e,e,bi,hi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){const s=e.bones[i];let a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new gh),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){const a=t[n];e.bones.push(a.uuid);const o=i[n];e.boneInverses.push(o.toArray())}return e}}class Do extends gt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Zn=new ze,Gl=new ze,Sr=[],Vl=new sn,yu=new ze,Is=new D,ks=new Oi;class _u extends D{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Do(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,yu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zn),Vl.copy(e.boundingBox).applyMatrix4(Zn),this.boundingBox.union(Vl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zn),ks.copy(e.boundingSphere).applyMatrix4(Zn),this.boundingSphere.union(ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(i),e.ray.intersectsSphere(ks)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Zn),Gl.multiplyMatrices(i,Zn),Is.matrixWorld=Gl,Is.raycast(e,Sr);for(let a=0,o=Sr.length;a<o;a++){const l=Sr[a];l.instanceId=s,l.object=this,t.push(l)}Sr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Do(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yo(new Float32Array(n*this.count),n,this.count,Vo,hi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Ta=new C,vu=new C,Mu=new Ye;class gn{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Ta.subVectors(i,t).cross(vu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ta),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Mu.getNormalMatrix(e),n=this.coplanarPoint(Ta).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Tn=new Oi,Tr=new C;class Jo{constructor(e=new gn,t=new gn,i=new gn,n=new gn,s=new gn,a=new gn){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ji){const i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],d=n[5],h=n[6],u=n[7],f=n[8],g=n[9],y=n[10],m=n[11],p=n[12],_=n[13],M=n[14],v=n[15];if(i[0].setComponents(l-s,u-c,m-f,v-p).normalize(),i[1].setComponents(l+s,u+c,m+f,v+p).normalize(),i[2].setComponents(l+a,u+d,m+g,v+_).normalize(),i[3].setComponents(l-a,u-d,m-g,v-_).normalize(),i[4].setComponents(l-o,u-h,m-y,v-M).normalize(),t===Ji)i[5].setComponents(l+o,u+h,m+y,v+M).normalize();else if(t===qr)i[5].setComponents(o,h,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(e){return Tn.center.set(0,0,0),Tn.radius=.7071067811865476,Tn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Tr.x=n.normal.x>0?e.max.x:e.min.x,Tr.y=n.normal.y>0?e.max.y:e.min.y,Tr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qo extends Bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $r=new C,jr=new C,Wl=new ze,Ns=new Ys,Er=new Oi,Ea=new C,Xl=new C;class el extends St{constructor(e=new xt,t=new Qo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)$r.fromBufferAttribute(t,n-1),jr.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=$r.distanceTo(jr);e.setAttribute("lineDistance",new yt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Er.copy(i.boundingSphere),Er.applyMatrix4(n),Er.radius+=s,e.ray.intersectsSphere(Er)===!1)return;Wl.copy(n).invert(),Ns.copy(e.ray).applyMatrix4(Wl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){const p=d.getX(y),_=d.getX(y+1),M=Ar(this,e,Ns,l,p,_);M&&t.push(M)}if(this.isLineLoop){const y=d.getX(g-1),m=d.getX(f),p=Ar(this,e,Ns,l,y,m);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){const p=Ar(this,e,Ns,l,y,y+1);p&&t.push(p)}if(this.isLineLoop){const y=Ar(this,e,Ns,l,g-1,f);y&&t.push(y)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ar(r,e,t,i,n,s){const a=r.geometry.attributes.position;if($r.fromBufferAttribute(a,n),jr.fromBufferAttribute(a,s),t.distanceSqToSegment($r,jr,Ea,Xl)>i)return;Ea.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Ea);if(!(l<e.near||l>e.far))return{distance:l,point:Xl.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:r}}const ql=new C,Kl=new C;class yh extends el{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)ql.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+ql.distanceTo(Kl);e.setAttribute("lineDistance",new yt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class wu extends el{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Zr extends Bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $l=new ze,Io=new Ys,Rr=new Oi,Cr=new C;class tl extends St{constructor(e=new xt,t=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(n),Rr.radius+=s,e.ray.intersectsSphere(Rr)===!1)return;$l.copy(n).invert(),Io.copy(e.ray).applyMatrix4($l);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,y=f;g<y;g++){const m=c.getX(g);Cr.fromBufferAttribute(h,m),jl(Cr,m,l,n,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=u,y=f;g<y;g++)Cr.fromBufferAttribute(h,g),jl(Cr,g,l,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function jl(r,e,t,i,n,s,a){const o=Io.distanceSqToPoint(r);if(o<t){const l=new C;Io.closestPointToPoint(r,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class $e extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}class it extends Ft{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _h extends Ft{constructor(e,t,i,n,s,a,o,l,c,d=cs){if(d!==cs&&d!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===cs&&(i=kn),i===void 0&&d===gs&&(i=ms),super(null,n,s,a,o,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:si,this.minFilter=l!==void 0?l:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Zs extends xt{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new C,d=new Ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const f=i+h/t*n;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Tt extends xt{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const d=[],h=[],u=[],f=[];let g=0;const y=[],m=i/2;let p=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new yt(h,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(f,2));function _(){const v=new C,x=new C;let E=0;const R=(t-e)/i;for(let S=0;S<=s;S++){const b=[],w=S/s,P=w*(t-e)+e;for(let k=0;k<=n;k++){const N=k/n,z=N*l+o,H=Math.sin(z),U=Math.cos(z);x.x=P*H,x.y=-w*i+m,x.z=P*U,h.push(x.x,x.y,x.z),v.set(H,R,U).normalize(),u.push(v.x,v.y,v.z),f.push(N,1-w),b.push(g++)}y.push(b)}for(let S=0;S<n;S++)for(let b=0;b<s;b++){const w=y[b][S],P=y[b+1][S],k=y[b+1][S+1],N=y[b][S+1];(e>0||b!==0)&&(d.push(w,P,N),E+=3),(t>0||b!==s-1)&&(d.push(P,k,N),E+=3)}c.addGroup(p,E,0),p+=E}function M(v){const x=g,E=new Ce,R=new C;let S=0;const b=v===!0?e:t,w=v===!0?1:-1;for(let k=1;k<=n;k++)h.push(0,m*w,0),u.push(0,w,0),f.push(.5,.5),g++;const P=g;for(let k=0;k<=n;k++){const z=k/n*l+o,H=Math.cos(z),U=Math.sin(z);R.x=b*U,R.y=m*w,R.z=b*H,h.push(R.x,R.y,R.z),u.push(0,w,0),E.x=H*.5+.5,E.y=U*.5*w+.5,f.push(E.x,E.y),g++}for(let k=0;k<n;k++){const N=x+k,z=P+k;v===!0?d.push(z,z+1,N):d.push(z+1,z,N),S+=3}c.addGroup(p,S,v===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ii extends Tt{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ii(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jr extends xt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};const s=[],a=[];o(n),c(i),d(),this.setAttribute("position",new yt(s,3)),this.setAttribute("normal",new yt(s.slice(),3)),this.setAttribute("uv",new yt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const M=new C,v=new C,x=new C;for(let E=0;E<t.length;E+=3)f(t[E+0],M),f(t[E+1],v),f(t[E+2],x),l(M,v,x,_)}function l(_,M,v,x){const E=x+1,R=[];for(let S=0;S<=E;S++){R[S]=[];const b=_.clone().lerp(v,S/E),w=M.clone().lerp(v,S/E),P=E-S;for(let k=0;k<=P;k++)k===0&&S===E?R[S][k]=b:R[S][k]=b.clone().lerp(w,k/P)}for(let S=0;S<E;S++)for(let b=0;b<2*(E-S)-1;b++){const w=Math.floor(b/2);b%2===0?(u(R[S][w+1]),u(R[S+1][w]),u(R[S][w])):(u(R[S][w+1]),u(R[S+1][w+1]),u(R[S+1][w]))}}function c(_){const M=new C;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(_),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function d(){const _=new C;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];const v=m(_)/2/Math.PI+.5,x=p(_)/Math.PI+.5;a.push(v,1-x)}g(),h()}function h(){for(let _=0;_<a.length;_+=6){const M=a[_+0],v=a[_+2],x=a[_+4],E=Math.max(M,v,x),R=Math.min(M,v,x);E>.9&&R<.1&&(M<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),x<.2&&(a[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function f(_,M){const v=_*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){const _=new C,M=new C,v=new C,x=new C,E=new Ce,R=new Ce,S=new Ce;for(let b=0,w=0;b<s.length;b+=9,w+=6){_.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),E.set(a[w+0],a[w+1]),R.set(a[w+2],a[w+3]),S.set(a[w+4],a[w+5]),x.copy(_).add(M).add(v).divideScalar(3);const P=m(x);y(E,w+0,_,P),y(R,w+2,M,P),y(S,w+4,v,P)}}function y(_,M,v,x){x<0&&_.x===1&&(a[M]=_.x-1),v.x===0&&v.z===0&&(a[M]=x/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jr(e.vertices,e.indices,e.radius,e.details)}}class il extends Jr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new il(e.radius,e.detail)}}class nl extends Jr{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nl(e.radius,e.detail)}}class Lt extends xt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,d=l+1,h=e/o,u=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<d;p++){const _=p*u-a;for(let M=0;M<c;M++){const v=M*h-s;g.push(v,-_,0),y.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const M=_+c*p,v=_+c*(p+1),x=_+1+c*(p+1),E=_+1+c*p;f.push(M,v,E),f.push(v,x,E)}this.setIndex(f),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.width,e.height,e.widthSegments,e.heightSegments)}}class li extends xt{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],h=new C,u=new C,f=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){const _=[],M=p/i;let v=0;p===0&&a===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let x=0;x<=t;x++){const E=x/t;h.x=-e*Math.cos(n+E*s)*Math.sin(a+M*o),h.y=e*Math.cos(a+M*o),h.z=e*Math.sin(n+E*s)*Math.sin(a+M*o),g.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),m.push(E+v,1-M),_.push(c++)}d.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){const M=d[p][_+1],v=d[p][_],x=d[p+1][_],E=d[p+1][_+1];(p!==0||a>0)&&f.push(M,v,E),(p!==i-1||l<Math.PI)&&f.push(v,x,E)}this.setIndex(f),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yn extends xt{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],d=new C,h=new C,u=new C;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const y=g/n*s,m=f/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const y=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,_=(n+1)*f+g;a.push(y,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class te extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xt extends te{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class bu extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xu extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Pr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Su(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Tu(r){function e(n,s){return r[n]-r[s]}const t=r.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function Yl(r,e,t){const i=r.length,n=new r.constructor(i);for(let s=0,a=0;a!==i;++s){const o=t[s]*e;for(let l=0;l!==e;++l)n[a++]=r[o+l]}return n}function vh(r,e,t,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[n++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[n++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=r[n++];while(s!==void 0)}class Js{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break i}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Eu extends Js{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fl,endingEnd:fl}}intervalChanged_(e,t,i){const n=this.parameterPositions;let s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case pl:s=e,o=2*t-i;break;case ml:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case pl:a=e,l=2*i-t;break;case ml:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}const c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*d,this._offsetNext=a*d}interpolate_(e,t,i,n){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(n-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,_=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,M=(-1-f)*m+(1.5+f)*y+.5*g,v=f*m-f*y;for(let x=0;x!==o;++x)s[x]=p*a[d+x]+_*a[c+x]+M*a[l+x]+v*a[h+x];return s}}class Au extends Js{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(i-t)/(n-t),h=1-d;for(let u=0;u!==o;++u)s[u]=a[c+u]*h+a[l+u]*d;return s}}class Ru extends Js{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}}class zi{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pr(t,this.TimeBufferType),this.values=Pr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Pr(e.times,Array),values:Pr(e.values,Array)};const n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case Ks:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Ks;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){const i=this.times,n=i.length;let s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Su(n))for(let o=0,l=n.length;o!==l;++o){const c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===na,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(n)l=!0;else{const h=o*i,u=h-i,f=h+i;for(let g=0;g!==i;++g){const y=t[h+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[h+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}}zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=Ks;class xs extends zi{constructor(e,t,i){super(e,t,i)}}xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=qs;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Mh extends zi{}Mh.prototype.ValueTypeName="color";class vs extends zi{}vs.prototype.ValueTypeName="number";class Cu extends Js{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t);let c=e*o;for(let d=c+o;c!==d;c+=4)Gt.slerpFlat(s,0,a,c-o,a,c,l);return s}}class Ms extends zi{InterpolantFactoryMethodLinear(e){return new Cu(this.times,this.values,this.getValueSize(),e)}}Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;class Ss extends zi{constructor(e,t,i){super(e,t,i)}}Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=qs;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;class ws extends zi{}ws.prototype.ValueTypeName="vector";class Pu{constructor(e="",t=-1,i=[],n=dd){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=Li(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Du(i[a]).scale(n));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=i.length;s!==a;++s)t.push(zi.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(e,t,i,n){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const d=Tu(l);l=Yl(l,1,d),c=Yl(c,1,d),!n&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new vs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const n={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],d=c.name.match(s);if(d&&d.length>1){const h=d[1];let u=n[h];u||(n[h]=u=[]),u.push(c)}}const a=[];for(const o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(h,u,f,g,y){if(f.length!==0){const m=[],p=[];vh(f,m,p,g),m.length!==0&&y.push(new h(u,m,p))}},n=[],s=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const u=c[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let y=0;y<u[g].morphTargets.length;y++)f[u[g].morphTargets[y]]=-1;for(const y in f){const m=[],p=[];for(let _=0;_!==u[g].morphTargets.length;++_){const M=u[g];m.push(M.time),p.push(M.morphTarget===y?1:0)}n.push(new vs(".morphTargetInfluence["+y+"]",m,p))}l=f.length*a}else{const f=".bones["+t[h].name+"]";i(ws,f+".position",u,"pos",n),i(Ms,f+".quaternion",u,"rot",n),i(ws,f+".scale",u,"scl",n)}}return n.length===0?null:new this(s,l,n,o)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,n=e.length;i!==n;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Lu(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vs;case"vector":case"vector2":case"vector3":case"vector4":return ws;case"color":return Mh;case"quaternion":return Ms;case"bool":case"boolean":return xs;case"string":return Ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Du(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Lu(r.type);if(r.times===void 0){const t=[],i=[];vh(r.keys,t,i,"value"),r.times=t,r.values=i}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const _n={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Iu{constructor(e,t,i){const n=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){o++,s===!1&&n.onStart!==void 0&&n.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,n.onProgress!==void 0&&n.onProgress(d,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(d){n.onError!==void 0&&n.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const ku=new Iu;class Mn{constructor(e){this.manager=e!==void 0?e:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Mn.DEFAULT_MATERIAL_NAME="__DEFAULT";const qi={};class Nu extends Error{constructor(e,t){super(e),this.response=t}}class js extends Mn{constructor(e){super(e)}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=_n.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(qi[e]!==void 0){qi[e].push({onLoad:t,onProgress:i,onError:n});return}qi[e]=[],qi[e].push({onLoad:t,onProgress:i,onError:n});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=qi[e],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let y=0;const m=new ReadableStream({start(p){_();function _(){h.read().then(({done:M,value:v})=>{if(M)p.close();else{y+=v.byteLength;const x=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let E=0,R=d.length;E<R;E++){const S=d[E];S.onProgress&&S.onProgress(x)}p.enqueue(v),_()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Nu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return c.json();default:if(o===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{_n.add(e,c);const d=qi[e];delete qi[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const d=qi[e];if(d===void 0)throw this.manager.itemError(e),c;delete qi[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Uu extends Mn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=_n.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o=$s("img");function l(){d(),_n.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){d(),n&&n(h),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class Fu extends Mn{constructor(e){super(e)}load(e,t,i,n){const s=this,a=new Yo,o=new js(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(l){let c;try{c=s.parse(l)}catch(d){if(n!==void 0)n(d);else{console.error(d);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Ni,a.wrapT=c.wrapT!==void 0?c.wrapT:Ni,a.magFilter=c.magFilter!==void 0?c.magFilter:Ht,a.minFilter=c.minFilter!==void 0?c.minFilter:Ht,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=Ui),c.mipmapCount===1&&(a.minFilter=Ht),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},i,n),a}}class Bu extends Mn{constructor(e){super(e)}load(e,t,i,n){const s=new Ft,a=new Uu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,n),s}}class Qs extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class wh extends Qs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Aa=new ze,Zl=new C,Jl=new C;class sl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jo,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Zl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zl),Jl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jl),t.updateMatrixWorld(),Aa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Aa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Aa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ou extends sl{constructor(){super(new ni(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=ys*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||n!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class bh extends Qs{constructor(e,t,i=0,n=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ou}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Ql=new ze,Us=new C,Ra=new C;class zu extends sl{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Us.setFromMatrixPosition(e.matrixWorld),i.position.copy(Us),Ra.copy(i.position),Ra.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ra),i.updateMatrixWorld(),n.makeTranslation(-Us.x,-Us.y,-Us.z),Ql.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql)}}class Hu extends Qs{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new zu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Qr extends ph{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Gu extends sl{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gs extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Gu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Vu extends Qs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Vs{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,n=e.length;i<n;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Wu extends Mn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=_n.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{n&&n(c)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return _n.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){n&&n(c),_n.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});_n.add(e,l),s.manager.itemStart(e)}}class Xu extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class qu{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ec(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=ec();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function ec(){return performance.now()}const rl="\\[\\]\\.:\\/",Ku=new RegExp("["+rl+"]","g"),al="[^"+rl+"]",$u="[^"+rl.replace("\\.","")+"]",ju=/((?:WC+[\/:])*)/.source.replace("WC",al),Yu=/(WCOD+)?/.source.replace("WCOD",$u),Zu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",al),Ju=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",al),Qu=new RegExp("^"+ju+Yu+Zu+Ju+"$"),ef=["material","materials","bones","map"];class tf{constructor(e,t,i){const n=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class Mt{constructor(e,t,i){this.path=t,this.parsedPath=i||Mt.parseTrackName(t),this.node=Mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new Mt.Composite(e,t,i):new Mt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ku,"")}static parseTrackName(e){const t=Qu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){const s=i.nodeName.substring(n+1);ef.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,n=t.propertyName;let s=t.propertyIndex;if(e||(e=Mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[n];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Mt.Composite=tf;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class tc{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class nf extends Nn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function ic(r,e,t,i){const n=sf(i);switch(t){case Zc:return r*e;case Qc:return r*e;case eh:return r*e*2;case Vo:return r*e/n.components*n.byteLength;case Wo:return r*e/n.components*n.byteLength;case th:return r*e*2/n.components*n.byteLength;case Xo:return r*e*2/n.components*n.byteLength;case Jc:return r*e*3/n.components*n.byteLength;case bi:return r*e*4/n.components*n.byteLength;case qo:return r*e*4/n.components*n.byteLength;case Fr:case Br:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Or:case zr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case so:case ao:return Math.max(r,16)*Math.max(e,8)/4;case no:case ro:return Math.max(r,8)*Math.max(e,8)/2;case oo:case lo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case co:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case po:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case mo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case go:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case yo:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case _o:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case vo:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case wo:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case xo:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Hr:case To:case Eo:return Math.ceil(r/4)*Math.ceil(e/4)*16;case ih:case Ao:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ro:case Co:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sf(r){switch(r){case nn:case $c:return{byteLength:1,components:1};case Xs:case jc:case yi:return{byteLength:2,components:1};case Ho:case Go:return{byteLength:2,components:4};case kn:case zo:case hi:return{byteLength:4,components:1};case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xh(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function rf(r){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,h=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const d=l.array,h=l.updateRanges;if(r.bindBuffer(c,o),h.length===0)r.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],y=h[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,h[u]=y)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const y=h[f];r.bufferSubData(c,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}var af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,of=`#ifdef USE_ALPHAHASH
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
#endif`,lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uf=`#ifdef USE_AOMAP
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
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pf=`#ifdef USE_BATCHING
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
#endif`,mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Mf=`#ifdef USE_BUMPMAP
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cf=`#define PI 3.141592653589793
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
} // validated`,Pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bf=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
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
#endif`,Kf=`#ifdef USE_GRADIENTMAP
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
}`,$f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zf=`uniform bool receiveShadow;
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
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tp=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,np=`PhysicalMaterial material;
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
#endif`,sp=`struct PhysicalMaterial {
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mp=`#if defined( USE_POINTS_UV )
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
#endif`,gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,am=`uniform sampler2D t2D;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
}`,fm=`#define DISTANCE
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
}`,pm=`#define DISTANCE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,Mm=`uniform vec3 diffuse;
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
}`,wm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,xm=`#define MATCAP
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
}`,Sm=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Em=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Rm=`#define PHONG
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
}`,Cm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Dm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Fm=`uniform float rotation;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:af,alphahash_pars_fragment:of,alphamap_fragment:lf,alphamap_pars_fragment:cf,alphatest_fragment:hf,alphatest_pars_fragment:df,aomap_fragment:uf,aomap_pars_fragment:ff,batching_pars_vertex:pf,batching_vertex:mf,begin_vertex:gf,beginnormal_vertex:yf,bsdfs:_f,iridescence_fragment:vf,bumpmap_pars_fragment:Mf,clipping_planes_fragment:wf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:xf,clipping_planes_vertex:Sf,color_fragment:Tf,color_pars_fragment:Ef,color_pars_vertex:Af,color_vertex:Rf,common:Cf,cube_uv_reflection_fragment:Pf,defaultnormal_vertex:Lf,displacementmap_pars_vertex:Df,displacementmap_vertex:If,emissivemap_fragment:kf,emissivemap_pars_fragment:Nf,colorspace_fragment:Uf,colorspace_pars_fragment:Ff,envmap_fragment:Bf,envmap_common_pars_fragment:Of,envmap_pars_fragment:zf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:Jf,envmap_vertex:Gf,fog_vertex:Vf,fog_pars_vertex:Wf,fog_fragment:Xf,fog_pars_fragment:qf,gradientmap_pars_fragment:Kf,lightmap_pars_fragment:$f,lights_lambert_fragment:jf,lights_lambert_pars_fragment:Yf,lights_pars_begin:Zf,lights_toon_fragment:Qf,lights_toon_pars_fragment:ep,lights_phong_fragment:tp,lights_phong_pars_fragment:ip,lights_physical_fragment:np,lights_physical_pars_fragment:sp,lights_fragment_begin:rp,lights_fragment_maps:ap,lights_fragment_end:op,logdepthbuf_fragment:lp,logdepthbuf_pars_fragment:cp,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:dp,map_fragment:up,map_pars_fragment:fp,map_particle_fragment:pp,map_particle_pars_fragment:mp,metalnessmap_fragment:gp,metalnessmap_pars_fragment:yp,morphinstance_vertex:_p,morphcolor_vertex:vp,morphnormal_vertex:Mp,morphtarget_pars_vertex:wp,morphtarget_vertex:bp,normal_fragment_begin:xp,normal_fragment_maps:Sp,normal_pars_fragment:Tp,normal_pars_vertex:Ep,normal_vertex:Ap,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Dp,opaque_fragment:Ip,packing:kp,premultiplied_alpha_fragment:Np,project_vertex:Up,dithering_fragment:Fp,dithering_pars_fragment:Bp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:Gp,shadowmap_vertex:Vp,shadowmask_pars_fragment:Wp,skinbase_vertex:Xp,skinning_pars_vertex:qp,skinning_vertex:Kp,skinnormal_vertex:$p,specularmap_fragment:jp,specularmap_pars_fragment:Yp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Jp,transmission_fragment:Qp,transmission_pars_fragment:em,uv_pars_fragment:tm,uv_pars_vertex:im,uv_vertex:nm,worldpos_vertex:sm,background_vert:rm,background_frag:am,backgroundCube_vert:om,backgroundCube_frag:lm,cube_vert:cm,cube_frag:hm,depth_vert:dm,depth_frag:um,distanceRGBA_vert:fm,distanceRGBA_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:ym,linedashed_frag:_m,meshbasic_vert:vm,meshbasic_frag:Mm,meshlambert_vert:wm,meshlambert_frag:bm,meshmatcap_vert:xm,meshmatcap_frag:Sm,meshnormal_vert:Tm,meshnormal_frag:Em,meshphong_vert:Am,meshphong_frag:Rm,meshphysical_vert:Cm,meshphysical_frag:Pm,meshtoon_vert:Lm,meshtoon_frag:Dm,points_vert:Im,points_frag:km,shadow_vert:Nm,shadow_frag:Um,sprite_vert:Fm,sprite_frag:Bm},he={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ki={basic:{uniforms:ii([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:ii([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:ii([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:ii([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:ii([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:ii([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:ii([he.points,he.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:ii([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:ii([he.common,he.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:ii([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:ii([he.sprite,he.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:ii([he.common,he.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:ii([he.lights,he.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};ki.physical={uniforms:ii([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Lr={r:0,b:0,g:0},En=new xi,Om=new ze;function zm(r,e,t,i,n,s,a){const o=new ye(0);let l=s===!0?0:1,c,d,h=null,u=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function y(M){let v=!1;const x=g(M);x===null?p(o,l):x&&x.isColor&&(p(x,1),v=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,v){const x=g(v);x&&(x.isCubeTexture||x.mapping===Yr)?(d===void 0&&(d=new D(new j(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:_s(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),En.copy(v.backgroundRotation),En.x*=-1,En.y*=-1,En.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(En.y*=-1,En.z*=-1),d.material.uniforms.envMap.value=x,d.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(En)),d.material.toneMapped=at.getTransfer(x.colorSpace)!==wt,(h!==x||u!==x.version||f!==r.toneMapping)&&(d.material.needsUpdate=!0,h=x,u=x.version,f=r.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new D(new Lt(2,2),new Jt({name:"BackgroundMaterial",uniforms:_s(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=at.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Lr,fh(r)),i.buffers.color.setClear(Lr.r,Lr.g,Lr.b,v,a)}function _(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:y,addToRenderList:m,dispose:_}}function Hm(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,a=!1;function o(w,P,k,N,z){let H=!1;const U=h(N,k,P);s!==U&&(s=U,c(s.object)),H=f(w,N,k,z),H&&g(w,N,k,z),z!==null&&e.update(z,r.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(w,P,k,N),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return r.createVertexArray()}function c(w){return r.bindVertexArray(w)}function d(w){return r.deleteVertexArray(w)}function h(w,P,k){const N=k.wireframe===!0;let z=i[w.id];z===void 0&&(z={},i[w.id]=z);let H=z[P.id];H===void 0&&(H={},z[P.id]=H);let U=H[N];return U===void 0&&(U=u(l()),H[N]=U),U}function u(w){const P=[],k=[],N=[];for(let z=0;z<t;z++)P[z]=0,k[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:N,object:w,attributes:{},index:null}}function f(w,P,k,N){const z=s.attributes,H=P.attributes;let U=0;const $=k.getAttributes();for(const W in $)if($[W].location>=0){const ne=z[W];let de=H[W];if(de===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(de=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(de=w.instanceColor)),ne===void 0||ne.attribute!==de||de&&ne.data!==de.data)return!0;U++}return s.attributesNum!==U||s.index!==N}function g(w,P,k,N){const z={},H=P.attributes;let U=0;const $=k.getAttributes();for(const W in $)if($[W].location>=0){let ne=H[W];ne===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(ne=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(ne=w.instanceColor));const de={};de.attribute=ne,ne&&ne.data&&(de.data=ne.data),z[W]=de,U++}s.attributes=z,s.attributesNum=U,s.index=N}function y(){const w=s.newAttributes;for(let P=0,k=w.length;P<k;P++)w[P]=0}function m(w){p(w,0)}function p(w,P){const k=s.newAttributes,N=s.enabledAttributes,z=s.attributeDivisors;k[w]=1,N[w]===0&&(r.enableVertexAttribArray(w),N[w]=1),z[w]!==P&&(r.vertexAttribDivisor(w,P),z[w]=P)}function _(){const w=s.newAttributes,P=s.enabledAttributes;for(let k=0,N=P.length;k<N;k++)P[k]!==w[k]&&(r.disableVertexAttribArray(k),P[k]=0)}function M(w,P,k,N,z,H,U){U===!0?r.vertexAttribIPointer(w,P,k,z,H):r.vertexAttribPointer(w,P,k,N,z,H)}function v(w,P,k,N){y();const z=N.attributes,H=k.getAttributes(),U=P.defaultAttributeValues;for(const $ in H){const W=H[$];if(W.location>=0){let ie=z[$];if(ie===void 0&&($==="instanceMatrix"&&w.instanceMatrix&&(ie=w.instanceMatrix),$==="instanceColor"&&w.instanceColor&&(ie=w.instanceColor)),ie!==void 0){const ne=ie.normalized,de=ie.itemSize,be=e.get(ie);if(be===void 0)continue;const Ae=be.buffer,q=be.type,ee=be.bytesPerElement,le=q===r.INT||q===r.UNSIGNED_INT||ie.gpuType===zo;if(ie.isInterleavedBufferAttribute){const se=ie.data,Me=se.stride,Se=ie.offset;if(se.isInstancedInterleavedBuffer){for(let Re=0;Re<W.locationSize;Re++)p(W.location+Re,se.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Re=0;Re<W.locationSize;Re++)m(W.location+Re);r.bindBuffer(r.ARRAY_BUFFER,Ae);for(let Re=0;Re<W.locationSize;Re++)M(W.location+Re,de/W.locationSize,q,ne,Me*ee,(Se+de/W.locationSize*Re)*ee,le)}else{if(ie.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)p(W.location+se,ie.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let se=0;se<W.locationSize;se++)m(W.location+se);r.bindBuffer(r.ARRAY_BUFFER,Ae);for(let se=0;se<W.locationSize;se++)M(W.location+se,de/W.locationSize,q,ne,de*ee,de/W.locationSize*se*ee,le)}}else if(U!==void 0){const ne=U[$];if(ne!==void 0)switch(ne.length){case 2:r.vertexAttrib2fv(W.location,ne);break;case 3:r.vertexAttrib3fv(W.location,ne);break;case 4:r.vertexAttrib4fv(W.location,ne);break;default:r.vertexAttrib1fv(W.location,ne)}}}}_()}function x(){S();for(const w in i){const P=i[w];for(const k in P){const N=P[k];for(const z in N)d(N[z].object),delete N[z];delete P[k]}delete i[w]}}function E(w){if(i[w.id]===void 0)return;const P=i[w.id];for(const k in P){const N=P[k];for(const z in N)d(N[z].object),delete N[z];delete P[k]}delete i[w.id]}function R(w){for(const P in i){const k=i[P];if(k[w.id]===void 0)continue;const N=k[w.id];for(const z in N)d(N[z].object),delete N[z];delete k[w.id]}}function S(){b(),a=!0,s!==n&&(s=n,c(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:S,resetDefaultState:b,dispose:x,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Gm(r,e,t){let i;function n(c){i=c}function s(c,d){r.drawArrays(i,c,d),t.update(d,i,1)}function a(c,d,h){h!==0&&(r.drawArraysInstanced(i,c,d,h),t.update(d,i,h))}function o(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];t.update(f,i,1)}function l(c,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,h);let g=0;for(let y=0;y<h;y++)g+=d[y]*u[y];t.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Vm(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(R){return!(R!==bi&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const S=R===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==nn&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==hi&&!S)}function l(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),x=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:x,maxSamples:E}}function Wm(r){const e=this;let t=null,i=0,n=!1,s=!1;const a=new gn,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||n;return n=u,i=h.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=r.get(h);if(!n||g===null||g.length===0||s&&!m)s?d(null):c();else{const _=s?0:i,M=_*4;let v=p.clippingState||null;l.value=v,v=d(g,u,M,f);for(let x=0;x!==M;++x)v[x]=t[x];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,f,g){const y=h!==null?h.length:0;let m=null;if(y!==0){if(m=l.value,g!==!0||m===null){const p=f+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==y;++M,v+=4)a.copy(h[M]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Xm(r){let e=new WeakMap;function t(a,o){return o===Vr?a.mapping=fs:o===io&&(a.mapping=ps),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Vr||o===io)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new uu(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",n),t(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const as=4,nc=[.125,.215,.35,.446,.526,.582],Ln=20,Ca=new Qr,sc=new ye;let Pa=null,La=0,Da=0,Ia=!1;const Cn=(1+Math.sqrt(5))/2,Jn=1/Cn,rc=[new C(-Cn,Jn,0),new C(Cn,Jn,0),new C(-Jn,0,Cn),new C(Jn,0,Cn),new C(0,Cn,-Jn),new C(0,Cn,Jn),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class ko{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pa,La,Da),this._renderer.xr.enabled=Ia,e.scissorTest=!1,Dr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:yi,format:bi,colorSpace:qt,depthBuffer:!1},n=ac(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ac(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qm(s)),this._blurMaterial=Km(s,e,t)}return n}_compileMaterial(e){const t=new D(this._lodPlanes[0],e);this._renderer.compile(t,Ca)}_sceneToCubeUV(e,t,i,n){const o=new ni(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(sc),d.toneMapping=vn,d.autoClear=!1;const f=new qe({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),g=new D(new j,f);let y=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,y=!0):(f.color.copy(sc),y=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const M=this._cubeSize;Dr(n,_*M,p>2?M:0,M,M),d.setRenderTarget(n),y&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===fs||e.mapping===ps;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oc());const s=n?this._cubemapMaterial:this._equirectMaterial,a=new D(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Dr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ca)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=rc[(n-s-1)%rc.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new D(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ln-1),y=s/g,m=isFinite(s)?1+Math.floor(d*y):Ln;m>Ln&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ln}`);const p=[];let _=0;for(let R=0;R<Ln;++R){const S=R/y,b=Math.exp(-S*S/2);p.push(b),R===0?_+=b:R<m&&(_+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;const v=this._sizeLods[n],x=3*v*(n>M-as?n-M+as:0),E=4*(this._cubeSize-v);Dr(t,x,E,3*v,2*v),l.setRenderTarget(t),l.render(h,Ca)}}function qm(r){const e=[],t=[],i=[];let n=r;const s=r-as+1+nc.length;for(let a=0;a<s;a++){const o=Math.pow(2,n);t.push(o);let l=1/o;a>r-as?l=nc[a-r+as-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,y=3,m=2,p=1,_=new Float32Array(y*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let E=0;E<f;E++){const R=E%3*2/3-1,S=E>2?0:-1,b=[R,S,0,R+2/3,S,0,R+2/3,S+1,0,R,S,0,R+2/3,S+1,0,R,S+1,0];_.set(b,y*g*E),M.set(u,m*g*E);const w=[E,E,E,E,E,E];v.set(w,p*g*E)}const x=new xt;x.setAttribute("position",new gt(_,y)),x.setAttribute("uv",new gt(M,m)),x.setAttribute("faceIndex",new gt(v,p)),e.push(x),n>as&&n--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ac(r,e,t){const i=new Di(r,e,t);return i.texture.mapping=Yr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dr(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Km(r,e,t){const i=new Float32Array(Ln),n=new C(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Ln,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ol(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function oc(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function lc(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function ol(){return`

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
	`}function $m(r){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Vr||l===io,d=l===fs||l===ps;if(c||d){let h=e.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new ko(r)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||d&&f&&n(f)?(t===null&&(t=new ko(r)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function n(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function jm(r){const e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&ss("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Ym(r,e,t,i){const n={},s=new WeakMap;function a(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete n[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)e.update(u[f],r.ARRAY_BUFFER)}function c(h){const u=[],f=h.index,g=h.attributes.position;let y=0;if(f!==null){const _=f.array;y=f.version;for(let M=0,v=_.length;M<v;M+=3){const x=_[M+0],E=_[M+1],R=_[M+2];u.push(x,E,E,R,R,x)}}else if(g!==void 0){const _=g.array;y=g.version;for(let M=0,v=_.length/3-1;M<v;M+=3){const x=M+0,E=M+1,R=M+2;u.push(x,E,E,R,R,x)}}else return;const m=new(ah(u)?uh:dh)(u,1);m.version=y;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function d(h){const u=s.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function Zm(r,e,t){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){r.drawElements(i,f,s,u*a),t.update(f,i,1)}function c(u,f,g){g!==0&&(r.drawElementsInstanced(i,f,s,u*a,g),t.update(f,i,g))}function d(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function h(u,f,g,y){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,u,0,y,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*y[_];t.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Jm(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Qm(r,e,t){const i=new WeakMap,n=new ft;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let w=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",w)};var f=w;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),y===!0&&(v=2),m===!0&&(v=3);let x=o.attributes.position.count*v,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const R=new Float32Array(x*E*4*h),S=new lh(R,x,E,h);S.type=hi,S.needsUpdate=!0;const b=v*4;for(let P=0;P<h;P++){const k=p[P],N=_[P],z=M[P],H=x*E*4*P;for(let U=0;U<k.count;U++){const $=U*b;g===!0&&(n.fromBufferAttribute(k,U),R[H+$+0]=n.x,R[H+$+1]=n.y,R[H+$+2]=n.z,R[H+$+3]=0),y===!0&&(n.fromBufferAttribute(N,U),R[H+$+4]=n.x,R[H+$+5]=n.y,R[H+$+6]=n.z,R[H+$+7]=0),m===!0&&(n.fromBufferAttribute(z,U),R[H+$+8]=n.x,R[H+$+9]=n.y,R[H+$+10]=n.z,R[H+$+11]=z.itemSize===4?n.w:1)}}u={count:h,texture:S,size:new Ce(x,E)},i.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",y),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function eg(r,e,t,i){let n=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,h=e.get(l,d);if(n.get(h)!==c&&(e.update(h),n.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return h}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const Sh=new Ft,cc=new _h(1,1),Th=new lh,Eh=new $d,Ah=new mh,hc=[],dc=[],uc=new Float32Array(16),fc=new Float32Array(9),pc=new Float32Array(4);function Ts(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let s=hc[n];if(s===void 0&&(s=new Float32Array(n),hc[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Bt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Ot(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function ea(r,e){let t=dc[e];t===void 0&&(t=new Int32Array(e),dc[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function tg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function ig(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2fv(this.addr,e),Ot(t,e)}}function ng(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;r.uniform3fv(this.addr,e),Ot(t,e)}}function sg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4fv(this.addr,e),Ot(t,e)}}function rg(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,i))return;pc.set(i),r.uniformMatrix2fv(this.addr,!1,pc),Ot(t,i)}}function ag(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,i))return;fc.set(i),r.uniformMatrix3fv(this.addr,!1,fc),Ot(t,i)}}function og(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,i))return;uc.set(i),r.uniformMatrix4fv(this.addr,!1,uc),Ot(t,i)}}function lg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function cg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2iv(this.addr,e),Ot(t,e)}}function hg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;r.uniform3iv(this.addr,e),Ot(t,e)}}function dg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4iv(this.addr,e),Ot(t,e)}}function ug(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function fg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2uiv(this.addr,e),Ot(t,e)}}function pg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;r.uniform3uiv(this.addr,e),Ot(t,e)}}function mg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4uiv(this.addr,e),Ot(t,e)}}function gg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(cc.compareFunction=rh,s=cc):s=Sh,t.setTexture2D(e||s,n)}function yg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Eh,n)}function _g(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Ah,n)}function vg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Th,n)}function Mg(r){switch(r){case 5126:return tg;case 35664:return ig;case 35665:return ng;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return dg;case 5125:return ug;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}function wg(r,e){r.uniform1fv(this.addr,e)}function bg(r,e){const t=Ts(e,this.size,2);r.uniform2fv(this.addr,t)}function xg(r,e){const t=Ts(e,this.size,3);r.uniform3fv(this.addr,t)}function Sg(r,e){const t=Ts(e,this.size,4);r.uniform4fv(this.addr,t)}function Tg(r,e){const t=Ts(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Eg(r,e){const t=Ts(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Ag(r,e){const t=Ts(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Rg(r,e){r.uniform1iv(this.addr,e)}function Cg(r,e){r.uniform2iv(this.addr,e)}function Pg(r,e){r.uniform3iv(this.addr,e)}function Lg(r,e){r.uniform4iv(this.addr,e)}function Dg(r,e){r.uniform1uiv(this.addr,e)}function Ig(r,e){r.uniform2uiv(this.addr,e)}function kg(r,e){r.uniform3uiv(this.addr,e)}function Ng(r,e){r.uniform4uiv(this.addr,e)}function Ug(r,e,t){const i=this.cache,n=e.length,s=ea(t,n);Bt(i,s)||(r.uniform1iv(this.addr,s),Ot(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Sh,s[a])}function Fg(r,e,t){const i=this.cache,n=e.length,s=ea(t,n);Bt(i,s)||(r.uniform1iv(this.addr,s),Ot(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Eh,s[a])}function Bg(r,e,t){const i=this.cache,n=e.length,s=ea(t,n);Bt(i,s)||(r.uniform1iv(this.addr,s),Ot(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Ah,s[a])}function Og(r,e,t){const i=this.cache,n=e.length,s=ea(t,n);Bt(i,s)||(r.uniform1iv(this.addr,s),Ot(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Th,s[a])}function zg(r){switch(r){case 5126:return wg;case 35664:return bg;case 35665:return xg;case 35666:return Sg;case 35674:return Tg;case 35675:return Eg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ig;case 36295:return kg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Og}}class Hg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Mg(t.type)}}class Gg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zg(t.type)}}class Vg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const o=n[s];o.setValue(e,t[o.id],i)}}}const ka=/(\w+)(\])?(\[|\.)?/g;function mc(r,e){r.seq.push(e),r.map[e.id]=e}function Wg(r,e,t){const i=r.name,n=i.length;for(ka.lastIndex=0;;){const s=ka.exec(i),a=ka.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){mc(t,c===void 0?new Hg(o,r,e):new Gg(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new Vg(o),mc(t,h)),t=h}}}class Gr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=e.getActiveUniform(t,n),a=e.getUniformLocation(t,s.name);Wg(s,a,this)}}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function gc(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const Xg=37297;let qg=0;function Kg(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const yc=new Ye;function $g(r){at._getMatrix(yc,at.workingColorSpace,r);const e=`mat3( ${yc.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(r)){case Xr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function _c(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+Kg(r.getShaderSource(e),a)}else return n}function jg(r,e){const t=$g(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yg(r,e){let t;switch(e){case sd:t="Linear";break;case rd:t="Reinhard";break;case ad:t="Cineon";break;case Xc:t="ACESFilmic";break;case ld:t="AgX";break;case cd:t="Neutral";break;case od:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ir=new C;function Zg(){at.getLuminanceCoefficients(Ir);const r=Ir.x.toFixed(4),e=Ir.y.toFixed(4),t=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function Qg(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function e0(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(e,n),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Os(r){return r!==""}function vc(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function No(r){return r.replace(t0,n0)}const i0=new Map;function n0(r,e){let t=Ze[e];if(t===void 0){const i=i0.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return No(t)}const s0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wc(r){return r.replace(s0,r0)}function r0(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function bc(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function a0(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Gc?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Vc?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function o0(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case fs:case ps:e="ENVMAP_TYPE_CUBE";break;case Yr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function l0(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ps:e="ENVMAP_MODE_REFRACTION";break}return e}function c0(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Wc:e="ENVMAP_BLENDING_MULTIPLY";break;case id:e="ENVMAP_BLENDING_MIX";break;case nd:e="ENVMAP_BLENDING_ADD";break}return e}function h0(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function d0(r,e,t,i){const n=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=a0(t),c=o0(t),d=l0(t),h=c0(t),u=h0(t),f=Jg(t),g=Qg(s),y=n.createProgram();let m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Os).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Os).join(`
`),p.length>0&&(p+=`
`)):(m=[bc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),p=[bc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vn?"#define TONE_MAPPING":"",t.toneMapping!==vn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==vn?Yg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),Zg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),a=No(a),a=vc(a,t),a=Mc(a,t),o=No(o),o=vc(o,t),o=Mc(o,t),a=wc(a),o=wc(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=_+m+a,v=_+p+o,x=gc(n,n.VERTEX_SHADER,M),E=gc(n,n.FRAGMENT_SHADER,v);n.attachShader(y,x),n.attachShader(y,E),t.index0AttributeName!==void 0?n.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(y,0,"position"),n.linkProgram(y);function R(P){if(r.debug.checkShaderErrors){const k=n.getProgramInfoLog(y).trim(),N=n.getShaderInfoLog(x).trim(),z=n.getShaderInfoLog(E).trim();let H=!0,U=!0;if(n.getProgramParameter(y,n.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,y,x,E);else{const $=_c(n,x,"vertex"),W=_c(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(y,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+$+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||z==="")&&(U=!1);U&&(P.diagnostics={runnable:H,programLog:k,vertexShader:{log:N,prefix:m},fragmentShader:{log:z,prefix:p}})}n.deleteShader(x),n.deleteShader(E),S=new Gr(n,y),b=e0(n,y)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(y,Xg)),w},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qg++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=x,this.fragmentShader=E,this}let u0=0;class f0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new p0(e),t.set(e,i)),i}}class p0{constructor(e){this.id=u0++,this.code=e,this.usedTimes=0}}function m0(r,e,t,i,n,s,a){const o=new ch,l=new f0,c=new Set,d=[],h=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,w,P,k,N){const z=k.fog,H=N.geometry,U=b.isMeshStandardMaterial?k.environment:null,$=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),W=$&&$.mapping===Yr?$.image.height:null,ie=g[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const ne=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,de=ne!==void 0?ne.length:0;let be=0;H.morphAttributes.position!==void 0&&(be=1),H.morphAttributes.normal!==void 0&&(be=2),H.morphAttributes.color!==void 0&&(be=3);let Ae,q,ee,le;if(ie){const dt=ki[ie];Ae=dt.vertexShader,q=dt.fragmentShader}else Ae=b.vertexShader,q=b.fragmentShader,l.update(b),ee=l.getVertexShaderID(b),le=l.getFragmentShaderID(b);const se=r.getRenderTarget(),Me=r.state.buffers.depth.getReversed(),Se=N.isInstancedMesh===!0,Re=N.isBatchedMesh===!0,He=!!b.map,Le=!!b.matcap,st=!!$,I=!!b.aoMap,Ct=!!b.lightMap,Qe=!!b.bumpMap,et=!!b.normalMap,ke=!!b.displacementMap,_t=!!b.emissiveMap,De=!!b.metalnessMap,L=!!b.roughnessMap,T=b.anisotropy>0,G=b.clearcoat>0,J=b.dispersion>0,Q=b.iridescence>0,Y=b.sheen>0,Pe=b.transmission>0,ue=T&&!!b.anisotropyMap,we=G&&!!b.clearcoatMap,rt=G&&!!b.clearcoatNormalMap,ae=G&&!!b.clearcoatRoughnessMap,_e=Q&&!!b.iridescenceMap,Ne=Q&&!!b.iridescenceThicknessMap,Oe=Y&&!!b.sheenColorMap,ve=Y&&!!b.sheenRoughnessMap,tt=!!b.specularMap,je=!!b.specularColorMap,ht=!!b.specularIntensityMap,F=Pe&&!!b.transmissionMap,ce=Pe&&!!b.thicknessMap,K=!!b.gradientMap,Z=!!b.alphaMap,pe=b.alphaTest>0,fe=!!b.alphaHash,We=!!b.extensions;let Et=vn;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Et=r.toneMapping);const Dt={shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:Ae,fragmentShader:q,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:le,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Re,batchingColor:Re&&N._colorsTexture!==null,instancing:Se,instancingColor:Se&&N.instanceColor!==null,instancingMorph:Se&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:se===null?r.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:qt,alphaToCoverage:!!b.alphaToCoverage,map:He,matcap:Le,envMap:st,envMapMode:st&&$.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:Ct,bumpMap:Qe,normalMap:et,displacementMap:u&&ke,emissiveMap:_t,normalMapObjectSpace:et&&b.normalMapType===md,normalMapTangentSpace:et&&b.normalMapType===sh,metalnessMap:De,roughnessMap:L,anisotropy:T,anisotropyMap:ue,clearcoat:G,clearcoatMap:we,clearcoatNormalMap:rt,clearcoatRoughnessMap:ae,dispersion:J,iridescence:Q,iridescenceMap:_e,iridescenceThicknessMap:Ne,sheen:Y,sheenColorMap:Oe,sheenRoughnessMap:ve,specularMap:tt,specularColorMap:je,specularIntensityMap:ht,transmission:Pe,transmissionMap:F,thicknessMap:ce,gradientMap:K,opaque:b.transparent===!1&&b.blending===ls&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:pe,alphaHash:fe,combine:b.combine,mapUv:He&&y(b.map.channel),aoMapUv:I&&y(b.aoMap.channel),lightMapUv:Ct&&y(b.lightMap.channel),bumpMapUv:Qe&&y(b.bumpMap.channel),normalMapUv:et&&y(b.normalMap.channel),displacementMapUv:ke&&y(b.displacementMap.channel),emissiveMapUv:_t&&y(b.emissiveMap.channel),metalnessMapUv:De&&y(b.metalnessMap.channel),roughnessMapUv:L&&y(b.roughnessMap.channel),anisotropyMapUv:ue&&y(b.anisotropyMap.channel),clearcoatMapUv:we&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:rt&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:ve&&y(b.sheenRoughnessMap.channel),specularMapUv:tt&&y(b.specularMap.channel),specularColorMapUv:je&&y(b.specularColorMap.channel),specularIntensityMapUv:ht&&y(b.specularIntensityMap.channel),transmissionMapUv:F&&y(b.transmissionMap.channel),thicknessMapUv:ce&&y(b.thicknessMap.channel),alphaMapUv:Z&&y(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(et||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(He||Z),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Me,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:be,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Et,decodeVideoTexture:He&&b.map.isVideoTexture===!0&&at.getTransfer(b.map.colorSpace)===wt,decodeVideoTextureEmissive:_t&&b.emissiveMap.isVideoTexture===!0&&at.getTransfer(b.emissiveMap.colorSpace)===wt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Rt,flipSided:b.side===Qt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:We&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&b.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function p(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)w.push(P),w.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(w,b),M(w,b),w.push(r.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function M(b,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){const w=g[b.type];let P;if(w){const k=ki[w];P=Kr.clone(k.uniforms)}else P=b.uniforms;return P}function x(b,w){let P;for(let k=0,N=d.length;k<N;k++){const z=d[k];if(z.cacheKey===w){P=z,++P.usedTimes;break}}return P===void 0&&(P=new d0(r,w,b,s),d.push(P)),P}function E(b){if(--b.usedTimes===0){const w=d.indexOf(b);d[w]=d[d.length-1],d.pop(),b.destroy()}}function R(b){l.remove(b)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:x,releaseProgram:E,releaseShaderCache:R,programs:d,dispose:S}}function g0(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function y0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function xc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Sc(){const r=[];let e=0;const t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(h,u,f,g,y,m){let p=r[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},r[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=y,p.group=m),e++,p}function o(h,u,f,g,y,m){const p=a(h,u,f,g,y,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):t.push(p)}function l(h,u,f,g,y,m){const p=a(h,u,f,g,y,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):t.unshift(p)}function c(h,u){t.length>1&&t.sort(h||y0),i.length>1&&i.sort(u||xc),n.length>1&&n.sort(u||xc)}function d(){for(let h=e,u=r.length;h<u;h++){const f=r[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:d,sort:c}}function _0(){let r=new WeakMap;function e(i,n){const s=r.get(i);let a;return s===void 0?(a=new Sc,r.set(i,[a])):n>=s.length?(a=new Sc,s.push(a)):a=s[n],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function v0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new ye};break;case"SpotLight":t={position:new C,direction:new C,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new C,halfWidth:new C,halfHeight:new C};break}return r[e.id]=t,t}}}function M0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let w0=0;function b0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function x0(r){const e=new v0,t=M0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);const n=new C,s=new ze,a=new ze;function o(c){let d=0,h=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,_=0,M=0,v=0,x=0,E=0,R=0;c.sort(b0);for(let b=0,w=c.length;b<w;b++){const P=c[b],k=P.color,N=P.intensity,z=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=k.r*N,h+=k.g*N,u+=k.b*N;else if(P.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(P.sh.coefficients[U],N);R++}else if(P.isDirectionalLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,W=t.get(P);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=P.shadow.matrix,_++}i.directional[f]=U,f++}else if(P.isSpotLight){const U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(k).multiplyScalar(N),U.distance=z,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,i.spot[y]=U;const $=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,$.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[y]=$.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,i.spotShadow[y]=W,i.spotShadowMap[y]=H,v++}y++}else if(P.isRectAreaLight){const U=e.get(P);U.color.copy(k).multiplyScalar(N),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=U,m++}else if(P.isPointLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const $=P.shadow,W=t.get(P);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=U,g++}else if(P.isHemisphereLight){const U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(N),U.groundColor.copy(P.groundColor).multiplyScalar(N),i.hemi[p]=U,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const S=i.hash;(S.directionalLength!==f||S.pointLength!==g||S.spotLength!==y||S.rectAreaLength!==m||S.hemiLength!==p||S.numDirectionalShadows!==_||S.numPointShadows!==M||S.numSpotShadows!==v||S.numSpotMaps!==x||S.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+x-E,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,S.directionalLength=f,S.pointLength=g,S.spotLength=y,S.rectAreaLength=m,S.hemiLength=p,S.numDirectionalShadows=_,S.numPointShadows=M,S.numSpotShadows=v,S.numSpotMaps=x,S.numLightProbes=R,i.version=w0++)}function l(c,d){let h=0,u=0,f=0,g=0,y=0;const m=d.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const M=c[p];if(M.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),h++}else if(M.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const v=i.hemi[y];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function Tc(r){const e=new x0(r),t=[],i=[];function n(d){c.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function S0(r){let e=new WeakMap;function t(n,s=0){const a=e.get(n);let o;return a===void 0?(o=new Tc(r),e.set(n,[o])):s>=a.length?(o=new Tc(r),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const T0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E0=`uniform sampler2D shadow_pass;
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
}`;function A0(r,e,t){let i=new Jo;const n=new Ce,s=new Ce,a=new ft,o=new bu({depthPacking:pd}),l=new xu,c={},d=t.maxTextureSize,h={[tn]:Qt,[Qt]:tn,[Rt]:Rt},u=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:T0,fragmentShader:E0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new xt;g.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new D(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gc;let p=this.type;this.render=function(E,R,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=r.getRenderTarget(),w=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),k=r.state;k.setBlending(Qi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const N=p!==$i&&this.type===$i,z=p===$i&&this.type!==$i;for(let H=0,U=E.length;H<U;H++){const $=E[H],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;n.copy(W.mapSize);const ie=W.getFrameExtents();if(n.multiply(ie),s.copy(W.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(s.x=Math.floor(d/ie.x),n.x=s.x*ie.x,W.mapSize.x=s.x),n.y>d&&(s.y=Math.floor(d/ie.y),n.y=s.y*ie.y,W.mapSize.y=s.y)),W.map===null||N===!0||z===!0){const de=this.type!==$i?{minFilter:si,magFilter:si}:{};W.map!==null&&W.map.dispose(),W.map=new Di(n.x,n.y,de),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const ne=W.getViewportCount();for(let de=0;de<ne;de++){const be=W.getViewport(de);a.set(s.x*be.x,s.y*be.y,s.x*be.z,s.y*be.w),k.viewport(a),W.updateMatrices($,de),i=W.getFrustum(),v(R,S,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===$i&&_(W,S),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(b,w,P)};function _(E,R){const S=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Di(n.x,n.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(R,null,S,u,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(R,null,S,f,y,null)}function M(E,R,S,b){let w=null;const P=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)w=P;else if(w=S.isPointLight===!0?l:o,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const k=w.uuid,N=R.uuid;let z=c[k];z===void 0&&(z={},c[k]=z);let H=z[N];H===void 0&&(H=w.clone(),z[N]=H,R.addEventListener("dispose",x)),w=H}if(w.visible=R.visible,w.wireframe=R.wireframe,b===$i?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:h[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const k=r.properties.get(w);k.light=S}return w}function v(E,R,S,b,w){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===$i)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const N=e.update(E),z=E.material;if(Array.isArray(z)){const H=N.groups;for(let U=0,$=H.length;U<$;U++){const W=H[U],ie=z[W.materialIndex];if(ie&&ie.visible){const ne=M(E,ie,b,w);E.onBeforeShadow(r,E,R,S,N,ne,W),r.renderBufferDirect(S,null,N,ne,E,W),E.onAfterShadow(r,E,R,S,N,ne,W)}}}else if(z.visible){const H=M(E,z,b,w);E.onBeforeShadow(r,E,R,S,N,H,null),r.renderBufferDirect(S,null,N,H,E,null),E.onAfterShadow(r,E,R,S,N,H,null)}}const k=E.children;for(let N=0,z=k.length;N<z;N++)v(k[N],R,S,b,w)}function x(E){E.target.removeEventListener("dispose",x);for(const S in c){const b=c[S],w=E.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const R0={[ja]:Ya,[Za]:eo,[Ja]:to,[us]:Qa,[Ya]:ja,[eo]:Za,[to]:Ja,[Qa]:us};function C0(r,e){function t(){let F=!1;const ce=new ft;let K=null;const Z=new ft(0,0,0,0);return{setMask:function(pe){K!==pe&&!F&&(r.colorMask(pe,pe,pe,pe),K=pe)},setLocked:function(pe){F=pe},setClear:function(pe,fe,We,Et,Dt){Dt===!0&&(pe*=Et,fe*=Et,We*=Et),ce.set(pe,fe,We,Et),Z.equals(ce)===!1&&(r.clearColor(pe,fe,We,Et),Z.copy(ce))},reset:function(){F=!1,K=null,Z.set(-1,0,0,0)}}}function i(){let F=!1,ce=!1,K=null,Z=null,pe=null;return{setReversed:function(fe){if(ce!==fe){const We=e.get("EXT_clip_control");ce?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const Et=pe;pe=null,this.setClear(Et)}ce=fe},getReversed:function(){return ce},setTest:function(fe){fe?se(r.DEPTH_TEST):Me(r.DEPTH_TEST)},setMask:function(fe){K!==fe&&!F&&(r.depthMask(fe),K=fe)},setFunc:function(fe){if(ce&&(fe=R0[fe]),Z!==fe){switch(fe){case ja:r.depthFunc(r.NEVER);break;case Ya:r.depthFunc(r.ALWAYS);break;case Za:r.depthFunc(r.LESS);break;case us:r.depthFunc(r.LEQUAL);break;case Ja:r.depthFunc(r.EQUAL);break;case Qa:r.depthFunc(r.GEQUAL);break;case eo:r.depthFunc(r.GREATER);break;case to:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Z=fe}},setLocked:function(fe){F=fe},setClear:function(fe){pe!==fe&&(ce&&(fe=1-fe),r.clearDepth(fe),pe=fe)},reset:function(){F=!1,K=null,Z=null,pe=null,ce=!1}}}function n(){let F=!1,ce=null,K=null,Z=null,pe=null,fe=null,We=null,Et=null,Dt=null;return{setTest:function(dt){F||(dt?se(r.STENCIL_TEST):Me(r.STENCIL_TEST))},setMask:function(dt){ce!==dt&&!F&&(r.stencilMask(dt),ce=dt)},setFunc:function(dt,Vt,ri){(K!==dt||Z!==Vt||pe!==ri)&&(r.stencilFunc(dt,Vt,ri),K=dt,Z=Vt,pe=ri)},setOp:function(dt,Vt,ri){(fe!==dt||We!==Vt||Et!==ri)&&(r.stencilOp(dt,Vt,ri),fe=dt,We=Vt,Et=ri)},setLocked:function(dt){F=dt},setClear:function(dt){Dt!==dt&&(r.clearStencil(dt),Dt=dt)},reset:function(){F=!1,ce=null,K=null,Z=null,pe=null,fe=null,We=null,Et=null,Dt=null}}}const s=new t,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],g=null,y=!1,m=null,p=null,_=null,M=null,v=null,x=null,E=null,R=new ye(0,0,0),S=0,b=!1,w=null,P=null,k=null,N=null,z=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,$=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=$>=2);let ie=null,ne={};const de=r.getParameter(r.SCISSOR_BOX),be=r.getParameter(r.VIEWPORT),Ae=new ft().fromArray(de),q=new ft().fromArray(be);function ee(F,ce,K,Z){const pe=new Uint8Array(4),fe=r.createTexture();r.bindTexture(F,fe),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let We=0;We<K;We++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ce,0,r.RGBA,1,1,Z,0,r.RGBA,r.UNSIGNED_BYTE,pe):r.texImage2D(ce+We,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,pe);return fe}const le={};le[r.TEXTURE_2D]=ee(r.TEXTURE_2D,r.TEXTURE_2D,1),le[r.TEXTURE_CUBE_MAP]=ee(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[r.TEXTURE_2D_ARRAY]=ee(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),le[r.TEXTURE_3D]=ee(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(r.DEPTH_TEST),a.setFunc(us),Qe(!1),et(cl),se(r.CULL_FACE),I(Qi);function se(F){d[F]!==!0&&(r.enable(F),d[F]=!0)}function Me(F){d[F]!==!1&&(r.disable(F),d[F]=!1)}function Se(F,ce){return h[F]!==ce?(r.bindFramebuffer(F,ce),h[F]=ce,F===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ce),F===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ce),!0):!1}function Re(F,ce){let K=f,Z=!1;if(F){K=u.get(ce),K===void 0&&(K=[],u.set(ce,K));const pe=F.textures;if(K.length!==pe.length||K[0]!==r.COLOR_ATTACHMENT0){for(let fe=0,We=pe.length;fe<We;fe++)K[fe]=r.COLOR_ATTACHMENT0+fe;K.length=pe.length,Z=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,Z=!0);Z&&r.drawBuffers(K)}function He(F){return g!==F?(r.useProgram(F),g=F,!0):!1}const Le={[Pn]:r.FUNC_ADD,[Oh]:r.FUNC_SUBTRACT,[zh]:r.FUNC_REVERSE_SUBTRACT};Le[Hh]=r.MIN,Le[Gh]=r.MAX;const st={[Vh]:r.ZERO,[Wh]:r.ONE,[Xh]:r.SRC_COLOR,[Ka]:r.SRC_ALPHA,[Zh]:r.SRC_ALPHA_SATURATE,[jh]:r.DST_COLOR,[Kh]:r.DST_ALPHA,[qh]:r.ONE_MINUS_SRC_COLOR,[$a]:r.ONE_MINUS_SRC_ALPHA,[Yh]:r.ONE_MINUS_DST_COLOR,[$h]:r.ONE_MINUS_DST_ALPHA,[Jh]:r.CONSTANT_COLOR,[Qh]:r.ONE_MINUS_CONSTANT_COLOR,[ed]:r.CONSTANT_ALPHA,[td]:r.ONE_MINUS_CONSTANT_ALPHA};function I(F,ce,K,Z,pe,fe,We,Et,Dt,dt){if(F===Qi){y===!0&&(Me(r.BLEND),y=!1);return}if(y===!1&&(se(r.BLEND),y=!0),F!==Bh){if(F!==m||dt!==b){if((p!==Pn||v!==Pn)&&(r.blendEquation(r.FUNC_ADD),p=Pn,v=Pn),dt)switch(F){case ls:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Fi:r.blendFunc(r.ONE,r.ONE);break;case hl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case dl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ls:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Fi:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case hl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case dl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,M=null,x=null,E=null,R.set(0,0,0),S=0,m=F,b=dt}return}pe=pe||ce,fe=fe||K,We=We||Z,(ce!==p||pe!==v)&&(r.blendEquationSeparate(Le[ce],Le[pe]),p=ce,v=pe),(K!==_||Z!==M||fe!==x||We!==E)&&(r.blendFuncSeparate(st[K],st[Z],st[fe],st[We]),_=K,M=Z,x=fe,E=We),(Et.equals(R)===!1||Dt!==S)&&(r.blendColor(Et.r,Et.g,Et.b,Dt),R.copy(Et),S=Dt),m=F,b=!1}function Ct(F,ce){F.side===Rt?Me(r.CULL_FACE):se(r.CULL_FACE);let K=F.side===Qt;ce&&(K=!K),Qe(K),F.blending===ls&&F.transparent===!1?I(Qi):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const Z=F.stencilWrite;o.setTest(Z),Z&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),_t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?se(r.SAMPLE_ALPHA_TO_COVERAGE):Me(r.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(F){w!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),w=F)}function et(F){F!==Uh?(se(r.CULL_FACE),F!==P&&(F===cl?r.cullFace(r.BACK):F===Fh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Me(r.CULL_FACE),P=F}function ke(F){F!==k&&(U&&r.lineWidth(F),k=F)}function _t(F,ce,K){F?(se(r.POLYGON_OFFSET_FILL),(N!==ce||z!==K)&&(r.polygonOffset(ce,K),N=ce,z=K)):Me(r.POLYGON_OFFSET_FILL)}function De(F){F?se(r.SCISSOR_TEST):Me(r.SCISSOR_TEST)}function L(F){F===void 0&&(F=r.TEXTURE0+H-1),ie!==F&&(r.activeTexture(F),ie=F)}function T(F,ce,K){K===void 0&&(ie===null?K=r.TEXTURE0+H-1:K=ie);let Z=ne[K];Z===void 0&&(Z={type:void 0,texture:void 0},ne[K]=Z),(Z.type!==F||Z.texture!==ce)&&(ie!==K&&(r.activeTexture(K),ie=K),r.bindTexture(F,ce||le[F]),Z.type=F,Z.texture=ce)}function G(){const F=ne[ie];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{r.compressedTexImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{r.compressedTexImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{r.texSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{r.texSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{r.texStorage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{r.texStorage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{r.texImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(){try{r.texImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(F){Ae.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Ae.copy(F))}function ve(F){q.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),q.copy(F))}function tt(F,ce){let K=c.get(ce);K===void 0&&(K=new WeakMap,c.set(ce,K));let Z=K.get(F);Z===void 0&&(Z=r.getUniformBlockIndex(ce,F.name),K.set(F,Z))}function je(F,ce){const Z=c.get(ce).get(F);l.get(ce)!==Z&&(r.uniformBlockBinding(ce,Z,F.__bindingPointIndex),l.set(ce,Z))}function ht(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),d={},ie=null,ne={},h={},u=new WeakMap,f=[],g=null,y=!1,m=null,p=null,_=null,M=null,v=null,x=null,E=null,R=new ye(0,0,0),S=0,b=!1,w=null,P=null,k=null,N=null,z=null,Ae.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:se,disable:Me,bindFramebuffer:Se,drawBuffers:Re,useProgram:He,setBlending:I,setMaterial:Ct,setFlipSided:Qe,setCullFace:et,setLineWidth:ke,setPolygonOffset:_t,setScissorTest:De,activeTexture:L,bindTexture:T,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:_e,texImage3D:Ne,updateUBOMapping:tt,uniformBlockBinding:je,texStorage2D:rt,texStorage3D:ae,texSubImage2D:Y,texSubImage3D:Pe,compressedTexSubImage2D:ue,compressedTexSubImage3D:we,scissor:Oe,viewport:ve,reset:ht}}function P0(r,e,t,i,n,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return f?new OffscreenCanvas(L,T):$s("canvas")}function y(L,T,G){let J=1;const Q=De(L);if((Q.width>G||Q.height>G)&&(J=G/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Y=Math.floor(J*Q.width),Pe=Math.floor(J*Q.height);h===void 0&&(h=g(Y,Pe));const ue=T?g(Y,Pe):h;return ue.width=Y,ue.height=Pe,ue.getContext("2d").drawImage(L,0,0,Y,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Pe+")."),ue}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){r.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(L,T,G,J,Q=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Y=T;if(T===r.RED&&(G===r.FLOAT&&(Y=r.R32F),G===r.HALF_FLOAT&&(Y=r.R16F),G===r.UNSIGNED_BYTE&&(Y=r.R8)),T===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.R8UI),G===r.UNSIGNED_SHORT&&(Y=r.R16UI),G===r.UNSIGNED_INT&&(Y=r.R32UI),G===r.BYTE&&(Y=r.R8I),G===r.SHORT&&(Y=r.R16I),G===r.INT&&(Y=r.R32I)),T===r.RG&&(G===r.FLOAT&&(Y=r.RG32F),G===r.HALF_FLOAT&&(Y=r.RG16F),G===r.UNSIGNED_BYTE&&(Y=r.RG8)),T===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.RG8UI),G===r.UNSIGNED_SHORT&&(Y=r.RG16UI),G===r.UNSIGNED_INT&&(Y=r.RG32UI),G===r.BYTE&&(Y=r.RG8I),G===r.SHORT&&(Y=r.RG16I),G===r.INT&&(Y=r.RG32I)),T===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),G===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),G===r.UNSIGNED_INT&&(Y=r.RGB32UI),G===r.BYTE&&(Y=r.RGB8I),G===r.SHORT&&(Y=r.RGB16I),G===r.INT&&(Y=r.RGB32I)),T===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),G===r.UNSIGNED_INT&&(Y=r.RGBA32UI),G===r.BYTE&&(Y=r.RGBA8I),G===r.SHORT&&(Y=r.RGBA16I),G===r.INT&&(Y=r.RGBA32I)),T===r.RGB&&G===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),T===r.RGBA){const Pe=Q?Xr:at.getTransfer(J);G===r.FLOAT&&(Y=r.RGBA32F),G===r.HALF_FLOAT&&(Y=r.RGBA16F),G===r.UNSIGNED_BYTE&&(Y=Pe===wt?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(L,T){let G;return L?T===null||T===kn||T===ms?G=r.DEPTH24_STENCIL8:T===hi?G=r.DEPTH32F_STENCIL8:T===Xs&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===kn||T===ms?G=r.DEPTH_COMPONENT24:T===hi?G=r.DEPTH_COMPONENT32F:T===Xs&&(G=r.DEPTH_COMPONENT16),G}function x(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==si&&L.minFilter!==Ht?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function E(L){const T=L.target;T.removeEventListener("dispose",E),S(T),T.isVideoTexture&&d.delete(T)}function R(L){const T=L.target;T.removeEventListener("dispose",R),w(T)}function S(L){const T=i.get(L);if(T.__webglInit===void 0)return;const G=L.source,J=u.get(G);if(J){const Q=J[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(L),Object.keys(J).length===0&&u.delete(G)}i.remove(L)}function b(L){const T=i.get(L);r.deleteTexture(T.__webglTexture);const G=L.source,J=u.get(G);delete J[T.__cacheKey],a.memory.textures--}function w(L){const T=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let Q=0;Q<T.__webglFramebuffer[J].length;Q++)r.deleteFramebuffer(T.__webglFramebuffer[J][Q]);else r.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)r.deleteFramebuffer(T.__webglFramebuffer[J]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=L.textures;for(let J=0,Q=G.length;J<Q;J++){const Y=i.get(G[J]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(G[J])}i.remove(L)}let P=0;function k(){P=0}function N(){const L=P;return L>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+n.maxTextures),P+=1,L}function z(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function H(L,T){const G=i.get(L);if(L.isVideoTexture&&ke(L),L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){const J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,L,T);return}}t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+T)}function U(L,T){const G=i.get(L);if(L.version>0&&G.__version!==L.version){q(G,L,T);return}t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+T)}function $(L,T){const G=i.get(L);if(L.version>0&&G.__version!==L.version){q(G,L,T);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+T)}function W(L,T){const G=i.get(L);if(L.version>0&&G.__version!==L.version){ee(G,L,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+T)}const ie={[Ge]:r.REPEAT,[Ni]:r.CLAMP_TO_EDGE,[Wr]:r.MIRRORED_REPEAT},ne={[si]:r.NEAREST,[Kc]:r.NEAREST_MIPMAP_NEAREST,[Bs]:r.NEAREST_MIPMAP_LINEAR,[Ht]:r.LINEAR,[Ur]:r.LINEAR_MIPMAP_NEAREST,[Ui]:r.LINEAR_MIPMAP_LINEAR},de={[gd]:r.NEVER,[bd]:r.ALWAYS,[yd]:r.LESS,[rh]:r.LEQUAL,[_d]:r.EQUAL,[wd]:r.GEQUAL,[vd]:r.GREATER,[Md]:r.NOTEQUAL};function be(L,T){if(T.type===hi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ht||T.magFilter===Ur||T.magFilter===Bs||T.magFilter===Ui||T.minFilter===Ht||T.minFilter===Ur||T.minFilter===Bs||T.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,ie[T.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,ie[T.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,ie[T.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,ne[T.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,ne[T.minFilter]),T.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,de[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===si||T.minFilter!==Bs&&T.minFilter!==Ui||T.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ae(L,T){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",E));const J=T.source;let Q=u.get(J);Q===void 0&&(Q={},u.set(J,Q));const Y=z(T);if(Y!==L.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[Y].usedTimes++;const Pe=Q[L.__cacheKey];Pe!==void 0&&(Q[L.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(T)),L.__cacheKey=Y,L.__webglTexture=Q[Y].texture}return G}function q(L,T,G){let J=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=r.TEXTURE_3D);const Q=Ae(L,T),Y=T.source;t.bindTexture(J,L.__webglTexture,r.TEXTURE0+G);const Pe=i.get(Y);if(Y.version!==Pe.__version||Q===!0){t.activeTexture(r.TEXTURE0+G);const ue=at.getPrimaries(at.workingColorSpace),we=T.colorSpace===Zt?null:at.getPrimaries(T.colorSpace),rt=T.colorSpace===Zt||ue===we?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ae=y(T.image,!1,n.maxTextureSize);ae=_t(T,ae);const _e=s.convert(T.format,T.colorSpace),Ne=s.convert(T.type);let Oe=M(T.internalFormat,_e,Ne,T.colorSpace,T.isVideoTexture);be(J,T);let ve;const tt=T.mipmaps,je=T.isVideoTexture!==!0,ht=Pe.__version===void 0||Q===!0,F=Y.dataReady,ce=x(T,ae);if(T.isDepthTexture)Oe=v(T.format===gs,T.type),ht&&(je?t.texStorage2D(r.TEXTURE_2D,1,Oe,ae.width,ae.height):t.texImage2D(r.TEXTURE_2D,0,Oe,ae.width,ae.height,0,_e,Ne,null));else if(T.isDataTexture)if(tt.length>0){je&&ht&&t.texStorage2D(r.TEXTURE_2D,ce,Oe,tt[0].width,tt[0].height);for(let K=0,Z=tt.length;K<Z;K++)ve=tt[K],je?F&&t.texSubImage2D(r.TEXTURE_2D,K,0,0,ve.width,ve.height,_e,Ne,ve.data):t.texImage2D(r.TEXTURE_2D,K,Oe,ve.width,ve.height,0,_e,Ne,ve.data);T.generateMipmaps=!1}else je?(ht&&t.texStorage2D(r.TEXTURE_2D,ce,Oe,ae.width,ae.height),F&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ae.width,ae.height,_e,Ne,ae.data)):t.texImage2D(r.TEXTURE_2D,0,Oe,ae.width,ae.height,0,_e,Ne,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){je&&ht&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ce,Oe,tt[0].width,tt[0].height,ae.depth);for(let K=0,Z=tt.length;K<Z;K++)if(ve=tt[K],T.format!==bi)if(_e!==null)if(je){if(F)if(T.layerUpdates.size>0){const pe=ic(ve.width,ve.height,T.format,T.type);for(const fe of T.layerUpdates){const We=ve.data.subarray(fe*pe/ve.data.BYTES_PER_ELEMENT,(fe+1)*pe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,fe,ve.width,ve.height,1,_e,We)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,ve.width,ve.height,ae.depth,_e,ve.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,K,Oe,ve.width,ve.height,ae.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?F&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,ve.width,ve.height,ae.depth,_e,Ne,ve.data):t.texImage3D(r.TEXTURE_2D_ARRAY,K,Oe,ve.width,ve.height,ae.depth,0,_e,Ne,ve.data)}else{je&&ht&&t.texStorage2D(r.TEXTURE_2D,ce,Oe,tt[0].width,tt[0].height);for(let K=0,Z=tt.length;K<Z;K++)ve=tt[K],T.format!==bi?_e!==null?je?F&&t.compressedTexSubImage2D(r.TEXTURE_2D,K,0,0,ve.width,ve.height,_e,ve.data):t.compressedTexImage2D(r.TEXTURE_2D,K,Oe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?F&&t.texSubImage2D(r.TEXTURE_2D,K,0,0,ve.width,ve.height,_e,Ne,ve.data):t.texImage2D(r.TEXTURE_2D,K,Oe,ve.width,ve.height,0,_e,Ne,ve.data)}else if(T.isDataArrayTexture)if(je){if(ht&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ce,Oe,ae.width,ae.height,ae.depth),F)if(T.layerUpdates.size>0){const K=ic(ae.width,ae.height,T.format,T.type);for(const Z of T.layerUpdates){const pe=ae.data.subarray(Z*K/ae.data.BYTES_PER_ELEMENT,(Z+1)*K/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Z,ae.width,ae.height,1,_e,Ne,pe)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,_e,Ne,ae.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Oe,ae.width,ae.height,ae.depth,0,_e,Ne,ae.data);else if(T.isData3DTexture)je?(ht&&t.texStorage3D(r.TEXTURE_3D,ce,Oe,ae.width,ae.height,ae.depth),F&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,_e,Ne,ae.data)):t.texImage3D(r.TEXTURE_3D,0,Oe,ae.width,ae.height,ae.depth,0,_e,Ne,ae.data);else if(T.isFramebufferTexture){if(ht)if(je)t.texStorage2D(r.TEXTURE_2D,ce,Oe,ae.width,ae.height);else{let K=ae.width,Z=ae.height;for(let pe=0;pe<ce;pe++)t.texImage2D(r.TEXTURE_2D,pe,Oe,K,Z,0,_e,Ne,null),K>>=1,Z>>=1}}else if(tt.length>0){if(je&&ht){const K=De(tt[0]);t.texStorage2D(r.TEXTURE_2D,ce,Oe,K.width,K.height)}for(let K=0,Z=tt.length;K<Z;K++)ve=tt[K],je?F&&t.texSubImage2D(r.TEXTURE_2D,K,0,0,_e,Ne,ve):t.texImage2D(r.TEXTURE_2D,K,Oe,_e,Ne,ve);T.generateMipmaps=!1}else if(je){if(ht){const K=De(ae);t.texStorage2D(r.TEXTURE_2D,ce,Oe,K.width,K.height)}F&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,_e,Ne,ae)}else t.texImage2D(r.TEXTURE_2D,0,Oe,_e,Ne,ae);m(T)&&p(J),Pe.__version=Y.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ee(L,T,G){if(T.image.length!==6)return;const J=Ae(L,T),Q=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+G);const Y=i.get(Q);if(Q.version!==Y.__version||J===!0){t.activeTexture(r.TEXTURE0+G);const Pe=at.getPrimaries(at.workingColorSpace),ue=T.colorSpace===Zt?null:at.getPrimaries(T.colorSpace),we=T.colorSpace===Zt||Pe===ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const rt=T.isCompressedTexture||T.image[0].isCompressedTexture,ae=T.image[0]&&T.image[0].isDataTexture,_e=[];for(let Z=0;Z<6;Z++)!rt&&!ae?_e[Z]=y(T.image[Z],!0,n.maxCubemapSize):_e[Z]=ae?T.image[Z].image:T.image[Z],_e[Z]=_t(T,_e[Z]);const Ne=_e[0],Oe=s.convert(T.format,T.colorSpace),ve=s.convert(T.type),tt=M(T.internalFormat,Oe,ve,T.colorSpace),je=T.isVideoTexture!==!0,ht=Y.__version===void 0||J===!0,F=Q.dataReady;let ce=x(T,Ne);be(r.TEXTURE_CUBE_MAP,T);let K;if(rt){je&&ht&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ce,tt,Ne.width,Ne.height);for(let Z=0;Z<6;Z++){K=_e[Z].mipmaps;for(let pe=0;pe<K.length;pe++){const fe=K[pe];T.format!==bi?Oe!==null?je?F&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,0,0,fe.width,fe.height,Oe,fe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,tt,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,0,0,fe.width,fe.height,Oe,ve,fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,tt,fe.width,fe.height,0,Oe,ve,fe.data)}}}else{if(K=T.mipmaps,je&&ht){K.length>0&&ce++;const Z=De(_e[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ce,tt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ae){je?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,_e[Z].width,_e[Z].height,Oe,ve,_e[Z].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,tt,_e[Z].width,_e[Z].height,0,Oe,ve,_e[Z].data);for(let pe=0;pe<K.length;pe++){const We=K[pe].image[Z].image;je?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,0,0,We.width,We.height,Oe,ve,We.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,tt,We.width,We.height,0,Oe,ve,We.data)}}else{je?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Oe,ve,_e[Z]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,tt,Oe,ve,_e[Z]);for(let pe=0;pe<K.length;pe++){const fe=K[pe];je?F&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,0,0,Oe,ve,fe.image[Z]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,tt,Oe,ve,fe.image[Z])}}}m(T)&&p(r.TEXTURE_CUBE_MAP),Y.__version=Q.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function le(L,T,G,J,Q,Y){const Pe=s.convert(G.format,G.colorSpace),ue=s.convert(G.type),we=M(G.internalFormat,Pe,ue,G.colorSpace),rt=i.get(T),ae=i.get(G);if(ae.__renderTarget=T,!rt.__hasExternalTextures){const _e=Math.max(1,T.width>>Y),Ne=Math.max(1,T.height>>Y);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,we,_e,Ne,T.depth,0,Pe,ue,null):t.texImage2D(Q,Y,we,_e,Ne,0,Pe,ue,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),et(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,J,Q,ae.__webglTexture,0,Qe(T)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,J,Q,ae.__webglTexture,Y),t.bindFramebuffer(r.FRAMEBUFFER,null)}function se(L,T,G){if(r.bindRenderbuffer(r.RENDERBUFFER,L),T.depthBuffer){const J=T.depthTexture,Q=J&&J.isDepthTexture?J.type:null,Y=v(T.stencilBuffer,Q),Pe=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=Qe(T);et(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ue,Y,T.width,T.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,ue,Y,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Y,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Pe,r.RENDERBUFFER,L)}else{const J=T.textures;for(let Q=0;Q<J.length;Q++){const Y=J[Q],Pe=s.convert(Y.format,Y.colorSpace),ue=s.convert(Y.type),we=M(Y.internalFormat,Pe,ue,Y.colorSpace),rt=Qe(T);G&&et(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,we,T.width,T.height):et(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt,we,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,we,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Me(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);const Q=J.__webglTexture,Y=Qe(T);if(T.depthTexture.format===cs)et(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(T.depthTexture.format===gs)et(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Se(L){const T=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=J}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Me(T.__webglFramebuffer,L)}else if(G){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=r.createRenderbuffer(),se(T.__webglDepthbuffer[J],L,!1);else{const Q=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer[J];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),se(T.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,Q)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Re(L,T,G){const J=i.get(L);T!==void 0&&le(J.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&Se(L)}function He(L){const T=L.texture,G=i.get(L),J=i.get(T);L.addEventListener("dispose",R);const Q=L.textures,Y=L.isWebGLCubeRenderTarget===!0,Pe=Q.length>1;if(Pe||(J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture()),J.__version=T.version,a.memory.textures++),Y){G.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[ue]=[];for(let we=0;we<T.mipmaps.length;we++)G.__webglFramebuffer[ue][we]=r.createFramebuffer()}else G.__webglFramebuffer[ue]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)G.__webglFramebuffer[ue]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(Pe)for(let ue=0,we=Q.length;ue<we;ue++){const rt=i.get(Q[ue]);rt.__webglTexture===void 0&&(rt.__webglTexture=r.createTexture(),a.memory.textures++)}if(L.samples>0&&et(L)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ue=0;ue<Q.length;ue++){const we=Q[ue];G.__webglColorRenderbuffer[ue]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[ue]);const rt=s.convert(we.format,we.colorSpace),ae=s.convert(we.type),_e=M(we.internalFormat,rt,ae,we.colorSpace,L.isXRRenderTarget===!0),Ne=Qe(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ne,_e,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,G.__webglColorRenderbuffer[ue])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),se(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),be(r.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)le(G.__webglFramebuffer[ue][we],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we);else le(G.__webglFramebuffer[ue],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(T)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ue=0,we=Q.length;ue<we;ue++){const rt=Q[ue],ae=i.get(rt);t.bindTexture(r.TEXTURE_2D,ae.__webglTexture),be(r.TEXTURE_2D,rt),le(G.__webglFramebuffer,L,rt,r.COLOR_ATTACHMENT0+ue,r.TEXTURE_2D,0),m(rt)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let ue=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),be(ue,T),T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)le(G.__webglFramebuffer[we],L,T,r.COLOR_ATTACHMENT0,ue,we);else le(G.__webglFramebuffer,L,T,r.COLOR_ATTACHMENT0,ue,0);m(T)&&p(ue),t.unbindTexture()}L.depthBuffer&&Se(L)}function Le(L){const T=L.textures;for(let G=0,J=T.length;G<J;G++){const Q=T[G];if(m(Q)){const Y=_(L),Pe=i.get(Q).__webglTexture;t.bindTexture(Y,Pe),p(Y),t.unbindTexture()}}}const st=[],I=[];function Ct(L){if(L.samples>0){if(et(L)===!1){const T=L.textures,G=L.width,J=L.height;let Q=r.COLOR_BUFFER_BIT;const Y=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pe=i.get(L),ue=T.length>1;if(ue)for(let we=0;we<T.length;we++)t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let we=0;we<T.length;we++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),ue){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);const rt=i.get(T[we]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,rt,0)}r.blitFramebuffer(0,0,G,J,0,0,G,J,Q,r.NEAREST),l===!0&&(st.length=0,I.length=0,st.push(r.COLOR_ATTACHMENT0+we),L.depthBuffer&&L.resolveDepthBuffer===!1&&(st.push(Y),I.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ue)for(let we=0;we<T.length;we++){t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);const rt=i.get(T[we]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.TEXTURE_2D,rt,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const T=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Qe(L){return Math.min(n.maxSamples,L.samples)}function et(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(L){const T=a.render.frame;d.get(L)!==T&&(d.set(L,T),L.update())}function _t(L,T){const G=L.colorSpace,J=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==qt&&G!==Zt&&(at.getTransfer(G)===wt?(J!==bi||Q!==nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function De(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=k,this.setTexture2D=H,this.setTexture2DArray=U,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=Re,this.setupRenderTarget=He,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=le,this.useMultisampledRTT=et}function L0(r,e){function t(i,n=Zt){let s;const a=at.getTransfer(n);if(i===nn)return r.UNSIGNED_BYTE;if(i===Ho)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Go)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Yc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===$c)return r.BYTE;if(i===jc)return r.SHORT;if(i===Xs)return r.UNSIGNED_SHORT;if(i===zo)return r.INT;if(i===kn)return r.UNSIGNED_INT;if(i===hi)return r.FLOAT;if(i===yi)return r.HALF_FLOAT;if(i===Zc)return r.ALPHA;if(i===Jc)return r.RGB;if(i===bi)return r.RGBA;if(i===Qc)return r.LUMINANCE;if(i===eh)return r.LUMINANCE_ALPHA;if(i===cs)return r.DEPTH_COMPONENT;if(i===gs)return r.DEPTH_STENCIL;if(i===Vo)return r.RED;if(i===Wo)return r.RED_INTEGER;if(i===th)return r.RG;if(i===Xo)return r.RG_INTEGER;if(i===qo)return r.RGBA_INTEGER;if(i===Fr||i===Br||i===Or||i===zr)if(a===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Br)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Or)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===no||i===so||i===ro||i===ao)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===no)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===so)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ro)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ao)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oo||i===lo||i===co)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===oo||i===lo)return a===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===co)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===yo||i===_o||i===vo||i===Mo||i===wo||i===bo||i===xo||i===So)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ho)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uo)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fo)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===po)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mo)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===go)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yo)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_o)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vo)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mo)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wo)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bo)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xo)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===So)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hr||i===To||i===Eo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Hr)return a===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===To)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ih||i===Ao||i===Ro||i===Co)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Hr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ao)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ro)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Co)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ms?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}const D0={type:"move"};class Na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new $e;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const I0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k0=`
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

}`;class N0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const n=new Ft,s=e.properties.get(n);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Jt({vertexShader:I0,fragmentShader:k0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new D(new Lt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class U0 extends Nn{constructor(e,t){super();const i=this;let n=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const y=new N0,m=t.getContextAttributes();let p=null,_=null;const M=[],v=[],x=new Ce;let E=null;const R=new ni;R.viewport=new ft;const S=new ni;S.viewport=new ft;const b=[R,S],w=new Xu;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=M[q];return ee===void 0&&(ee=new Na,M[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=M[q];return ee===void 0&&(ee=new Na,M[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=M[q];return ee===void 0&&(ee=new Na,M[q]=ee),ee.getHandSpace()};function N(q){const ee=v.indexOf(q.inputSource);if(ee===-1)return;const le=M[ee];le!==void 0&&(le.update(q.inputSource,q.frame,c||a),le.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){n.removeEventListener("select",N),n.removeEventListener("selectstart",N),n.removeEventListener("selectend",N),n.removeEventListener("squeeze",N),n.removeEventListener("squeezestart",N),n.removeEventListener("squeezeend",N),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",H);for(let q=0;q<M.length;q++){const ee=v[q];ee!==null&&(v[q]=null,M[q].disconnect(ee))}P=null,k=null,y.reset(),e.setRenderTarget(p),f=null,u=null,h=null,n=null,_=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(p=e.getRenderTarget(),n.addEventListener("select",N),n.addEventListener("selectstart",N),n.addEventListener("selectend",N),n.addEventListener("squeeze",N),n.addEventListener("squeezestart",N),n.addEventListener("squeezeend",N),n.addEventListener("end",z),n.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let le=null,se=null,Me=null;m.depth&&(Me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?gs:cs,se=m.stencil?ms:kn);const Se={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};h=new XRWebGLBinding(n,t),u=h.createProjectionLayer(Se),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Di(u.textureWidth,u.textureHeight,{format:bi,type:nn,depthTexture:new _h(u.textureWidth,u.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,le),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Di(f.framebufferWidth,f.framebufferHeight,{format:bi,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Ae.setContext(n),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function H(q){for(let ee=0;ee<q.removed.length;ee++){const le=q.removed[ee],se=v.indexOf(le);se>=0&&(v[se]=null,M[se].disconnect(le))}for(let ee=0;ee<q.added.length;ee++){const le=q.added[ee];let se=v.indexOf(le);if(se===-1){for(let Se=0;Se<M.length;Se++)if(Se>=v.length){v.push(le),se=Se;break}else if(v[Se]===null){v[Se]=le,se=Se;break}if(se===-1)break}const Me=M[se];Me&&Me.connect(le)}}const U=new C,$=new C;function W(q,ee,le){U.setFromMatrixPosition(ee.matrixWorld),$.setFromMatrixPosition(le.matrixWorld);const se=U.distanceTo($),Me=ee.projectionMatrix.elements,Se=le.projectionMatrix.elements,Re=Me[14]/(Me[10]-1),He=Me[14]/(Me[10]+1),Le=(Me[9]+1)/Me[5],st=(Me[9]-1)/Me[5],I=(Me[8]-1)/Me[0],Ct=(Se[8]+1)/Se[0],Qe=Re*I,et=Re*Ct,ke=se/(-I+Ct),_t=ke*-I;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(_t),q.translateZ(ke),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Me[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const De=Re+ke,L=He+ke,T=Qe-_t,G=et+(se-_t),J=Le*He/L*De,Q=st*He/L*De;q.projectionMatrix.makePerspective(T,G,J,Q,De,L),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ie(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let ee=q.near,le=q.far;y.texture!==null&&(y.depthNear>0&&(ee=y.depthNear),y.depthFar>0&&(le=y.depthFar)),w.near=S.near=R.near=ee,w.far=S.far=R.far=le,(P!==w.near||k!==w.far)&&(n.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,k=w.far),R.layers.mask=q.layers.mask|2,S.layers.mask=q.layers.mask|4,w.layers.mask=R.layers.mask|S.layers.mask;const se=q.parent,Me=w.cameras;ie(w,se);for(let Se=0;Se<Me.length;Se++)ie(Me[Se],se);Me.length===2?W(w,R,S):w.projectionMatrix.copy(R.projectionMatrix),ne(q,w,se)};function ne(q,ee,le){le===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(le.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ys*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(w)};let de=null;function be(q,ee){if(d=ee.getViewerPose(c||a),g=ee,d!==null){const le=d.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let se=!1;le.length!==w.cameras.length&&(w.cameras.length=0,se=!0);for(let Se=0;Se<le.length;Se++){const Re=le[Se];let He=null;if(f!==null)He=f.getViewport(Re);else{const st=h.getViewSubImage(u,Re);He=st.viewport,Se===0&&(e.setRenderTargetTextures(_,st.colorTexture,u.ignoreDepthValues?void 0:st.depthStencilTexture),e.setRenderTarget(_))}let Le=b[Se];Le===void 0&&(Le=new ni,Le.layers.enable(Se),Le.viewport=new ft,b[Se]=Le),Le.matrix.fromArray(Re.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Re.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(He.x,He.y,He.width,He.height),Se===0&&(w.matrix.copy(Le.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),se===!0&&w.cameras.push(Le)}const Me=n.enabledFeatures;if(Me&&Me.includes("depth-sensing")){const Se=h.getDepthInformation(le[0]);Se&&Se.isValid&&Se.texture&&y.init(e,Se,n.renderState)}}for(let le=0;le<M.length;le++){const se=v[le],Me=M[le];se!==null&&Me!==void 0&&Me.update(se,ee,c||a)}de&&de(q,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const Ae=new xh;Ae.setAnimationLoop(be),this.setAnimationLoop=function(q){de=q},this.dispose=function(){}}}const An=new xi,F0=new ze;function B0(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,fh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,_,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,An.copy(v),An.x*=-1,An.y*=-1,An.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),m.envMapRotation.value.setFromMatrix4(F0.makeRotationFromEuler(An)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function O0(r,e,t,i){let n={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){const v=M.program;i.uniformBlockBinding(_,v)}function c(_,M){let v=n[_.id];v===void 0&&(g(_),v=d(_),n[_.id]=v,_.addEventListener("dispose",m));const x=M.program;i.updateUBOMapping(_,x);const E=e.render.frame;s[_.id]!==E&&(u(_),s[_.id]=E)}function d(_){const M=h();_.__bindingPointIndex=M;const v=r.createBuffer(),x=_.__size,E=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,x,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,v),v}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const M=n[_.id],v=_.uniforms,x=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let E=0,R=v.length;E<R;E++){const S=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,w=S.length;b<w;b++){const P=S[b];if(f(P,E,b,x)===!0){const k=P.__offset,N=Array.isArray(P.value)?P.value:[P.value];let z=0;for(let H=0;H<N.length;H++){const U=N[H],$=y(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,r.bufferSubData(r.UNIFORM_BUFFER,k+z,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,z),z+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,k,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(_,M,v,x){const E=_.value,R=M+"_"+v;if(x[R]===void 0)return typeof E=="number"||typeof E=="boolean"?x[R]=E:x[R]=E.clone(),!0;{const S=x[R];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return x[R]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function g(_){const M=_.uniforms;let v=0;const x=16;for(let R=0,S=M.length;R<S;R++){const b=Array.isArray(M[R])?M[R]:[M[R]];for(let w=0,P=b.length;w<P;w++){const k=b[w],N=Array.isArray(k.value)?k.value:[k.value];for(let z=0,H=N.length;z<H;z++){const U=N[z],$=y(U),W=v%x,ie=W%$.boundary,ne=W+ie;v+=ie,ne!==0&&x-ne<$.storage&&(v+=x-ne),k.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=$.storage}}}const E=v%x;return E>0&&(v+=x-E),_.__size=v,_.__cache={},this}function y(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){const M=_.target;M.removeEventListener("dispose",m);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),r.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function p(){for(const _ in n)r.deleteBuffer(n[_]);a=[],n={},s={}}return{bind:l,update:c,dispose:p}}class z0{constructor(e={}){const{canvas:t=Od(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,p=null;const _=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=vn,this.toneMappingExposure=1;const v=this;let x=!1,E=0,R=0,S=null,b=-1,w=null;const P=new ft,k=new ft;let N=null;const z=new ye(0);let H=0,U=t.width,$=t.height,W=1,ie=null,ne=null;const de=new ft(0,0,U,$),be=new ft(0,0,U,$);let Ae=!1;const q=new Jo;let ee=!1,le=!1;this.transmissionResolutionScale=1;const se=new ze,Me=new ze,Se=new C,Re=new ft,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Le=!1;function st(){return S===null?W:1}let I=i;function Ct(A,B){return t.getContext(A,B)}try{const A={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oo}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),I===null){const B="webgl2";if(I=Ct(B,A),I===null)throw Ct(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Qe,et,ke,_t,De,L,T,G,J,Q,Y,Pe,ue,we,rt,ae,_e,Ne,Oe,ve,tt,je,ht,F;function ce(){Qe=new jm(I),Qe.init(),je=new L0(I,Qe),et=new Vm(I,Qe,e,je),ke=new C0(I,Qe),et.reverseDepthBuffer&&u&&ke.buffers.depth.setReversed(!0),_t=new Jm(I),De=new g0,L=new P0(I,Qe,ke,De,et,je,_t),T=new Xm(v),G=new $m(v),J=new rf(I),ht=new Hm(I,J),Q=new Ym(I,J,_t,ht),Y=new eg(I,Q,J,_t),Oe=new Qm(I,et,L),ae=new Wm(De),Pe=new m0(v,T,G,Qe,et,ht,ae),ue=new B0(v,De),we=new _0,rt=new S0(Qe),Ne=new zm(v,T,G,ke,Y,f,l),_e=new A0(v,Y,et),F=new O0(I,_t,et,ke),ve=new Gm(I,Qe,_t),tt=new Zm(I,Qe,_t),_t.programs=Pe.programs,v.capabilities=et,v.extensions=Qe,v.properties=De,v.renderLists=we,v.shadowMap=_e,v.state=ke,v.info=_t}ce();const K=new U0(v,I);this.xr=K,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=Qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(U,$,!1))},this.getSize=function(A){return A.set(U,$)},this.setSize=function(A,B,V=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,$=B,t.width=Math.floor(A*W),t.height=Math.floor(B*W),V===!0&&(t.style.width=A+"px",t.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(U*W,$*W).floor()},this.setDrawingBufferSize=function(A,B,V){U=A,$=B,W=V,t.width=Math.floor(A*V),t.height=Math.floor(B*V),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(de)},this.setViewport=function(A,B,V,X){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,B,V,X),ke.viewport(P.copy(de).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(be)},this.setScissor=function(A,B,V,X){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,B,V,X),ke.scissor(k.copy(be).multiplyScalar(W).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(A){ke.setScissorTest(Ae=A)},this.setOpaqueSort=function(A){ie=A},this.setTransparentSort=function(A){ne=A},this.getClearColor=function(A){return A.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(A=!0,B=!0,V=!0){let X=0;if(A){let O=!1;if(S!==null){const re=S.texture.format;O=re===qo||re===Xo||re===Wo}if(O){const re=S.texture.type,me=re===nn||re===kn||re===Xs||re===ms||re===Ho||re===Go,xe=Ne.getClearColor(),Ee=Ne.getClearAlpha(),Xe=xe.r,Ke=xe.g,Ue=xe.b;me?(g[0]=Xe,g[1]=Ke,g[2]=Ue,g[3]=Ee,I.clearBufferuiv(I.COLOR,0,g)):(y[0]=Xe,y[1]=Ke,y[2]=Ue,y[3]=Ee,I.clearBufferiv(I.COLOR,0,y))}else X|=I.COLOR_BUFFER_BIT}B&&(X|=I.DEPTH_BUFFER_BIT),V&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ne.dispose(),we.dispose(),rt.dispose(),De.dispose(),T.dispose(),G.dispose(),Y.dispose(),ht.dispose(),F.dispose(),Pe.dispose(),K.dispose(),K.removeEventListener("sessionstart",Te),K.removeEventListener("sessionend",ge),Ie.stop()};function Z(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const A=_t.autoReset,B=_e.enabled,V=_e.autoUpdate,X=_e.needsUpdate,O=_e.type;ce(),_t.autoReset=A,_e.enabled=B,_e.autoUpdate=V,_e.needsUpdate=X,_e.type=O}function fe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function We(A){const B=A.target;B.removeEventListener("dispose",We),Et(B)}function Et(A){Dt(A),De.remove(A)}function Dt(A){const B=De.get(A).programs;B!==void 0&&(B.forEach(function(V){Pe.releaseProgram(V)}),A.isShaderMaterial&&Pe.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,V,X,O,re){B===null&&(B=He);const me=O.isMesh&&O.matrixWorld.determinant()<0,xe=tr(A,B,V,X,O);ke.setMaterial(X,me);let Ee=V.index,Xe=1;if(X.wireframe===!0){if(Ee=Q.getWireframeAttribute(V),Ee===void 0)return;Xe=2}const Ke=V.drawRange,Ue=V.attributes.position;let lt=Ke.start*Xe,pt=(Ke.start+Ke.count)*Xe;re!==null&&(lt=Math.max(lt,re.start*Xe),pt=Math.min(pt,(re.start+re.count)*Xe)),Ee!==null?(lt=Math.max(lt,0),pt=Math.min(pt,Ee.count)):Ue!=null&&(lt=Math.max(lt,0),pt=Math.min(pt,Ue.count));const It=pt-lt;if(It<0||It===1/0)return;ht.setup(O,X,xe,V,Ee);let Pt,ct=ve;if(Ee!==null&&(Pt=J.get(Ee),ct=tt,ct.setIndex(Pt)),O.isMesh)X.wireframe===!0?(ke.setLineWidth(X.wireframeLinewidth*st()),ct.setMode(I.LINES)):ct.setMode(I.TRIANGLES);else if(O.isLine){let Fe=X.linewidth;Fe===void 0&&(Fe=1),ke.setLineWidth(Fe*st()),O.isLineSegments?ct.setMode(I.LINES):O.isLineLoop?ct.setMode(I.LINE_LOOP):ct.setMode(I.LINE_STRIP)}else O.isPoints?ct.setMode(I.POINTS):O.isSprite&&ct.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ct.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))ct.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Fe=O._multiDrawStarts,Wt=O._multiDrawCounts,mt=O._multiDrawCount,Si=Ee?J.get(Ee).bytesPerElement:1,Fn=De.get(X).currentProgram.getUniforms();for(let ui=0;ui<mt;ui++)Fn.setValue(I,"_gl_DrawID",ui),ct.render(Fe[ui]/Si,Wt[ui])}else if(O.isInstancedMesh)ct.renderInstances(lt,It,O.count);else if(V.isInstancedBufferGeometry){const Fe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Wt=Math.min(V.instanceCount,Fe);ct.renderInstances(lt,It,Wt)}else ct.render(lt,It)};function dt(A,B,V){A.transparent===!0&&A.side===Rt&&A.forceSinglePass===!1?(A.side=Qt,A.needsUpdate=!0,rn(A,B,V),A.side=tn,A.needsUpdate=!0,rn(A,B,V),A.side=Rt):rn(A,B,V)}this.compile=function(A,B,V=null){V===null&&(V=A),p=rt.get(V),p.init(B),M.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==V&&A.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const X=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const re=O.material;if(re)if(Array.isArray(re))for(let me=0;me<re.length;me++){const xe=re[me];dt(xe,V,O),X.add(xe)}else dt(re,V,O),X.add(re)}),M.pop(),p=null,X},this.compileAsync=function(A,B,V=null){const X=this.compile(A,B,V);return new Promise(O=>{function re(){if(X.forEach(function(me){De.get(me).currentProgram.isReady()&&X.delete(me)}),X.size===0){O(A);return}setTimeout(re,10)}Qe.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Vt=null;function ri(A){Vt&&Vt(A)}function Te(){Ie.stop()}function ge(){Ie.start()}const Ie=new xh;Ie.setAnimationLoop(ri),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(A){Vt=A,K.setAnimationLoop(A),A===null?Ie.stop():Ie.start()},K.addEventListener("sessionstart",Te),K.addEventListener("sessionend",ge),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,B,S),p=rt.get(A,M.length),p.init(B),M.push(p),Me.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q.setFromProjectionMatrix(Me),le=this.localClippingEnabled,ee=ae.init(this.clippingPlanes,le),m=we.get(A,_.length),m.init(),_.push(m),K.enabled===!0&&K.isPresenting===!0){const re=v.xr.getDepthSensingMesh();re!==null&&ut(re,B,-1/0,v.sortObjects)}ut(A,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ie,ne),Le=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Le&&Ne.addToRenderList(m,A),this.info.render.frame++,ee===!0&&ae.beginShadows();const V=p.state.shadowsArray;_e.render(V,A,B),ee===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,O=m.transmissive;if(p.setupLights(),B.isArrayCamera){const re=B.cameras;if(O.length>0)for(let me=0,xe=re.length;me<xe;me++){const Ee=re[me];Kt(X,O,A,Ee)}Le&&Ne.render(A);for(let me=0,xe=re.length;me<xe;me++){const Ee=re[me];ot(m,A,Ee,Ee.viewport)}}else O.length>0&&Kt(X,O,A,B),Le&&Ne.render(A),ot(m,A,B);S!==null&&R===0&&(L.updateMultisampleRenderTarget(S),L.updateRenderTargetMipmap(S)),A.isScene===!0&&A.onAfterRender(v,A,B),ht.resetDefaultState(),b=-1,w=null,M.pop(),M.length>0?(p=M[M.length-1],ee===!0&&ae.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ut(A,B,V,X){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||q.intersectsSprite(A)){X&&Re.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Me);const me=Y.update(A),xe=A.material;xe.visible&&m.push(A,me,xe,V,Re.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||q.intersectsObject(A))){const me=Y.update(A),xe=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Re.copy(A.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Re.copy(me.boundingSphere.center)),Re.applyMatrix4(A.matrixWorld).applyMatrix4(Me)),Array.isArray(xe)){const Ee=me.groups;for(let Xe=0,Ke=Ee.length;Xe<Ke;Xe++){const Ue=Ee[Xe],lt=xe[Ue.materialIndex];lt&&lt.visible&&m.push(A,me,lt,V,Re.z,Ue)}}else xe.visible&&m.push(A,me,xe,V,Re.z,null)}}const re=A.children;for(let me=0,xe=re.length;me<xe;me++)ut(re[me],B,V,X)}function ot(A,B,V,X){const O=A.opaque,re=A.transmissive,me=A.transparent;p.setupLightsView(V),ee===!0&&ae.setGlobalState(v.clippingPlanes,V),X&&ke.viewport(P.copy(X)),O.length>0&&di(O,B,V),re.length>0&&di(re,B,V),me.length>0&&di(me,B,V),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function Kt(A,B,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Di(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?yi:nn,minFilter:Ui,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const re=p.state.transmissionRenderTarget[X.id],me=X.viewport||P;re.setSize(me.z*v.transmissionResolutionScale,me.w*v.transmissionResolutionScale);const xe=v.getRenderTarget();v.setRenderTarget(re),v.getClearColor(z),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),Le&&Ne.render(V);const Ee=v.toneMapping;v.toneMapping=vn;const Xe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ee===!0&&ae.setGlobalState(v.clippingPlanes,X),di(A,V,X),L.updateMultisampleRenderTarget(re),L.updateRenderTargetMipmap(re),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Ue=0,lt=B.length;Ue<lt;Ue++){const pt=B[Ue],It=pt.object,Pt=pt.geometry,ct=pt.material,Fe=pt.group;if(ct.side===Rt&&It.layers.test(X.layers)){const Wt=ct.side;ct.side=Qt,ct.needsUpdate=!0,Es(It,V,X,Pt,ct,Fe),ct.side=Wt,ct.needsUpdate=!0,Ke=!0}}Ke===!0&&(L.updateMultisampleRenderTarget(re),L.updateRenderTargetMipmap(re))}v.setRenderTarget(xe),v.setClearColor(z,H),Xe!==void 0&&(X.viewport=Xe),v.toneMapping=Ee}function di(A,B,V){const X=B.isScene===!0?B.overrideMaterial:null;for(let O=0,re=A.length;O<re;O++){const me=A[O],xe=me.object,Ee=me.geometry,Xe=X===null?me.material:X,Ke=me.group;xe.layers.test(V.layers)&&Es(xe,B,V,Ee,Xe,Ke)}}function Es(A,B,V,X,O,re){A.onBeforeRender(v,B,V,X,O,re),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(v,B,V,X,A,re),O.transparent===!0&&O.side===Rt&&O.forceSinglePass===!1?(O.side=Qt,O.needsUpdate=!0,v.renderBufferDirect(V,B,X,O,A,re),O.side=tn,O.needsUpdate=!0,v.renderBufferDirect(V,B,X,O,A,re),O.side=Rt):v.renderBufferDirect(V,B,X,O,A,re),A.onAfterRender(v,B,V,X,O,re)}function rn(A,B,V){B.isScene!==!0&&(B=He);const X=De.get(A),O=p.state.lights,re=p.state.shadowsArray,me=O.state.version,xe=Pe.getParameters(A,O.state,re,B,V),Ee=Pe.getProgramCacheKey(xe);let Xe=X.programs;X.environment=A.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(A.isMeshStandardMaterial?G:T).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",We),Xe=new Map,X.programs=Xe);let Ke=Xe.get(Ee);if(Ke!==void 0){if(X.currentProgram===Ke&&X.lightsStateVersion===me)return As(A,xe),Ke}else xe.uniforms=Pe.getUniforms(A),A.onBeforeCompile(xe,v),Ke=Pe.acquireProgram(xe,Ee),Xe.set(Ee,Ke),X.uniforms=xe.uniforms;const Ue=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=ae.uniform),As(A,xe),X.needsLights=ir(A),X.lightsStateVersion=me,X.needsLights&&(Ue.ambientLightColor.value=O.state.ambient,Ue.lightProbe.value=O.state.probe,Ue.directionalLights.value=O.state.directional,Ue.directionalLightShadows.value=O.state.directionalShadow,Ue.spotLights.value=O.state.spot,Ue.spotLightShadows.value=O.state.spotShadow,Ue.rectAreaLights.value=O.state.rectArea,Ue.ltc_1.value=O.state.rectAreaLTC1,Ue.ltc_2.value=O.state.rectAreaLTC2,Ue.pointLights.value=O.state.point,Ue.pointLightShadows.value=O.state.pointShadow,Ue.hemisphereLights.value=O.state.hemi,Ue.directionalShadowMap.value=O.state.directionalShadowMap,Ue.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ue.spotShadowMap.value=O.state.spotShadowMap,Ue.spotLightMatrix.value=O.state.spotLightMatrix,Ue.spotLightMap.value=O.state.spotLightMap,Ue.pointShadowMap.value=O.state.pointShadowMap,Ue.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Ke,X.uniformsList=null,Ke}function Un(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Gr.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function As(A,B){const V=De.get(A);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.batchingColor=B.batchingColor,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.instancingMorph=B.instancingMorph,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function tr(A,B,V,X,O){B.isScene!==!0&&(B=He),L.resetTextureUnits();const re=B.fog,me=X.isMeshStandardMaterial?B.environment:null,xe=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:qt,Ee=(X.isMeshStandardMaterial?G:T).get(X.envMap||me),Xe=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ke=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ue=!!V.morphAttributes.position,lt=!!V.morphAttributes.normal,pt=!!V.morphAttributes.color;let It=vn;X.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(It=v.toneMapping);const Pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ct=Pt!==void 0?Pt.length:0,Fe=De.get(X),Wt=p.state.lights;if(ee===!0&&(le===!0||A!==w)){const ei=A===w&&X.id===b;ae.setState(X,A,ei)}let mt=!1;X.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Wt.state.version||Fe.outputColorSpace!==xe||O.isBatchedMesh&&Fe.batching===!1||!O.isBatchedMesh&&Fe.batching===!0||O.isBatchedMesh&&Fe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Fe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Fe.instancing===!1||!O.isInstancedMesh&&Fe.instancing===!0||O.isSkinnedMesh&&Fe.skinning===!1||!O.isSkinnedMesh&&Fe.skinning===!0||O.isInstancedMesh&&Fe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Fe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Fe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Fe.instancingMorph===!1&&O.morphTexture!==null||Fe.envMap!==Ee||X.fog===!0&&Fe.fog!==re||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ae.numPlanes||Fe.numIntersection!==ae.numIntersection)||Fe.vertexAlphas!==Xe||Fe.vertexTangents!==Ke||Fe.morphTargets!==Ue||Fe.morphNormals!==lt||Fe.morphColors!==pt||Fe.toneMapping!==It||Fe.morphTargetsCount!==ct)&&(mt=!0):(mt=!0,Fe.__version=X.version);let Si=Fe.currentProgram;mt===!0&&(Si=rn(X,B,O));let Fn=!1,ui=!1,Rs=!1;const At=Si.getUniforms(),_i=Fe.uniforms;if(ke.useProgram(Si.program)&&(Fn=!0,ui=!0,Rs=!0),X.id!==b&&(b=X.id,ui=!0),Fn||w!==A){ke.buffers.depth.getReversed()?(se.copy(A.projectionMatrix),Hd(se),Gd(se),At.setValue(I,"projectionMatrix",se)):At.setValue(I,"projectionMatrix",A.projectionMatrix),At.setValue(I,"viewMatrix",A.matrixWorldInverse);const ai=At.map.cameraPosition;ai!==void 0&&ai.setValue(I,Se.setFromMatrixPosition(A.matrixWorld)),et.logarithmicDepthBuffer&&At.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&At.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,ui=!0,Rs=!0)}if(O.isSkinnedMesh){At.setOptional(I,O,"bindMatrix"),At.setOptional(I,O,"bindMatrixInverse");const ei=O.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),At.setValue(I,"boneTexture",ei.boneTexture,L))}O.isBatchedMesh&&(At.setOptional(I,O,"batchingTexture"),At.setValue(I,"batchingTexture",O._matricesTexture,L),At.setOptional(I,O,"batchingIdTexture"),At.setValue(I,"batchingIdTexture",O._indirectTexture,L),At.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&At.setValue(I,"batchingColorTexture",O._colorsTexture,L));const vi=V.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&Oe.update(O,V,Si),(ui||Fe.receiveShadow!==O.receiveShadow)&&(Fe.receiveShadow=O.receiveShadow,At.setValue(I,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(_i.envMap.value=Ee,_i.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(_i.envMapIntensity.value=B.environmentIntensity),ui&&(At.setValue(I,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&ta(_i,Rs),re&&X.fog===!0&&ue.refreshFogUniforms(_i,re),ue.refreshMaterialUniforms(_i,X,W,$,p.state.transmissionRenderTarget[A.id]),Gr.upload(I,Un(Fe),_i,L)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Gr.upload(I,Un(Fe),_i,L),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&At.setValue(I,"center",O.center),At.setValue(I,"modelViewMatrix",O.modelViewMatrix),At.setValue(I,"normalMatrix",O.normalMatrix),At.setValue(I,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const ei=X.uniformsGroups;for(let ai=0,ia=ei.length;ai<ia;ai++){const wn=ei[ai];F.update(wn,Si),F.bind(wn,Si)}}return Si}function ta(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function ir(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(A,B,V){De.get(A.texture).__webglTexture=B,De.get(A.depthTexture).__webglTexture=V;const X=De.get(A);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||Qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,B){const V=De.get(A);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0};const nr=I.createFramebuffer();this.setRenderTarget=function(A,B=0,V=0){S=A,E=B,R=V;let X=!0,O=null,re=!1,me=!1;if(A){const Ee=De.get(A);if(Ee.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Ee.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Ee.__hasExternalTextures)L.rebindTextures(A,De.get(A.texture).__webglTexture,De.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ue=A.depthTexture;if(Ee.__boundDepthTexture!==Ue){if(Ue!==null&&De.has(Ue)&&(A.width!==Ue.image.width||A.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const Xe=A.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(me=!0);const Ke=De.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[B])?O=Ke[B][V]:O=Ke[B],re=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?O=De.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?O=Ke[V]:O=Ke,P.copy(A.viewport),k.copy(A.scissor),N=A.scissorTest}else P.copy(de).multiplyScalar(W).floor(),k.copy(be).multiplyScalar(W).floor(),N=Ae;if(V!==0&&(O=nr),ke.bindFramebuffer(I.FRAMEBUFFER,O)&&X&&ke.drawBuffers(A,O),ke.viewport(P),ke.scissor(k),ke.setScissorTest(N),re){const Ee=De.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ee.__webglTexture,V)}else if(me){const Ee=De.get(A.texture),Xe=B;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.__webglTexture,V,Xe)}else if(A!==null&&V!==0){const Ee=De.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ee.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(A,B,V,X,O,re,me){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(xe=xe[me]),xe){ke.bindFramebuffer(I.FRAMEBUFFER,xe);try{const Ee=A.texture,Xe=Ee.format,Ke=Ee.type;if(!et.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-X&&V>=0&&V<=A.height-O&&I.readPixels(B,V,X,O,je.convert(Xe),je.convert(Ke),re)}finally{const Ee=S!==null?De.get(S).__webglFramebuffer:null;ke.bindFramebuffer(I.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(A,B,V,X,O,re,me){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&me!==void 0&&(xe=xe[me]),xe){const Ee=A.texture,Xe=Ee.format,Ke=Ee.type;if(!et.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=A.width-X&&V>=0&&V<=A.height-O){ke.bindFramebuffer(I.FRAMEBUFFER,xe);const Ue=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ue),I.bufferData(I.PIXEL_PACK_BUFFER,re.byteLength,I.STREAM_READ),I.readPixels(B,V,X,O,je.convert(Xe),je.convert(Ke),0);const lt=S!==null?De.get(S).__webglFramebuffer:null;ke.bindFramebuffer(I.FRAMEBUFFER,lt);const pt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await zd(I,pt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ue),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,re),I.deleteBuffer(Ue),I.deleteSync(pt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,B=null,V=0){A.isTexture!==!0&&(ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,A=arguments[1]);const X=Math.pow(2,-V),O=Math.floor(A.image.width*X),re=Math.floor(A.image.height*X),me=B!==null?B.x:0,xe=B!==null?B.y:0;L.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,me,xe,O,re),ke.unbindTexture()};const sr=I.createFramebuffer(),rr=I.createFramebuffer();this.copyTextureToTexture=function(A,B,V=null,X=null,O=0,re=null){A.isTexture!==!0&&(ss("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1],B=arguments[2],re=arguments[3]||0,V=null),re===null&&(O!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=O,O=0):re=0);let me,xe,Ee,Xe,Ke,Ue,lt,pt,It;const Pt=A.isCompressedTexture?A.mipmaps[re]:A.image;if(V!==null)me=V.max.x-V.min.x,xe=V.max.y-V.min.y,Ee=V.isBox3?V.max.z-V.min.z:1,Xe=V.min.x,Ke=V.min.y,Ue=V.isBox3?V.min.z:0;else{const vi=Math.pow(2,-O);me=Math.floor(Pt.width*vi),xe=Math.floor(Pt.height*vi),A.isDataArrayTexture?Ee=Pt.depth:A.isData3DTexture?Ee=Math.floor(Pt.depth*vi):Ee=1,Xe=0,Ke=0,Ue=0}X!==null?(lt=X.x,pt=X.y,It=X.z):(lt=0,pt=0,It=0);const ct=je.convert(B.format),Fe=je.convert(B.type);let Wt;B.isData3DTexture?(L.setTexture3D(B,0),Wt=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Wt=I.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Wt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const mt=I.getParameter(I.UNPACK_ROW_LENGTH),Si=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Fn=I.getParameter(I.UNPACK_SKIP_PIXELS),ui=I.getParameter(I.UNPACK_SKIP_ROWS),Rs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Pt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Pt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Xe),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ue);const At=A.isDataArrayTexture||A.isData3DTexture,_i=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const vi=De.get(A),ei=De.get(B),ai=De.get(vi.__renderTarget),ia=De.get(ei.__renderTarget);ke.bindFramebuffer(I.READ_FRAMEBUFFER,ai.__webglFramebuffer),ke.bindFramebuffer(I.DRAW_FRAMEBUFFER,ia.__webglFramebuffer);for(let wn=0;wn<Ee;wn++)At&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.get(A).__webglTexture,O,Ue+wn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.get(B).__webglTexture,re,It+wn)),I.blitFramebuffer(Xe,Ke,me,xe,lt,pt,me,xe,I.DEPTH_BUFFER_BIT,I.NEAREST);ke.bindFramebuffer(I.READ_FRAMEBUFFER,null),ke.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||De.has(A)){const vi=De.get(A),ei=De.get(B);ke.bindFramebuffer(I.READ_FRAMEBUFFER,sr),ke.bindFramebuffer(I.DRAW_FRAMEBUFFER,rr);for(let ai=0;ai<Ee;ai++)At?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vi.__webglTexture,O,Ue+ai):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,vi.__webglTexture,O),_i?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ei.__webglTexture,re,It+ai):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ei.__webglTexture,re),O!==0?I.blitFramebuffer(Xe,Ke,me,xe,lt,pt,me,xe,I.COLOR_BUFFER_BIT,I.NEAREST):_i?I.copyTexSubImage3D(Wt,re,lt,pt,It+ai,Xe,Ke,me,xe):I.copyTexSubImage2D(Wt,re,lt,pt,Xe,Ke,me,xe);ke.bindFramebuffer(I.READ_FRAMEBUFFER,null),ke.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else _i?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Wt,re,lt,pt,It,me,xe,Ee,ct,Fe,Pt.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(Wt,re,lt,pt,It,me,xe,Ee,ct,Pt.data):I.texSubImage3D(Wt,re,lt,pt,It,me,xe,Ee,ct,Fe,Pt):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,re,lt,pt,me,xe,ct,Fe,Pt.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,re,lt,pt,Pt.width,Pt.height,ct,Pt.data):I.texSubImage2D(I.TEXTURE_2D,re,lt,pt,me,xe,ct,Fe,Pt);I.pixelStorei(I.UNPACK_ROW_LENGTH,mt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Si),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Fn),I.pixelStorei(I.UNPACK_SKIP_ROWS,ui),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Rs),re===0&&B.generateMipmaps&&I.generateMipmap(Wt),ke.unbindTexture()},this.copyTextureToTexture3D=function(A,B,V=null,X=null,O=0){return A.isTexture!==!0&&(ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,X=arguments[1]||null,A=arguments[2],B=arguments[3],O=arguments[4]||0),ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,B,V,X,O)},this.initRenderTarget=function(A){De.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),ke.unbindTexture()},this.resetState=function(){E=0,R=0,S=null,ke.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const Rh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class er{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const H0=new Qr(-1,1,1,-1,0,1);class G0 extends xt{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}}const V0=new G0;class Ch{constructor(e){this._mesh=new D(V0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,H0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ph extends er{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Kr.clone(e.uniforms),this.material=new Jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ch(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ec extends er{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class W0 extends er{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class X0{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ce);this._width=i.width,this._height=i.height,t=new Di(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ph(Rh),this.copyPass.material.blending=Qi,this.clock=new qu}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ec!==void 0&&(a instanceof Ec?i=!0:a instanceof W0&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class q0 extends er{constructor(e,t,i=null,n=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ye}render(e,t,i){const n=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}}const K0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class bs extends er{constructor(e,t,i,n){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Di(s,a,{type:yi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Di(s,a,{type:yi});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Di(s,a,{type:yi});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=K0;this.highPassUniforms=Kr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Jt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ce(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Rh;this.copyUniforms=Kr.clone(d.uniforms),this.blendMaterial=new Jt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:Fi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ye,this.oldClearAlpha=1,this.basic=new qe,this.fsQuad=new Ch(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new Ce(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=bs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Jt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}bs.BlurDirectionX=new Ce(1,0);bs.BlurDirectionY=new Ce(0,1);const $0=JSON.parse('[{"id":"veyra_w16","name":"Veyra W16 Velocity","brand":"VEYRA","archetype":"hyper_curve","subtitle":"Quad-Turbo W16 AWD","priceCredits":10500,"drivetrain":"AWD","isElectric":false,"massKg":1960,"gears":7,"gearRatios":[3.18,2.26,1.68,1.29,1.06,0.88,0.72],"finalDrive":3.45,"topSpeedKmh":438,"idleRpm":950,"redlineRpm":7100,"maxRpm":7600,"dragCoefficient":0.28,"frontalArea":2.08,"downforceFactor":1.45,"gripMu":1.42,"brakeForceN":29000,"wheelRadius":0.355,"wheelbase":2.71,"trackWidth":1.72,"cgHeight":0.44,"torqueCurve":[{"rpm":950,"torque":780},{"rpm":2000,"torque":1280},{"rpm":3500,"torque":1580},{"rpm":5500,"torque":1580},{"rpm":6800,"torque":1440},{"rpm":7600,"torque":1140}],"dimensions":{"length":4.8,"width":2.04,"height":1.21},"audioProfile":"v12_scream","defaultColor":"#1759d6","defaultCaliper":"#f2b705","defaultWheelTint":"#1b2028","defaultFinish":"metallic","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R","Exhaust_L2","Exhaust_R2"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":98,"acceleration":96,"handling":90,"braking":94}},{"id":"korsara_v12","name":"Korsara V12 Stradale","brand":"KORSARA","archetype":"wedge_v12","subtitle":"V12 Hybrid Stealth AWD","priceCredits":0,"drivetrain":"AWD","isElectric":false,"massKg":1765,"gears":8,"gearRatios":[3.52,2.48,1.88,1.48,1.2,0.99,0.84,0.72],"finalDrive":3.55,"topSpeedKmh":368,"idleRpm":1150,"redlineRpm":9250,"maxRpm":9800,"dragCoefficient":0.25,"frontalArea":2.02,"downforceFactor":1.64,"gripMu":1.46,"brakeForceN":28400,"wheelRadius":0.35,"wheelbase":2.78,"trackWidth":1.72,"cgHeight":0.41,"torqueCurve":[{"rpm":1150,"torque":490},{"rpm":3200,"torque":760},{"rpm":5500,"torque":920},{"rpm":7200,"torque":990},{"rpm":8500,"torque":960},{"rpm":9250,"torque":890},{"rpm":9800,"torque":710}],"dimensions":{"length":4.92,"width":2.04,"height":1.16},"audioProfile":"v12_scream","defaultColor":"#ff5a14","defaultCaliper":"#f2b705","defaultWheelTint":"#181a1f","defaultFinish":"pearlescent","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":93,"acceleration":95,"handling":94,"braking":94}},{"id":"kuroha_gt","name":"Kuroha R35 Spec-V","brand":"KUROHA","archetype":"jdm_coupe","subtitle":"Twin-Turbo Street GT AWD","priceCredits":0,"drivetrain":"AWD","isElectric":false,"massKg":1680,"gears":6,"gearRatios":[3.85,2.52,1.82,1.38,1.09,0.86],"finalDrive":3.7,"topSpeedKmh":332,"idleRpm":950,"redlineRpm":7400,"maxRpm":8000,"dragCoefficient":0.27,"frontalArea":2.12,"downforceFactor":1.38,"gripMu":1.48,"brakeForceN":27200,"wheelRadius":0.34,"wheelbase":2.74,"trackWidth":1.66,"cgHeight":0.45,"torqueCurve":[{"rpm":950,"torque":390},{"rpm":2800,"torque":690},{"rpm":4800,"torque":820},{"rpm":6400,"torque":810},{"rpm":8000,"torque":650}],"dimensions":{"length":4.7,"width":1.94,"height":1.34},"audioProfile":"jdm_turbo","defaultColor":"#d92828","defaultCaliper":"#f2b705","defaultWheelTint":"#2c3442","defaultFinish":"metallic","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":86,"acceleration":91,"handling":96,"braking":92}},{"id":"tempesta_v10","name":"Tempesta V10 Corsa","brand":"TEMPESTA","archetype":"track_gt","subtitle":"V10 Track Aero RWD","priceCredits":2500,"drivetrain":"RWD","isElectric":false,"massKg":1345,"gears":7,"gearRatios":[3.7,2.55,1.9,1.48,1.19,0.98,0.82],"finalDrive":3.68,"topSpeedKmh":348,"idleRpm":1300,"redlineRpm":8800,"maxRpm":9400,"dragCoefficient":0.28,"frontalArea":1.96,"downforceFactor":2.22,"gripMu":1.56,"brakeForceN":31000,"wheelRadius":0.34,"wheelbase":2.62,"trackWidth":1.68,"cgHeight":0.39,"torqueCurve":[{"rpm":1300,"torque":380},{"rpm":3200,"torque":550},{"rpm":5500,"torque":710},{"rpm":7200,"torque":765},{"rpm":8400,"torque":740},{"rpm":9400,"torque":590}],"dimensions":{"length":4.56,"width":1.96,"height":1.19},"audioProfile":"track_aero","defaultColor":"#24c45c","defaultCaliper":"#ff6b22","defaultWheelTint":"#18191e","defaultFinish":"metallic","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":90,"acceleration":94,"handling":100,"braking":100}},{"id":"voltara_ev","name":"Voltara Ion-X","brand":"VOLTARA","archetype":"hyper_curve","subtitle":"Quad-Motor Hyper EV AWD","priceCredits":4500,"drivetrain":"AWD","isElectric":true,"massKg":1950,"gears":2,"gearRatios":[1.85,0.96],"finalDrive":4.6,"topSpeedKmh":402,"idleRpm":0,"redlineRpm":16500,"maxRpm":18000,"dragCoefficient":0.22,"frontalArea":2.04,"downforceFactor":1.65,"gripMu":1.48,"brakeForceN":29800,"wheelRadius":0.35,"wheelbase":2.74,"trackWidth":1.7,"cgHeight":0.39,"torqueCurve":[{"rpm":0,"torque":1560},{"rpm":4000,"torque":1520},{"rpm":8000,"torque":1410},{"rpm":12000,"torque":1180},{"rpm":15000,"torque":940},{"rpm":18000,"torque":690}],"dimensions":{"length":4.68,"width":2.05,"height":1.18},"audioProfile":"ev_hyper","defaultColor":"#edf2f7","defaultCaliper":"#00d4ff","defaultWheelTint":"#2c3442","defaultFinish":"pearlescent","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":[],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":96,"acceleration":100,"handling":94,"braking":96}},{"id":"solare_f88","name":"Solare F88 Competizione","brand":"SOLARE","archetype":"wedge_v12","subtitle":"Twin-Turbo V8 Spider GT","priceCredits":6500,"drivetrain":"RWD","isElectric":false,"massKg":1430,"gears":7,"gearRatios":[3.48,2.4,1.8,1.4,1.12,0.92,0.78],"finalDrive":3.6,"topSpeedKmh":362,"idleRpm":1050,"redlineRpm":8400,"maxRpm":9000,"dragCoefficient":0.25,"frontalArea":1.98,"downforceFactor":1.78,"gripMu":1.52,"brakeForceN":29600,"wheelRadius":0.345,"wheelbase":2.66,"trackWidth":1.69,"cgHeight":0.4,"torqueCurve":[{"rpm":1050,"torque":460},{"rpm":3000,"torque":820},{"rpm":5500,"torque":910},{"rpm":7600,"torque":880},{"rpm":9000,"torque":720}],"dimensions":{"length":4.62,"width":1.98,"height":1.19},"audioProfile":"v12_scream","defaultColor":"#d92828","defaultCaliper":"#f2b705","defaultWheelTint":"#9ca5b5","defaultFinish":"pearlescent","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":92,"acceleration":95,"handling":98,"braking":97}},{"id":"bravura_v8","name":"Bravura V8 Apex","brand":"BRAVURA","archetype":"muscle_gt","subtitle":"Supercharged V8 Muscle GT","priceCredits":9000,"drivetrain":"RWD","isElectric":false,"massKg":1620,"gears":6,"gearRatios":[2.98,2.08,1.5,1.16,0.9,0.72],"finalDrive":3.55,"topSpeedKmh":356,"idleRpm":800,"redlineRpm":6800,"maxRpm":7300,"dragCoefficient":0.3,"frontalArea":2.15,"downforceFactor":1.32,"gripMu":1.44,"brakeForceN":28600,"wheelRadius":0.355,"wheelbase":2.72,"trackWidth":1.74,"cgHeight":0.46,"torqueCurve":[{"rpm":800,"torque":690},{"rpm":2600,"torque":980},{"rpm":4600,"torque":1120},{"rpm":6200,"torque":1060},{"rpm":7300,"torque":880}],"dimensions":{"length":4.86,"width":2.02,"height":1.29},"audioProfile":"jdm_turbo","defaultColor":"#f2b705","defaultCaliper":"#ef4444","defaultWheelTint":"#18191e","defaultFinish":"metallic","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R","Exhaust_L2","Exhaust_R2"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":91,"acceleration":97,"handling":88,"braking":92}},{"id":"aetheris_x1","name":"Aetheris X1 Prototype","brand":"AETHERIS","archetype":"track_gt","subtitle":"Endurance Hypercar Hybrid","priceCredits":14000,"drivetrain":"AWD","isElectric":false,"massKg":1180,"gears":8,"gearRatios":[3.5,2.45,1.85,1.46,1.2,0.99,0.83,0.7],"finalDrive":3.55,"topSpeedKmh":456,"idleRpm":1400,"redlineRpm":9600,"maxRpm":10200,"dragCoefficient":0.21,"frontalArea":1.86,"downforceFactor":2.45,"gripMu":1.62,"brakeForceN":33000,"wheelRadius":0.34,"wheelbase":2.75,"trackWidth":1.74,"cgHeight":0.36,"torqueCurve":[{"rpm":1400,"torque":620},{"rpm":4000,"torque":1080},{"rpm":6800,"torque":1320},{"rpm":9000,"torque":1280},{"rpm":10200,"torque":1040}],"dimensions":{"length":4.9,"width":2.08,"height":1.12},"audioProfile":"track_aero","defaultColor":"#15181f","defaultCaliper":"#00d4ff","defaultWheelTint":"#c9a15d","defaultFinish":"matte","glbPath":"","nodes":{"bodyMaterial":"BodyPaint","wheels":{"fl":"Wheel_FL","fr":"Wheel_FR","rl":"Wheel_RL","rr":"Wheel_RR"},"calipers":{"fl":"Caliper_FL","fr":"Caliper_FR","rl":"Caliper_RL","rr":"Caliper_RR"},"steeringWheel":"SteeringWheel","headlights":"Headlights","brakeLights":"BrakeLights","exhaustTips":["Exhaust_L","Exhaust_R"],"cockpitAnchor":"CockpitCamera"},"stats":{"speed":100,"acceleration":100,"handling":100,"braking":100}}]'),Uo=[{id:"first_win",icon:"🏆",titleEn:"First Victory",titleHi:"पहली जीत",descEn:"Finish 1st in any level race.",descHi:"किसी भी लेवल रेस में 1st आएँ।",rewardCredits:1e3},{id:"jumper_60",icon:"🚀",titleEn:"Sky Flyer",titleHi:"हवाई उड़ान",descEn:"Land an air jump over 60 meters.",descHi:"60 मीटर से लंबा हवाई जंप लगाएँ।",rewardCredits:1200},{id:"speed_380",icon:"⚡",titleEn:"Hyper Velocity",titleHi:"हाइपर स्पीड",descEn:"Reach 380 km/h on any highway.",descHi:"किसी भी हाईवे पर 380 km/h की स्पीड छुएँ।",rewardCredits:1500},{id:"near_miss_5",icon:"🔥",titleEn:"Thread the Needle",titleHi:"खतरनाक ड्राइवर",descEn:"Reach a ×5 Near-Miss streak.",descHi:"×5 क्लोज़-पास स्ट्रीक बनाएँ।",rewardCredits:1200},{id:"takedown_3",icon:"💥",titleEn:"Highway Enforcer",titleHi:"टेकडाउन किंग",descEn:"Perform 3 rival takedowns.",descHi:"3 राइवल्स को टेकडाउन करें।",rewardCredits:1800},{id:"coins_25",icon:"🪙",titleEn:"Token Hunter",titleHi:"कॉइन हंटर",descEn:"Collect 25 road/air coins.",descHi:"सड़क या हवा में 25 कॉइन इकट्ठा करें।",rewardCredits:1e3},{id:"garage_5",icon:"🏎️",titleEn:"Supercar Collector",titleHi:"सुपरकार कलेक्टर",descEn:"Own 5 or more supercars.",descHi:"5 या उससे ज़्यादा सुपरकार अनलॉक करें।",rewardCredits:2500},{id:"champion_10",icon:"👑",titleEn:"Horizon Champion",titleHi:"होराइज़न चैंपियन",descEn:"Unlock and clear Level 10.",descHi:"लेवल 10 अनलॉक और पूरा करें।",rewardCredits:5e3}],Ri={shuto:{id:"shuto",name:"Metro Neon C1",shortName:"METRO C1",regionLabel:"TOKYO NIGHT",biome:"city",description:"Elevated night metropolis viaduct with skyscrapers, glowing billboards, tunnels, and wet asphalt.",lanes:4,laneWidth:3.9,shoulderWidth:2.3,curvatureScale:.85,elevationScale:.72,bankingScale:.85,hasTunnels:!0,tunnelFrequency:.14,tunnelLength:2,hasSuspensionBridge:!1,hasWater:!1,hasMountains:!1,hasSnow:!1,hasCherryBlossoms:!1,defaultWeather:"night",recommendedSpeedKmh:280,signPrefix:"C1",signDestinations:["CENTRAL CITY","BAY DISTRICT","SKYLINE TOWER","EAST LOOP","METRO NORTH"],lampColor:"#ffb35a",lampSpacing:36,fogDensityScale:.92,rampIntervalChunks:12},wangan:{id:"wangan",name:"Bayshore Bridge Route",shortName:"BAYSHORE B",regionLabel:"COASTAL BAY",biome:"coastal",description:"Ultra-wide coastal straightaways over shimmering ocean water, red suspension bridge, and harbor cranes.",lanes:5,laneWidth:4,shoulderWidth:2.8,curvatureScale:.32,elevationScale:.85,bankingScale:.45,hasTunnels:!1,tunnelFrequency:0,tunnelLength:0,hasSuspensionBridge:!0,hasWater:!0,hasMountains:!1,hasSnow:!1,hasCherryBlossoms:!1,defaultWeather:"sunset",recommendedSpeedKmh:350,signPrefix:"B",signDestinations:["BAY PORT","HARBOR WEST","SUNSET PIER","OCEAN DRIVE","ISLAND LINK"],lampColor:"#ffe0a8",lampSpacing:46,fogDensityScale:.65,rampIntervalChunks:11},green_valley:{id:"green_valley",name:"Emerald Valley Highway",shortName:"EMERALD",regionLabel:"GREEN HILLS",biome:"mountain_green",description:"Lush sunlit mountain valley lined with towering green peaks, pine forests, meadows, and sweeping climbs.",lanes:4,laneWidth:3.9,shoulderWidth:2.2,curvatureScale:.95,elevationScale:1.4,bankingScale:1.05,hasTunnels:!1,tunnelFrequency:0,tunnelLength:0,hasSuspensionBridge:!1,hasWater:!0,hasMountains:!0,hasSnow:!1,hasCherryBlossoms:!1,defaultWeather:"day",recommendedSpeedKmh:260,signPrefix:"E7",signDestinations:["GREEN VALLEY","PINE RIDGE","CEDAR LAKE","HIGHLAND VIEW","MEADOW PASS"],lampColor:"#fff1cc",lampSpacing:52,fogDensityScale:.62,rampIntervalChunks:10},desert_hot:{id:"desert_hot",name:"Mirage Canyon Expressway",shortName:"MIRAGE",regionLabel:"HOT DESERT",biome:"desert",description:"Blazing sunlit desert highway past terracotta canyons, palm boulevards, and oasis resort towers.",lanes:4,laneWidth:4.1,shoulderWidth:2.6,curvatureScale:.52,elevationScale:.85,bankingScale:.6,hasTunnels:!1,tunnelFrequency:0,tunnelLength:0,hasSuspensionBridge:!1,hasWater:!1,hasMountains:!0,hasSnow:!1,hasCherryBlossoms:!1,defaultWeather:"hot_sunny",recommendedSpeedKmh:330,signPrefix:"D4",signDestinations:["SUN OASIS","RED CANYON","MIRAGE CITY","DUNE GATE","SOLAR BAY"],lampColor:"#ffd285",lampSpacing:50,fogDensityScale:.58,rampIntervalChunks:9},alpine_snow:{id:"alpine_snow",name:"Frostpeak Alpine Pass",shortName:"FROSTPEAK",regionLabel:"SNOW PEAKS",biome:"snow_alpine",description:"Winter mountain pass carving between snow-capped jagged peaks, frosted pines, and falling snow.",lanes:4,laneWidth:3.9,shoulderWidth:2.2,curvatureScale:.92,elevationScale:1.55,bankingScale:1.15,hasTunnels:!0,tunnelFrequency:.12,tunnelLength:2,hasSuspensionBridge:!1,hasWater:!1,hasMountains:!0,hasSnow:!0,hasCherryBlossoms:!1,defaultWeather:"snow",recommendedSpeedKmh:245,signPrefix:"S9",signDestinations:["FROST PEAK","GLACIER SUMMIT","ALPINE VILLAGE","ICE RIDGE","NORTH PASS"],lampColor:"#cfe9ff",lampSpacing:46,fogDensityScale:.72,rampIntervalChunks:10},hakone:{id:"hakone",name:"Sakura Ridge Turnpike",shortName:"SAKURA PASS",regionLabel:"MOUNTAIN",biome:"mountain_green",description:"Scenic winding mountain highway through cherry blossoms, pine cliffs, and misty high peaks.",lanes:3,laneWidth:3.95,shoulderWidth:2.1,curvatureScale:1.18,elevationScale:1.65,bankingScale:1.25,hasTunnels:!1,tunnelFrequency:0,tunnelLength:0,hasSuspensionBridge:!1,hasWater:!1,hasMountains:!0,hasSnow:!1,hasCherryBlossoms:!0,defaultWeather:"day",recommendedSpeedKmh:230,signPrefix:"H1",signDestinations:["SAKURA RIDGE","SUMMIT GATE","CLOUD VIEW","TEMPLE OVERLOOK","CEDAR PASS"],lampColor:"#fff1cc",lampSpacing:58,fogDensityScale:.74,rampIntervalChunks:10},osaka:{id:"osaka",name:"Harbor Loop 1",shortName:"HARBOR 1",regionLabel:"URBAN LOOP",biome:"city",description:"Dense urban expressway with amber-lit tunnels, concrete viaduct walls, and glowing downtown towers.",lanes:4,laneWidth:3.85,shoulderWidth:2,curvatureScale:.98,elevationScale:.85,bankingScale:1,hasTunnels:!0,tunnelFrequency:.3,tunnelLength:3,hasSuspensionBridge:!1,hasWater:!1,hasMountains:!1,hasSnow:!1,hasCherryBlossoms:!1,defaultWeather:"night",recommendedSpeedKmh:270,signPrefix:"1",signDestinations:["DOWNTOWN","PORT WEST","CIVIC PLAZA","OLD QUARTER","RING EAST"],lampColor:"#ff8a2b",lampSpacing:32,fogDensityScale:.92,rampIntervalChunks:11}},j0=[Ri.shuto,Ri.wangan,Ri.green_valley,Ri.desert_hot,Ri.alpine_snow,Ri.hakone,Ri.osaka],Ac={en:{levelsTab:"LEVELS (1-10)",carsTab:"CARS (8)",modesTab:"MODES & ROAM",achievementsTab:"TROPHIES",raceBtn:"RACE LEVEL",freeDriveBtn:"FREE DRIVE →",timeAttackBtn:"TIME ATTACK →",knockoutBtn:"KNOCKOUT →",buyBtn:"BUY",pause:"PAUSE",resume:"▶ Resume",restart:"Restart",repair:"Repair Car",garage:"Garage / Cars",revBtn:"REV ENGINE",credits:"Credits",wins:"Wins",owned:"OWNED",ready:"READY",upgrades:"Performance Upgrades",customize:"Visual Styling",paint:"Paint & Finish",underglow:"Neon Underglow",spoiler:"Spoiler Style",tint:"Window Tint",stripe:"Racing Stripe",backdrop:"Showroom",music:"Radio Music",haptics:"Vibration",sensitivity:"Steer Sensitivity",recenter:"Re-center Tilt",shareRecord:"Share Record",nearMiss:"NEAR MISS",airJump:"AIR JUMP",slipstream:"DRAFTING",takedown:"TAKEDOWN",perfectStart:"PERFECT START!",speedCam:"SPEED TRAP",overtake:"OVERTAKE",boostPad:"BOOST PAD",eliminated:"ELIMINATED!",knockoutOut:"YOU WERE KNOCKED OUT",timeUp:"TIME EXPIRED",wrecked:"CAR WRECKED",complete:"COMPLETE",nextLevel:"Next Level",replay:"Replay",retry:"↻ Retry",missions:"Race Missions",hornHint:"Horn",lookBackHint:"Rear View",tokyoCity:"Tokyo City",jaipurCity:"Jaipur City",steerMode:"Steering Mode",btnMode:"Buttons",tiltMode:"Tilt",wheelMode:"Wheel",langLabel:"EN"},hi:{levelsTab:"लेवल्स (1-10)",carsTab:"कार्स (8)",modesTab:"मोड / फ्री रोम",achievementsTab:"ट्रॉफियाँ",raceBtn:"रेस लेवल",freeDriveBtn:"फ्री ड्राइव →",timeAttackBtn:"टाइम अटैक →",knockoutBtn:"नॉकआउट →",buyBtn:"खरीदें",pause:"रोकें",resume:"▶ चलाएँ",restart:"फिर से शुरू",repair:"कार रिपेयर",garage:"गैराज / कार बदलें",revBtn:"इंजन रेव करें",credits:"क्रेडिट्स",wins:"जीत",owned:"अनलॉक्ड",ready:"तैयार",upgrades:"परफॉर्मेंस अपग्रेड",customize:"लुक्स और स्टाइल",paint:"पेंट और फिनिश",underglow:"नियॉन अंडरग्लो",spoiler:"स्पॉइलर स्टाइल",tint:"विंडो टिंट",stripe:"रेसिंग स्ट्राइप",backdrop:"शोरूम व्यू",music:"रेडियो म्यूज़िक",haptics:"वाइब्रेशन",sensitivity:"स्टीयरिंग सेंसिटिविटी",recenter:"टिल्ट री-सेंटर",shareRecord:"रिकॉर्ड शेयर करें",nearMiss:"क्लोज़ पास",airJump:"हवाई जंप",slipstream:"स्लिपस्ट्रीम",takedown:"टेकडाउन",perfectStart:"परफेक्ट स्टार्ट!",speedCam:"स्पीड कैमरा",overtake:"ओवरटेक",boostPad:"बूस्ट पैड",eliminated:"आउट!",knockoutOut:"आप नॉकआउट हो गए",timeUp:"समय समाप्त",wrecked:"कार क्रैश (आउट)",complete:"पूरा हुआ",nextLevel:"अगला लेवल",replay:"फिर खेलें",retry:"↻ दोबारा कोशिश",missions:"रेस मिशन्स",hornHint:"हॉर्न",lookBackHint:"पीछे देखें",tokyoCity:"टोक्यो सिटी",jaipurCity:"जयपुर सिटी",steerMode:"स्टीयरिंग कंट्रोल",btnMode:"बटन",tiltMode:"टिल्ट",wheelMode:"व्हील",langLabel:"हिंदी"}};function Ve(r,e){return Ac[r][e]??Ac.en[e]??e}const Dn=[{level:1,name:"Metro Warmup Sprint",cityTag:"METRO C1",highwayId:"shuto",weather:"night",distanceKm:1.8,targetTimeSec:34,rivalCount:3,rivalSkillMin:.56,rivalSkillMax:.7,trafficDensity:"light",rewardCredits:1200,rampDensity:"normal",description:"Beat 3 rival supercars across wide open night lanes with clean gaps.",missions:[{id:"l1_win",kind:"win",target:1,labelEn:"Win 1st place",labelHi:"1st स्थान जीतें",rewardCredits:400},{id:"l1_nm",kind:"near_miss",target:2,labelEn:"2 Near Misses",labelHi:"2 क्लोज़ पास",rewardCredits:300},{id:"l1_spd",kind:"top_speed",target:260,labelEn:"Hit 260 km/h",labelHi:"260 km/h छुएँ",rewardCredits:300}]},{level:2,name:"Bayshore Sunset Run",cityTag:"COASTAL BAY",highwayId:"wangan",weather:"sunset",distanceKm:2.3,targetTimeSec:38,rivalCount:4,rivalSkillMin:.6,rivalSkillMax:.74,trafficDensity:"light",rewardCredits:1600,rampDensity:"normal",description:"5-lane ocean straightaways over the suspension bridge at sunset.",missions:[{id:"l2_win",kind:"win",target:1,labelEn:"Win 1st place",labelHi:"1st स्थान जीतें",rewardCredits:500},{id:"l2_coins",kind:"coins",target:3,labelEn:"Grab 3 coins",labelHi:"3 कॉइन उठाएँ",rewardCredits:350},{id:"l2_spd",kind:"top_speed",target:300,labelEn:"Hit 300 km/h",labelHi:"300 km/h छुएँ",rewardCredits:350}]},{level:3,name:"Emerald Valley Climb",cityTag:"GREEN HILLS",highwayId:"green_valley",weather:"day",distanceKm:2.6,targetTimeSec:44,rivalCount:4,rivalSkillMin:.64,rivalSkillMax:.78,trafficDensity:"light",rewardCredits:2100,rampDensity:"normal",description:"Carve through sunlit green mountains and launch over valley crests.",missions:[{id:"l3_jump",kind:"jump_dist",target:35,labelEn:"Jump 35m+",labelHi:"35m+ जंप करें",rewardCredits:450},{id:"l3_dmg",kind:"low_damage",target:25,labelEn:"Finish <25% damage",labelHi:"<25% डैमेज से जीतें",rewardCredits:450},{id:"l3_win",kind:"win",target:1,labelEn:"Win 1st place",labelHi:"1st स्थान जीतें",rewardCredits:550}]},{level:4,name:"Mirage Heat Blitz",cityTag:"HOT DESERT",highwayId:"desert_hot",weather:"hot_sunny",distanceKm:2.9,targetTimeSec:46,rivalCount:5,rivalSkillMin:.68,rivalSkillMax:.81,trafficDensity:"light",rewardCredits:2800,rampDensity:"high",description:"Blazing canyon expressway with big high-speed air jump ramps.",missions:[{id:"l4_jump",kind:"jump_dist",target:50,labelEn:"Jump 50m+",labelHi:"50m+ जंप करें",rewardCredits:600},{id:"l4_coins",kind:"coins",target:5,labelEn:"Grab 5 coins",labelHi:"5 कॉइन उठाएँ",rewardCredits:500},{id:"l4_td",kind:"takedown",target:1,labelEn:"1 Takedown",labelHi:"1 टेकडाउन करें",rewardCredits:650}]},{level:5,name:"Frostpeak Snow Dash",cityTag:"SNOW PEAKS",highwayId:"alpine_snow",weather:"snow",distanceKm:3.1,targetTimeSec:52,rivalCount:5,rivalSkillMin:.7,rivalSkillMax:.83,trafficDensity:"light",rewardCredits:3500,rampDensity:"normal",description:"Slippery winter grip between towering snow-covered alpine peaks.",missions:[{id:"l5_win",kind:"win",target:1,labelEn:"Win 1st place",labelHi:"1st स्थान जीतें",rewardCredits:750},{id:"l5_nm",kind:"near_miss",target:4,labelEn:"4 Near Misses",labelHi:"4 क्लोज़ पास",rewardCredits:600},{id:"l5_dmg",kind:"low_damage",target:20,labelEn:"Finish <20% damage",labelHi:"<20% डैमेज रखें",rewardCredits:600}]},{level:6,name:"Harbor Tunnel Express",cityTag:"URBAN LOOP",highwayId:"osaka",weather:"night",distanceKm:3.5,targetTimeSec:55,rivalCount:5,rivalSkillMin:.74,rivalSkillMax:.87,trafficDensity:"medium",rewardCredits:4200,rampDensity:"normal",description:"Navigate echoing sodium tunnels and outrun five fierce rivals.",missions:[{id:"l6_nm",kind:"near_miss",target:5,labelEn:"5 Near Misses",labelHi:"5 क्लोज़ पास",rewardCredits:750},{id:"l6_spd",kind:"top_speed",target:325,labelEn:"Hit 325 km/h",labelHi:"325 km/h छुएँ",rewardCredits:700},{id:"l6_td",kind:"takedown",target:1,labelEn:"1 Takedown",labelHi:"1 टेकडाउन करें",rewardCredits:800}]},{level:7,name:"Sakura Ridge Duel",cityTag:"MOUNTAIN",highwayId:"hakone",weather:"day",distanceKm:3.6,targetTimeSec:60,rivalCount:6,rivalSkillMin:.78,rivalSkillMax:.9,trafficDensity:"light",rewardCredits:5200,rampDensity:"high",description:"Technical mountain curves framed by cherry blossoms and steep drops.",missions:[{id:"l7_jump",kind:"jump_dist",target:55,labelEn:"Jump 55m+",labelHi:"55m+ जंप करें",rewardCredits:850},{id:"l7_win",kind:"win",target:1,labelEn:"Win 1st place",labelHi:"1st स्थान जीतें",rewardCredits:1e3},{id:"l7_coins",kind:"coins",target:5,labelEn:"Grab 5 coins",labelHi:"5 कॉइन उठाएँ",rewardCredits:700}]},{level:8,name:"Monsoon City Showdown",cityTag:"TOKYO RAIN",highwayId:"shuto",weather:"night_rain",distanceKm:4,targetTimeSec:62,rivalCount:6,rivalSkillMin:.82,rivalSkillMax:.94,trafficDensity:"medium",rewardCredits:6400,rampDensity:"normal",description:"Wet reflective asphalt and heavy spray demand full driver control.",missions:[{id:"l8_nm",kind:"near_miss",target:6,labelEn:"6 Near Misses",labelHi:"6 क्लोज़ पास",rewardCredits:1e3},{id:"l8_dmg",kind:"low_damage",target:18,labelEn:"Finish <18% damage",labelHi:"<18% डैमेज रखें",rewardCredits:1e3},{id:"l8_win",kind:"win",target:1,labelEn:"Win 1st place",labelHi:"1st स्थान जीतें",rewardCredits:1200}]},{level:9,name:"Glacier Summit Endurance",cityTag:"SNOW PEAKS",highwayId:"alpine_snow",weather:"snow",distanceKm:4.5,targetTimeSec:72,rivalCount:7,rivalSkillMin:.86,rivalSkillMax:.97,trafficDensity:"light",rewardCredits:8200,rampDensity:"high",description:"Seven elite hypercars battling through a snowy mountain blizzard.",missions:[{id:"l9_td",kind:"takedown",target:2,labelEn:"2 Takedowns",labelHi:"2 टेकडाउन करें",rewardCredits:1300},{id:"l9_spd",kind:"top_speed",target:350,labelEn:"Hit 350 km/h",labelHi:"350 km/h छुएँ",rewardCredits:1200},{id:"l9_win",kind:"win",target:1,labelEn:"Win 1st place",labelHi:"1st स्थान जीतें",rewardCredits:1500}]},{level:10,name:"Horizon Grand Prix Finale",cityTag:"HOT DESERT",highwayId:"desert_hot",weather:"sunset",distanceKm:5.2,targetTimeSec:76,rivalCount:7,rivalSkillMin:.9,rivalSkillMax:1.02,trafficDensity:"light",rewardCredits:12e3,rampDensity:"high",description:"Championship finale with massive desert jumps and top-tier rivals.",missions:[{id:"l10_jump",kind:"jump_dist",target:65,labelEn:"Jump 65m+",labelHi:"65m+ जंप करें",rewardCredits:1800},{id:"l10_spd",kind:"top_speed",target:380,labelEn:"Hit 380 km/h",labelHi:"380 km/h छुएँ",rewardCredits:1800},{id:"l10_win",kind:"win",target:1,labelEn:"Win Championship",labelHi:"चैंपियनशिप जीतें",rewardCredits:2500}]}];function kr(r){const e=Math.max(1,Math.min(Dn.length,Math.round(r)));return Dn[e-1]}const pn={low:{id:"low",label:"Low",dprMax:1,shadows:!1,shadowMapSize:512,bloom:!1,envMapSize:128,viewChunksAhead:14,viewChunksBehind:3,propDensity:.45,rainCount:0,maxParticles:160,trafficMultiplier:.85},medium:{id:"medium",label:"Medium",dprMax:1.35,shadows:!0,shadowMapSize:1024,bloom:!0,envMapSize:256,viewChunksAhead:17,viewChunksBehind:4,propDensity:.72,rainCount:450,maxParticles:280,trafficMultiplier:1},high:{id:"high",label:"High",dprMax:1.75,shadows:!0,shadowMapSize:2048,bloom:!0,envMapSize:256,viewChunksAhead:20,viewChunksBehind:4,propDensity:1,rainCount:900,maxParticles:420,trafficMultiplier:1.15},ultra:{id:"ultra",label:"Ultra",dprMax:2,shadows:!0,shadowMapSize:2048,bloom:!0,envMapSize:512,viewChunksAhead:24,viewChunksBehind:5,propDensity:1.25,rainCount:1500,maxParticles:600,trafficMultiplier:1.3}},Y0=["low","medium","high","ultra"],Yi={day:{id:"day",label:"Day",skyTop:"#1f64aa",skyHorizon:"#cfe6f7",fogColor:"#c3dff2",fogDensity:.0017,sunColor:"#fff6e3",sunIntensity:2.75,sunElevation:48,sunAzimuth:35,hemiSky:"#b7daf7",hemiGround:"#4a5a44",hemiIntensity:1.08,ambientIntensity:.36,exposure:1.02,isNight:!1,isWet:!1,isSnow:!1,isHot:!1,gripMultiplier:1,bloomStrength:.2,bloomThreshold:.92,bloomRadius:.32,windowGlow:.08},hot_sunny:{id:"hot_sunny",label:"Hot Sun",skyTop:"#1d69c2",skyHorizon:"#f8d8a8",fogColor:"#edd0a4",fogDensity:.0014,sunColor:"#ffdfb0",sunIntensity:3.15,sunElevation:56,sunAzimuth:-20,hemiSky:"#ffe3bd",hemiGround:"#8b6240",hemiIntensity:1.12,ambientIntensity:.4,exposure:1.08,isNight:!1,isWet:!1,isSnow:!1,isHot:!0,gripMultiplier:1.03,bloomStrength:.28,bloomThreshold:.88,bloomRadius:.38,windowGlow:.06},snow:{id:"snow",label:"Winter Snow",skyTop:"#56789c",skyHorizon:"#dce8f2",fogColor:"#d0dee9",fogDensity:.0024,sunColor:"#eef5ff",sunIntensity:2.1,sunElevation:32,sunAzimuth:45,hemiSky:"#d4e4f4",hemiGround:"#8d9fb2",hemiIntensity:1.18,ambientIntensity:.48,exposure:1.04,isNight:!1,isWet:!1,isSnow:!0,isHot:!1,gripMultiplier:.78,bloomStrength:.25,bloomThreshold:.9,bloomRadius:.42,windowGlow:.42},sunset:{id:"sunset",label:"Sunset",skyTop:"#212a54",skyHorizon:"#f28b50",fogColor:"#b56c5d",fogDensity:.002,sunColor:"#ffad69",sunIntensity:2.45,sunElevation:12,sunAzimuth:-28,hemiSky:"#e89d80",hemiGround:"#2f2730",hemiIntensity:.88,ambientIntensity:.3,exposure:1.05,isNight:!1,isWet:!1,isSnow:!1,isHot:!1,gripMultiplier:1,bloomStrength:.36,bloomThreshold:.84,bloomRadius:.44,windowGlow:.55},night:{id:"night",label:"Night",skyTop:"#050914",skyHorizon:"#162442",fogColor:"#0e172a",fogDensity:.0023,sunColor:"#90b4e8",sunIntensity:.9,sunElevation:38,sunAzimuth:-40,hemiSky:"#3b537e",hemiGround:"#1c1816",hemiIntensity:.85,ambientIntensity:.34,exposure:1.18,isNight:!0,isWet:!1,isSnow:!1,isHot:!1,gripMultiplier:.98,bloomStrength:.62,bloomThreshold:.72,bloomRadius:.52,windowGlow:1},night_rain:{id:"night_rain",label:"Night Rain",skyTop:"#040812",skyHorizon:"#132138",fogColor:"#0c1524",fogDensity:.0028,sunColor:"#86addd",sunIntensity:.82,sunElevation:42,sunAzimuth:-20,hemiSky:"#364d70",hemiGround:"#1b1d22",hemiIntensity:.9,ambientIntensity:.36,exposure:1.24,isNight:!0,isWet:!0,isSnow:!1,isHot:!1,gripMultiplier:.85,bloomStrength:.72,bloomThreshold:.68,bloomRadius:.56,windowGlow:1.08}},Ws=["day","hot_sunny","snow","sunset","night","night_rain"];class Z0 extends Fu{constructor(e){super(e),this.type=yi}parse(e){const a=function(S,b){switch(S){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(b||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(b||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(b||""))}},h=function(S,b,w){b=b||1024;let k=S.pos,N=-1,z=0,H="",U=String.fromCharCode.apply(null,new Uint16Array(S.subarray(k,k+128)));for(;0>(N=U.indexOf(`
`))&&z<b&&k<S.byteLength;)H+=U,z+=U.length,k+=128,U+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(k,k+128)));return-1<N?(S.pos+=z+N+1,H+U.slice(0,N)):!1},u=function(S){const b=/^#\?(\S+)/,w=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,k=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,z={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let H,U;for((S.pos>=S.byteLength||!(H=h(S)))&&a(1,"no header found"),(U=H.match(b))||a(3,"bad initial token"),z.valid|=1,z.programtype=U[1],z.string+=H+`
`;H=h(S),H!==!1;){if(z.string+=H+`
`,H.charAt(0)==="#"){z.comments+=H+`
`;continue}if((U=H.match(w))&&(z.gamma=parseFloat(U[1])),(U=H.match(P))&&(z.exposure=parseFloat(U[1])),(U=H.match(k))&&(z.valid|=2,z.format=U[1]),(U=H.match(N))&&(z.valid|=4,z.height=parseInt(U[1],10),z.width=parseInt(U[2],10)),z.valid&2&&z.valid&4)break}return z.valid&2||a(3,"missing format specifier"),z.valid&4||a(3,"missing image size specifier"),z},f=function(S,b,w){const P=b;if(P<8||P>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);P!==(S[2]<<8|S[3])&&a(3,"wrong scanline width");const k=new Uint8Array(4*b*w);k.length||a(4,"unable to allocate buffer space");let N=0,z=0;const H=4*P,U=new Uint8Array(4),$=new Uint8Array(H);let W=w;for(;W>0&&z<S.byteLength;){z+4>S.byteLength&&a(1),U[0]=S[z++],U[1]=S[z++],U[2]=S[z++],U[3]=S[z++],(U[0]!=2||U[1]!=2||(U[2]<<8|U[3])!=P)&&a(3,"bad rgbe scanline format");let ie=0,ne;for(;ie<H&&z<S.byteLength;){ne=S[z++];const be=ne>128;if(be&&(ne-=128),(ne===0||ie+ne>H)&&a(3,"bad scanline data"),be){const Ae=S[z++];for(let q=0;q<ne;q++)$[ie++]=Ae}else $.set(S.subarray(z,z+ne),ie),ie+=ne,z+=ne}const de=P;for(let be=0;be<de;be++){let Ae=0;k[N]=$[be+Ae],Ae+=P,k[N+1]=$[be+Ae],Ae+=P,k[N+2]=$[be+Ae],Ae+=P,k[N+3]=$[be+Ae],N+=4}W--}return k},g=function(S,b,w,P){const k=S[b+3],N=Math.pow(2,k-128)/255;w[P+0]=S[b+0]*N,w[P+1]=S[b+1]*N,w[P+2]=S[b+2]*N,w[P+3]=1},y=function(S,b,w,P){const k=S[b+3],N=Math.pow(2,k-128)/255;w[P+0]=pr.toHalfFloat(Math.min(S[b+0]*N,65504)),w[P+1]=pr.toHalfFloat(Math.min(S[b+1]*N,65504)),w[P+2]=pr.toHalfFloat(Math.min(S[b+2]*N,65504)),w[P+3]=pr.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const p=u(m),_=p.width,M=p.height,v=f(m.subarray(m.pos),_,M);let x,E,R;switch(this.type){case hi:R=v.length/4;const S=new Float32Array(R*4);for(let w=0;w<R;w++)g(v,w*4,S,w*4);x=S,E=hi;break;case yi:R=v.length/4;const b=new Uint16Array(R*4);for(let w=0;w<R;w++)y(v,w*4,b,w*4);x=b,E=yi;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:_,height:M,data:x,header:p.string,gamma:p.gamma,exposure:p.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,i,n){function s(a,o){switch(a.type){case hi:case yi:a.colorSpace=qt,a.minFilter=Ht,a.magFilter=Ht,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,s,i,n)}}class J0{pmrem;rgbeLoader=new Z0;currentEnvRT=null;skyMesh;skyMaterial;constructor(e){this.pmrem=new ko(e),this.pmrem.compileEquirectangularShader(),this.skyMaterial=new Jt({side:Qt,depthWrite:!1,uniforms:{uTopColor:{value:new ye("#040812")},uHorizonColor:{value:new ye("#132138")},uSunDir:{value:new C(.4,.3,-.8).normalize()},uSunColor:{value:new ye("#ffb36b")},uIsNight:{value:1},uCloudCover:{value:.45},uTime:{value:0}},vertexShader:`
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
        uniform float uCloudCover;
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = rot * p * 2.05;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uTopColor, pow(h, 0.55));

          // Sun / Moon disc + atmospheric Rayleigh halo + subtle lens glare
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          float glow = pow(sunDot, mix(10.0, 44.0, uIsNight)) * mix(0.75, 0.25, uIsNight);
          float wideGlow = pow(sunDot, 3.0) * mix(0.26, 0.05, uIsNight);
          float disc = smoothstep(0.9962, 0.9992, sunDot) * mix(2.2, 0.75, uIsNight);
          col += uSunColor * (glow + wideGlow + disc);

          // Moving layered volumetric-feel FBM clouds
          if (dir.y > 0.025 && uCloudCover > 0.01) {
            vec2 cuv = (dir.xz / (dir.y + 0.18)) * 1.45 + vec2(uTime * 0.012, uTime * 0.005);
            float n = fbm(cuv);
            float n2 = fbm(cuv * 2.1 - vec2(uTime * 0.008, 0.0));
            float cloud = smoothstep(0.46 - uCloudCover * 0.18, 0.82, n * 0.72 + n2 * 0.28);
            float horizonFade = smoothstep(0.025, 0.24, dir.y);
            vec3 cloudLight = mix(vec3(0.96, 0.97, 1.0), uSunColor, 0.35 + pow(sunDot, 4.0) * 0.5);
            vec3 cloudDark = mix(vec3(0.42, 0.48, 0.58), uTopColor * 0.65, 0.55);
            if (uIsNight > 0.5) {
              cloudLight = vec3(0.18, 0.23, 0.34) + uSunColor * pow(sunDot, 6.0) * 0.25;
              cloudDark = vec3(0.05, 0.08, 0.14);
            }
            vec3 cloudCol = mix(cloudDark, cloudLight, smoothstep(0.25, 0.85, n2 + pow(sunDot, 3.0) * 0.35));
            col = mix(col, cloudCol, cloud * horizonFade * mix(0.82, 0.48, uIsNight));
          }

          // Twinkling stars at night
          if (uIsNight > 0.5 && dir.y > 0.08) {
            vec2 starUv = floor(dir.xz / (dir.y + 0.15) * 190.0);
            float s = hash(starUv);
            if (s > 0.9942) {
              float tw = 0.75 + 0.25 * sin(uTime * 3.0 + s * 400.0);
              col += vec3(0.75, 0.86, 1.0) * smoothstep(0.08, 0.5, dir.y) * (s - 0.9942) * 190.0 * tw * uIsNight;
            }
          }

          // Warm horizon city bounce glow at night
          if (uIsNight > 0.5) {
            float band = exp(-abs(dir.y) * 9.5);
            col += vec3(0.20, 0.11, 0.08) * band * uIsNight;
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.skyMesh=new D(new li(950,32,20),this.skyMaterial),this.skyMesh.frustumCulled=!1}getSkyMesh(){return this.skyMesh}updateTime(e){this.skyMaterial.uniforms.uTime.value=e}applyWeather(e,t,i=256){const n=oe.degToRad(t.sunElevation),s=oe.degToRad(t.sunAzimuth),a=new C(Math.cos(n)*Math.sin(s),Math.sin(n),-Math.cos(n)*Math.cos(s)).normalize();this.skyMaterial.uniforms.uTopColor.value.set(t.skyTop),this.skyMaterial.uniforms.uHorizonColor.value.set(t.skyHorizon),this.skyMaterial.uniforms.uSunDir.value.copy(a),this.skyMaterial.uniforms.uSunColor.value.set(t.sunColor),this.skyMaterial.uniforms.uIsNight.value=t.isNight?1:0,this.skyMaterial.uniforms.uCloudCover.value=t.isSnow?.85:t.isWet?.72:t.isHot?.25:.52;const o=new $o,l=new D(new li(60,24,14),this.skyMaterial);o.add(l);const c=new Lt(36,1.8),d=t.isNight?new ye("#ffbe6e").multiplyScalar(3.2):new ye("#ffffff").multiplyScalar(2.4),h=new qe({color:d,side:Rt});for(let m=-2;m<=2;m++){const p=new D(c,h);p.position.set(m*12,16,-m*6),p.rotation.x=Math.PI/2,o.add(p)}if(t.isNight){const m=new qe({color:new ye("#42b6ff").multiplyScalar(2.2),side:Rt}),p=new qe({color:new ye("#ff5540").multiplyScalar(2),side:Rt}),_=new D(new Lt(50,3),m);_.position.set(-28,3,0),_.lookAt(0,2,0),o.add(_);const M=new D(new Lt(50,3),p);M.position.set(28,3,0),M.lookAt(0,2,0),o.add(M)}const u=new qe({color:t.isNight?"#1b2029":t.isSnow?"#cad8e6":"#65696e"}),f=new D(new Zs(60,24),u);f.rotation.x=-Math.PI/2,f.position.y=-4,o.add(f);const g=this.currentEnvRT,y=this.pmrem.fromScene(o,.025,.1,100);this.currentEnvRT=y,e.environment=y.texture,g&&g.dispose(),c.dispose(),h.dispose(),f.geometry.dispose(),u.dispose()}async loadHDRI(e,t){try{const i=await this.rgbeLoader.loadAsync(e);i.mapping=Vr;const n=this.pmrem.fromEquirectangular(i);return this.currentEnvRT&&this.currentEnvRT.dispose(),this.currentEnvRT=n,t.environment=n.texture,i.dispose(),!0}catch{return!1}}dispose(){this.currentEnvRT?.dispose(),this.pmrem.dispose(),this.skyMesh.geometry.dispose(),this.skyMaterial.dispose()}}function Nt(r,e){const t=document.createElement("canvas");t.width=r,t.height=e;const i=t.getContext("2d");return[t,i]}function mi(r,e){const t=Math.sin(r*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Qn(r,e,t,i=2){const[n,s]=Nt(e,t),a=s.createImageData(e,t),o=a.data;for(let c=0;c<t;c++)for(let d=0;d<e;d++){const h=(d-1+e)%e,u=(d+1)%e,f=(c-1+t)%t,g=(c+1)%t,y=(r[c*e+u]-r[c*e+h])*i,m=(r[g*e+d]-r[f*e+d])*i,p=-y,_=-m,M=1,v=1/Math.sqrt(p*p+_*_+M*M),x=(c*e+d)*4;o[x]=Math.round((p*v*.5+.5)*255),o[x+1]=Math.round((_*v*.5+.5)*255),o[x+2]=Math.round((M*v*.5+.5)*255),o[x+3]=255}s.putImageData(a,0,0);const l=new it(n);return l.wrapS=Ge,l.wrapT=Ge,l.colorSpace=Zt,l}class Q0{asphaltCache=new Map;concreteSet=null;guardrailSet=null;tunnelTileSet=null;buildingWindowSet=null;buildingFacadeSets=null;terrainCache=new Map;lightPoolTex=null;signCache=new Map;billboardTextures=null;maxAniso;constructor(e=8){this.maxAniso=Math.min(8,Math.max(1,e))}getRoadTextures(e,t){const i=`${e}_${t?"wet":"dry"}`,n=this.asphaltCache.get(i);if(n)return n;const s=1024,a=512,[o,l]=Nt(s,a),[c,d]=Nt(s,a),[h,u]=Nt(s,a),f=new Float32Array(s*a);l.fillStyle=t?"#171a20":"#24272e",l.fillRect(0,0,s,a),d.fillStyle=t?"#6a6a6a":"#d2d2d2",d.fillRect(0,0,s,a),u.fillStyle="#000000",u.fillRect(0,0,s,a);const g=l.getImageData(0,0,s,a),y=d.getImageData(0,0,s,a),m=g.data,p=y.data,_=.085,M=1-_*2;for(let k=0;k<a;k++)for(let N=0;N<s;N++){const z=N/s,H=k/a,U=mi(N*.7,k*.7),$=mi(Math.floor(N/3),Math.floor(k/3)),W=(U*.65+$*.35-.5)*24;let ie=0;if(z>_&&z<1-_){const le=(z-_)/M*e,se=le-Math.floor(le),Me=Math.abs(se-.28),Se=Math.abs(se-.72);ie=Math.max(0,1-Me*7.5)+Math.max(0,1-Se*7.5),ie=Math.min(1,ie)}let ne=0;if(t){const le=Math.sin(z*Math.PI*6+Math.sin(H*Math.PI*2)*1.4)*Math.cos(H*Math.PI*4-z*4)+.35*Math.sin(z*Math.PI*14-H*Math.PI*6);ne=Math.max(0,Math.min(1,(le-.08)*1.7))}const de=(k*s+N)*4,be=t?23:39,Ae=ne*7+ie*6;m[de]=Math.max(8,Math.min(255,be-Ae+W*.45)),m[de+1]=Math.max(8,Math.min(255,be+1-Ae+W*.45)),m[de+2]=Math.max(10,Math.min(255,be+5-Ae+W*.48)),m[de+3]=255;let q=t?102-ie*34-ne*82:212-ie*30;q+=(U-.5)*18;const ee=Math.max(12,Math.min(245,q));p[de]=ee,p[de+1]=ee,p[de+2]=ee,p[de+3]=255,f[k*s+N]=(U*.7+$*.3)*(1-ne*.88)}l.putImageData(g,0,0),d.putImageData(y,0,0),l.fillStyle="rgba(0,0,0,0.28)",l.fillRect(Math.floor(s*_),0,3,a),l.fillRect(Math.floor(s*(1-_)),0,3,a);const v=Math.floor(s*_),x=Math.floor(s*(1-_));l.fillStyle="#e8ecf2",l.fillRect(v-7,0,10,a),l.fillRect(x-3,0,10,a),d.fillStyle="#808080",d.fillRect(v-7,0,10,a),d.fillRect(x-3,0,10,a);for(let k=0;k<a;k+=22)l.fillStyle="#c8c4b8",l.fillRect(v-26,k,12,8),l.fillRect(x+14,k,12,8);const E=e>=5?2:1;for(let k=1;k<e;k++){const N=Math.floor(s*(_+M*k/e));if(k===E){l.fillStyle="#f2b705",l.fillRect(N-9,0,6,a),l.fillRect(N+3,0,6,a),d.fillStyle="#707070",d.fillRect(N-9,0,18,a),u.fillStyle="#ffaa22";for(let H=32;H<a;H+=64)u.fillRect(N-3,H-4,6,8)}else{l.fillStyle="#e8edf5";for(let H=0;H<a;H+=128)l.fillRect(N-4,H+16,8,68);for(let H=64;H<a;H+=128)u.fillStyle="#d8f0ff",u.fillRect(N-3,H-5,6,10),l.fillStyle="#ffffff",l.fillRect(N-3,H-4,6,8)}}for(let k=40;k<a;k+=128)u.fillStyle="#ff6a33",u.fillRect(v-6,k,6,9),u.fillStyle="#e8f6ff",u.fillRect(x+1,k,6,9);const R=new it(o);R.wrapS=Ge,R.wrapT=Ge,R.colorSpace=Be,R.anisotropy=this.maxAniso;const S=new it(c);S.wrapS=Ge,S.wrapT=Ge,S.colorSpace=Zt,S.anisotropy=this.maxAniso;const b=new it(h);b.wrapS=Ge,b.wrapT=Ge,b.colorSpace=Be;const w=Qn(f,s,a,t?1.1:1.85);w.anisotropy=this.maxAniso;const P={map:R,normalMap:w,roughnessMap:S,emissiveMap:b};return this.asphaltCache.set(i,P),P}getConcreteTextures(){if(this.concreteSet)return this.concreteSet;const e=512,t=256,[i,n]=Nt(e,t),[s,a]=Nt(e,t),o=new Float32Array(e*t);n.fillStyle="#6c7076",n.fillRect(0,0,e,t),a.fillStyle="#dcdcdc",a.fillRect(0,0,e,t);const l=n.getImageData(0,0,e,t);for(let u=0;u<t;u++)for(let f=0;f<e;f++){const g=mi(f*.8,u*.8),y=Math.sin(f/e*Math.PI*18)*4+u/t*-18,m=Math.max(45,Math.min(185,118+(g-.5)*26+y)),p=(u*e+f)*4;l.data[p]=m,l.data[p+1]=m+2,l.data[p+2]=m+5,l.data[p+3]=255,o[u*e+f]=g}n.putImageData(l,0,0),n.strokeStyle="rgba(30,32,36,0.55)",n.lineWidth=3;for(let u=0;u<e;u+=128)n.beginPath(),n.moveTo(u,0),n.lineTo(u,t),n.stroke();for(let u=0;u<e;u+=64)n.fillStyle=u/64%2===0?"#d9dde2":"#cf4738",n.fillRect(u,12,32,12);const c=new it(i);c.wrapS=Ge,c.wrapT=Ge,c.colorSpace=Be,c.anisotropy=this.maxAniso;const d=new it(s);d.wrapS=Ge,d.wrapT=Ge,d.colorSpace=Zt;const h=Qn(o,e,t,1.4);return this.concreteSet={map:c,normalMap:h,roughnessMap:d},this.concreteSet}getGuardrailTextures(){if(this.guardrailSet)return this.guardrailSet;const e=256,t=128,[i,n]=Nt(e,t),[s,a]=Nt(e,t),o=new Float32Array(e*t),l=n.createLinearGradient(0,0,0,t);l.addColorStop(0,"#c8cfd8"),l.addColorStop(.25,"#8c949f"),l.addColorStop(.5,"#d7dde5"),l.addColorStop(.75,"#7e8690"),l.addColorStop(1,"#b5bcc7"),n.fillStyle=l,n.fillRect(0,0,e,t),a.fillStyle="#5e5e5e",a.fillRect(0,0,e,t);for(let u=0;u<t;u++){const f=Math.sin(u/t*Math.PI*4)*.5+.5;for(let g=0;g<e;g++)o[u*e+g]=f+(mi(g,u)-.5)*.1}const c=new it(i);c.wrapS=Ge,c.wrapT=Ge,c.colorSpace=Be;const d=new it(s);d.wrapS=Ge,d.wrapT=Ge,d.colorSpace=Zt;const h=Qn(o,e,t,2.2);return this.guardrailSet={map:c,normalMap:h,roughnessMap:d},this.guardrailSet}getTunnelTileTextures(){if(this.tunnelTileSet)return this.tunnelTileSet;const e=512,t=512,[i,n]=Nt(e,t),[s,a]=Nt(e,t),o=new Float32Array(e*t);n.fillStyle="#757678",n.fillRect(0,0,e,t),a.fillStyle="#999999",a.fillRect(0,0,e,t),n.fillStyle="#9ca1a6",n.fillRect(0,t*.45,e,t*.55),n.strokeStyle="rgba(35,38,42,0.55)",n.lineWidth=2;for(let h=0;h<t;h+=32)n.beginPath(),n.moveTo(0,h),n.lineTo(e,h),n.stroke();for(let h=0;h<e;h+=64)n.beginPath(),n.moveTo(h,0),n.lineTo(h,t),n.stroke();n.fillStyle="#d98a2b",n.fillRect(0,t*.72,e,14);for(let h=0;h<t;h++)for(let u=0;u<e;u++){const f=h%32<2||u%64<2?-.3:0;o[h*e+u]=.5+f+(mi(u,h)-.5)*.08}const l=new it(i);l.wrapS=Ge,l.wrapT=Ge,l.colorSpace=Be,l.anisotropy=this.maxAniso;const c=new it(s);c.wrapS=Ge,c.wrapT=Ge,c.colorSpace=Zt;const d=Qn(o,e,t,1.5);return this.tunnelTileSet={map:l,normalMap:d,roughnessMap:c},this.tunnelTileSet}getBuildingWindowTextures(){if(this.buildingWindowSet)return this.buildingWindowSet;const e=512,t=512,[i,n]=Nt(e,t),[s,a]=Nt(e,t),[o,l]=Nt(e,t),c=new Float32Array(e*t);n.fillStyle="#181e28",n.fillRect(0,0,e,t),a.fillStyle="#000000",a.fillRect(0,0,e,t),l.fillStyle="#404040",l.fillRect(0,0,e,t);const d=12,h=20,u=e/d,f=t/h,g=["#ffe4b5","#ffd394","#cce6ff","#a8d8ff","#fff5e0","#ffb870"];for(let M=0;M<h;M++){const v=mi(M*3.1,9.7);for(let x=0;x<d;x++){const E=x*u+5,R=M*f+5,S=u-10,b=f-9,P=mi(x*1.7+4,M*2.3+11)<.34+v*.22;if(n.fillStyle=P?"#3a4a62":"#0f1520",n.fillRect(E,R,S,b),l.fillStyle="#1e1e1e",l.fillRect(E,R,S,b),P){const k=g[Math.floor(mi(x,M)*g.length)];a.fillStyle=k,a.globalAlpha=.55+mi(x+9,M+3)*.45,a.fillRect(E+2,R+2,S-4,b-4),a.globalAlpha=1}}}for(let M=0;M<t;M++)for(let v=0;v<e;v++){const x=v%Math.floor(u)<4||M%Math.floor(f)<4;c[M*e+v]=x?.9:.2}const y=new it(i);y.wrapS=Ge,y.wrapT=Ge,y.colorSpace=Be;const m=new it(s);m.wrapS=Ge,m.wrapT=Ge,m.colorSpace=Be;const p=new it(o);p.wrapS=Ge,p.wrapT=Ge,p.colorSpace=Zt;const _=Qn(c,e,t,1.2);return this.buildingWindowSet={map:y,normalMap:_,roughnessMap:p,emissiveMap:m},this.buildingWindowSet}getHighwaySignTexture(e,t){const i=`${e.id}_${t}`,n=this.signCache.get(i);if(n)return n;const s=1024,a=256,[o,l]=Nt(s,a);l.fillStyle="#0e5b3a",l.fillRect(0,0,s,a),l.strokeStyle="#f2f5f3",l.lineWidth=10,l.strokeRect(12,12,s-24,a-24),l.fillStyle=e.id==="shuto"?"#0b4a90":e.id==="wangan"?"#0f7a8f":e.id==="hakone"?"#1f7245":"#b84f18",l.fillRect(42,46,152,164),l.strokeStyle="#f2f5f3",l.lineWidth=5,l.strokeRect(42,46,152,164),l.fillStyle="#ffffff",l.font="bold 64px Inter, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(e.signPrefix,118,128);const c=e.signDestinations[t%e.signDestinations.length],d=e.signDestinations[(t+1)%e.signDestinations.length];l.textAlign="left",l.font="bold 58px Inter, sans-serif",l.fillText(c,234,102),l.font="600 40px Inter, sans-serif",l.fillStyle="#d4e9dd",l.fillText(`${d}   →`,234,174),l.fillStyle="#f2f5f3";for(let u=0;u<2;u++){const f=s-180+u*90;l.fillRect(f-8,70,16,86),l.beginPath(),l.moveTo(f,194),l.lineTo(f-28,144),l.lineTo(f+28,144),l.closePath(),l.fill()}const h=new it(o);return h.colorSpace=Be,h.anisotropy=this.maxAniso,this.signCache.set(i,h),h}getBillboardTextures(){if(this.billboardTextures)return this.billboardTextures;const e=[{bg:"#0c1729",accent:"#00d9ff",line1:"APEX MOTORSPORT",line2:"東京スピード"},{bg:"#220b12",accent:"#ff4252",line1:"KUROHA TURBO",line2:"黒羽ターボ R35"},{bg:"#1e1306",accent:"#ffb02e",line1:"SHUTO EXPRESS",line2:"首都高速 24H"},{bg:"#091f1a",accent:"#3ef0b4",line1:"SOLAR EV-X",line2:"次世代ハイパー"},{bg:"#1b1c24",accent:"#f2f5f8",line1:"VALKYRIE AERO",line2:"極限ダウンフォース"}];return this.billboardTextures=e.map(t=>{const[i,n]=Nt(512,256);n.fillStyle=t.bg,n.fillRect(0,0,512,256),n.fillStyle=t.accent,n.fillRect(0,0,512,16),n.fillRect(0,240,512,16),n.fillRect(28,56,8,144),n.textAlign="left",n.font="bold 48px Inter, sans-serif",n.fillStyle="#ffffff",n.fillText(t.line1,56,114),n.font="bold 42px Inter, sans-serif",n.fillStyle=t.accent,n.fillText(t.line2,56,178);const s=new it(i);return s.colorSpace=Be,s}),this.billboardTextures}getTerrainTextures(e){const t=this.terrainCache.get(e);if(t)return t;const i=256,n=256,[s,a]=Nt(i,n),[o,l]=Nt(i,n),c=a.createImageData(i,n),d=l.createImageData(i,n),h=new Float32Array(i*n);for(let m=0;m<n;m++)for(let p=0;p<i;p++){const _=p/i,M=m/n,v=mi(p*.4,m*.4),x=mi(Math.floor(p/4),Math.floor(m/4)),E=Math.sin(_*Math.PI*10+Math.cos(M*Math.PI*4)*1.4)*.5+.5,R=(m*i+p)*4;if(e==="grass"){const S=x*.55+E*.45;c.data[R]=Math.round(34+S*32+(v-.5)*18),c.data[R+1]=Math.round(82+S*48+(v-.5)*24),c.data[R+2]=Math.round(36+S*22+(v-.5)*14),d.data[R]=d.data[R+1]=d.data[R+2]=Math.round(218+(v-.5)*30),h[m*i+p]=S*.65+v*.35}else if(e==="snow"){const S=E*.5+x*.5,b=v>.985?25:0;c.data[R]=Math.min(255,Math.round(216+S*28+b)),c.data[R+1]=Math.min(255,Math.round(226+S*24+b)),c.data[R+2]=Math.min(255,Math.round(240+S*15+b));const w=b>0?45:Math.round(168+S*40);d.data[R]=d.data[R+1]=d.data[R+2]=w,h[m*i+p]=S*.8+v*.2}else{const S=Math.sin(M*Math.PI*18+Math.sin(_*Math.PI*4)*1.8)*.5+.5;c.data[R]=Math.round(198+S*28+(v-.5)*16),c.data[R+1]=Math.round(150+S*24+(v-.5)*14),c.data[R+2]=Math.round(98+S*18+(v-.5)*10),d.data[R]=d.data[R+1]=d.data[R+2]=Math.round(224+(v-.5)*20),h[m*i+p]=S*.72+v*.28}c.data[R+3]=255,d.data[R+3]=255}a.putImageData(c,0,0),l.putImageData(d,0,0);const u=new it(s);u.wrapS=u.wrapT=Ge,u.repeat.set(3,3),u.colorSpace=Be,u.anisotropy=this.maxAniso;const f=new it(o);f.wrapS=f.wrapT=Ge,f.repeat.set(3,3),f.colorSpace=Zt;const g=Qn(h,i,n,e==="sand"?2.2:1.5);g.repeat.set(3,3);const y={map:u,normalMap:g,roughnessMap:f};return this.terrainCache.set(e,y),y}getBuildingFacadeSets(){if(this.buildingFacadeSets)return this.buildingFacadeSets;const e=this.getBuildingWindowTextures(),t=[{wall:"#1b2838",lit:["#9be7ff","#d8f4ff","#65c4ff"],cols:16,rows:24},{wall:"#282220",lit:["#ffdfad","#ffc37a","#fff1d6"],cols:8,rows:16},{wall:"#202630",lit:["#ffffff","#ffd6a5","#bde0fe"],cols:12,rows:20}];return this.buildingFacadeSets=[e,...t.map(i=>{const[a,o]=Nt(256,256),[l,c]=Nt(256,256),[d,h]=Nt(256,256);o.fillStyle=i.wall,o.fillRect(0,0,256,256),c.fillStyle="#000000",c.fillRect(0,0,256,256),h.fillStyle="#484848",h.fillRect(0,0,256,256);const u=256/i.cols,f=256/i.rows;for(let p=0;p<i.rows;p++)for(let _=0;_<i.cols;_++){const M=mi(_*2.3+i.cols,p*3.1+i.rows),v=_*u+2,x=p*f+2,E=Math.max(2,u-4),R=Math.max(2,f-4),S=M<.42;o.fillStyle=S?"#465d78":"#10161f",o.fillRect(v,x,E,R),h.fillStyle="#181818",h.fillRect(v,x,E,R),S&&(c.fillStyle=i.lit[Math.floor(M*10)%i.lit.length],c.globalAlpha=.55+mi(p,_)*.4,c.fillRect(v,x,E,R),c.globalAlpha=1)}const g=new it(a);g.wrapS=g.wrapT=Ge,g.colorSpace=Be;const y=new it(l);y.wrapS=y.wrapT=Ge,y.colorSpace=Be;const m=new it(d);return m.wrapS=m.wrapT=Ge,m.colorSpace=Zt,{map:g,emissiveMap:y,roughnessMap:m,normalMap:e.normalMap}})],this.buildingFacadeSets}getLightPoolTexture(){if(this.lightPoolTex)return this.lightPoolTex;const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),i=t.createRadialGradient(64,64,4,64,64,62);i.addColorStop(0,"rgba(255, 224, 168, 0.55)"),i.addColorStop(.45,"rgba(255, 198, 128, 0.18)"),i.addColorStop(1,"rgba(255, 180, 90, 0.0)"),t.fillStyle=i,t.fillRect(0,0,128,128);const n=new it(e);return n.colorSpace=Be,this.lightPoolTex=n,n}dispose(){const e=t=>{t&&(t.map.dispose(),t.normalMap.dispose(),t.roughnessMap.dispose(),t.emissiveMap?.dispose())};this.asphaltCache.forEach(e),this.asphaltCache.clear(),this.terrainCache.forEach(e),this.terrainCache.clear(),e(this.concreteSet),e(this.guardrailSet),e(this.tunnelTileSet),e(this.buildingWindowSet),this.buildingFacadeSets?.forEach((t,i)=>{i>0&&e(t)}),this.lightPoolTex?.dispose(),this.signCache.forEach(t=>t.dispose()),this.signCache.clear(),this.billboardTextures?.forEach(t=>t.dispose())}}function Rc(r,e){if(e===ud)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Po||e===nh){let t=r.getIndex();if(t===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const i=t.count-2,n=[];if(e===Po)for(let a=1;a<=i;a++)n.push(t.getX(0)),n.push(t.getX(a)),n.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(n.push(t.getX(a)),n.push(t.getX(a+1)),n.push(t.getX(a+2))):(n.push(t.getX(a+2)),n.push(t.getX(a+1)),n.push(t.getX(a)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class ey extends Mn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ry(t)}),this.register(function(t){return new ay(t)}),this.register(function(t){return new my(t)}),this.register(function(t){return new gy(t)}),this.register(function(t){return new yy(t)}),this.register(function(t){return new ly(t)}),this.register(function(t){return new cy(t)}),this.register(function(t){return new hy(t)}),this.register(function(t){return new dy(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new uy(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new py(t)}),this.register(function(t){return new fy(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new _y(t)}),this.register(function(t){return new vy(t)})}load(e,t,i,n){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Vs.extractUrlBase(e);a=Vs.resolveURL(c,this.path)}else a=Vs.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){n?n(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new js(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(d){t(d),s.manager.itemEnd(e)},o)}catch(d){o(d)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Lh){try{a[nt.KHR_BINARY_GLTF]=new My(e)}catch(h){n&&n(h);return}s=JSON.parse(a[nt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Iy(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let d=0;d<s.extensionsUsed.length;++d){const h=s.extensionsUsed[d],u=s.extensionsRequired||[];switch(h){case nt.KHR_MATERIALS_UNLIT:a[h]=new ny;break;case nt.KHR_DRACO_MESH_COMPRESSION:a[h]=new wy(s,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:a[h]=new by;break;case nt.KHR_MESH_QUANTIZATION:a[h]=new xy;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){const i=this;return new Promise(function(n,s){i.parse(e,t,n,s)})}}function ty(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class iy{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let n=t.cache.get(i);if(n)return n;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const d=new ye(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],qt);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gs(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Hu(d),c.distance=h;break;case"spot":c=new bh(d),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class ny{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return qe}extendParams(e,t,i){const n=[];e.color=new ye(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],qt),e.opacity=a[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",s.baseColorTexture,Be))}return Promise.all(n)}}class sy{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class ry{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(o,o)}return Promise.all(s)}}class ay{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class oy{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class ly{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=n.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],qt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Be)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class cy{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class hy{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(o[0],o[1],o[2],qt),Promise.all(s)}}class dy{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=n.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class uy{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(o[0],o[1],o[2],qt),a.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Be)),Promise.all(s)}}class fy{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class py{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const s=[],a=n.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class my{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;const s=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class gy{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=n.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class yy{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=n.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class _y{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=n.byteOffset||0,c=n.byteLength||0,d=n.count,h=n.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,h,u,n.mode,n.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(d*h);return a.decodeGltfBuffer(new Uint8Array(f),d,h,u,n.mode,n.filter),f})})}else return null}}class vy{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const n=t.meshes[i.mesh];for(const c of n.primitives)if(c.mode!==wi.TRIANGLES&&c.mode!==wi.TRIANGLE_STRIP&&c.mode!==wi.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(d=>(l[c]=d,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const d=c.pop(),h=d.isGroup?d.children:[d],u=c[0].count,f=[];for(const g of h){const y=new ze,m=new C,p=new Gt,_=new C(1,1,1),M=new _u(g.geometry,g.material,u);for(let v=0;v<u;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,y.compose(m,p,_));for(const v in l)if(v==="_COLOR_0"){const x=l[v];M.instanceColor=new Do(x.array,x.itemSize,x.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);St.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const Lh="glTF",Fs=12,Cc={JSON:1313821514,BIN:5130562};class My{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Fs),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Lh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const n=this.header.length-Fs,s=new DataView(e,Fs);let a=0;for(;a<n;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===Cc.JSON){const c=new Uint8Array(e,Fs+a,o);this.content=i.decode(c)}else if(l===Cc.BIN){const c=Fs+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class wy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,n=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const d in a){const h=Fo[d]||d.toLowerCase();o[h]=a[d]}for(const d in e.attributes){const h=Fo[d]||d.toLowerCase();if(a[d]!==void 0){const u=i.accessors[e.attributes[d]],f=ds[u.componentType];c[h]=f.name,l[h]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(d){return new Promise(function(h,u){n.decodeDracoFile(d,function(f){for(const g in f.attributes){const y=f.attributes[g],m=l[g];m!==void 0&&(y.normalized=m)}h(f)},o,c,qt,u)})})}}class by{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class xy{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}}class Dh extends Js{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,n){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,d=n-t,h=(i-t)/d,u=h*h,f=u*h,g=e*c,y=g-c,m=-2*f+3*u,p=f-u,_=1-m,M=p-u+h;for(let v=0;v!==o;v++){const x=a[y+v+o],E=a[y+v+l]*d,R=a[g+v+o],S=a[g+v]*d;s[v]=_*x+M*E+m*R+p*S}return s}}const Sy=new Gt;class Ty extends Dh{interpolate_(e,t,i,n){const s=super.interpolate_(e,t,i,n);return Sy.fromArray(s).normalize().toArray(s),s}}const wi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ds={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pc={9728:si,9729:Ht,9984:Kc,9985:Ur,9986:Bs,9987:Ui},Lc={33071:Ni,33648:Wr,10497:Ge},Ua={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},un={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ey={CUBICSPLINE:void 0,LINEAR:Ks,STEP:qs},Fa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ay(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new te({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:tn})),r.DefaultMaterial}function Rn(r,e,t){for(const i in t.extensions)r[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ji(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ry(r,e,t){let i=!1,n=!1,s=!1;for(let c=0,d=e.length;c<d;c++){const h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(n=!0),h.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,d=e.length;c<d;c++){const h=e[c];if(i){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;a.push(u)}if(n){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;o.push(u)}if(s){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const d=c[0],h=c[1],u=c[2];return i&&(r.morphAttributes.position=d),n&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function Cy(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)r.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Py(r){let e;const t=r.extensions&&r.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ba(t.attributes):e=r.indices+":"+Ba(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,n=r.targets.length;i<n;i++)e+=":"+Ba(r.targets[i]);return e}function Ba(r){let e="";const t=Object.keys(r).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+r[t[i]]+";";return e}function Bo(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ly(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Dy=new ze;class Iy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ty,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||s&&a<98?this.textureLoader=new Bu(this.options.manager):this.textureLoader=new Wu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new js(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return Rn(s,o,n),ji(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=t.length;n<s;n++){const a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,s=e.length;n<s;n++){const a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const n=i.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,d]of a.children.entries())s(d,o.children[c])};return s(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const n=e(t[i]);if(n)return n}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let n=0;n<t.length;n++){const s=e(t[n]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);const n=this.options;return new Promise(function(s,a){i.load(Vs.resolveURL(t.uri,n.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const n=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(e){const t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){const a=Ua[n.type],o=ds[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new gt(c,a,l))}const s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=Ua[n.type],c=ds[n.componentType],d=c.BYTES_PER_ELEMENT,h=d*l,u=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,g=n.normalized===!0;let y,m;if(f&&f!==h){const p=Math.floor(u/f),_="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+p+":"+n.count;let M=t.cache.get(_);M||(y=new c(o,p*f,n.count*f/d),M=new fu(y,f/d),t.cache.add(_,M)),m=new jo(M,l,u%f/d,g)}else o===null?y=new c(n.count*l):y=new c(o,u,n.count*l),m=new gt(y,l,g);if(n.sparse!==void 0){const p=Ua.SCALAR,_=ds[n.sparse.indices.componentType],M=n.sparse.indices.byteOffset||0,v=n.sparse.values.byteOffset||0,x=new _(a[1],M,n.sparse.count*p),E=new c(a[2],v,n.sparse.count*l);o!==null&&(m=new gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,S=x.length;R<S;R++){const b=x[R];if(m.setX(b,E[R*l]),l>=2&&m.setY(b,E[R*l+1]),l>=3&&m.setZ(b,E[R*l+2]),l>=4&&m.setW(b,E[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){const n=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(d){d.flipY=!1,d.name=a.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const u=(s.samplers||{})[a.sampler]||{};return d.magFilter=Pc[u.magFilter]||Ht,d.minFilter=Pc[u.minFilter]||Ui,d.wrapS=Lc[u.wrapS]||Ge,d.wrapT=Lc[u.wrapT]||Ge,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==si&&d.minFilter!==Ht,n.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,n=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=n.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const u=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(l).then(function(h){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(y){const m=new Ft(y);m.needsUpdate=!0,u(m)}),t.load(Vs.resolveURL(h,s.path),g,void 0,f)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),ji(h,a),h.userData.mimeType=a.mimeType||Ly(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,i,n){const s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[nt.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const n=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Zr,Bi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new Qo,Bi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||s||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return te}loadMaterial(e){const t=this,i=this.json,n=this.extensions,s=i.materials[e];let a;const o={},l=s.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){const h=n[nt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{const h=s.pbrMetallicRoughness||{};if(o.color=new ye(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],qt),o.opacity=u[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Be)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Rt);const d=s.alphaMode||Fa.OPAQUE;if(d===Fa.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===Fa.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==qe&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ce(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==qe&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==qe){const h=s.emissiveFactor;o.emissive=new ye().setRGB(h[0],h[1],h[2],qt)}return s.emissiveTexture!==void 0&&a!==qe&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Be)),Promise.all(c).then(function(){const h=new a(o);return s.name&&(h.name=s.name),ji(h,s),t.associations.set(h,{materials:e}),s.extensions&&Rn(n,h,s),h})}createUniqueName(e){const t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,n=this.primitiveCache;function s(o){return i[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Dc(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],d=Py(c),h=n[d];if(h)a.push(h.promise);else{let u;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=Dc(new xt,c,t),n[d]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,n=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const d=a[l].material===void 0?Ay(this.cache):this.getDependency("material",a[l].material);o.push(d)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),d=l[l.length-1],h=[];for(let f=0,g=d.length;f<g;f++){const y=d[f],m=a[f];let p;const _=c[f];if(m.mode===wi.TRIANGLES||m.mode===wi.TRIANGLE_STRIP||m.mode===wi.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new mu(y,_):new D(y,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===wi.TRIANGLE_STRIP?p.geometry=Rc(p.geometry,nh):m.mode===wi.TRIANGLE_FAN&&(p.geometry=Rc(p.geometry,Po));else if(m.mode===wi.LINES)p=new yh(y,_);else if(m.mode===wi.LINE_STRIP)p=new el(y,_);else if(m.mode===wi.LINE_LOOP)p=new wu(y,_);else if(m.mode===wi.POINTS)p=new tl(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Cy(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),ji(p,s),m.extensions&&Rn(n,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&Rn(n,h[0],s),h[0];const u=new $e;s.extensions&&Rn(n,u,s),t.associations.set(u,{meshes:e});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}loadCamera(e){let t;const i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ni(oe.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new Qr(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ji(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let n=0,s=t.joints.length;n<s;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){const s=n.pop(),a=n,o=[],l=[];for(let c=0,d=a.length;c<d;c++){const h=a[c];if(h){o.push(h);const u=new ze;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Zo(o,l)})}loadAnimation(e){const t=this.json,i=this,n=t.animations[e],s=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],d=[];for(let h=0,u=n.channels.length;h<u;h++){const f=n.channels[h],g=n.samplers[f.sampler],y=f.target,m=y.node,p=n.parameters!==void 0?n.parameters[g.input]:g.input,_=n.parameters!==void 0?n.parameters[g.output]:g.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(g),d.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],g=h[2],y=h[3],m=h[4],p=[];for(let _=0,M=u.length;_<M;_++){const v=u[_],x=f[_],E=g[_],R=y[_],S=m[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const b=i._createAnimationTracks(v,x,E,R,S);if(b)for(let w=0;w<b.length;w++)p.push(b[w])}return new Pu(s,void 0,p)})}createNodeMesh(e){const t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){const a=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){const t=this.json,i=this,n=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,d=o.length;c<d;c++)a.push(i.getDependency("node",o[c]));const l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const d=c[0],h=c[1],u=c[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,Dy)});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}_loadNodeShallow(e){const t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?n.createUniqueName(s.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(n.getDependency("camera",s.camera).then(function(c){return n._getNodeRef(n.cameraCache,s.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let d;if(s.isBone===!0?d=new gh:c.length>1?d=new $e:c.length===1?d=c[0]:d=new St,d!==c[0])for(let h=0,u=c.length;h<u;h++)d.add(c[h]);if(s.name&&(d.userData.name=s.name,d.name=a),ji(d,s),s.extensions&&Rn(i,d,s),s.matrix!==void 0){const h=new ze;h.fromArray(s.matrix),d.applyMatrix4(h)}else s.translation!==void 0&&d.position.fromArray(s.translation),s.rotation!==void 0&&d.quaternion.fromArray(s.rotation),s.scale!==void 0&&d.scale.fromArray(s.scale);return n.associations.has(d)||n.associations.set(d,{}),n.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],n=this,s=new $e;i.name&&(s.name=n.createUniqueName(i.name)),ji(s,i),i.extensions&&Rn(t,s,i);const a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let d=0,h=l.length;d<h;d++)s.add(l[d]);const c=d=>{const h=new Map;for(const[u,f]of n.associations)(u instanceof Bi||u instanceof Ft)&&h.set(u,f);return d.traverse(u=>{const f=n.associations.get(u);f!=null&&h.set(u,f)}),h};return n.associations=c(s),s})}_createAnimationTracks(e,t,i,n,s){const a=[],o=e.name?e.name:e.uuid,l=[];un[s.path]===un.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let c;switch(un[s.path]){case un.weights:c=vs;break;case un.rotation:c=Ms;break;case un.position:case un.scale:c=ws;break;default:switch(i.itemSize){case 1:c=vs;break;case 2:case 3:default:c=ws;break}break}const d=n.interpolation!==void 0?Ey[n.interpolation]:Ks,h=this._getArrayFromAccessor(i);for(let u=0,f=l.length;u<f;u++){const g=new c(l[u]+"."+un[s.path],t.array,h,d);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Bo(t.constructor),n=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)n[s]=t[s]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const n=this instanceof Ms?Ty:Dh;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ky(r,e,t){const i=e.attributes,n=new sn;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){const d=Bo(ds[o.componentType]);n.min.multiplyScalar(d),n.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new C,l=new C;for(let c=0,d=s.length;c<d;c++){const h=s[c];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const y=Bo(ds[u.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}r.boundingBox=n;const a=new Oi;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=a}function Dc(r,e,t){const i=e.attributes,n=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in i){const o=Fo[a]||a.toLowerCase();o in r.attributes||n.push(s(i[a],o))}if(e.indices!==void 0&&!r.index){const a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});n.push(a)}return at.workingColorSpace!==qt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),ji(r,e),ky(r,e,t),Promise.all(n).then(function(){return e.targets!==void 0?Ry(r,e.targets,t):r})}const Oa=new WeakMap;class Ny extends Mn{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,i,n){const s=new js(this.manager);s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,a=>{this.parse(a,t,n)},i,n)}parse(e,t,i=()=>{}){this.decodeDracoFile(e,t,null,null,Be,i).catch(i)}decodeDracoFile(e,t,i,n,s=qt,a=()=>{}){const o={attributeIDs:i||this.defaultAttributeIDs,attributeTypes:n||this.defaultAttributeTypes,useUniqueIDs:!!i,vertexColorSpace:s};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){const i=JSON.stringify(t);if(Oa.has(e)){const l=Oa.get(e);if(l.key===i)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let n;const s=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(s,a).then(l=>(n=l,new Promise((c,d)=>{n._callbacks[s]={resolve:c,reject:d},n.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{n&&s&&this._releaseTask(n,s)}),Oa.set(e,{key:i,promise:o}),o}_createGeometry(e){const t=new xt;e.index&&t.setIndex(new gt(e.index.array,1));for(let i=0;i<e.attributes.length;i++){const n=e.attributes[i],s=n.name,a=n.array,o=n.itemSize,l=new gt(a,o);s==="color"&&(this._assignVertexColorSpace(l,n.vertexColorSpace),l.normalized=!(a instanceof Float32Array)),t.setAttribute(s,l)}return t}_assignVertexColorSpace(e,t){if(t!==Be)return;const i=new ye;for(let n=0,s=e.count;n<s;n++)i.fromBufferAttribute(e,n),at.toWorkingColorSpace(i,Be),e.setXYZ(n,i.r,i.g,i.b)}_loadLibrary(e,t){const i=new js(this.manager);return i.setPath(this.decoderPath),i.setResponseType(t),i.setWithCredentials(this.withCredentials),new Promise((n,s)=>{i.load(e,n,void 0,s)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(i=>{const n=i[0];e||(this.decoderConfig.wasmBinary=i[1]);const s=Uy.toString(),a=["/* draco decoder */",n,"","/* worker */",s.substring(s.indexOf("{")+1,s.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const n=new Worker(this.workerSourceURL);n._callbacks={},n._taskCosts={},n._taskLoad=0,n.postMessage({type:"init",decoderConfig:this.decoderConfig}),n.onmessage=function(s){const a=s.data;switch(a.type){case"decode":n._callbacks[a.id].resolve(a);break;case"error":n._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(n)}else this.workerPool.sort(function(n,s){return n._taskLoad>s._taskLoad?-1:1});const i=this.workerPool[this.workerPool.length-1];return i._taskCosts[e]=t,i._taskLoad+=t,i})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function Uy(){let r,e;onmessage=function(a){const o=a.data;switch(o.type){case"init":r=o.decoderConfig,e=new Promise(function(d){r.onModuleLoaded=function(h){d({draco:h})},DracoDecoderModule(r)});break;case"decode":const l=o.buffer,c=o.taskConfig;e.then(d=>{const h=d.draco,u=new h.Decoder;try{const f=t(h,u,new Int8Array(l),c),g=f.attributes.map(y=>y.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{h.destroy(u)}});break}};function t(a,o,l,c){const d=c.attributeIDs,h=c.attributeTypes;let u,f;const g=o.GetEncodedGeometryType(l);if(g===a.TRIANGULAR_MESH)u=new a.Mesh,f=o.DecodeArrayToMesh(l,l.byteLength,u);else if(g===a.POINT_CLOUD)u=new a.PointCloud,f=o.DecodeArrayToPointCloud(l,l.byteLength,u);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||u.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const y={index:null,attributes:[]};for(const m in d){const p=self[h[m]];let _,M;if(c.useUniqueIDs)M=d[m],_=o.GetAttributeByUniqueId(u,M);else{if(M=o.GetAttributeId(u,a[d[m]]),M===-1)continue;_=o.GetAttribute(u,M)}const v=n(a,o,u,m,p,_);m==="color"&&(v.vertexColorSpace=c.vertexColorSpace),y.attributes.push(v)}return g===a.TRIANGULAR_MESH&&(y.index=i(a,o,u)),a.destroy(u),y}function i(a,o,l){const d=l.num_faces()*3,h=d*4,u=a._malloc(h);o.GetTrianglesUInt32Array(l,h,u);const f=new Uint32Array(a.HEAPF32.buffer,u,d).slice();return a._free(u),{array:f,itemSize:1}}function n(a,o,l,c,d,h){const u=h.num_components(),g=l.num_points()*u,y=g*d.BYTES_PER_ELEMENT,m=s(a,d),p=a._malloc(y);o.GetAttributeDataArrayForAllPoints(l,h,m,y,p);const _=new d(a.HEAPF32.buffer,p,g).slice();return a._free(p),{name:c,array:_,itemSize:u}}function s(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}function Ic(r,e=28){const t=r.length,i=[],n=[],s=[];for(let c=0;c<t;c++){const d=r[c],h=c/(t-1);for(let u=0;u<=e;u++){const f=u/e,g=f*Math.PI*2,y=Math.sin(g),m=Math.cos(g);let p=0,_=0;if(m>=0){const M=Math.pow(m,.7),v=d.halfWMid*(1-M*.25)+d.halfWTop*(M*.25);p=Math.sign(y)*Math.pow(Math.abs(y),.74)*v;const x=(1-Math.abs(y))*d.crown;_=d.yMid+Math.pow(m,.62)*(d.yTop-d.yMid)+x*m}else{const M=-m,v=Math.pow(M,.85),x=d.halfWMid*(1-v*.14)+d.halfWBottom*(v*.14);p=Math.sign(y)*Math.pow(Math.abs(y),.78)*x,_=d.yMid-Math.pow(M,.74)*(d.yMid-d.yBottom)}i.push(p,_,d.z),n.push(f,h)}}const a=e+1;for(let c=0;c<t-1;c++)for(let d=0;d<e;d++){const h=c*a+d,u=h+1,f=h+a,g=f+1;s.push(h,f,u,u,f,g)}const o=(c,d)=>{const h=r[c],u=i.length/3;i.push(0,(h.yBottom+h.yTop)*.5,h.z),n.push(.5,.5);const f=c*a;for(let g=0;g<e;g++)d?s.push(u,f+g+1,f+g):s.push(u,f+g,f+g+1)};o(0,!1),o(t-1,!0);const l=new xt;return l.setAttribute("position",new yt(i,3)),l.setAttribute("uv",new yt(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function Fy(){const r=document.createElement("canvas");r.width=128,r.height=256;const e=r.getContext("2d"),t=e.createRadialGradient(64,128,18,64,128,62);t.addColorStop(0,"rgba(0,0,0,0.92)"),t.addColorStop(.55,"rgba(0,0,0,0.52)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.save(),e.scale(1,2),e.fillRect(0,0,128,128),e.restore();const i=new it(r);return i.colorSpace=Be,i}function By(){const r=document.createElement("canvas");r.width=64,r.height=64;const e=r.getContext("2d");e.fillStyle="#12151a",e.fillRect(0,0,64,64);for(let i=0;i<64;i+=8)for(let n=0;n<64;n+=8)e.fillStyle=(n+i)/8%2===0?"#242a34":"#14171d",e.fillRect(n,i,6,4),e.fillStyle=(n+i)/8%2===0?"#181c23":"#2a313c",e.fillRect(n,i+4,6,4);const t=new it(r);return t.wrapS=Ge,t.wrapT=Ge,t.repeat.set(6,6),t.colorSpace=Be,t}function Oy(){const r=document.createElement("canvas");r.width=128,r.height=64;const e=r.getContext("2d");e.clearRect(0,0,128,64);for(let i=0;i<28;i++){e.strokeStyle=i%3===0?"rgba(180,190,200,0.8)":"rgba(18,18,22,0.85)",e.lineWidth=1+Math.random()*2.5;const n=8+Math.random()*48;e.beginPath(),e.moveTo(4+Math.random()*20,n),e.lineTo(75+Math.random()*48,n+(Math.random()-.5)*14),e.stroke()}const t=new it(r);return t.colorSpace=Be,t}class zy{gltfLoader;dracoLoader;shadowTex;carbonTex;scrapeTex;constructor(){this.gltfLoader=new ey,this.dracoLoader=new Ny,this.dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/"),this.gltfLoader.setDRACOLoader(this.dracoLoader),this.shadowTex=Fy(),this.carbonTex=By(),this.scrapeTex=Oy()}async loadVehicle(e,t){if(e.glbPath&&e.glbPath.trim().length>0)try{const n=await this.gltfLoader.loadAsync(e.glbPath),s=this.bindGLTFVehicle(n.scene,e);return this.applyPaint(s,t??{color:e.defaultColor,finish:e.defaultFinish,caliperColor:e.defaultCaliper,wheelTint:e.defaultWheelTint,underglowColor:"",windowTint:.86,spoilerStyle:"default",racingStripe:e.archetype==="muscle_gt"}),s}catch(n){console.warn(`[VehicleLoader] Failed loading ${e.glbPath}, using procedural hypercar:`,n)}const i=this.buildHypercar(e);return this.applyPaint(i,t??{color:e.defaultColor,finish:e.defaultFinish,caliperColor:e.defaultCaliper,wheelTint:e.defaultWheelTint,underglowColor:"",windowTint:.86,spoilerStyle:"default",racingStripe:e.archetype==="muscle_gt"}),i}bindGLTFVehicle(e,t){const i=new $e,n=new $e;i.add(n),n.add(e);const s=[],a=[],o=[];e.traverse(_=>{if(_ instanceof D){_.castShadow=!0,_.receiveShadow=!0;const M=Array.isArray(_.material)?_.material:[_.material];for(const v of M)v.name===t.nodes.bodyMaterial&&v instanceof Xt?s.push(v):v.name===t.nodes.headlights&&v instanceof te?a.push(v):v.name===t.nodes.brakeLights&&v instanceof te&&o.push(v)}});const l=_=>{const M=e.getObjectByName(_)??new $e,v=new $e;return v.position.copy(M.position),M.position.set(0,0,0),v.add(M),n.add(v),{pivot:v,spinner:M}},c=l(t.nodes.wheels.fl),d=l(t.nodes.wheels.fr),h=l(t.nodes.wheels.rl),u=l(t.nodes.wheels.rr),f=e.getObjectByName(t.nodes.steeringWheel)??new $e,g=e.getObjectByName(t.nodes.cockpitAnchor)??new St;g.parent||(g.position.set(-.34,1,-.05),n.add(g));const{canvas:y,ctx:m,texture:p}=this.createDashCanvas();return{root:i,bodyGroup:n,bodyMesh:null,bodyOrigPositions:null,wingGroup:null,stripeGroup:null,underglowMesh:null,glassMaterial:null,scrapeDecals:[],damage:{front:0,rear:0,left:0,right:0,total:0},bodyMaterials:s,wheelPivots:{fl:c.pivot,fr:d.pivot,rl:h.pivot,rr:u.pivot},wheelSpinners:{fl:c.spinner,fr:d.spinner,rl:h.spinner,rr:u.spinner},wheelMaterials:[],caliperMaterials:[],brakeDiscMaterials:[],steeringWheel:f,headlightMeshes:[],headlightMaterials:a,brakeLightMaterials:o,headlightBeams:[],headlightCones:[],exhaustTips:[],nitroFlames:[],exteriorCabinMeshes:[],cockpitAnchor:g,dashSpeedCanvas:y,dashSpeedCtx:m,dashSpeedTexture:p,spec:t}}createDashCanvas(){const e=document.createElement("canvas");e.width=256,e.height=96;const t=e.getContext("2d"),i=new it(e);return i.colorSpace=Be,{canvas:e,ctx:t,texture:i}}updateDashDisplay(e,t,i,n){const s=e.dashSpeedCtx;s.fillStyle="#070b12",s.fillRect(0,0,256,96);const a=Math.round(232*Math.min(1,Math.max(0,n)));s.fillStyle="#182233",s.fillRect(12,10,232,10),s.fillStyle=n>.88?"#ff3a3a":n>.65?"#ffaa2b":"#28d8ff",s.fillRect(12,10,a,10),s.fillStyle="#f4f8ff",s.font='bold 50px "JetBrains Mono", monospace',s.textAlign="right",s.fillText(Math.round(t).toString(),170,74),s.fillStyle="#7a90b0",s.font="bold 14px Inter, sans-serif",s.textAlign="left",s.fillText("KM/H",176,52),s.fillStyle="#ffb347",s.font='bold 30px "Chakra Petch", sans-serif',s.fillText(i<=0?"N":`G${i}`,176,80),e.dashSpeedTexture.needsUpdate=!0}buildHypercar(e){const t=new $e,i=new $e;t.add(i);const{length:n,width:s,height:a}=e.dimensions,o=s*.5,l=n*.5,c=e.archetype==="hyper_curve",d=e.archetype==="wedge_v12",h=e.archetype==="track_gt",u=e.archetype==="jdm_coupe",f=e.archetype==="muscle_gt",g=c,y=d||h,m=h,p=d,_=c&&!e.isElectric,M=new Xt({color:e.defaultColor,metalness:.88,roughness:.12,clearcoat:1,clearcoatRoughness:.025,reflectivity:1,envMapIntensity:1.85}),v=new Xt({color:"#11151d",metalness:.72,roughness:.18,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.5}),x=new te({map:this.carbonTex,color:"#1b1f27",metalness:.44,roughness:.3,envMapIntensity:1.25}),E=new te({color:"#e5ecf6",metalness:.96,roughness:.1}),R=new te({color:"#090b0f",metalness:.3,roughness:.72}),S=new Xt({color:"#09111f",metalness:.38,roughness:.03,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.92,envMapIntensity:2.2}),b=new te({color:"#f5fbff",emissive:"#dff2ff",emissiveIntensity:4,roughness:.08}),w=new te({color:"#7a0a10",emissive:"#ff1b2d",emissiveIntensity:3.2,roughness:.14}),P=new te({color:e.defaultWheelTint,metalness:.92,roughness:.18,envMapIntensity:1.6}),k=new te({color:"#14161a",metalness:.06,roughness:.78}),N=new te({color:e.defaultCaliper,metalness:.55,roughness:.24}),z=new te({color:"#8f98a6",metalness:.92,roughness:.22,emissive:"#ff4a00",emissiveIntensity:0}),H=new te({color:"#181b21",roughness:.85}),U=g?.88:.8,$=g?.48:.4,W=g?.92:.87,ie=[{z:-l,halfWBottom:o*.76,halfWMid:o*.82,halfWTop:o*(g?.68:.72),yBottom:.19,yMid:.3,yTop:$,crown:g?.06:.02},{z:-l+.36,halfWBottom:o*.93,halfWMid:o*.98,halfWTop:o*.88,yBottom:.17,yMid:.4,yTop:$+.14,crown:g?.07:.03},{z:-l+.98,halfWBottom:o*.98,halfWMid:o*1.05,halfWTop:o*.95,yBottom:.17,yMid:.52,yTop:U-.11,crown:.05},{z:-.78,halfWBottom:o*.92,halfWMid:o*.96,halfWTop:o*.88,yBottom:.17,yMid:.52,yTop:U-.05,crown:.04},{z:0,halfWBottom:o*W,halfWMid:o*(W+.03),halfWTop:o*.88,yBottom:.17,yMid:.52,yTop:U-.03,crown:.03},{z:.88,halfWBottom:o*1,halfWMid:o*1.08,halfWTop:o*.99,yBottom:.18,yMid:.55,yTop:U+.03,crown:.04},{z:l-.52,halfWBottom:o*.98,halfWMid:o*1.04,halfWTop:o*.96,yBottom:.21,yMid:.54,yTop:U-.01,crown:.03},{z:l-.08,halfWBottom:o*.9,halfWMid:o*.96,halfWTop:o*.88,yBottom:.25,yMid:.5,yTop:U-.08,crown:.02},{z:l,halfWBottom:o*.86,halfWMid:o*.9,halfWTop:o*.82,yBottom:.26,yMid:.48,yTop:U-.12,crown:.01}],ne=Ic(ie,y?18:28),de=new Float32Array(ne.getAttribute("position").array),be=new D(ne,M);if(be.castShadow=!0,be.receiveShadow=!0,i.add(be),g){for(const ut of[-1,1]){const ot=new D(new yn(.46,.032,10,24,Math.PI*1.15),E);ot.rotation.y=ut>0?Math.PI/2:-Math.PI/2,ot.rotation.z=(ut>0,-Math.PI*.58),ot.position.set(ut*(o*.96),.56,.05),i.add(ot);const Kt=new D(new j(.08,.48,1.38),v);Kt.position.set(ut*(o*.95),.54,.92),i.add(Kt)}const Te=new D(new yn(.24,.038,10,22,Math.PI*1.2),E);Te.rotation.z=-Math.PI*.1,Te.position.set(0,.34,-l-.01);const ge=new D(new Zs(.23,18),R);ge.position.set(0,.34,-l-.02),ge.rotation.y=Math.PI,i.add(Te,ge);const Ie=new D(new j(.05,.06,1.45),E);Ie.position.set(0,a-.02,.85),Ie.rotation.x=.18,i.add(Ie)}const Ae=[{z:g?-1.16:-1.32,halfWBottom:o*.72,halfWMid:o*.68,halfWTop:o*.54,yBottom:U-.1,yMid:U-.04,yTop:U+.02,crown:.03},{z:-.44,halfWBottom:o*.76,halfWMid:o*.72,halfWTop:o*.55,yBottom:U-.05,yMid:U+.18,yTop:a-.03,crown:.05},{z:.22,halfWBottom:o*.75,halfWMid:o*.7,halfWTop:o*.53,yBottom:U-.04,yMid:U+.19,yTop:a,crown:.05},{z:.9,halfWBottom:o*.72,halfWMid:o*.66,halfWTop:o*.48,yBottom:U-.03,yMid:U+.1,yTop:a-.17,crown:.03},{z:1.62,halfWBottom:o*.62,halfWMid:o*.56,halfWTop:o*.42,yBottom:U-.06,yMid:U-.01,yTop:U+.03,crown:.02}],q=new D(Ic(Ae,y?14:20),S);q.castShadow=!0,i.add(q);const ee=new D(new j(s*.5,.052,g?.92:.78),m?x:g?v:M);if(ee.position.set(0,a+.005,-.06),ee.castShadow=!0,i.add(ee),y){for(let Te=0;Te<5;Te++){const ge=new D(new j(s*.48,.028,.13),x);ge.position.set(0,a-.18-Te*.048,.92+Te*.21),ge.rotation.x=.24,i.add(ge)}for(const Te of[-1,1]){const ge=new D(new j(.11,.34,.76),x);ge.position.set(Te*(o*.95),.48,.2),ge.rotation.y=Te*.12,i.add(ge)}}const le=new D(new j(s*1.04,.045,.58),x);le.position.set(0,.15,-l+.16),i.add(le);const se=new D(new j(s*1.02,.018,.08),N);se.position.set(0,.152,-l-.11),i.add(se);for(const Te of[-1,1]){const ge=new D(new j(.15,.052,e.wheelbase-.32),x);ge.position.set(Te*(o*.98),.16,0);const Ie=new D(new j(.22,.068,.16),x);Ie.position.set(Te*(o*.96),U+.04,-.68);const ut=new D(new j(.16,.032,.06),x);ut.position.set(Te*(o*.84),U-.01,-.68),i.add(ge,Ie,ut)}const Me=new D(new j(s*.92,.23,.34),x);Me.position.set(0,.24,l-.02),i.add(Me);for(let Te=-3;Te<=3;Te++){const ge=new D(new j(.032,.22,.38),R);ge.position.set(Te*(s*.125),.24,l+.05),i.add(ge)}let Se=null;if(m||p||_||u||f){Se=new $e;const Te=m?s*1.12:u?s*.98:p?s*.96:s*.9,ge=m?a+.07:u?U+.32:p?U+.28:f?U+.1:U+.16,Ie=m?.42:u?.32:.26,ut=new D(new j(Te,.042,Ie),f?M:x);ut.position.set(0,ge,l-.12),ut.rotation.x=m?.14:.08,ut.castShadow=!0,Se.add(ut);for(const ot of[-1,1]){const Kt=new D(new j(.04,ge-U+.1,.2),x);Kt.position.set(ot*(Te*.28),(ge+U-.04)*.5,l-.16);const di=new D(new j(.035,m?.34:.18,Ie+.12),m||u?M:x);di.position.set(ot*(Te*.5),ge-.02,l-.12),Se.add(Kt,di)}i.add(Se)}if(f)for(const Te of[-.18,.18]){const ge=new D(new j(.22,.02,n*.92),v);ge.position.set(Te,U-.01,0),i.add(ge)}if(m){const Te=new D(new j(.045,.26,1),x);Te.position.set(0,a-.14,.9),i.add(Te)}const Re=[],He=g?.52:.44,Le=-l+.28;for(const Te of[-1,1])if(y){const ge=new D(new j(.42,.048,.12),b);ge.position.set(Te*(o*.65),He,Le-.06),ge.rotation.y=Te*-.26;const Ie=new D(new j(.24,.042,.1),b);Ie.position.set(Te*(o*.56),He+.055,Le-.02),Ie.rotation.z=Te*.52,i.add(ge,Ie),Re.push(ge)}else if(u||f){const ge=new D(new j(.46,.1,.12),b);ge.position.set(Te*(o*.66),He+.04,Le-.05),i.add(ge),Re.push(ge)}else for(let ge=0;ge<4;ge++){const Ie=new D(new j(.075,.048,.09),b);Ie.position.set(Te*(o*.52+ge*.095),He,Le-.06+ge*.025),i.add(Ie),ge===0&&Re.push(Ie)}const st=new D(new j(s*.88,.28,.1),R);st.position.set(0,U-.24,l+.02),i.add(st);const I=l+.08;if(g){const Te=new D(new j(s*.84,.058,.08),w);Te.position.set(0,U-.21,I),i.add(Te);for(const ge of[-1,1]){const Ie=new D(new j(.18,.09,.09),w);Ie.position.set(ge*(o*.72),U-.21,I+.004),i.add(Ie)}}else if(u)for(const Te of[-1,1])for(const ge of[.46,.72]){const Ie=new D(new yn(.082,.022,8,20),w);Ie.position.set(Te*(o*ge),U-.22,I),i.add(Ie)}else if(f)for(const Te of[-1,1])for(const ge of[.42,.58,.74]){const Ie=new D(new j(.06,.16,.08),w);Ie.position.set(Te*(o*ge),U-.22,I),i.add(Ie)}else for(const Te of[-1,1]){const ge=new D(new j(.26,.052,.08),w);ge.position.set(Te*(o*.44),U-.22,I);const Ie=new D(new j(.26,.048,.08),w);Ie.position.set(Te*(o*.68),U-.15,I),Ie.rotation.z=Te*.48;const ut=new D(new j(.26,.048,.08),w);ut.position.set(Te*(o*.68),U-.29,I),ut.rotation.z=Te*-.48,i.add(ge,Ie,ut)}const Ct=[],Qe=[],et=new Tt(.062,.068,.2,y?6:16);et.rotateX(Math.PI/2);const ke=new te({color:"#dce4ef",metalness:.96,roughness:.14}),_t=new Ii(.11,1.4,12);_t.rotateX(Math.PI/2),_t.translate(0,0,.68);const De=new qe({color:e.isElectric?"#00e5ff":"#35a8ff",transparent:!0,opacity:0,blending:Fi,depthWrite:!1}),L=_||f?[-.3,-.14,.14,.3]:p||u?[-.26,.26]:m?[-.18,.18]:[],T=p?U-.22:m?.38:.27;for(const Te of L){const ge=new D(et,ke);ge.position.set(Te,T,l+.11),i.add(ge),Ct.push(ge);const Ie=new D(_t,De.clone());Ie.position.copy(ge.position),Ie.visible=!1,i.add(Ie),Qe.push(Ie)}const G=new qe({map:this.scrapeTex,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),J=[],Q=(Te,ge,Ie,ut)=>{const ot=new D(new Lt(Te,ge),G.clone());ot.position.set(Ie[0],Ie[1],Ie[2]),ot.rotation.y=ut,ot.visible=!1,i.add(ot),J.push(ot)};Q(1.1,.36,[0,.42,-l-.04],Math.PI),Q(1.2,.36,[0,.48,l+.12],0),Q(1.4,.38,[-o-.02,.48,-.15],-Math.PI/2),Q(1.4,.38,[o+.02,.48,-.15],Math.PI/2);const Y=Math.max(U-.02,a-.28),Pe=new D(new j(s*.68,.22,.4),H);Pe.position.set(0,Y-.08,-.68),i.add(Pe);const{canvas:ue,ctx:we,texture:rt}=this.createDashCanvas(),ae=new D(new Lt(.34,.125),new qe({map:rt}));ae.position.set(-.34,Y+.05,-.49),ae.rotation.x=-.14,i.add(ae);const _e=new $e;_e.position.set(-.34,Y-.02,-.34),_e.add(new D(new yn(.145,.019,10,24),x),new D(new j(.11,.07,.03),H));const Ne=new D(new j(.025,.042,.04),N);Ne.position.set(0,.145,0),_e.add(Ne),i.add(_e);const Oe=new St;Oe.position.set(-.34,Y+.22,.12),i.add(Oe);const ve=(Te,ge)=>{const Ie=new $e,ut=new $e,ot=e.wheelRadius,Kt=ge?.35:.29,di=Te?-1:1,Es=new Tt(ot,ot,Kt,32);Es.rotateZ(Math.PI/2);const rn=new D(Es,k);rn.castShadow=!0,rn.receiveShadow=!0,ut.add(rn);const Un=new D(new yn(ot*.75,.02,10,28),E);Un.rotation.y=Math.PI/2,Un.position.x=di*(Kt*.48),ut.add(Un);const As=new Tt(ot*.73,ot*.73,Kt*.9,24,1,!0);As.rotateZ(Math.PI/2),ut.add(new D(As,P));const tr=y?5:10,ta=new j(.036,ot*.7,y?.068:.034);for(let B=0;B<tr;B++){const V=B/tr*Math.PI*2,X=new D(ta,P);X.position.set(di*(Kt*.39),Math.cos(V)*ot*.35,Math.sin(V)*ot*.35),X.rotation.x=V,ut.add(X)}const ir=new Tt(ot*.16,ot*.18,.06,16);ir.rotateZ(Math.PI/2);const nr=new D(ir,N);nr.position.x=di*(Kt*.42),ut.add(nr);const sr=new Tt(ot*.56,ot*.56,.04,24);sr.rotateZ(Math.PI/2);const rr=new D(sr,z);rr.position.x=di*(Kt*.16),ut.add(rr);const A=new D(new j(.1,ot*.44,ot*.25),N);return A.position.set(di*(Kt*.22),.06,ge?-ot*.38:ot*.38),Ie.add(A),Ie.add(ut),{pivot:Ie,spinner:ut}},tt=-e.wheelbase*.5,je=e.wheelbase*.5,ht=e.trackWidth*.5+.1,F=ve(!0,!1);F.pivot.position.set(-ht,e.wheelRadius,tt);const ce=ve(!1,!1);ce.pivot.position.set(ht,e.wheelRadius,tt);const K=ve(!0,!0);K.pivot.position.set(-ht-.04,e.wheelRadius,je);const Z=ve(!1,!0);Z.pivot.position.set(ht+.04,e.wheelRadius,je),t.add(F.pivot,ce.pivot,K.pivot,Z.pivot);const pe=[],fe=[],We=new Ii(3.2,26,20,1,!0);We.rotateX(Math.PI/2),We.translate(0,0,-13);const Et=new Jt({transparent:!0,depthWrite:!1,blending:Fi,side:Rt,uniforms:{uColor:{value:new ye("#dceeff")}},vertexShader:`
        varying vec2 vUv; varying vec3 vNormal; varying vec3 vViewDir;
        void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vNormal = normalize(normalMatrix * normal); vViewDir = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }
      `,fragmentShader:`
        uniform vec3 uColor; varying vec2 vUv; varying vec3 vNormal; varying vec3 vViewDir;
        void main() { float df = pow(clamp(vUv.y, 0.0, 1.0), 1.8) * (1.0 - smoothstep(0.92, 1.0, vUv.y)); float ef = pow(abs(dot(vNormal, vViewDir)), 1.65); gl_FragColor = vec4(uColor, df * ef * 0.14); }
      `});for(const Te of[-1,1]){const ge=new bh("#eef6ff",42,72,Math.PI*.22,.62,1.25);ge.position.set(Te*(o*.66),He,Le-.15),ge.target.position.set(Te*1.1,0,-36),i.add(ge,ge.target),pe.push(ge);const Ie=new D(We,Et);Ie.position.set(Te*(o*.66),He-.02,Le-.22),Ie.rotation.x=-.07,i.add(Ie),fe.push(Ie)}const Dt=new D(new Lt(s*1.38,n*1.24),new qe({map:this.shadowTex,transparent:!0,depthWrite:!1,opacity:.72}));Dt.rotation.x=-Math.PI/2,Dt.position.y=.025,t.add(Dt);const dt=new qe({map:this.shadowTex,color:"#00d4ff",transparent:!0,opacity:.72,blending:Fi,depthWrite:!1}),Vt=new D(new Lt(s*1.65,n*1.32),dt);Vt.rotation.x=-Math.PI/2,Vt.position.y=.032,Vt.visible=!1,t.add(Vt);const ri=new $e;for(const Te of[-.18,.18]){const ge=new D(new j(.2,.022,n*.9),v);ge.position.set(Te,U+.012,0),ri.add(ge)}return ri.visible=f,i.add(ri),{root:t,bodyGroup:i,bodyMesh:be,bodyOrigPositions:de,wingGroup:Se,stripeGroup:ri,underglowMesh:Vt,glassMaterial:S,scrapeDecals:J,damage:{front:0,rear:0,left:0,right:0,total:0},bodyMaterials:[M],wheelPivots:{fl:F.pivot,fr:ce.pivot,rl:K.pivot,rr:Z.pivot},wheelSpinners:{fl:F.spinner,fr:ce.spinner,rl:K.spinner,rr:Z.spinner},wheelMaterials:[P],caliperMaterials:[N],brakeDiscMaterials:[z],steeringWheel:_e,headlightMeshes:Re,headlightMaterials:[b],brakeLightMaterials:[w],headlightBeams:pe,headlightCones:fe,exhaustTips:Ct,nitroFlames:Qe,exteriorCabinMeshes:[q,ee],cockpitAnchor:Oe,dashSpeedCanvas:ue,dashSpeedCtx:we,dashSpeedTexture:rt,spec:e}}applyImpactDamage(e,t,i){const n=Math.max(.06,i*.36),s=Math.min(1,e.damage[t]+n);e.damage[t]=s,e.damage.total=Math.min(1,e.damage.total+i*.28);const a=t==="front"?0:t==="rear"?1:t==="left"?2:3,o=e.scrapeDecals[a];if(o&&(o.visible=s>.1,o.material.opacity=Math.min(.92,s*1.15)),t==="rear"&&e.wingGroup&&s>.25&&(e.wingGroup.rotation.z=.08*s,e.wingGroup.rotation.x=-.06*s),t==="front"&&s>.55&&e.headlightMeshes[0]&&(e.headlightMeshes[0].visible=!1),!e.bodyMesh||!e.bodyOrigPositions)return;const l=e.bodyMesh.geometry.getAttribute("position"),c=l.array,d=e.bodyOrigPositions,{length:h,width:u}=e.spec.dimensions,f=h*.5,g=u*.5;for(let y=0;y<l.count;y++){const m=y*3,p=d[m],_=d[m+1],M=d[m+2];let v=0;const x=.65+.35*Math.sin(p*17.3+M*13.7+_*9.1);if(t==="front"&&M<-f*.45){const E=oe.clamp((-M-f*.45)/(f*.55),0,1);v=E*E*s*.28*x,c[m+2]=Math.max(c[m+2],M+v),c[m+1]=_+v*.14}else if(t==="rear"&&M>f*.45){const E=oe.clamp((M-f*.45)/(f*.55),0,1);v=E*E*s*.24*x,c[m+2]=Math.min(c[m+2],M-v)}else t==="left"&&p<-g*.55?(v=oe.clamp((-p-g*.55)/(g*.52),0,1)*s*.22*x,c[m]=Math.max(c[m],p+v)):t==="right"&&p>g*.55&&(v=oe.clamp((p-g*.55)/(g*.52),0,1)*s*.22*x,c[m]=Math.min(c[m],p-v))}l.needsUpdate=!0,e.bodyMesh.geometry.computeVertexNormals()}repairVehicle(e){if(e.damage={front:0,rear:0,left:0,right:0,total:0},e.bodyMesh&&e.bodyOrigPositions){const t=e.bodyMesh.geometry.getAttribute("position");t.array.set(e.bodyOrigPositions),t.needsUpdate=!0,e.bodyMesh.geometry.computeVertexNormals()}e.wingGroup&&e.wingGroup.rotation.set(0,0,0);for(const t of e.headlightMeshes)t.visible=!0;for(const t of e.scrapeDecals)t.visible=!1,t.material.opacity=0}applyPaint(e,t){const n={metallic:{metalness:.88,roughness:.12,clearcoat:1,clearcoatRoughness:.025,iridescence:0},matte:{metalness:.18,roughness:.68,clearcoat:.1,clearcoatRoughness:.45,iridescence:0},pearlescent:{metalness:.78,roughness:.1,clearcoat:1,clearcoatRoughness:.02,iridescence:1}}[t.finish];for(const s of e.bodyMaterials)s.color.set(t.color),s.metalness=n.metalness,s.roughness=n.roughness,s.clearcoat=n.clearcoat,s.clearcoatRoughness=n.clearcoatRoughness,s.iridescence=n.iridescence,s.needsUpdate=!0;for(const s of e.caliperMaterials)s.color.set(t.caliperColor);for(const s of e.wheelMaterials)s.color.set(t.wheelTint);if(e.underglowMesh){const s=!!t.underglowColor;e.underglowMesh.visible=s,s&&e.underglowMesh.material.color.set(t.underglowColor)}if(e.glassMaterial&&(e.glassMaterial.opacity=Math.max(.35,Math.min(.96,t.windowTint??.86)),e.glassMaterial.needsUpdate=!0),e.stripeGroup&&(e.stripeGroup.visible=!!t.racingStripe),e.wingGroup)if(t.spoilerStyle==="none")e.wingGroup.visible=!1;else{e.wingGroup.visible=!0;const s=t.spoilerStyle==="gt_wing"?1.18:t.spoilerStyle==="ducktail"?.65:1,a=t.spoilerStyle==="gt_wing"?1.12:t.spoilerStyle==="ducktail"?.88:1;e.wingGroup.scale.set(a,s,1)}}setLightsState(e,t,i,n){const s=t?n?4.2:1.6:.08;for(const o of e.headlightMaterials)o.emissiveIntensity=s;for(const o of e.headlightBeams)o.visible=t&&n;for(const o of e.headlightCones)o.visible=t&&n;const a=i?7:t?3.2:1.2;for(const o of e.brakeLightMaterials)o.emissiveIntensity=a}disposeRig(e){e.dashSpeedTexture.dispose(),e.root.traverse(t=>{if(t instanceof D){t.geometry.dispose();const i=Array.isArray(t.material)?t.material:[t.material];for(const n of i)n.dispose()}})}}class Hy{ctx=null;masterGain=null;engineGain=null;engineFilter=null;dryGain=null;wetGain=null;osc1=null;osc2=null;oscSub=null;evOsc=null;windGain=null;windFilter=null;screechGain=null;screechFilter=null;noiseBuffer=null;volume=.7;muted=!1;profile="jdm_turbo";initialized=!1;lastWhooshTime=0;unlock(){if(this.initialized){this.ctx?.state==="suspended"&&this.ctx.resume();return}try{const e=window.AudioContext||window.webkitAudioContext,t=new e;this.ctx=t;const i=t.createGain();i.gain.value=this.muted?0:this.volume,i.connect(t.destination),this.masterGain=i;const n=t.createGain();n.gain.value=1,n.connect(i),this.dryGain=n;const s=t.createGain();s.gain.value=0;const a=t.createConvolver();a.buffer=this.createTunnelImpulse(t,1.35),s.connect(a),a.connect(i),this.wetGain=s,this.noiseBuffer=this.createNoiseBuffer(t,2);const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=900,o.Q.value=2.2;const l=t.createGain();l.gain.value=.001,o.connect(l),l.connect(n),l.connect(s),this.engineFilter=o,this.engineGain=l;const c=t.createOscillator();c.type="sawtooth";const d=t.createOscillator();d.type="triangle";const h=t.createOscillator();h.type="sine";const u=t.createOscillator();u.type="sine";const f=t.createGain();f.gain.value=.45;const g=t.createGain();g.gain.value=0,c.connect(o),d.connect(o),h.connect(f),f.connect(o),u.connect(g),g.connect(o),c.start(),d.start(),h.start(),u.start(),this.osc1=c,this.osc2=d,this.oscSub=h,this.evOsc=u;const y=t.createBufferSource();y.buffer=this.noiseBuffer,y.loop=!0;const m=t.createBiquadFilter();m.type="bandpass",m.frequency.value=500,m.Q.value=.8;const p=t.createGain();p.gain.value=0,y.connect(m),m.connect(p),p.connect(n),y.start(),this.windFilter=m,this.windGain=p;const _=t.createBufferSource();_.buffer=this.noiseBuffer,_.loop=!0;const M=t.createBiquadFilter();M.type="bandpass",M.frequency.value=1850,M.Q.value=6.5;const v=t.createGain();v.gain.value=0,_.connect(M),M.connect(v),v.connect(n),v.connect(s),_.start(),this.screechFilter=M,this.screechGain=v,this.initialized=!0}catch{}}createNoiseBuffer(e,t){const i=Math.floor(e.sampleRate*t),n=e.createBuffer(1,i,e.sampleRate),s=n.getChannelData(0);for(let a=0;a<i;a++)s[a]=Math.random()*2-1;return n}createTunnelImpulse(e,t){const i=Math.floor(e.sampleRate*t),n=e.createBuffer(2,i,e.sampleRate);for(let s=0;s<2;s++){const a=n.getChannelData(s);for(let o=0;o<i;o++)a[o]=(Math.random()*2-1)*Math.pow(1-o/i,2.3)}return n}setProfile(e){this.profile=e}setVolume(e,t){this.volume=Math.max(0,Math.min(1,e)),this.muted=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.04)}update(e,t,i,n,s,a,o,l,c){if(!this.initialized||!this.ctx||!this.engineGain||!this.osc1||!this.osc2||!this.oscSub||!this.evOsc||!this.engineFilter)return;const d=this.ctx.currentTime;if(!c){this.engineGain.gain.setTargetAtTime(.001,d,.1),this.windGain?.gain.setTargetAtTime(0,d,.1),this.screechGain?.gain.setTargetAtTime(0,d,.1);return}const h=Math.max(.05,Math.min(1.1,t/Math.max(1e3,i)));if(this.profile==="ev_hyper"){const g=120+h*1150;this.osc1.type="sine",this.osc2.type="triangle",this.osc1.frequency.setTargetAtTime(g,d,.03),this.osc2.frequency.setTargetAtTime(g*2.02,d,.03),this.oscSub.frequency.setTargetAtTime(g*.5,d,.03),this.evOsc.frequency.setTargetAtTime(g*1.5,d,.03),this.engineFilter.frequency.setTargetAtTime(600+h*2200,d,.04),this.engineGain.gain.setTargetAtTime(.04+n*.08+(a?.05:0),d,.05)}else{const g=this.profile==="v12_scream"?78+h*290:this.profile==="track_aero"?88+h*315:54+h*205;this.osc1.type="sawtooth",this.osc2.type=this.profile==="jdm_turbo"?"square":"sawtooth",this.osc1.frequency.setTargetAtTime(g,d,.025),this.osc2.frequency.setTargetAtTime(g*(this.profile==="v12_scream"?1.5:1.008),d,.025),this.oscSub.frequency.setTargetAtTime(g*.5,d,.025),this.evOsc.frequency.setTargetAtTime(g*2,d,.025),this.engineFilter.frequency.setTargetAtTime(340+h*2100+n*900+(a?800:0),d,.04),this.engineGain.gain.setTargetAtTime(.08+n*.14+h*.06+(a?.05:0),d,.04)}this.wetGain?.gain.setTargetAtTime(o?.58:.02,d,.18),this.dryGain?.gain.setTargetAtTime(o?.85:1,d,.18);const u=Math.max(0,Math.min(.22,(e-50)/300*.2));this.windGain?.gain.setTargetAtTime(u,d,.08),this.windFilter?.frequency.setTargetAtTime(320+e*4.2,d,.08);const f=s?Math.min(.11,.04+e/260*.06):0;this.screechGain?.gain.setTargetAtTime(f,d,.05),this.screechFilter?.frequency.setTargetAtTime(1600+Math.min(800,e*2.2),d,.05),l<7&&e>120&&d-this.lastWhooshTime>.35&&(this.playTrafficWhoosh(e),this.lastWhooshTime=d)}playShiftPop(){if(!this.ctx||!this.noiseBuffer||!this.dryGain||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(this.profile==="jdm_turbo"?2400:1200,e),i.frequency.exponentialRampToValueAtTime(420,e+.16),i.Q.value=3.2;const n=this.ctx.createGain();n.gain.setValueAtTime(.18,e),n.gain.exponentialRampToValueAtTime(.001,e+.18),t.connect(i),i.connect(n),n.connect(this.dryGain),t.start(e),t.stop(e+.19)}playCollision(e){if(!this.ctx||!this.noiseBuffer||!this.dryGain||this.muted)return;const t=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(700+e*900,t),n.frequency.exponentialRampToValueAtTime(120,t+.25);const s=this.ctx.createGain();s.gain.setValueAtTime(.28*e,t),s.gain.exponentialRampToValueAtTime(.001,t+.26),i.connect(n),n.connect(s),s.connect(this.dryGain),i.start(t),i.stop(t+.28)}playTrafficWhoosh(e){if(!this.ctx||!this.noiseBuffer||!this.dryGain||this.muted)return;const t=this.ctx.currentTime,i=this.ctx.createBufferSource();i.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass";const s=600+e*3;n.frequency.setValueAtTime(s,t),n.frequency.exponentialRampToValueAtTime(220,t+.34),n.Q.value=1.6;const a=this.ctx.createGain();a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(.14,t+.06),a.gain.exponentialRampToValueAtTime(.001,t+.35),i.connect(n),n.connect(a),a.connect(this.dryGain),i.start(t),i.stop(t+.36)}musicEnabled=!0;musicTimer=0;musicStep=0;setMusicEnabled(e){this.musicEnabled=e}tickMusic(e,t,i){if(!this.initialized||!this.ctx||!this.dryGain||this.muted||!this.musicEnabled||!t)return;const n=i?.145:.175;if(this.musicTimer+=e,this.musicTimer<n)return;this.musicTimer-=n;const s=this.ctx.currentTime,a=[55,55,65.4,55,49,49,58.2,65.4],o=[220,261.6,329.6,392,220,293.6,329.6,440],l=this.musicStep%8;if(this.musicStep++,l%2===0){const h=this.ctx.createOscillator();h.type="triangle",h.frequency.setValueAtTime(a[l],s);const u=this.ctx.createGain();u.gain.setValueAtTime(.055,s),u.gain.exponentialRampToValueAtTime(.001,s+n*.9),h.connect(u),u.connect(this.dryGain),h.start(s),h.stop(s+n)}const c=this.ctx.createOscillator();c.type="sine",c.frequency.setValueAtTime(o[l]*(i?1.122:1),s);const d=this.ctx.createGain();d.gain.setValueAtTime(.022,s),d.gain.exponentialRampToValueAtTime(.001,s+n*.72),c.connect(d),d.connect(this.dryGain),c.start(s),c.stop(s+n)}playTone(e,t=.16,i="triangle",n=.16,s){if(!this.initialized||!this.ctx||!this.dryGain||this.muted)return;const a=this.ctx.currentTime,o=this.ctx.createOscillator();o.type=i,o.frequency.setValueAtTime(e,a),s&&o.frequency.exponentialRampToValueAtTime(s,a+t);const l=this.ctx.createGain();l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l),l.connect(this.dryGain),o.start(a),o.stop(a+t+.02)}playCountdownBeep(e){e?(this.playTone(880,.34,"triangle",.22),this.playTone(1320,.38,"sine",.14)):this.playTone(440,.18,"triangle",.18)}playNearMissChime(e){const t=520+Math.min(6,e)*70;this.playTone(t,.16,"sine",.14,t*1.4)}playCoin(){this.playTone(980,.1,"sine",.12),setTimeout(()=>this.playTone(1480,.14,"sine",.11),55)}playBoostPad(){this.playTone(220,.36,"sawtooth",.12,880)}playOvertake(){this.playTone(660,.14,"triangle",.12,990)}playTakedown(){this.playCollision(.9),this.playTone(180,.34,"sawtooth",.16,72),this.playTone(580,.22,"triangle",.12,880)}playSpeedCam(){this.playTone(1600,.09,"square",.09,900)}playHorn(){!this.initialized||!this.ctx||!this.dryGain||this.muted||(this.playTone(392,.22,"sawtooth",.1),this.playTone(494,.22,"sawtooth",.09))}playGarageRev(){this.playTone(110,.42,"sawtooth",.14,340),setTimeout(()=>this.playShiftPop(),400)}playVictoryFanfare(){[523,659,784,1046].forEach((e,t)=>{setTimeout(()=>this.playTone(e,.32,"triangle",.16),t*115)})}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}const za=["chase_near","chase_far","bumper","cockpit","look_back"],Gy={chase_near:"Chase Near",chase_far:"Chase Far",bumper:"Hood",cockpit:"Cockpit",look_back:"Rear"};class Vy{mode="chase_near";forceLookBack=!1;shakeIntensity=0;currentPos=new C(0,14,10);currentLook=new C(0,11,-10);desiredPos=new C;desiredLook=new C;tmpOffset=new C;tmpLookOffset=new C;baseFov=62;cycleMode(){const e=za.indexOf(this.mode);return this.mode=za[(e+1)%za.length],this.mode}addShake(e){this.shakeIntensity=Math.min(1,this.shakeIntensity+e)}snapTo(e,t,i){this.computeTargets(t,i),this.currentPos.copy(this.desiredPos),this.currentLook.copy(this.desiredLook),e.position.copy(this.currentPos),e.lookAt(this.currentLook)}computeTargets(e,t){const i=e.worldQuat,n=e.worldPos,s=oe.clamp(e.getSpeedKmh()/350,0,1),a=this.forceLookBack?"look_back":this.mode;a==="look_back"?(this.tmpOffset.set(0,2.35,-5.8),this.tmpLookOffset.set(0,1,24),this.desiredPos.copy(n).add(this.tmpOffset.applyQuaternion(i)),this.desiredLook.copy(n).add(this.tmpLookOffset.applyQuaternion(i))):a==="chase_near"?(this.tmpOffset.set(0,2.25+s*.25,6.2+(e.nitroActive?.85:0)+s*.55),this.tmpLookOffset.set(0,1.05,-14),this.desiredPos.copy(n).add(this.tmpOffset.applyQuaternion(i)),this.desiredLook.copy(n).add(this.tmpLookOffset.applyQuaternion(i))):a==="chase_far"?(this.tmpOffset.set(0,3.4+s*.4,9.2+(e.nitroActive?1.1:0)+s*.8),this.tmpLookOffset.set(0,1.1,-18),this.desiredPos.copy(n).add(this.tmpOffset.applyQuaternion(i)),this.desiredLook.copy(n).add(this.tmpLookOffset.applyQuaternion(i))):a==="bumper"?(this.tmpOffset.set(0,.92,-1.65),this.tmpLookOffset.set(0,.78,-28),this.desiredPos.copy(n).add(this.tmpOffset.applyQuaternion(i)),this.desiredLook.copy(n).add(this.tmpLookOffset.applyQuaternion(i))):(t.cockpitAnchor.getWorldPosition(this.desiredPos),this.tmpLookOffset.set(-.34,t.cockpitAnchor.position.y-.04,-26),this.desiredLook.copy(n).add(this.tmpLookOffset.applyQuaternion(i)))}update(e,t,i,n){this.computeTargets(i,n);const s=this.mode==="bumper"||this.mode==="cockpit";if(s)this.currentPos.copy(this.desiredPos),this.currentLook.copy(this.desiredLook);else{const f=1-Math.exp(-10.5*e),g=1-Math.exp(-14*e);this.currentPos.lerp(this.desiredPos,f),this.currentLook.lerp(this.desiredLook,g)}const a=i.getSpeedKmh(),o=this.baseFov+oe.clamp(a/350,0,1)*(s?16:13)+(i.nitroActive?8.5:0);t.fov=oe.lerp(t.fov,o,Math.min(1,e*6)),t.updateProjectionMatrix(),this.shakeIntensity=Math.max(0,this.shakeIntensity-e*3.2);const l=(Math.random()-.5)*this.shakeIntensity*.48,c=(Math.random()-.5)*this.shakeIntensity*.42,d=a>250?(a-250)/150*.025:0,h=(Math.random()-.5)*d,u=(Math.random()-.5)*d;t.position.set(this.currentPos.x+l+h,this.currentPos.y+c+u,this.currentPos.z),t.lookAt(this.currentLook)}}class Wy{spec;x=-60;z=-120;y=0;vy=0;airborne=!1;yaw=0;speed=0;gear=1;rpm=1e3;nitro=1;nitroActive=!1;drifting=!1;steerAngle=0;wheelSpin=0;bodyPitch=0;bodyRoll=0;engineMult=1;nitroCapMult=1;gripMult=1;steerSensitivity=1;distanceM=0;peakSpeedKmh=0;wrecked=!1;worldPos=new C;worldQuat=new Gt;euler=new xi(0,0,0,"YXZ");constructor(e){this.spec=e,this.reset(-60,120,0)}setSpec(e){this.spec=e}reset(e,t,i=0){this.x=e,this.z=t,this.y=0,this.vy=0,this.airborne=!1,this.yaw=i,this.speed=0,this.gear=1,this.rpm=this.spec.idleRpm,this.distanceM=0,this.peakSpeedKmh=0,this.wrecked=!1,this.syncTransform()}step(e,t,i,n,s){const a=this.wrecked?0:t.throttle,o=this.wrecked?.65:t.brake,l=this.wrecked?0:oe.clamp(t.steer*this.steerSensitivity,-1,1);t.nitro&&!this.wrecked&&this.nitro>.03?(this.nitroActive=!0,this.nitro=Math.max(0,this.nitro-e*.22/this.nitroCapMult)):(this.nitroActive=!1,this.nitro=Math.min(1,this.nitro+e*(this.drifting?.24:.11)*this.nitroCapMult));const c=!this.wrecked&&o>.2&&a<.05&&this.speed<=.4,d=(this.spec.topSpeedKmh*.78*this.engineMult+(this.nitroActive?28:0))/3.6;let h=0;if(c||this.speed<-.2)this.gear=-1,h=a>.1?26:o>.1?-14:6;else{const v=(24+this.spec.stats.acceleration*.16)*this.engineMult*n*this.gripMult;h=(this.nitroActive?Math.max(a,1):a)*v+(this.nitroActive?14:0),o>.05&&(h-=o*36),t.handbrake&&(h-=Math.sign(this.speed)*14),h-=this.speed*.26,this.speed>d&&(h=Math.min(h,-4)),this.gear=Math.max(1,Math.min(this.spec.gears,1+Math.floor(Math.abs(this.speed)/14)))}this.speed=oe.clamp(this.speed+h*e,-14,d+8),Math.abs(this.speed)<.08&&a<.05&&!c&&(this.speed=0);const u=(t.handbrake?2.85:2.15)*(.45+.55*Math.min(1,Math.abs(this.speed)/12)),f=this.speed>=-.1?1:-1;!this.airborne&&Math.abs(this.speed)>.2&&(this.yaw-=l*u*f*e),this.steerAngle=oe.lerp(this.steerAngle,-l*.48,Math.min(1,e*14)),this.drifting=!this.airborne&&Math.abs(this.speed)>15&&(t.handbrake||Math.abs(l)>.85&&Math.abs(this.speed)>28);const g=-Math.sin(this.yaw)*this.speed*e,y=-Math.cos(this.yaw)*this.speed*e;this.x+=g,this.z+=y,this.distanceM+=Math.hypot(g,y);let m=0;for(const v of i.speedBreakers)Math.abs(this.x-v.x)<v.halfW&&Math.abs(this.z-v.z)<v.halfD&&(m=v.height,!this.airborne&&Math.abs(this.speed)>24&&(this.airborne=!0,this.vy=oe.clamp(Math.abs(this.speed)*.22,5,13)));this.airborne?(this.vy-=15.8*e,this.y+=this.vy*e,this.y<=m&&this.vy<0&&(this.y=m,this.vy=0,this.airborne=!1)):this.y=oe.lerp(this.y,m,Math.min(1,e*16));const p=332;Math.abs(this.x)>p&&(this.x=Math.sign(this.x)*p,this.speed*=.65),Math.abs(this.z)>p&&(this.z=Math.sign(this.z)*p,this.speed*=.65);const _=1.6;for(const v of i.colliders)if(this.x>v.minX-_&&this.x<v.maxX+_&&this.z>v.minZ-_&&this.z<v.maxZ+_){const x=Math.abs(this.x-(v.minX-_)),E=Math.abs(v.maxX+_-this.x),R=Math.abs(this.z-(v.minZ-_)),S=Math.abs(v.maxZ+_-this.z),b=Math.min(x,E,R,S),w=new C;b===x?(this.x=v.minX-_,w.set(-1,0,0)):b===E?(this.x=v.maxX+_,w.set(1,0,0)):b===R?(this.z=v.minZ-_,w.set(0,0,-1)):(this.z=v.maxZ+_,w.set(0,0,1));const P=oe.clamp(Math.abs(this.speed)/48,.14,.92);this.speed*=.45,s({zone:"front",intensity:P,worldPos:new C(this.x,this.y+.6,this.z),normal:w})}this.rpm=oe.lerp(this.rpm,Math.min(this.spec.maxRpm,this.spec.idleRpm+Math.abs(this.speed)/65*this.spec.redlineRpm+a*900),Math.min(1,e*14)),this.wheelSpin+=this.speed/this.spec.wheelRadius*e,this.bodyRoll=oe.lerp(this.bodyRoll,l*Math.min(1,Math.abs(this.speed)/18)*.055,Math.min(1,e*10)),this.bodyPitch=oe.lerp(this.bodyPitch,this.airborne?-this.vy*.018:-h*.002,Math.min(1,e*10));const M=Math.abs(this.speed)*3.6;M>this.peakSpeedKmh&&(this.peakSpeedKmh=M),this.syncTransform()}syncTransform(){this.worldPos.set(this.x,this.y,this.z),this.euler.set(0,this.yaw,0,"YXZ"),this.worldQuat.setFromEuler(this.euler)}getSpeedKmh(){return Math.abs(this.speed)*3.6}}function fn(r,e){const t=document.createElement("canvas");return t.width=r,t.height=e,[t,t.getContext("2d")]}function Ha(r,e){const t=Math.sin(r*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}class Xy{tokyoAsphalt;jaipurAsphalt;sidewalkTokyo;sidewalkJaipur;jaipurPinkWall;jaipurBazaarFront;hawaMahalFacade;tokyoNeonSigns;tokyoShopfront;crossingTex;scrambleTex;shopAwningColors=["#e11d48","#f59e0b","#0284c7","#16a34a","#ea580c","#9333ea"];constructor(){this.tokyoAsphalt=this.makeAsphalt("#1c2028","#e5e7eb"),this.jaipurAsphalt=this.makeAsphalt("#322e2d","#f5e6cf"),this.sidewalkTokyo=this.makeSidewalk("#3d434f","#2d323c"),this.sidewalkJaipur=this.makeSidewalk("#c99a83","#b07b64"),this.jaipurPinkWall=this.makeJaipurPinkWall(),this.jaipurBazaarFront=this.makeJaipurBazaarFront(),this.hawaMahalFacade=this.makeHawaMahalFacade(),this.tokyoShopfront=this.makeTokyoShopfront(),this.tokyoNeonSigns=this.makeTokyoNeonSigns(),this.crossingTex=this.makeCrosswalkTexture(!1),this.scrambleTex=this.makeCrosswalkTexture(!0)}makeAsphalt(e,t){const[i,n]=fn(256,256);n.fillStyle=e,n.fillRect(0,0,256,256);for(let a=0;a<4200;a++){const o=Math.random()*256,l=Math.random()*256,c=Math.floor(20+Math.random()*28);n.fillStyle=`rgba(${c+10},${c+10},${c+14},0.28)`,n.fillRect(o,l,2,2)}n.fillStyle=t,n.fillRect(8,0,5,256),n.fillRect(243,0,5,256);for(let a=0;a<256;a+=64)n.fillStyle="#facc15",n.fillRect(124,a+8,8,36);const s=new it(i);return s.wrapS=s.wrapT=Ge,s.colorSpace=Be,s}makeSidewalk(e,t){const[i,n]=fn(128,128);n.fillStyle=e,n.fillRect(0,0,128,128),n.strokeStyle=t,n.lineWidth=2;for(let a=0;a<=128;a+=32)n.beginPath(),n.moveTo(a,0),n.lineTo(a,128),n.stroke(),n.beginPath(),n.moveTo(0,a),n.lineTo(128,a),n.stroke();const s=new it(i);return s.wrapS=s.wrapT=Ge,s.repeat.set(6,6),s.colorSpace=Be,s}makeJaipurPinkWall(){const[e,t]=fn(256,256);t.fillStyle="#cf7466",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=24){const s=(Ha(1,n)-.5)*18;t.fillStyle=`rgb(${207+s},${116+s*.7},${102+s*.6})`,t.fillRect(0,n,256,23),t.fillStyle="rgba(110, 42, 34, 0.25)",t.fillRect(0,n+23,256,1)}t.fillStyle="#f6e7d4",t.fillRect(0,4,256,5),t.fillRect(0,126,256,4),t.fillRect(0,246,256,5);for(let n=0;n<2;n++)for(let s=0;s<4;s++){const a=s*64+32,o=n*124+98;t.fillStyle="#f6e7d4",t.beginPath(),t.arc(a,o-30,16,Math.PI,0),t.lineTo(a+16,o),t.lineTo(a-16,o),t.closePath(),t.fill(),t.fillStyle="#3b2421",t.beginPath(),t.arc(a,o-28,12,Math.PI,0),t.lineTo(a+12,o-3),t.lineTo(a-12,o-3),t.closePath(),t.fill()}const i=new it(e);return i.wrapS=i.wrapT=Ge,i.colorSpace=Be,i}makeJaipurBazaarFront(){const[e,t]=fn(256,128);t.fillStyle="#d47c6d",t.fillRect(0,0,256,128),t.fillStyle="#f8ead5",t.fillRect(0,0,256,6),t.fillRect(0,62,256,4);for(let n=0;n<3;n++){const s=n*85+42;t.fillStyle="#f8ead5",t.beginPath(),t.arc(s,88,28,Math.PI,0),t.lineTo(s+28,128),t.lineTo(s-28,128),t.closePath(),t.fill(),t.fillStyle=n%2===0?"#ffd28a":"#ffbf69",t.beginPath(),t.arc(s,90,23,Math.PI,0),t.lineTo(s+23,128),t.lineTo(s-23,128),t.closePath(),t.fill(),t.fillStyle="#f8ead5",t.fillRect(s-16,20,32,28),t.fillStyle="#472a25",t.fillRect(s-11,24,22,20)}const i=new it(e);return i.wrapS=i.wrapT=Ge,i.colorSpace=Be,i}makeHawaMahalFacade(){const[e,t]=fn(512,256);t.fillStyle="#cb6d5f",t.fillRect(0,0,512,256),t.fillStyle="#f7e6cf";for(let n=0;n<5;n++){const s=n*50+6;t.fillRect(0,s,512,4);const a=12;for(let o=0;o<a;o++){const l=o*(512/a)+21;t.fillStyle="#e08979",t.beginPath(),t.arc(l,s+20,14,Math.PI,0),t.lineTo(l+14,s+44),t.lineTo(l-14,s+44),t.closePath(),t.fill(),t.strokeStyle="#f7e6cf",t.lineWidth=2,t.stroke(),t.fillStyle=n<4?"#3c1f1c":"#ffd285",t.beginPath(),t.arc(l,s+22,8,Math.PI,0),t.lineTo(l+8,s+40),t.lineTo(l-8,s+40),t.closePath(),t.fill()}t.fillStyle="#f7e6cf"}const i=new it(e);return i.colorSpace=Be,i}makeTokyoShopfront(){const[e,t]=fn(256,256);t.fillStyle="#181e2c",t.fillRect(0,0,256,256),t.fillStyle="#0ea5e9",t.fillRect(10,178,108,66),t.fillStyle="#f59e0b",t.fillRect(138,178,108,66),t.fillStyle="#f8fafc",t.fillRect(14,184,100,14),t.fillRect(142,184,100,14);for(let n=0;n<4;n++)for(let s=0;s<6;s++){const a=Ha(s,n)>.32;t.fillStyle=a?Ha(n,s)>.5?"#fde68a":"#bae6fd":"#0f172a",t.fillRect(s*40+12,n*36+16,26,22)}const i=new it(e);return i.wrapS=i.wrapT=Ge,i.colorSpace=Be,i}makeTokyoNeonSigns(){return[{bg:"#e11d48",fg:"#ffffff",txt:"渋谷 SHIBUYA"},{bg:"#0284c7",fg:"#e0f2fe",txt:"秋葉原 AKIBA"},{bg:"#f59e0b",fg:"#111827",txt:"ラーメン RAMEN"},{bg:"#16a34a",fg:"#dcfce7",txt:"24H MARKET"},{bg:"#7c3aed",fg:"#f3e8ff",txt:"ARCADE 東京"}].map(t=>{const[i,n]=fn(128,256);n.fillStyle=t.bg,n.fillRect(0,0,128,256),n.strokeStyle="#ffffff",n.lineWidth=6,n.strokeRect(6,6,116,244),n.fillStyle=t.fg,n.font="bold 28px sans-serif",n.textAlign="center",n.textBaseline="middle",n.save(),n.translate(64,128),n.rotate(-Math.PI/2),n.fillText(t.txt,0,0),n.restore();const s=new it(i);return s.colorSpace=Be,s})}makeCrosswalkTexture(e){const[t,i]=fn(256,256);i.fillStyle="#20242c",i.fillRect(0,0,256,256),i.fillStyle="#f1f5f9";for(let s=44;s<=204;s+=22)i.fillRect(s,6,12,30),i.fillRect(s,220,12,30),i.fillRect(6,s,30,12),i.fillRect(220,s,30,12);if(e){i.save(),i.translate(128,128),i.rotate(Math.PI/4);for(let s=-80;s<=80;s+=22)i.fillRect(s,-96,11,192);i.restore()}const n=new it(t);return n.colorSpace=Be,n}dispose(){[this.tokyoAsphalt,this.jaipurAsphalt,this.sidewalkTokyo,this.sidewalkJaipur,this.jaipurPinkWall,this.jaipurBazaarFront,this.hawaMahalFacade,this.tokyoShopfront,this.crossingTex,this.scrambleTex,...this.tokyoNeonSigns].forEach(e=>e.dispose())}}const es=360,Yt=[{coord:-300,width:28,kind:"bypass",labelTokyo:"WANGAN RING BYPASS",labelJaipur:"JAIPUR RING BYPASS"},{coord:-180,width:20,kind:"boulevard",labelTokyo:"GINZA BOULEVARD",labelJaipur:"MI ROAD BOULEVARD"},{coord:-60,width:17,kind:"bazaar",labelTokyo:"SHIBUYA BAZAAR",labelJaipur:"JOHARI BAZAAR"},{coord:60,width:17,kind:"boulevard",labelTokyo:"SHINJUKU AVENUE",labelJaipur:"HAWA MAHAL ROAD"},{coord:180,width:9.5,kind:"gali",labelTokyo:"AKIBA BACK ALLEY (GALI)",labelJaipur:"OLD CITY GALI"},{coord:300,width:28,kind:"bypass",labelTokyo:"SHUTO OUTER BYPASS",labelJaipur:"SANGANER BYPASS"}];function Ga(r){const e=Math.sin(r*127.1+311.7)*43758.5453;return e-Math.floor(e)}class qy{cityId;root=new $e;colliders=[];signals=[];speedBreakers=[];textures;signalClock=0;constructor(e,t){this.cityId=e,this.textures=t,this.buildWorld()}buildWorld(){const e=this.cityId==="jaipur_city",t=new te({color:e?"#c49678":"#252a34",roughness:.94}),i=new D(new Lt(es*3.4,es*3.4),t);i.rotation.x=-Math.PI/2,i.position.y=-.08,i.receiveShadow=!0,this.root.add(i);const n=e?this.textures.jaipurAsphalt:this.textures.tokyoAsphalt,s=new te({map:n,roughness:e?.85:.52,metalness:e?.05:.18}),a=new te({map:n,roughness:e?.85:.52,metalness:e?.05:.18}),o=es*2-40;for(const x of Yt){const E=new Lt(x.width,o);E.rotateX(-Math.PI/2);const R=new D(E,a);R.position.set(x.coord,.01,0),R.receiveShadow=!0,this.root.add(R);const S=new Lt(x.width,o);S.rotateX(-Math.PI/2),S.rotateY(Math.PI/2);const b=new D(S,s);b.position.set(0,.015,x.coord),b.receiveShadow=!0,this.root.add(b)}const l=new te({color:e?"#b86254":"#475569",roughness:.78}),c=336;for(const x of[-1,1]){const E=new D(new j(c*2,2.2,2),l);E.position.set(0,1.1,x*c);const R=new D(new j(2,2.2,c*2),l);R.position.set(x*c,1.1,0),this.root.add(E,R)}const d=new qe({map:this.textures.crossingTex}),h=new qe({map:this.textures.scrambleTex}),u=new te({color:"#1e293b",metalness:.65,roughness:.4}),f=new qe({color:e?"#ffd580":"#bae6fd"});for(let x=0;x<Yt.length;x++)for(let E=0;E<Yt.length;E++){const R=Yt[x],S=Yt[E],b=R.coord,w=S.coord,P=!e&&b===-60&&w===-60,k=Math.max(R.width,S.width)+.5,N=new D(new Lt(k,k),P?h:d);if(N.rotation.x=-Math.PI/2,N.position.set(b,.03,w),this.root.add(N),R.kind!=="bypass"&&S.kind!=="bypass"&&R.kind!=="gali"&&S.kind!=="gali"&&this.addTrafficSignalIntersection(b,w,Math.max(R.width,S.width)*.5+1.2,(x+E)*3.1,u),e&&b===-60&&w===60){const H=new D(new Tt(3.2,3.6,.6,20),new te({color:"#d47c6d",roughness:.8}));H.position.set(b,.3,w);const U=new D(new Tt(.6,.85,5.2,12),new te({color:"#f8ead5",roughness:.6}));U.position.set(b,2.8,w);const $=new D(new li(1.1,12,10),new te({color:"#f59e0b",metalness:.6,roughness:.3}));$.position.set(b,5.6,w),this.root.add(H,U,$),this.colliders.push({minX:b-3.3,maxX:b+3.3,minZ:w-3.3,maxZ:w+3.3})}}const g=new te({map:e?this.textures.sidewalkJaipur:this.textures.sidewalkTokyo,roughness:.88}),y=new te({map:this.textures.tokyoShopfront,emissive:"#ffffff",emissiveMap:this.textures.tokyoShopfront,emissiveIntensity:.72,roughness:.38,metalness:.45}),m=new te({map:this.textures.jaipurPinkWall,roughness:.86}),p=new te({map:this.textures.jaipurBazaarFront,roughness:.82}),_=new te({color:e?"#b86255":"#1e2430",roughness:.85});for(let x=0;x<Yt.length-1;x++)for(let E=0;E<Yt.length-1;E++){const R=Yt[x],S=Yt[x+1],b=Yt[E],w=Yt[E+1],P=R.coord+R.width*.5+1.5,k=S.coord-S.width*.5-1.5,N=b.coord+b.width*.5+1.5,z=w.coord-w.width*.5-1.5,H=k-P,U=z-N,$=(P+k)*.5,W=(N+z)*.5,ie=new D(new j(H+2.2,.22,U+2.2),g);ie.position.set($,.11,W),ie.receiveShadow=!0,this.root.add(ie);for(const ee of[P+1.5,k-1.5])for(const le of[N+1.5,z-1.5]){const se=new D(new Tt(.12,.16,7.2,6),u);se.position.set(ee,3.6,le);const Me=new D(new j(.9,.18,.45),f);Me.position.set(ee,7.2,le),this.root.add(se,Me)}if(x===2&&E===2){e?this.buildHawaMahalLandmark($,W):this.buildTokyoTowerLandmark($,W),this.colliders.push({minX:P+4,maxX:k-4,minZ:N+4,maxZ:z-4});continue}const ne=R.kind==="bazaar"||S.kind==="bazaar"||b.kind==="bazaar"||w.kind==="bazaar",de=R.kind==="gali"||S.kind==="gali"||b.kind==="gali"||w.kind==="gali",be=3,Ae=(H-be*3)*.5,q=(U-be*3)*.5;for(let ee=0;ee<2;ee++)for(let le=0;le<2;le++){const se=Ga(x*17+E*31+ee*7+le*13),Me=P+be+Ae*.5+ee*(Ae+be),Se=N+be+q*.5+le*(q+be),Re=e?ne?11+se*8:de?10+se*12:14+se*20:ne?18+se*22:de?12+se*16:24+se*58,He=e?ne?p:m:y,Le=new D(new j(Ae,Re,q),He);Le.position.set(Me,Re*.5,Se),Le.castShadow=!0,Le.receiveShadow=!0,this.root.add(Le);const st=new D(new j(Ae*.96,.8,q*.96),_);if(st.position.set(Me,Re+.4,Se),this.root.add(st),e&&se>.55){const I=new D(new li(2.2,10,8),new te({color:"#f8ead5",roughness:.6}));I.position.set(Me,Re+2,Se),this.root.add(I)}else if(!e&&(ne||de)){const I=this.textures.tokyoNeonSigns[Math.floor(se*this.textures.tokyoNeonSigns.length)],Ct=new D(new j(.4,7.5,3.2),new qe({map:I}));Ct.position.set(Me+(ee===0?-Ae*.5-.5:Ae*.5+.5),7.5+se*6,Se),this.root.add(Ct)}if(e&&ne){const I=this.textures.shopAwningColors[Math.floor(se*this.textures.shopAwningColors.length)],Ct=new D(new j(Ae*.85,.25,2.8),new te({color:I,roughness:.9}));Ct.position.set(Me,4.1,Se+(le===0?-q*.5-1.2:q*.5+1.2)),Ct.rotation.x=le===0?-.22:.22,this.root.add(Ct)}this.colliders.push({minX:Me-Ae*.5,maxX:Me+Ae*.5,minZ:Se-q*.5,maxZ:Se+q*.5})}}if(e){this.buildJaipurGate(-60,-120,!1),this.buildJaipurGate(-60,120,!1),this.buildJaipurGate(0,60,!0);const x=new te({color:"#8f7254",roughness:.96,flatShading:!0});for(let E=0;E<20;E++){const R=E/20*Math.PI*2,S=460+Ga(E)*90,b=48+Ga(E*3)*65,w=new D(new Ii(85,b,8),x);w.position.set(Math.cos(R)*S,b*.42-6,Math.sin(R)*S),this.root.add(w)}}const M=new te({color:"#facc15",roughness:.5,emissive:"#eab308",emissiveIntensity:.22}),v=[{x:-60,z:0,w:16,d:3.6},{x:0,z:-60,w:3.6,d:16},{x:180,z:0,w:9,d:3.4},{x:0,z:180,w:3.4,d:9},{x:-180,z:120,w:19,d:3.8}];for(const x of v){const E=new D(new j(x.w,.36,x.d),M);E.position.set(x.x,.16,x.z),this.root.add(E),this.speedBreakers.push({x:x.x,z:x.z,halfW:x.w*.5,halfD:x.d*.5,height:.4})}}addTrafficSignalIntersection(e,t,i,n,s){const a=()=>new qe({color:"#222"}),o={x:e,z:t,phaseOffset:n,nsRedMat:a(),nsYellowMat:a(),nsGreenMat:a(),ewRedMat:a(),ewYellowMat:a(),ewGreenMat:a(),nsState:"green",ewState:"red"},l=(c,d,h,u)=>{const f=new $e,g=new D(new Tt(.14,.16,6.2,6),s);g.position.y=3.1;const y=new D(new j(.55,1.45,.45),s);y.position.y=5.4;const m=h?o.nsRedMat:o.ewRedMat,p=h?o.nsYellowMat:o.ewYellowMat,_=h?o.nsGreenMat:o.ewGreenMat,M=new D(new li(.15,8,8),m);M.position.set(0,5.82,.24);const v=new D(new li(.15,8,8),p);v.position.set(0,5.4,.24);const x=new D(new li(.15,8,8),_);x.position.set(0,4.98,.24),f.add(g,y,M,v,x),f.position.set(c,0,d),f.rotation.y=u,this.root.add(f)};l(e+i,t+i,!0,Math.PI),l(e-i,t-i,!0,0),l(e+i,t-i,!1,-Math.PI/2),l(e-i,t+i,!1,Math.PI/2),this.signals.push(o)}buildTokyoTowerLandmark(e,t){const i=new $e,n=new te({color:"#e11d48",metalness:.48,roughness:.4}),s=new te({color:"#f8fafc",metalness:.42,roughness:.35}),a=new D(new Ii(24,52,4),n);a.position.y=26,a.rotation.y=Math.PI/4;const o=new D(new j(18,6,18),s);o.position.y=48;const l=new D(new Ii(10,56,4),s);l.position.y=76,l.rotation.y=Math.PI/4;const c=new D(new Tt(.8,2.2,34,8),n);c.position.y=114;const d=new D(new li(2.4,10,10),new qe({color:"#ff3b3b"}));d.position.y=132,i.add(a,o,l,c,d),i.position.set(e,0,t),this.root.add(i)}buildHawaMahalLandmark(e,t){const i=new $e,n=new te({map:this.textures.hawaMahalFacade,roughness:.78}),s=new te({color:"#cf7466",roughness:.85}),a=new te({color:"#f8ead5",roughness:.65}),o=new D(new j(58,34,24),n);o.position.y=17;const l=new D(new j(42,12,16),n);l.position.y=40;const c=new D(new j(22,8,12),s);c.position.y=50;for(const d of[-20,0,20]){const h=new D(new li(3.8,12,8),a);h.position.set(d,d===0?56:47,0),i.add(h)}i.add(o,l,c),i.position.set(e,0,t),this.root.add(i)}buildJaipurGate(e,t,i){const n=new $e,s=new te({color:"#c96f61",roughness:.82}),a=new te({color:"#f8ead5",roughness:.65});for(const c of[-1,1]){const d=new D(new j(4.2,15,5.2),s);d.position.set(c*10.5,7.5,0),n.add(d);const h=new D(new li(1.8,10,8),a);h.position.set(c*10.5,16.5,0),n.add(h)}const o=new D(new j(25.2,5.2,5.2),s);o.position.set(0,12.8,0);const l=new D(new li(2.6,12,8),a);l.position.set(0,16.8,0),n.add(o,l),n.position.set(e,0,t),i&&(n.rotation.y=Math.PI/2),this.root.add(n)}update(e){this.signalClock+=e;const t=24;for(const i of this.signals){const n=(this.signalClock+i.phaseOffset)%t;n<9.5?(i.nsState="green",i.ewState="red"):n<12?(i.nsState="yellow",i.ewState="red"):n<21.5?(i.nsState="red",i.ewState="green"):(i.nsState="red",i.ewState="yellow"),i.nsRedMat.color.set(i.nsState==="red"?"#ff2a2a":"#2c1010"),i.nsYellowMat.color.set(i.nsState==="yellow"?"#facc15":"#2c2610"),i.nsGreenMat.color.set(i.nsState==="green"?"#22c55e":"#0f2c18"),i.ewRedMat.color.set(i.ewState==="red"?"#ff2a2a":"#2c1010"),i.ewYellowMat.color.set(i.ewState==="yellow"?"#facc15":"#2c2610"),i.ewGreenMat.color.set(i.ewState==="green"?"#22c55e":"#0f2c18")}}getZoneAt(e,t){const i=this.cityId==="jaipur_city";for(const n of Yt)if(Math.abs(e-n.coord)<=n.width*.6)return i?n.labelJaipur:n.labelTokyo;for(const n of Yt)if(Math.abs(t-n.coord)<=n.width*.6)return i?n.labelJaipur:n.labelTokyo;return i?"PINK CITY CHOWK":"TOKYO PLAZA"}getNearestSignalState(e,t,i){const n=-Math.sin(i),s=-Math.cos(i),a=Math.abs(s)>Math.abs(n);for(const o of this.signals){const l=o.x-e,c=o.z-t,d=Math.hypot(l,c);if(d<36&&d>8&&(l*n+c*s)/d>.65)return a?o.nsState:o.ewState}return null}drawMinimap(e,t,i,n,s,a){const o=this.cityId==="jaipur_city";e.clearRect(0,0,t,t),e.fillStyle=o?"rgba(54, 28, 24, 0.86)":"rgba(9, 13, 22, 0.86)",e.fillRect(0,0,t,t);const l=h=>(h+es)/(es*2)*t;for(const h of Yt){const u=l(h.coord),f=Math.max(2,h.width/(es*2)*t);e.fillStyle=h.kind==="bypass"?"#94a3b8":h.kind==="bazaar"?o?"#f472b6":"#38bdf8":h.kind==="gali"?"#fbbf24":"#475569",e.fillRect(u-f*.5,0,f,t),e.fillRect(0,u-f*.5,t,f)}for(const h of this.signals)e.fillStyle=h.nsState==="red"?"#ef4444":h.nsState==="yellow"?"#facc15":"#22c55e",e.beginPath(),e.arc(l(h.x),l(h.z),2.5,0,Math.PI*2),e.fill();e.fillStyle="rgba(255,255,255,0.7)";for(const h of a)e.fillRect(l(h.x)-1,l(h.z)-1,2.2,2.2);const c=l(i),d=l(n);e.save(),e.translate(c,d),e.rotate(-s),e.fillStyle="#f59e0b",e.beginPath(),e.moveTo(0,-5),e.lineTo(4,4),e.lineTo(0,2),e.lineTo(-4,4),e.closePath(),e.fill(),e.restore()}dispose(){this.root.traverse(e=>{if(e instanceof D){e.geometry.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const i of t)i.dispose()}})}}class kc{root=new $e;cars=[];blink=0;constructor(e,t=20){const i=e==="jaipur_city",n=i?["#facc15","#22c55e","#f8fafc","#ef4444","#3b82f6"]:["#111827","#f8fafc","#f59e0b","#0ea5e9","#ef4444"],s=new te({color:"#0f172a",roughness:.1,metalness:.7}),a=new te({color:"#111",roughness:.85});for(let o=0;o<t;o++){const l=o%2===0?"x":"z",c=o%4<2?1:-1,d=Yt[o%Yt.length],h=i&&o%3===0,u=o%7===0,f=new $e;let g,y;if(h){const S=new D(new j(1.42,.72,2.5),new te({color:"#16a34a",roughness:.45}));S.position.y=.6;const b=new D(new j(1.44,.86,1.9),new te({color:"#facc15",roughness:.5}));b.position.set(0,1.32,.22),f.add(S,b)}else{const S=u?"#111827":n[o%n.length],b=new D(new j(1.88,.62,4.4),new te({color:S,metalness:.65,roughness:.28}));b.position.y=.56;const w=new D(new j(1.56,.46,2.1),s);if(w.position.set(0,1.06,.1),f.add(b,w),u){g=new qe({color:"#ff2222"}),y=new qe({color:"#22aaff"});const P=new D(new j(.5,.14,.22),g);P.position.set(-.32,1.36,0);const k=new D(new j(.5,.14,.22),y);k.position.set(.32,1.36,0),f.add(P,k)}}const m=new qe({color:"#f8fafc"}),p=new qe({color:"#ef4444"}),_=new D(new j(1.3,.16,.08),m);_.position.set(0,.65,-2.22);const M=new D(new j(1.3,.16,.08),p);M.position.set(0,.68,2.22),f.add(_,M);for(const S of[-.88,.88])for(const b of[-1.35,1.35]){const w=new D(new Tt(.32,.32,.24,10).rotateZ(Math.PI/2),a);w.position.set(S,.32,b),f.add(w)}const v=(d.width>12?3.8:2.1)*c,x=-260+o*57%520,E=l==="x"?x:d.coord+v,R=l==="z"?x:d.coord-v;this.root.add(f),this.cars.push({group:f,x:E,z:R,axis:l,dir:c,roadCoord:d.coord,speed:11,maxSpeed:h?10+o%4:14+o%8*1.4,laneOffset:v,sirenRed:g,sirenBlue:y})}}update(e,t){this.blink+=e*7;const i=Math.sin(this.blink)>0;for(const n of this.cars){let s=!1;for(const o of t.signals)if(n.axis==="z"&&Math.abs(n.roadCoord-o.x)<12){const l=(o.z-n.z)*n.dir;l>8&&l<22&&o.nsState!=="green"&&(s=!0)}else if(n.axis==="x"&&Math.abs(n.roadCoord-o.z)<12){const l=(o.x-n.x)*n.dir;l>8&&l<22&&o.ewState!=="green"&&(s=!0)}const a=s?0:n.maxSpeed;n.speed=oe.lerp(n.speed,a,Math.min(1,e*(s?6.5:2.5))),n.axis==="x"?(n.x+=n.speed*n.dir*e,n.x>318&&(n.x=-318),n.x<-318&&(n.x=318),n.group.rotation.y=n.dir>0?-Math.PI/2:Math.PI/2):(n.z+=n.speed*n.dir*e,n.z>318&&(n.z=-318),n.z<-318&&(n.z=318),n.group.rotation.y=n.dir>0?Math.PI:0),n.group.position.set(n.x,0,n.z),n.sirenRed&&n.sirenBlue&&(n.sirenRed.color.set(i?"#ff2020":"#300808"),n.sirenBlue.color.set(i?"#081838":"#22aaff"))}}getPositions(){return this.cars.map(e=>({x:e.x,z:e.z}))}getClosestDistance(e,t){let i=999;for(const n of this.cars){const s=Math.hypot(n.x-e,n.z-t);s<i&&(i=s)}return i}yieldToHorn(e,t){let i=0;for(const n of this.cars)Math.hypot(n.x-e,n.z-t)<26&&(n.speed=Math.min(n.maxSpeed*1.15,n.speed+4),n.axis==="x"?n.z+=Math.sign(n.laneOffset||1)*.6:n.x+=Math.sign(n.laneOffset||1)*.6,i++);return i}resolvePlayerCollision(e,t,i){let n=!1,s=0,a=0,o=0,l=!1;for(const c of this.cars){const d=e-c.x,h=t-c.z,u=Math.hypot(d,h);u<2.85&&u>.01?(n=!0,s+=d/u*(2.95-u),a+=h/u*(2.95-u),o=Math.max(o,Math.min(.88,.22+Math.abs(i)/48)),c.speed*=.35):u<5&&Math.abs(i)>18&&(l=!0)}return{hit:n,pushX:s,pushZ:a,intensity:o,nearMiss:l}}dispose(){this.root.traverse(e=>{if(e instanceof D){e.geometry.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const i of t)i.dispose()}})}}class Ky{points;pool=[];maxCount;positions;colors;sizes;cursor=0;constructor(e=500){this.maxCount=e,this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*3),this.sizes=new Float32Array(e);for(let n=0;n<e;n++)this.pool.push({active:!1,life:0,maxLife:1,pos:new C(0,-1e3,0),vel:new C,size:1,color:new ye(1,1,1),gravity:0,kind:"smoke"}),this.positions[n*3+1]=-1e3;const t=new xt;t.setAttribute("position",new gt(this.positions,3)),t.setAttribute("color",new gt(this.colors,3)),t.setAttribute("size",new gt(this.sizes,1));const i=new Zr({size:.72,map:this.createSoftParticleTexture(),vertexColors:!0,transparent:!0,opacity:.62,blending:Fi,depthWrite:!1,sizeAttenuation:!0});this.points=new tl(t,i),this.points.frustumCulled=!1}createSoftParticleTexture(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),i=t.createRadialGradient(32,32,2,32,32,30);i.addColorStop(0,"rgba(255,255,255,1.0)"),i.addColorStop(.35,"rgba(255,255,255,0.55)"),i.addColorStop(.7,"rgba(255,255,255,0.14)"),i.addColorStop(1,"rgba(255,255,255,0.0)"),t.fillStyle=i,t.fillRect(0,0,64,64);const n=new it(e);return n.colorSpace=Be,n}alloc(){const e=this.pool[this.cursor];return this.cursor=(this.cursor+1)%this.maxCount,e.active=!0,e}emitSparks(e,t,i=18){for(let n=0;n<i;n++){const s=this.alloc();s.kind="spark",s.life=0,s.maxLife=.25+Math.random()*.35,s.pos.copy(e),s.vel.set(t.x*(4+Math.random()*8)+(Math.random()-.5)*9,2+Math.random()*6,t.z*(4+Math.random()*8)+(Math.random()-.5)*9),s.gravity=-16,s.size=.55,s.color.setRGB(2.8,1.5+Math.random()*.8,.3)}}emitSmoke(e,t=1){const i=this.alloc();i.kind="smoke",i.life=0,i.maxLife=.55+Math.random()*.45,i.pos.copy(e),i.vel.set((Math.random()-.5)*1.4,.8+Math.random()*1.1,(Math.random()-.5)*1.4),i.gravity=.6,i.size=1.2*t,i.color.setRGB(.45,.47,.52)}emitSpray(e,t=1){for(let i=0;i<t;i++){const n=this.alloc();n.kind="spray",n.life=0,n.maxLife=.28+Math.random()*.22,n.pos.copy(e),n.vel.set((Math.random()-.5)*1.8,1+Math.random()*1.8,(Math.random()-.5)*1.6),n.gravity=-4.5,n.size=.65,n.color.setRGB(.28,.36,.48)}}emitNitroFlame(e,t){const i=this.alloc();i.kind="flame",i.life=0,i.maxLife=.14+Math.random()*.08,i.pos.copy(e),i.vel.set((Math.random()-.5)*.8,(Math.random()-.5)*.8,(Math.random()-.5)*.8),i.gravity=0,i.size=.85,t?i.color.setRGB(.2,2.2,3):i.color.setRGB(.5,1.5,3)}update(e){for(let t=0;t<this.maxCount;t++){const i=this.pool[t];if(!i.active)continue;if(i.life+=e,i.life>=i.maxLife){i.active=!1,this.positions[t*3+1]=-1e3,this.colors[t*3]=0,this.colors[t*3+1]=0,this.colors[t*3+2]=0;continue}i.vel.y+=i.gravity*e,i.pos.addScaledVector(i.vel,e);const n=1-i.life/i.maxLife;this.positions[t*3]=i.pos.x,this.positions[t*3+1]=i.pos.y,this.positions[t*3+2]=i.pos.z,this.colors[t*3]=i.color.r*n,this.colors[t*3+1]=i.color.g*n,this.colors[t*3+2]=i.color.b*n,this.sizes[t]=i.size*n}this.points.geometry.getAttribute("position").needsUpdate=!0,this.points.geometry.getAttribute("color").needsUpdate=!0,this.points.geometry.getAttribute("size").needsUpdate=!0}dispose(){this.points.geometry.dispose(),this.points.material.dispose()}}const $y={uniforms:{tDiffuse:{value:null},uSpeedNorm:{value:0},uNitro:{value:0},uWhiteFlash:{value:0},uTint:{value:[1,1,1]},uSaturation:{value:1.12}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uSpeedNorm;
    uniform float uNitro;
    uniform float uWhiteFlash;
    uniform vec3 uTint;
    uniform float uSaturation;
    varying vec2 vUv;

    void main() {
      vec2 center = vUv - 0.5;
      float dist = length(center);

      // Subtle chromatic aberration at high speed & nitro boost
      float ca = (uNitro * 0.0055 + max(0.0, uSpeedNorm - 0.55) * 0.003) * dist * 2.0;
      vec2 dir = dist > 0.0001 ? center / dist : vec2(0.0);

      float r = texture2D(tDiffuse, vUv + dir * ca).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - dir * ca).b;
      vec3 col = vec3(r, g, b);

      // Subtle radial softness/motion feel near screen edges at extreme speed
      if (uSpeedNorm > 0.58) {
        float blurAmt = (uSpeedNorm - 0.58) * 0.012 * smoothstep(0.28, 0.72, dist);
        vec3 blurCol = texture2D(tDiffuse, vUv - center * blurAmt).rgb;
        col = mix(col, blurCol, 0.35);
      }

      // Filmic saturation & subtle contrast curve
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(luma), col, uSaturation);
      col = col * uTint;
      col = clamp(col * 1.03 - 0.012, 0.0, 1.0);

      // Dynamic speed vignette
      float vigStrength = 0.24 + uSpeedNorm * 0.22 + uNitro * 0.12;
      float vig = 1.0 - smoothstep(0.42, 0.96, dist) * vigStrength;
      col *= vig;

      // Speed camera strobe / flash punch
      col = mix(col, vec3(1.0, 0.98, 0.94), clamp(uWhiteFlash, 0.0, 0.85));

      gl_FragColor = vec4(col, 1.0);
    }
  `};class jy{mesh;maxSegments=480;cursor=0;positions;lastLeft=new C;lastRight=new C;hasLast=!1;constructor(){this.positions=new Float32Array(this.maxSegments*6*3);const e=new xt;e.setAttribute("position",new gt(this.positions,3));const t=new qe({color:"#090a0d",transparent:!0,opacity:.56,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});this.mesh=new D(e,t),this.mesh.frustumCulled=!1}pushQuad(e,t,i,n){const s=n*.5,a=e.x-i.x*s,o=e.y,l=e.z-i.z*s,c=e.x+i.x*s,d=e.y,h=e.z+i.z*s,u=t.x-i.x*s,f=t.y,g=t.z-i.z*s,y=t.x+i.x*s,m=t.y,p=t.z+i.z*s,_=this.cursor*18,M=this.positions;M[_]=a,M[_+1]=o,M[_+2]=l,M[_+3]=c,M[_+4]=d,M[_+5]=h,M[_+6]=u,M[_+7]=f,M[_+8]=g,M[_+9]=c,M[_+10]=d,M[_+11]=h,M[_+12]=y,M[_+13]=m,M[_+14]=p,M[_+15]=u,M[_+16]=f,M[_+17]=g,this.cursor=(this.cursor+1)%this.maxSegments}emit(e,t,i,n){if(!n){this.hasLast=!1;return}if(this.hasLast){const s=e.distanceTo(this.lastLeft);s>.35&&s<8&&(this.pushQuad(this.lastLeft,e,i,.28),this.pushQuad(this.lastRight,t,i,.28),this.mesh.geometry.getAttribute("position").needsUpdate=!0)}this.lastLeft.copy(e),this.lastRight.copy(t),this.hasLast=!0}clear(){this.positions.fill(0),this.hasLast=!1,this.mesh.geometry.getAttribute("position").needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}}class Yy{rainLines;snowPoints;maxDrops;rainPositions;rainOffsets;activeDrops=0;maxFlakes=900;snowPositions;snowOffsets;activeFlakes=0;snowTime=0;speedCanvas;speedCtx;speedAngles=[];speedSeeds=[];constructor(e,t=1500){this.maxDrops=t,this.rainPositions=new Float32Array(t*2*3),this.rainOffsets=new Float32Array(t*3);for(let o=0;o<t;o++)this.rainOffsets[o*3]=(Math.random()-.5)*64,this.rainOffsets[o*3+1]=Math.random()*26,this.rainOffsets[o*3+2]=(Math.random()-.5)*76;const i=new xt;i.setAttribute("position",new gt(this.rainPositions,3));const n=new Qo({color:"#a8cef5",transparent:!0,opacity:.36,depthWrite:!1,blending:Fi});this.rainLines=new yh(i,n),this.rainLines.frustumCulled=!1,this.rainLines.visible=!1,this.snowPositions=new Float32Array(this.maxFlakes*3),this.snowOffsets=new Float32Array(this.maxFlakes*3);for(let o=0;o<this.maxFlakes;o++)this.snowOffsets[o*3]=(Math.random()-.5)*70,this.snowOffsets[o*3+1]=Math.random()*28,this.snowOffsets[o*3+2]=(Math.random()-.5)*80;const s=new xt;s.setAttribute("position",new gt(this.snowPositions,3));const a=new Zr({color:"#ffffff",size:.36,transparent:!0,opacity:.85,depthWrite:!1});this.snowPoints=new tl(s,a),this.snowPoints.frustumCulled=!1,this.snowPoints.visible=!1,this.speedCanvas=e,this.speedCtx=e.getContext("2d");for(let o=0;o<42;o++)this.speedAngles.push(o/42*Math.PI*2+Math.random()*.14),this.speedSeeds.push(Math.random());this.resizeSpeedCanvas()}resizeSpeedCanvas(){const e=Math.min(window.devicePixelRatio||1,1.5);this.speedCanvas.width=Math.floor(window.innerWidth*e),this.speedCanvas.height=Math.floor(window.innerHeight*e),this.speedCanvas.style.width="100%",this.speedCanvas.style.height="100%"}setRain(e,t){this.activeDrops=e?Math.min(this.maxDrops,t):0,this.rainLines.visible=this.activeDrops>0,this.rainLines.geometry.setDrawRange(0,this.activeDrops*2)}setSnow(e,t=650){this.activeFlakes=e?Math.min(this.maxFlakes,t):0,this.snowPoints.visible=this.activeFlakes>0,this.snowPoints.geometry.setDrawRange(0,this.activeFlakes)}updateRain(e,t,i,n){if(this.activeDrops>0&&(this.rainLines.visible=!n,!n)){const a=1.6+Math.min(2.8,i*.032),o=Math.min(1.6,i*.025);for(let l=0;l<this.activeDrops;l++){let c=this.rainOffsets[l*3],d=this.rainOffsets[l*3+1],h=this.rainOffsets[l*3+2];d-=30*e,h+=i*.55*e,d<-4&&(d=22+Math.random()*6,c=(Math.random()-.5)*64,h=-52+Math.random()*28),h>24&&(h-=76),this.rainOffsets[l*3]=c,this.rainOffsets[l*3+1]=d,this.rainOffsets[l*3+2]=h;const u=t.x+c,f=t.y+d,g=t.z+h,y=l*6;this.rainPositions[y]=u,this.rainPositions[y+1]=f,this.rainPositions[y+2]=g,this.rainPositions[y+3]=u,this.rainPositions[y+4]=f-a,this.rainPositions[y+5]=g+o}this.rainLines.geometry.getAttribute("position").needsUpdate=!0}if(this.activeFlakes>0&&(this.snowPoints.visible=!n,!n)){this.snowTime+=e;for(let s=0;s<this.activeFlakes;s++){let a=this.snowOffsets[s*3],o=this.snowOffsets[s*3+1],l=this.snowOffsets[s*3+2];o-=(3.8+s%5*.45)*e,a+=Math.sin(this.snowTime*1.4+s)*1.4*e,l+=i*.42*e,o<-3&&(o=22+Math.random()*6,a=(Math.random()-.5)*70,l=-55+Math.random()*30),l>25&&(l-=80),this.snowOffsets[s*3]=a,this.snowOffsets[s*3+1]=o,this.snowOffsets[s*3+2]=l,this.snowPositions[s*3]=t.x+a,this.snowPositions[s*3+1]=t.y+o,this.snowPositions[s*3+2]=t.z+l}this.snowPoints.geometry.getAttribute("position").needsUpdate=!0}}updateSpeedLines(e,t,i){const n=this.speedCtx,s=this.speedCanvas.width,a=this.speedCanvas.height;n.clearRect(0,0,s,a);const o=t?140:215;if(e<o)return;const l=Math.min(1,(e-o)/(t?110:140))*(t?1.2:.72),c=s*.5,d=a*.5,h=Math.min(s,a)*.36,u=Math.hypot(c,d);n.save(),n.lineCap="round";for(let f=0;f<this.speedAngles.length;f++){const g=this.speedAngles[f],y=(i*8+this.speedSeeds[f]*10)%1,m=h+y*(u-h)*.38,p=m+(u-h)*(.28+this.speedSeeds[f]*.34);n.strokeStyle=t?`rgba(110, 215, 255, ${.22*l*(1-y*.45)})`:`rgba(235, 244, 255, ${.14*l*(1-y*.45)})`,n.lineWidth=(1.2+this.speedSeeds[f]*1.8)*l,n.beginPath(),n.moveTo(c+Math.cos(g)*m,d+Math.sin(g)*m),n.lineTo(c+Math.cos(g)*p,d+Math.sin(g)*p),n.stroke()}n.restore()}dispose(){this.rainLines.geometry.dispose(),this.rainLines.material.dispose(),this.snowPoints.geometry.dispose(),this.snowPoints.material.dispose()}}const Nc={type:"change"},ll={type:"start"},Ih={type:"end"},Nr=new Ys,Uc=new gn,Zy=Math.cos(70*oe.DEG2RAD),Ut=new C,oi=2*Math.PI,bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Va=1e-6;class Jy extends nf{constructor(e,t=null){super(e,t),this.state=bt.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:os.ROTATE,MIDDLE:os.DOLLY,RIGHT:os.PAN},this.touches={ONE:rs.ROTATE,TWO:rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new Gt,this._lastTargetPosition=new C,this._quat=new Gt().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tc,this._sphericalDelta=new tc,this._scale=1,this._panOffset=new C,this._rotateStart=new Ce,this._rotateEnd=new Ce,this._rotateDelta=new Ce,this._panStart=new Ce,this._panEnd=new Ce,this._panDelta=new Ce,this._dollyStart=new Ce,this._dollyEnd=new Ce,this._dollyDelta=new Ce,this._dollyDirection=new C,this._mouse=new Ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=e_.bind(this),this._onPointerDown=Qy.bind(this),this._onPointerUp=t_.bind(this),this._onContextMenu=l_.bind(this),this._onMouseWheel=s_.bind(this),this._onKeyDown=r_.bind(this),this._onTouchStart=a_.bind(this),this._onTouchMove=o_.bind(this),this._onMouseDown=i_.bind(this),this._onMouseMove=n_.bind(this),this._interceptControlDown=c_.bind(this),this._interceptControlUp=h_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nc),this.update(),this.state=bt.NONE}update(e=null){const t=this.object.position;Ut.copy(t).sub(this.target),Ut.applyQuaternion(this._quat),this._spherical.setFromVector3(Ut),this.autoRotate&&this.state===bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=oi:i>Math.PI&&(i-=oi),n<-Math.PI?n+=oi:n>Math.PI&&(n-=oi),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Ut.setFromSpherical(this._spherical),Ut.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ut),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ut.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ut.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Nr.origin.copy(this.object.position),Nr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nr.direction))<Zy?this.object.lookAt(this.target):(Uc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nr.intersectPlane(Uc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Va||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Va||this._lastTargetPosition.distanceToSquared(this.target)>Va?(this.dispatchEvent(Nc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?oi/60*this.autoRotateSpeed*e:oi/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ut.setFromMatrixColumn(t,0),Ut.multiplyScalar(-e),this._panOffset.add(Ut)}_panUp(e,t){this.screenSpacePanning===!0?Ut.setFromMatrixColumn(t,1):(Ut.setFromMatrixColumn(t,0),Ut.crossVectors(this.object.up,Ut)),Ut.multiplyScalar(e),this._panOffset.add(Ut)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;Ut.copy(n).sub(this.target);let s=Ut.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),n=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=n/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/t.clientHeight),this._rotateUp(oi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,s=Math.sqrt(i*i+n*n);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),n=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(n,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/t.clientHeight),this._rotateUp(oi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,s=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Qy(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function e_(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function t_(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ih),this.state=bt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function i_(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case os.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=bt.DOLLY;break;case os.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=bt.ROTATE}break;case os.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=bt.PAN}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(ll)}function n_(r){switch(this.state){case bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function s_(r){this.enabled===!1||this.enableZoom===!1||this.state!==bt.NONE||(r.preventDefault(),this.dispatchEvent(ll),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(Ih))}function r_(r){this.enabled!==!1&&this._handleKeyDown(r)}function a_(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=bt.TOUCH_ROTATE;break;case rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=bt.TOUCH_PAN;break;default:this.state=bt.NONE}break;case 2:switch(this.touches.TWO){case rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=bt.TOUCH_DOLLY_PAN;break;case rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=bt.TOUCH_DOLLY_ROTATE;break;default:this.state=bt.NONE}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(ll)}function o_(r){switch(this._trackPointer(r),this.state){case bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=bt.NONE}}function l_(r){this.enabled!==!1&&r.preventDefault()}function c_(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function h_(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class d_{scene=new $o;carMount=new $e;controls=null;turntableAngle=.55;autoRotate=!0;lightRingMat;disposed=!1;constructor(e,t){this.scene.background=new ye("#090d14"),this.scene.fog=new In("#090d14",.028);const i=new wh("#c4daf7","#1a1c22",.85);this.scene.add(i);const n=new Gs("#fff5e6",2.4);n.position.set(6,10,8),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=1,n.shadow.camera.far=30;const s=6;n.shadow.camera.left=-s,n.shadow.camera.right=s,n.shadow.camera.top=s,n.shadow.camera.bottom=-s,this.scene.add(n);const a=new Gs("#4ba8ff",1.5);a.position.set(-7,5,-7),this.scene.add(a);const o=new Gs("#ff9a4a",1);o.position.set(7,3,-6),this.scene.add(o);const l=new te({color:"#141922",roughness:.32,metalness:.55}),c=new D(new Zs(36,48),l);c.rotation.x=-Math.PI/2,c.receiveShadow=!0,this.scene.add(c);const d=new D(new Tt(3.45,3.65,.22,64),new te({color:"#202630",roughness:.28,metalness:.65}));d.position.y=.11,d.receiveShadow=!0,this.scene.add(d),this.lightRingMat=new qe({color:new ye(1.4,1.8,2.2)});const h=new D(new yn(3.52,.035,12,96),this.lightRingMat);h.rotation.x=Math.PI/2,h.position.y=.22,this.scene.add(h);const u=new Lt(7.2,.75),f=new qe({color:new ye(2.1,2.2,2.4),side:Rt});for(let y=-1;y<=1;y++){const m=new D(u,f);m.position.set(y*2.4,5.2,0),m.rotation.x=Math.PI/2,this.scene.add(m)}const g=new D(new Tt(16,16,10,48,1,!0),new te({color:"#10151f",roughness:.82,metalness:.18,side:Qt}));g.position.y=5,this.scene.add(g),this.carMount.position.set(0,.22,0),this.scene.add(this.carMount),this.controls=new Jy(e,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.enablePan=!1,this.controls.minDistance=4.6,this.controls.maxDistance=11.2,this.controls.minPolarAngle=.22,this.controls.maxPolarAngle=Math.PI*.48,this.controls.target.set(0,.9,0),this.controls.addEventListener("start",()=>{this.autoRotate=!1})}setBackdrop(e){e==="daylight"?(this.scene.background=new ye("#8ec5f0"),this.scene.fog=new In("#c2dcf2",.018),this.lightRingMat.color.set("#ffffff")):e==="rooftop"?(this.scene.background=new ye("#1c1f3b"),this.scene.fog=new In("#4b2b3d",.022),this.lightRingMat.color.set("#ff8f40")):(this.scene.background=new ye("#090d14"),this.scene.fog=new In("#090d14",.028),this.lightRingMat.color.setRGB(1.4,1.8,2.2))}activate(e,t){this.scene.environment=t,this.autoRotate=!0,e.fov=44,e.position.set(5.4,2.25,5.6),e.updateProjectionMatrix(),this.controls&&(this.controls.enabled=!0,this.controls.target.set(0,.9,0),this.controls.update())}deactivate(){this.controls&&(this.controls.enabled=!1)}update(e){this.disposed||(this.autoRotate&&(this.turntableAngle+=e*.22),this.carMount.rotation.y=this.turntableAngle,this.controls?.update())}dispose(){this.disposed=!0,this.controls?.dispose(),this.scene.traverse(e=>{if(e instanceof D){e.geometry.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const i of t)i.dispose()}})}}class u_{tmpPos=new C;tmpNormal=new C;resolve(e,t,i,n,s,a,o){const l=t.halfRoadWidth,c=e.spec.dimensions.width*.5,d=e.spec.dimensions.length*.5,h=l-c-.14;if(Math.abs(e.lateral)>h){const y=Math.sign(e.lateral),m=Math.abs(e.lateral)-h;e.lateral=y*h;const p=Math.abs(e.speedLateral)+Math.abs(e.headingOffset)*e.speedForward*.65,_=oe.clamp((p+m*9)/22,.12,.92);e.headingOffset*=.4,e.speedLateral=-y*Math.min(4.2,Math.abs(e.speedLateral)*.45+1.2),e.speedForward*=1-oe.clamp(.015+_*.08,0,.12),this.tmpPos.copy(e.worldPos).addScaledVector(e.currentFrame.right,y*c),this.tmpNormal.copy(e.currentFrame.right).multiplyScalar(-y),s({type:"guardrail",zone:y>0?"right":"left",intensity:_,relSpeedMs:p,worldPos:this.tmpPos.clone(),normal:this.tmpNormal.clone()})}const u=Math.min(e.prevS,e.s),f=Math.max(e.prevS,e.s),g=e.getSpeedKmh();for(const y of i.pool){if(!y.active)continue;const m=d+y.length*.5,p=c+y.width*.5,_=f>=y.s-m&&u<=y.s+m,M=Math.abs(e.lateral-y.lateral),v=e.heightAboveRoad>y.height*.85;if(_&&M<p&&!v){const x=e.lateral>=y.lateral?1:-1;if(y.isOncoming){const E=e.speedForward+Math.abs(y.speedMs),R=oe.clamp(E/68,.55,1);e.lateral=oe.clamp(y.lateral+x*(p+.35),-h,h),e.speedLateral=x*6.5,e.speedForward=Math.max(8,e.speedForward*.38),s({type:"traffic",zone:"front",intensity:R,relSpeedMs:E,worldPos:e.worldPos.clone().addScaledVector(e.currentFrame.tangent,d),normal:e.currentFrame.tangent.clone().negate()})}else if(e.prevS-y.s<-m*.65&&e.speedForward>y.speedMs){const S=Math.max(4,e.speedForward-y.speedMs);e.s=y.s-m-.16,e.speedForward=Math.max(8,e.speedForward-S*.56-4),e.speedLateral+=x*4.2;const b=oe.clamp(S/46,.25,1);s({type:"traffic",zone:"front",intensity:b,relSpeedMs:S,worldPos:e.worldPos.clone().addScaledVector(e.currentFrame.tangent,d),normal:e.currentFrame.tangent.clone().negate()})}else{const S=Math.max(3,Math.abs(e.speedLateral)+Math.abs(e.speedForward-y.speedMs)*.35);e.lateral=oe.clamp(y.lateral+x*(p+.14),-h,h),e.speedLateral=x*Math.max(3.8,Math.abs(e.speedLateral)*.55),e.headingOffset=x*-.1,e.speedForward*=.88;const b=oe.clamp(S/28,.22,.82);s({type:"traffic",zone:x>0?"left":"right",intensity:b,relSpeedMs:S,worldPos:e.worldPos.clone().addScaledVector(e.currentFrame.right,-x*c),normal:e.currentFrame.right.clone().multiplyScalar(x)})}y.nearMissedByPlayer=!0}else if(!y.nearMissedByPlayer&&g>95&&e.s>y.s+m*.35&&e.prevS<=y.s+m*1.1&&M>=p&&M<p+2.4){y.nearMissedByPlayer=!0;const x=y.isOncoming?1.8:1,E=Math.round(g*1.4*x);a(E)}}if(n)for(const y of n.racers){if(!y.active)continue;const m=d+2.35,p=c+1.02,_=f>=y.s-m&&u<=y.s+m,M=Math.abs(e.lateral-y.lateral),v=Math.abs(e.heightAboveRoad-y.heightAboveRoad)>1.25;if(_&&M<p&&!v&&!y.eliminated){const x=e.lateral>=y.lateral?1:-1,E=Math.max(2,Math.abs(e.speedForward-y.speedMs)),R=oe.clamp(E/38+.14,.16,.72),S=Math.abs(e.speedLateral)>8.5&&e.getSpeedKmh()>130;e.lateral=oe.clamp(y.lateral+x*(p+.12),-h,h),y.lateral=oe.clamp(y.lateral-x*(S?2.6:.45),-h,h),e.speedLateral=x*3.5;const b=e.prevS<y.s-m*.6;b&&e.speedForward>y.speedMs&&(e.speedForward=Math.max(10,e.speedForward-E*.35),y.speedMs=Math.min(y.maxSpeedMs*1.05,y.speedMs+E*.25)),(S||b&&E>28&&e.nitroActive)&&(n.triggerTakedown(y),o?.(y.name,e.worldPos.clone().addScaledVector(e.currentFrame.right,-x*c))),s({type:"rival",zone:b?"front":x>0?"left":"right",intensity:S?.35:R,relSpeedMs:E,worldPos:e.worldPos.clone().addScaledVector(e.currentFrame.right,-x*c),normal:e.currentFrame.right.clone().multiplyScalar(x)})}}}}const ci=50,mn=5,Wa=ci/mn;class f_{config;rampDensityScale=1;chunkFrames=new Map;tunnelCache=new Map;bridgeCache=new Map;rampCache=new Map;seed;lastChunkEnd=new Map;constructor(e,t=42,i=1){this.config=e,this.seed=t,this.rampDensityScale=i;for(let n=-4;n<=26;n++)this.ensureChunk(n)}get roadWidth(){return this.config.lanes*this.config.laneWidth+this.config.shoulderWidth*2}get halfRoadWidth(){return this.roadWidth*.5}getLaneOffset(e){return-(this.config.lanes*this.config.laneWidth)*.5+(e+.5)*this.config.laneWidth}hash(e){const t=Math.sin((e+this.seed)*127.1+311.7)*43758.5453123;return t-Math.floor(t)}getRampsForChunk(e){const t=this.rampCache.get(e);if(t)return t;const i=[];if(e<5||this.isChunkTunnel(e))return this.rampCache.set(e,i),i;const n=Math.max(5,Math.round(this.config.rampIntervalChunks/this.rampDensityScale));if((e%n+n)%n===0){const o=this.hash(e*7.13+3.1)>.42,l=e*ci;if(o){const c=this.config.lanes>=5?2:1,d=Math.max(1,this.config.lanes-c),h=c+Math.floor(this.hash(e*11.3)*d),u=this.config.laneWidth*.62,f=oe.clamp(this.getLaneOffset(h),-this.halfRoadWidth+u+1,this.halfRoadWidth-u-1);i.push({kind:"jump_ramp",sStart:l+10,length:13.5,height:1.55,lateralCenter:f,halfWidth:u,chunkIndex:e})}else i.push({kind:"speed_breaker",sStart:l+20,length:4.8,height:.42,lateralCenter:0,halfWidth:this.halfRoadWidth-.6,chunkIndex:e})}return this.rampCache.set(e,i),i}sampleRampAt(e,t){const i=Math.floor(e/ci);for(let n=i-1;n<=i;n++){const s=this.getRampsForChunk(n);for(const a of s)if(e>=a.sStart&&e<=a.sStart+a.length&&Math.abs(t-a.lateralCenter)<=a.halfWidth){const o=(e-a.sStart)/a.length;if(a.kind==="jump_ramp"){const l=a.height*Math.pow(o,1.35),c=a.height*1.35*Math.pow(Math.max(.05,o),.35)/a.length;return{height:l,slope:c,ramp:a}}else{const l=a.height*Math.sin(o*Math.PI),c=a.height*Math.PI*Math.cos(o*Math.PI)/a.length;return{height:l,slope:c,ramp:a}}}}return{height:0,slope:0,ramp:null}}evalCurvature(e,t){const i=this.config.curvatureScale,n=Math.sin(e*.0052+.7)*.0038,s=Math.sin(e*.0118+2.1)*.0029,a=Math.cos(e*.0027-.5)*.0022;let o=(n+s+a)*i;const l=this.config.id==="hakone"||this.config.id==="alpine_snow"?.92:this.config.id==="wangan"?.38:.72;return Math.abs(t)>l*.55&&(o-=t*.0034),oe.clamp(o,-.009,.009)}evalHeight(e){const t=this.config.elevationScale;if(this.config.id==="hakone"||this.config.id==="alpine_snow")return Math.sin(e*.0042)*14*t+Math.sin(e*.0095+1.3)*5.8*t+Math.cos(e*.0021)*9*t;if(this.config.id==="green_valley")return 6+Math.sin(e*.0038)*11*t+Math.sin(e*.0085+.9)*4.5*t;if(this.config.id==="desert_hot")return 4+Math.sin(e*.0032)*7.5*t+Math.cos(e*.0074)*3*t;if(this.config.id==="wangan"){const i=(e%1600+1600)%1600;return 12+(i>350&&i<1050?Math.sin((i-350)/700*Math.PI)*18:0)+Math.sin(e*.0025)*2.5*t}return 10+Math.sin(e*.0038+.5)*5*t+Math.sin(e*.0082)*2.2*t}isChunkTunnel(e){if(!this.config.hasTunnels||e<4)return!1;const t=this.tunnelCache.get(e);if(t!==void 0)return t;const i=this.config.id==="osaka"?11:18,n=(e%i+i)%i,s=Math.floor(e/i),o=this.hash(s*3.7)<(this.config.id==="osaka"?.85:.65)&&n>=2&&n<2+this.config.tunnelLength;return this.tunnelCache.set(e,o),o}isChunkBridge(e){if(!this.config.hasSuspensionBridge)return!1;const t=this.bridgeCache.get(e);if(t!==void 0)return t;const n=((e+.5)*ci%1600+1600)%1600,s=n>=350&&n<=1050;return this.bridgeCache.set(e,s),s}ensureChunk(e){const t=this.chunkFrames.get(e);if(t)return t;let i,n;if(e===0)i=new C(0,this.evalHeight(0),0),n=0;else if(e>0){const h=this.lastChunkEnd.get(e-1);if(h)i=h.pos.clone(),n=h.yaw;else{const u=this.ensureChunk(e-1),f=u[u.length-1];i=f.position.clone(),n=f.yaw}}else{const u=this.ensureChunk(e+1)[0];n=0,i=new C(u.position.x,this.evalHeight(e*ci),u.position.z+ci)}const s=[],a=i.clone();let o=n;const l=this.isChunkTunnel(e),c=this.isChunkBridge(e);for(let h=0;h<=Wa;h++){const u=e*ci+h*mn,f=this.evalHeight(u);a.y=f;const g=e<0?0:this.evalCurvature(u,o),y=this.evalHeight(u+mn),m=Math.atan2(y-f,mn),p=Math.cos(m),_=Math.sin(m),M=-Math.sin(o)*p,v=_,x=-Math.cos(o)*p,E=new C(M,v,x).normalize(),R=l?0:oe.clamp(-g*14*this.config.bankingScale,-.14,.14),S=new C(Math.cos(o),0,-Math.sin(o)),b=new C().crossVectors(S,E).normalize();b.y<0&&b.negate();const w=S.clone().applyAxisAngle(E,R).normalize(),P=new C().crossVectors(w,E).normalize();s.push({s:u,position:a.clone(),tangent:E,right:w,up:P,curvature:g,bank:R,yaw:o,inTunnel:l,onBridge:c}),h<Wa&&(o+=g*mn,a.x+=-Math.sin(o)*mn,a.z+=-Math.cos(o)*mn)}this.chunkFrames.set(e,s);const d=s[s.length-1];return this.lastChunkEnd.set(e,{pos:d.position.clone(),yaw:d.yaw,y:d.position.y}),s}pruneBefore(e){for(const t of this.chunkFrames.keys())t<e-1&&(this.chunkFrames.delete(t),this.lastChunkEnd.delete(t),this.rampCache.delete(t))}sampleAt(e,t){const i=Math.floor(e/ci),n=this.ensureChunk(i),s=e-i*ci,a=oe.clamp(s/mn,0,Wa-1e-4),o=Math.floor(a),l=o+1,c=a-o,d=n[o],h=n[l];return t.s=e,t.position.lerpVectors(d.position,h.position,c),t.tangent.lerpVectors(d.tangent,h.tangent,c).normalize(),t.right.lerpVectors(d.right,h.right,c).normalize(),t.up.lerpVectors(d.up,h.up,c).normalize(),t.curvature=oe.lerp(d.curvature,h.curvature,c),t.bank=oe.lerp(d.bank,h.bank,c),t.yaw=oe.lerp(d.yaw,h.yaw,c),t.inTunnel=d.inTunnel,t.onBridge=d.onBridge,t}getWorldPoint(e,t,i,n){const s=n??this.sampleAt(e,kh());n&&this.sampleAt(e,n),i.copy(s.position).addScaledVector(s.right,t)}}function kh(){return{s:0,position:new C,tangent:new C(0,0,-1),right:new C(1,0,0),up:new C(0,1,0),curvature:0,bank:0,yaw:0,inTunnel:!1,onBridge:!1}}const Fc=1.225,p_=15.8;class m_{spec;s=20;prevS=20;lateral=0;prevLateral=0;headingOffset=0;heightAboveRoad=0;verticalVel=0;airborne=!1;airPitch=0;airTime=0;jumpStartS=0;lastJumpDistanceM=0;bestJumpDistanceM=0;justLandedIntensity=0;justLandedDistanceM=0;wrecked=!1;engineMult=1;nitroCapMult=1;gripUpgradeMult=1;armorDamageMult=1;steerSensitivity=1;slipstreaming=!1;boostPadTimer=0;speedForward=0;speedLateral=0;angularVel=0;gear=1;rpm=1e3;shiftCooldown=0;manualMode=!1;nitro=1;nitroActive=!1;bodyPitch=0;bodyPitchVel=0;bodyRoll=0;bodyRollVel=0;wheelSpinAngle=0;visualSteerAngle=0;brakeTemp=0;drifting=!1;slipAngle=0;throttle=0;brake=0;distanceM=0;peakSpeedKmh=0;shiftPopEvent=!1;worldPos=new C;worldQuat=new Gt;currentFrame=kh();prevRampHeight=0;prevRampSlope=0;rampLaunchCooldown=0;tmpBasis=new ze;tmpForward=new C;tmpRight=new C;tmpUp=new C;tmpQuatYaw=new Gt;tmpQuatPitch=new Gt;tmpQuatLocal=new Gt;tmpEuler=new xi(0,0,0,"YXZ");yAxis=new C(0,1,0);xAxis=new C(1,0,0);constructor(e){this.spec=e,this.reset(20,0)}setSpec(e){this.spec=e,this.gear=Math.min(this.gear,e.gears),this.rpm=Math.max(e.idleRpm,this.rpm)}setUpgrades(e){this.engineMult=1+(e.engine-1)*.065,this.nitroCapMult=1+(e.nitro-1)*.14,this.gripUpgradeMult=1+(e.grip-1)*.06,this.armorDamageMult=Math.max(.48,1-(e.armor-1)*.13)}reset(e,t=0,i=0){this.s=e,this.prevS=e,this.lateral=t,this.prevLateral=t,this.headingOffset=0,this.speedForward=Math.max(0,i),this.speedLateral=0,this.angularVel=0,this.heightAboveRoad=0,this.verticalVel=0,this.airborne=!1,this.airPitch=0,this.airTime=0,this.jumpStartS=e,this.lastJumpDistanceM=0,this.justLandedIntensity=0,this.justLandedDistanceM=0,this.prevRampHeight=0,this.prevRampSlope=0,this.rampLaunchCooldown=0,this.wrecked=!1,this.gear=i>18?2:1,this.rpm=Math.max(this.spec.idleRpm,i>18?this.spec.redlineRpm*.45:this.spec.idleRpm),this.shiftCooldown=0,this.bodyPitch=0,this.bodyPitchVel=0,this.bodyRoll=0,this.bodyRollVel=0,this.drifting=!1,this.slipAngle=0,this.brakeTemp=0}lookupTorque(e,t){if(t<=e[0].rpm)return e[0].torque;for(let i=0;i<e.length-1;i++){const n=e[i],s=e[i+1];if(t<=s.rpm){const a=(t-n.rpm)/Math.max(1,s.rpm-n.rpm);return n.torque+(s.torque-n.torque)*a}}return e[e.length-1].torque}step(e,t,i,n=1,s=!1){this.prevS=this.s,this.prevLateral=this.lateral,this.shiftPopEvent=!1,this.justLandedIntensity=0,this.justLandedDistanceM=0,this.rampLaunchCooldown=Math.max(0,this.rampLaunchCooldown-e),i.sampleAt(this.s,this.currentFrame);const a=this.spec,o=Math.max(0,this.speedForward),l=o*3.6,c=s||this.wrecked?0:t.throttle,d=s?0:this.wrecked?.65:t.brake,h=s||this.wrecked?0:t.steer,u=!s&&!this.wrecked&&t.nitro,f=!s&&(this.wrecked||t.handbrake);this.throttle=c,this.brake=d,this.boostPadTimer=Math.max(0,this.boostPadTimer-e);const g=this.boostPadTimer>0;if(u&&this.nitro>.03||g)this.nitroActive=!0,g||(this.nitro=Math.max(0,this.nitro-e*.22/this.nitroCapMult));else{this.nitroActive=!1;const Re=this.drifting?.16:0,He=this.slipstreaming?.12:0;this.nitro=Math.min(1,this.nitro+e*(.12+Re+He+Math.min(.06,l/4800))*this.nitroCapMult)}this.shiftCooldown=Math.max(0,this.shiftCooldown-e);const y=!s&&!this.wrecked&&d>.2&&c<.05&&this.speedForward<=.4;y||this.speedForward<-.25?this.gear=-1:this.gear===-1&&this.speedForward>=-.1&&(this.gear=1),this.manualMode&&!s&&!this.wrecked&&this.gear>=1&&(t.shiftUpPressed&&this.gear<a.gears&&this.shiftCooldown<=0&&(this.gear++,this.shiftCooldown=.12,this.shiftPopEvent=!0),t.shiftDownPressed&&this.gear>1&&this.shiftCooldown<=0&&(this.gear--,this.shiftCooldown=.12));const m=Math.abs(this.speedForward),p=a.gearRatios[Math.max(0,Math.min(a.gears-1,Math.max(1,this.gear)-1))],_=m/(2*Math.PI*a.wheelRadius)*60,M=Math.max(a.idleRpm+Math.max(c,this.gear===-1?d:0)*1400,_*p*a.finalDrive);if(this.rpm=oe.lerp(this.rpm,Math.min(a.maxRpm,M),Math.min(1,e*18)),!this.manualMode&&this.shiftCooldown<=0&&!this.airborne&&this.gear>=1){const Re=a.isElectric?a.redlineRpm*.88:a.redlineRpm*.92,He=a.isElectric?a.redlineRpm*.34:a.redlineRpm*.42;this.rpm>=Re&&this.gear<a.gears&&(c>.1||this.nitroActive)?(this.gear++,this.shiftCooldown=.14,a.isElectric||(this.shiftPopEvent=!0)):this.rpm<He&&this.gear>1&&(this.gear--,this.shiftCooldown=.14)}const v=this.airborne?0:oe.clamp(n*this.gripUpgradeMult,.65,1.25),x=this.lookupTorque(a.torqueCurve,this.rpm)*1.55*this.engineMult,E=this.nitroActive?Math.max(c,1):c,R=this.shiftCooldown>.08&&!a.isElectric?.65:1,S=E>.1&&l<110?a.massKg*8.2*this.engineMult*E:0,b=Math.max(S,x*p*a.finalDrive*.92/a.wheelRadius*E*R)*v,w=(a.topSpeedKmh*(.94+this.engineMult*.06)+(this.nitroActive?46:0)+(this.slipstreaming?24:0)+(g?38:0))/3.6,P=o>w-10?oe.clamp((w-o)/10,0,1):1,k=(this.nitroActive&&!this.airborne?a.massKg*11.4*v:this.nitroActive?a.massKg*2.2:0)+(this.slipstreaming&&!this.airborne?a.massKg*3.8:0)+(g&&!this.airborne?a.massKg*12:0),N=.5*Fc*a.dragCoefficient*a.frontalArea*o*o*.62*(this.slipstreaming?.68:1),z=.5*Fc*a.downforceFactor*a.frontalArea*o*o,H=this.airborne?0:.008*(a.massKg*9.81+z)*(m>.1?1:0);if(this.gear===-1&&!this.airborne){const Re=c>.1?22:d>.1?-14:6;this.speedForward=oe.clamp(this.speedForward+Re*e,-13.5,0)}else{let Re=d*a.brakeForceN*1.25*v;f&&!this.airborne&&(Re+=a.brakeForceN*.45*v);const He=!this.airborne&&E<.05&&o>.5?a.massKg*.65:0;let Le=b*P+k-N-H-He;d>.05&&(Le-=Re);const st=Le/a.massKg;this.speedForward=Math.max(0,this.speedForward+st*e),this.speedForward<.08&&E<.05&&!y&&(this.speedForward=0)}const U=this.gear===-1?-4:(b*P+k-N)/a.massKg,$=d*oe.clamp(l/120,0,1);this.brakeTemp=oe.clamp(this.brakeTemp+($*2-.35)*e,0,1);const W=oe.clamp(h*this.steerSensitivity,-1,1),ie=-W*oe.degToRad(26);this.visualSteerAngle=oe.lerp(this.visualSteerAngle,ie,Math.min(1,e*14));const ne=oe.clamp(Math.abs(this.speedForward)*3.6/35,.22,1);if(this.airborne)this.speedLateral=oe.lerp(this.speedLateral,W*1.8,Math.min(1,e*.6)),this.headingOffset=oe.lerp(this.headingOffset,-W*.08,Math.min(1,e*.8));else{const Re=f?1.38:1,He=oe.clamp(n*this.gripUpgradeMult,.72,1.18),Le=W*(14.2+Math.min(9,l/34))*ne*Re*(.9+.1*He)*(this.gear===-1?-.65:1),st=f?4.8:11*He;this.speedLateral=oe.lerp(this.speedLateral,Le,Math.min(1,e*st));const I=oe.clamp(-W*(f?.38:.17)*ne,-.48,.48);this.headingOffset=oe.lerp(this.headingOffset,I,Math.min(1,e*9.5*He)),this.angularVel=(I-this.headingOffset)*8}this.slipAngle=Math.atan2(this.speedLateral,Math.max(6,Math.abs(this.speedForward))),this.drifting=!this.airborne&&l>52&&(f||n<.88&&Math.abs(W)>.55&&l>130||Math.abs(W)>.85&&l>175);const de=this.speedForward*e,be=this.speedLateral*e;this.s=Math.max(0,this.s+de),this.lateral+=be,de>0&&(this.distanceM+=de);const Ae=i.sampleRampAt(this.s,this.lateral),q=Ae.height;if(this.airborne){this.airTime+=e,this.verticalVel-=p_*e,this.heightAboveRoad+=this.verticalVel*e;const Re=oe.clamp(this.verticalVel/Math.max(26,this.speedForward*.75),-.26,.32);if(this.airPitch=oe.lerp(this.airPitch,Re,Math.min(1,e*4.5)),this.heightAboveRoad<=q&&this.verticalVel<0){const He=Math.abs(this.verticalVel);this.heightAboveRoad=q,this.verticalVel=0,this.airborne=!1;const Le=Math.max(0,this.s-this.jumpStartS);this.lastJumpDistanceM=Le,Le>this.bestJumpDistanceM&&(this.bestJumpDistanceM=Le),this.justLandedDistanceM=Le,this.justLandedIntensity=oe.clamp(He/18,.15,1),this.bodyPitchVel-=this.justLandedIntensity*1.4,this.airPitch*=.2,this.airTime=0}}else{const He=this.prevRampHeight>.04&&Ae.height<this.prevRampHeight-.15,Le=Ae.ramp?.kind==="speed_breaker"&&this.speedForward>28&&Ae.slope>.04&&this.rampLaunchCooldown<=0;if(He&&this.prevRampSlope>.05&&this.speedForward>16)this.airborne=!0,this.verticalVel=oe.clamp(this.speedForward*Math.max(.14,this.prevRampSlope*1.45),6.5,23),this.heightAboveRoad=this.prevRampHeight,this.airTime=0,this.jumpStartS=this.s,this.airPitch=oe.clamp(this.prevRampSlope*1.65,.12,.34),this.rampLaunchCooldown=.7;else if(Le&&this.prevRampSlope>.08&&Ae.slope<this.prevRampSlope){const st=oe.clamp((this.speedForward-18)*.24,5.2,16.5);this.airborne=!0,this.verticalVel=st,this.heightAboveRoad=Math.max(this.heightAboveRoad,q),this.airTime=0,this.jumpStartS=this.s,this.airPitch=oe.clamp(st*.018,.1,.28),this.rampLaunchCooldown=.65}else{this.heightAboveRoad=q;const st=oe.clamp(Math.atan(Ae.slope)*.85,-.18,.24);this.airPitch=oe.lerp(this.airPitch,st,Math.min(1,e*18))}}this.prevRampHeight=q,this.prevRampSlope=Ae.slope;const le=((this.airborne?0:oe.clamp(U*-.0046+(this.nitroActive?-.015:0),-.06,.06))-this.bodyPitch)*68-this.bodyPitchVel*12;this.bodyPitchVel+=le*e,this.bodyPitch+=this.bodyPitchVel*e;const Me=((this.airborne?0:oe.clamp(W*ne*.055,-.08,.08))-this.bodyRoll)*64-this.bodyRollVel*11;this.bodyRollVel+=Me*e,this.bodyRoll+=this.bodyRollVel*e,this.airborne?this.wheelSpinAngle+=this.speedForward/a.wheelRadius*e*.4:this.wheelSpinAngle+=this.speedForward/a.wheelRadius*e;const Se=this.speedForward*3.6;Se>this.peakSpeedKmh&&(this.peakSpeedKmh=Se),this.updateWorldTransform(i)}updateWorldTransform(e){e.sampleAt(this.s,this.currentFrame);const t=this.currentFrame;this.worldPos.copy(t.position).addScaledVector(t.right,this.lateral).addScaledVector(t.up,this.heightAboveRoad),this.tmpForward.copy(t.tangent).negate(),this.tmpRight.copy(t.right),this.tmpUp.copy(t.up),this.tmpBasis.makeBasis(this.tmpRight,this.tmpUp,this.tmpForward),this.worldQuat.setFromRotationMatrix(this.tmpBasis),this.tmpQuatYaw.setFromAxisAngle(this.yAxis,this.headingOffset),this.worldQuat.multiply(this.tmpQuatYaw),this.tmpQuatPitch.setFromAxisAngle(this.xAxis,this.airPitch),this.worldQuat.multiply(this.tmpQuatPitch)}getBodyLocalQuat(){return this.tmpEuler.set(this.bodyPitch,0,this.bodyRoll,"YXZ"),this.tmpQuatLocal.setFromEuler(this.tmpEuler),this.tmpQuatLocal}getSpeedKmh(){return Math.max(0,this.speedForward*3.6)}}const Bc="shuto_horizon_save_v3",g_={engine:1,nitro:1,grip:1,armor:1},ts={lifetimeDistanceKm:0,credits:1800,unlockedCars:["kuroha_gt","korsara_v12"],carUpgrades:{},unlockedLevel:1,selectedLevel:1,playMode:"race",levelBestStars:{},levelBestTimes:{},completedMissions:[],unlockedAchievements:[],totalWins:0,totalTakedowns:0,totalCoins:0,bestJumpM:0,perHighwayTopSpeed:{shuto:0,wangan:0,hakone:0,green_valley:0,desert_hot:0,alpine_snow:0,osaka:0},bestNearMissStreak:0,selectedCar:"kuroha_gt",selectedHighway:"shuto",carPaints:{},garageBackdrop:"studio",weather:"night",trafficDensity:"light",quality:"high",volume:.72,muted:!1,musicEnabled:!0,hapticsEnabled:!0,steerSensitivity:1,steeringMode:"buttons",manualTransmission:!1,language:"en"};function Nh(r){return r>=5?0:600+r*650}class y_{data;constructor(){this.data=this.load()}load(){try{const e=window.localStorage.getItem(Bc)||window.localStorage.getItem("shuto_horizon_save_v2");if(!e)return structuredClone(ts);const t=JSON.parse(e),i=new Set(["veyra_w16","korsara_v12","kuroha_gt","tempesta_v10","voltara_ev","solare_f88","bravura_v8","aetheris_x1"]),n=t.selectedCar&&i.has(t.selectedCar)?t.selectedCar:ts.selectedCar,s=Array.isArray(t.unlockedCars)?t.unlockedCars.filter(a=>i.has(a)):[...ts.unlockedCars];return s.includes("kuroha_gt")||s.push("kuroha_gt"),s.includes("korsara_v12")||s.push("korsara_v12"),{...structuredClone(ts),...t,selectedCar:n,unlockedCars:s,carUpgrades:{...t.carUpgrades??{}},completedMissions:Array.isArray(t.completedMissions)?t.completedMissions:[],unlockedAchievements:Array.isArray(t.unlockedAchievements)?t.unlockedAchievements:[],perHighwayTopSpeed:{...ts.perHighwayTopSpeed,...t.perHighwayTopSpeed??{}},levelBestStars:{...t.levelBestStars??{}},levelBestTimes:{...t.levelBestTimes??{}},carPaints:{...t.carPaints??{}}}}catch{return structuredClone(ts)}}get(){return this.data}update(e){Object.assign(this.data,e),this.persist()}getCarUpgrades(e){return this.data.carUpgrades[e]??{...g_}}buyUpgrade(e,t){const i={...this.getCarUpgrades(e)},n=i[t];if(n>=5)return!1;const s=Nh(n);return this.data.credits<s?!1:(this.data.credits-=s,i[t]=n+1,this.data.carUpgrades[e]=i,this.persist(),!0)}setCarPaint(e,t){this.data.carPaints[e]={...t},this.persist()}getCarPaint(e){return this.data.carPaints[e]}unlockCar(e,t){return this.data.unlockedCars.includes(e)?!0:this.data.credits<t?!1:(this.data.credits-=t,this.data.unlockedCars.push(e),this.persist(),!0)}addCredits(e){e>0&&Number.isFinite(e)&&(this.data.credits+=Math.round(e),this.persist())}markAchievement(e,t){return this.data.unlockedAchievements.includes(e)?!1:(this.data.unlockedAchievements.push(e),this.data.credits+=t,this.persist(),!0)}recordRaceFinish(e,t,i,n,s,a,o,l,c){this.data.credits+=Math.max(0,Math.round(s)),t===1&&this.data.totalWins++,this.data.totalTakedowns+=o,this.data.totalCoins+=l,a>this.data.bestJumpM&&(this.data.bestJumpM=Math.round(a));for(const g of c)this.data.completedMissions.includes(g)||this.data.completedMissions.push(g);const d=this.data.levelBestStars[e]??0;n>d&&(this.data.levelBestStars[e]=n);const h=this.data.levelBestTimes[e];let u=!1;(h===void 0||i<h)&&(this.data.levelBestTimes[e]=Number(i.toFixed(2)),u=!0);let f=!1;return e>=this.data.unlockedLevel&&e<10&&n>=1&&(this.data.unlockedLevel=e+1,f=!0),this.persist(),{unlockedNext:f,newRecord:u}}recordDriveStats(e,t,i,n,s=0){t>0&&Number.isFinite(t)&&(this.data.lifetimeDistanceKm+=t),i>(this.data.perHighwayTopSpeed[e]??0)&&(this.data.perHighwayTopSpeed[e]=Math.round(i)),n>this.data.bestNearMissStreak&&(this.data.bestNearMissStreak=n),s>this.data.bestJumpM&&(this.data.bestJumpM=Math.round(s)),this.persist()}persist(){try{window.localStorage.setItem(Bc,JSON.stringify(this.data))}catch{}}}const __=["#1759d6","#ff5a14","#24c45c","#edf2f7","#d92828","#f2b705","#15181f","#06b6d4"],v_=["","#00e5ff","#ff2a6d","#22c55e","#f59e0b","#a855f7"],M_=["#f2b705","#ff5a14","#ef4444","#00d4ff","#22c55e","#f5f7fb"],w_=["#18191e","#2f3542","#9ca5b5","#c9a15d"],b_=[{id:"metallic",label:"Metal"},{id:"pearlescent",label:"Pearl"},{id:"matte",label:"Matte"}],x_=[{id:"default",label:"Std"},{id:"gt_wing",label:"GT Wing"},{id:"ducktail",label:"Low"},{id:"none",label:"None"}];class S_{root;layer;cars;cb;currentCar;currentHighway;currentPaint;activeTab="levels";showInstallBtn=!0;constructor(e,t,i,n){this.root=e,this.cars=t,this.cb=n,this.currentCar=t.find(o=>o.id===i.selectedCar)??t[0],this.currentHighway=i.selectedHighway,this.currentPaint=this.defaultPaintFor(i,this.currentCar);const s=window.matchMedia("(display-mode: standalone)").matches||window.matchMedia("(display-mode: fullscreen)").matches||navigator.standalone===!0,a=!!window.Capacitor?.isNativePlatform?.();this.showInstallBtn=!s&&!a,this.root.innerHTML='<div class="garage-layer" id="garage-layer"></div>',this.layer=this.root.querySelector("#garage-layer"),this.render(i)}defaultPaintFor(e,t){return e.carPaints[t.id]??{color:t.defaultColor,finish:t.defaultFinish,caliperColor:t.defaultCaliper,wheelTint:t.defaultWheelTint,underglowColor:"",windowTint:.86,spoilerStyle:"default",racingStripe:t.archetype==="muscle_gt"}}setVisible(e){this.layer.classList.toggle("hidden",!e)}hideInstallButton(){this.showInstallBtn=!1,this.layer.querySelector("#garage-install-btn")?.remove()}render(e){const t=e.language,i=this.currentCar,n=e.unlockedCars.includes(i.id)||i.priceCredits===0,s=e.credits>=i.priceCredits,a=Dn.find(o=>o.level===e.selectedLevel)??Dn[0];this.layer.innerHTML=`
      <div class="garage-header">
        <div class="garage-brand">
          <h1>SHUTO<span>HORIZON</span></h1>
          <p>10 Levels • Time Attack • Knockout • 8 Supercars • Tuning</p>
        </div>
        <div class="garage-header-right">
          <button class="install-app-btn subtle" id="garage-lang-btn" type="button">${t==="hi"?"हिंदी":"EN"}</button>
          <button class="install-app-btn subtle" id="garage-rev-btn" type="button">🔊 REV</button>
          ${this.showInstallBtn?'<button class="install-app-btn" id="garage-install-btn" type="button">⬇ Install</button>':""}
          <div class="garage-lifetime-card">
            <div class="hud-stat">
              <span class="hud-stat-label">${Ve(t,"credits")}</span>
              <span class="hud-stat-value accent">CR ${e.credits.toLocaleString()}</span>
            </div>
            <div class="hud-stat">
              <span class="hud-stat-label">Lv</span>
              <span class="hud-stat-value">${e.unlockedLevel}/10</span>
            </div>
            <div class="hud-stat">
              <span class="hud-stat-label">${Ve(t,"wins")}</span>
              <span class="hud-stat-value">${e.totalWins}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="garage-mid">
        <div class="garage-panel compact-hub">
          <div class="hub-tabs quad">
            <button type="button" class="hub-tab-btn ${this.activeTab==="levels"?"active":""}" data-tab="levels">LEVELS</button>
            <button type="button" class="hub-tab-btn ${this.activeTab==="cars"?"active":""}" data-tab="cars">CARS (8)</button>
            <button type="button" class="hub-tab-btn ${this.activeTab==="modes"?"active":""}" data-tab="modes">MODES</button>
            <button type="button" class="hub-tab-btn ${this.activeTab==="trophies"?"active":""}" data-tab="trophies">🏆 ${e.unlockedAchievements.length}/${Uo.length}</button>
          </div>

          <div class="hub-content">
            ${this.activeTab==="levels"?this.renderLevelsTab(e):""}
            ${this.activeTab==="cars"?this.renderCarsTab(e,n,s):""}
            ${this.activeTab==="modes"?this.renderModesTab(e):""}
            ${this.activeTab==="trophies"?this.renderTrophiesTab(e):""}
          </div>
        </div>
      </div>

      <div class="garage-footer">
        <div class="garage-selected-strip">
          <span class="sel-car-name">${i.name}</span>
          <span class="sel-car-meta">${i.drivetrain} • ${i.topSpeedKmh} km/h • ${n?Ve(t,"ready"):`${i.priceCredits.toLocaleString()} CR`}</span>
        </div>
        <div class="garage-cta-group">
          ${["studio","rooftop","daylight"].map(o=>`
            <button type="button" class="bg-pill ${e.garageBackdrop===o?"active":""}" data-backdrop="${o}">${o==="studio"?"DARK":o==="rooftop"?"SUNSET":"DAY"}</button>
          `).join("")}
          ${n?`
            <button type="button" class="city-cta-btn tokyo" id="footer-tokyo-btn">🗼 ${Ve(t,"tokyoCity")}</button>
            <button type="button" class="city-cta-btn jaipur" id="footer-jaipur-btn">🏰 ${Ve(t,"jaipurCity")}</button>
          `:""}
          ${n?this.activeTab==="modes"?`<button type="button" class="drive-cta-btn" id="garage-free-btn">${Ve(t,"freeDriveBtn")}</button>`:`<button type="button" class="drive-cta-btn" id="garage-race-btn">${Ve(t,"raceBtn")} ${a.level} →</button>`:`<button type="button" class="drive-cta-btn ${s?"buy":"locked"}" id="garage-buy-btn" ${s?"":"disabled"}>${Ve(t,"buyBtn")} ${i.priceCredits.toLocaleString()} CR</button>`}
        </div>
      </div>
    `,this.bindHandlers(e)}renderLevelsTab(e){const t=e.language,i=Dn.find(n=>n.level===e.selectedLevel)??Dn[0];return`
      <div class="level-grid">
        ${Dn.map(n=>{const s=n.level<=e.unlockedLevel,a=n.level===e.selectedLevel,o=e.levelBestStars[n.level]??0,l=o>0?"★".repeat(o)+"☆".repeat(3-o):"";return`
            <button type="button" class="level-cell ${a?"active":""} ${s?"":"locked"}" data-level="${n.level}" ${s?"":"disabled"}>
              <div class="lv-num">${s?`L${n.level}`:"🔒"}</div>
              <div class="lv-city">${n.cityTag}</div>
              <div class="lv-stars">${l||`${n.distanceKm}km`}</div>
            </button>
          `}).join("")}
      </div>
      <div class="level-detail-box">
        <div class="ld-top">
          <strong>Level ${i.level}: ${i.name}</strong>
          <span class="ld-reward">+${i.rewardCredits.toLocaleString()} CR</span>
        </div>
        <div class="ld-meta">${i.cityTag} • ${Yi[i.weather].label} • ${i.distanceKm} km • ${i.rivalCount} Rivals</div>
        <div class="mission-list compact">
          ${i.missions.map(n=>{const s=e.completedMissions.includes(n.id);return`<div class="mission-row ${s?"done":""}"><span>${s?"✓":"○"} ${t==="hi"?n.labelHi:n.labelEn}</span><span>+${n.rewardCredits} CR</span></div>`}).join("")}
        </div>
      </div>
    `}renderCarsTab(e,t,i){const n=e.language,s=this.currentCar,a=e.carUpgrades[s.id]??{engine:1,nitro:1,grip:1,armor:1};return`
      <div class="car-list-grid">
        ${this.cars.map(o=>{const l=e.unlockedCars.includes(o.id)||o.priceCredits===0;return`
            <button type="button" class="car-mini-card ${o.id===s.id?"active":""} ${l?"":"locked"}" data-car="${o.id}">
              <div class="cmc-top"><span class="cmc-dot" style="background:${o.defaultColor}"></span><span class="cmc-brand">${o.brand}</span></div>
              <div class="cmc-name">${o.name}</div>
              <div class="cmc-meta">${o.topSpeedKmh} km/h • ${l?Ve(n,"owned"):`${o.priceCredits.toLocaleString()} CR`}</div>
            </button>
          `}).join("")}
      </div>

      ${t?`
        <div class="custom-group">
          <div class="panel-eyebrow">${Ve(n,"upgrades")}</div>
          <div class="upgrade-grid">
            ${["engine","nitro","grip","armor"].map(o=>{const l=a[o],c=Nh(l),d=l<5&&e.credits>=c;return`
                <button type="button" class="upg-btn ${l>=5?"max":d?"":"locked"}" data-upgrade="${o}" ${l>=5||!d?"disabled":""}>
                  <span class="upg-name">${o.toUpperCase()}</span>
                  <span class="upg-pips">${"■".repeat(l)}${"□".repeat(5-l)}</span>
                  <span class="upg-cost">${l>=5?"MAX":`${c} CR`}</span>
                </button>
              `}).join("")}
          </div>
        </div>

        <div class="custom-group">
          <div class="panel-eyebrow">${Ve(n,"paint")}</div>
          <div class="swatch-row">
            ${__.map(o=>`<button type="button" class="swatch-btn ${this.currentPaint.color.toLowerCase()===o?"active":""}" data-paint="${o}" style="background:${o}"></button>`).join("")}
          </div>
          <div class="seg-row">
            ${b_.map(o=>`<button type="button" class="seg-btn ${this.currentPaint.finish===o.id?"active":""}" data-finish="${o.id}">${o.label}</button>`).join("")}
            <button type="button" class="seg-btn ${this.currentPaint.racingStripe?"active":""}" id="toggle-stripe-btn">Stripe</button>
          </div>
          <div class="panel-eyebrow" style="margin-top:6px">${Ve(n,"underglow")} & ${Ve(n,"spoiler")}</div>
          <div class="swatch-row">
            ${v_.map(o=>`<button type="button" class="swatch-btn sm ${this.currentPaint.underglowColor===o?"active":""}" data-glow="${o}" style="background:${o||"#222"}" title="${o||"Off"}">${o?"":"×"}</button>`).join("")}
            ${M_.slice(0,4).map(o=>`<button type="button" class="swatch-btn sm ${this.currentPaint.caliperColor.toLowerCase()===o?"active":""}" data-caliper="${o}" style="background:${o}"></button>`).join("")}
            ${w_.slice(0,2).map(o=>`<button type="button" class="swatch-btn sm ${this.currentPaint.wheelTint.toLowerCase()===o?"active":""}" data-wheel="${o}" style="background:${o}"></button>`).join("")}
          </div>
          <div class="seg-row">
            ${x_.map(o=>`<button type="button" class="seg-btn ${this.currentPaint.spoilerStyle===o.id?"active":""}" data-spoiler="${o.id}">${o.label}</button>`).join("")}
          </div>
        </div>
      `:`
        <div class="unlock-note">${i?"Ready to purchase with credits!":`Win races to earn ${(s.priceCredits-e.credits).toLocaleString()} more CR.`}</div>
      `}
    `}renderModesTab(e){const t=e.language,i=e.steeringMode??"buttons";return`
      <div class="panel-eyebrow">Open City Maps (Bypass • Bazaar • Gali • Red Lights)</div>
      <div class="city-launch-row">
        <button type="button" class="city-cta-btn tokyo wide" id="mode-tokyo-btn">🗼 ${Ve(t,"tokyoCity")}<small>Shibuya • Tower • Neon</small></button>
        <button type="button" class="city-cta-btn jaipur wide" id="mode-jaipur-btn">🏰 ${Ve(t,"jaipurCity")}<small>Hawa Mahal • Johari Bazaar</small></button>
      </div>
      <div class="panel-eyebrow" style="margin-top:8px">${Ve(t,"steerMode")}</div>
      <div class="seg-row" style="margin-bottom:8px">
        <button type="button" class="seg-btn ${i==="buttons"?"active":""}" data-gsteer="buttons">${Ve(t,"btnMode")}</button>
        <button type="button" class="seg-btn ${i==="tilt"?"active":""}" data-gsteer="tilt">📱 ${Ve(t,"tiltMode")}</button>
        <button type="button" class="seg-btn ${i==="wheel"?"active":""}" data-gsteer="wheel">🎡 ${Ve(t,"wheelMode")}</button>
      </div>
      <div class="panel-eyebrow">Quick Race Modes</div>
      <div class="seg-row" style="margin-bottom:8px">
        <button type="button" class="mode-cta-btn" id="mode-time-btn">⏱ ${Ve(t,"timeAttackBtn")}</button>
        <button type="button" class="mode-cta-btn ko" id="mode-ko-btn">💀 ${Ve(t,"knockoutBtn")}</button>
      </div>
      <div class="panel-eyebrow">Select Highway / Biome</div>
      <div class="hw-list">
        ${j0.map(n=>`
          <button type="button" class="hw-btn ${n.id===this.currentHighway?"active":""}" data-hw="${n.id}">
            <div class="hw-btn-top"><span>${n.name}</span><span class="hw-btn-jp">${n.regionLabel}</span></div>
          </button>`).join("")}
      </div>
      <div class="panel-eyebrow" style="margin-top:8px">Weather</div>
      <div class="seg-grid">
        ${Ws.map(n=>`<button type="button" class="seg-btn ${e.weather===n?"active":""}" data-weather="${n}">${Yi[n].label}</button>`).join("")}
      </div>
      <div class="panel-eyebrow" style="margin-top:8px">Traffic Density</div>
      <div class="seg-row">
        ${["empty","light","medium","heavy"].map(n=>`<button type="button" class="seg-btn ${e.trafficDensity===n?"active":""}" data-traffic="${n}">${n==="empty"?"Off":n==="light"?"Low":n==="medium"?"Med":"High"}</button>`).join("")}
      </div>
    `}renderTrophiesTab(e){const t=e.language;return`
      <div class="trophy-list">
        ${Uo.map(i=>{const n=e.unlockedAchievements.includes(i.id);return`
            <div class="trophy-row ${n?"got":""}">
              <span class="tr-ico">${n?i.icon:"🔒"}</span>
              <div class="tr-info">
                <strong>${t==="hi"?i.titleHi:i.titleEn}</strong>
                <span>${t==="hi"?i.descHi:i.descEn}</span>
              </div>
              <span class="tr-rew">+${i.rewardCredits} CR</span>
            </div>
          `}).join("")}
      </div>
    `}bindHandlers(e){this.layer.querySelector("#garage-install-btn")?.addEventListener("click",this.cb.onInstallApp),this.layer.querySelector("#garage-rev-btn")?.addEventListener("click",this.cb.onRevEngine),this.layer.querySelector("#garage-lang-btn")?.addEventListener("click",()=>{this.cb.onToggleLang(),this.render({...e,language:e.language==="en"?"hi":"en"})}),this.layer.querySelectorAll("[data-backdrop]").forEach(t=>{t.addEventListener("click",()=>{const i=t.getAttribute("data-backdrop");this.cb.onBackdropChange(i),this.render({...e,garageBackdrop:i})})}),this.layer.querySelectorAll("[data-tab]").forEach(t=>{t.addEventListener("click",()=>{this.activeTab=t.getAttribute("data-tab"),this.render(e)})}),this.layer.querySelectorAll("[data-level]").forEach(t=>{t.addEventListener("click",()=>{const i=parseInt(t.getAttribute("data-level"),10);this.cb.onSelectLevel(i),this.render({...e,selectedLevel:i})})}),this.layer.querySelectorAll("[data-car]").forEach(t=>{t.addEventListener("click",()=>{const i=t.getAttribute("data-car"),n=this.cars.find(s=>s.id===i);n&&(this.currentCar=n,this.currentPaint=this.defaultPaintFor(e,n),this.cb.onSelectCar(i),this.render(e))})}),this.layer.querySelectorAll("[data-upgrade]").forEach(t=>{t.addEventListener("click",()=>{const i=t.getAttribute("data-upgrade");this.cb.onBuyUpgrade(this.currentCar.id,i)&&this.render(e)})}),this.layer.querySelectorAll("[data-hw]").forEach(t=>{t.addEventListener("click",()=>{const i=t.getAttribute("data-hw");this.currentHighway=i,this.cb.onSelectHighway(i),this.render(e)})}),this.layer.querySelectorAll("[data-weather]").forEach(t=>{t.addEventListener("click",()=>{const i=t.getAttribute("data-weather");this.cb.onSelectWeather(i),this.render({...e,weather:i})})}),this.layer.querySelectorAll("[data-traffic]").forEach(t=>{t.addEventListener("click",()=>{const i=t.getAttribute("data-traffic");this.cb.onSelectTraffic(i),this.render({...e,trafficDensity:i})})}),this.layer.querySelectorAll("[data-paint]").forEach(t=>{t.addEventListener("click",()=>{this.currentPaint={...this.currentPaint,color:t.getAttribute("data-paint")},this.cb.onPaintChange(this.currentPaint),this.render(e)})}),this.layer.querySelectorAll("[data-glow]").forEach(t=>{t.addEventListener("click",()=>{this.currentPaint={...this.currentPaint,underglowColor:t.getAttribute("data-glow")},this.cb.onPaintChange(this.currentPaint),this.render(e)})}),this.layer.querySelectorAll("[data-spoiler]").forEach(t=>{t.addEventListener("click",()=>{this.currentPaint={...this.currentPaint,spoilerStyle:t.getAttribute("data-spoiler")},this.cb.onPaintChange(this.currentPaint),this.render(e)})}),this.layer.querySelector("#toggle-stripe-btn")?.addEventListener("click",()=>{this.currentPaint={...this.currentPaint,racingStripe:!this.currentPaint.racingStripe},this.cb.onPaintChange(this.currentPaint),this.render(e)}),this.layer.querySelectorAll("[data-finish]").forEach(t=>{t.addEventListener("click",()=>{this.currentPaint={...this.currentPaint,finish:t.getAttribute("data-finish")},this.cb.onPaintChange(this.currentPaint),this.render(e)})}),this.layer.querySelectorAll("[data-caliper]").forEach(t=>{t.addEventListener("click",()=>{this.currentPaint={...this.currentPaint,caliperColor:t.getAttribute("data-caliper")},this.cb.onPaintChange(this.currentPaint),this.render(e)})}),this.layer.querySelectorAll("[data-wheel]").forEach(t=>{t.addEventListener("click",()=>{this.currentPaint={...this.currentPaint,wheelTint:t.getAttribute("data-wheel")},this.cb.onPaintChange(this.currentPaint),this.render(e)})}),this.layer.querySelector("#garage-buy-btn")?.addEventListener("click",()=>{this.cb.onBuyCar(this.currentCar.id,this.currentCar.priceCredits)&&this.render(e)}),this.layer.querySelector("#garage-race-btn")?.addEventListener("click",()=>this.cb.onStartPlay("race")),this.layer.querySelector("#garage-free-btn")?.addEventListener("click",()=>this.cb.onStartPlay("freeroam")),this.layer.querySelector("#mode-time-btn")?.addEventListener("click",()=>this.cb.onStartPlay("time_attack")),this.layer.querySelector("#mode-ko-btn")?.addEventListener("click",()=>this.cb.onStartPlay("knockout")),this.layer.querySelector("#footer-tokyo-btn")?.addEventListener("click",()=>this.cb.onStartPlay("tokyo_city")),this.layer.querySelector("#footer-jaipur-btn")?.addEventListener("click",()=>this.cb.onStartPlay("jaipur_city")),this.layer.querySelector("#mode-tokyo-btn")?.addEventListener("click",()=>this.cb.onStartPlay("tokyo_city")),this.layer.querySelector("#mode-jaipur-btn")?.addEventListener("click",()=>this.cb.onStartPlay("jaipur_city")),this.layer.querySelectorAll("[data-gsteer]").forEach(t=>{t.addEventListener("click",()=>{const i=t.getAttribute("data-gsteer");this.cb.onSteeringMode(i),this.render({...e,steeringMode:i})})})}}function T_(r){const e=Math.max(0,Math.floor(r)),t=Math.floor(e/60),i=e%60;return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}class E_{root;layer;vignette;modeBadge;posBadge;gapBadge;hwName;hpFill;hpText;progressWrap;progressTrack;progressFill;progressText;tunnelBadge;draftBadge;zoneBadge;signalPill;minimapWrap;minimapCtx=null;elapsedEl;distEl;coinsEl;creditsEl;koBadge;speedEl;gearEl;rpmArc;nitroFill;fpsEl;nearMissToast;nearMissStreakEl;nearMissBonusEl;jumpToast;jumpDistEl;eventBanner;countdownEl;camBtn;musicBtn;langBtn;weatherBtn;trafficBtn;transBtn;muteBtn;pauseBtn;constructor(e,t){this.root=e,this.vignette=document.createElement("div"),this.vignette.className="collision-vignette",document.body.appendChild(this.vignette),this.root.innerHTML=`
      <div class="hud-layer hidden" id="hud-layer">
        <div class="hud-top-row">
          <div class="hud-left-stack">
            <div class="hud-badge-line">
              <span class="hud-mode-badge" id="hud-mode-badge">LVL 1</span>
              <span class="hud-pos-badge" id="hud-pos-badge">P1/4</span>
              <span class="hud-gap-badge" id="hud-gap-badge" style="display:none">LEAD</span>
              <span class="highway-name" id="hud-hw-name">Metro Neon</span>
              <span class="zone-badge" id="hud-zone-badge" style="display:none">BAZAAR</span>
              <span class="signal-pill" id="hud-signal-pill" style="display:none">RED • STOP</span>
              <span class="ko-badge" id="hud-ko-badge" style="display:none">KO 15s</span>
              <span class="tunnel-indicator" id="hud-tunnel-badge" style="display:none">TUNNEL</span>
              <span class="draft-indicator" id="hud-draft-badge" style="display:none">DRAFT</span>
            </div>

            <div class="hud-bars-line">
              <div class="hud-mini-bar">
                <span class="mini-label">HP</span>
                <div class="mini-track"><div class="mini-fill hp" id="hud-hp-fill" style="width:100%"></div></div>
                <span class="mini-val" id="hud-hp-text">100%</span>
              </div>

              <div class="hud-mini-bar wide" id="hud-progress-wrap">
                <div class="mini-track gap-strip" id="hud-prog-track">
                  <div class="mini-fill prog" id="hud-prog-fill" style="width:0%"></div>
                </div>
                <span class="mini-val" id="hud-prog-text">0.0/1.8km</span>
              </div>
            </div>

            <div class="hud-stats-strip">
              <span class="hud-chip-val" id="hud-elapsed">00:00</span>
              <span class="hud-chip-sep">•</span>
              <span class="hud-chip-val" id="hud-dist">0.00 km</span>
              <span class="hud-chip-sep">•</span>
              <span class="hud-chip-val coin" id="hud-coins">🪙 0</span>
              <span class="hud-chip-sep">•</span>
              <span class="hud-chip-val accent" id="hud-credits">CR 1,800</span>
            </div>

            <div class="city-minimap-wrap" id="city-minimap-wrap" style="display:none">
              <canvas id="city-minimap" width="128" height="128"></canvas>
              <span class="minimap-caption">GPS</span>
            </div>
          </div>

          <div class="hud-quick-bar">
            <button class="hud-icon-btn" id="hud-btn-cam" type="button" title="Camera (C)">CAM</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-rear" type="button" title="Hold Rear View (B)">REAR</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-horn" type="button" title="Horn (H)">HORN</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-music" type="button" title="Radio Music">♪</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-weather" type="button" title="Weather">NIGHT</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-traffic" type="button" title="Traffic">LOW</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-trans" type="button" title="Transmission">AUTO</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-mute" type="button" title="Audio">SFX</button>
            <button class="hud-icon-btn desktop-only" id="hud-btn-lang" type="button" title="Language">EN</button>
            <button class="hud-icon-btn" id="hud-btn-garage" type="button" title="Garage / Cars">CARS</button>
            <button class="hud-icon-btn accent" id="hud-btn-pause" type="button" title="Pause (Esc)">PAUSE</button>
          </div>
        </div>

        <div class="hud-center-alerts">
          <div class="countdown-banner" id="hud-countdown"></div>
          <div class="event-banner" id="hud-event-banner"></div>
          <div class="jump-toast" id="hud-jump-toast">
            <span class="jump-label">AIR JUMP</span>
            <span class="jump-dist" id="hud-jump-dist">0m</span>
          </div>
          <div class="near-miss-toast" id="hud-nearmiss">
            <span class="near-miss-title">NEAR MISS</span>
            <span class="near-miss-streak" id="hud-nm-streak">×1</span>
            <span class="hud-stat-label" id="hud-nm-bonus">+CR & NOS</span>
          </div>
        </div>

        <div class="hud-bottom-row">
          <div class="hud-hints">
            <span><kbd>WASD</kbd> Drive</span>
            <span><kbd>SPACE</kbd> Drift</span>
            <span><kbd>SHIFT</kbd> Nitro</span>
            <span><kbd>H</kbd> Horn</span>
            <span><kbd>B</kbd> Rear</span>
            <span><kbd>C</kbd> Cam</span>
            <span><kbd>P</kbd> Pause</span>
          </div>

          <div class="hud-cluster arc-cluster">
            <div class="fps-pill" id="hud-fps">60 FPS</div>
            <svg class="rpm-arc-svg" viewBox="0 0 180 96" aria-hidden="true">
              <path d="M 16 86 A 74 74 0 0 1 164 86" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="10" stroke-linecap="round" />
              <path id="hud-rpm-arc" d="M 16 86 A 74 74 0 0 1 164 86" fill="none" stroke="#22d3ee" stroke-width="10" stroke-linecap="round" stroke-dasharray="232" stroke-dashoffset="200" />
            </svg>
            <div class="arc-readout">
              <div class="speed-digits" id="hud-speed">0</div>
              <div class="arc-meta">
                <span class="gear-badge" id="hud-gear">1</span>
                <span class="speed-unit">KM/H</span>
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
    `,this.layer=this.root.querySelector("#hud-layer"),this.modeBadge=this.root.querySelector("#hud-mode-badge"),this.posBadge=this.root.querySelector("#hud-pos-badge"),this.gapBadge=this.root.querySelector("#hud-gap-badge"),this.hwName=this.root.querySelector("#hud-hw-name"),this.hpFill=this.root.querySelector("#hud-hp-fill"),this.hpText=this.root.querySelector("#hud-hp-text"),this.progressWrap=this.root.querySelector("#hud-progress-wrap"),this.progressTrack=this.root.querySelector("#hud-prog-track"),this.progressFill=this.root.querySelector("#hud-prog-fill"),this.progressText=this.root.querySelector("#hud-prog-text"),this.tunnelBadge=this.root.querySelector("#hud-tunnel-badge"),this.draftBadge=this.root.querySelector("#hud-draft-badge"),this.zoneBadge=this.root.querySelector("#hud-zone-badge"),this.signalPill=this.root.querySelector("#hud-signal-pill"),this.minimapWrap=this.root.querySelector("#city-minimap-wrap");const i=this.root.querySelector("#city-minimap");this.minimapCtx=i?i.getContext("2d"):null,this.koBadge=this.root.querySelector("#hud-ko-badge"),this.elapsedEl=this.root.querySelector("#hud-elapsed"),this.distEl=this.root.querySelector("#hud-dist"),this.coinsEl=this.root.querySelector("#hud-coins"),this.creditsEl=this.root.querySelector("#hud-credits"),this.speedEl=this.root.querySelector("#hud-speed"),this.gearEl=this.root.querySelector("#hud-gear"),this.rpmArc=this.root.querySelector("#hud-rpm-arc"),this.nitroFill=this.root.querySelector("#hud-nitro-fill"),this.fpsEl=this.root.querySelector("#hud-fps"),this.nearMissToast=this.root.querySelector("#hud-nearmiss"),this.nearMissStreakEl=this.root.querySelector("#hud-nm-streak"),this.nearMissBonusEl=this.root.querySelector("#hud-nm-bonus"),this.jumpToast=this.root.querySelector("#hud-jump-toast"),this.jumpDistEl=this.root.querySelector("#hud-jump-dist"),this.eventBanner=this.root.querySelector("#hud-event-banner"),this.countdownEl=this.root.querySelector("#hud-countdown"),this.camBtn=this.root.querySelector("#hud-btn-cam"),this.musicBtn=this.root.querySelector("#hud-btn-music"),this.langBtn=this.root.querySelector("#hud-btn-lang"),this.weatherBtn=this.root.querySelector("#hud-btn-weather"),this.trafficBtn=this.root.querySelector("#hud-btn-traffic"),this.transBtn=this.root.querySelector("#hud-btn-trans"),this.muteBtn=this.root.querySelector("#hud-btn-mute"),this.pauseBtn=this.root.querySelector("#hud-btn-pause");const n=this.root.querySelector("#hud-btn-rear");n.addEventListener("pointerdown",t.onLookBackDown),n.addEventListener("pointerup",t.onLookBackUp),n.addEventListener("pointerleave",t.onLookBackUp),this.root.querySelector("#hud-btn-horn").addEventListener("click",t.onHorn),this.camBtn.addEventListener("click",t.onCycleCamera),this.musicBtn.addEventListener("click",t.onToggleMusic),this.langBtn.addEventListener("click",t.onToggleLang),this.weatherBtn.addEventListener("click",t.onCycleWeather),this.trafficBtn.addEventListener("click",t.onCycleTraffic),this.transBtn.addEventListener("click",t.onToggleTransmission),this.muteBtn.addEventListener("click",t.onToggleMute),this.root.querySelector("#hud-btn-garage").addEventListener("click",t.onGarage),this.pauseBtn.addEventListener("click",t.onPause)}setVisible(e){this.layer.classList.toggle("hidden",!e)}setQuickLabels(e,t,i,n){this.weatherBtn.textContent=e,this.trafficBtn.textContent=t,this.muteBtn.textContent=n?"MUTE":"SFX",this.muteBtn.classList.toggle("active",n)}update(e){const t=e.language;if(this.pauseBtn.textContent=Ve(t,"pause"),this.langBtn.textContent=Ve(t,"langLabel"),this.musicBtn.classList.toggle("active",e.musicEnabled),e.playMode==="race"||e.playMode==="knockout"){this.modeBadge.textContent=e.playMode==="knockout"?"KO":`LVL ${e.levelNumber}`,this.posBadge.style.display="inline-flex",this.posBadge.textContent=`P${e.racePosition}/${e.totalRacers}`,this.posBadge.classList.toggle("lead",e.racePosition===1),this.gapBadge.style.display="inline-flex",this.gapBadge.textContent=e.racePosition===1?"LEAD":`+${e.leaderGapM}m`,this.progressWrap.style.display="flex";const o=Math.max(0,Math.min(100,e.distanceKm/Math.max(.1,e.raceDistanceKm)*100));this.progressFill.style.width=`${o}%`,this.progressText.textContent=`${e.distanceKm.toFixed(1)}/${e.raceDistanceKm.toFixed(1)}km`,this.progressTrack.querySelectorAll(".race-dot").forEach(l=>l.remove());for(const l of e.raceDots){const c=document.createElement("span");c.className=`race-dot ${l.isPlayer?"player":""}`,c.style.left=`${(l.frac*100).toFixed(1)}%`,c.style.background=l.color,this.progressTrack.appendChild(c)}e.playMode==="knockout"?(this.koBadge.style.display="inline-flex",this.koBadge.textContent=`KO ${Math.ceil(e.knockoutTimerSec)}s`,this.koBadge.classList.toggle("urgent",e.knockoutTimerSec<5)):this.koBadge.style.display="none"}else if(e.playMode==="time_attack"){this.modeBadge.textContent="TIME",this.posBadge.style.display="none",this.gapBadge.style.display="none",this.koBadge.style.display="inline-flex",this.koBadge.textContent=`${Math.max(0,e.timeRemainingSec).toFixed(1)}s`,this.koBadge.classList.toggle("urgent",e.timeRemainingSec<10),this.progressWrap.style.display="flex";const o=Math.max(0,Math.min(100,e.distanceKm/Math.max(.1,e.raceDistanceKm)*100));this.progressFill.style.width=`${o}%`,this.progressText.textContent=`${e.distanceKm.toFixed(1)}/${e.raceDistanceKm.toFixed(1)}km`}else e.playMode==="tokyo_city"||e.playMode==="jaipur_city"?(this.modeBadge.textContent=e.playMode==="jaipur_city"?"JAIPUR":"TOKYO",this.posBadge.style.display="none",this.gapBadge.style.display="none",this.koBadge.style.display="none",this.progressWrap.style.display="none"):(this.modeBadge.textContent="FREE",this.posBadge.style.display="none",this.gapBadge.style.display="none",this.koBadge.style.display="none",this.progressWrap.style.display="none");const i=e.playMode==="tokyo_city"||e.playMode==="jaipur_city";this.minimapWrap.style.display=i?"block":"none",i&&e.cityZone?(this.zoneBadge.style.display="inline-flex",this.zoneBadge.textContent=e.cityZone):this.zoneBadge.style.display="none",i&&e.signalState?(this.signalPill.style.display="inline-flex",this.signalPill.className=`signal-pill ${e.signalState}`,this.signalPill.textContent=e.signalState==="red"?"● RED STOP":e.signalState==="yellow"?"● YELLOW":"● GREEN GO"):this.signalPill.style.display="none",this.hwName.textContent=e.highwayName,this.tunnelBadge.style.display=e.inTunnel?"inline-flex":"none",this.draftBadge.style.display=e.slipstreaming?"inline-flex":"none",this.draftBadge.textContent=Ve(t,"slipstream");const n=Math.max(0,Math.min(100,Math.round(e.healthPct)));this.hpFill.style.width=`${n}%`,this.hpFill.classList.toggle("warn",n<=55&&n>25),this.hpFill.classList.toggle("crit",n<=25),this.hpText.textContent=`${n}%`,this.elapsedEl.textContent=T_(e.elapsedSeconds),this.distEl.textContent=`${e.distanceKm.toFixed(2)} km`,this.coinsEl.textContent=`🪙 ${e.coinsCollected}`,this.creditsEl.textContent=`CR ${e.credits.toLocaleString()}`,this.speedEl.textContent=Math.round(e.speedKmh).toString(),this.gearEl.textContent=e.gear===-1?"R":e.gear<=0?"N":`G${e.gear}`;const s=Math.max(.03,Math.min(1,e.rpm/Math.max(1e3,e.maxRpm)));this.rpmArc.setAttribute("stroke-dashoffset",String(Math.round(232*(1-s)))),this.rpmArc.setAttribute("stroke",e.rpm>=e.redlineRpm*.95?"#ef4444":e.rpm>=e.redlineRpm*.72?"#f59e0b":"#22d3ee"),this.nitroFill.style.width=`${Math.round(e.nitro*100)}%`,this.fpsEl.textContent=`${e.fps} FPS`,this.camBtn.textContent=Gy[e.cameraMode].split(" ")[0].toUpperCase(),this.transBtn.textContent=e.manualMode?"MAN":"AUTO",this.transBtn.classList.toggle("active",e.manualMode),e.countdownVal>=0?(this.countdownEl.classList.add("visible"),this.countdownEl.textContent=e.countdownVal===0?"GO!":`${e.countdownVal}`,this.countdownEl.classList.toggle("go",e.countdownVal===0)):this.countdownEl.classList.remove("visible"),e.alertTimer>0&&e.alertText?(this.eventBanner.textContent=e.alertText,this.eventBanner.className=`event-banner visible ${e.alertKind}`):this.eventBanner.className="event-banner",e.jumpToastTimer>0&&e.lastJumpM>=8?(this.jumpToast.classList.add("visible"),this.jumpDistEl.textContent=`${Math.round(e.lastJumpM)}m`):this.jumpToast.classList.remove("visible"),e.nearMissTimer>0?(this.nearMissToast.classList.add("visible"),this.nearMissStreakEl.textContent=`×${e.nearMissStreak}`,this.nearMissBonusEl.textContent=`+${e.lastNearMissBonus} CR • +NOS`):this.nearMissToast.classList.remove("visible"),this.vignette.style.opacity=e.collisionFlash.toFixed(2)}drawCityMinimap(e,t,i){this.minimapCtx&&e.drawMinimap(this.minimapCtx,128,t.x,t.z,t.yaw,i.getPositions())}}const A_=[{id:"empty",label:"Off"},{id:"light",label:"Low"},{id:"medium",label:"Med"},{id:"heavy",label:"High"}];function R_(r){const e=Math.floor(r/60),t=(r%60).toFixed(1).padStart(4,"0");return`${e}:${t}`}class C_{root;layer;cb;constructor(e,t){this.root=e,this.cb=t,this.root.innerHTML='<div class="pause-layer hidden" id="pause-layer"></div>',this.layer=this.root.querySelector("#pause-layer")}show(e,t,i){const n=e.language,s=e.steeringMode??(i?"tilt":"buttons");this.layer.innerHTML=`
      <div class="pause-card">
        <div class="pause-header-row">
          <div class="pause-title">${Ve(n,"pause")}</div>
          <div class="pause-mini-toggles">
            <button type="button" class="seg-btn mini ${e.language==="hi"?"active":""}" id="pause-lang-btn">${n==="hi"?"हिंदी":"EN"}</button>
            ${s==="tilt"?'<button type="button" class="seg-btn mini" id="pause-recenter-btn">⌖</button>':""}
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label">${Ve(n,"steerMode")}</div>
          <div class="seg-row">
            <button type="button" class="seg-btn ${s==="buttons"?"active":""}" data-steer="buttons">${Ve(n,"btnMode")}</button>
            <button type="button" class="seg-btn ${s==="tilt"?"active":""}" data-steer="tilt">📱 ${Ve(n,"tiltMode")}</button>
            <button type="button" class="seg-btn ${s==="wheel"?"active":""}" data-steer="wheel">🎡 ${Ve(n,"wheelMode")}</button>
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label">Weather</div>
          <div class="seg-grid">
            ${Ws.map(a=>`<button type="button" class="seg-btn ${e.weather===a?"active":""}" data-weather="${a}">${Yi[a].label}</button>`).join("")}
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label">Traffic</div>
          <div class="seg-row">
            ${A_.map(a=>`<button type="button" class="seg-btn ${e.trafficDensity===a.id?"active":""}" data-traffic="${a.id}">${a.label}</button>`).join("")}
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label">Graphics Quality</div>
          <div class="seg-row">
            ${Y0.map(a=>`<button type="button" class="seg-btn ${e.quality===a?"active":""}" data-quality="${a}">${pn[a].label}</button>`).join("")}
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-label-row">
            <span class="setting-label">${Ve(n,"sensitivity")} (${e.steerSensitivity.toFixed(1)}×)</span>
          </div>
          <input type="range" min="0.6" max="1.6" step="0.1" value="${e.steerSensitivity}" class="volume-slider" id="pause-sens-slider" />
        </div>

        <div class="setting-row">
          <div class="setting-label-row">
            <span class="setting-label">Audio (${e.muted?"Muted":`${Math.round(e.volume*100)}%`})</span>
            <div style="display:flex;gap:5px">
              <button type="button" class="seg-btn mini ${e.musicEnabled?"active":""}" id="pause-music-btn">♪ ${e.musicEnabled?"ON":"OFF"}</button>
              <button type="button" class="seg-btn mini ${e.hapticsEnabled?"active":""}" id="pause-hap-btn">VIB</button>
              <button type="button" class="seg-btn mini ${e.muted?"active":""}" id="pause-mute-btn">${e.muted?"UNMUTE":"MUTE"}</button>
            </div>
          </div>
          <input type="range" min="0" max="1" step="0.05" value="${e.volume}" class="volume-slider" id="pause-vol-slider" />
        </div>

        <div class="pause-actions">
          <button type="button" class="pause-btn primary" id="pause-resume-btn">${Ve(n,"resume")}</button>
          <button type="button" class="pause-btn" id="pause-restart-btn">${Ve(n,"restart")}</button>
          ${t?`<button type="button" class="pause-btn" id="pause-repair-btn">${Ve(n,"repair")}</button>`:`<button type="button" class="pause-btn" id="pause-garage-btn-sm">${Ve(n,"garage")}</button>`}
          <button type="button" class="pause-btn span2" id="pause-garage-btn">${Ve(n,"garage")} / Levels</button>
        </div>
      </div>
    `,this.layer.classList.remove("hidden"),this.layer.querySelectorAll("[data-steer]").forEach(a=>{a.addEventListener("click",async()=>{const o=a.getAttribute("data-steer"),l=await this.cb.onSteeringMode(o);this.show({...e,steeringMode:l},t,l==="tilt")})}),this.layer.querySelectorAll("[data-weather]").forEach(a=>{a.addEventListener("click",()=>{const o=a.getAttribute("data-weather");this.cb.onWeather(o),this.show({...e,weather:o},t,i)})}),this.layer.querySelectorAll("[data-traffic]").forEach(a=>{a.addEventListener("click",()=>{const o=a.getAttribute("data-traffic");this.cb.onTraffic(o),this.show({...e,trafficDensity:o},t,i)})}),this.layer.querySelectorAll("[data-quality]").forEach(a=>{a.addEventListener("click",()=>{const o=a.getAttribute("data-quality");this.cb.onQuality(o),this.show({...e,quality:o},t,i)})}),this.layer.querySelector("#pause-vol-slider").addEventListener("input",a=>{this.cb.onVolume(parseFloat(a.target.value))}),this.layer.querySelector("#pause-sens-slider").addEventListener("input",a=>{this.cb.onSensitivity(parseFloat(a.target.value))}),this.layer.querySelector("#pause-music-btn").addEventListener("click",()=>{this.cb.onToggleMusic(),this.show({...e,musicEnabled:!e.musicEnabled},t,i)}),this.layer.querySelector("#pause-hap-btn").addEventListener("click",()=>{this.cb.onToggleHaptics(),this.show({...e,hapticsEnabled:!e.hapticsEnabled},t,i)}),this.layer.querySelector("#pause-lang-btn").addEventListener("click",()=>{this.cb.onToggleLang(),this.show({...e,language:e.language==="en"?"hi":"en"},t,i)}),this.layer.querySelector("#pause-mute-btn").addEventListener("click",()=>{this.cb.onToggleMute(),this.show({...e,muted:!e.muted},t,i)}),this.layer.querySelector("#pause-recenter-btn")?.addEventListener("click",()=>{this.cb.onRecenterTilt()}),this.layer.querySelector("#pause-repair-btn")?.addEventListener("click",this.cb.onRepairCar),this.layer.querySelector("#pause-resume-btn").addEventListener("click",this.cb.onResume),this.layer.querySelector("#pause-restart-btn").addEventListener("click",this.cb.onRestart),this.layer.querySelector("#pause-garage-btn").addEventListener("click",this.cb.onReturnToGarage),this.layer.querySelector("#pause-garage-btn-sm")?.addEventListener("click",this.cb.onReturnToGarage)}showRaceFinish(e){const t="★".repeat(e.stars)+"☆".repeat(Math.max(0,3-e.stars)),i=e.position===1?"1ST":e.position===2?"2ND":e.position===3?"3RD":`${e.position}TH`,n=e.position===1;this.layer.innerHTML=`
      <div class="pause-card result-card">
        <div class="result-eyebrow">${e.playMode==="time_attack"?"TIME ATTACK":e.playMode==="knockout"?"KNOCKOUT":`LEVEL ${e.level}`} COMPLETE ${e.newRecord?"• NEW RECORD":""}</div>
        <div class="result-title ${n?"win":""}">${i} PLACE</div>
        <div class="result-stars">${t}</div>
        <div class="result-sub">${e.levelName}</div>

        <div class="result-grid">
          <div class="res-box"><span>TIME</span><strong>${R_(e.timeSeconds)}</strong></div>
          <div class="res-box"><span>TOP SPEED</span><strong>${Math.round(e.peakSpeedKmh)} km/h</strong></div>
          <div class="res-box"><span>BEST JUMP</span><strong>${Math.round(e.bestJumpM)} m</strong></div>
          <div class="res-box"><span>COINS / TD</span><strong>🪙${e.coinsCollected} / 💥${e.takedowns}</strong></div>
        </div>

        ${e.missions.length>0?`
          <div class="mission-list">
            ${e.missions.map(s=>`
              <div class="mission-row ${s.done?"done":""}">
                <span>${s.done?"✓":"○"} ${s.label}</span>
                <span>${s.done?`+${s.reward} CR`:""}</span>
              </div>
            `).join("")}
          </div>
        `:""}

        <div class="reward-breakdown">
          <div class="rw-line"><span>Base + Podium</span><span>+${(e.baseReward+e.positionBonus).toLocaleString()} CR</span></div>
          ${e.nearMissBonus>0?`<div class="rw-line"><span>Near-Miss Bonus</span><span>+${e.nearMissBonus.toLocaleString()} CR</span></div>`:""}
          ${e.jumpBonus>0?`<div class="rw-line"><span>Air Jump Bonus</span><span>+${e.jumpBonus.toLocaleString()} CR</span></div>`:""}
          ${e.takedownBonus>0?`<div class="rw-line"><span>Takedown Bonus</span><span>+${e.takedownBonus.toLocaleString()} CR</span></div>`:""}
          ${e.coinBonus>0?`<div class="rw-line"><span>Coin Tokens</span><span>+${e.coinBonus.toLocaleString()} CR</span></div>`:""}
          ${e.cleanBonus>0?`<div class="rw-line"><span>Clean Car Bonus</span><span>+${e.cleanBonus.toLocaleString()} CR</span></div>`:""}
          ${e.missionBonus>0?`<div class="rw-line"><span>Missions Bonus</span><span>+${e.missionBonus.toLocaleString()} CR</span></div>`:""}
          <div class="rw-total"><span>TOTAL REWARD</span><span>+${e.totalReward.toLocaleString()} CR</span></div>
        </div>

        ${e.unlockedNextLevel?`<div class="unlock-banner">Level ${e.level+1} Unlocked!</div>`:""}
        ${e.newAchievements.length>0?`<div class="unlock-banner ach">🏆 ${e.newAchievements.join(", ")}</div>`:""}

        <div class="pause-actions">
          ${e.playMode==="race"&&e.level<10?`<button type="button" class="pause-btn primary" id="res-next-btn">Next Level (${e.level+1}) →</button>`:'<button type="button" class="pause-btn primary" id="res-again-btn">Race Again</button>'}
          <button type="button" class="pause-btn" id="res-share-btn">Share Score</button>
          <button type="button" class="pause-btn" id="res-garage-btn">Garage</button>
        </div>
      </div>
    `,this.layer.classList.remove("hidden"),this.layer.querySelector("#res-next-btn")?.addEventListener("click",this.cb.onNextLevel),this.layer.querySelector("#res-again-btn")?.addEventListener("click",this.cb.onRestart),this.layer.querySelector("#res-garage-btn")?.addEventListener("click",this.cb.onReturnToGarage),this.layer.querySelector("#res-share-btn")?.addEventListener("click",()=>{const s=`🏁 SHUTO HORIZON — Level ${e.level} (${e.levelName}): ${i} Place | ${Math.round(e.peakSpeedKmh)} km/h | Jump ${Math.round(e.bestJumpM)}m | +${e.totalReward} CR!`;navigator.share?navigator.share({title:"Shuto Horizon Score",text:s}).catch(()=>{}):navigator.clipboard?navigator.clipboard.writeText(s).then(()=>window.alert(`Score copied! Share it anywhere:

`+s)):window.alert(s)})}showWrecked(e,t,i,n,s="CAR WRECKED"){this.layer.innerHTML=`
      <div class="pause-card result-card wrecked">
        <div class="result-eyebrow wrecked">OUT • ELIMINATED</div>
        <div class="result-title wrecked">${s}</div>
        <div class="result-sub">${n}</div>

        <div class="result-grid">
          <div class="res-box"><span>DISTANCE</span><strong>${e.toFixed(2)} km</strong></div>
          <div class="res-box"><span>TOP SPEED</span><strong>${Math.round(t)} km/h</strong></div>
          <div class="res-box"><span>BEST JUMP</span><strong>${Math.round(i)} m</strong></div>
          <div class="res-box"><span>STATUS</span><strong>OUT</strong></div>
        </div>

        <div class="pause-actions">
          <button type="button" class="pause-btn primary" id="wrk-retry-btn">↻ Retry</button>
          <button type="button" class="pause-btn span2" id="wrk-garage-btn">Garage / Change Car</button>
        </div>
      </div>
    `,this.layer.classList.remove("hidden"),this.layer.querySelector("#wrk-retry-btn").addEventListener("click",this.cb.onRestart),this.layer.querySelector("#wrk-garage-btn").addEventListener("click",this.cb.onReturnToGarage)}hide(){this.layer.classList.add("hidden")}}class P_{state={left:!1,right:!1,gas:!1,brake:!1,nitro:!1,drift:!1,steeringMode:"buttons",tiltEnabled:!1,tiltSteer:0,wheelSteer:0};layer;isTouchDevice;tiltCalibAngle=null;activePointers=new Map;orientationListening=!1;wheelEl;wheelSvg;btnSteerWrap;tiltMeterWrap;tiltDot;modePillBtn;onModeChangeCb;wheelPointerId=null;wheelAngleDeg=0;constructor(e,t){this.onModeChangeCb=t,this.isTouchDevice="ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia("(pointer: coarse)").matches,e.innerHTML=`
      <div class="touch-layer" id="touch-layer">
        <div class="touch-steer-bar">
          <button class="touch-mini-pill" id="touch-mode-pill" type="button">CTRL: BTN</button>
          <button class="touch-mini-pill" id="touch-recenter-pill" type="button" style="display:none">⌖</button>
          <div class="tilt-meter" id="touch-tilt-meter" style="display:none">
            <span>◀</span>
            <div class="tilt-track"><div class="tilt-dot" id="touch-tilt-dot"></div></div>
            <span>▶</span>
          </div>
        </div>

        <div class="touch-bottom-controls">
          <div class="touch-group touch-left-group">
            <div class="steer-buttons-wrap" id="steer-buttons-wrap">
              <button class="touch-btn steer-btn" data-t="left" type="button" aria-label="Steer Left">◀</button>
              <button class="touch-btn steer-btn" data-t="right" type="button" aria-label="Steer Right">▶</button>
            </div>
            <div class="steer-wheel-wrap" id="steer-wheel-wrap" style="display:none" aria-label="Steering Wheel">
              <div class="steer-wheel-svg" id="steer-wheel-svg">
                <svg viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" fill="rgba(10,14,22,0.58)" stroke="#e2e8f0" stroke-width="11"/>
                  <rect x="55" y="4" width="10" height="12" rx="2" fill="#ef4444"/>
                  <line x1="16" y1="60" x2="104" y2="60" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
                  <line x1="60" y1="60" x2="60" y2="104" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
                  <circle cx="60" cy="60" r="15" fill="#111827" stroke="#f59e0b" stroke-width="3"/>
                </svg>
              </div>
            </div>
            <button class="touch-btn drift-btn" data-t="drift" type="button" aria-label="Drift">DRFT</button>
          </div>
          <div class="touch-group touch-right-group">
            <button class="touch-btn nitro" data-t="nitro" type="button" aria-label="Nitro">NOS</button>
            <button class="touch-btn brake" data-t="brake" type="button" aria-label="Brake">BRK</button>
            <button class="touch-btn gas" data-t="gas" type="button" aria-label="Gas">GAS</button>
          </div>
        </div>
      </div>
    `,this.layer=e.querySelector("#touch-layer"),this.btnSteerWrap=e.querySelector("#steer-buttons-wrap"),this.wheelEl=e.querySelector("#steer-wheel-wrap"),this.wheelSvg=e.querySelector("#steer-wheel-svg"),this.tiltMeterWrap=e.querySelector("#touch-tilt-meter"),this.tiltDot=e.querySelector("#touch-tilt-dot"),this.modePillBtn=e.querySelector("#touch-mode-pill"),this.modePillBtn.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation();const n=["buttons","tilt","wheel"],s=n[(n.indexOf(this.state.steeringMode)+1)%n.length];this.setSteeringMode(s),this.onModeChangeCb?.(s)}),e.querySelector("#touch-recenter-pill").addEventListener("click",i=>{i.preventDefault(),i.stopPropagation(),this.recenterTilt()}),this.bindButtonControls(),this.bindWheelControls(),window.addEventListener("blur",()=>this.clearAllButtons()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clearAllButtons()})}bindButtonControls(){this.layer.querySelectorAll("[data-t]").forEach(e=>{const t=e,i=t.getAttribute("data-t");this.activePointers.set(i,new Set);const n=()=>{const o=(this.activePointers.get(i)?.size??0)>0;this.state[i]=o,t.classList.toggle("pressed",o)},s=o=>{o.preventDefault(),o.stopPropagation();try{t.setPointerCapture(o.pointerId)}catch{}this.activePointers.get(i).add(o.pointerId),n()},a=o=>{o.preventDefault(),o.stopPropagation(),this.activePointers.get(i).delete(o.pointerId),n()};t.addEventListener("pointerdown",s),t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("lostpointercapture",a),t.addEventListener("contextmenu",o=>o.preventDefault())})}bindWheelControls(){const e=i=>{const n=this.wheelEl.getBoundingClientRect(),s=n.left+n.width*.5,a=n.top+n.height*.5,o=i.clientX-s,l=i.clientY-a,c=Math.max(-105,Math.min(105,o/Math.max(24,n.width*.42)*90+(l<-10?Math.atan2(o,-l)*30:0)));this.wheelAngleDeg=c,this.state.wheelSteer=Math.max(-1,Math.min(1,c/85)),this.wheelSvg.style.transform=`rotate(${this.wheelAngleDeg.toFixed(1)}deg)`},t=()=>{this.wheelPointerId=null,this.wheelAngleDeg=0,this.state.wheelSteer=0,this.wheelSvg.style.transform="rotate(0deg)"};this.wheelEl.addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),this.wheelPointerId=i.pointerId;try{this.wheelEl.setPointerCapture(i.pointerId)}catch{}e(i)}),this.wheelEl.addEventListener("pointermove",i=>{this.wheelPointerId===i.pointerId&&(i.preventDefault(),e(i))}),this.wheelEl.addEventListener("pointerup",t),this.wheelEl.addEventListener("pointercancel",t),this.wheelEl.addEventListener("lostpointercapture",t)}async setSteeringMode(e){return e==="tilt"?await this.enableTiltSensor()?(this.state.steeringMode="tilt",this.state.tiltEnabled=!0):(this.state.steeringMode="tilt",this.state.tiltEnabled=!0):(this.state.steeringMode=e,this.state.tiltEnabled=!1,this.state.tiltSteer=0,this.tiltCalibAngle=null),this.state.left=!1,this.state.right=!1,this.state.wheelSteer=0,this.wheelAngleDeg=0,this.wheelSvg.style.transform="rotate(0deg)",this.syncModeUI(),this.state.steeringMode}syncModeUI(){const e=this.state.steeringMode,t=this.drivingVisible&&(this.isTouchDevice||e!=="buttons");this.layer.classList.toggle("enabled",t),document.body.classList.toggle("touch-controls-active",t),this.btnSteerWrap.style.display=e==="buttons"?"flex":"none",this.wheelEl.style.display=e==="wheel"?"flex":"none",this.tiltMeterWrap.style.display=e==="tilt"?"inline-flex":"none";const i=this.layer.querySelector("#touch-recenter-pill");i&&(i.style.display=e==="tilt"?"inline-flex":"none"),this.modePillBtn.textContent=e==="tilt"?"CTRL: TILT":e==="wheel"?"CTRL: WHEEL":"CTRL: BTN"}async enableTiltSensor(){if(typeof DeviceOrientationEvent>"u")return!1;const e=DeviceOrientationEvent;if(typeof e.requestPermission=="function")try{if(await e.requestPermission()!=="granted")return!1}catch{return!1}return this.tiltCalibAngle=null,this.enableOrientationListener(),!0}async toggleTilt(){return this.state.steeringMode==="tilt"?(await this.setSteeringMode("buttons"),!1):(await this.setSteeringMode("tilt"),!0)}recenterTilt(){this.tiltCalibAngle=null,this.state.tiltSteer=0,this.tiltDot.style.left="50%"}enableOrientationListener(){if(this.orientationListening)return;this.orientationListening=!0;const e=t=>{if(!this.state.tiltEnabled||t.gamma===null&&t.beta===null)return;const i=(screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:window.orientation??0)%360;let n=0;i===90?n=t.beta??0:i===270||i===-90?n=-(t.beta??0):n=t.gamma??0,this.tiltCalibAngle===null&&(this.tiltCalibAngle=Math.abs(n)<16?n:0);const s=n-(this.tiltCalibAngle??0),a=1.6,o=18;let l=0;if(Math.abs(s)>a){const c=Math.min(1,(Math.abs(s)-a)/(o-a));l=Math.sign(s)*c}this.state.tiltSteer=this.state.tiltSteer*.62+l*.38,this.tiltDot.style.left=`${(50+this.state.tiltSteer*44).toFixed(1)}%`};window.addEventListener("deviceorientation",e,!0),window.addEventListener("deviceorientationabsolute",e,!0)}clearAllButtons(){this.activePointers.forEach((e,t)=>{e.clear();const i=t;this.state[i]=!1}),this.state.wheelSteer=0,this.wheelAngleDeg=0,this.wheelSvg.style.transform="rotate(0deg)",this.layer.querySelectorAll(".touch-btn.pressed").forEach(e=>e.classList.remove("pressed"))}drivingVisible=!1;setDrivingVisible(e){this.drivingVisible=e;const t=e&&(this.isTouchDevice||this.state.steeringMode!=="buttons");this.layer.classList.toggle("enabled",t),document.body.classList.toggle("touch-controls-active",t),t?this.syncModeUI():this.clearAllButtons()}}function gi(r){const e=Math.sin(r*127.1+311.7)*43758.5453;return e-Math.floor(e)}function Oc(r,e){const t=document.createElement("canvas");t.width=256,t.height=128;const i=t.getContext("2d");i.fillStyle=r,i.fillRect(0,0,256,128),i.fillStyle=e;for(let s=-256;s<512;s+=48)i.beginPath(),i.moveTo(s,0),i.lineTo(s+24,0),i.lineTo(s+88,128),i.lineTo(s+64,128),i.closePath(),i.fill();const n=new it(t);return n.wrapS=Ge,n.wrapT=Ge,n.colorSpace=Be,n}function L_(){const r=document.createElement("canvas");r.width=512,r.height=96;const e=r.getContext("2d"),t=24;for(let n=0;n<96;n+=t)for(let s=0;s<512;s+=t)e.fillStyle=(s/t+n/t)%2===0?"#f8fafc":"#111827",e.fillRect(s,n,t,t);e.fillStyle="rgba(245, 158, 11, 0.94)",e.fillRect(156,18,200,60),e.fillStyle="#090d14",e.font="bold 40px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("FINISH",256,50);const i=new it(r);return i.colorSpace=Be,i}function Xa(r){const e=new Ii(48,86,16,8),t=e.getAttribute("position"),i=new Float32Array(t.count*3),n=new ye;for(let s=0;s<t.count;s++){let a=t.getX(s),o=t.getY(s),l=t.getZ(s);const c=(o+43)/86,d=Math.atan2(l,a),h=Math.sin(d*5+o*.08)*.16+Math.cos(d*3-o*.12)*.12,u=(gi(s*1.37)-.5)*.1,f=(1+h+u)*(r==="desert"?1.15:1);if(a*=f,l*=f,r==="desert"&&c>.72?o=43*.44+(c-.72)*6:c>.85&&(o+=(gi(s*2.9)-.5)*3.5),t.setXYZ(s,a,o,l),r==="snow")c>.58+h*.35?n.set("#eef5fc"):c>.35?n.set("#627488"):n.set("#3d4c5c");else if(r==="desert"){const g=Math.sin(c*22)*.5+.5;n.set("#9e4e31").lerp(new ye("#c87648"),g),c>.7&&n.lerp(new ye("#d99b6a"),.45)}else c>.74?n.set("#5e6b64"):c>.45?n.set("#2c6638"):n.set("#1f4f2b");i[s*3]=n.r,i[s*3+1]=n.g,i[s*3+2]=n.b}return e.setAttribute("color",new gt(i,3)),e.computeVertexNormals(),e}class D_{concreteMat;darkSteelMat;lampGlowMat;lampPoolMat;tunnelLightMat;tunnelWallMat;buildingMats;desertBuildingMat;buildingRoofMat;billboardMats;bridgeRedMat;cableMat;pineLeafMat;snowPineMat;snowCapMat;mountainVertexMat;greenGroundMat;snowGroundMat;desertGroundMat;palmLeafMat;sakuraLeafMat;trunkMat;pillarMat;tollRoofMat;signBackMat;speedBreakerMat;jumpRampMat;jumpRampSideMat;finishBannerMat;speedCamMat;antennaLightMat;poleGeo;armGeo;lampHeadGeo;lampPoolGeo;pillarGeo;boxGeo;pineGeo;pineTierGeo;pineTopGeo;greenMtnGeo;snowMtnGeo;desertMtnGeo;trunkGeo;palmTrunkGeo;sakuraGeo;cableGeo;textures;localTextures=[];constructor(e,t){this.textures=e;const i=e.getConcreteTextures(),n=e.getTunnelTileTextures(),s=e.getBuildingFacadeSets(),a=e.getTerrainTextures("grass"),o=e.getTerrainTextures("snow"),l=e.getTerrainTextures("sand"),c=Oc("#facc15","#17191f"),d=Oc("#f97316","#f8fafc"),h=L_();this.localTextures.push(c,d,h),this.concreteMat=new te({map:i.map,normalMap:i.normalMap,roughnessMap:i.roughnessMap,roughness:.9,metalness:.05}),this.darkSteelMat=new te({color:"#2b323d",metalness:.72,roughness:.42}),this.lampGlowMat=new te({color:t.lampColor,emissive:t.lampColor,emissiveIntensity:3.4,roughness:.2}),this.lampPoolMat=new qe({map:e.getLightPoolTexture(),color:t.lampColor,transparent:!0,opacity:.42,blending:Fi,depthWrite:!1}),this.tunnelLightMat=new te({color:t.id==="osaka"?"#ff9d42":"#d8eeff",emissive:t.id==="osaka"?"#ff8b2e":"#b7deff",emissiveIntensity:3.2,roughness:.2}),this.tunnelWallMat=new te({map:n.map,normalMap:n.normalMap,roughnessMap:n.roughnessMap,roughness:.78,metalness:.08,side:Rt}),this.buildingMats=s.map((u,f)=>new te({map:u.map,normalMap:u.normalMap,roughnessMap:u.roughnessMap,emissive:"#ffffff",emissiveMap:u.emissiveMap,emissiveIntensity:1.35,roughness:f===1?.22:.38,metalness:f===1?.72:.48})),this.desertBuildingMat=new te({map:s[2].map,color:"#eed8b6",roughness:.46,metalness:.32}),this.buildingRoofMat=new te({color:"#1e242c",roughness:.8,metalness:.3}),this.antennaLightMat=new qe({color:"#ff3b3b"}),this.billboardMats=e.getBillboardTextures().map(u=>new qe({map:u,color:new ye(1.4,1.4,1.4)})),this.bridgeRedMat=new te({color:"#c94032",metalness:.48,roughness:.42}),this.cableMat=new te({color:"#cbd5e1",metalness:.82,roughness:.25}),this.pineLeafMat=new te({color:"#1b4f30",roughness:.92}),this.snowPineMat=new te({color:"#24463c",roughness:.92}),this.snowCapMat=new te({color:"#f2f7fc",roughness:.62,metalness:.05}),this.mountainVertexMat=new te({vertexColors:!0,roughness:.94,flatShading:!0}),this.greenGroundMat=new te({map:a.map,normalMap:a.normalMap,roughnessMap:a.roughnessMap,roughness:.95,side:Rt}),this.snowGroundMat=new te({map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,roughness:.72,side:Rt}),this.desertGroundMat=new te({map:l.map,normalMap:l.normalMap,roughnessMap:l.roughnessMap,roughness:.95,side:Rt}),this.palmLeafMat=new te({color:"#3b7a38",roughness:.88}),this.sakuraLeafMat=new te({color:"#f2b8c9",roughness:.82}),this.trunkMat=new te({color:"#4c382a",roughness:.95}),this.pillarMat=new te({color:"#565c64",roughness:.9,metalness:.08}),this.tollRoofMat=new te({color:"#d8dee6",roughness:.42,metalness:.4}),this.signBackMat=new te({color:"#283038",roughness:.65,metalness:.4}),this.speedCamMat=new te({color:"#e2e8f0",emissive:"#38bdf8",emissiveIntensity:1.6,metalness:.6}),this.speedBreakerMat=new te({map:c,roughness:.58,metalness:.12,emissive:"#facc15",emissiveIntensity:.2}),this.jumpRampMat=new te({map:d,roughness:.34,metalness:.38,emissive:"#f97316",emissiveIntensity:.35}),this.jumpRampSideMat=new te({color:"#1f2937",metalness:.72,roughness:.4}),this.finishBannerMat=new qe({map:h,side:Rt}),this.poleGeo=new Tt(.11,.15,7.6,8),this.armGeo=new j(2.6,.14,.18),this.lampHeadGeo=new j(.9,.12,.34),this.lampPoolGeo=new Lt(11.5,11.5),this.lampPoolGeo.rotateX(-Math.PI/2),this.pillarGeo=new j(2.8,36,2.8),this.boxGeo=new j(1,1,1),this.pineGeo=new Ii(2.8,5.4,7),this.pineTierGeo=new Ii(2.15,4.4,7),this.pineTopGeo=new Ii(1.4,3.6,7),this.greenMtnGeo=Xa("green"),this.snowMtnGeo=Xa("snow"),this.desertMtnGeo=Xa("desert"),this.trunkGeo=new Tt(.28,.42,3.2,6),this.palmTrunkGeo=new Tt(.22,.36,9.2,6),this.sakuraGeo=new il(2.9,1),this.cableGeo=new Tt(.08,.08,1,6)}getSignMaterial(e,t){const i=this.textures.getHighwaySignTexture(e,t);return new qe({map:i,color:new ye(1.05,1.05,1.05)})}setWindowGlow(e,t){for(const i of this.buildingMats)i.emissiveIntensity=e*(t?1.48:.22);this.lampGlowMat.emissiveIntensity=t?3.8:.18,this.lampPoolMat.opacity=t?.42:0;for(const i of this.billboardMats){const n=t?1.48:.95;i.color.setRGB(n,n,n)}}dispose(){this.localTextures.forEach(t=>t.dispose()),[this.concreteMat,this.darkSteelMat,this.lampGlowMat,this.lampPoolMat,this.tunnelLightMat,this.tunnelWallMat,...this.buildingMats,this.desertBuildingMat,this.buildingRoofMat,this.antennaLightMat,this.bridgeRedMat,this.cableMat,this.pineLeafMat,this.snowPineMat,this.snowCapMat,this.mountainVertexMat,this.greenGroundMat,this.snowGroundMat,this.desertGroundMat,this.palmLeafMat,this.sakuraLeafMat,this.trunkMat,this.pillarMat,this.tollRoofMat,this.signBackMat,this.speedCamMat,this.speedBreakerMat,this.jumpRampMat,this.jumpRampSideMat,this.finishBannerMat,...this.billboardMats].forEach(t=>t.dispose()),[this.poleGeo,this.armGeo,this.lampHeadGeo,this.lampPoolGeo,this.pillarGeo,this.boxGeo,this.pineGeo,this.pineTierGeo,this.pineTopGeo,this.greenMtnGeo,this.snowMtnGeo,this.desertMtnGeo,this.trunkGeo,this.palmTrunkGeo,this.sakuraGeo,this.cableGeo].forEach(t=>t.dispose())}}function I_(r,e,t,i,n,s,a){const o=t[Math.floor(t.length/2)],l=o.inTunnel,c=o.onBridge,d=new ze,h=(u,f,g,y)=>{u.position.copy(f.position).addScaledVector(f.right,g).addScaledVector(f.up,y),d.makeBasis(f.right,f.up,f.tangent.clone().negate()),u.quaternion.setFromRotationMatrix(d)};if((i.biome==="city"||i.biome==="coastal")&&!c)for(const u of[.25,.75]){const f=t[Math.floor(u*(t.length-1))],g=new D(n.pillarGeo,n.pillarMat);g.position.copy(f.position),g.position.y-=18.8,g.rotation.y=f.yaw,r.add(g)}if(!l){const u=i.biome==="mountain_green"||i.biome==="snow_alpine"?1:2;for(let f=0;f<u;f++){const g=t[Math.min(t.length-1,Math.floor((f+.5)/u*t.length))],y=u===1?[e%2===0?-1:1]:[-1,1];for(const m of y){const p=new $e,_=new D(n.poleGeo,n.darkSteelMat);_.position.y=3.8;const M=new D(n.armGeo,n.darkSteelMat);M.position.set(-m*1.25,7.55,0);const v=new D(n.lampHeadGeo,n.lampGlowMat);v.position.set(-m*2.25,7.45,0),p.add(_,M,v),h(p,g,m*(s+.45),0),r.add(p);const x=new D(n.lampPoolGeo,n.lampPoolMat);h(x,g,m*(s-2.6),.045),r.add(x)}}}if(!l&&e>1&&e%4===0){const u=new $e,f=s*2+2.4;for(const v of[-1,1]){const x=new D(n.boxGeo,n.darkSteelMat);x.scale.set(.42,8.8,.42),x.position.set(v*(s+.9),4.4,0),u.add(x)}const g=new D(n.boxGeo,n.darkSteelMat);g.scale.set(f,.52,.52),g.position.set(0,8.2,0),u.add(g);const y=Math.min(11.5,s*1.45),m=y*.25,p=new j(y,m,.22),_=n.getSignMaterial(i,Math.abs(e)),M=new D(p,[n.signBackMat,n.signBackMat,n.signBackMat,n.signBackMat,_,n.signBackMat]);M.position.set(0,7.9,.38),u.add(M),h(u,o,0,0),r.add(u)}if(!l&&e>=10&&e%15===0){const u=new $e,f=new D(n.boxGeo,n.darkSteelMat);f.scale.set(.32,6.2,.32),f.position.y=3.1;const g=new D(n.boxGeo,n.speedCamMat);g.scale.set(.95,.62,.72),g.position.set(-1.1,5.9,0);const y=new D(n.boxGeo,n.darkSteelMat);y.scale.set(1.4,.22,.22),y.position.set(-.55,5.9,0),u.add(f,y,g),h(u,o,s+.5,0),r.add(u)}if(i.id==="shuto"&&!l&&e>2&&e%16===0){const u=new $e,f=new D(n.boxGeo,n.tollRoofMat);f.scale.set(s*2+4,1.3,8.5),f.position.set(0,7.2,0);const g=new D(n.boxGeo,n.lampGlowMat);g.scale.set(s*2+3.8,.28,.28),g.position.set(0,6.45,4.3),u.add(f,g);for(const y of[-1,1]){const m=new D(n.boxGeo,n.concreteMat);m.scale.set(1.2,7.2,2.2),m.position.set(y*(s+1.2),3.6,0),u.add(m)}h(u,o,0,0),r.add(u)}if(i.biome==="city"){const u=Math.max(3,Math.round((i.id==="shuto"?7:6)*a));for(let f=0;f<u;f++){const g=gi(e*17.3+f*5.1),y=gi(e*29.7+f*9.3),m=gi(e*43.1+f*2.9),p=f%2===0?-1:1,_=p*(s+13+g*30),M=11+y*16,v=12+m*16,x=28+g*82,E=t[Math.min(t.length-1,Math.floor(f/u*t.length))],R=n.buildingMats[Math.floor(y*n.buildingMats.length)],S=new D(n.boxGeo,R);S.scale.set(M,x,v),S.position.copy(E.position).addScaledVector(E.right,_),S.position.y=x*.5-24,S.rotation.y=E.yaw,r.add(S);const b=3.2+m*5,w=new D(n.boxGeo,n.buildingRoofMat);if(w.scale.set(M*.58,b,v*.58),w.position.set(S.position.x,x-24+b*.5,S.position.z),w.rotation.y=E.yaw,r.add(w),x>65){const P=new D(n.boxGeo,n.darkSteelMat);P.scale.set(.35,11,.35),P.position.set(S.position.x,x-24+b+5.5,S.position.z);const k=new D(n.boxGeo,n.antennaLightMat);k.scale.set(.8,.8,.8),k.position.set(S.position.x,x-24+b+11,S.position.z),r.add(P,k)}if(f<2&&!l&&m>.32){const P=n.billboardMats[Math.floor(y*n.billboardMats.length)],k=new D(n.boxGeo,[P,P,n.darkSteelMat,n.darkSteelMat,n.darkSteelMat,n.darkSteelMat]);k.scale.set(.55,5.8,11.5),k.position.copy(E.position).addScaledVector(E.right,p*(s+10.5)),k.position.y+=10+g*12,k.rotation.y=E.yaw,r.add(k)}}}else if(i.biome==="coastal"){if(c){if(e%4===0){const g=new $e,y=68;for(const M of[-1,1]){const v=new D(n.boxGeo,n.bridgeRedMat);v.scale.set(2.4,y,3.6),v.position.set(M*(s+2.2),y*.5-12,0),g.add(v)}const m=new D(n.boxGeo,n.bridgeRedMat);m.scale.set((s+2.2)*2+2.4,3,2.8),m.position.set(0,y-18,0);const p=new D(n.boxGeo,n.bridgeRedMat);p.scale.set((s+2.2)*2+2,2.2,2.4),p.position.set(0,22,0);const _=new D(n.boxGeo,n.antennaLightMat);_.scale.set(1.8,1.8,1.8),_.position.set(0,y-11,0),g.add(m,p,_),h(g,o,0,0),r.add(g)}const u=(e%4+4)%4,f=26+Math.abs(u-2)*12;for(const g of[-1,1]){const y=new D(n.cableGeo,n.cableMat);y.scale.set(1.2,f,1.2),h(y,o,g*(s+1.8),f*.5),r.add(y);const m=new D(n.boxGeo,n.cableMat);m.scale.set(.32,.32,52),h(m,o,g*(s+1.8),f),r.add(m)}}if(!c&&e%2===0&&a>.3){const u=e%4===0?-1:1,f=gi(e*11.7),g=new $e,y=new D(n.boxGeo,n.bridgeRedMat);y.scale.set(2.5,28,2.5),y.position.y=14;const m=new D(n.boxGeo,n.bridgeRedMat);m.scale.set(24,1.8,1.8),m.position.set(-u*8,26,0),m.rotation.z=u*.14,g.add(y,m),g.position.copy(o.position).addScaledVector(o.right,u*(s+32+f*24)),g.position.y=-4,g.rotation.y=o.yaw,r.add(g);const p=34+f*52,_=n.buildingMats[Math.floor(f*n.buildingMats.length)],M=new D(n.boxGeo,_);M.scale.set(18,p,20),M.position.copy(o.position).addScaledVector(o.right,-u*(s+48+f*25)),M.position.y=p*.5-6,M.rotation.y=o.yaw,r.add(M)}}else if(i.biome==="mountain_green"){const u=Math.max(6,Math.round(14*a));for(let f=0;f<u;f++){const g=gi(e*13.7+f*3.1),y=gi(e*31.3+f*7.9),m=f%2===0?-1:1,p=t[Math.min(t.length-1,Math.floor(f/u*t.length))],_=s+4.2+g*24,M=i.hasCherryBlossoms&&y>.56,v=new $e,x=new D(n.trunkGeo,n.trunkMat);if(x.position.y=1.6,v.add(x),M){const E=new D(n.sakuraGeo,n.sakuraLeafMat);E.position.y=4.6,E.scale.setScalar(.85+g*.55),v.add(E)}else{const E=new D(n.pineGeo,n.pineLeafMat);E.position.y=4.2;const R=new D(n.pineTierGeo,n.pineLeafMat);R.position.y=6.2;const S=new D(n.pineTopGeo,n.pineLeafMat);S.position.y=8,v.add(E,R,S),v.scale.setScalar(.75+g*.55)}v.position.copy(p.position).addScaledVector(p.right,m*_),v.position.y-=.9,r.add(v)}for(const f of[-1,1]){const g=gi(e*19.3+f*7.7),y=new D(n.greenMtnGeo,n.mountainVertexMat),m=.85+g*.95,p=.72+g*1.15;y.scale.set(m,p,m*1.18),y.position.copy(o.position).addScaledVector(o.right,f*(s+56+g*36)),y.position.y+=p*26-24,y.rotation.y=g*Math.PI*2,r.add(y)}}else if(i.biome==="snow_alpine"){const u=Math.max(6,Math.round(13*a));for(let f=0;f<u;f++){const g=gi(e*15.1+f*3.7),y=f%2===0?-1:1,m=t[Math.min(t.length-1,Math.floor(f/u*t.length))],p=s+4.4+g*22,_=new $e,M=new D(n.trunkGeo,n.trunkMat);M.position.y=1.6;const v=new D(n.pineGeo,n.snowPineMat);v.position.y=4.2;const x=new D(n.pineTierGeo,n.snowPineMat);x.position.y=6.2;const E=new D(n.pineTopGeo,n.snowCapMat);E.position.y=7.9,_.add(M,v,x,E),_.scale.setScalar(.8+g*.55),_.position.copy(m.position).addScaledVector(m.right,y*p),_.position.y-=.8,r.add(_)}for(const f of[-1,1]){const g=gi(e*23.1+f*9.3),y=new D(n.snowMtnGeo,n.mountainVertexMat),m=.92+g*.85,p=.95+g*1.15;y.scale.set(m,p,m*1.12),y.position.copy(o.position).addScaledVector(o.right,f*(s+52+g*30)),y.position.y+=p*29-24,y.rotation.y=g*Math.PI*2,r.add(y)}}else if(i.biome==="desert"){const u=Math.max(3,Math.round(7*a));for(let f=0;f<u;f++){const g=gi(e*11.9+f*6.3),y=f%2===0?-1:1,m=t[Math.min(t.length-1,Math.floor(f/u*t.length))],p=new $e,_=new D(n.palmTrunkGeo,n.trunkMat);_.position.y=4.6,p.add(_);for(let M=0;M<6;M++){const v=M/6*Math.PI*2+g,x=new D(n.boxGeo,n.palmLeafMat);x.scale.set(.65,.08,3.8),x.position.set(Math.sin(v)*1.65,8.95,Math.cos(v)*1.65),x.rotation.y=v,x.rotation.x=.44,p.add(x)}p.position.copy(m.position).addScaledVector(m.right,y*(s+5.5+g*10)),p.position.y-=.6,r.add(p)}for(const f of[-1,1]){const g=gi(e*27.7+f*4.1);if(g>.32){const y=new D(n.desertMtnGeo,n.mountainVertexMat);y.scale.set(.85+g*1.25,.85+g*1.2,.9+g*1.15),y.position.copy(o.position).addScaledVector(o.right,f*(s+50+g*35)),y.position.y+=14*g-12,y.rotation.y=g*Math.PI*2,r.add(y)}else{const y=28+g*66,m=new D(n.boxGeo,n.desertBuildingMat);m.scale.set(16,y,18),m.position.copy(o.position).addScaledVector(o.right,f*(s+28+g*18)),m.position.y=y*.5-6,m.rotation.y=o.yaw,r.add(m)}}}}class k_{root=new $e;spline;config;palette;chunks=new Map;roadMat;barrierMat;guardrailMat;waterMesh=null;finishArch=null;textures;propDensity;currentIsWet=!1;constructor(e,t,i,n,s=1){this.config=e,this.textures=t,this.propDensity=n,this.currentIsWet=i,this.spline=new f_(e,42,s),this.palette=new D_(t,e);const a=t.getRoadTextures(e.lanes,i);this.roadMat=new te({map:a.map,normalMap:a.normalMap,roughnessMap:a.roughnessMap,emissive:"#ffffff",emissiveMap:a.emissiveMap,emissiveIntensity:.9,roughness:i?.42:.88,metalness:i?.25:.04,side:Rt});const o=t.getConcreteTextures();this.barrierMat=new te({map:o.map,normalMap:o.normalMap,roughnessMap:o.roughnessMap,roughness:.85,metalness:.06,side:Rt});const l=t.getGuardrailTextures();if(this.guardrailMat=new te({map:l.map,normalMap:l.normalMap,roughnessMap:l.roughnessMap,roughness:.36,metalness:.78,side:Rt}),e.hasWater){const c=new Lt(1800,1800,1,1);c.rotateX(-Math.PI/2);const d=new te({color:e.biome==="mountain_green"?"#1c657d":"#0e2842",roughness:.14,metalness:.82});this.waterMesh=new D(c,d),this.waterMesh.position.y=e.biome==="mountain_green"?-18:-4,this.root.add(this.waterMesh)}}setFinishLine(e){if(this.finishArch&&(this.root.remove(this.finishArch),this.finishArch=null),e===null)return;const t=new $e,i=this.spline.halfRoadWidth,n=i*2+2.4;for(const c of[-1,1]){const d=new D(this.palette.boxGeo,this.palette.darkSteelMat);d.scale.set(.75,11.5,.75),d.position.set(c*(i+.85),5.75,0),t.add(d);const h=new D(this.palette.boxGeo,this.palette.lampGlowMat);h.scale.set(1.2,1.2,1.2),h.position.set(c*(i+.85),11.8,0),t.add(h)}const s=new D(this.palette.boxGeo,this.palette.finishBannerMat);s.scale.set(n,2.8,.45),s.position.set(0,9.6,0),t.add(s);const a=new D(new Lt(i*2,3.2),this.palette.finishBannerMat);a.rotation.x=-Math.PI/2,a.position.set(0,.04,0),t.add(a);const o={s:e,position:new C,tangent:new C,right:new C,up:new C,curvature:0,bank:0,yaw:0,inTunnel:!1,onBridge:!1};this.spline.sampleAt(e,o),t.position.copy(o.position);const l=new ze().makeBasis(o.right,o.up,o.tangent.clone().negate());t.quaternion.setFromRotationMatrix(l),this.finishArch=t,this.root.add(t)}setWetness(e,t,i){if(this.palette.setWindowGlow(i,t),this.roadMat.emissiveIntensity=t?1.15:.12,this.currentIsWet===e)return;this.currentIsWet=e;const n=this.textures.getRoadTextures(this.config.lanes,e);this.roadMat.map=n.map,this.roadMat.normalMap=n.normalMap,this.roadMat.roughnessMap=n.roughnessMap,this.roadMat.emissiveMap=n.emissiveMap??null,this.roadMat.roughness=e?.36:.88,this.roadMat.metalness=e?.28:.04,this.roadMat.needsUpdate=!0}update(e,t,i,n){const s=Math.floor(e/ci),a=s-n,o=s+i;for(const[l,c]of this.chunks.entries())if(l<a||l>o){this.root.remove(c.group);for(const d of c.disposables)d.dispose();this.chunks.delete(l)}this.spline.pruneBefore(a);for(let l=a;l<=o;l++)if(!this.chunks.has(l)){const c=this.buildChunk(l);this.chunks.set(l,c),this.root.add(c.group)}this.waterMesh&&(this.waterMesh.position.x=t.x,this.waterMesh.position.z=t.z-220)}buildChunk(e){const t=new $e,i=[],n=this.spline.ensureChunk(e),s=this.spline.halfRoadWidth,a=n[0].inTunnel,o=this.buildRibbonGeometry(n,-s,s,0,0,ci/14);i.push(o);const l=new D(o,this.roadMat);if(l.receiveShadow=!0,t.add(l),this.config.biome==="city"||this.config.biome==="coastal"){const u=this.buildRibbonGeometry(n,-s-.8,s+.8,-1.2,-1.2,1);i.push(u);const f=new D(u,this.palette.concreteMat);t.add(f)}else{const u=this.config.biome==="snow_alpine"?this.palette.snowGroundMat:this.config.biome==="desert"?this.palette.desertGroundMat:this.palette.greenGroundMat;for(const f of[-1,1]){const g=f*s,y=f*(s+135),m=this.config.biome==="desert"?-2:4.5,p=this.buildRibbonGeometry(n,Math.min(g,y),Math.max(g,y),f<0?m:-.45,f<0?-.45:m,2);i.push(p);const _=new D(p,u);_.receiveShadow=!0,t.add(_)}}const c=this.config.biome==="mountain_green"||this.config.biome==="snow_alpine"?this.guardrailMat:this.barrierMat,d=this.config.id==="osaka"?1.55:1.18;for(const u of[-1,1]){const f=u*s,g=this.buildVerticalWallGeometry(n,f,0,d,u);i.push(g);const y=new D(g,c);y.castShadow=!0,y.receiveShadow=!0,t.add(y)}if(this.config.hasSnow&&!a)for(const u of[-1,1]){const f=this.buildRibbonGeometry(n,u*(s-.5)-.45,u*(s-.5)+.45,.08,.24,2);i.push(f),t.add(new D(f,this.palette.snowCapMat))}const h=this.spline.getRampsForChunk(e);for(const u of h)this.buildRampMesh(t,i,u);if(a){const u=this.buildTunnelArchGeometry(n,s+.4,7.6);i.push(u),t.add(new D(u,this.palette.tunnelWallMat));const f=this.buildRibbonGeometry(n,-.75,.75,7.32,7.32,1);i.push(f),t.add(new D(f,this.palette.tunnelLightMat));for(const g of[-1,1]){const y=this.buildRibbonGeometry(n,g*(s-.6)-.25,g*(s-.6)+.25,5.4,5.4,1);i.push(y),t.add(new D(y,this.palette.tunnelLightMat))}}return I_(t,e,n,this.config,this.palette,s,this.propDensity),{chunkIndex:e,group:t,disposables:i}}buildRampMesh(e,t,i){const s=[],a=[],o=[],l={s:0,position:new C,tangent:new C,right:new C,up:new C,curvature:0,bank:0,yaw:0,inTunnel:!1,onBridge:!1},c=new C,d=new C;for(let f=0;f<=10;f++){const g=f/10,y=i.sStart+g*i.length,m=i.kind==="jump_ramp"?i.height*Math.pow(g,1.35):i.height*Math.sin(g*Math.PI);if(this.spline.sampleAt(y,l),c.copy(l.position).addScaledVector(l.right,i.lateralCenter-i.halfWidth).addScaledVector(l.up,m+.04),d.copy(l.position).addScaledVector(l.right,i.lateralCenter+i.halfWidth).addScaledVector(l.up,m+.04),s.push(c.x,c.y,c.z,d.x,d.y,d.z),a.push(0,g*2,1,g*2),f<10){const p=f*2,_=p+1,M=p+2,v=p+3;o.push(p,_,M,_,v,M)}}const h=new xt;h.setAttribute("position",new yt(s,3)),h.setAttribute("uv",new yt(a,2)),h.setIndex(o),h.computeVertexNormals(),t.push(h);const u=new D(h,i.kind==="jump_ramp"?this.palette.jumpRampMat:this.palette.speedBreakerMat);if(u.receiveShadow=!0,e.add(u),i.kind==="jump_ramp"){const f={s:i.sStart+i.length,position:new C,tangent:new C,right:new C,up:new C,curvature:0,bank:0,yaw:0,inTunnel:!1,onBridge:!1};this.spline.sampleAt(i.sStart+i.length,f);const g=new j(i.halfWidth*2,i.height,.25);t.push(g);const y=new D(g,this.palette.jumpRampSideMat);y.position.copy(f.position).addScaledVector(f.right,i.lateralCenter).addScaledVector(f.up,i.height*.5);const m=new ze().makeBasis(f.right,f.up,f.tangent.clone().negate());y.quaternion.setFromRotationMatrix(m),e.add(y)}}buildRibbonGeometry(e,t,i,n,s,a){const o=e.length,l=new Float32Array(o*2*3),c=new Float32Array(o*2*2),d=[],h=new C;for(let f=0;f<o;f++){const g=e[f],y=f/(o-1)*a;if(h.copy(g.position).addScaledVector(g.right,t).addScaledVector(g.up,n),l[f*6]=h.x,l[f*6+1]=h.y,l[f*6+2]=h.z,h.copy(g.position).addScaledVector(g.right,i).addScaledVector(g.up,s),l[f*6+3]=h.x,l[f*6+4]=h.y,l[f*6+5]=h.z,c[f*4]=0,c[f*4+1]=y,c[f*4+2]=1,c[f*4+3]=y,f<o-1){const m=f*2,p=m+1,_=m+2,M=m+3;d.push(m,p,_,p,M,_)}}const u=new xt;return u.setAttribute("position",new gt(l,3)),u.setAttribute("uv",new gt(c,2)),u.setIndex(d),u.computeVertexNormals(),u}buildVerticalWallGeometry(e,t,i,n,s){const a=e.length,l=t+s*.55,c=new Float32Array(a*4*3),d=new Float32Array(a*4*2),h=[],u=new C;for(let g=0;g<a;g++){const y=e[g],m=g/(a-1)*4,p=[[t,i,0],[t,n,.5],[l,n,.75],[l,i,1]];for(let _=0;_<4;_++){u.copy(y.position).addScaledVector(y.right,p[_][0]).addScaledVector(y.up,p[_][1]);const M=(g*4+_)*3;c[M]=u.x,c[M+1]=u.y,c[M+2]=u.z;const v=(g*4+_)*2;d[v]=m,d[v+1]=p[_][2]}if(g<a-1){const _=g*4,M=(g+1)*4;for(let v=0;v<3;v++)h.push(_+v,_+v+1,M+v),h.push(_+v+1,M+v+1,M+v)}}const f=new xt;return f.setAttribute("position",new gt(c,3)),f.setAttribute("uv",new gt(d,2)),f.setIndex(h),f.computeVertexNormals(),f}buildTunnelArchGeometry(e,t,i){const n=e.length,s=12,a=new Float32Array(n*(s+1)*3),o=new Float32Array(n*(s+1)*2),l=[],c=new C;for(let h=0;h<n;h++){const u=e[h],f=h/(n-1)*4;for(let g=0;g<=s;g++){const y=g/s*Math.PI,m=Math.cos(y)*t,p=Math.sin(y)*i;c.copy(u.position).addScaledVector(u.right,m).addScaledVector(u.up,p);const _=(h*(s+1)+g)*3;a[_]=c.x,a[_+1]=c.y,a[_+2]=c.z;const M=(h*(s+1)+g)*2;o[M]=g/s,o[M+1]=f}if(h<n-1)for(let g=0;g<s;g++){const y=h*(s+1)+g,m=y+1,p=y+(s+1),_=p+1;l.push(y,p,m,m,p,_)}}const d=new xt;return d.setAttribute("position",new gt(a,3)),d.setAttribute("uv",new gt(o,2)),d.setIndex(l),d.computeVertexNormals(),d}dispose(){for(const e of this.chunks.values()){this.root.remove(e.group);for(const t of e.disposables)t.dispose()}this.chunks.clear(),this.roadMat.dispose(),this.barrierMat.dispose(),this.guardrailMat.dispose(),this.palette.dispose(),this.waterMesh&&(this.waterMesh.geometry.dispose(),this.waterMesh.material.dispose())}}const zc=[{name:"APEX-01",color:"#ef4444",accent:"#f8fafc"},{name:"NOVA-07",color:"#f97316",accent:"#111827"},{name:"ZENITH-4",color:"#22c55e",accent:"#0f172a"},{name:"PULSE-9",color:"#06b6d4",accent:"#f8fafc"},{name:"KRONOS-2",color:"#eab308",accent:"#111827"},{name:"STRIKE-5",color:"#ec4899",accent:"#f8fafc"},{name:"SPECTRE-8",color:"#e2e8f0",accent:"#2563eb"}];class N_{root=new $e;racers=[];config;maxPool=7;glassMat=new Xt({color:"#09111f",roughness:.04,metalness:.72,clearcoat:1});carbonMat=new te({color:"#171b22",roughness:.35,metalness:.55});tireMat=new te({color:"#14161a",roughness:.85});rimMat=new te({color:"#cbd5e1",roughness:.2,metalness:.92});headlightMat=new te({color:"#f4fbff",emissive:"#e0f2fe",emissiveIntensity:3.4});taillightMat=new te({color:"#7f1d1d",emissive:"#ff1f2d",emissiveIntensity:3.2});wheelGeo=new Tt(.35,.35,.32,16);tmpPos=new C;tmpBasis=new ze;tmpForward=new C;tmpQuatPitch=new Gt;tmpQuatYaw=new Gt;xAxis=new C(1,0,0);yAxis=new C(0,1,0);tmpFrame={s:0,position:new C,tangent:new C,right:new C,up:new C,curvature:0,bank:0,yaw:0,inTunnel:!1,onBridge:!1};constructor(e){this.config=e,this.wheelGeo.rotateZ(Math.PI/2);for(let t=0;t<this.maxPool;t++){const i=zc[t%zc.length],n=this.createRivalMesh(i.color,i.accent);n.group.visible=!1,this.root.add(n.group),this.racers.push({id:t,name:i.name,color:i.color,group:n.group,wheelMeshes:n.wheels,s:0,lateral:0,targetLane:1,speedMs:0,maxSpeedMs:90,skill:.75,heightAboveRoad:0,verticalVel:0,airborne:!1,airPitch:0,spinYaw:0,laneChangeTimer:2,finished:!1,finishTimeSec:0,eliminated:!1,takedownCooldown:0,active:!1})}}createRivalMesh(e,t){const i=new $e,n=new Xt({color:e,metalness:.82,roughness:.14,clearcoat:1,clearcoatRoughness:.03}),s=new te({color:t,roughness:.3,metalness:.4}),a=new D(new j(2.02,.46,4.72),n);a.position.set(0,.46,0),a.castShadow=!0;const o=new D(new j(1.9,.24,1.35),n);o.position.set(0,.56,-1.75),o.rotation.x=.14;const l=new D(new j(1.48,.4,1.92),this.glassMat);l.position.set(0,.88,-.02);const c=new D(new j(1.26,.06,1.1),s);c.position.set(0,1.1,.06);const d=new D(new j(2.06,.05,.52),this.carbonMat);d.position.set(0,.18,-2.28);const h=new D(new j(1.96,.05,.34),this.carbonMat);h.position.set(0,1.04,2.18);const u=new D(new j(.28,.03,4.4),s);u.position.set(0,.7,0),i.add(a,o,l,c,d,h,u);for(const m of[-1,1]){const p=new D(new j(.05,.38,.18),this.carbonMat);p.position.set(m*.56,.84,2.12);const _=new D(new j(.42,.09,.1),this.headlightMat);_.position.set(m*.68,.52,-2.35);const M=new D(new j(.56,.08,.1),this.taillightMat);M.position.set(m*.62,.6,2.38),i.add(p,_,M)}const f=new qe({color:e,transparent:!0,opacity:.92}),g=new D(new nl(.24,0),f);g.position.set(0,2.05,0),i.add(g);const y=[];for(const m of[-1,1])for(const p of[-1.42,1.42]){const _=new D(this.wheelGeo,this.tireMat);_.position.set(m*.98,.35,p);const M=new D(new Tt(.21,.21,.34,12).rotateZ(Math.PI/2),this.rimMat);_.add(M),i.add(_),y.push(_)}return{group:i,wheels:y}}setupRace(e,t,i,n,s,a){const o=this.config.lanes>=5?2:1,l=o,c=Math.max(1,this.config.lanes-o),d=Math.max(0,Math.min(this.maxPool,e));for(let h=0;h<this.racers.length;h++){const u=this.racers[h];if(h>=d){u.active=!1,u.group.visible=!1;continue}const f=d<=1?.5:h/(d-1);u.skill=n+f*(s-n),u.maxSpeedMs=Math.max(66,i.topSpeedKmh/3.6*u.skill);const g=l+h%c;u.targetLane=g,u.lateral=a.getLaneOffset(g),u.s=t+10+Math.floor(h/2)*10+h%2*4,u.speedMs=0,u.heightAboveRoad=0,u.verticalVel=0,u.airborne=!1,u.airPitch=0,u.spinYaw=0,u.laneChangeTimer=1.8+Math.random()*2.5,u.finished=!1,u.finishTimeSec=0,u.eliminated=!1,u.takedownCooldown=0,u.active=!0,u.group.visible=!0,this.syncTransform(u,a)}}triggerTakedown(e){e.eliminated||(e.eliminated=!0,e.takedownCooldown=3,e.speedMs*=.25,e.spinYaw=.01)}eliminateLowest(e){let t=e,i="player",n=0;for(const s of this.racers)!s.active||s.eliminated||(n++,s.s<t&&(t=s.s,i=s));return n===0?{target:null}:(i&&i!=="player"&&(i.eliminated=!0,i.group.visible=!1,i.active=!1),{target:i})}hideAll(){for(const e of this.racers)e.active=!1,e.group.visible=!1}update(e,t,i,n,s,a,o){const c=this.config.lanes>=5?2:1,d=this.config.lanes-1;for(const h of this.racers){if(!h.active)continue;if(!o){this.syncTransform(h,s);continue}if(h.eliminated){h.takedownCooldown-=e,h.spinYaw+=e*7.5,h.speedMs=Math.max(0,h.speedMs-e*18),h.s+=h.speedMs*e,this.syncTransform(h,s),h.takedownCooldown<=0&&(h.active=!1,h.group.visible=!1);continue}const u=h.s-t;let f=h.maxSpeedMs;u>180?f*=.86:u<-150&&(f*=1.09),h.finished&&(f=Math.min(f,42)),h.laneChangeTimer-=e;let g=!1;for(const M of a){if(!M.active)continue;const v=M.s-h.s;if(v>4&&v<42&&Math.abs(M.lateral-h.lateral)<2.1){g=!0,v<16&&(f=Math.min(f,28));break}}if((g||h.laneChangeTimer<=0)&&c<d){h.laneChangeTimer=2.4+Math.random()*2.8;const M=h.targetLane<d?h.targetLane+1:h.targetLane-1;h.targetLane=Math.max(c,Math.min(d,M))}const y=h.airborne?0:h.speedMs<f?14.5*h.skill:-12;h.speedMs=oe.clamp(h.speedMs+y*e,10,h.maxSpeedMs*1.12),h.s+=h.speedMs*e;const p=s.getLaneOffset(h.targetLane)-h.lateral;Math.abs(p)>.05&&!h.airborne&&(h.lateral+=Math.sign(p)*Math.min(Math.abs(p),e*6.2));const _=s.sampleRampAt(h.s,h.lateral);h.airborne?(h.verticalVel-=15.8*e,h.heightAboveRoad+=h.verticalVel*e,h.airPitch=oe.lerp(h.airPitch,h.verticalVel*.015,Math.min(1,e*6)),h.heightAboveRoad<=_.height&&h.verticalVel<0&&(h.heightAboveRoad=_.height,h.verticalVel=0,h.airborne=!1)):(_.ramp&&_.slope>.08&&h.speedMs>28?(h.heightAboveRoad=_.height,_.ramp.kind==="jump_ramp"&&h.s>_.ramp.sStart+_.ramp.length*.88&&(h.airborne=!0,h.verticalVel=oe.clamp(h.speedMs*_.slope*1.2,6,16))):h.heightAboveRoad=oe.lerp(h.heightAboveRoad,_.height,Math.min(1,e*16)),h.airPitch=oe.lerp(h.airPitch,_.slope*.65,Math.min(1,e*12))),!h.finished&&h.s>=i&&(h.finished=!0,h.finishTimeSec=n);for(const M of h.wheelMeshes)M.rotation.x-=h.speedMs/.35*e;this.syncTransform(h,s)}}getPlayerPosition(e,t,i){let n=0,s=1,a=e;const o=[],l=Math.max(100,i-t);for(const c of this.racers)!c.active||c.eliminated||(s++,c.s>e&&n++,c.s>a&&(a=c.s),o.push({id:c.name,frac:oe.clamp((c.s-t)/l,0,1),color:c.color,isPlayer:!1}));return o.push({id:"YOU",frac:oe.clamp((e-t)/l,0,1),color:"#ffffff",isPlayer:!0}),{position:n+1,total:s,leaderGapM:Math.round(a-e),dots:o}}getDraftingTarget(e,t){for(const i of this.racers){if(!i.active||i.eliminated)continue;const n=i.s-e;if(n>5&&n<34&&Math.abs(i.lateral-t)<2.2)return i}return null}syncTransform(e,t){t.sampleAt(e.s,this.tmpFrame),this.tmpPos.copy(this.tmpFrame.position).addScaledVector(this.tmpFrame.right,e.lateral).addScaledVector(this.tmpFrame.up,e.heightAboveRoad),e.group.position.copy(this.tmpPos),this.tmpForward.copy(this.tmpFrame.tangent).negate(),this.tmpBasis.makeBasis(this.tmpFrame.right,this.tmpFrame.up,this.tmpForward),e.group.quaternion.setFromRotationMatrix(this.tmpBasis),this.tmpQuatYaw.setFromAxisAngle(this.yAxis,e.spinYaw),e.group.quaternion.multiply(this.tmpQuatYaw),this.tmpQuatPitch.setFromAxisAngle(this.xAxis,e.airPitch),e.group.quaternion.multiply(this.tmpQuatPitch)}dispose(){this.wheelGeo.dispose(),this.glassMat.dispose(),this.carbonMat.dispose(),this.tireMat.dispose(),this.rimMat.dispose(),this.headlightMat.dispose(),this.taillightMat.dispose(),this.root.traverse(e=>{if(e instanceof D){e.geometry.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const i of t)i.dispose()}})}}class U_{root=new $e;items=[];spawnedChunks=new Set;coinGeo;coinMat;padGeo;padMat;tmpFrame={s:0,position:new C,tangent:new C,right:new C,up:new C,curvature:0,bank:0,yaw:0,inTunnel:!1,onBridge:!1};tmpBasis=new ze;spinPhase=0;constructor(){this.coinGeo=new Tt(.65,.65,.16,16),this.coinGeo.rotateX(Math.PI/2),this.coinMat=new te({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:1.8,metalness:.92,roughness:.16});const e=document.createElement("canvas");e.width=128,e.height=256;const t=e.getContext("2d");t.fillStyle="rgba(0, 212, 255, 0.18)",t.fillRect(0,0,128,256),t.strokeStyle="#22d3ee",t.lineWidth=14;for(let n=30;n<250;n+=58)t.beginPath(),t.moveTo(16,n+32),t.lineTo(64,n),t.lineTo(112,n+32),t.stroke();const i=new it(e);i.colorSpace=Be,this.padGeo=new Lt(3.1,8.5),this.padGeo.rotateX(-Math.PI/2),this.padMat=new qe({map:i,transparent:!0,opacity:.95,blending:Fi,depthWrite:!1,side:Rt})}clear(){for(const e of this.items)this.root.remove(e.mesh);this.items=[],this.spawnedChunks.clear()}update(e,t,i,n,s,a,o){this.spinPhase+=e*3.8;const l=Math.floor(t/ci);for(let c=this.items.length-1;c>=0;c--)this.items[c].s<t-60&&(this.root.remove(this.items[c].mesh),this.items.splice(c,1));for(const c of this.spawnedChunks)c<l-3&&this.spawnedChunks.delete(c);for(let c=l+1;c<=l+12;c++)c<3||this.spawnedChunks.has(c)||(this.spawnedChunks.add(c),this.populateChunk(c,s));for(const c of this.items){if(c.collected)continue;c.kind==="coin"&&(c.mesh.rotation.y=this.spinPhase+c.s*.1);const d=Math.abs(t-c.s),h=Math.abs(i-c.lateral),u=Math.abs(n-c.heightOffset);c.kind==="coin"&&d<3.6&&h<2.2&&u<2.8?(c.collected=!0,c.mesh.visible=!1,a()):c.kind==="boost_pad"&&d<5&&h<2.1&&n<1.2&&(c.collected=!0,o())}}populateChunk(e,t){const i=t.config.lanes>=5?2:1,n=i,s=Math.max(1,t.config.lanes-i),a=e*ci,o=t.getRampsForChunk(e);for(const l of o)if(l.kind==="jump_ramp")for(let c=1;c<=3;c++){const d=l.sStart+l.length+c*9.5,h=l.height+1.8+Math.sin(c/4*Math.PI)*3.8;this.addItem("coin",d,l.lateralCenter,h,t)}if(e%7===0&&!t.isChunkTunnel(e)){const l=n+e%s;this.addItem("boost_pad",a+18,t.getLaneOffset(l),.08,t)}if(e%5===2){const l=n+(e+1)%s,c=t.getLaneOffset(l);for(let d=0;d<3;d++)this.addItem("coin",a+8+d*10,c,1.05,t)}}addItem(e,t,i,n,s){s.sampleAt(t,this.tmpFrame);const a=new D(e==="coin"?this.coinGeo:this.padGeo,e==="coin"?this.coinMat:this.padMat);a.position.copy(this.tmpFrame.position).addScaledVector(this.tmpFrame.right,i).addScaledVector(this.tmpFrame.up,n),e==="boost_pad"&&(this.tmpBasis.makeBasis(this.tmpFrame.right,this.tmpFrame.up,this.tmpFrame.tangent.clone().negate()),a.quaternion.setFromRotationMatrix(this.tmpBasis)),this.root.add(a),this.items.push({kind:e,s:t,lateral:i,heightOffset:n,mesh:a,collected:!1})}dispose(){this.clear(),this.coinGeo.dispose(),this.coinMat.dispose(),this.padGeo.dispose(),this.padMat.map?.dispose(),this.padMat.dispose()}}const Hc={sedan:{l:4.7,w:1.88,h:1.44,speedMin:82/3.6,speedMax:118/3.6,colors:["#eef2f6","#1e242e","#b82528","#1a569e","#34495e","#d6d9df","#2c6b4f"]},suv:{l:4.95,w:2,h:1.86,speedMin:78/3.6,speedMax:108/3.6,colors:["#f2f4f7","#262b33","#495a4b","#8d96a2","#324861"]},truck:{l:7.4,w:2.28,h:3.05,speedMin:66/3.6,speedMax:90/3.6,colors:["#f0f2f5","#2a5a96","#d9532b","#e5a428"]},bus:{l:10.6,w:2.52,h:3.22,speedMin:66/3.6,speedMax:88/3.6,colors:["#edf1f5","#1d5e96","#cc4a28"]},police:{l:4.85,w:1.92,h:1.52,speedMin:95/3.6,speedMax:132/3.6,colors:["#111827"]},ambulance:{l:5.8,w:2.15,h:2.45,speedMin:88/3.6,speedMax:120/3.6,colors:["#f8fafc"]},bike:{l:2.15,w:.85,h:1.35,speedMin:110/3.6,speedMax:148/3.6,colors:["#ef4444","#22c55e","#3b82f6","#f59e0b"]}};class F_{root=new $e;pool=[];maxPoolSize=34;activeTargetCount=14;config;blinkPhase=0;glassMat=new te({color:"#0d1522",roughness:.06,metalness:.78});darkTrimMat=new te({color:"#16191f",roughness:.65,metalness:.35});tireMat=new te({color:"#141518",roughness:.85});rimMat=new te({color:"#cbd3df",roughness:.22,metalness:.92});plateMat=new qe({color:"#eef2f5"});headlightMat=new te({color:"#f4fbff",emissive:"#e6f5ff",emissiveIntensity:3.8});wheelGeo=new Tt(.35,.35,.28,16);rimGeo=new Tt(.2,.2,.3,14);tmpPos=new C;tmpBasis=new ze;tmpForward=new C;tmpFlipQuat=new Gt().setFromAxisAngle(new C(0,1,0),Math.PI);tmpFrame={s:0,position:new C,tangent:new C,right:new C,up:new C,curvature:0,bank:0,yaw:0,inTunnel:!1,onBridge:!1};constructor(e){this.config=e,this.wheelGeo.rotateZ(Math.PI/2),this.rimGeo.rotateZ(Math.PI/2);const t=["sedan","police","suv","bike","truck","ambulance","sedan","bike","bus"];for(let i=0;i<this.maxPoolSize;i++){const n=t[i%t.length],s=this.createVehicle(i,n);s.group.visible=!1,this.pool.push(s),this.root.add(s.group)}}setConfig(e,t,i){this.config=e;for(const n of this.pool)n.active=!1,n.group.visible=!1;this.seedAround(t,i)}setDensityCount(e){this.activeTargetCount=Math.max(0,Math.min(this.maxPoolSize,e));let t=0;for(const i of this.pool)i.active&&(t++,t>this.activeTargetCount&&(i.active=!1,i.group.visible=!1))}getOncomingLaneCount(){return this.config.lanes>=5?2:1}isSpotClear(e,t,i,n){const s=i.getLaneOffset(t);for(const a of this.pool){if(!a.active||a.id===n)continue;const o=Math.abs(a.s-e),l=Math.abs(a.lateral-s);if(l<2.4&&o<125||l>=2.4&&o<42)return!1}return!0}placeVehicle(e,t,i,n,s){const a=this.getOncomingLaneCount(),o=n<a,l=Hc[e.kind],c=l.speedMin+Math.random()*(l.speedMax-l.speedMin);let d=n,h=t+i;for(let u=0;u<10&&!this.isSpotClear(h,d,s,e.id);u++)d=(d+1)%this.config.lanes,h+=48;e.s=h,e.targetLane=d,e.lateral=s.getLaneOffset(d),e.isOncoming=d<a,e.targetSpeedMs=o?-(c*.85):c,e.speedMs=e.targetSpeedMs,e.signalDir=0,e.laneChangeTimer=8+Math.random()*10,e.nearMissedByPlayer=!1,e.active=!0,e.group.visible=!0}seedAround(e,t){let i=0;for(const n of this.pool){if(i>=this.activeTargetCount){n.active=!1,n.group.visible=!1;continue}const s=i%this.config.lanes,a=95+i*78+Math.random()*32;this.placeVehicle(n,e,a,s,t),i++}}createVehicle(e,t){const i=Hc[t],n=i.colors[e%i.colors.length],s=new $e,a=new Xt({color:n,metalness:t==="sedan"||t==="suv"?.72:.25,roughness:t==="sedan"||t==="suv"?.2:.48,clearcoat:t==="sedan"||t==="suv"?.9:.15}),o=new te({color:"#eceff4",roughness:.55,metalness:.18}),l=new te({color:"#5a0c10",emissive:"#ff1f2d",emissiveIntensity:2.2}),c=new qe({color:"#442600"}),d=new qe({color:"#442600"});if(t==="sedan"){const m=new D(new j(i.w,.58,i.l),a);m.position.set(0,.54,0),m.castShadow=!0;const p=new D(new j(i.w*.96,.14,1.38),a);p.position.set(0,.84,-i.l*.3),p.rotation.x=.08;const _=new D(new j(i.w*.94,.14,1.05),a);_.position.set(0,.86,i.l*.34);const M=new D(new j(i.w*.82,.48,2.15),this.glassMat);M.position.set(0,1.06,.16);const v=new D(new j(i.w*.78,.08,1.55),a);v.position.set(0,1.32,.18);const x=new D(new j(i.w*.62,.24,.08),this.darkTrimMat);x.position.set(0,.48,-i.l*.5-.01);for(const E of[-1,1]){const R=new D(new j(.18,.08,.14),a);R.position.set(E*(i.w*.52),.92,-.58),s.add(R)}s.add(m,p,_,M,v,x)}else if(t==="suv"){const m=new D(new j(i.w,.74,i.l),a);m.position.set(0,.66,0),m.castShadow=!0;const p=new D(new j(i.w*.88,.66,i.l*.66),this.glassMat);p.position.set(0,1.3,.32);const _=new D(new j(i.w*.86,.1,i.l*.6),a);_.position.set(0,1.66,.34);const M=new D(new j(i.w*.72,.32,.1),this.darkTrimMat);M.position.set(0,.66,-i.l*.5-.01);for(const v of[-1,1]){const x=new D(new j(.06,.06,2.2),this.darkTrimMat);x.position.set(v*.62,1.74,.34),s.add(x)}s.add(m,p,_,M)}else if(t==="truck"){const m=new D(new j(i.w*.92,1.78,1.95),a);m.position.set(0,1.24,-i.l*.36),m.castShadow=!0;const p=new D(new j(i.w*.86,.68,.12),this.glassMat);p.position.set(0,1.56,-i.l*.36-.95);const _=new D(new j(i.w*.78,.42,.1),this.darkTrimMat);_.position.set(0,.78,-i.l*.36-.96);const M=new D(new j(i.w,2.22,5.15),o);M.position.set(0,1.72,i.l*.14),M.castShadow=!0;const v=new D(new j(i.w+.03,.18,5.1),a);v.position.set(0,1.38,i.l*.14);const x=new D(new j(i.w*.92,.18,.18),this.darkTrimMat);x.position.set(0,.44,i.l*.5);const E=new D(new j(i.w*.72,.24,i.l*.94),this.darkTrimMat);E.position.set(0,.48,0),s.add(m,p,_,M,v,x,E)}let h,u;if(t==="police"){const m=new D(new j(i.w,.56,i.l),a);m.position.set(0,.54,0),m.castShadow=!0;const p=new D(new j(i.w+.03,.44,1.9),o);p.position.set(0,.54,0);const _=new D(new j(i.w*.82,.48,2.2),this.glassMat);_.position.set(0,1.06,.14);const M=new D(new j(i.w*.78,.08,1.55),o);M.position.set(0,1.32,.14),h=new qe({color:"#ff2222"}),u=new qe({color:"#2288ff"});const v=new D(new j(.55,.14,.24),h);v.position.set(-.32,1.44,.08);const x=new D(new j(.55,.14,.24),u);x.position.set(.32,1.44,.08),s.add(m,p,_,M,v,x)}else if(t==="ambulance"){const m=new D(new j(i.w*.94,1.65,1.6),o);m.position.set(0,1.15,-i.l*.34);const p=new D(new j(i.w,1.95,3.8),o);p.position.set(0,1.42,i.l*.14),p.castShadow=!0;const _=new D(new j(i.w+.04,.22,3.82),new qe({color:"#ef4444"}));_.position.set(0,1.15,i.l*.14),h=new qe({color:"#ff2222"}),u=new qe({color:"#38bdf8"});const M=new D(new j(.45,.16,.28),h);M.position.set(-.48,2.48,-.5);const v=new D(new j(.45,.16,.28),u);v.position.set(.48,2.48,-.5),s.add(m,p,_,M,v)}else if(t==="bike"){const m=new D(new j(.42,.56,1.65),a);m.position.set(0,.68,0);const p=new D(new j(.56,.48,.68),a);p.position.set(0,.86,-.58),p.rotation.x=.24;const _=new D(new j(.46,.66,.42),this.darkTrimMat);_.position.set(0,1.24,.12),_.rotation.x=.28;const M=new D(new li(.18,10,10),o);M.position.set(0,1.62,-.05),s.add(m,p,_,M)}else{const m=new D(new j(i.w,2.68,i.l),a);m.position.set(0,1.72,0),m.castShadow=!0;const p=new D(new j(i.w+.04,.98,i.l*.92),this.glassMat);p.position.set(0,2.18,-.05);const _=new D(new j(1.4,.26,3.8),o);_.position.set(0,3.16,.4),s.add(m,p,_)}const f=t==="truck"||t==="bus"?[-i.l*.34,i.l*.26]:[-i.l*.31,i.l*.31],g=t==="bike"?[0]:[-i.w*.48,i.w*.48];for(const m of g)for(const p of f){const _=new D(this.wheelGeo,this.tireMat);_.position.set(m,.35,p);const M=new D(this.rimGeo,this.rimMat);M.position.copy(_.position),s.add(_,M)}if(t!=="bike"){const m=new D(new Lt(.36,.16),this.plateMat);m.position.set(0,.58,i.l*.5+.035),s.add(m)}const y=t==="bike"?[0]:[-1,1];for(const m of y){const p=t==="bike"?0:m*(i.w*.35),_=new D(new j(t==="bike"?.22:.4,.16,.1),this.headlightMat);_.position.set(p,.68,-i.l*.5-.03);const M=new D(new j(t==="bike"?.22:.44,.15,.1),l);if(M.position.set(p,.72,i.l*.5+.03),s.add(_,M),t!=="bike"){const v=new D(new j(.18,.13,.11),m<0?c:d);v.position.set(m*(i.w*.46),.72,i.l*.5+.035),s.add(v)}}return{id:e,kind:t,group:s,brakeMat:l,leftSignalMat:c,rightSignalMat:d,sirenRedMat:h,sirenBlueMat:u,s:0,lateral:0,targetLane:0,speedMs:25,targetSpeedMs:25,isOncoming:!1,length:i.l,width:i.w,height:i.h,laneChangeTimer:6,signalDir:0,active:!1,nearMissedByPlayer:!1,braking:!1}}update(e,t,i,n){this.blinkPhase+=e*4.2;const s=Math.sin(this.blinkPhase*Math.PI)>0;this.headlightMat.emissiveIntensity=n?4.2:1.5;let a=0;for(const l of this.pool)l.active&&a++;const o=this.getOncomingLaneCount();for(const l of this.pool){if(!l.active&&a<this.activeTargetCount){const d=Math.floor(Math.random()*this.config.lanes);this.placeVehicle(l,t,190+Math.random()*240,d,i),a++}if(!l.active)continue;if(l.s<t-45||l.s>t+490){const d=Math.floor(Math.random()*this.config.lanes);this.placeVehicle(l,t,220+Math.random()*240,d,i)}let c=l.targetSpeedMs;l.braking=!1;for(const d of this.pool){if(!d.active||d.id===l.id||d.isOncoming!==l.isOncoming)continue;const h=l.isOncoming?l.s-d.s:d.s-l.s;h>0&&h<40&&Math.abs(d.lateral-l.lateral)<2.2&&(c=Math.abs(d.speedMs)*.9*(l.isOncoming?-1:1),l.braking=!0)}if(l.speedMs=oe.lerp(l.speedMs,c,Math.min(1,e*3)),l.s+=l.speedMs*e,!l.isOncoming&&this.config.lanes-o>=2){l.laneChangeTimer-=e;const h=i.getLaneOffset(l.targetLane)-l.lateral;if(l.laneChangeTimer<=0&&Math.abs(h)<.08){l.laneChangeTimer=7+Math.random()*8;const u=Math.random()>.5?1:-1,f=l.targetLane+u;f>=o&&f<this.config.lanes&&this.isSpotClear(l.s,f,i,l.id)&&(l.targetLane=f,l.signalDir=u>0?1:-1)}Math.abs(h)>.05?l.lateral+=Math.sign(h)*Math.min(Math.abs(h),e*2.1):l.signalDir=0}if(l.brakeMat.emissiveIntensity=l.braking?5.2:n?2.4:.9,l.leftSignalMat.color.set(l.signalDir===-1&&s?"#ffaa00":"#3a2200"),l.rightSignalMat.color.set(l.signalDir===1&&s?"#ffaa00":"#3a2200"),l.sirenRedMat&&l.sirenBlueMat){const d=Math.sin(this.blinkPhase*3.8)>0;l.sirenRedMat.color.set(d?"#ff2020":"#400808"),l.sirenBlueMat.color.set(d?"#081840":"#22aaff")}i.sampleAt(l.s,this.tmpFrame),this.tmpPos.copy(this.tmpFrame.position).addScaledVector(this.tmpFrame.right,l.lateral),l.group.position.copy(this.tmpPos),this.tmpForward.copy(this.tmpFrame.tangent).negate(),this.tmpBasis.makeBasis(this.tmpFrame.right,this.tmpFrame.up,this.tmpForward),l.group.quaternion.setFromRotationMatrix(this.tmpBasis),l.isOncoming&&l.group.quaternion.multiply(this.tmpFlipQuat)}}yieldToHorn(e,t,i){const n=this.getOncomingLaneCount();let s=0;for(const a of this.pool){if(!a.active||a.isOncoming)continue;const o=a.s-e;if(o>4&&o<68&&Math.abs(a.lateral-t)<2.6){const l=a.targetLane<this.config.lanes-1?1:-1,c=a.targetLane+l;c>=n&&c<this.config.lanes&&(a.targetLane=c,a.signalDir=l>0?1:-1,s++)}}return s}getClosestPassingDistance(e){let t=1/0;for(const i of this.pool){if(!i.active)continue;const n=Math.abs(i.s-e.s);if(n<14){const s=Math.hypot(n,Math.abs(i.lateral-e.lateral));s<t&&(t=s)}}return t}dispose(){this.wheelGeo.dispose(),this.rimGeo.dispose(),this.glassMat.dispose(),this.darkTrimMat.dispose(),this.tireMat.dispose(),this.rimMat.dispose(),this.plateMat.dispose(),this.headlightMat.dispose(),this.root.traverse(e=>{if(e instanceof D){e.geometry.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const i of t)i.dispose()}})}}const is=$0,ns=1/120,Ki=24,B_={empty:0,light:4,medium:8,heavy:13},O_={empty:"OFF",light:"LOW",medium:"MED",heavy:"HIGH"},qa=["empty","light","medium","heavy"];class z_{renderer;driveScene=new $o;camera;composer;renderPass;bloomPass;fxPass;sunLight;hemiLight;ambientLight;tunnelAmbientBoost=0;saveManager=new y_;textures;envLoader;vehicleLoader=new zy;audio=new Hy;cameraRig=new Vy;collision=new u_;particles;skidMarks;weatherEffects;garageScene;pickups=new U_;streamer;traffic;rivals;physics;vehicleRig;cityTextures=null;cityWorld=null;cityTraffic=null;cityPhysics;cityNearMissCooldown=0;cityCamPos=new C;cityCamLook=new C;hud;garageUI;pauseMenu;touchControls;mode="garage";playMode="race";currentLevel=1;raceFinishS=1800;timeRemainingSec=45;knockoutTimerSec=15;countdownTimer=0;lastCountdownBeep=4;countdownVal=-1;goBannerTimer=0;perfectStartChecked=!1;prevRank=4;lastSpeedCamChunk=-1;whiteFlash=0;hitStopTimer=0;headlightsOn=!0;hudLookBack=!1;currentCarSpec;currentHighwayId;currentWeather;currentTrafficDensity;currentQuality;alertText="";alertKind="info";alertTimer=0;keys=new Set;shiftUpQueue=!1;shiftDownQueue=!1;input={throttle:0,brake:0,steer:0,handbrake:!1,nitro:!1,horn:!1,lookBack:!1,shiftUpPressed:!1,shiftDownPressed:!1};rafId=0;lastFrameTime=0;accumulator=0;elapsedDriveSec=0;totalTimeSec=0;lastSavedDistanceKm=0;saveTimer=0;nearMissCount=0;nearMissStreak=0;nearMissTimer=0;nearMissDecayTimer=0;nearMissEarnedCr=0;lastNearMissBonus=0;takedowns=0;coinsCollected=0;jumpToastTimer=0;lastJumpToastM=0;collisionFlash=0;fpsFrames=0;fpsClock=0;currentFps=60;dashUpdateTimer=0;tmpVecA=new C;tmpVecB=new C;tmpVecC=new C;loadingOverlay;loadingFill;deferredInstallPrompt=null;constructor(){const e=document.getElementById("game-canvas"),t=document.getElementById("speedlines-canvas");this.loadingOverlay=document.getElementById("loading-overlay"),this.loadingFill=document.getElementById("loading-bar-fill");const i=this.saveManager.get();this.currentCarSpec=is.find(s=>s.id===i.selectedCar)??is[0],this.currentHighwayId=i.selectedHighway,this.currentWeather=i.weather,this.currentTrafficDensity=i.trafficDensity,this.currentQuality=i.quality,this.currentLevel=i.selectedLevel,this.playMode=i.playMode,this.renderer=new z0({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Be,this.renderer.toneMapping=Xc,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Vc,this.renderer.setSize(window.innerWidth,window.innerHeight),this.camera=new ni(62,window.innerWidth/window.innerHeight,.25,1300),this.composer=new X0(this.renderer),this.renderPass=new q0(this.driveScene,this.camera),this.bloomPass=new bs(new Ce(window.innerWidth,window.innerHeight),.55,.48,.74),this.fxPass=new Ph($y),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.fxPass),this.sunLight=new Gs("#fff2dd",1.8),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=160;const n=48;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.driveScene.add(this.sunLight,this.sunLight.target),this.hemiLight=new wh("#8cb8e8","#222630",.9),this.driveScene.add(this.hemiLight),this.ambientLight=new Vu("#202a3c",.3),this.driveScene.add(this.ambientLight),this.textures=new Q0(this.renderer.capabilities.getMaxAnisotropy()),this.envLoader=new J0(this.renderer),this.driveScene.add(this.envLoader.getSkyMesh()),this.particles=new Ky(680),this.driveScene.add(this.particles.points),this.skidMarks=new jy,this.driveScene.add(this.skidMarks.mesh),this.driveScene.add(this.pickups.root),this.weatherEffects=new Yy(t,1500),this.driveScene.add(this.weatherEffects.rainLines),this.driveScene.add(this.weatherEffects.snowPoints),this.garageScene=new d_(this.camera,e),this.garageScene.setBackdrop(i.garageBackdrop),this.audio.setVolume(i.volume,i.muted),this.audio.setMusicEnabled(i.musicEnabled),this.audio.setProfile(this.currentCarSpec.audioProfile),this.hud=new E_(document.getElementById("hud-root"),{onCycleCamera:()=>this.cameraRig.cycleMode(),onLookBackDown:()=>{this.hudLookBack=!0},onLookBackUp:()=>{this.hudLookBack=!1},onHorn:()=>this.honkHorn(),onToggleMusic:()=>this.toggleMusic(),onToggleLang:()=>this.toggleLanguage(),onCycleWeather:()=>this.cycleWeather(),onCycleTraffic:()=>this.cycleTraffic(),onToggleMute:()=>this.toggleMute(),onToggleTransmission:()=>this.toggleTransmission(),onGarage:()=>this.enterGarage(),onPause:()=>this.togglePause()}),this.garageUI=new S_(document.getElementById("garage-root"),is,i,{onSelectCar:s=>void this.selectCar(s),onBuyCar:(s,a)=>this.buyCar(s,a),onBuyUpgrade:(s,a)=>this.buyUpgrade(s,a),onSelectHighway:s=>this.selectHighway(s),onSelectWeather:s=>this.applyWeather(s),onSelectTraffic:s=>this.applyTrafficDensity(s),onSelectLevel:s=>this.selectLevel(s),onPaintChange:s=>this.applyPaint(s),onBackdropChange:s=>this.setGarageBackdrop(s),onRevEngine:()=>{this.audio.unlock(),this.audio.playGarageRev()},onToggleLang:()=>this.toggleLanguage(),onInstallApp:()=>void this.installApp(),onStartPlay:s=>this.startSession(s),onSteeringMode:s=>void this.setSteeringMode(s)}),this.pauseMenu=new C_(document.getElementById("pause-root"),{onResume:()=>this.resumeDriving(),onRestart:()=>this.startSession(this.playMode),onRepairCar:()=>{this.repairCar(),this.resumeDriving()},onNextLevel:()=>{this.currentLevel<10&&(this.currentLevel++,this.saveManager.update({selectedLevel:this.currentLevel})),this.startSession("race")},onReturnToGarage:()=>this.enterGarage(),onToggleTilt:async()=>{const s=await this.touchControls.toggleTilt();return this.saveManager.update({steeringMode:s?"tilt":"buttons"}),s},onSteeringMode:s=>this.setSteeringMode(s),onRecenterTilt:()=>this.touchControls.recenterTilt(),onToggleMusic:()=>this.toggleMusic(),onToggleHaptics:()=>{const s=!this.saveManager.get().hapticsEnabled;this.saveManager.update({hapticsEnabled:s})},onSensitivity:s=>{this.saveManager.update({steerSensitivity:s}),this.physics.steerSensitivity=s,this.cityPhysics&&(this.cityPhysics.steerSensitivity=s)},onToggleLang:()=>this.toggleLanguage(),onInstallApp:()=>void this.installApp(),onWeather:s=>this.applyWeather(s),onTraffic:s=>this.applyTrafficDensity(s),onQuality:s=>this.applyQuality(s),onVolume:s=>{this.saveManager.update({volume:s,muted:s===0}),this.audio.setVolume(s,s===0),this.syncHUDLabels()},onToggleMute:()=>this.toggleMute()}),this.touchControls=new P_(document.getElementById("touch-root"),s=>{this.saveManager.update({steeringMode:s})}),this.bindEvents()}async init(){this.setLoadingProgress(30);const e=this.saveManager.get();this.physics=new m_(this.currentCarSpec),this.physics.manualMode=e.manualTransmission,this.physics.steerSensitivity=e.steerSensitivity,this.physics.setUpgrades(this.saveManager.getCarUpgrades(this.currentCarSpec.id)),this.cityPhysics=new Wy(this.currentCarSpec),this.cityPhysics.steerSensitivity=e.steerSensitivity,this.syncCityUpgrades(),this.touchControls.setSteeringMode(e.steeringMode),this.buildHighwayWorld(this.currentHighwayId,1),this.setLoadingProgress(65),await this.loadCurrentCar(),this.setLoadingProgress(88),this.applyQuality(this.currentQuality),this.applyWeather(this.currentWeather),this.syncHUDLabels(),this.enterGarage(),this.setLoadingProgress(100),setTimeout(()=>this.loadingOverlay.classList.add("hidden"),260),window.__SHUTO_DEBUG__={getMode:()=>this.mode,getPlayMode:()=>this.playMode,getCar:()=>this.currentCarSpec.id,getCredits:()=>this.saveManager.get().credits,getFPS:()=>this.currentFps,startRace:(t=1)=>{this.currentLevel=t,this.startSession("race")},startTimeAttack:()=>this.startSession("time_attack"),startKnockout:()=>this.startSession("knockout"),startTokyoCity:()=>this.startSession("tokyo_city"),startJaipurCity:()=>this.startSession("jaipur_city"),setSteeringMode:t=>void this.setSteeringMode(t),startFreeRoam:(t,i)=>{this.currentHighwayId=t,i&&(this.currentWeather=i),this.startSession("freeroam")},enterGarage:()=>this.enterGarage(),finishNow:()=>{this.playMode!=="freeroam"&&!this.isCityMode()&&(this.physics.s=this.raceFinishS+5,this.handleRaceFinish())}},this.lastFrameTime=performance.now(),this.rafId=requestAnimationFrame(this.loop)}setLoadingProgress(e){this.loadingFill.style.width=`${e}%`}buzz(e){if(!(!this.saveManager.get().hapticsEnabled||!navigator.vibrate))try{navigator.vibrate(e)}catch{}}showAlert(e,t="info",i=1.6){this.alertText=e,this.alertKind=t,this.alertTimer=i}isCityMode(){return this.playMode==="tokyo_city"||this.playMode==="jaipur_city"}async setSteeringMode(e){return this.saveManager.update({steeringMode:e}),this.touchControls.setSteeringMode(e)}syncCityUpgrades(){if(!this.cityPhysics)return;const e=this.saveManager.getCarUpgrades(this.currentCarSpec.id);this.cityPhysics.engineMult=1+(e.engine-1)*.05,this.cityPhysics.nitroCapMult=1+(e.nitro-1)*.14,this.cityPhysics.gripMult=1+(e.grip-1)*.07}disposeCityWorld(){this.cityWorld&&(this.driveScene.remove(this.cityWorld.root),this.cityWorld.dispose(),this.cityWorld=null),this.cityTraffic&&(this.driveScene.remove(this.cityTraffic.root),this.cityTraffic.dispose(),this.cityTraffic=null)}setHighwayVisible(e){this.streamer&&(this.streamer.root.visible=e),this.traffic&&(this.traffic.root.visible=e),this.rivals&&(this.rivals.root.visible=e),this.pickups.root.visible=e}buildCityWorld(e){this.disposeCityWorld(),this.cityTextures||(this.cityTextures=new Xy),this.cityWorld=new qy(e,this.cityTextures),this.driveScene.add(this.cityWorld.root);const t=this.currentTrafficDensity==="empty"?0:this.currentTrafficDensity==="light"?12:this.currentTrafficDensity==="medium"?20:28;this.cityTraffic=new kc(e,t),this.driveScene.add(this.cityTraffic.root),this.cityPhysics.setSpec(this.currentCarSpec),this.syncCityUpgrades(),e==="jaipur_city"?this.cityPhysics.reset(-60,148,0):this.cityPhysics.reset(-60,132,0),this.cityPhysics.nitro=1,this.skidMarks.clear();const i=Math.sin(this.cityPhysics.yaw)*8.5,n=Math.cos(this.cityPhysics.yaw)*8.5;this.cityCamPos.set(this.cityPhysics.x+i,3.6,this.cityPhysics.z+n),this.cityCamLook.set(this.cityPhysics.x-i*1.4,1.3,this.cityPhysics.z-n*1.4)}honkHorn(){if(this.audio.unlock(),this.audio.playHorn(),this.isCityMode()&&this.cityTraffic){this.cityTraffic.yieldToHorn(this.cityPhysics.x,this.cityPhysics.z)>0&&this.buzz(30);return}this.traffic.yieldToHorn(this.physics.s,this.physics.lateral,this.streamer.spline)>0&&this.buzz(30)}toggleMusic(){const e=!this.saveManager.get().musicEnabled;this.saveManager.update({musicEnabled:e}),this.audio.setMusicEnabled(e)}toggleLanguage(){const e=this.saveManager.get().language==="en"?"hi":"en";this.saveManager.update({language:e})}setGarageBackdrop(e){this.saveManager.update({garageBackdrop:e}),this.garageScene.setBackdrop(e)}buildHighwayWorld(e,t=1){this.streamer&&(this.driveScene.remove(this.streamer.root),this.streamer.dispose()),this.traffic&&(this.driveScene.remove(this.traffic.root),this.traffic.dispose()),this.rivals&&(this.driveScene.remove(this.rivals.root),this.rivals.dispose()),this.pickups.clear();const i=Ri[e],n=pn[this.currentQuality],s=Yi[this.currentWeather];this.streamer=new k_(i,this.textures,s.isWet,n.propDensity,t),this.driveScene.add(this.streamer.root),this.traffic=new F_(i),this.driveScene.add(this.traffic.root),this.rivals=new N_(i),this.driveScene.add(this.rivals.root),this.physics.reset(Ki,0),this.physics.updateWorldTransform(this.streamer.spline),this.streamer.update(this.physics.s,this.physics.worldPos,n.viewChunksAhead,n.viewChunksBehind),this.applyTrafficDensity(this.currentTrafficDensity),this.traffic.seedAround(this.physics.s,this.streamer.spline),this.skidMarks.clear()}async loadCurrentCar(){this.vehicleRig&&(this.garageScene.carMount.remove(this.vehicleRig.root),this.driveScene.remove(this.vehicleRig.root),this.vehicleLoader.disposeRig(this.vehicleRig));const e=this.saveManager.getCarPaint(this.currentCarSpec.id);this.vehicleRig=await this.vehicleLoader.loadVehicle(this.currentCarSpec,e),this.physics.setSpec(this.currentCarSpec),this.physics.setUpgrades(this.saveManager.getCarUpgrades(this.currentCarSpec.id)),this.cityPhysics&&(this.cityPhysics.setSpec(this.currentCarSpec),this.syncCityUpgrades()),this.audio.setProfile(this.currentCarSpec.audioProfile),this.mode==="garage"?(this.vehicleRig.root.position.set(0,0,0),this.vehicleRig.root.quaternion.identity(),this.vehicleRig.bodyGroup.quaternion.identity(),this.garageScene.carMount.add(this.vehicleRig.root),this.vehicleLoader.setLightsState(this.vehicleRig,!0,!1,!0)):(this.driveScene.add(this.vehicleRig.root),this.cameraRig.snapTo(this.camera,this.physics,this.vehicleRig))}async selectCar(e){const t=is.find(i=>i.id===e);!t||t.id===this.currentCarSpec.id||(this.currentCarSpec=t,(this.saveManager.get().unlockedCars.includes(e)||t.priceCredits===0)&&this.saveManager.update({selectedCar:e}),await this.loadCurrentCar())}buyCar(e,t){const i=this.saveManager.unlockCar(e,t);return i&&(this.saveManager.update({selectedCar:e}),this.audio.playCoin(),this.garageUI.render(this.saveManager.get())),i}buyUpgrade(e,t){const i=this.saveManager.buyUpgrade(e,t);return i&&(this.physics.setUpgrades(this.saveManager.getCarUpgrades(e)),this.syncCityUpgrades(),this.audio.playCoin(),this.garageUI.render(this.saveManager.get())),i}selectLevel(e){this.currentLevel=e;const t=kr(e);this.saveManager.update({selectedLevel:e,selectedHighway:t.highwayId,weather:t.weather})}selectHighway(e){this.currentHighwayId=e,this.currentWeather=Ri[e].defaultWeather,this.saveManager.update({selectedHighway:e,weather:this.currentWeather}),this.buildHighwayWorld(e,1),this.applyWeather(this.currentWeather),this.syncHUDLabels()}applyPaint(e){this.saveManager.setCarPaint(this.currentCarSpec.id,e),this.vehicleRig&&this.vehicleLoader.applyPaint(this.vehicleRig,e)}applyWeather(e){this.currentWeather=e,this.saveManager.update({weather:e});const t=Yi[e],i=Ri[this.currentHighwayId],n=pn[this.currentQuality],s=this.isCityMode()?.55:i.fogDensityScale;this.driveScene.fog=new In(t.fogColor,t.fogDensity*s),this.driveScene.background=new ye(t.fogColor),this.sunLight.color.set(t.sunColor),this.sunLight.intensity=t.sunIntensity,this.hemiLight.color.set(t.hemiSky),this.hemiLight.groundColor.set(t.hemiGround),this.hemiLight.intensity=t.hemiIntensity,this.ambientLight.intensity=t.ambientIntensity,this.renderer.toneMappingExposure=t.exposure,this.bloomPass.strength=t.bloomStrength,this.bloomPass.threshold=t.bloomThreshold,this.bloomPass.radius=t.bloomRadius;const a=t.isHot?[1.06,1.01,.93]:t.isSnow?[.95,1,1.07]:t.isNight?[.95,.98,1.05]:[1.02,1.01,.99];this.fxPass.uniforms.uTint.value=a,this.fxPass.uniforms.uSaturation.value=t.isSnow?.96:t.isHot?1.15:1.12,this.envLoader.applyWeather(this.driveScene,t,n.envMapSize),this.mode==="garage"&&(this.garageScene.scene.environment=this.driveScene.environment),this.streamer&&this.streamer.setWetness(t.isWet,t.isNight,t.windowGlow),this.weatherEffects.setRain(t.isWet,n.rainCount),this.weatherEffects.setSnow(t.isSnow,680),this.syncHUDLabels()}applyTrafficDensity(e){this.currentTrafficDensity=e,this.saveManager.update({trafficDensity:e});const t=pn[this.currentQuality].trafficMultiplier;if(this.traffic.setDensityCount(Math.round(B_[e]*t)),this.isCityMode()&&this.cityWorld){this.cityTraffic&&(this.driveScene.remove(this.cityTraffic.root),this.cityTraffic.dispose());const i=e==="empty"?0:e==="light"?12:e==="medium"?20:28;this.cityTraffic=new kc(this.cityWorld.cityId,i),this.driveScene.add(this.cityTraffic.root)}this.syncHUDLabels()}applyQuality(e){this.currentQuality=e,this.saveManager.update({quality:e});const t=pn[e],i=Yi[this.currentWeather];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.dprMax)),this.renderer.shadowMap.enabled=t.shadows,this.bloomPass.enabled=t.bloom,this.weatherEffects.setRain(i.isWet,t.rainCount),this.weatherEffects.setSnow(i.isSnow,t.id==="low"?320:680),this.applyTrafficDensity(this.currentTrafficDensity),this.syncHUDLabels()}cycleWeather(){this.applyWeather(Ws[(Ws.indexOf(this.currentWeather)+1)%Ws.length])}cycleTraffic(){this.applyTrafficDensity(qa[(qa.indexOf(this.currentTrafficDensity)+1)%qa.length])}toggleMute(){const e=this.saveManager.get(),t=!e.muted;this.saveManager.update({muted:t}),this.audio.setVolume(e.volume,t),this.syncHUDLabels()}toggleTransmission(){this.physics.manualMode=!this.physics.manualMode,this.saveManager.update({manualTransmission:this.physics.manualMode})}syncHUDLabels(){this.hud.setQuickLabels(Yi[this.currentWeather].label.toUpperCase(),O_[this.currentTrafficDensity],pn[this.currentQuality].label.toUpperCase(),this.saveManager.get().muted)}enterGarage(){this.saveDriveProgress(),this.disposeCityWorld(),this.setHighwayVisible(!0),this.mode="garage",this.pauseMenu.hide(),this.hud.setVisible(!1),this.touchControls.setDrivingVisible(!1),this.cameraRig.forceLookBack=!1;const e=this.saveManager.get();if(!e.unlockedCars.includes(this.currentCarSpec.id)&&this.currentCarSpec.priceCredits>0&&(this.currentCarSpec=is.find(t=>e.unlockedCars.includes(t.id))??is[0],this.loadCurrentCar()),this.garageUI.render(this.saveManager.get()),this.garageUI.setVisible(!0),this.weatherEffects.updateSpeedLines(0,!1,0),this.vehicleRig){this.driveScene.remove(this.vehicleRig.root),this.vehicleRig.root.position.set(0,0,0),this.vehicleRig.root.quaternion.identity(),this.vehicleRig.bodyGroup.quaternion.identity(),this.vehicleLoader.repairVehicle(this.vehicleRig);for(const t of this.vehicleRig.exteriorCabinMeshes)t.visible=!0;this.garageScene.carMount.add(this.vehicleRig.root),this.vehicleLoader.setLightsState(this.vehicleRig,!0,!1,!0)}this.renderPass.scene=this.garageScene.scene,this.garageScene.activate(this.camera,this.driveScene.environment)}startSession(e){this.audio.unlock(),this.playMode=e,this.saveManager.update({playMode:e});const t=kr(this.currentLevel);if(e==="tokyo_city"||e==="jaipur_city")this.setHighwayVisible(!1),this.currentWeather=e==="jaipur_city"?"hot_sunny":"night",this.currentTrafficDensity=this.currentTrafficDensity==="empty"?"medium":this.currentTrafficDensity,this.buildCityWorld(e),this.applyWeather(this.currentWeather),this.countdownTimer=0,this.countdownVal=-1,this.goBannerTimer=0,this.mode="driving";else if(e==="race"||e==="knockout"){this.disposeCityWorld(),this.setHighwayVisible(!0),this.currentHighwayId=t.highwayId,this.currentWeather=t.weather,this.currentTrafficDensity=t.trafficDensity,this.raceFinishS=Ki+(e==="knockout"?3.2:t.distanceKm)*1e3,this.buildHighwayWorld(t.highwayId,t.rampDensity==="high"?1.45:1),this.streamer.setFinishLine(this.raceFinishS),this.applyWeather(t.weather),this.applyTrafficDensity(t.trafficDensity);const i=e==="knockout"?Math.max(4,t.rivalCount):t.rivalCount;this.rivals.setupRace(i,Ki,this.currentCarSpec,t.rivalSkillMin,t.rivalSkillMax,this.streamer.spline),this.prevRank=i+1,this.knockoutTimerSec=15,this.countdownTimer=2.6,this.lastCountdownBeep=4,this.countdownVal=3,this.goBannerTimer=0,this.perfectStartChecked=!1,this.mode="countdown"}else e==="time_attack"?(this.disposeCityWorld(),this.setHighwayVisible(!0),this.currentHighwayId=t.highwayId,this.currentWeather=t.weather,this.currentTrafficDensity="light",this.raceFinishS=Ki+t.distanceKm*1e3,this.timeRemainingSec=t.targetTimeSec+4,this.buildHighwayWorld(t.highwayId,1.3),this.streamer.setFinishLine(this.raceFinishS),this.rivals.hideAll(),this.applyWeather(t.weather),this.applyTrafficDensity("light"),this.countdownTimer=2.2,this.lastCountdownBeep=4,this.countdownVal=3,this.goBannerTimer=0,this.perfectStartChecked=!1,this.mode="countdown"):(this.disposeCityWorld(),this.setHighwayVisible(!0),this.buildHighwayWorld(this.currentHighwayId,1.25),this.streamer.setFinishLine(null),this.rivals.hideAll(),this.applyWeather(this.currentWeather),this.applyTrafficDensity(this.currentTrafficDensity),this.countdownTimer=0,this.countdownVal=-1,this.goBannerTimer=0,this.mode="driving");if(this.garageScene.deactivate(),this.garageUI.setVisible(!1),this.pauseMenu.hide(),this.hud.setVisible(!0),this.touchControls.setDrivingVisible(!0),this.elapsedDriveSec=0,this.nearMissCount=0,this.nearMissStreak=0,this.nearMissTimer=0,this.nearMissEarnedCr=0,this.cityNearMissCooldown=0,this.takedowns=0,this.coinsCollected=0,this.lastSpeedCamChunk=-1,this.jumpToastTimer=0,this.alertTimer=0,this.lastSavedDistanceKm=0,this.physics.distanceM=0,this.physics.peakSpeedKmh=0,this.physics.bestJumpDistanceM=0,this.physics.nitro=1,this.repairCar(),this.isCityMode())this.vehicleRig&&(this.garageScene.carMount.remove(this.vehicleRig.root),this.driveScene.add(this.vehicleRig.root),this.vehicleRig.root.position.copy(this.cityPhysics.worldPos),this.vehicleRig.root.quaternion.copy(this.cityPhysics.worldQuat),this.vehicleRig.bodyGroup.rotation.set(0,0,0)),this.camera.position.copy(this.cityCamPos),this.camera.lookAt(this.cityCamLook);else{const i=Math.max(0,this.streamer.config.lanes-1),n=this.streamer.spline.getLaneOffset(i);this.physics.reset(Ki,n,e==="freeroam"?12:0),this.physics.updateWorldTransform(this.streamer.spline),this.skidMarks.clear(),this.traffic.seedAround(this.physics.s,this.streamer.spline),this.vehicleRig&&(this.garageScene.carMount.remove(this.vehicleRig.root),this.driveScene.add(this.vehicleRig.root),this.vehicleRig.root.position.copy(this.physics.worldPos),this.vehicleRig.root.quaternion.copy(this.physics.worldQuat)),this.cameraRig.snapTo(this.camera,this.physics,this.vehicleRig)}this.renderPass.scene=this.driveScene,this.lastFrameTime=performance.now()}togglePause(){this.mode==="driving"||this.mode==="countdown"?(this.mode="paused",this.saveDriveProgress(),this.touchControls.setDrivingVisible(!1),this.pauseMenu.show(this.saveManager.get(),this.playMode==="freeroam"||this.isCityMode(),this.touchControls.state.tiltEnabled)):this.mode==="paused"&&this.resumeDriving()}resumeDriving(){this.mode=this.countdownTimer>0?"countdown":"driving",this.pauseMenu.hide(),this.touchControls.setDrivingVisible(!0),this.lastFrameTime=performance.now()}repairCar(){this.vehicleRig&&this.vehicleLoader.repairVehicle(this.vehicleRig),this.physics.wrecked=!1,this.cityPhysics&&(this.cityPhysics.wrecked=!1)}handleWrecked(e,t){if(this.mode==="wrecked"||this.mode==="finished")return;this.physics.wrecked=!0,this.cityPhysics&&(this.cityPhysics.wrecked=!0),this.mode="wrecked",this.touchControls.setDrivingVisible(!1),this.saveDriveProgress(),this.audio.playCollision(1),this.buzz([120,40,180]),this.cameraRig.addShake(1),this.collisionFlash=.85;const i=this.saveManager.get().language,n=this.isCityMode()?this.cityPhysics.distanceM/1e3:this.physics.distanceM/1e3,s=this.isCityMode()?this.cityPhysics.peakSpeedKmh:this.physics.peakSpeedKmh;this.pauseMenu.showWrecked(n,s,this.isCityMode()?0:this.physics.bestJumpDistanceM,e,t??Ve(i,"wrecked"))}checkAchievements(e){const t=this.saveManager.get(),i=t.language,n=[],s=(a,o)=>{if(!o)return;const l=Uo.find(c=>c.id===a);l&&this.saveManager.markAchievement(a,l.rewardCredits)&&n.push(i==="hi"?l.titleHi:l.titleEn)};return s("first_win",e===1),s("jumper_60",this.physics.bestJumpDistanceM>=60),s("speed_380",this.physics.peakSpeedKmh>=380),s("near_miss_5",this.nearMissStreak>=5||t.bestNearMissStreak>=5),s("takedown_3",t.totalTakedowns+this.takedowns>=3),s("coins_25",t.totalCoins+this.coinsCollected>=25),s("garage_5",t.unlockedCars.length>=5),s("champion_10",this.currentLevel===10&&e>=1&&this.playMode==="race"),n}handleRaceFinish(){if(this.mode==="finished"||this.mode==="wrecked")return;this.mode="finished",this.touchControls.setDrivingVisible(!1),this.audio.playVictoryFanfare(),this.buzz([80,40,120]);const e=kr(this.currentLevel),t=this.saveManager.get().language,i=this.playMode==="time_attack"?{position:this.timeRemainingSec>=0?1:2,total:1}:this.rivals.getPlayerPosition(this.physics.s,Ki,this.raceFinishS),n=Math.round((this.vehicleRig?.damage.total??0)*100),s=i.position===1?3:i.position<=3?2:1;let a=0;const o=[],l=this.playMode==="race"?e.missions.map(M=>{const v=M.kind==="win"&&i.position===1||M.kind==="near_miss"&&this.nearMissCount>=M.target||M.kind==="top_speed"&&this.physics.peakSpeedKmh>=M.target||M.kind==="jump_dist"&&this.physics.bestJumpDistanceM>=M.target||M.kind==="low_damage"&&n<=M.target||M.kind==="coins"&&this.coinsCollected>=M.target||M.kind==="takedown"&&this.takedowns>=M.target;return v&&(a+=M.rewardCredits,o.push(M.id)),{id:M.id,label:t==="hi"?M.labelHi:M.labelEn,done:v,reward:M.rewardCredits}}):[],c=Math.round(e.rewardCredits*.55),d=i.position===1?e.rewardCredits:i.position===2?Math.round(e.rewardCredits*.5):i.position===3?Math.round(e.rewardCredits*.25):0,h=Math.round(Math.min(1e3,this.physics.bestJumpDistanceM*8)),u=n<20?Math.round(e.rewardCredits*.25):0,f=this.takedowns*500,g=this.coinsCollected*60,y=c+d+h+u+this.nearMissEarnedCr+f+g+a,m=this.checkAchievements(i.position),{unlockedNext:p,newRecord:_}=this.saveManager.recordRaceFinish(this.currentLevel,i.position,this.elapsedDriveSec,s,y,this.physics.bestJumpDistanceM,this.takedowns,this.coinsCollected,o);this.pauseMenu.showRaceFinish({playMode:this.playMode,level:this.currentLevel,levelName:e.name,position:i.position,totalRacers:i.total,timeSeconds:this.elapsedDriveSec,targetTimeSec:e.targetTimeSec,peakSpeedKmh:this.physics.peakSpeedKmh,bestJumpM:this.physics.bestJumpDistanceM,nearMissCount:this.nearMissCount,takedowns:this.takedowns,coinsCollected:this.coinsCollected,damagePct:n,stars:s,baseReward:c,positionBonus:d,jumpBonus:h,cleanBonus:u,nearMissBonus:this.nearMissEarnedCr,takedownBonus:f,coinBonus:g,missionBonus:a,missions:l,totalReward:y,unlockedNextLevel:this.playMode==="race"&&p,newRecord:_,newAchievements:m})}async installApp(){const e=window,t=this.deferredInstallPrompt??e.__SHUTO_DEFERRED_PROMPT??null;if(t){this.deferredInstallPrompt=null,e.__SHUTO_DEFERRED_PROMPT=void 0;try{await t.prompt(),(await t.userChoice)?.outcome==="accepted"&&this.garageUI.hideInstallButton();return}catch{}}this.showInstallModal()}showInstallModal(){document.getElementById("install-modal-backdrop")?.remove();const e=navigator.userAgent||"",t=/iPhone|iPad|iPod/i.test(e),i=/FBAN|FBAV|Instagram|WhatsApp|Telegram|Line|Snapchat|wv\)/i.test(e),n=this.saveManager.get().language==="hi";let s=n?"Shuto Horizon App इंस्टॉल करें":"Install Shuto Horizon App",a=n?"यह एक इंस्टॉल होने वाला Web App (PWA) है — Play Store APK की ज़रूरत नहीं। यह 1 सेकंड में आपके फ़ोन की Home Screen पर ऐप की तरह आ जाएगा!":"This is an installable Web App (PWA) — no Play Store APK needed. Add it straight to your Home Screen like a native app!",o="";i?(s=n?"पहले Chrome / Safari में खोलें":"Open in Chrome / Safari First",a=n?"WhatsApp / Instagram जैसे In-App ब्राउज़र में ऐप इंस्टॉल नहीं होता। पहले इस लिंक को असली ब्राउज़र में खोलें:":"In-app browsers (WhatsApp / Instagram / Telegram) block app installation. Open this link in your main browser:",o=n?`<li>नीचे <strong>Copy Link</strong> दबाएँ (या ऊपर <strong>⋮ / ⋯</strong> दबाकर <strong>Open in Chrome / Safari</strong> चुनें)।</li>
           <li>Chrome या Safari में लिंक पेस्ट करके खोलें।</li>
           <li>फिर <strong>⬇ Install</strong> या <strong>Add to Home Screen</strong> दबाएँ।</li>`:`<li>Tap <strong>Copy Link</strong> below (or tap <strong>⋮ / ⋯</strong> → <strong>Open in Chrome / Safari</strong>).</li>
           <li>Paste and open the link in Chrome or Safari.</li>
           <li>Then tap <strong>⬇ Install</strong> or <strong>Add to Home Screen</strong>.</li>`):t?o=n?`<li>Safari में नीचे <strong>Share (↑)</strong> बटन दबाएँ।</li>
           <li>नीचे स्क्रॉल करके <strong>Add to Home Screen</strong> चुनें।</li>
           <li>ऊपर दाईं ओर <strong>Add</strong> दबाएँ — गेम ऐप बन जाएगा!</li>`:`<li>In Safari, tap the <strong>Share (↑)</strong> button at the bottom.</li>
           <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
           <li>Tap <strong>Add</strong> — the game icon will appear on your Home Screen!</li>`:o=n?`<li>Chrome / Edge के ऊपर दाईं ओर <strong>⋮ (3 Dots)</strong> मेनू दबाएँ।</li>
           <li><strong>Install app</strong> या <strong>Add to Home screen</strong> चुनें।</li>
           <li><strong>Install</strong> दबाते ही गेम आपके फ़ोन में ऐप की तरह सेव हो जाएगा!</li>`:`<li>Tap the <strong>⋮ (3-dots)</strong> menu in the top-right of Chrome / Edge.</li>
           <li>Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
           <li>Confirm <strong>Install</strong> to save the game icon on your phone!</li>`;const l=document.createElement("div");l.id="install-modal-backdrop",l.className="install-modal-backdrop",l.innerHTML=`
      <div class="install-modal-card" role="dialog" aria-modal="true">
        <h3>⬇ ${s}</h3>
        <p>${a}</p>
        <ol class="install-modal-steps">${o}</ol>
        <div class="install-modal-actions" style="flex-wrap:wrap">
          ${t?"":'<a class="install-modal-btn primary" href="https://github.com/sainisun/shuto-horizon/releases/latest/download/ShutoHorizon.apk" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center">⬇ Download Android APK</a>'}
          <button type="button" class="install-modal-btn" id="im-copy-btn">Copy Link</button>
          <button type="button" class="install-modal-btn" id="im-close-btn">${n?"ठीक है":"Got It"}</button>
        </div>
      </div>
    `,document.body.appendChild(l);const c=()=>l.remove();l.addEventListener("click",d=>{d.target===l&&c()}),l.querySelector("#im-close-btn").addEventListener("click",c),l.querySelector("#im-copy-btn").addEventListener("click",()=>{const d=l.querySelector("#im-copy-btn"),h=window.location.href;navigator.clipboard?.writeText?navigator.clipboard.writeText(h).then(()=>{d.textContent="Copied ✓"}).catch(()=>{}):window.prompt(n?"लिंक कॉपी करें:":"Copy link:",h)})}saveDriveProgress(){if(this.isCityMode()&&this.cityPhysics){const i=this.cityPhysics.distanceM/1e3,n=Math.max(0,i-this.lastSavedDistanceKm);this.lastSavedDistanceKm=i,this.saveManager.recordDriveStats(this.currentHighwayId,n,this.cityPhysics.peakSpeedKmh,this.nearMissStreak,0);return}if(!this.physics)return;const e=this.physics.distanceM/1e3,t=Math.max(0,e-this.lastSavedDistanceKm);this.lastSavedDistanceKm=e,this.saveManager.recordDriveStats(this.currentHighwayId,t,this.physics.peakSpeedKmh,this.nearMissStreak,this.physics.bestJumpDistanceM)}sampleInput(){const e=this.touchControls.state;let t=0,i=0,n=0,s=!1,a=!1;const o=navigator.getGamepads?navigator.getGamepads():[],l=o&&o[0];l&&(n=Math.abs(l.axes[0]??0)>.12?l.axes[0]:0,t=l.buttons[7]?.value??0,i=l.buttons[6]?.value??0,s=!!l.buttons[0]?.pressed,a=!!l.buttons[1]?.pressed);const c=this.keys.has("KeyS")||this.keys.has("ArrowDown")||e.brake||i>.1,d=this.keys.has("KeyW")||this.keys.has("ArrowUp")||e.gas||t>.1,h=this.keys.has("KeyA")||this.keys.has("ArrowLeft")||e.left,f=(this.keys.has("KeyD")||this.keys.has("ArrowRight")||e.right?1:0)-(h?1:0),g=e.steeringMode==="wheel"?e.wheelSteer:e.steeringMode==="tilt"?e.tiltSteer:0,y=f!==0?f:Math.abs(n)>.05?n:g;this.input.throttle=Math.max(d?1:0,t),this.input.brake=Math.max(c?1:0,i),this.input.steer=oe.clamp(y,-1,1),this.input.handbrake=this.keys.has("Space")||e.drift||a,this.input.nitro=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||e.nitro||s,this.input.lookBack=this.keys.has("KeyB"),this.input.shiftUpPressed=this.shiftUpQueue,this.input.shiftDownPressed=this.shiftDownQueue,this.shiftUpQueue=!1,this.shiftDownQueue=!1}loop=e=>{this.rafId=requestAnimationFrame(this.loop);const t=Math.min(.05,Math.max(1e-4,(e-this.lastFrameTime)/1e3));if(this.lastFrameTime=e,this.totalTimeSec+=t,this.fpsFrames++,this.fpsClock+=t,this.fpsClock>=.45&&(this.currentFps=Math.round(this.fpsFrames/this.fpsClock),this.fpsFrames=0,this.fpsClock=0),this.envLoader.updateTime(this.totalTimeSec),this.mode==="garage"){this.garageScene.update(t),this.audio.update(0,0,8e3,0,!1,!1,!1,999,!1),this.fxPass.uniforms.uSpeedNorm.value=0,this.fxPass.uniforms.uNitro.value=0,this.fxPass.uniforms.uWhiteFlash.value=0,this.renderActiveFrame();return}if(this.mode==="paused"||this.mode==="finished"||this.mode==="wrecked"){if(this.mode==="wrecked"&&this.vehicleRig&&Math.random()<.6){const _=this.isCityMode()?this.cityPhysics.worldQuat:this.physics.worldQuat,M=this.isCityMode()?this.cityPhysics.worldPos:this.physics.worldPos;this.tmpVecA.set(0,.72,-this.currentCarSpec.dimensions.length*.35).applyQuaternion(_).add(M),this.particles.emitSmoke(this.tmpVecA,1.3),this.particles.update(t)}this.audio.update(0,0,8e3,0,!1,!1,!1,999,!1),this.renderActiveFrame();return}if(this.hitStopTimer>0){this.hitStopTimer-=t,this.renderActiveFrame();return}if(this.sampleInput(),this.cameraRig.forceLookBack=this.input.lookBack||this.hudLookBack,this.isCityMode()&&this.cityWorld&&this.cityTraffic){this.stepCityFrame(t);return}const i=this.saveManager.get().language;if(this.mode==="countdown"){this.countdownTimer-=t;const _=this.countdownTimer>1.7?3:this.countdownTimer>.85?2:this.countdownTimer>0?1:0;_<this.lastCountdownBeep&&_>=1&&(this.lastCountdownBeep=_,this.audio.playCountdownBeep(!1)),_===0?(this.lastCountdownBeep=0,this.audio.playCountdownBeep(!0),this.countdownVal=0,this.goBannerTimer=.85,this.mode="driving",!this.perfectStartChecked&&this.input.throttle>.5&&(this.perfectStartChecked=!0,this.physics.speedForward=24,this.physics.boostPadTimer=.8,this.audio.playBoostPad(),this.showAlert(Ve(i,"perfectStart"),"green",1.6))):this.countdownVal=_}else this.goBannerTimer>0?(this.goBannerTimer-=t,this.countdownVal=this.goBannerTimer>0?0:-1):this.countdownVal=-1;if(this.mode==="driving"){if(this.elapsedDriveSec+=t,this.audio.tickMusic(t,!0,this.physics.nitroActive),this.playMode==="time_attack"&&(this.timeRemainingSec-=t,this.timeRemainingSec<=0)){this.handleWrecked(Ve(i,"timeUp"),Ve(i,"timeUp"));return}if(this.playMode==="knockout"&&(this.knockoutTimerSec-=t,this.knockoutTimerSec<=0)){this.knockoutTimerSec=15;const _=this.rivals.eliminateLowest(this.physics.s);if(_.target==="player"){this.handleWrecked(Ve(i,"knockoutOut"),Ve(i,"eliminated"));return}else _.target&&(this.showAlert(`${_.target.name} ${Ve(i,"eliminated")}`,"red",1.8),this.audio.playOvertake())}}this.saveTimer+=t,this.saveTimer>=5&&(this.saveTimer=0,this.saveDriveProgress());const n=Yi[this.currentWeather],s=pn[this.currentQuality],a=this.mode==="countdown";this.physics.slipstreaming=!a&&(this.playMode==="race"||this.playMode==="knockout")&&this.physics.getSpeedKmh()>130&&this.rivals.getDraftingTarget(this.physics.s,this.physics.lateral)!==null;const o=Math.floor(this.physics.s/ci);if(!a&&o>=10&&o%15===0&&o!==this.lastSpeedCamChunk&&this.physics.getSpeedKmh()>190){this.lastSpeedCamChunk=o;const _=Math.round(this.physics.getSpeedKmh());this.whiteFlash=.72,this.audio.playSpeedCam();const M=Math.round(_*.8);this.saveManager.addCredits(M),this.showAlert(`${Ve(i,"speedCam")} ${_} km/h +${M} CR`,"cyan",1.8)}this.pickups.update(t,this.physics.s,this.physics.lateral,this.physics.heightAboveRoad,this.streamer.spline,()=>{this.coinsCollected++,this.saveManager.addCredits(60),this.audio.playCoin(),this.buzz(25)},()=>{this.physics.boostPadTimer=1.15,this.physics.nitro=Math.min(1,this.physics.nitro+.35),this.audio.playBoostPad(),this.buzz([40,20,40]),this.showAlert(Ve(i,"boostPad"),"cyan",1.1)}),this.accumulator+=t;let l=0;for(;this.accumulator>=ns&&l<6;){if(this.physics.step(ns,this.input,this.streamer.spline,n.gripMultiplier,a),this.physics.shiftPopEvent&&this.audio.playShiftPop(),this.physics.justLandedIntensity>0){const _=this.physics.justLandedIntensity,M=this.physics.justLandedDistanceM;this.cameraRig.addShake(_*.55),this.audio.playCollision(_*.5),this.buzz(Math.round(40+_*60)),M>=8&&(this.lastJumpToastM=M,this.jumpToastTimer=2),_>.55&&(this.particles.emitSparks(this.physics.worldPos,new C(0,1,0),Math.round(_*14)),this.vehicleRig&&_>.85&&this.vehicleLoader.applyImpactDamage(this.vehicleRig,"front",(_-.75)*.32*this.physics.armorDamageMult))}a||this.collision.resolve(this.physics,this.streamer.spline,this.traffic,this.playMode==="race"||this.playMode==="knockout"?this.rivals:null,_=>{if(this.particles.emitSparks(_.worldPos,_.normal,Math.round(10+_.intensity*18)),this.cameraRig.addShake(_.intensity*.75),this.collisionFlash=Math.min(.9,.28+_.intensity*.62),this.audio.playCollision(_.intensity),this.buzz(Math.round(45+_.intensity*110)),this.nearMissStreak=0,this.vehicleRig&&_.intensity>.14&&(this.vehicleLoader.applyImpactDamage(this.vehicleRig,_.zone,_.intensity*this.physics.armorDamageMult),this.vehicleRig.damage.total>=1)){this.handleWrecked(_.type==="traffic"?"Severe traffic collision":_.type==="rival"?"High-speed racing crash":"Barrier impact");return}},_=>{this.nearMissCount++,this.nearMissStreak++;const M=Math.min(600,Math.round(_*.35*Math.min(4,this.nearMissStreak)));this.nearMissEarnedCr+=M,this.lastNearMissBonus=M,this.physics.nitro=Math.min(1,this.physics.nitro+.22),this.nearMissTimer=1.8,this.nearMissDecayTimer=6.5,this.audio.playNearMissChime(this.nearMissStreak),this.buzz(28)},(_,M)=>{this.takedowns++,this.hitStopTimer=.065,this.physics.nitro=Math.min(1,this.physics.nitro+.45),this.particles.emitSparks(M,new C(0,1,0),28),this.audio.playTakedown(),this.buzz([90,30,120]),this.showAlert(`${Ve(i,"takedown")} ${_}! +500 CR`,"gold",2)}),this.accumulator-=ns,l++}this.playMode!=="freeroam"&&this.mode==="driving"&&this.physics.s>=this.raceFinishS&&this.handleRaceFinish(),this.nearMissTimer=Math.max(0,this.nearMissTimer-t),this.nearMissDecayTimer=Math.max(0,this.nearMissDecayTimer-t),this.nearMissDecayTimer<=0&&(this.nearMissStreak=0),this.jumpToastTimer=Math.max(0,this.jumpToastTimer-t),this.alertTimer=Math.max(0,this.alertTimer-t),this.collisionFlash=Math.max(0,this.collisionFlash-t*2.8),this.whiteFlash=Math.max(0,this.whiteFlash-t*3.2),this.streamer.update(this.physics.s,this.physics.worldPos,s.viewChunksAhead,s.viewChunksBehind),this.traffic.update(t,this.physics.s,this.streamer.spline,n.isNight),(this.playMode==="race"||this.playMode==="knockout")&&this.rivals.update(t,this.physics.s,this.raceFinishS,this.elapsedDriveSec,this.streamer.spline,this.traffic.pool,this.mode==="driving"),this.syncVehicleVisuals(t,n.isNight,n.isWet,n.isSnow),this.envLoader.getSkyMesh().position.copy(this.physics.worldPos);const c=oe.degToRad(n.sunElevation),d=oe.degToRad(n.sunAzimuth);this.sunLight.position.set(this.physics.worldPos.x+Math.cos(c)*Math.sin(d)*70,this.physics.worldPos.y+Math.sin(c)*70,this.physics.worldPos.z-Math.cos(c)*Math.cos(d)*70),this.sunLight.target.position.copy(this.physics.worldPos);const h=this.physics.currentFrame.inTunnel;this.tunnelAmbientBoost=oe.lerp(this.tunnelAmbientBoost,h?1:0,Math.min(1,t*3.5)),this.renderer.toneMappingExposure=n.exposure+this.tunnelAmbientBoost*.24,this.ambientLight.intensity=n.ambientIntensity+this.tunnelAmbientBoost*.45,this.particles.update(t),this.weatherEffects.updateRain(t,this.physics.worldPos,this.physics.speedForward,h),this.weatherEffects.updateSpeedLines(this.physics.getSpeedKmh(),this.physics.nitroActive||this.physics.slipstreaming,this.totalTimeSec),this.fxPass.uniforms.uSpeedNorm.value=oe.clamp(this.physics.getSpeedKmh()/380,0,1),this.fxPass.uniforms.uNitro.value=this.physics.nitroActive?1:0,this.fxPass.uniforms.uWhiteFlash.value=this.whiteFlash,this.cameraRig.update(t,this.camera,this.physics,this.vehicleRig);const u=this.traffic.getClosestPassingDistance(this.physics);this.audio.update(this.physics.getSpeedKmh(),this.physics.rpm,this.physics.spec.maxRpm,this.physics.throttle,this.physics.drifting,this.physics.nitroActive,h,u,!0);const f=Ri[this.currentHighwayId],g=kr(this.currentLevel),y=this.playMode==="race"||this.playMode==="knockout"?this.rivals.getPlayerPosition(this.physics.s,Ki,this.raceFinishS):{position:1,total:1,leaderGapM:0,dots:[]};(this.playMode==="race"||this.playMode==="knockout")&&this.mode==="driving"&&(y.position<this.prevRank&&(this.audio.playOvertake(),this.showAlert(`${Ve(i,"overtake")} → P${y.position}`,"green",1.1)),this.prevRank=y.position);const m=Math.round((this.vehicleRig?.damage.total??0)*100),p={speedKmh:this.physics.getSpeedKmh(),rpm:this.physics.rpm,redlineRpm:this.physics.spec.redlineRpm,maxRpm:this.physics.spec.maxRpm,gear:this.physics.gear,throttle:this.physics.throttle,brake:this.physics.brake,steerAngle:this.physics.visualSteerAngle,nitro:this.physics.nitro,nitroActive:this.physics.nitroActive,drifting:this.physics.drifting,slipstreaming:this.physics.slipstreaming,slipAngle:this.physics.slipAngle,airborne:this.physics.airborne,airHeightM:this.physics.heightAboveRoad,lastJumpM:this.lastJumpToastM,jumpToastTimer:this.jumpToastTimer,alertText:this.alertText,alertKind:this.alertKind,alertTimer:this.alertTimer,inTunnel:h,headlightsOn:this.headlightsOn,distanceKm:Math.max(0,(this.physics.s-Ki)/1e3),elapsedSeconds:this.elapsedDriveSec,timeRemainingSec:this.timeRemainingSec,knockoutTimerSec:this.knockoutTimerSec,peakSpeedKmh:this.physics.peakSpeedKmh,nearMissCount:this.nearMissCount,nearMissStreak:this.nearMissStreak,nearMissTimer:this.nearMissTimer,lastNearMissBonus:this.lastNearMissBonus,takedowns:this.takedowns,coinsCollected:this.coinsCollected,manualMode:this.physics.manualMode,fps:this.currentFps,damagePct:m,healthPct:Math.max(0,100-m),collisionFlash:this.collisionFlash,cameraMode:this.cameraRig.mode,highwayName:f.shortName,highwayRegion:f.regionLabel,carName:this.currentCarSpec.name,playMode:this.playMode,levelNumber:this.currentLevel,levelName:g.name,raceDistanceKm:Math.max(.1,(this.raceFinishS-Ki)/1e3),racePosition:y.position,totalRacers:y.total,leaderGapM:y.leaderGapM,raceDots:y.dots,countdownVal:this.countdownVal,perfectStartWindow:this.countdownVal===0,credits:this.saveManager.get().credits,weatherLabel:n.label,musicEnabled:this.saveManager.get().musicEnabled,language:i};this.hud.update(p),this.vehicleRig&&this.vehicleRig.damage.total>.42&&Math.random()<.38&&(this.tmpVecA.set(0,.72,-this.currentCarSpec.dimensions.length*.38).applyQuaternion(this.physics.worldQuat).add(this.physics.worldPos),this.particles.emitSmoke(this.tmpVecA,this.vehicleRig.damage.total>.72?1.15:.75)),this.renderActiveFrame()};syncVehicleVisuals(e,t,i,n){const s=this.vehicleRig,a=this.physics;s.root.position.copy(a.worldPos),s.root.quaternion.copy(a.worldQuat),s.bodyGroup.quaternion.copy(a.getBodyLocalQuat()),s.wheelPivots.fl.rotation.y=a.visualSteerAngle,s.wheelPivots.fr.rotation.y=a.visualSteerAngle,s.wheelSpinners.fl.rotation.x=-a.wheelSpinAngle,s.wheelSpinners.fr.rotation.x=-a.wheelSpinAngle,s.wheelSpinners.rl.rotation.x=-a.wheelSpinAngle,s.wheelSpinners.rr.rotation.x=-a.wheelSpinAngle,s.steeringWheel.rotation.z=a.visualSteerAngle*2.4;const o=this.cameraRig.mode==="cockpit"&&!this.cameraRig.forceLookBack;for(const h of s.exteriorCabinMeshes)h.visible=!o;for(const h of s.brakeDiscMaterials)h.emissiveIntensity=a.brakeTemp*1.65;this.vehicleLoader.setLightsState(s,this.headlightsOn,a.brake>.1||this.input.handbrake,t||a.currentFrame.inTunnel);for(const h of s.nitroFlames)if(h.visible=a.nitroActive,a.nitroActive){const u=.78+Math.random()*.45;h.scale.set(.95,.95,u),h.material.opacity=.72,h.getWorldPosition(this.tmpVecA),this.particles.emitNitroFlame(this.tmpVecA,a.spec.isElectric)}const l=a.spec.trackWidth*.5+.08,c=a.spec.wheelbase*.5;this.tmpVecA.set(-l,.06,c).applyQuaternion(a.worldQuat).add(a.worldPos),this.tmpVecB.set(l,.06,c).applyQuaternion(a.worldQuat).add(a.worldPos),this.tmpVecC.set(1,0,0).applyQuaternion(a.worldQuat);const d=!a.airborne&&(a.drifting||a.brake>.75&&a.getSpeedKmh()>80);this.skidMarks.emit(this.tmpVecA,this.tmpVecB,this.tmpVecC,d),d&&!i&&!n&&(this.particles.emitSmoke(this.tmpVecA,1),this.particles.emitSmoke(this.tmpVecB,1)),!a.airborne&&(i||n)&&a.getSpeedKmh()>60&&!a.currentFrame.inTunnel&&(this.particles.emitSpray(this.tmpVecA,n?1.4:1),this.particles.emitSpray(this.tmpVecB,n?1.4:1)),this.dashUpdateTimer+=e,this.dashUpdateTimer>=.065&&(this.dashUpdateTimer=0,this.vehicleLoader.updateDashDisplay(s,a.getSpeedKmh(),a.gear,a.rpm/Math.max(1e3,a.spec.maxRpm)))}renderActiveFrame(){const e=pn[this.currentQuality];this.bloomPass.enabled=e.bloom,this.composer.render()}stepCityFrame(e){const t=this.cityWorld,i=this.cityTraffic,n=this.cityPhysics,s=Yi[this.currentWeather],a=this.saveManager.get().language,o=t.cityId==="jaipur_city";this.elapsedDriveSec+=e,this.audio.tickMusic(e,!0,n.nitroActive),this.saveTimer+=e,this.saveTimer>=5&&(this.saveTimer=0,this.saveDriveProgress());const l=(S,b,w,P)=>{if(this.particles.emitSparks(S,b,Math.round(8+w*14)),this.cameraRig.addShake(w*.65),this.collisionFlash=Math.min(.85,.22+w*.55),this.audio.playCollision(w),this.buzz(Math.round(40+w*90)),this.nearMissStreak=0,this.vehicleRig&&w>.16){const k=1-(this.saveManager.getCarUpgrades(this.currentCarSpec.id).armor-1)*.12;this.vehicleLoader.applyImpactDamage(this.vehicleRig,"front",w*.65*k),this.vehicleRig.damage.total>=1&&this.handleWrecked(P)}};this.accumulator+=e;let c=0;for(;this.accumulator>=ns&&c<6;)n.step(ns,this.input,t,s.gripMultiplier,S=>{l(S.worldPos,S.normal,S.intensity,"City building collision")}),this.accumulator-=ns,c++;t.update(e),i.update(e,t),this.cityNearMissCooldown=Math.max(0,this.cityNearMissCooldown-e);const d=i.resolvePlayerCollision(n.x,n.z,n.speed);if(d.hit)n.x+=d.pushX,n.z+=d.pushZ,n.speed*=.55,n.syncTransform(),l(new C(n.x,n.y+.6,n.z),new C(0,1,0),d.intensity,"City traffic crash");else if(d.nearMiss&&this.cityNearMissCooldown<=0){this.cityNearMissCooldown=1.2,this.nearMissCount++,this.nearMissStreak++;const S=Math.min(450,90*Math.min(4,this.nearMissStreak));this.nearMissEarnedCr+=S,this.lastNearMissBonus=S,this.saveManager.addCredits(S),n.nitro=Math.min(1,n.nitro+.22),this.nearMissTimer=1.6,this.nearMissDecayTimer=6,this.audio.playNearMissChime(this.nearMissStreak),this.buzz(26)}this.nearMissTimer=Math.max(0,this.nearMissTimer-e),this.nearMissDecayTimer=Math.max(0,this.nearMissDecayTimer-e),this.nearMissDecayTimer<=0&&(this.nearMissStreak=0),this.alertTimer=Math.max(0,this.alertTimer-e),this.collisionFlash=Math.max(0,this.collisionFlash-e*2.8),this.whiteFlash=Math.max(0,this.whiteFlash-e*3.2);const h=this.vehicleRig;if(h){h.root.position.copy(n.worldPos),h.root.quaternion.copy(n.worldQuat),h.bodyGroup.rotation.set(n.bodyPitch,0,n.bodyRoll),h.wheelPivots.fl.rotation.y=n.steerAngle,h.wheelPivots.fr.rotation.y=n.steerAngle,h.wheelSpinners.fl.rotation.x=-n.wheelSpin,h.wheelSpinners.fr.rotation.x=-n.wheelSpin,h.wheelSpinners.rl.rotation.x=-n.wheelSpin,h.wheelSpinners.rr.rotation.x=-n.wheelSpin,h.steeringWheel.rotation.z=n.steerAngle*2.4;const S=this.cameraRig.mode==="cockpit"&&!this.cameraRig.forceLookBack;for(const k of h.exteriorCabinMeshes)k.visible=!S;this.vehicleLoader.setLightsState(h,this.headlightsOn,this.input.brake>.1||this.input.handbrake||n.gear===-1,s.isNight);for(const k of h.nitroFlames)k.visible=n.nitroActive,n.nitroActive&&(k.scale.set(.95,.95,.8+Math.random()*.4),k.getWorldPosition(this.tmpVecA),this.particles.emitNitroFlame(this.tmpVecA,n.spec.isElectric));const b=n.spec.trackWidth*.5+.08,w=n.spec.wheelbase*.5;this.tmpVecA.set(-b,.06,w).applyQuaternion(n.worldQuat).add(n.worldPos),this.tmpVecB.set(b,.06,w).applyQuaternion(n.worldQuat).add(n.worldPos),this.tmpVecC.set(1,0,0).applyQuaternion(n.worldQuat);const P=!n.airborne&&(n.drifting||this.input.brake>.7&&n.getSpeedKmh()>65);this.skidMarks.emit(this.tmpVecA,this.tmpVecB,this.tmpVecC,P),P&&!s.isWet&&!s.isSnow&&(this.particles.emitSmoke(this.tmpVecA,.9),this.particles.emitSmoke(this.tmpVecB,.9)),!n.airborne&&(s.isWet||s.isSnow)&&n.getSpeedKmh()>50&&(this.particles.emitSpray(this.tmpVecA,s.isSnow?1.3:.9),this.particles.emitSpray(this.tmpVecB,s.isSnow?1.3:.9)),h.damage.total>.42&&Math.random()<.35&&(this.tmpVecA.set(0,.72,-this.currentCarSpec.dimensions.length*.38).applyQuaternion(n.worldQuat).add(n.worldPos),this.particles.emitSmoke(this.tmpVecA,h.damage.total>.72?1.15:.75)),this.dashUpdateTimer+=e,this.dashUpdateTimer>=.065&&(this.dashUpdateTimer=0,this.vehicleLoader.updateDashDisplay(h,n.getSpeedKmh(),n.gear,n.rpm/Math.max(1e3,n.spec.maxRpm)))}const u=this.cameraRig.mode,f=this.cameraRig.forceLookBack,g=f?-1:1,y=-Math.sin(n.yaw)*g,m=-Math.cos(n.yaw)*g,p=oe.clamp(n.getSpeedKmh()/220,0,1);if(u==="bumper"&&!f)this.tmpVecA.set(n.x+y*1.4,n.y+1.05,n.z+m*1.4),this.tmpVecB.set(n.x+y*22,n.y+.95,n.z+m*22),this.cityCamPos.copy(this.tmpVecA),this.cityCamLook.copy(this.tmpVecB);else if(u==="cockpit"&&!f)this.tmpVecA.set(n.x-Math.sin(n.yaw)*.12-Math.cos(n.yaw)*.25,n.y+1.18,n.z-Math.cos(n.yaw)*.12+Math.sin(n.yaw)*.25),this.tmpVecB.set(n.x+y*26,n.y+1.08,n.z+m*26),this.cityCamPos.copy(this.tmpVecA),this.cityCamLook.copy(this.tmpVecB);else{const S=u==="chase_far"?10.6:7.8,b=u==="chase_far"?4.4:3;this.tmpVecA.set(n.x-y*(S+p*1.2),n.y+b+(n.airborne?.5:0),n.z-m*(S+p*1.2)),this.tmpVecB.set(n.x+y*12,n.y+1.25,n.z+m*12),this.cityCamPos.lerp(this.tmpVecA,Math.min(1,e*(f?24:9.5))),this.cityCamLook.lerp(this.tmpVecB,Math.min(1,e*(f?28:12)))}this.camera.position.copy(this.cityCamPos),this.camera.lookAt(this.cityCamLook),this.camera.fov=oe.lerp(this.camera.fov,60+p*14+(n.nitroActive?7:0),Math.min(1,e*8)),this.camera.updateProjectionMatrix(),this.envLoader.getSkyMesh().position.copy(n.worldPos);const _=oe.degToRad(s.sunElevation),M=oe.degToRad(s.sunAzimuth);this.sunLight.position.set(n.x+Math.cos(_)*Math.sin(M)*70,n.y+Math.sin(_)*70,n.z-Math.cos(_)*Math.cos(M)*70),this.sunLight.target.position.copy(n.worldPos),this.particles.update(e),this.weatherEffects.updateRain(e,n.worldPos,Math.abs(n.speed),!1),this.weatherEffects.updateSpeedLines(n.getSpeedKmh(),n.nitroActive,this.totalTimeSec),this.fxPass.uniforms.uSpeedNorm.value=oe.clamp(n.getSpeedKmh()/340,0,1),this.fxPass.uniforms.uNitro.value=n.nitroActive?1:0,this.fxPass.uniforms.uWhiteFlash.value=this.whiteFlash;const v=i.getClosestDistance(n.x,n.z);this.audio.update(n.getSpeedKmh(),n.rpm,n.spec.maxRpm,this.input.throttle,n.drifting,n.nitroActive,!1,v,!0);const x=Math.round((this.vehicleRig?.damage.total??0)*100),E=t.getZoneAt(n.x,n.z),R=t.getNearestSignalState(n.x,n.z,n.yaw);this.hud.update({speedKmh:n.getSpeedKmh(),rpm:n.rpm,redlineRpm:n.spec.redlineRpm,maxRpm:n.spec.maxRpm,gear:n.gear,throttle:this.input.throttle,brake:this.input.brake,steerAngle:n.steerAngle,nitro:n.nitro,nitroActive:n.nitroActive,drifting:n.drifting,slipstreaming:!1,slipAngle:0,airborne:n.airborne,airHeightM:n.y,lastJumpM:0,jumpToastTimer:0,alertText:this.alertText,alertKind:this.alertKind,alertTimer:this.alertTimer,inTunnel:!1,headlightsOn:this.headlightsOn,distanceKm:n.distanceM/1e3,elapsedSeconds:this.elapsedDriveSec,timeRemainingSec:0,knockoutTimerSec:0,peakSpeedKmh:n.peakSpeedKmh,nearMissCount:this.nearMissCount,nearMissStreak:this.nearMissStreak,nearMissTimer:this.nearMissTimer,lastNearMissBonus:this.lastNearMissBonus,takedowns:0,coinsCollected:0,manualMode:!1,fps:this.currentFps,damagePct:x,healthPct:Math.max(0,100-x),collisionFlash:this.collisionFlash,cameraMode:this.cameraRig.mode,highwayName:o?"JAIPUR CITY":"TOKYO CITY",highwayRegion:o?"PINK CITY":"SHIBUYA",carName:this.currentCarSpec.name,playMode:this.playMode,levelNumber:0,levelName:E,raceDistanceKm:1,racePosition:1,totalRacers:1,leaderGapM:0,raceDots:[],countdownVal:-1,perfectStartWindow:!1,credits:this.saveManager.get().credits,weatherLabel:s.label,musicEnabled:this.saveManager.get().musicEnabled,language:a,cityZone:E,signalState:R}),this.hud.drawCityMinimap(t,n,i),this.renderActiveFrame()}bindEvents(){window.addEventListener("resize",()=>{const e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.composer.setSize(e,t),this.bloomPass.setSize(e,t),this.weatherEffects.resizeSpeedCanvas()}),window.addEventListener("keydown",e=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault(),this.keys.add(e.code),!e.repeat&&(e.code==="KeyC"&&(this.mode==="driving"||this.mode==="countdown")?this.cameraRig.cycleMode():e.code==="KeyH"&&this.mode==="driving"?this.honkHorn():e.code==="KeyL"&&this.mode==="driving"?this.headlightsOn=!this.headlightsOn:e.code==="KeyM"&&this.mode==="driving"?this.toggleMusic():e.code==="KeyR"&&(this.mode==="driving"||this.mode==="wrecked")?this.startSession(this.playMode):e.code==="KeyE"&&this.mode==="driving"?this.shiftUpQueue=!0:e.code==="KeyQ"&&this.mode==="driving"?this.shiftDownQueue=!0:(e.code==="Escape"||e.code==="KeyP")&&(this.mode==="driving"||this.mode==="countdown"||this.mode==="paused")&&this.togglePause())}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("beforeunload",()=>this.saveDriveProgress()),window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),this.deferredInstallPrompt=e}),window.addEventListener("appinstalled",()=>{this.deferredInstallPrompt=null,this.garageUI.hideInstallButton()})}dispose(){cancelAnimationFrame(this.rafId),this.saveDriveProgress(),this.disposeCityWorld(),this.cityTextures?.dispose(),this.streamer.dispose(),this.traffic.dispose(),this.rivals.dispose(),this.pickups.dispose(),this.vehicleLoader.disposeRig(this.vehicleRig),this.envLoader.dispose(),this.textures.dispose(),this.particles.dispose(),this.skidMarks.dispose(),this.weatherEffects.dispose(),this.garageScene.dispose(),this.audio.dispose(),this.renderer.dispose()}}document.addEventListener("contextmenu",r=>r.preventDefault());document.addEventListener("selectstart",r=>{const e=r.target?.tagName;e!=="INPUT"&&e!=="TEXTAREA"&&r.preventDefault()});window.addEventListener("beforeinstallprompt",r=>{r.preventDefault(),window.__SHUTO_DEFERRED_PROMPT=r});"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});const H_=new z_;H_.init().catch(r=>{console.error("[ShutoHorizon] Initialization failed:",r)});
