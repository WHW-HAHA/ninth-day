(()=>{var _s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},H0=0,Dc=1,G0=2;var Hs=1,V0=2,Hr=3,bs=0,Tn=1,Qt=2,ni=0,Ms=1,ii=2,Nc=3,Uc=4,kl=5;var ns=100,W0=101,q0=102,X0=103,Y0=104,j0=200,Ya=201,Z0=202,$0=203,Fc=204,zc=205,K0=206,J0=207,Q0=208,eu=209,tu=210,nu=211,iu=212,su=213,ru=214,nl=0,il=1,sl=2,Tr=3,rl=4,al=5,ol=6,ll=7,Dl=0,au=1,ou=2,Ni=0,Oc=1,Bc=2,Hc=3,Gc=4,Vc=5,Wc=6,qc=7;var Xc=300,Gs=301,Gr=302,Nl=303,Ul=304,Ar=1e3,Ci=1001,cl=1002,Dt=1003,lu=1004;var ja=1005;var Nt=1006,Vr=1007;var Hn=1008;var on=1009,Yc=1010,jc=1011,Ss=1012,Fl=1013,Pn=1014,Gn=1015,Vt=1016,zl=1017,Ol=1018,Vs=1020,Zc=35902,$c=35899,Kc=1021,Jc=1022,en=1023,Ji=1026,is=1027,Qc=1028,Wr=1029,si=1030,Bl=1031;var Ws=1033,Za=33776,$a=33777,Ka=33778,Ja=33779,Hl=35840,Gl=35841,Vl=35842,Wl=35843,ql=36196,Xl=37492,Yl=37496,jl=37488,Zl=37489,Qa=37490,$l=37491,Kl=37808,Jl=37809,Ql=37810,e1=37811,t1=37812,n1=37813,i1=37814,s1=37815,r1=37816,a1=37817,o1=37818,l1=37819,c1=37820,h1=37821,u1=36492,d1=36494,f1=36495,p1=36283,m1=36284,eo=36285,g1=36286;var ya=2300,hl=2301,el=2302,Ec=2303,Tc=2400,Ac=2401,Rc=2402;var cu=3200;var to=0,hu=1,ss="",Fn="srgb",ba="srgb-linear",Ma="linear",Mt="srgb";var tl=7680;var uu=519,du=512,fu=513,pu=514,eh=515,mu=516,gu=517,th=518,nh=519,ih=35044,sh=35048;var no="300 es",Kn=2e3,Rr=2001;function Hf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xu(){let i=Sa("canvas");return i.style.display="block",i}var l0={},Cr=null;function wa(...i){let e="THREE."+i.shift();Cr?Cr("log",e,...i):console.log(e,...i)}function vu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=vu(i);let e="THREE."+i.shift();if(Cr)Cr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=vu(i);let e="THREE."+i.shift();if(Cr)Cr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xa(...i){let e=i.join(" ");e in l0||(l0[e]=!0,Ge(...i))}function _u(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yu={[nl]:nl,[sl]:ol,[rl]:rl,[Tr]:al,[il]:il,[ol]:sl,[ll]:ll,[al]:Tr},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],c0=1234567,va=Math.PI/180,Pr=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function rh(i,e){return(i%e+e)%e}function Vf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Wf(i,e,t){return i!==e?(t-i)/(e-i):0}function _a(i,e,t){return(1-t)*i+t*e}function qf(i,e,t,n){return _a(i,e,1-Math.exp(-t*n))}function Xf(i,e=1){return e-Math.abs(rh(i,e*2)-e)}function Yf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $f(i,e){return i+Math.random()*(e-i)}function Kf(i){return i*(.5-Math.random())}function Jf(i){i!==void 0&&(c0=i);let e=c0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qf(i){return i*va}function e2(i){return i*Pr}function t2(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function n2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ah(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function i2(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),m=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*m,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*m,o*c);break;case"ZXZ":i.set(l*m,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*f,o*h,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function x1(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function oh(i,e){if(e.constructor===Float32Array)return i;let t=x1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function lh(i,e){if(e.constructor===Float32Array)return i;let t=x1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ch={DEG2RAD:va,RAD2DEG:Pr,generateUUID:ws,clamp:at,euclideanModulo:rh,mapLinear:Vf,inverseLerp:Wf,lerp:_a,damp:qf,pingpong:Xf,smoothstep:Yf,smootherstep:jf,randInt:Zf,randFloat:$f,randFloatSpread:Kf,seededRandom:Jf,degToRad:Qf,radToDeg:e2,isPowerOfTwo:t2,ceilPowerOfTwo:n2,floorPowerOfTwo:ah,setQuaternionFromProperEuler:i2,normalize:lh,denormalize:oh},ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],d=r[a+0],f=r[a+1],x=r[a+2],v=r[a+3];if(m!==v||l!==d||c!==f||h!==x){let p=l*d+c*f+h*x+m*v;p<0&&(d=-d,f=-f,x=-x,v=-v,p=-p);let u=1-o;if(p<.9995){let _=Math.acos(p),E=Math.sin(_);u=Math.sin(u*_)/E,o=Math.sin(o*_)/E,l=l*u+d*o,c=c*u+f*o,h=h*u+x*o,m=m*u+v*o}else{l=l*u+d*o,c=c*u+f*o,h=h*u+x*o,m=m*u+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=_,c*=_,h*=_,m*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+h*m+l*f-c*d,e[t+1]=l*x+h*d+c*m-o*f,e[t+2]=c*x+h*f+o*d-l*m,e[t+3]=h*x-o*m-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*m+c*f*x,this._y=c*f*m-d*h*x,this._z=c*h*x+d*f*m,this._w=c*h*m-d*f*x;break;case"YXZ":this._x=d*h*m+c*f*x,this._y=c*f*m-d*h*x,this._z=c*h*x-d*f*m,this._w=c*h*m+d*f*x;break;case"ZXY":this._x=d*h*m-c*f*x,this._y=c*f*m+d*h*x,this._z=c*h*x+d*f*m,this._w=c*h*m-d*f*x;break;case"ZYX":this._x=d*h*m-c*f*x,this._y=c*f*m+d*h*x,this._z=c*h*x-d*f*m,this._w=c*h*m+d*f*x;break;case"YZX":this._x=d*h*m+c*f*x,this._y=c*f*m+d*h*x,this._z=c*h*x-d*f*m,this._w=c*h*m-d*f*x;break;case"XZY":this._x=d*h*m-c*f*x,this._y=c*f*m-d*h*x,this._z=c*h*x+d*f*m,this._w=c*h*m+d*f*x;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],m=t[10],d=n+o+m;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(h0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(h0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ic.copy(this).projectOnVector(e),this.sub(ic)}reflect(e){return this.sub(ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new F,h0=new gn,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],d=n[2],f=n[5],x=n[8],v=s[0],p=s[3],u=s[6],_=s[1],E=s[4],M=s[7],w=s[2],T=s[5],g=s[8];return r[0]=a*v+o*_+l*w,r[3]=a*p+o*E+l*T,r[6]=a*u+o*M+l*g,r[1]=c*v+h*_+m*w,r[4]=c*p+h*E+m*T,r[7]=c*u+h*M+m*g,r[2]=d*v+f*_+x*w,r[5]=d*p+f*E+x*T,r[8]=d*u+f*M+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=t*m+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=m*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return xa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sc.makeScale(e,t)),this}rotate(e){return xa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sc.makeRotation(-e)),this}translate(e,t){return xa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sc=new je,u0=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),d0=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function s2(){let i={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ba]:{primaries:e,whitePoint:n,transfer:Ma,toXYZ:u0,fromXYZ:d0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:u0,fromXYZ:d0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var ft=s2();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,ul=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=Sa("canvas")),lr.width=e.width,lr.height=e.height;let s=lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},r2=0,Ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rc(s[a].image)):r.push(rc(s[a]))}else r=rc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var a2=0,ac=new F,En=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=Nt,a=Hn,o=en,l=on,c=i.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a2++}),this.uuid=ws(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ar:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ar:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Xc;En.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],m=l[8],d=l[1],f=l[5],x=l[9],v=l[2],p=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(m-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+v)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(f+1)/2,w=(u+1)/2,T=(h+d)/4,g=(m+v)/4,y=(x+p)/4;return E>M&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=g/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=y/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-x)*(p-x)+(m-v)*(m-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-x)/_,this.y=(m-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ea=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fs=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ht=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,m,d,f,x,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,m,d,f,x,v,p)}set(e,t,n,s,r,a,o,l,c,h,m,d,f,x,v,p){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=m,u[14]=d,u[3]=f,u[7]=x,u[11]=v,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*m,x=o*h,v=o*m;t[0]=l*h,t[4]=-l*m,t[8]=c,t[1]=f+x*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*m,x=c*h,v=c*m;t[0]=d+v*o,t[4]=x*o-f,t[8]=a*c,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*m,x=c*h,v=c*m;t[0]=d-v*o,t[4]=-a*m,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*m,x=o*h,v=o*m;t[0]=l*h,t[4]=x*c-f,t[8]=d*c+v,t[1]=l*m,t[5]=v*c+d,t[9]=f*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,x=o*l,v=o*c;t[0]=l*h,t[4]=v-d*m,t[8]=x*m+f,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*m+x,t[10]=d-v*m}else if(e.order==="XZY"){let d=a*l,f=a*c,x=o*l,v=o*c;t[0]=l*h,t[4]=-m,t[8]=c*h,t[1]=d*m+v,t[5]=a*h,t[9]=f*m-x,t[2]=x*m-f,t[6]=o*h,t[10]=v*m+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o2,e,l2)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ls.crossVectors(n,Nn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ls.crossVectors(n,Nn)),ls.normalize(),Ao.crossVectors(Nn,ls),s[0]=ls.x,s[4]=Ao.x,s[8]=Nn.x,s[1]=ls.y,s[5]=Ao.y,s[9]=Nn.y,s[2]=ls.z,s[6]=Ao.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],d=n[9],f=n[13],x=n[2],v=n[6],p=n[10],u=n[14],_=n[3],E=n[7],M=n[11],w=n[15],T=s[0],g=s[4],y=s[8],I=s[12],P=s[1],N=s[5],B=s[9],C=s[13],A=s[2],z=s[6],L=s[10],k=s[14],$=s[3],V=s[7],Z=s[11],ie=s[15];return r[0]=a*T+o*P+l*A+c*$,r[4]=a*g+o*N+l*z+c*V,r[8]=a*y+o*B+l*L+c*Z,r[12]=a*I+o*C+l*k+c*ie,r[1]=h*T+m*P+d*A+f*$,r[5]=h*g+m*N+d*z+f*V,r[9]=h*y+m*B+d*L+f*Z,r[13]=h*I+m*C+d*k+f*ie,r[2]=x*T+v*P+p*A+u*$,r[6]=x*g+v*N+p*z+u*V,r[10]=x*y+v*B+p*L+u*Z,r[14]=x*I+v*C+p*k+u*ie,r[3]=_*T+E*P+M*A+w*$,r[7]=_*g+E*N+M*z+w*V,r[11]=_*y+E*B+M*L+w*Z,r[15]=_*I+E*C+M*k+w*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],m=e[6],d=e[10],f=e[14],x=e[3],v=e[7],p=e[11],u=e[15],_=l*f-c*d,E=o*f-c*m,M=o*d-l*m,w=a*f-c*h,T=a*d-l*h,g=a*m-o*h;return t*(v*_-p*E+u*M)-n*(x*_-p*w+u*T)+s*(x*E-v*w+u*g)-r*(x*M-v*T+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=e[9],d=e[10],f=e[11],x=e[12],v=e[13],p=e[14],u=e[15],_=t*o-n*a,E=t*l-s*a,M=t*c-r*a,w=n*l-s*o,T=n*c-r*o,g=s*c-r*l,y=h*v-m*x,I=h*p-d*x,P=h*u-f*x,N=m*p-d*v,B=m*u-f*v,C=d*u-f*p,A=_*C-E*B+M*N+w*P-T*I+g*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/A;return e[0]=(o*C-l*B+c*N)*z,e[1]=(s*B-n*C-r*N)*z,e[2]=(v*g-p*T+u*w)*z,e[3]=(d*T-m*g-f*w)*z,e[4]=(l*P-a*C-c*I)*z,e[5]=(t*C-s*P+r*I)*z,e[6]=(p*M-x*g-u*E)*z,e[7]=(h*g-d*M+f*E)*z,e[8]=(a*B-o*P+c*y)*z,e[9]=(n*P-t*B-r*y)*z,e[10]=(x*T-v*M+u*_)*z,e[11]=(m*M-h*T-f*_)*z,e[12]=(o*I-a*N-l*y)*z,e[13]=(t*N-n*I+s*y)*z,e[14]=(v*E-x*w-p*_)*z,e[15]=(h*w-m*E+d*_)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,m=o+o,d=r*c,f=r*h,x=r*m,v=a*h,p=a*m,u=o*m,_=l*c,E=l*h,M=l*m,w=n.x,T=n.y,g=n.z;return s[0]=(1-(v+u))*w,s[1]=(f+M)*w,s[2]=(x-E)*w,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+u))*T,s[6]=(p+_)*T,s[7]=0,s[8]=(x+E)*g,s[9]=(p-_)*g,s[10]=(1-(d+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ui.copy(this);let c=1/a,h=1/o,m=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=m,ui.elements[9]*=m,ui.elements[10]*=m,t.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Kn,l=!1){let c=this.elements,h=2*r/(t-e),m=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===Kn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Rr)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=m,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Kn,l=!1){let c=this.elements,h=2/(t-e),m=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===Kn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===Rr)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=m,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new F,ui=new ht,o2=new F(0,0,0),l2=new F(1,1,1),ls=new F,Ao=new F,Nn=new F,f0=new ht,p0=new gn,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return f0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(f0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return p0.setFromEuler(this),this.setFromQuaternion(p0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},c2=0,m0=new F,hr=new gn,Wi=new ht,Ro=new F,ca=new F,h2=new F,u2=new gn,g0=new F(1,0,0),x0=new F(0,1,0),v0=new F(0,0,1),_0={type:"added"},d2={type:"removed"},ur={type:"childadded",child:null},oc={type:"childremoved",child:null},an=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Cn,n=new gn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new je}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(g0,e)}rotateY(e){return this.rotateOnAxis(x0,e)}rotateZ(e){return this.rotateOnAxis(v0,e)}translateOnAxis(e,t){return m0.copy(e).applyQuaternion(this.quaternion),this.position.add(m0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(g0,e)}translateY(e){return this.translateOnAxis(x0,e)}translateZ(e){return this.translateOnAxis(v0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ro.copy(e):Ro.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(ca,Ro,this.up):Wi.lookAt(Ro,ca,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Wi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_0),ur.child=e,this.dispatchEvent(ur),ur.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(d2),oc.child=e,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_0),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,h2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,u2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),m=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new F(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},f2={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),u=this._getHandJoint(c,v);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],d=h.position.distanceTo(m.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Co={h:0,s:0,l:0};function lc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=rh(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=lc(a,r,e+1/3),this.g=lc(a,r,e),this.b=lc(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fn){let n=bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return ft.workingToColorSpace(_n.copy(this),e),Math.round(at(_n.r*255,0,255))*65536+Math.round(at(_n.g*255,0,255))*256+Math.round(at(_n.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Fn){ft.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==Fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(Co);let n=_a(cs.h,Co.h,t),s=_a(cs.s,Co.s,t),r=_a(cs.l,Co.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Se;Se.NAMES=bu;var Aa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Qi=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new F,qi=new F,cc=new F,Xi=new F,dr=new F,fr=new F,y0=new F,hc=new F,uc=new F,dc=new F,fc=new vt,pc=new vt,mc=new vt,Zi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){di.subVectors(s,t),qi.subVectors(n,t),cc.subVectors(e,t);let a=di.dot(di),o=di.dot(qi),l=di.dot(cc),c=qi.dot(qi),h=qi.dot(cc),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let d=1/m,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return fc.setScalar(0),pc.setScalar(0),mc.setScalar(0),fc.fromBufferAttribute(e,t),pc.fromBufferAttribute(e,n),mc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fc,r.x),a.addScaledVector(pc,r.y),a.addScaledVector(mc,r.z),a}static isFrontFacing(e,t,n,s){return di.subVectors(n,t),qi.subVectors(e,t),di.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),di.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,n),fr.subVectors(r,n),hc.subVectors(e,n);let l=dr.dot(hc),c=fr.dot(hc);if(l<=0&&c<=0)return t.copy(n);uc.subVectors(e,s);let h=dr.dot(uc),m=fr.dot(uc);if(h>=0&&m<=h)return t.copy(s);let d=l*m-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(dr,a);dc.subVectors(e,r);let f=dr.dot(dc),x=fr.dot(dc);if(x>=0&&f<=x)return t.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(fr,o);let p=h*x-f*m;if(p<=0&&m-h>=0&&f-x>=0)return y0.subVectors(r,s),o=(m-h)/(m-h+(f-x)),t.copy(s).addScaledVector(y0,o);let u=1/(p+v+d);return a=v*u,o=d*u,t.copy(n).addScaledVector(dr,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ps=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),Io.subVectors(this.max,ha),pr.subVectors(e.a,ha),mr.subVectors(e.b,ha),gr.subVectors(e.c,ha),hs.subVectors(mr,pr),us.subVectors(gr,mr),Ds.subVectors(pr,gr);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ds.z,Ds.y,hs.z,0,-hs.x,us.z,0,-us.x,Ds.z,0,-Ds.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ds.y,Ds.x,0];return!gc(t,pr,mr,gr,Io)||(t=[1,0,0,0,1,0,0,0,1],!gc(t,pr,mr,gr,Io))?!1:(Lo.crossVectors(hs,us),t=[Lo.x,Lo.y,Lo.z],gc(t,pr,mr,gr,Io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new F,new F,new F,new F,new F,new F,new F,new F],fi=new F,Po=new ps,pr=new F,mr=new F,gr=new F,hs=new F,us=new F,Ds=new F,ha=new F,Io=new F,Lo=new F,Ns=new F;function gc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ns.fromArray(i,r);let o=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $i=p2();function p2(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function m2(i){Math.abs(i)>65504&&Ge("DataUtils.toHalfFloat(): Value out of range."),i=at(i,-65504,65504),$i.floatView[0]=i;let e=$i.uint32View[0],t=e>>23&511;return $i.baseTable[t]+((e&8388607)>>$i.shiftTable[t])}function g2(i){let e=i>>10;return $i.uint32View[0]=$i.mantissaTable[$i.offsetTable[e]+(i&1023)]+$i.exponentTable[e],$i.floatView[0]}var kr=class{static toHalfFloat(e){return m2(e)}static fromHalfFloat(e){return g2(e)}},sn=new F,ko=new ye,x2=0,mn=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ih,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=e!==void 0?x1(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ko.fromBufferAttribute(this,t),ko.applyMatrix3(e),this.setXY(t,ko.x,ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):oh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lh(e,this.array)}};var Ra=class extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ca=class extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},v2=new ps,ua=new F,xc=new F,Pi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):v2.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ua,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(xc)),this.expandByPoint(ua.copy(e.center).sub(xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_2=0,$n=new ht,vc=new an,xr=new F,Un=new ps,da=new ps,fn=new F,Ut=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_2++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hf(e)?Ca:Ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];da.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Un.min,da.min),Un.expandByPoint(fn),fn.addVectors(Un.max,da.max),Un.expandByPoint(fn)):(Un.expandByPoint(da.min),Un.expandByPoint(da.max))}Un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(e,c),fn.add(xr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new F,l[I]=new F;let h=new F,m=new F,d=new F,f=new ye,x=new ye,v=new ye,p=new F,u=new F;function _(I,P,N){c[I]=c[P]=c[N]=1,h.fromBufferAttribute(n,I),m.fromBufferAttribute(n,P),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,I),x.fromBufferAttribute(r,P),v.fromBufferAttribute(r,N),m.sub(h),d.sub(h),x.sub(f),v.sub(f);let B=1/(x.x*v.y-v.x*x.y);isFinite(B)&&(p.copy(m).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(B),u.copy(d).multiplyScalar(x.x).addScaledVector(m,-v.x).multiplyScalar(B),o[I].add(p),o[P].add(p),o[N].add(p),l[I].add(u),l[P].add(u),l[N].add(u))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,P=E.length;I<P;++I){let N=E[I],B=N.start,C=N.count;for(let A=B,z=B+C;A<z;A+=3)_(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let M=new F,w=new F,T=new F,g=new F;function y(I){T.fromBufferAttribute(s,I),g.copy(T);let P=o[I];M.copy(P),M.sub(T.multiplyScalar(T.dot(P))).normalize(),w.crossVectors(g,P);let B=w.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,B)}for(let I=0,P=n.count;I<P;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,m=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,m=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let u=0;u<h;u++)d[x++]=c[f++]}return new mn(d,h,m)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,d=c.length;m<d;m++){let f=c[m];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],m=r[c];for(let d=0,f=m.length;d<f;d++)h.push(m[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ih,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=b0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=b0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function b0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ws()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var wn=new F,Pa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?x1(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):oh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lh(e,this.data.array)}},_c=new F,y2=new F,b2=new je,zn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_c.subVectors(n,t).cross(y2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||b2.getNormalMatrix(e),s=this.coplanarPoint(_c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},M2=0,Jn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M2++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=Ms,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=zc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dr=class extends Jn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vr,fa=new F,_r=new F,yr=new F,br=new ye,pa=new ye,Mu=new ht,Do=new F,ma=new F,No=new F,M0=new ye,yc=new ye,S0=new ye,Ia=class extends an{constructor(e=new Dr){if(super(),this.isSprite=!0,this.type="Sprite",vr===void 0){vr=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fl(t,5);vr.setIndex([0,1,2,0,2,3]),vr.setAttribute("position",new Pa(n,3,0,!1)),vr.setAttribute("uv",new Pa(n,2,3,!1))}this.geometry=vr,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_r.setFromMatrixScale(this.matrixWorld),Mu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_r.multiplyScalar(-yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Uo(Do.set(-.5,-.5,0),yr,a,_r,s,r),Uo(ma.set(.5,-.5,0),yr,a,_r,s,r),Uo(No.set(.5,.5,0),yr,a,_r,s,r),M0.set(0,0),yc.set(1,0),S0.set(1,1);let o=e.ray.intersectTriangle(Do,ma,No,!1,fa);if(o===null&&(Uo(ma.set(-.5,.5,0),yr,a,_r,s,r),yc.set(0,1),o=e.ray.intersectTriangle(Do,No,ma,!1,fa),o===null))return;let l=e.ray.origin.distanceTo(fa);l<e.near||l>e.far||t.push({distance:l,point:fa.clone(),uv:Zi.getInterpolation(fa,Do,ma,No,M0,yc,S0,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Uo(i,e,t,n,s,r){br.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(pa.x=r*br.x-s*br.y,pa.y=s*br.x+r*br.y):pa.copy(br),i.copy(e),i.x+=pa.x,i.y+=pa.y,i.applyMatrix4(Mu)}var ji=new F,bc=new F,Fo=new F,zo=new F,ms=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bc.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),zo.copy(this.origin).sub(bc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fo),o=zo.dot(this.direction),l=-zo.dot(Fo),c=zo.lengthSq(),h=Math.abs(1-a*a),m,d,f,x;if(h>0)if(m=a*l-o,d=a*o-l,x=r*h,m>=0)if(d>=-x)if(d<=x){let v=1/h;m*=v,d*=v,f=m*(m+a*d+2*o)+d*(a*m+d+2*l)+c}else d=r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+c;else d=-r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+c;else d<=-x?(m=Math.max(0,-(-a*r+o)),d=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+c):d<=x?(m=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(m=Math.max(0,-(a*r+o)),d=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+c);else d=a>0?-r:r,m=Math.max(0,-(a*d+o)),f=-m*m+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(bc).addScaledVector(Fo,d),f}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);let n=ji.dot(this.direction),s=ji.dot(ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-d.z)*m,l=(e.max.z-d.z)*m):(o=(e.max.z-d.z)*m,l=(e.min.z-d.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=e.x-a.x,d=e.y-a.y,f=e.z-a.z,x=t.x-a.x,v=t.y-a.y,p=t.z-a.z,u=n.x-a.x,_=n.y-a.y,E=n.z-a.z,M=Math.abs(l),w=Math.abs(c),T=Math.abs(h),g,y,I,P,N,B,C,A,z,L,k,$;if(M>=w&&M>=T?(I=l,B=m,z=x,$=u,l>=0?(g=c,y=h,P=d,N=f,C=v,A=p,L=_,k=E):(g=h,y=c,P=f,N=d,C=p,A=v,L=E,k=_)):w>=T?(I=c,B=d,z=v,$=_,c>=0?(g=h,y=l,P=f,N=m,C=p,A=x,L=E,k=u):(g=l,y=h,P=m,N=f,C=x,A=p,L=u,k=E)):(I=h,B=f,z=p,$=E,h>=0?(g=l,y=c,P=m,N=d,C=x,A=v,L=u,k=_):(g=c,y=l,P=d,N=m,C=v,A=x,L=_,k=u)),I===0)return null;let V=g/I,Z=y/I,ie=1/I,de=P-V*B,Ie=N-Z*B,K=C-V*z,he=A-Z*z,Ee=L-V*$,Re=k-Z*$,ve=Ee*he-Re*K,Be=de*Re-Ie*Ee,ot=K*Ie-he*de;if(s){if(ve<0||Be<0||ot<0)return null}else if((ve<0||Be<0||ot<0)&&(ve>0||Be>0||ot>0))return null;let ze=ve+Be+ot;if(ze===0)return null;let tt=ie*(ve*B+Be*z+ot*$);return(ze>0?tt<0:tt>0)?null:this.at(tt/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},w0=new ht,Us=new ms,Oo=new Pi,E0=new F,Bo=new F,Ho=new F,Go=new F,Mc=new F,Vo=new F,T0=new F,Wo=new F,Ft=class extends an{constructor(e=new Ut,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],m=r[l];h!==0&&(Mc.fromBufferAttribute(m,e),a?Vo.addScaledVector(Mc,h):Vo.addScaledVector(Mc.sub(t),h))}t.add(Vo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(Oo.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Oo,E0)===null||Us.origin.distanceToSquared(E0)>(e.far-e.near)**2))&&(w0.copy(r).invert(),Us.copy(e.ray).applyMatrix4(w0),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let p=d[x],u=a[p.materialIndex],_=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,w=E;M<w;M+=3){let T=o.getX(M),g=o.getX(M+1),y=o.getX(M+2);s=qo(this,u,e,n,c,h,m,T,g,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=x,u=v;p<u;p+=3){let _=o.getX(p),E=o.getX(p+1),M=o.getX(p+2);s=qo(this,a,e,n,c,h,m,_,E,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let p=d[x],u=a[p.materialIndex],_=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=_,w=E;M<w;M+=3){let T=M,g=M+1,y=M+2;s=qo(this,u,e,n,c,h,m,T,g,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=x,u=v;p<u;p+=3){let _=p,E=p+1,M=p+2;s=qo(this,a,e,n,c,h,m,_,E,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function S2(i,e,t,n,s,r,a,o){let l;if(e.side===Tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===bs,o),l===null)return null;Wo.copy(o),Wo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wo);return c<t.near||c>t.far?null:{distance:c,point:Wo.clone(),object:i}}function qo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Bo),i.getVertexPosition(l,Ho),i.getVertexPosition(c,Go);let h=S2(i,e,t,n,Bo,Ho,Go,T0);if(h){let m=new F;Zi.getBarycoord(T0,Bo,Ho,Go,m),s&&(h.uv=Zi.getInterpolatedAttribute(s,o,l,c,m,new ye)),r&&(h.uv1=Zi.getInterpolatedAttribute(r,o,l,c,m,new ye)),a&&(h.normal=Zi.getInterpolatedAttribute(a,o,l,c,m,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Zi.getNormal(Bo,Ho,Go,d.normal),h.face=d,h.barycoord=m}return h}var Qn=class extends En{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Dt,h=Dt,m,d){super(null,a,o,l,c,h,s,r,m,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class extends mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Fs=new Pi,w2=new ye(.5,.5),Xo=new F,Li=class{constructor(e=new zn,t=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],d=r[6],f=r[7],x=r[8],v=r[9],p=r[10],u=r[11],_=r[12],E=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,u-x,w-_).normalize(),s[1].setComponents(c+a,f+h,u+x,w+_).normalize(),s[2].setComponents(c+o,f+m,u+v,w+E).normalize(),s[3].setComponents(c-o,f-m,u-v,w-E).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,u-p,w-M).normalize();else if(s[4].setComponents(c-l,f-d,u-p,w-M).normalize(),t===Kn)s[5].setComponents(c+l,f+d,u+p,w+M).normalize();else if(t===Rr)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=w2.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},A0=new ht,pl=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];A0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Li),n[s].setFromProjectionMatrix(A0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Li),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Nr=class extends Jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ml=new F,gl=new F,R0=new ht,ga=new ms,Yo=new Pi,Sc=new F,C0=new F,xl=class extends an{constructor(e=new Ut,t=new Nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ml.fromBufferAttribute(t,s-1),gl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ml.distanceTo(gl);e.setAttribute("lineDistance",new et(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;R0.copy(s).invert(),ga.copy(e.ray).applyMatrix4(R0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let v=f,p=x-1;v<p;v+=c){let u=h.getX(v),_=h.getX(v+1),E=jo(this,e,ga,l,u,_,v);E&&t.push(E)}if(this.isLineLoop){let v=h.getX(x-1),p=h.getX(f),u=jo(this,e,ga,l,v,p,x-1);u&&t.push(u)}}else{let f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let v=f,p=x-1;v<p;v+=c){let u=jo(this,e,ga,l,v,v+1,v);u&&t.push(u)}if(this.isLineLoop){let v=jo(this,e,ga,l,x-1,f,x-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ml.fromBufferAttribute(o,s),gl.fromBufferAttribute(o,r),t.distanceSqToSegment(ml,gl,Sc,C0)>n)return;Sc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sc);if(!(c<e.near||c>e.far))return{distance:c,point:C0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var P0=new F,I0=new F,La=class extends xl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)P0.fromBufferAttribute(t,s),I0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+P0.distanceTo(I0);e.setAttribute("lineDistance",new et(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vl=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},L0=new ht,Cc=new ms,Zo=new Pi,$o=new F,ka=class extends an{constructor(e=new Ut,t=new vl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;L0.copy(s).invert(),Cc.copy(e.ray).applyMatrix4(L0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,v=f;x<v;x++){let p=c.getX(x);$o.fromBufferAttribute(m,p),k0($o,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(m.count,a.start+a.count);for(let x=d,v=f;x<v;x++)$o.fromBufferAttribute(m,x),k0($o,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function k0(i,e,t,n,s,r,a){let o=Cc.distanceSqToPoint(i);if(o<t){let l=new F;Cc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Da=class extends En{constructor(e=[],t=Gs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Na=class extends En{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var es=class extends En{constructor(e,t,n=Pn,s,r,a,o=Dt,l=Dt,c,h=Ji,m=1){if(h!==Ji&&h!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:m};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ua=class extends es{constructor(e,t=Pn,n=Gs,s,r,a=Dt,o=Dt,l,c=Ji){let h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fa=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ki=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(m,2));function x(v,p,u,_,E,M,w,T,g,y,I){let P=M/g,N=w/y,B=M/2,C=w/2,A=T/2,z=g+1,L=y+1,k=0,$=0,V=new F;for(let Z=0;Z<L;Z++){let ie=Z*N-C;for(let de=0;de<z;de++){let Ie=de*P-B;V[v]=Ie*_,V[p]=ie*E,V[u]=A,c.push(V.x,V.y,V.z),V[v]=0,V[p]=0,V[u]=T>0?1:-1,h.push(V.x,V.y,V.z),m.push(de/g),m.push(1-Z/y),k+=1}}for(let Z=0;Z<y;Z++)for(let ie=0;ie<g;ie++){let de=d+ie+z*Z,Ie=d+ie+z*(Z+1),K=d+(ie+1)+z*(Z+1),he=d+(ie+1)+z*Z;l.push(de,Ie,he),l.push(Ie,K,he),$+=6}o.addGroup(f,$,I),f+=$,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ei=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],d=[],f=[],x=0,v=[],p=n/2,u=0;_(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function _(){let M=new F,w=new F,T=0,g=(t-e)/n;for(let y=0;y<=r;y++){let I=[],P=y/r,N=P*(t-e)+e;for(let B=0;B<=s;B++){let C=B/s,A=C*l+o,z=Math.sin(A),L=Math.cos(A);w.x=N*z,w.y=-P*n+p,w.z=N*L,m.push(w.x,w.y,w.z),M.set(z,g,L).normalize(),d.push(M.x,M.y,M.z),f.push(C,1-P),I.push(x++)}v.push(I)}for(let y=0;y<s;y++)for(let I=0;I<r;I++){let P=v[I][y],N=v[I+1][y],B=v[I+1][y+1],C=v[I][y+1];(e>0||I!==0)&&(h.push(P,N,C),T+=3),(t>0||I!==r-1)&&(h.push(N,B,C),T+=3)}c.addGroup(u,T,0),u+=T}function E(M){let w=x,T=new ye,g=new F,y=0,I=M===!0?e:t,P=M===!0?1:-1;for(let B=1;B<=s;B++)m.push(0,p*P,0),d.push(0,P,0),f.push(.5,.5),x++;let N=x;for(let B=0;B<=s;B++){let A=B/s*l+o,z=Math.cos(A),L=Math.sin(A);g.x=I*L,g.y=p*P,g.z=I*z,m.push(g.x,g.y,g.z),d.push(0,P,0),T.x=z*.5+.5,T.y=L*.5*P+.5,f.push(T.x,T.y),x++}for(let B=0;B<s;B++){let C=w+B,A=N+B;M===!0?h.push(A,A+1,C):h.push(A+1,A,C),y+=3}c.addGroup(u,y,M===!0?1:2),u+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},za=class i extends ei{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_l=class i extends Ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let E=new F,M=new F,w=new F;for(let T=0;T<t.length;T+=3)f(t[T+0],E),f(t[T+1],M),f(t[T+2],w),l(E,M,w,_)}function l(_,E,M,w){let T=w+1,g=[];for(let y=0;y<=T;y++){g[y]=[];let I=_.clone().lerp(M,y/T),P=E.clone().lerp(M,y/T),N=T-y;for(let B=0;B<=N;B++)B===0&&y===T?g[y][B]=I:g[y][B]=I.clone().lerp(P,B/N)}for(let y=0;y<T;y++)for(let I=0;I<2*(T-y)-1;I++){let P=Math.floor(I/2);I%2===0?(d(g[y][P+1]),d(g[y+1][P]),d(g[y][P])):(d(g[y][P+1]),d(g[y+1][P+1]),d(g[y+1][P]))}}function c(_){let E=new F;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(_),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let _=new F;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let M=p(_)/2/Math.PI+.5,w=u(_)/Math.PI+.5;a.push(M,1-w)}x(),m()}function m(){for(let _=0;_<a.length;_+=6){let E=a[_+0],M=a[_+2],w=a[_+4],T=Math.max(E,M,w),g=Math.min(E,M,w);T>.9&&g<.1&&(E<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,E){let M=_*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function x(){let _=new F,E=new F,M=new F,w=new F,T=new ye,g=new ye,y=new ye;for(let I=0,P=0;I<r.length;I+=9,P+=6){_.set(r[I+0],r[I+1],r[I+2]),E.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),T.set(a[P+0],a[P+1]),g.set(a[P+2],a[P+3]),y.set(a[P+4],a[P+5]),w.copy(_).add(E).add(M).divideScalar(3);let N=p(w);v(T,P+0,_,N),v(g,P+2,E,N),v(y,P+4,M,N)}}function v(_,E,M,w){w<0&&_.x===1&&(a[E]=_.x-1),M.x===0&&M.z===0&&(a[E]=w/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ts=class i extends _l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Oa=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=e/o,d=t/l,f=[],x=[],v=[],p=[];for(let u=0;u<h;u++){let _=u*d-a;for(let E=0;E<c;E++){let M=E*m-r;x.push(M,-_,0),v.push(0,0,1),p.push(E/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<o;_++){let E=_+c*u,M=_+c*(u+1),w=_+1+c*(u+1),T=_+1+c*u;f.push(E,M,T),f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ur=class i extends Ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],m=[],d=new F,f=new F,x=new F;for(let v=0;v<=n;v++){let p=a+v/n*o;for(let u=0;u<=s;u++){let _=u/s*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),m.push(u/s),m.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let u=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,E=(s+1)*(v-1)+p,M=(s+1)*v+p;l.push(u,_,M),l.push(_,E,M)}this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(D0(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(D0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=qs(i[t]);for(let s in n)e[s]=n[s]}return e}function D0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function E2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Xs={clone:qs,merge:Mn},T2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T2,this.fragmentShader=A2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=E2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fr=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zs=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ti=class extends Jn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yl=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ml=class extends gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ac:r=e,o=2*t-n;break;case Rc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ac:a=e,l=2*n-t;break;case Rc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),v=x*x,p=v*x,u=-d*p+2*d*v-d*x,_=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*x+1,E=(-1-f)*p+(1.5+f)*v+.5*x,M=f*p-f*v;for(let w=0;w!==o;++w)r[w]=u*a[h+w]+_*a[c+w]+E*a[l+w]+M*a[m+w];return r}},Sl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),m=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*m+a[l+d]*h;return r}},wl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},El=class extends gs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let x=(n-t)/(s-t),v=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*x;return r}let d=o*2,f=e-1;for(let x=0;x!==o;++x){let v=a[c+x],p=a[l+x],u=f*d+x*2,_=m[u],E=m[u+1],M=e*d+x*2,w=h[M],T=h[M+1],g=C2(n,t,_,w,s);r[x]=Su(g,v,E,T,p)}return r}};function Su(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function R2(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function C2(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Su(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=R2(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mr(t,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mr(e.times,Array),values:Mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ko(e.settings)&&(n.settings={inTangents:Mr(e.settings.inTangents,Array),outTangents:Mr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new El(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case hl:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break;case Ec:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ko(this.settings)&&(N0(this.settings.inTangents,e),N0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ko(this.settings)&&(U0(this.settings.inTangents,e),U0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Gf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*n,d=m-n,f=m+n;for(let x=0;x!==n;++x){let v=t[m+x];if(v!==t[d+x]||v!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[m+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function N0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function U0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=hl;var xs=class extends Bn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ya;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Tl.prototype.ValueTypeName="color";var Al=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Al.prototype.ValueTypeName="number";var Rl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ba=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Bn{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ya;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Cl.prototype.ValueTypeName="vector";var Pl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=c.length;m<d;m+=2){let f=c[m],x=c[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wu=new Pl,Il=class{constructor(e){this.manager=e!==void 0?e:wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ha=class extends zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wc=new ht,F0=new F,z0=new F,Ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;F0.setFromMatrixPosition(e.matrixWorld),t.position.copy(F0),z0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(z0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Rr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jo=new F,Qo=new gn,Ri=new F,Os=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jo,Qo,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Qo,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Jo,Qo,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Qo,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new F,O0=new ye,B0=new ye,yn=class extends Os{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,O0,B0),t.subVectors(B0,O0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(va*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Pc=class extends Ga{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Va=class extends zr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Bs=class extends Os{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ic=class extends Ga{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wa=class extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Di=class extends Ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Sr=-90,wr=1,Or=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Sr,wr,e,t);s.layers=this.layers,this.add(s);let r=new yn(Sr,wr,e,t);r.layers=this.layers,this.add(r);let a=new yn(Sr,wr,e,t);a.layers=this.layers,this.add(a);let o=new yn(Sr,wr,e,t);o.layers=this.layers,this.add(o);let l=new yn(Sr,wr,e,t);l.layers=this.layers,this.add(l);let c=new yn(Sr,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(m,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ll=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},qa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=P2.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function P2(){this._document.hidden===!1&&this.reset()}var uh="\\[\\]\\.:\\/",I2=new RegExp("["+uh+"]","g"),dh="[^"+uh+"]",L2="[^"+uh.replace("\\.","")+"]",k2=/((?:WC+[\/:])*)/.source.replace("WC",dh),D2=/(WCOD+)?/.source.replace("WCOD",L2),N2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),U2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),F2=new RegExp("^"+k2+D2+N2+U2+"$"),z2=["material","materials","bones","map"],Lc=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(I2,"")}static parseTrackName(e){let t=F2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);z2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Lc;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A6=new Float32Array(1);var Br=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var kc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Xa=class extends pi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function fh(i,e,t,n){let s=O2(n);switch(t){case Kc:return i*e;case Qc:return i*e/s.components*s.byteLength;case Wr:return i*e/s.components*s.byteLength;case si:return i*e*2/s.components*s.byteLength;case Bl:return i*e*2/s.components*s.byteLength;case Jc:return i*e*3/s.components*s.byteLength;case en:return i*e*4/s.components*s.byteLength;case Ws:return i*e*4/s.components*s.byteLength;case Za:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ka:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:case Wl:return Math.max(i,16)*Math.max(e,8)/4;case Hl:case Vl:return Math.max(i,8)*Math.max(e,8)/2;case ql:case Xl:case jl:case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yl:case Qa:case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case e1:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case t1:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case n1:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case i1:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case s1:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case r1:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case a1:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case o1:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case l1:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case c1:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case h1:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case u1:case d1:case f1:return Math.ceil(i/4)*Math.ceil(e/4)*16;case p1:case m1:return Math.ceil(i/4)*Math.ceil(e/4)*8;case eo:case g1:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function O2(i){switch(i){case on:case Yc:return{byteLength:1,components:1};case Ss:case jc:case Vt:return{byteLength:2,components:1};case zl:case Ol:return{byteLength:2,components:4};case Pn:case Fl:case Gn:return{byteLength:4,components:1};case Zc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function H2(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,m=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){let h=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,h);else{m.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<m.length;f++){let x=m[d],v=m[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,m[d]=v)}m.length=d+1;for(let f=0,x=m.length;f<x;f++){let v=m[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var G2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V2=`#ifdef USE_ALPHAHASH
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
#endif`,W2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j2=`#ifdef USE_AOMAP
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
#endif`,Z2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$2=`#ifdef USE_BATCHING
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
#endif`,K2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tp=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_p=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,kp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,Op=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Bp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kp=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t3=`#if defined( USE_MORPHCOLORS )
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
#endif`,n3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i3=`#ifdef USE_MORPHTARGETS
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
#endif`,s3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h3=`#ifdef USE_NORMALMAP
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
#endif`,u3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T3=`float getShadowMask() {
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
}`,A3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R3=`#ifdef USE_SKINNING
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
#endif`,C3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P3=`#ifdef USE_SKINNING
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
#endif`,I3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N3=`#ifdef USE_TRANSMISSION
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
#endif`,U3=`#ifdef USE_TRANSMISSION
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
#endif`,F3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G3=`uniform sampler2D t2D;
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
}`,V3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W3=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y3=`#include <common>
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
}`,j3=`#if DEPTH_PACKING == 3200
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
}`,Z3=`#define DISTANCE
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
}`,$3=`#define DISTANCE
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
}`,K3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q3=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,sm=`#define LAMBERT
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
}`,am=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,cm=`#define PHONG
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
}`,hm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,dm=`#define STANDARD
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
}`,fm=`#define TOON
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
}`,pm=`#define TOON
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
}`,mm=`uniform float size;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 color;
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
}`,_m=`uniform float rotation;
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
}`,ym=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:G2,alphahash_pars_fragment:V2,alphamap_fragment:W2,alphamap_pars_fragment:q2,alphatest_fragment:X2,alphatest_pars_fragment:Y2,aomap_fragment:j2,aomap_pars_fragment:Z2,batching_pars_vertex:$2,batching_vertex:K2,begin_vertex:J2,beginnormal_vertex:Q2,bsdfs:ep,iridescence_fragment:tp,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:op,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:hp,common:up,defaultnormal_vertex:dp,displacementmap_pars_vertex:fp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:xp,colorspace_pars_fragment:vp,envmap_fragment:_p,envmap_common_pars_fragment:yp,envmap_pars_fragment:bp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:kp,envmap_vertex:Sp,fog_vertex:wp,fog_pars_vertex:Ep,fog_fragment:Tp,fog_pars_fragment:Ap,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Cp,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Lp,lights_toon_fragment:Dp,lights_toon_pars_fragment:Np,lights_phong_fragment:Up,lights_phong_pars_fragment:Fp,lights_physical_fragment:zp,lights_physical_pars_fragment:Op,lights_fragment_begin:Bp,lights_fragment_maps:Hp,lights_fragment_end:Gp,lightprobes_pars_fragment:Vp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:Yp,map_fragment:jp,map_pars_fragment:Zp,map_particle_fragment:$p,map_particle_pars_fragment:Kp,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:e3,morphcolor_vertex:t3,morphnormal_vertex:n3,morphtarget_pars_vertex:i3,morphtarget_vertex:s3,normal_fragment_begin:r3,normal_fragment_maps:a3,normal_pars_fragment:o3,normal_pars_vertex:l3,normal_vertex:c3,normalmap_pars_fragment:h3,clearcoat_normal_fragment_begin:u3,clearcoat_normal_fragment_maps:d3,clearcoat_pars_fragment:f3,iridescence_pars_fragment:p3,opaque_fragment:m3,packing:g3,premultiplied_alpha_fragment:x3,project_vertex:v3,dithering_fragment:_3,dithering_pars_fragment:y3,roughnessmap_fragment:b3,roughnessmap_pars_fragment:M3,shadowmap_pars_fragment:S3,shadowmap_pars_vertex:w3,shadowmap_vertex:E3,shadowmask_pars_fragment:T3,skinbase_vertex:A3,skinning_pars_vertex:R3,skinning_vertex:C3,skinnormal_vertex:P3,specularmap_fragment:I3,specularmap_pars_fragment:L3,tonemapping_fragment:k3,tonemapping_pars_fragment:D3,transmission_fragment:N3,transmission_pars_fragment:U3,uv_pars_fragment:F3,uv_pars_vertex:z3,uv_vertex:O3,worldpos_vertex:B3,background_vert:H3,background_frag:G3,backgroundCube_vert:V3,backgroundCube_frag:W3,cube_vert:q3,cube_frag:X3,depth_vert:Y3,depth_frag:j3,distance_vert:Z3,distance_frag:$3,equirect_vert:K3,equirect_frag:J3,linedashed_vert:Q3,linedashed_frag:em,meshbasic_vert:tm,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:am,meshnormal_vert:om,meshnormal_frag:lm,meshphong_vert:cm,meshphong_frag:hm,meshphysical_vert:um,meshphysical_frag:dm,meshtoon_vert:fm,meshtoon_frag:pm,points_vert:mm,points_frag:gm,shadow_vert:xm,shadow_frag:vm,sprite_vert:_m,sprite_frag:ym},we={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Fi={basic:{uniforms:Mn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Mn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Mn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Mn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Mn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Se(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Mn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Mn([we.points,we.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Mn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Mn([we.common,we.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Mn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Mn([we.sprite,we.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Mn([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Mn([we.lights,we.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Fi.physical={uniforms:Mn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var v1={r:0,b:0,g:0},bm=new ht,Yu=new je;Yu.set(-1,0,0,0,1,0,0,0,1);function Mm(i,e,t,n,s,r){let a=new Se(0),o=s===!0?0:1,l,c,h=null,m=0,d=null;function f(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){let M=_.backgroundBlurriness>0;E=e.get(E,M)}return E}function x(_){let E=!1,M=f(_);M===null?p(a,o):M&&M.isColor&&(p(M,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,E){let M=f(E);M&&M.isCubeTexture?(c===void 0&&(c=new Ft(new ki(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:qs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yu),c.material.toneMapped=ft.getTransfer(M.colorSpace)!==Mt,(h!==M||m!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,m=M.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ft(new Oa(2,2),new Gt({name:"BackgroundMaterial",uniforms:qs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ft.getTransfer(M.colorSpace)!==Mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||m!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,m=M.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,E){_.getRGB(v1,hh(i)),t.buffers.color.setClear(v1.r,v1.g,v1.b,E,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,E=1){a.set(_),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:x,addToRenderList:v,dispose:u}}function Sm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,B,C,A,z){let L=!1,k=m(N,A,C,B);r!==k&&(r=k,c(r.object)),L=f(N,A,C,z),L&&x(N,A,C,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,M(N,B,C,A),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function m(N,B,C,A){let z=A.wireframe===!0,L=n[B.id];L===void 0&&(L={},n[B.id]=L);let k=N.isInstancedMesh===!0?N.id:0,$=L[k];$===void 0&&($={},L[k]=$);let V=$[C.id];V===void 0&&(V={},$[C.id]=V);let Z=V[z];return Z===void 0&&(Z=d(l()),V[z]=Z),Z}function d(N){let B=[],C=[],A=[];for(let z=0;z<t;z++)B[z]=0,C[z]=0,A[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:C,attributeDivisors:A,object:N,attributes:{},index:null}}function f(N,B,C,A){let z=r.attributes,L=B.attributes,k=0,$=C.getAttributes();for(let V in $)if($[V].location>=0){let ie=z[V],de=L[V];if(de===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(de=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(de=N.instanceColor)),ie===void 0||ie.attribute!==de||de&&ie.data!==de.data)return!0;k++}return r.attributesNum!==k||r.index!==A}function x(N,B,C,A){let z={},L=B.attributes,k=0,$=C.getAttributes();for(let V in $)if($[V].location>=0){let ie=L[V];ie===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));let de={};de.attribute=ie,ie&&ie.data&&(de.data=ie.data),z[V]=de,k++}r.attributes=z,r.attributesNum=k,r.index=A}function v(){let N=r.newAttributes;for(let B=0,C=N.length;B<C;B++)N[B]=0}function p(N){u(N,0)}function u(N,B){let C=r.newAttributes,A=r.enabledAttributes,z=r.attributeDivisors;C[N]=1,A[N]===0&&(i.enableVertexAttribArray(N),A[N]=1),z[N]!==B&&(i.vertexAttribDivisor(N,B),z[N]=B)}function _(){let N=r.newAttributes,B=r.enabledAttributes;for(let C=0,A=B.length;C<A;C++)B[C]!==N[C]&&(i.disableVertexAttribArray(C),B[C]=0)}function E(N,B,C,A,z,L,k){k===!0?i.vertexAttribIPointer(N,B,C,z,L):i.vertexAttribPointer(N,B,C,A,z,L)}function M(N,B,C,A){v();let z=A.attributes,L=C.getAttributes(),k=B.defaultAttributeValues;for(let $ in L){let V=L[$];if(V.location>=0){let Z=z[$];if(Z===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),Z!==void 0){let ie=Z.normalized,de=Z.itemSize,Ie=e.get(Z);if(Ie===void 0)continue;let K=Ie.buffer,he=Ie.type,Ee=Ie.bytesPerElement,Re=he===i.INT||he===i.UNSIGNED_INT||Z.gpuType===Fl;if(Z.isInterleavedBufferAttribute){let ve=Z.data,Be=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,ot=Z.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let ze=0;ze<V.locationSize;ze++)u(V.location+ze,ve.meshPerAttribute);N.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ze=0;ze<V.locationSize;ze++)p(V.location+ze);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ze=0;ze<V.locationSize;ze++)E(V.location+ze,de/V.locationSize,he,ie,Be*Ee,(ot+de/V.locationSize*ze)*Ee,Re)}else{if(Z.isInstancedBufferAttribute){for(let ve=0;ve<V.locationSize;ve++)u(V.location+ve,Z.meshPerAttribute);N.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ve=0;ve<V.locationSize;ve++)p(V.location+ve);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ve=0;ve<V.locationSize;ve++)E(V.location+ve,de/V.locationSize,he,ie,de*Ee,de/V.locationSize*ve*Ee,Re)}}else if(k!==void 0){let ie=k[$];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(V.location,ie);break;case 3:i.vertexAttrib3fv(V.location,ie);break;case 4:i.vertexAttrib4fv(V.location,ie);break;default:i.vertexAttrib1fv(V.location,ie)}}}}_()}function w(){I();for(let N in n){let B=n[N];for(let C in B){let A=B[C];for(let z in A){let L=A[z];for(let k in L)h(L[k].object),delete L[k];delete A[z]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let B=n[N.id];for(let C in B){let A=B[C];for(let z in A){let L=A[z];for(let k in L)h(L[k].object),delete L[k];delete A[z]}}delete n[N.id]}function g(N){for(let B in n){let C=n[B];for(let A in C){let z=C[A];if(z[N.id]===void 0)continue;let L=z[N.id];for(let k in L)h(L[k].object),delete L[k];delete z[N.id]}}}function y(N){for(let B in n){let C=n[B],A=N.isInstancedMesh===!0?N.id:0,z=C[A];if(z!==void 0){for(let L in z){let k=z[L];for(let $ in k)h(k[$].object),delete k[$];delete z[L]}delete C[A],Object.keys(C).length===0&&delete n[B]}}}function I(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function wm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Em(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==en&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let y=g===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==on&&g!==Gn&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:M,maxSamples:w,samples:T}}function Tm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new zn,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let f=m.length!==0||d||n!==0||s;return s=d,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){t=h(m,d,0)},this.setState=function(m,d,f){let x=m.clippingPlanes,v=m.clipIntersection,p=m.clipShadows,u=i.get(m);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,E=_*4,M=u.clippingState||null;l.value=M,M=h(x,d,E,f);for(let w=0;w!==E;++w)M[w]=t[w];u.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,d,f,x){let v=m!==null?m.length:0,p=null;if(v!==0){if(p=l.value,x!==!0||p===null){let u=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<u)&&(p=new Float32Array(u));for(let E=0,M=f;E!==v;++E,M+=4)a.copy(m[E]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var ro=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:ni});r.uniforms.tEquirect.value=t;let a=new Ft(s,r),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=Nt),new Or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Eu=256,Am=3,Rm=20,ju=256,Zu=16,Cm=3,Pm=new F,Im=new Se,y1=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Or(1,10,null),this._boxMesh=new Ft(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Pm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Im));let p=new Or(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=m,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Eu,ah(e))}_fromTexture(e,t){e.mapping===Gs||e.mapping===Gr?this._setSize(e.image.length===0?Eu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tu(e,!1,!1),n=Math.log2(e)-Am;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Gs||e.mapping===Gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Au()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lm(),this._integrationMaterial=km());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Cm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ju*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Tu(i,e,t){return new ro(i,{minFilter:Hn,generateMipmaps:e,type:Vt,colorSpace:ba,depthBuffer:t})}function ao(i,e,t){return new Gt({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Tn,blending:ni,depthTest:!1,depthWrite:!1})}function Lm(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ju}u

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
	`)}function km(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zu}},`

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
	`)}function Dm(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rm}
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
	`)}function Au(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ru(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Nl||f===Ul)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let v=new ro(x.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===Nl||f===Ul,v=f===Gs||f===Gr;if(x||v){let p=t.get(d),u=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new y1(i)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let _=d.image;return x&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new y1(i)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Nl?d.mapping=Gs:f===Ul&&(d.mapping=Gr),d}function l(d){let f=0,x=6;for(let v=0;v<x;v++)d[v]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Um(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xa("WebGLRenderer: "+n+" extension not supported."),s}}}function Fm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(x){let v=x.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function m(x){let v=x.index,p=x.attributes.position,u=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,E=p.count>=65535?Ca:Ra,M=new E(Math.ceil(_/3)*6,1),w=M.array;if(v!==null){let g=v.array;u=v.version;for(let y=0,I=0;y<_;y+=3){let P=g[y+0],N=g[y+1],B=g[y+2];w[I++]=P,w[I++]=N,w[I++]=N,w[I++]=B,w[I++]=B,w[I++]=P}}else{u=p.version;for(let g=0,y=0;g<_;g+=3){let I=g+0,P=g+1,N=g+2;w[y++]=I,w[y++]=P,w[y++]=P,w[y++]=N,w[y++]=N,w[y++]=I}}M.version=u;let T=r.get(x);T&&e.remove(T),r.set(x,M)}function d(x){let v=r.get(x);if(v){let p=x.index;p!==null&&v.version<p.version&&m(x)}else m(x);return r.get(x)}function f(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function zm(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,d){i.drawElements(n,d,r,m*a),t.update(d,n,1)}function c(m,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,m*a,f),t.update(d,n,f))}function h(m,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Om(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Bm(i,e,t){let n=new WeakMap,s=new vt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==m){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;f===!0&&(E=1),x===!0&&(E=2),v===!0&&(E=3);let M=o.attributes.position.count*E,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*w*4*m),g=new Ea(T,M,w,m);g.type=Gn,g.needsUpdate=!0;let y=E*4;for(let P=0;P<m;P++){let N=p[P],B=u[P],C=_[P],A=M*w*4*P;for(let z=0;z<N.count;z++){let L=z*y;f===!0&&(s.fromBufferAttribute(N,z),T[A+L+0]=s.x,T[A+L+1]=s.y,T[A+L+2]=s.z,T[A+L+3]=0),x===!0&&(s.fromBufferAttribute(B,z),T[A+L+4]=s.x,T[A+L+5]=s.y,T[A+L+6]=s.z,T[A+L+7]=0),v===!0&&(s.fromBufferAttribute(C,z),T[A+L+8]=s.x,T[A+L+9]=s.y,T[A+L+10]=s.z,T[A+L+11]=C.itemSize===4?s.w:1)}}d={count:m,texture:g,size:new ye(M,w)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hm(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,d=e.get(c,m);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Gm={[Oc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function Vm(i,e,t,n,s,r){let a=new Bt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ut;h.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new et([0,2,0,0,2,0],2));let m=new Fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ft(h,m),f=new Bs(-1,1,1,-1,0,1),x=null,v=null,p=!1,u,_=null,E=[],M=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let g=0;g<E.length;g++){let y=E[g];y.setSize&&y.setSize(w,T)}},this.setEffects=function(w){E=w,M=E.length>0&&E[0].isRenderPass===!0;let T=a.width,g=a.height;E.length>0&&o===null&&(o=new Bt(T,g,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),l=new Bt(T,g,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&E.some(I=>I.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new es(T,g),r===!0&&(c.format=is,c.type=Vs)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let I=0;I<E.length;I++){let P=E[I];P.setSize&&P.setSize(T,g),y&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,T){if(p||w.toneMapping===Ni&&E.length===0)return!1;if(_=T,T!==null){let g=T.width,y=T.height;(a.width!==g||a.height!==y)&&this.setSize(g,y)}return M===!1&&w.setRenderTarget(a),u=w.toneMapping,w.toneMapping=Ni,!0},this.hasRenderPass=function(){return M},this.end=function(w,T){w.toneMapping=u,p=!0;let g=a,y=o;for(let I=0;I<E.length;I++){let P=E[I];P.enabled!==!1&&(P.render(w,y,g,T),P.needsSwap!==!1&&(g=y,y=y===o?l:o))}if(x!==w.outputColorSpace||v!==w.toneMapping){x=w.outputColorSpace,v=w.toneMapping,m.defines={},ft.getTransfer(x)===Mt&&(m.defines.SRGB_TRANSFER="");let I=Gm[v];I&&(m.defines[I]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(_),w.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),m.dispose()}}var $u=new En,Ku=new es(1,1),Ju=new Ua(1),Qu=new Ea,ed=new fs,td=new Da,Cu=[],Pu=[],Iu=new Float32Array(16),Lu=new Float32Array(9),ku=new Float32Array(4);function Xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function M1(i,e){let t=Pu[e];t===void 0&&(t=new Int32Array(e),Pu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;ku.set(n),i.uniformMatrix2fv(this.addr,!1,ku),cn(t,n)}}function Zm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),cn(t,n)}}function $m(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Iu.set(n),i.uniformMatrix4fv(this.addr,!1,Iu),cn(t,n)}}function Km(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function e5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function t5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function n5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function i5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function s5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function S1(i){return i.version===0&&(i.compareFunction=nh,i.needsUpdate=!0),i}function r5(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=S1(Ku):r=$u,t.setTexture2D(e||r,s)}function a5(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ed,s)}function o5(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=S1(Ju):r=td,t.setTextureCube(e||r,s)}function l5(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qu,s)}function c5(i){switch(i){case 5126:return Wm;case 35664:return qm;case 35665:return Xm;case 35666:return Ym;case 35674:return jm;case 35675:return Zm;case 35676:return $m;case 5124:case 35670:return Km;case 35667:case 35671:return Jm;case 35668:case 35672:return Qm;case 35669:case 35673:return e5;case 5125:return t5;case 36294:return n5;case 36295:return i5;case 36296:return s5;case 35678:case 36198:case 36298:case 36306:case 35682:return r5;case 35679:case 36299:case 36307:return a5;case 35680:case 36300:case 36308:case 36293:return o5;case 36289:case 36303:case 36311:case 36292:return l5}}function h5(i,e){i.uniform1fv(this.addr,e)}function u5(i,e){let t=Xr(e,this.size,2);i.uniform2fv(this.addr,t)}function d5(i,e){let t=Xr(e,this.size,3);i.uniform3fv(this.addr,t)}function f5(i,e){let t=Xr(e,this.size,4);i.uniform4fv(this.addr,t)}function p5(i,e){let t=Xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function m5(i,e){let t=Xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function g5(i,e){let t=Xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x5(i,e){i.uniform1iv(this.addr,e)}function v5(i,e){i.uniform2iv(this.addr,e)}function _5(i,e){i.uniform3iv(this.addr,e)}function y5(i,e){i.uniform4iv(this.addr,e)}function b5(i,e){i.uniform1uiv(this.addr,e)}function M5(i,e){i.uniform2uiv(this.addr,e)}function S5(i,e){i.uniform3uiv(this.addr,e)}function w5(i,e){i.uniform4uiv(this.addr,e)}function E5(i,e,t){let n=this.cache,s=e.length,r=M1(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=S1(Ku):a=$u;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function T5(i,e,t){let n=this.cache,s=e.length,r=M1(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ed,r[a])}function A5(i,e,t){let n=this.cache,s=e.length,r=M1(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=S1(Ju):a=td;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function R5(i,e,t){let n=this.cache,s=e.length,r=M1(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qu,r[a])}function C5(i){switch(i){case 5126:return h5;case 35664:return u5;case 35665:return d5;case 35666:return f5;case 35674:return p5;case 35675:return m5;case 35676:return g5;case 5124:case 35670:return x5;case 35667:case 35671:return v5;case 35668:case 35672:return _5;case 35669:case 35673:return y5;case 5125:return b5;case 36294:return M5;case 36295:return S5;case 36296:return w5;case 35678:case 36198:case 36298:case 36306:case 35682:return E5;case 35679:case 36299:case 36307:return T5;case 35680:case 36300:case 36308:case 36293:return A5;case 36289:case 36303:case 36311:case 36292:return R5}}var gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c5(t.type)}},xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C5(t.type)}},vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Du(i,e){i.seq.push(e),i.map[e.id]=e}function P5(i,e,t){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),a=ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Du(t,c===void 0?new gh(o,i,e):new xh(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new vh(o),Du(t,m)),t=m}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);P5(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Nu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var I5=37297,L5=0;function k5(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Uu=new je;function D5(i){ft._getMatrix(Uu,ft.workingColorSpace,i);let e=`mat3( ${Uu.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Ma:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+k5(i.getShaderSource(e),o)}else return r}function N5(i,e){let t=D5(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U5={[Oc]:"Linear",[Bc]:"Reinhard",[Hc]:"Cineon",[Gc]:"ACESFilmic",[Wc]:"AgX",[qc]:"Neutral",[Vc]:"Custom"};function F5(i,e){let t=U5[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _1=new F;function z5(){ft.getLuminanceCoefficients(_1);let i=_1.x.toFixed(4),e=_1.y.toFixed(4),t=_1.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function B5(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function H5(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function so(i){return i!==""}function zu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ou(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G5=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(G5,V5)}function V5(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _h(t)}var W5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(i){return i.replace(W5,q5)}function q5(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var X5={[Hs]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function Y5(i){return X5[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var j5={[Gr]:"ENVMAP_MODE_REFRACTION"};function Z5(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":j5[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $5={[Dl]:"ENVMAP_BLENDING_MULTIPLY",[au]:"ENVMAP_BLENDING_MIX",[ou]:"ENVMAP_BLENDING_ADD"};function K5(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$5[i.combine]||"ENVMAP_BLENDING_NONE"}function J5(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Y5(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Z5(t),m=K5(t),d=O5(t),f=B5(r),x=s.createProgram(),v,p,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(so).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(so).join(`
`),p.length>0&&(p+=`
`)):(v=[Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),p=[Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?st.tonemapping_pars_fragment:"",t.toneMapping!==Ni?F5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,N5("linearToOutputTexel",t.outputColorSpace),z5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),a=_h(a),a=zu(a,t),a=Ou(a,t),o=_h(o),o=zu(o,t),o=Ou(o,t),a=Bu(a),o=Bu(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===no?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===no?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=u+v+a,E=u+p+o,M=Nu(s,s.VERTEX_SHADER,_),w=Nu(s,s.FRAGMENT_SHADER,E);s.attachShader(x,M),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(w)||"",A=N.trim(),z=B.trim(),L=C.trim(),k=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,w);else{let V=Fu(s,M,"vertex"),Z=Fu(s,w,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+A+`
`+V+`
`+Z)}else A!==""?Ge("WebGLProgram: Program Info Log:",A):(z===""||L==="")&&($=!1);$&&(P.diagnostics={runnable:k,programLog:A,vertexShader:{log:z,prefix:v},fragmentShader:{log:L,prefix:p}})}s.deleteShader(M),s.deleteShader(w),g=new qr(s,x),y=H5(s,x)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,I5)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L5++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var Q5=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bh(e),t.set(e,n)),n}},bh=class{constructor(e){this.id=Q5++,this.code=e,this.usedTimes=0}};function e4(i){return i===si||i===Qa||i===eo}function t4(i,e,t,n,s,r){let a=new Ta,o=new yh,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,y,I,P,N,B){let C=P.fog,A=N.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,L=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=e.get(g.envMap||z,L),$=d[g.type],V=n.precision;g.precision!==null&&(V=n.getMaxPrecision(g.precision),V!==g.precision&&Ge("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));let Z=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ie=Z!==void 0?Z.length:0,de=0;A.morphAttributes.position!==void 0&&(de=1),A.morphAttributes.normal!==void 0&&(de=2),A.morphAttributes.color!==void 0&&(de=3);let Ie,K,he,Ee;if($){let _e=Fi[$];Ie=_e.vertexShader,K=_e.fragmentShader}else{Ie=g.vertexShader,K=g.fragmentShader;let _e=o.getVertexShaderStage(g),rt=o.getFragmentShaderStage(g);o.update(g,_e,rt),he=_e.id,Ee=rt.id}let Re=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Be=N.isInstancedMesh===!0,ot=N.isBatchedMesh===!0,ze=!!g.map,tt=!!g.matcap,Je=!!k,Te=Je&&k.isPMREMTexture===!0,Rt=!!g.aoMap,pt=!!g.lightMap,$t=!!g.bumpMap&&g.wireframe===!1,St=!!g.normalMap,Ht=!!g.displacementMap,wt=!!g.emissiveMap,un=!!g.metalnessMap,dn=!!g.roughnessMap,tn=g.anisotropy>0,H=g.clearcoat>0,Sn=g.diffuseRoughness>0,Ct=g.dispersion>0,Lt=g.retroreflectivity>0,pe=g.iridescence>0,Wt=g.sheen>0,Le=g.transmission>0,qe=tn&&!!g.anisotropyMap,R=H&&!!g.clearcoatMap,b=H&&!!g.clearcoatNormalMap,X=H&&!!g.clearcoatRoughnessMap,re=Sn&&!!g.diffuseRoughnessMap,se=pe&&!!g.iridescenceMap,ce=pe&&!!g.iridescenceThicknessMap,me=Wt&&!!g.sheenColorMap,J=Wt&&!!g.sheenRoughnessMap,ee=!!g.specularMap,le=!!g.specularColorMap,D=!!g.specularIntensityMap,te=Le&&!!g.transmissionMap,Q=Le&&!!g.thicknessMap,fe=!!g.gradientMap,oe=!!g.alphaMap,ue=g.alphaTest>0,ke=!!g.alphaHash,Qe=!!g.extensions,ae=Ni;g.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ae=i.toneMapping);let De=Te?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Xe={shaderID:$,shaderType:g.type,shaderName:g.name,vertexShader:Ie,fragmentShader:K,defines:g.defines,customVertexShaderID:he,customFragmentShaderID:Ee,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:ot,batchingColor:ot&&N._colorsTexture!==null,instancing:Be,instancingColor:Be&&N.instanceColor!==null,instancingMorph:Be&&N.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ze,matcap:tt,envMap:Je,envMapMode:Je&&k.mapping,envMapPMREM:Te,envMapMaxLod:Te?De.length-1:null,envMapSize:Te?De[0].width:null,aoMap:Rt,lightMap:pt,bumpMap:$t,normalMap:St,displacementMap:Ht,emissiveMap:wt,normalMapObjectSpace:St&&g.normalMapType===hu,normalMapTangentSpace:St&&g.normalMapType===to,packedNormalMap:St&&g.normalMapType===to&&e4(g.normalMap.format),metalnessMap:un,roughnessMap:dn,anisotropy:tn,anisotropyMap:qe,clearcoat:H,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:Sn,diffuseRoughnessMap:re,dispersion:Ct,retroreflection:Lt,iridescence:pe,iridescenceMap:se,iridescenceThicknessMap:ce,sheen:Wt,sheenColorMap:me,sheenRoughnessMap:J,specularMap:ee,specularColorMap:le,specularIntensityMap:D,transmission:Le,transmissionMap:te,thicknessMap:Q,gradientMap:fe,opaque:g.transparent===!1&&g.blending===Ms&&g.alphaToCoverage===!1,alphaMap:oe,alphaTest:ue,alphaHash:ke,combine:g.combine,mapUv:ze&&f(g.map.channel),aoMapUv:Rt&&f(g.aoMap.channel),lightMapUv:pt&&f(g.lightMap.channel),bumpMapUv:$t&&f(g.bumpMap.channel),normalMapUv:St&&f(g.normalMap.channel),displacementMapUv:Ht&&f(g.displacementMap.channel),emissiveMapUv:wt&&f(g.emissiveMap.channel),metalnessMapUv:un&&f(g.metalnessMap.channel),roughnessMapUv:dn&&f(g.roughnessMap.channel),anisotropyMapUv:qe&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(g.sheenRoughnessMap.channel),specularMapUv:ee&&f(g.specularMap.channel),specularColorMapUv:le&&f(g.specularColorMap.channel),specularIntensityMapUv:D&&f(g.specularIntensityMap.channel),transmissionMapUv:te&&f(g.transmissionMap.channel),thicknessMapUv:Q&&f(g.thicknessMap.channel),alphaMapUv:oe&&f(g.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(St||tn),vertexNormals:!!A.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!A.attributes.uv&&(ze||oe),fog:!!C,useFog:g.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||A.attributes.normal===void 0&&St===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ve,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:de,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:B.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:ze&&g.map.isVideoTexture===!0&&ft.getTransfer(g.map.colorSpace)===Mt,decodeVideoTextureEmissive:wt&&g.emissiveMap.isVideoTexture===!0&&ft.getTransfer(g.emissiveMap.colorSpace)===Mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Qt,flipSided:g.side===Tn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Qe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&g.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function v(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)y.push(I),y.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(p(y,g),u(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function p(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function u(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let y=d[g.type],I;if(y){let P=Fi[y];I=Xs.clone(P.uniforms)}else I=g.uniforms;return I}function E(g,y){let I=h.get(y);return I!==void 0?++I.usedTimes:(I=new J5(i,y,g,s),c.push(I),h.set(y,I)),I}function M(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function T(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function n4(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i4(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,v,p,u){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:u},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=x,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=p,_.group=u),e++,_}function l(d,f,x,v,p,u,_){_.reversedDepth===!0&&(p=-p);let E=o(d,f,x,v,p,u);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):t.push(E)}function c(d,f,x,v,p,u){let _=o(d,f,x,v,p,u);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||i4),n.length>1&&n.sort(f||Gu),s.length>1&&s.sort(f||Gu)}function m(){for(let d=e,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function s4(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Vu,i.set(n,[a])):s>=r.length?(a=new Vu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function r4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Se};break;case"SpotLight":t={position:new F,direction:new F,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function a4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var o4=0;function l4(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c4(i){let e=new r4,t=a4(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new ht,a=new ht;function o(c){let h=0,m=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,x=0,v=0,p=0,u=0,_=0,E=0,M=0,w=0,T=0,g=0,y=0,I=0,P=0;c.sort(l4);for(let B=0,C=c.length;B<C;B++){let A=c[B],z=A.color,L=A.intensity,k=A.distance,$=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===si?$=A.shadow.map.texture:$=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=z.r*L,m+=z.g*L,d+=z.b*L;else if(A.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(A.sh.coefficients[V],L);P++}else if(A.isSunLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Z=A.shadow,ie=t.get(A);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[x]=ie,n.sunShadowMap[x]=$;let de=Z.getViewportCount();for(let Ie=0;Ie<de;Ie++)n.sunShadowMatrix[v+Ie]=Z.getMatrix(Ie),n.sunShadowCascade[v+Ie]=Z._cascadeData[Ie];v+=de,x++}n.sun[f]=V,f++}else if(A.isDirectionalLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Z=A.shadow,ie=t.get(A);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=A.shadow.matrix,w++}n.directional[p]=V,p++}else if(A.isSpotLight){let V=e.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(z).multiplyScalar(L),V.distance=k,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,n.spot[_]=V;let Z=A.shadow;if(A.map&&(n.spotLightMap[y]=A.map,y++,Z.updateMatrices(A),A.castShadow&&I++),n.spotLightMatrix[_]=Z.matrix,A.castShadow){let ie=t.get(A);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,n.spotShadow[_]=ie,n.spotShadowMap[_]=$,g++}_++}else if(A.isRectAreaLight){let V=e.get(A);V.color.copy(z).multiplyScalar(L),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),n.rectArea[E]=V,E++}else if(A.isPointLight){let V=e.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){let Z=A.shadow,ie=t.get(A);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,ie.shadowCameraNear=Z.camera.near,ie.shadowCameraFar=Z.camera.far,n.pointShadow[u]=ie,n.pointShadowMap[u]=$,n.pointShadowMatrix[u]=A.shadow.matrix,T++}n.point[u]=V,u++}else if(A.isHemisphereLight){let V=e.get(A);V.skyColor.copy(A.color).multiplyScalar(L),V.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[M]=V,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==u||N.spotLength!==_||N.rectAreaLength!==E||N.hemiLength!==M||N.numSunShadows!==x||N.numDirectionalShadows!==w||N.numPointShadows!==T||N.numSpotShadows!==g||N.numSpotMaps!==y||N.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=E,n.point.length=u,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,N.sunLength=f,N.directionalLength=p,N.pointLength=u,N.spotLength=_,N.rectAreaLength=E,N.hemiLength=M,N.numSunShadows=x,N.numDirectionalShadows=w,N.numPointShadows=T,N.numSpotShadows=g,N.numSpotMaps=y,N.numLightProbes=P,n.version=o4++)}function l(c,h){let m=0,d=0,f=0,x=0,v=0,p=0,u=h.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){let M=c[_];if(M.isSunLight){let w=n.sun[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(u),m++}else if(M.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(u),d++}else if(M.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(u),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(u),x++}else if(M.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(u),a.identity(),r.copy(M.matrixWorld),r.premultiply(u),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(u),f++}else if(M.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(u),p++}}}return{setup:o,setupView:l,state:n}}function Wu(i){let e=new c4(i),t=[],n=[],s=[];function r(m){h.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),s.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function c(m){e.setupView(t,m)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function h4(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Wu(i),e.set(s,[o])):r>=a.length?(o=new Wu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var u4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d4=`uniform sampler2D shadow_pass;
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
}`,f4=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],p4=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],qu=new ht,io=new F,mh=new F;function m4(i,e,t){let n=new Li,s=new ye,r=new ye,a=new vt,o=new yl,l=new bl,c={},h=t.maxTextureSize,m={[bs]:Tn,[Tn]:bs,[Qt]:Qt},d=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:u4,fragmentShader:d4}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ut;x.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ft(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let u=this.type;this.render=function(T,g,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===V0&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ni),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let C=u!==this.type;C&&g.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(z=>z.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,z=T.length;A<z;A++){let L=T[A],k=L.shadow;if(k===void 0){Ge("WebGLShadowMap:",L,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||C===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Hr){if(L.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Bt(s.x,s.y,{format:si,type:Vt,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),k.map.texture.name=L.name+".shadowMap",k.map.depthTexture=new es(s.x,s.y,Gn),k.map.depthTexture.name=L.name+".shadowMapDepth",k.map.depthTexture.format=Ji,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dt,k.map.depthTexture.magFilter=Dt}else L.isPointLight?(k.map=new ro(s.x),k.map.depthTexture=new Ua(s.x,Pn)):(k.map=new Bt(s.x,s.y),k.map.depthTexture=new es(s.x,s.y,Pn)),k.map.depthTexture.name=L.name+".shadowMap",k.map.depthTexture.format=Ji,this.type===Hs?(k.map.depthTexture.compareFunction=V?th:eh,k.map.depthTexture.minFilter=Nt,k.map.depthTexture.magFilter=Nt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dt,k.map.depthTexture.magFilter=Dt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();L.isPointLight!==!0&&k.updateMatrices(L,y);let ie=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let de=0;de<Z;de++){let Ie=k.getCamera(de);if(L.isPointLight){let K=k.camera,he=k.matrix,Ee=L.distance||K.far;Ee!==K.far&&(K.far=Ee,K.updateProjectionMatrix()),io.setFromMatrixPosition(L.matrixWorld),K.position.copy(io),mh.copy(K.position),mh.add(f4[de]),K.up.copy(p4[de]),K.lookAt(mh),K.updateMatrixWorld(),he.makeTranslation(-io.x,-io.y,-io.z),qu.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(qu,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,de),i.clear();else{de===0&&(i.setRenderTarget(k.map),i.clear());let K=k.getViewport(de);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),B.viewport(a)}n=k.getFrustum(de),M(g,y,Ie,L,ie,this.type)}k.isPointLightShadow!==!0&&this.type===Hr&&_(k,y),k.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(I,P,N)};function _(T,g){let y=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Bt(s.x,s.y,{format:si,type:Vt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,y,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,y,f,v,null)}function E(T,g,y,I){let P=null,N=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)P=N;else if(P=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=P.uuid,C=g.uuid,A=c[B];A===void 0&&(A={},c[B]=A);let z=A[C];z===void 0&&(z=P.clone(),A[C]=z,g.addEventListener("dispose",w)),P=z}if(P.visible=g.visible,P.wireframe=g.wireframe,I===Hr?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:m[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=i.properties.get(P);B.light=y}return P}function M(T,g,y,I,P,N){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Hr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let A=e.update(T),z=T.material;if(Array.isArray(z)){let L=A.groups;for(let k=0,$=L.length;k<$;k++){let V=L[k],Z=z[V.materialIndex];if(Z&&Z.visible){let ie=E(T,Z,I,N);T.onBeforeShadow(i,T,g,y,A,ie,V),i.renderBufferDirect(y,null,A,ie,T,V),T.onAfterShadow(i,T,g,y,A,ie,V)}}}else if(z.visible){let L=E(T,z,I,N);T.onBeforeShadow(i,T,g,y,A,L,null),i.renderBufferDirect(y,null,A,L,T,null),T.onAfterShadow(i,T,g,y,A,L,null)}}let C=T.children;for(let A=0,z=C.length;A<z;A++)M(C[A],g,y,I,P,N)}function w(T){T.target.removeEventListener("dispose",w);for(let y in c){let I=c[y],P=T.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function g4(i,e){function t(){let D=!1,te=new vt,Q=null,fe=new vt(0,0,0,0);return{setMask:function(oe){Q!==oe&&!D&&(i.colorMask(oe,oe,oe,oe),Q=oe)},setLocked:function(oe){D=oe},setClear:function(oe,ue,ke,Qe,ae){ae===!0&&(oe*=Qe,ue*=Qe,ke*=Qe),te.set(oe,ue,ke,Qe),fe.equals(te)===!1&&(i.clearColor(oe,ue,ke,Qe),fe.copy(te))},reset:function(){D=!1,Q=null,fe.set(-1,0,0,0)}}}function n(){let D=!1,te=!1,Q=null,fe=null,oe=null;return{setReversed:function(ue){if(te!==ue){let ke=e.get("EXT_clip_control");ue?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),te=ue;let Qe=oe;oe=null,this.setClear(Qe)}},getReversed:function(){return te},setTest:function(ue){ue?ve(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(ue){Q!==ue&&!D&&(i.depthMask(ue),Q=ue)},setFunc:function(ue){if(te&&(ue=yu[ue]),fe!==ue){switch(ue){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case al:i.depthFunc(i.GEQUAL);break;case ol:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=ue}},setLocked:function(ue){D=ue},setClear:function(ue){oe!==ue&&(oe=ue,te&&(ue=1-ue),i.clearDepth(ue))},reset:function(){D=!1,Q=null,fe=null,oe=null,te=!1}}}function s(){let D=!1,te=null,Q=null,fe=null,oe=null,ue=null,ke=null,Qe=null,ae=null;return{setTest:function(De){D||(De?ve(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(De){te!==De&&!D&&(i.stencilMask(De),te=De)},setFunc:function(De,Xe,_e){(Q!==De||fe!==Xe||oe!==_e)&&(i.stencilFunc(De,Xe,_e),Q=De,fe=Xe,oe=_e)},setOp:function(De,Xe,_e){(ue!==De||ke!==Xe||Qe!==_e)&&(i.stencilOp(De,Xe,_e),ue=De,ke=Xe,Qe=_e)},setLocked:function(De){D=De},setClear:function(De){ae!==De&&(i.clearStencil(De),ae=De)},reset:function(){D=!1,te=null,Q=null,fe=null,oe=null,ue=null,ke=null,Qe=null,ae=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},m={},d={},f=new WeakMap,x=[],v=null,p=!1,u=null,_=null,E=null,M=null,w=null,T=null,g=null,y=new Se(0,0,0),I=0,P=!1,N=null,B=null,C=null,A=null,z=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=$>=2);let Z=null,ie={},de=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),K=new vt().fromArray(de),he=new vt().fromArray(Ie);function Ee(D,te,Q,fe){let oe=new Uint8Array(4),ue=i.createTexture();i.bindTexture(D,ue),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Q;ke++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(te+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return ue}let Re={};Re[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(Tr),$t(!1),St(Dc),ve(i.CULL_FACE),Rt(ni);function ve(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Be(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ot(D,te){return d[D]!==te?(i.bindFramebuffer(D,te),d[D]=te,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function ze(D,te){let Q=x,fe=!1;if(D){Q=f.get(te),Q===void 0&&(Q=[],f.set(te,Q));let oe=D.textures;if(Q.length!==oe.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,ke=oe.length;ue<ke;ue++)Q[ue]=i.COLOR_ATTACHMENT0+ue;Q.length=oe.length,fe=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,fe=!0);fe&&i.drawBuffers(Q)}function tt(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let Je={[ns]:i.FUNC_ADD,[W0]:i.FUNC_SUBTRACT,[q0]:i.FUNC_REVERSE_SUBTRACT};Je[X0]=i.MIN,Je[Y0]=i.MAX;let Te={[j0]:i.ZERO,[Ya]:i.ONE,[Z0]:i.SRC_COLOR,[Fc]:i.SRC_ALPHA,[tu]:i.SRC_ALPHA_SATURATE,[Q0]:i.DST_COLOR,[K0]:i.DST_ALPHA,[$0]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[eu]:i.ONE_MINUS_DST_COLOR,[J0]:i.ONE_MINUS_DST_ALPHA,[nu]:i.CONSTANT_COLOR,[iu]:i.ONE_MINUS_CONSTANT_COLOR,[su]:i.CONSTANT_ALPHA,[ru]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(D,te,Q,fe,oe,ue,ke,Qe,ae,De){if(D===ni){p===!0&&(Be(i.BLEND),p=!1);return}if(p===!1&&(ve(i.BLEND),p=!0),D!==kl){if(D!==u||De!==P){if((_!==ns||w!==ns)&&(i.blendEquation(i.FUNC_ADD),_=ns,w=ns),De)switch(D){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFunc(i.ONE,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",D);break}else switch(D){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nc:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",D);break}E=null,M=null,T=null,g=null,y.set(0,0,0),I=0,u=D,P=De}return}oe=oe||te,ue=ue||Q,ke=ke||fe,(te!==_||oe!==w)&&(i.blendEquationSeparate(Je[te],Je[oe]),_=te,w=oe),(Q!==E||fe!==M||ue!==T||ke!==g)&&(i.blendFuncSeparate(Te[Q],Te[fe],Te[ue],Te[ke]),E=Q,M=fe,T=ue,g=ke),(Qe.equals(y)===!1||ae!==I)&&(i.blendColor(Qe.r,Qe.g,Qe.b,ae),y.copy(Qe),I=ae),u=D,P=!1}function pt(D,te){D.side===Qt?Be(i.CULL_FACE):ve(i.CULL_FACE);let Q=D.side===Tn;te&&(Q=!Q),$t(Q),D.blending===Ms&&D.transparent===!1?Rt(ni):Rt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let fe=D.stencilWrite;o.setTest(fe),fe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),wt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(D){N!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),N=D)}function St(D){D!==H0?(ve(i.CULL_FACE),D!==B&&(D===Dc?i.cullFace(i.BACK):D===G0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),B=D}function Ht(D){D!==C&&(k&&i.lineWidth(D),C=D)}function wt(D,te,Q){D?(ve(i.POLYGON_OFFSET_FILL),(A!==te||z!==Q)&&(A=te,z=Q,a.getReversed()&&(te=-te,Q=-Q),i.polygonOffset(te,Q))):Be(i.POLYGON_OFFSET_FILL)}function un(D){D?ve(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function dn(D){D===void 0&&(D=i.TEXTURE0+L-1),Z!==D&&(i.activeTexture(D),Z=D)}function tn(D,te,Q){Q===void 0&&(Z===null?Q=i.TEXTURE0+L-1:Q=Z);let fe=ie[Q];fe===void 0&&(fe={type:void 0,texture:void 0},ie[Q]=fe),(fe.type!==D||fe.texture!==te)&&(Z!==Q&&(i.activeTexture(Q),Z=Q),i.bindTexture(D,te||Re[D]),fe.type=D,fe.texture=te)}function H(){let D=ie[Z];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Sn(){try{i.compressedTexImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function Lt(){try{i.texSubImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function pe(){try{i.texSubImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function qe(){try{i.texStorage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function R(){try{i.texStorage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function b(){try{i.texImage2D(...arguments)}catch(D){Ye("WebGLState:",D)}}function X(){try{i.texImage3D(...arguments)}catch(D){Ye("WebGLState:",D)}}function re(D){return m[D]!==void 0?m[D]:i.getParameter(D)}function se(D,te){m[D]!==te&&(i.pixelStorei(D,te),m[D]=te)}function ce(D){K.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function me(D){he.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),he.copy(D))}function J(D,te){let Q=c.get(te);Q===void 0&&(Q=new WeakMap,c.set(te,Q));let fe=Q.get(D);fe===void 0&&(fe=i.getUniformBlockIndex(te,D.name),i.uniformBlockBinding(te,fe,fe),Q.set(D,fe))}function ee(D,te,Q){let oe=c.get(te).get(D);l[oe]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,Q),l[oe]=Q)}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},Z=null,ie={},d={},l={},f=new WeakMap,x=[],v=null,p=!1,u=null,_=null,E=null,M=null,w=null,T=null,g=null,y=new Se(0,0,0),I=0,P=!1,N=null,B=null,C=null,A=null,z=null,K.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Be,bindFramebuffer:ot,drawBuffers:ze,useProgram:tt,setBlending:Rt,setMaterial:pt,setFlipSided:$t,setCullFace:St,setLineWidth:Ht,setPolygonOffset:wt,setScissorTest:un,activeTexture:dn,bindTexture:tn,unbindTexture:H,compressedTexImage2D:Sn,compressedTexImage3D:Ct,texImage2D:b,texImage3D:X,pixelStorei:se,getParameter:re,updateUBOMapping:J,uniformBlockBinding:ee,texStorage2D:qe,texStorage3D:R,texSubImage2D:Lt,texSubImage3D:pe,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Le,scissor:ce,viewport:me,reset:le}}function x4(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,m=new Set,d,f=new WeakMap,x=new Set,v=new FinalizationRegistry(R=>x.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(R,b){return p?new OffscreenCanvas(R,b):Sa("canvas")}function _(R,b,X){let re=1,se=qe(R);if((se.width>X||se.height>X)&&(re=X/Math.max(se.width,se.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ce=Math.floor(re*se.width),me=Math.floor(re*se.height);d===void 0&&(d=u(ce,me));let J=b?u(ce,me):d;return J.width=ce,J.height=me,J.getContext("2d").drawImage(R,0,0,ce,me),Ge("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ce+"x"+me+")."),J}else return"data"in R&&Ge("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function E(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,b,X,re,se,ce=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;re&&(me=e.get("EXT_texture_norm16"),me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===i.RED&&(X===i.FLOAT&&(J=i.R32F),X===i.HALF_FLOAT&&(J=i.R16F),X===i.UNSIGNED_BYTE&&(J=i.R8),X===i.UNSIGNED_SHORT&&me&&(J=me.R16_EXT),X===i.SHORT&&me&&(J=me.R16_SNORM_EXT)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.R8UI),X===i.UNSIGNED_SHORT&&(J=i.R16UI),X===i.UNSIGNED_INT&&(J=i.R32UI),X===i.BYTE&&(J=i.R8I),X===i.SHORT&&(J=i.R16I),X===i.INT&&(J=i.R32I)),b===i.RG&&(X===i.FLOAT&&(J=i.RG32F),X===i.HALF_FLOAT&&(J=i.RG16F),X===i.UNSIGNED_BYTE&&(J=i.RG8),X===i.UNSIGNED_SHORT&&me&&(J=me.RG16_EXT),X===i.SHORT&&me&&(J=me.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RG8UI),X===i.UNSIGNED_SHORT&&(J=i.RG16UI),X===i.UNSIGNED_INT&&(J=i.RG32UI),X===i.BYTE&&(J=i.RG8I),X===i.SHORT&&(J=i.RG16I),X===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGB8UI),X===i.UNSIGNED_SHORT&&(J=i.RGB16UI),X===i.UNSIGNED_INT&&(J=i.RGB32UI),X===i.BYTE&&(J=i.RGB8I),X===i.SHORT&&(J=i.RGB16I),X===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),X===i.UNSIGNED_INT&&(J=i.RGBA32UI),X===i.BYTE&&(J=i.RGBA8I),X===i.SHORT&&(J=i.RGBA16I),X===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(X===i.UNSIGNED_SHORT&&me&&(J=me.RGB16_EXT),X===i.SHORT&&me&&(J=me.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){let ee=ce?Ma:ft.getTransfer(se);X===i.FLOAT&&(J=i.RGBA32F),X===i.HALF_FLOAT&&(J=i.RGBA16F),X===i.UNSIGNED_BYTE&&(J=ee===Mt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&me&&(J=me.RGBA16_EXT),X===i.SHORT&&me&&(J=me.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function g(R,b){let X;return R?b===null||b===Pn||b===Vs?X=i.DEPTH24_STENCIL8:b===Gn?X=i.DEPTH32F_STENCIL8:b===Ss&&(X=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Pn||b===Vs?X=i.DEPTH_COMPONENT24:b===Gn?X=i.DEPTH_COMPONENT32F:b===Ss&&(X=i.DEPTH_COMPONENT16),X}function y(R,b){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Dt&&R.minFilter!==Nt?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function I(R){let b=new WeakRef(R);n.get(R).__ref=b,x.add(b),v.register(R,b,b)}function P(R){let b=n.get(R).__ref;b!==void 0&&(x.delete(b),v.unregister(b))}function N(R){C(R.target)}function B(R){A(R.target)}function C(R){R.removeEventListener("dispose",N),P(R),L(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&m.delete(R)}function A(R){R.removeEventListener("dispose",B),P(R),$(R)}function z(){for(let R of x){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?A(b):C(b))}x.clear(),m.clear()}function L(R){let b=n.get(R);if(b.__webglInit===void 0)return;let X=R.source,re=f.get(X);if(re){let se=re[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&k(R),Object.keys(re).length===0&&f.delete(X)}n.remove(R)}function k(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let X=R.source,re=f.get(X);delete re[b.__cacheKey],a.memory.textures--}function $(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&C(X),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(b.__webglFramebuffer[se]))for(let ce=0;ce<b.__webglFramebuffer[se].length;ce++)i.deleteFramebuffer(b.__webglFramebuffer[se][ce]);else i.deleteFramebuffer(b.__webglFramebuffer[se]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[se])}else{if(Array.isArray(b.__webglFramebuffer))for(let se=0;se<b.__webglFramebuffer.length;se++)i.deleteFramebuffer(b.__webglFramebuffer[se]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let se=0;se<b.__webglColorRenderbuffer.length;se++)b.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[se]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let re=R.textures;for(let se=0,ce=re.length;se<ce;se++){let me=n.get(re[se]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(re[se])}n.remove(R)}let V=0;function Z(){V=0}function ie(){return V}function de(R){V=R}function Ie(){let R=V;return R>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,R}function K(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function he(R,b){let X=n.get(R);if(R.isVideoTexture&&Wt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let re=R.image;if(re===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(X,R,b);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function Ee(R,b){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){pt(X,R,b);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function Re(R,b){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){pt(X,R,b);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function ve(R,b){let X=n.get(R);if(R.version>0&&X.__version!==R.version){$t(X,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}let Be={[Ar]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[cl]:i.MIRRORED_REPEAT},ot={[Dt]:i.NEAREST,[lu]:i.NEAREST_MIPMAP_NEAREST,[ja]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[Vr]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},ze={[du]:i.NEVER,[nh]:i.ALWAYS,[fu]:i.LESS,[eh]:i.LEQUAL,[pu]:i.EQUAL,[th]:i.GEQUAL,[mu]:i.GREATER,[gu]:i.NOTEQUAL};function tt(R,b){if(b.type===Gn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Nt||b.magFilter===Vr||b.magFilter===ja||b.magFilter===Hn||b.minFilter===Nt||b.minFilter===Vr||b.minFilter===ja||b.minFilter===Hn)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Be[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Be[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Be[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ot[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ot[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ze[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Dt||b.minFilter!==ja&&b.minFilter!==Hn||b.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Je(R,b){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",N),I(b));let re=b.source,se=f.get(re);se===void 0&&(se={},f.set(re,se));let ce=K(b);if(ce!==R.__cacheKey){se[ce]===void 0&&(se[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),se[ce].usedTimes++;let me=se[R.__cacheKey];me!==void 0&&(se[R.__cacheKey].usedTimes--,me.usedTimes===0&&k(b)),R.__cacheKey=ce,R.__webglTexture=se[ce].texture}return X}function Te(R,b,X){return Math.floor(Math.floor(R/X)/b)}function Rt(R,b,X,re){let ce=R.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,X,re,b.data);else{ce.sort((D,te)=>D.start-te.start);let me=0;for(let D=1;D<ce.length;D++){let te=ce[me],Q=ce[D],fe=te.start+te.count,oe=Te(Q.start,b.width,4),ue=Te(te.start,b.width,4);Q.start<=fe+1&&oe===ue&&Te(Q.start+Q.count-1,b.width,4)===oe?te.count=Math.max(te.count,Q.start+Q.count-te.start):(++me,ce[me]=Q)}ce.length=me+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let D=0,te=ce.length;D<te;D++){let Q=ce[D],fe=Math.floor(Q.start/4),oe=Math.ceil(Q.count/4),ue=fe%b.width,ke=Math.floor(fe/b.width),Qe=oe,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,ue,ke,Qe,ae,X,re,b.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function pt(R,b,X){let re=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(re=i.TEXTURE_3D);let se=Je(R,b),ce=b.source;t.bindTexture(re,R.__webglTexture,i.TEXTURE0+X);let me=n.get(ce);if(ce.version!==me.__version||se===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ae=ft.getPrimaries(ft.workingColorSpace),De=b.colorSpace===ss?null:ft.getPrimaries(b.colorSpace),Xe=b.colorSpace===ss||ae===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=_(b.image,!1,s.maxTextureSize);ee=Le(b,ee);let le=r.convert(b.format,b.colorSpace),D=r.convert(b.type),te=T(b.internalFormat,le,D,b.normalized,b.colorSpace,b.isVideoTexture);tt(re,b);let Q,fe=b.mipmaps,oe=b.isVideoTexture!==!0,ue=me.__version===void 0||se===!0,ke=ce.dataReady,Qe=y(b,ee);if(b.isDepthTexture)te=g(b.format===is,b.type),ue&&(oe?t.texStorage2D(i.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,le,D,null));else if(b.isDataTexture)if(fe.length>0){oe&&ue&&t.texStorage2D(i.TEXTURE_2D,Qe,te,fe[0].width,fe[0].height);for(let ae=0,De=fe.length;ae<De;ae++)Q=fe[ae],oe?ke&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Q.width,Q.height,le,D,Q.data):t.texImage2D(i.TEXTURE_2D,ae,te,Q.width,Q.height,0,le,D,Q.data);b.generateMipmaps=!1}else oe?(ue&&t.texStorage2D(i.TEXTURE_2D,Qe,te,ee.width,ee.height),ke&&Rt(b,ee,le,D)):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,le,D,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){oe&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,te,fe[0].width,fe[0].height,ee.depth);for(let ae=0,De=fe.length;ae<De;ae++)if(Q=fe[ae],b.format!==en)if(le!==null)if(oe){if(ke)if(b.layerUpdates.size>0){let Xe=fh(Q.width,Q.height,b.format,b.type);for(let _e of b.layerUpdates){let rt=Q.data.subarray(_e*Xe/Q.data.BYTES_PER_ELEMENT,(_e+1)*Xe/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,_e,Q.width,Q.height,1,le,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Q.width,Q.height,ee.depth,le,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,te,Q.width,Q.height,ee.depth,0,Q.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Q.width,Q.height,ee.depth,le,D,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,te,Q.width,Q.height,ee.depth,0,le,D,Q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{oe&&ue&&t.texStorage2D(i.TEXTURE_2D,Qe,te,fe[0].width,fe[0].height);for(let ae=0,De=fe.length;ae<De;ae++)Q=fe[ae],b.format!==en?le!==null?oe?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Q.width,Q.height,le,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,te,Q.width,Q.height,0,Q.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ke&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Q.width,Q.height,le,D,Q.data):t.texImage2D(i.TEXTURE_2D,ae,te,Q.width,Q.height,0,le,D,Q.data)}else if(b.isDataArrayTexture)if(oe){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,te,ee.width,ee.height,ee.depth),ke)if(b.layerUpdates.size>0){let ae=fh(ee.width,ee.height,b.format,b.type);for(let De of b.layerUpdates){let Xe=ee.data.subarray(De*ae/ee.data.BYTES_PER_ELEMENT,(De+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,ee.width,ee.height,1,le,D,Xe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,le,D,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,le,D,ee.data);else if(b.isData3DTexture)oe?(ue&&t.texStorage3D(i.TEXTURE_3D,Qe,te,ee.width,ee.height,ee.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,le,D,ee.data)):t.texImage3D(i.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,le,D,ee.data);else if(b.isFramebufferTexture){if(ue)if(oe)t.texStorage2D(i.TEXTURE_2D,Qe,te,ee.width,ee.height);else{let ae=ee.width,De=ee.height;for(let Xe=0;Xe<Qe;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,te,ae,De,0,le,D,null),ae>>=1,De>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ee.parentNode!==ae){ae.appendChild(ee),m.add(b),ae.onpaint=De=>{let Xe=De.changedElements;for(let _e of m)Xe.includes(_e.image)&&(_e.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let Xe=i.RGBA,_e=i.RGBA,rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,_e,rt,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(oe&&ue){let ae=qe(fe[0]);t.texStorage2D(i.TEXTURE_2D,Qe,te,ae.width,ae.height)}for(let ae=0,De=fe.length;ae<De;ae++)Q=fe[ae],oe?ke&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,le,D,Q):t.texImage2D(i.TEXTURE_2D,ae,te,le,D,Q);b.generateMipmaps=!1}else if(oe){if(ue){let ae=qe(ee);t.texStorage2D(i.TEXTURE_2D,Qe,te,ae.width,ae.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,D,ee)}else t.texImage2D(i.TEXTURE_2D,0,te,le,D,ee);E(b)&&b.mipmapsAutoUpdate===!0&&M(re),me.__version=ce.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function $t(R,b,X){if(b.image.length!==6)return;let re=Je(R,b),se=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let ce=n.get(se);if(se.version!==ce.__version||re===!0){t.activeTexture(i.TEXTURE0+X);let me=ft.getPrimaries(ft.workingColorSpace),J=b.colorSpace===ss?null:ft.getPrimaries(b.colorSpace),ee=b.colorSpace===ss||me===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let le=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,te=[];for(let _e=0;_e<6;_e++)!le&&!D?te[_e]=_(b.image[_e],!0,s.maxCubemapSize):te[_e]=D?b.image[_e].image:b.image[_e],te[_e]=Le(b,te[_e]);let Q=te[0],fe=r.convert(b.format,b.colorSpace),oe=r.convert(b.type),ue=T(b.internalFormat,fe,oe,b.normalized,b.colorSpace),ke=b.isVideoTexture!==!0,Qe=ce.__version===void 0||re===!0,ae=se.dataReady,De=y(b,Q);tt(i.TEXTURE_CUBE_MAP,b);let Xe;if(b.isDepthTexture){if(ue=g(b.format===is,b.type),Qe)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,Q.width,Q.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,Q.width,Q.height,0,fe,oe,null)}else if(le){ke&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,ue,Q.width,Q.height);for(let _e=0;_e<6;_e++){Xe=te[_e].mipmaps;for(let rt=0;rt<Xe.length;rt++){let Kt=Xe[rt];b.format!==en?fe!==null?ke?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt,0,0,Kt.width,Kt.height,fe,Kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt,ue,Kt.width,Kt.height,0,Kt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt,0,0,Kt.width,Kt.height,fe,oe,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt,ue,Kt.width,Kt.height,0,fe,oe,Kt.data)}}}else{if(Xe=b.mipmaps,ke&&Qe){Xe.length>0&&De++;let _e=qe(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,ue,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(D){ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,te[_e].width,te[_e].height,fe,oe,te[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,te[_e].width,te[_e].height,0,fe,oe,te[_e].data);for(let rt=0;rt<Xe.length;rt++){let xn=Xe[rt].image[_e].image;ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt+1,0,0,xn.width,xn.height,fe,oe,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt+1,ue,xn.width,xn.height,0,fe,oe,xn.data)}}else{ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,oe,te[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,fe,oe,te[_e]);for(let rt=0;rt<Xe.length;rt++){let Kt=Xe[rt];ke?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt+1,0,0,fe,oe,Kt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,rt+1,ue,fe,oe,Kt.image[_e])}}}E(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ce.__version=se.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function St(R,b,X,re,se,ce){let me=r.convert(X.format,X.colorSpace),J=r.convert(X.type),ee=T(X.internalFormat,me,J,X.normalized,X.colorSpace),le=n.get(b),D=n.get(X);if(D.__renderTarget=b,!le.__hasExternalTextures){let te=Math.max(1,b.width>>ce),Q=Math.max(1,b.height>>ce);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ce,ee,te,Q,b.depth,0,me,J,null):t.texImage2D(se,ce,ee,te,Q,0,me,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),pe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,se,D.__webglTexture,0,Lt(b)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,se,D.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(R,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let re=b.depthTexture,se=re&&re.isDepthTexture?re.type:null,ce=g(b.stencilBuffer,se),me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(b),ce,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(b),ce,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ce,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,R)}else{let re=b.textures;for(let se=0;se<re.length;se++){let ce=re[se],me=r.convert(ce.format,ce.colorSpace),J=r.convert(ce.type),ee=T(ce.internalFormat,me,J,ce.normalized,ce.colorSpace);pe(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(b),ee,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(b),ee,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ee,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(R,b,X){let re=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(b.depthTexture);se.__renderTarget=b;let ce=re?b.depthTexture.image[0]:b.depthTexture.image;(!se.__webglTexture||ce.width!==b.width||ce.height!==b.height)&&(ce.width=b.width,ce.height=b.height,b.depthTexture.needsUpdate=!0),re?ve(b.depthTexture,0):he(b.depthTexture,0);let me=se.__webglTexture,J=Lt(b),ee=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,le=b.depthTexture.format===is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ji)pe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ee,me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,le,ee,me,0);else if(b.depthTexture.format===is)pe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,ee,me,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,le,ee,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(R){let b=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),re){let se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",se)};re.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=re}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let re=0;re<6;re++)wt(b.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?wt(b.__webglFramebuffer[0],R,0):wt(b.__webglFramebuffer,R,0);else if(X){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=i.createRenderbuffer(),Ht(b.__webglDepthbuffer[re],R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ce)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ht(b.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dn(R,b,X){let re=n.get(R);b!==void 0&&St(re.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&un(R)}function tn(R){let b=R.texture,X=n.get(R),re=n.get(b);R.addEventListener("dispose",B),I(R);let se=R.textures,ce=R.isWebGLCubeRenderTarget===!0,me=se.length>1;if(me||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=b.version,a.memory.textures++),ce){X.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){X.__webglFramebuffer[J]=[];for(let ee=0;ee<b.mipmaps.length;ee++)X.__webglFramebuffer[J][ee]=i.createFramebuffer()}else X.__webglFramebuffer[J]=i.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)X.__webglFramebuffer[J]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(me)for(let J=0,ee=se.length;J<ee;J++){let le=n.get(se[J]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&pe(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let J=0;J<se.length;J++){let ee=se[J];X.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[J]);let le=r.convert(ee.format,ee.colorSpace),D=r.convert(ee.type),te=T(ee.internalFormat,le,D,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),Q=Lt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,te,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,X.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),tt(i.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)St(X.__webglFramebuffer[J][ee],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else St(X.__webglFramebuffer[J],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);E(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(me){for(let J=0,ee=se.length;J<ee;J++){let le=se[J],D=n.get(le),te=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,D.__webglTexture),tt(te,le),St(X.__webglFramebuffer,R,le,i.COLOR_ATTACHMENT0+J,te,0),E(le)&&M(te)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,re.__webglTexture),tt(J,b),b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)St(X.__webglFramebuffer[ee],R,b,i.COLOR_ATTACHMENT0,J,ee);else St(X.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,J,0);E(b)?M(J):b.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&un(R)}function H(R){let b=R.textures;for(let X=0,re=b.length;X<re;X++){let se=b[X];if(E(se)&&se.mipmapsAutoUpdate===!0){let ce=w(R),me=n.get(se).__webglTexture;t.bindTexture(ce,me),M(ce),t.unbindTexture()}}}let Sn=[];function Ct(R){if(R.samples>0){if(pe(R)===!1){let b=R.textures,X=R.width,re=R.height,se=i.COLOR_BUFFER_BIT,ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(R),J=b.length>1;if(J)for(let le=0;le<b.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let le=0;le<b.length;le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[le]);let D=n.get(b[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,X,re,0,0,X,re,se,i.NEAREST),l===!0&&(Sn.length=0,Sn.push(i.COLOR_ATTACHMENT0+le),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Sn.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Sn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let le=0;le<b.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,me.__webglColorRenderbuffer[le]);let D=n.get(b[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Lt(R){return Math.min(s.maxSamples,R.samples)}function pe(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Wt(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Le(R,b){let X=R.colorSpace,re=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==ba&&X!==ss&&(ft.getTransfer(X)===Mt?(re!==en||se!==on)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",X)),b}function qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=Z,this.getTextureUnits=ie,this.setTextureUnits=de,this.setTexture2D=he,this.setTexture2DArray=Ee,this.setTexture3D=Re,this.setTextureCube=ve,this.rebindTextures=dn,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=St,this.useMultisampledRTT=pe,this.dispose=z}function v4(i,e){function t(n,s=ss){let r,a=ft.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yc)return i.BYTE;if(n===jc)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Vt)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===Jc)return i.RGB;if(n===en)return i.RGBA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===Qc)return i.RED;if(n===Wr)return i.RED_INTEGER;if(n===si)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===Ws)return i.RGBA_INTEGER;if(n===Za||n===$a||n===Ka||n===Ja)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Gl||n===Vl||n===Wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Xl||n===Yl||n===jl||n===Zl||n===Qa||n===$l)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Xl)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jl)return r.COMPRESSED_R11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qa)return r.COMPRESSED_RG11_EAC;if(n===$l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kl||n===Jl||n===Ql||n===e1||n===t1||n===n1||n===i1||n===s1||n===r1||n===a1||n===o1||n===l1||n===c1||n===h1)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===e1)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===t1)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===n1)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===i1)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===s1)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===r1)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===a1)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===o1)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===l1)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===c1)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===h1)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===u1||n===d1||n===f1)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===u1)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===d1)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===f1)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===p1||n===m1||n===eo||n===g1)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===p1)return r.COMPRESSED_RED_RGTC1_EXT;if(n===m1)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===g1)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y4=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:_4,fragmentShader:y4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Oa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,d=null,f=null,x=null,v=typeof XRWebGLBinding<"u",p=new Mh,u={},_=t.getContextAttributes(),E=null,M=null,w=[],T=[],g=new ye,y=null,I=null,P=new yn;P.viewport=new vt;let N=new yn;N.viewport=new vt;let B=[P,N],C=new Ll,A=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let he=w[K];return he===void 0&&(he=new Lr,w[K]=he),he.getTargetRaySpace()},this.getControllerGrip=function(K){let he=w[K];return he===void 0&&(he=new Lr,w[K]=he),he.getGripSpace()},this.getHand=function(K){let he=w[K];return he===void 0&&(he=new Lr,w[K]=he),he.getHandSpace()};function L(K){let he=T.indexOf(K.inputSource);if(he===-1)return;let Ee=w[he];Ee!==void 0&&(Ee.update(K.inputSource,K.frame,c||a),Ee.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let K=0;K<w.length;K++){let he=T[K];he!==null&&(T[K]=null,w[K].disconnect(he))}A=null,z=null,p.reset();for(let K in u)delete u[K];if(e.setRenderTarget(E),f=null,d=null,m=null,s=null,M=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return m===null&&v&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Re=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=_.stencil?is:Ji,Re=_.stencil?Vs:Pn);let Be={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(Be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Bt(d.textureWidth,d.textureHeight,{format:en,type:on,depthTexture:new es(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Bt(f.framebufferWidth,f.framebufferHeight,{format:en,type:on,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(K){for(let he=0;he<K.removed.length;he++){let Ee=K.removed[he],Re=T.indexOf(Ee);Re>=0&&(T[Re]=null,w[Re].disconnect(Ee))}for(let he=0;he<K.added.length;he++){let Ee=K.added[he],Re=T.indexOf(Ee);if(Re===-1){for(let Be=0;Be<w.length;Be++)if(Be>=T.length){T.push(Ee),Re=Be;break}else if(T[Be]===null){T[Be]=Ee,Re=Be;break}if(Re===-1)break}let ve=w[Re];ve&&ve.connect(Ee)}}function V(K,he){he===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(he.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let he=K.near,Ee=K.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),C.near=N.near=P.near=he,C.far=N.far=P.far=Ee,(A!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),A=C.near,z=C.far),C.layers.mask=K.layers.mask|6,P.layers.mask=C.layers.mask&-5,N.layers.mask=C.layers.mask&-3;let Re=K.parent,ve=C.cameras;V(C,Re);for(let Be=0;Be<ve.length;Be++)V(ve[Be],Re);C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),Z(K,C,Re)};function Z(K,he,Ee){Ee===null?K.matrix.copy(he.matrixWorld):(K.matrix.copy(Ee.matrixWorld),K.matrix.invert(),K.matrix.multiply(he.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(he.projectionMatrix),K.projectionMatrixInverse.copy(he.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Pr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(K){return u[K]};let ie=null;function de(K,he){if(h=he.getViewerPose(c||a),x=he,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Re=!1;Ee.length!==C.cameras.length&&(C.cameras.length=0,Re=!0);for(let ze=0;ze<Ee.length;ze++){let tt=Ee[ze],Je=null;if(f!==null)Je=f.getViewport(tt);else{let Rt=m.getViewSubImage(d,tt);Je=Rt.viewport,ze===0&&(e.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(M))}let Te=B[ze];Te===void 0&&(Te=new yn,Te.layers.enable(ze),Te.viewport=new vt,B[ze]=Te),Te.matrix.fromArray(tt.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(tt.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Je.x,Je.y,Je.width,Je.height),ze===0&&(C.matrix.copy(Te.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Re===!0&&C.cameras.push(Te)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){m=n.getBinding();let ze=m.getDepthInformation(Ee[0]);ze&&ze.isValid&&ze.texture&&p.init(ze,s.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),m=n.getBinding();for(let ze=0;ze<Ee.length;ze++){let tt=Ee[ze].camera;if(tt){let Je=u[tt];Je||(Je=new Fa,u[tt]=Je);let Te=m.getCameraImage(tt);Je.sourceTexture=Te}}}}for(let Ee=0;Ee<w.length;Ee++){let Re=T[Ee],ve=w[Ee];Re!==null&&ve!==void 0&&ve.update(Re,he,c||a)}ie&&ie(K,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),x=null}let Ie=new Xu;Ie.setAnimationLoop(de),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}},b4=new ht,nd=new je;nd.set(-1,0,0,0,1,0,0,0,1);function M4(i,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,hh(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,_,E,M){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(p,u):u.isMeshLambertMaterial?(r(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(p,u),m(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(p,u),d(p,u),u.isMeshPhysicalMaterial&&f(p,u,M)):u.isMeshMatcapMaterial?(r(p,u),x(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),v(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,_,E):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Tn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Tn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let _=e.get(u),E=_.envMap,M=_.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(b4.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(nd),p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,_,E){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*_,p.scale.value=E*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function m(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function f(p,u,_){p.ior.value=u.ior,u.diffuseRoughness>0&&(p.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Tn&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.retroreflectivity>0&&(p.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,u){u.matcap&&(p.matcap.value=u.matcap)}function v(p,u){let _=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S4(i,e,t,n){let s={},r={};function a(_,E){let M=E.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,E){let M=s[_.id];M===void 0&&(x(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let w=E.program;n.updateUBOMapping(_,w);let T=e.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let E=i.createBuffer(),M=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(_){let E=s[_.id],M=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,g=M.length;T<g;T++){let y=M[T];if(Array.isArray(y))for(let I=0,P=y.length;I<P;I++)h(y[I],T,I,w);else h(y,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,E,M,w){if(d(_,E,M,w)===!0){let T=_.__offset,g=_.value;if(Array.isArray(g)){let y=0;for(let I=0;I<g.length;I++){let P=g[I],N=v(P,!0);m(P,_.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function m(_,E,M){typeof _=="number"||typeof _=="boolean"?E[M]=_:_.isMatrix3?(E[M]=_.elements[0],E[M+1]=_.elements[1],E[M+2]=_.elements[2],E[M+3]=0,E[M+4]=_.elements[3],E[M+5]=_.elements[4],E[M+6]=_.elements[5],E[M+7]=0,E[M+8]=_.elements[6],E[M+9]=_.elements[7],E[M+10]=_.elements[8],E[M+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-M),M):_.toArray(E,M)}function d(_,E,M,w){let T=_.value,g=E+"_"+M;if(Array.isArray(T)){w[g]===void 0&&(w[g]=[]);let y=w[g],I=!1;for(let P=0;P<T.length;P++)f(T[P],y,P)===!0&&(I=!0);return I}return f(T,w,g)}function f(_,E,M){if(E[M]===void 0)return typeof _=="number"||typeof _=="boolean"?E[M]=_:ArrayBuffer.isView(_)?E[M]=_.slice():E[M]=_.clone(),!0;{let w=E[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return E[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function x(_){let E=_.uniforms,M=0,w=16;for(let g=0,y=E.length;g<y;g++){let I=Array.isArray(E[g])?E[g]:[E[g]];for(let P=0,N=I.length;P<N;P++){let B=I[P],C=Array.isArray(B.value)?B.value:[B.value],A=Array.isArray(E[g])||Array.isArray(B.value),z=M;for(let k=0,$=C.length;k<$;k++){let V=C[k],Z=v(V,A),ie=M%w,de=ie%Z.boundary,Ie=ie+de;M+=de,Ie!==0&&w-Ie<Z.storage&&(M+=w-Ie),k===0&&(z=M),M+=Z.storage}let L=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new L((M-z)/Float32Array.BYTES_PER_ELEMENT),B.__offset=z}}let T=M%w;return T>0&&(M+=w-T),_.__size=M,_.__cache={},this}function v(_,E){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let E=_.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function u(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:u}}var w4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function E4(){return Ui===null&&(Ui=new Qn(w4,16,16,si,Vt),Ui.name="DFG_LUT",Ui.minFilter=Nt,Ui.magFilter=Nt,Ui.wrapS=Ci,Ui.wrapT=Ci,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var b1=class{constructor(e={}){let{canvas:t=xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:f=on}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=f,p=new Set([Ws,Bl,Wr]),u=new Set([on,Pn,Ss,Vs,zl,Ol]),_=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,T=null,g=[],y=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,B=null,C=null,A=null,z=null;this._outputColorSpace=Fn;let L=0,k=0,$=null,V=-1,Z=null,ie=new vt,de=new vt,Ie=null,K=new Se(0),he=0,Ee=t.width,Re=t.height,ve=1,Be=null,ot=null,ze=new vt(0,0,Ee,Re),tt=new vt(0,0,Ee,Re),Je=!1,Te=new Li,Rt=new pl,pt=!1,$t=!1,St=new ht,Ht=new F,wt=new vt,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dn=!1;function tn(){return $===null?ve:1}let H=n;function Sn(S,O){return t.getContext(S,O)}let Ct,Lt,pe,Wt,Le,qe,R,b,X,re,se,ce,me,J,ee,le,D,te,Q,fe,oe,ue,ke;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),H===null){let O="webgl2";if(H=Sn(O,S),H===null)throw Sn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(S){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ye("WebGLRenderer: "+S.message),S}function Qe(){Ct=new Um(H),Ct.init(),oe=new v4(H,Ct),Lt=new Em(H,Ct,e,oe),pe=new g4(H,Ct),Lt.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),C=H.createFramebuffer(),A=H.createFramebuffer(),z=H.createFramebuffer(),Wt=new Om(H),Le=new n4,qe=new x4(H,Ct,pe,Le,Lt,oe,Wt),R=new Nm(P),b=new H2(H),ue=new Sm(H,b),X=new Fm(H,b,Wt,ue),re=new Hm(H,X,b,ue,Wt),te=new Bm(H,Lt,qe),ee=new Tm(Le),se=new t4(P,R,Ct,Lt,ue,ee),ce=new M4(P,Le),me=new s4,J=new h4(Ct),D=new Mm(P,R,pe,re,x,l),le=new m4(P,re,Lt),ke=new S4(H,Wt,Lt,pe),Q=new wm(H,Ct,Wt),fe=new zm(H,Ct,Wt),Wt.programs=se.programs,P.capabilities=Lt,P.extensions=Ct,P.properties=Le,P.renderLists=me,P.shadowMap=le,P.state=pe,P.info=Wt}v!==on&&(I=new Vm(v,t.width,t.height,o,s,r));let ae=new Sh(P,H);this.xr=ae,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let S=Ct.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ct.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(S){S!==void 0&&(ve=S,this.setSize(Ee,Re,!1))},this.getSize=function(S){return S.set(Ee,Re)},this.setSize=function(S,O,j=!0){if(ae.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=S,Re=O,t.width=Math.floor(S*ve),t.height=Math.floor(O*ve),j===!0&&(t.style.width=S+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Ee*ve,Re*ve).floor()},this.setDrawingBufferSize=function(S,O,j){Ee=S,Re=O,ve=j,t.width=Math.floor(S*j),t.height=Math.floor(O*j),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(v===on){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ie)},this.getViewport=function(S){return S.copy(ze)},this.setViewport=function(S,O,j,q){S.isVector4?ze.set(S.x,S.y,S.z,S.w):ze.set(S,O,j,q),pe.viewport(ie.copy(ze).multiplyScalar(tn()).round())},this.getScissor=function(S){return S.copy(tt)},this.setScissor=function(S,O,j,q){S.isVector4?tt.set(S.x,S.y,S.z,S.w):tt.set(S,O,j,q),pe.scissor(de.copy(tt).multiplyScalar(tn()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(S){pe.setScissorTest(Je=S)},this.setOpaqueSort=function(S){Be=S},this.setTransparentSort=function(S){ot=S},this.getClearColor=function(S){return S.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,j=!0){let q=0;if(S){let Y=!1;if($!==null){let xe=$.texture.format;Y=p.has(xe)}if(Y){let xe=$.texture.type,Ce=u.has(xe),ge=D.getClearColor(),be=D.getClearAlpha(),Ne=ge.r,Ze=ge.g,$e=ge.b;Ce?(_[0]=Ne,_[1]=Ze,_[2]=$e,_[3]=be,H.clearBufferuiv(H.COLOR,0,_)):(E[0]=Ne,E[1]=Ze,E[2]=$e,E[3]=be,H.clearBufferiv(H.COLOR,0,E))}else q|=H.COLOR_BUFFER_BIT}O&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),D.dispose(),me.dispose(),J.dispose(),qe.dispose(),Le.dispose(),R.dispose(),re.dispose(),X.dispose(),ue.dispose(),ke.dispose(),se.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Vi),ae.removeEventListener("sessionend",Is),oi.stop()};function De(S){S.preventDefault(),wa("WebGLRenderer: Context Lost."),N=!0}function Xe(){wa("WebGLRenderer: Context Restored."),N=!1;let S=Wt.autoReset,O=le.enabled,j=le.autoUpdate,q=le.needsUpdate,Y=le.type;Qe(),Wt.autoReset=S,le.enabled=O,le.autoUpdate=j,le.needsUpdate=q,le.type=Y}function _e(S){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function rt(S){let O=S.target;O.removeEventListener("dispose",rt),Kt(O)}function Kt(S){xn(S),Le.remove(S)}function xn(S){let O=Le.get(S).programs;O!==void 0&&(O.forEach(function(j){se.releaseProgram(j)}),S.isShaderMaterial&&se.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,j,q,Y,xe){O===null&&(O=un);let Ce=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ge=Eo(S,O,j,q,Y);pe.setMaterial(q,Ce);let be=j.index,Ne=1;if(q.wireframe===!0){if(be=X.getWireframeAttribute(j),be===void 0)return;Ne=2}let Ze=j.drawRange,$e=j.attributes.position,Ae=Ze.start*Ne,lt=(Ze.start+Ze.count)*Ne;xe!==null&&(Ae=Math.max(Ae,xe.start*Ne),lt=Math.min(lt,(xe.start+xe.count)*Ne)),be!==null?(Ae=Math.max(Ae,0),lt=Math.min(lt,be.count)):$e!=null&&(Ae=Math.max(Ae,0),lt=Math.min(lt,$e.count));let Yt=lt-Ae;if(Yt<0||Yt===1/0)return;ue.setup(Y,q,ge,j,be);let nt,mt=Q;if(be!==null&&(nt=b.get(be),mt=fe,mt.setIndex(nt)),Y.isMesh)q.wireframe===!0?(pe.setLineWidth(q.wireframeLinewidth*tn()),mt.setMode(H.LINES)):mt.setMode(H.TRIANGLES);else if(Y.isLine){let Jt=q.linewidth;Jt===void 0&&(Jt=1),pe.setLineWidth(Jt*tn()),Y.isLineSegments?mt.setMode(H.LINES):Y.isLineLoop?mt.setMode(H.LINE_LOOP):mt.setMode(H.LINE_STRIP)}else Y.isPoints?mt.setMode(H.POINTS):Y.isSprite&&mt.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))mt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Jt=Y._multiDrawStarts,Pe=Y._multiDrawCounts,_t=Y._multiDrawCount,gt=be?b.get(be).bytesPerElement:1,li=Le.get(q).currentProgram.getUniforms();for(let qt=0;qt<_t;qt++)li.setValue(H,"_gl_DrawID",qt),mt.render(Jt[qt]/gt,Pe[qt])}else if(Y.isInstancedMesh)mt.renderInstances(Ae,Yt,Y.count);else if(j.isInstancedBufferGeometry){let Jt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Pe=Math.min(j.instanceCount,Jt);mt.renderInstances(Ae,Yt,Pe)}else mt.render(Ae,Yt)};function os(S,O,j,q){B!==null&&S.isNodeMaterial&&B.setObject(q,S),pt===!0&&ee.setState(S,j,!1),S.transparent===!0&&S.side===Qt&&S.forceSinglePass===!1?(S.side=Tn,S.needsUpdate=!0,wi(S,O,q),S.side=bs,S.needsUpdate=!0,wi(S,O,q),S.side=Qt):wi(S,O,q)}this.compile=function(S,O,j=null){j===null&&(j=S),B!==null&&B.renderStart(S,O,j),T=J.get(j),T.init(O),y.push(T),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),S!==j&&S.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),B!==null&&B.updateLights(T.state.lightsArray),$t=this.localClippingEnabled,pt=ee.init(this.clippingPlanes,$t),pt===!0&&ee.setGlobalState(this.clippingPlanes,O),B!==null&&le.render(T.state.shadowsArray,j,O);let q=new Set;return S.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xe=Y.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){let ge=xe[Ce];os(ge,j,O,Y),q.add(ge)}else os(xe,j,O,Y),q.add(xe)}),T=y.pop(),B!==null&&B.renderEnd(),q},this.compileAsync=function(S,O,j=null){let q=this.compile(S,O,j);return new Promise(Y=>{function xe(){if(q.forEach(function(Ce){let be=Le.get(Ce).currentProgram;(be===void 0||be.isReady())&&q.delete(Ce)}),q.size===0){Y(S);return}setTimeout(xe,10)}Ct.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Gi=null;function Et(S){Gi&&Gi(S)}function Vi(){oi.stop()}function Is(){oi.start()}let oi=new Xu;oi.setAnimationLoop(Et),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(S){Gi=S,ae.setAnimationLoop(S),S===null?oi.stop():oi.start()},ae.addEventListener("sessionstart",Vi),ae.addEventListener("sessionend",Is),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(S,O);let j=ae.enabled===!0&&ae.isPresenting===!0,q=I!==null&&($===null||j)&&I.begin(P,$);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,O,$),T=J.get(S,y.length),T.init(O),T.state.textureUnits=qe.getTextureUnits(),y.push(T),St.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Rt.setFromArrayCamera(O):Te.setFromProjectionMatrix(St,Kn,O.reversedDepth),$t=this.localClippingEnabled,pt=ee.init(this.clippingPlanes,$t),w=me.get(S,g.length),w.init(),g.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ce=P.xr.getDepthSensingMesh();Ce!==null&&tr(Ce,O,-1/0,P.sortObjects)}tr(S,O,0,P.sortObjects),w.finish(),B!==null&&B.updateLights(T.state.lightsArray),P.sortObjects===!0&&w.sort(Be,ot),dn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,dn&&D.addToRenderList(w,S),this.info.autoReset===!0&&this.info.reset(),pt===!0&&ee.beginShadows();let Y=T.state.shadowsArray;if(le.render(Y,S,O),pt===!0&&ee.endShadows(),(q&&I.hasRenderPass())===!1){let Ce=w.opaque,ge=w.transmissive;if(T.setupLights(),O.isArrayCamera){let be=O.cameras;if(ge.length>0)for(let Ne=0,Ze=be.length;Ne<Ze;Ne++){let $e=be[Ne];nr(Ce,ge,S,$e)}dn&&D.render(S);for(let Ne=0,Ze=be.length;Ne<Ze;Ne++){let $e=be[Ne];Si(w,S,$e,$e.viewport)}}else ge.length>0&&nr(Ce,ge,S,O),dn&&D.render(S),Si(w,S,O)}$!==null&&k===0&&(qe.updateMultisampleRenderTarget($),qe.updateRenderTargetMipmap($)),q&&I.end(P),S.isScene===!0&&S.onAfterRender(P,S,O),ue.resetDefaultState(),V=-1,Z=null,y.pop(),y.length>0?(T=y[y.length-1],qe.setTextureUnits(T.state.textureUnits),pt===!0&&ee.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,B!==null&&B.renderEnd()};function tr(S,O,j,q){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Ce=O.isArrayCamera?Rt:Te;if(!S.frustumCulled||S.intersectsFrustum(Ce)){q&&wt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(St);let ge=re.update(S),be=S.material;be.visible&&w.push(S,ge,be,j,wt.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let Ce=O.isArrayCamera?Rt:Te;if(!S.frustumCulled||S.intersectsFrustum(Ce)){let ge=re.update(S),be=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),wt.copy(S.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),wt.copy(ge.boundingSphere.center)),wt.applyMatrix4(S.matrixWorld).applyMatrix4(St)),Array.isArray(be)){let Ne=ge.groups;for(let Ze=0,$e=Ne.length;Ze<$e;Ze++){let Ae=Ne[Ze],lt=be[Ae.materialIndex];lt&&lt.visible&&w.push(S,ge,lt,j,wt.z,Ae,O)}}else be.visible&&w.push(S,ge,be,j,wt.z,null,O)}}}let xe=S.children;for(let Ce=0,ge=xe.length;Ce<ge;Ce++)tr(xe[Ce],O,j,q)}function Si(S,O,j,q){let{opaque:Y,transmissive:xe,transparent:Ce}=S;T.setupLightsView(j),pt===!0&&ee.setGlobalState(P.clippingPlanes,j),q&&pe.viewport(ie.copy(q)),Y.length>0&&ir(Y,O,j),xe.length>0&&ir(xe,O,j),Ce.length>0&&ir(Ce,O,j),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function nr(S,O,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let Ae=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new Bt(1,1,{generateMipmaps:!0,type:Ae?Vt:on,minFilter:Hn,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let xe=T.state.transmissionRenderTarget[q.id],Ce=q.viewport||ie;xe.setSize(Ce.z*P.transmissionResolutionScale,Ce.w*P.transmissionResolutionScale);let ge=P.getRenderTarget(),be=P.getActiveCubeFace(),Ne=P.getActiveMipmapLevel();P.setRenderTarget(xe),P.getClearColor(K),he=P.getClearAlpha(),he<1&&P.setClearColor(16777215,.5),P.clear(),dn&&D.render(j);let Ze=P.toneMapping;P.toneMapping=Ni;let $e=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),pt===!0&&ee.setGlobalState(P.clippingPlanes,q),ir(S,j,q),qe.updateMultisampleRenderTarget(xe),qe.updateRenderTargetMipmap(xe),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let lt=0,Yt=O.length;lt<Yt;lt++){let nt=O[lt],{object:mt,geometry:Jt,material:Pe,group:_t}=nt;if(Pe.side===Qt&&mt.layers.test(q.layers)){let gt=Pe.side;Pe.side=Tn,Pe.needsUpdate=!0,Ls(mt,j,q,Jt,Pe,_t),Pe.side=gt,Pe.needsUpdate=!0,Ae=!0}}Ae===!0&&(qe.updateMultisampleRenderTarget(xe),qe.updateRenderTargetMipmap(xe))}P.setRenderTarget(ge,be,Ne),P.setClearColor(K,he),$e!==void 0&&(q.viewport=$e),P.toneMapping=Ze}function ir(S,O,j){let q=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,xe=S.length;Y<xe;Y++){let Ce=S[Y],{object:ge,geometry:be,group:Ne}=Ce,Ze=Ce.material;Ze.allowOverride===!0&&q!==null&&(Ze=q),ge.layers.test(j.layers)&&Ls(ge,O,j,be,Ze,Ne)}}function Ls(S,O,j,q,Y,xe){B!==null&&Y.isNodeMaterial&&B.setObject(S,Y),S.onBeforeRender(P,O,j,q,Y,xe),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Y.onBeforeRender(P,O,j,q,S,xe),Y.transparent===!0&&Y.side===Qt&&Y.forceSinglePass===!1?(Y.side=Tn,Y.needsUpdate=!0,P.renderBufferDirect(j,O,q,Y,S,xe),Y.side=bs,Y.needsUpdate=!0,P.renderBufferDirect(j,O,q,Y,S,xe),Y.side=Qt):P.renderBufferDirect(j,O,q,Y,S,xe),S.onAfterRender(P,O,j,q,Y,xe)}function oa(S){let O=0;for(let j of S)j.texture!==null&&O++;return O}function wi(S,O,j){O.isScene!==!0&&(O=un);let q=Le.get(S),Y=T.state.lights,xe=T.state.shadowsArray,Ce=Y.state.version,ge=se.getParameters(S,Y.state,xe,O,j,T.state.lightProbeGridArray),be=se.getProgramCacheKey(ge),Ne=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let Ze=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=R.get(S.envMap||q.environment,Ze),q.envMapRotation=q.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Ne===void 0&&(S.addEventListener("dispose",rt),Ne=new Map,q.programs=Ne,q.programVariants=new Map);let $e=Ne.get(be);if($e!==void 0){if(q.currentProgram===$e&&q.lightsStateVersion===Ce)return Ei(S,ge),$e}else ge.uniforms=se.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,j,ge),S.onBeforeCompile(ge,P),$e=se.acquireProgram(ge,be),Ne.set(be,$e),q.uniforms=ge.uniforms;let Ae=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ae.clippingPlanes=ee.uniform),Ei(S,ge),q.needsLights=ec(S),q.lightsStateVersion=Ce,q.needsLights&&(Ae.ambientLightColor.value=Y.state.ambient,Ae.lightProbe.value=Y.state.probe,Ae.sunLights.value=Y.state.sun,Ae.sunLightShadows.value=Y.state.sunShadow,Ae.directionalLights.value=Y.state.directional,Ae.directionalLightShadows.value=Y.state.directionalShadow,Ae.spotLights.value=Y.state.spot,Ae.spotLightShadows.value=Y.state.spotShadow,Ae.rectAreaLights.value=Y.state.rectArea,Ae.ltc_1.value=Y.state.rectAreaLTC1,Ae.ltc_2.value=Y.state.rectAreaLTC2,Ae.pointLights.value=Y.state.point,Ae.pointLightShadows.value=Y.state.pointShadow,Ae.hemisphereLights.value=Y.state.hemi,Ae.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ae.sunShadowCascade.value=Y.state.sunShadowCascade,Ae.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ae.spotLightMatrix.value=Y.state.spotLightMatrix,Ae.spotLightMap.value=Y.state.spotLightMap,Ae.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=oa(T.state.lightProbeGridArray),q.currentProgram=$e,q.uniformsList=null,$e}function Q1(S,O,j,q,Y){let xe=Le.get(S),Ce=xe.currentProgram.id+","+q+","+Y,ge=xe.programVariants.get(Ce);return ge===void 0?(ge=wi(S,O,j),xe.programVariants.set(Ce,ge)):(xe.currentProgram=ge,xe.uniformsList=null,xe.outputColorSpace=q,xe.toneMapping=Y),ge}function sr(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=qr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Ei(S,O){let j=Le.get(S);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function Eo(S,O,j,q,Y){O.isScene!==!0&&(O=un),qe.resetTextureUnits();let xe=O.fog,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,ge=$===null?P.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ft.workingColorSpace,be=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ne=R.get(q.envMap||Ce,be),Ze=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,$e=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ae=!!j.morphAttributes.position,lt=!!j.morphAttributes.normal,Yt=!!j.morphAttributes.color,nt=Ni;q.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(nt=P.toneMapping);let mt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Jt=mt!==void 0?mt.length:0,Pe=Le.get(q),_t=T.state.lights;if(pt===!0&&($t===!0||S!==Z)){let Tt=S===Z&&q.id===V;ee.setState(q,S,Tt)}let gt=!1,li=!1;q.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==_t.state.version||Y.isBatchedMesh&&Pe.batching===!1||!Y.isBatchedMesh&&Pe.batching===!0||Y.isBatchedMesh&&Pe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Pe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Pe.instancing===!1||!Y.isInstancedMesh&&Pe.instancing===!0||Y.isSkinnedMesh&&Pe.skinning===!1||!Y.isSkinnedMesh&&Pe.skinning===!0||Y.isInstancedMesh&&Pe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pe.instancingMorph===!1&&Y.morphTexture!==null||Pe.envMap!==Ne||q.fog===!0&&Pe.fog!==xe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ee.numPlanes||Pe.numIntersection!==ee.numIntersection)||Pe.vertexAlphas!==Ze||Pe.vertexTangents!==$e||Pe.morphTargets!==Ae||Pe.morphNormals!==lt||Pe.morphColors!==Yt||Pe.morphTargetsCount!==Jt||Pe.numLightProbeGrids!==oa(T.state.lightProbeGridArray)?gt=!0:(Pe.outputColorSpace!==ge||Pe.toneMapping!==nt)&&(li=!0):(gt=!0,Pe.__version=q.version);let qt=Pe.currentProgram;(gt===!0||li===!0)&&(qt=li===!0?Q1(q,O,Y,ge,nt):wi(q,O,Y),B&&q.isNodeMaterial&&B.onUpdateProgram(q,qt,Pe));let ks=!1,Ti=!1,rn=!1,ut=qt.getUniforms(),kt=Pe.uniforms;if(pe.useProgram(qt.program)&&(ks=!0,Ti=!0,rn=!0),q.id!==V&&(V=q.id,Ti=!0),ks||Z!==S){pe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ut.setValue(H,"projectionMatrix",S.projectionMatrix),ut.setValue(H,"viewMatrix",S.matrixWorldInverse);let Xt=ut.map.cameraPosition;Xt!==void 0&&Xt.setValue(H,Ht.setFromMatrixPosition(S.matrixWorld)),Lt.logarithmicDepthBuffer&&ut.setValue(H,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ut.setValue(H,"isOrthographic",S.isOrthographicCamera===!0),Z!==S&&(Z=S,Ti=!0,rn=!0)}if(Pe.needsLights&&(_t.state.sunShadowMap.length>0&&ut.setValue(H,"sunShadowMap",_t.state.sunShadowMap,qe),_t.state.directionalShadowMap.length>0&&ut.setValue(H,"directionalShadowMap",_t.state.directionalShadowMap,qe),_t.state.spotShadowMap.length>0&&ut.setValue(H,"spotShadowMap",_t.state.spotShadowMap,qe),_t.state.pointShadowMap.length>0&&ut.setValue(H,"pointShadowMap",_t.state.pointShadowMap,qe)),Y.isSkinnedMesh){ut.setOptional(H,Y,"bindMatrix"),ut.setOptional(H,Y,"bindMatrixInverse");let Tt=Y.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ut.setValue(H,"boneTexture",Tt.boneTexture,qe))}Y.isBatchedMesh&&(ut.setOptional(H,Y,"batchingTexture"),ut.setValue(H,"batchingTexture",Y._matricesTexture,qe),ut.setOptional(H,Y,"batchingIdTexture"),ut.setValue(H,"batchingIdTexture",Y._indirectTexture,qe),ut.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ut.setValue(H,"batchingColorTexture",Y._colorsTexture,qe));let jt=j.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&te.update(Y,j,qt),(Ti||Pe.receiveShadow!==Y.receiveShadow)&&(Pe.receiveShadow=Y.receiveShadow,ut.setValue(H,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(kt.envMapIntensity.value=O.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=E4()),Ti){if(ut.setValue(H,"toneMappingExposure",P.toneMappingExposure),Pe.needsLights&&rr(kt,rn),xe&&q.fog===!0&&ce.refreshFogUniforms(kt,xe),ce.refreshMaterialUniforms(kt,q,ve,Re,T.state.transmissionRenderTarget[S.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Tt=M,Xt=0;for(let ci of T.state.lightProbeGridArray)ci.texture!==null&&(Tt.textures[Xt]=ci.texture,Tt.min[Xt]=ci.boundingBox.min,Tt.max[Xt]=ci.boundingBox.max,Tt.resolution[Xt]=ci.resolution,Xt++);for(let ci in Tt)Tt[ci].length=Xt;kt.probesSH.value=Tt.textures,kt.probesMin.value=Tt.min,kt.probesMax.value=Tt.max,kt.probesResolution.value=Tt.resolution}qr.upload(H,sr(Pe),kt,qe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(qr.upload(H,sr(Pe),kt,qe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ut.setValue(H,"center",Y.center),ut.setValue(H,"modelViewMatrix",Y.modelViewMatrix),ut.setValue(H,"normalMatrix",Y.normalMatrix),ut.setValue(H,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Tt=q.uniformsGroups;for(let Xt=0,ci=Tt.length;Xt<ci;Xt++){let ar=Tt[Xt];ke.update(ar,qt),ke.bind(ar,qt)}}return qt}function rr(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function ec(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(S,O,j){let q=Le.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Le.get(S.texture).__webglTexture=O,Le.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let j=Le.get(S);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,j=0){$=S,L=O,k=j;let q=null,Y=!1,xe=!1;if(S){let ge=Le.get(S);if(ge.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(H.FRAMEBUFFER,ge.__webglFramebuffer),ie.copy(S.viewport),de.copy(S.scissor),Ie=S.scissorTest,pe.viewport(ie),pe.scissor(de),pe.setScissorTest(Ie),V=-1;return}else if(ge.__webglFramebuffer===void 0)qe.setupRenderTarget(S);else if(ge.__hasExternalTextures)qe.rebindTextures(S,Le.get(S.texture).__webglTexture,Le.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ze=S.depthTexture;if(ge.__boundDepthTexture!==Ze){if(Ze!==null&&Le.has(Ze)&&(S.width!==Ze.image.width||S.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(S)}}let be=S.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(xe=!0);let Ne=Le.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ne[O])?q=Ne[O][j]:q=Ne[O],Y=!0):S.samples>0&&qe.useMultisampledRTT(S)===!1?q=Le.get(S).__webglMultisampledFramebuffer:Array.isArray(Ne)?q=Ne[j]:q=Ne,ie.copy(S.viewport),de.copy(S.scissor),Ie=S.scissorTest}else ie.copy(ze).multiplyScalar(ve).floor(),de.copy(tt).multiplyScalar(ve).floor(),Ie=Je;if(j!==0&&(q=C),pe.bindFramebuffer(H.FRAMEBUFFER,q)&&pe.drawBuffers(S,q),pe.viewport(ie),pe.scissor(de),pe.setScissorTest(Ie),Y){let ge=Le.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,ge.__webglTexture,j)}else if(xe){let ge=O;for(let be=0;be<S.textures.length;be++){let Ne=Le.get(S.textures[be]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+be,Ne.__webglTexture,j,ge)}}else if(S!==null&&j!==0){let ge=Le.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ge.__webglTexture,j)}V=-1};function To(S){let O=Le.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=Lt.textureFormatReadable(S.format),O.__typeReadable=Lt.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,j,q,Y,xe,Ce,ge=0){if(!(S&&S.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce],Array.isArray(be)&&(be=be[0])),be){pe.bindFramebuffer(H.FRAMEBUFFER,be);try{let Ne=S.textures[ge],Ze=Ne.format,$e=Ne.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ge);let Ae=To(Ne);if(Ae.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-q&&j>=0&&j<=S.height-Y&&H.readPixels(O,j,q,Y,oe.convert(Ze),oe.convert($e),xe)}finally{let Ne=$!==null?Le.get($).__webglFramebuffer:null;pe.bindFramebuffer(H.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(S,O,j,q,Y,xe,Ce,ge=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ce!==void 0&&(be=be[Ce],Array.isArray(be)&&(be=be[0])),be)if(O>=0&&O<=S.width-q&&j>=0&&j<=S.height-Y){pe.bindFramebuffer(H.FRAMEBUFFER,be);let Ne=S.textures[ge],Ze=Ne.format,$e=Ne.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ge);let Ae=To(Ne);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.bufferData(H.PIXEL_PACK_BUFFER,xe.byteLength,H.STREAM_READ),H.readPixels(O,j,q,Y,oe.convert(Ze),oe.convert($e),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Yt=$!==null?Le.get($).__webglFramebuffer:null;pe.bindFramebuffer(H.FRAMEBUFFER,Yt);let nt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await _u(H,nt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,xe),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(lt),H.deleteSync(nt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,j=0){let q=Math.pow(2,-j),Y=Math.floor(S.image.width*q),xe=Math.floor(S.image.height*q),Ce=O!==null?O.x:0,ge=O!==null?O.y:0;qe.setTexture2D(S,0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,Ce,ge,Y,xe),pe.unbindTexture()},this.copyTextureToTexture=function(S,O,j=null,q=null,Y=0,xe=0){let Ce,ge,be,Ne,Ze,$e,Ae,lt,Yt,nt=S.isCompressedTexture?S.mipmaps[xe]:S.image;if(j!==null)Ce=j.max.x-j.min.x,ge=j.max.y-j.min.y,be=j.isBox3?j.max.z-j.min.z:1,Ne=j.min.x,Ze=j.min.y,$e=j.isBox3?j.min.z:0;else{let ut=Math.pow(2,-Y);Ce=Math.floor(nt.width*ut),ge=Math.floor(nt.height*ut),S.isDataArrayTexture?be=nt.depth:S.isData3DTexture?be=Math.floor(nt.depth*ut):be=1,Ne=0,Ze=0,$e=0}q!==null?(Ae=q.x,lt=q.y,Yt=q.z):(Ae=0,lt=0,Yt=0);let mt=oe.convert(O.format),Jt=oe.convert(O.type),Pe;O.isData3DTexture?(qe.setTexture3D(O,0),Pe=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qe.setTexture2DArray(O,0),Pe=H.TEXTURE_2D_ARRAY):(qe.setTexture2D(O,0),Pe=H.TEXTURE_2D),pe.activeTexture(H.TEXTURE0),pe.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),pe.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pe.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let _t=pe.getParameter(H.UNPACK_ROW_LENGTH),gt=pe.getParameter(H.UNPACK_IMAGE_HEIGHT),li=pe.getParameter(H.UNPACK_SKIP_PIXELS),qt=pe.getParameter(H.UNPACK_SKIP_ROWS),ks=pe.getParameter(H.UNPACK_SKIP_IMAGES);pe.pixelStorei(H.UNPACK_ROW_LENGTH,nt.width),pe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,nt.height),pe.pixelStorei(H.UNPACK_SKIP_PIXELS,Ne),pe.pixelStorei(H.UNPACK_SKIP_ROWS,Ze),pe.pixelStorei(H.UNPACK_SKIP_IMAGES,$e);let Ti=S.isDataArrayTexture||S.isData3DTexture,rn=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let ut=Le.get(S),kt=Le.get(O),jt=Le.get(ut.__renderTarget),Tt=Le.get(kt.__renderTarget);pe.bindFramebuffer(H.READ_FRAMEBUFFER,jt.__webglFramebuffer),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Xt=0;Xt<be;Xt++)Ti&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Le.get(S).__webglTexture,Y,$e+Xt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Le.get(O).__webglTexture,xe,Yt+Xt)),H.blitFramebuffer(Ne,Ze,Ne+Ce,Ze+ge,Ae,lt,Ae+Ce,lt+ge,H.DEPTH_BUFFER_BIT,H.NEAREST);pe.bindFramebuffer(H.READ_FRAMEBUFFER,null),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||S.isRenderTargetTexture||Le.has(S)){let ut=Le.get(S),kt=Le.get(O);pe.bindFramebuffer(H.READ_FRAMEBUFFER,A),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,z);for(let jt=0;jt<be;jt++)Ti?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ut.__webglTexture,Y,$e+jt):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ut.__webglTexture,Y),rn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,kt.__webglTexture,xe,Yt+jt):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,kt.__webglTexture,xe),Y!==0?H.blitFramebuffer(Ne,Ze,Ne+Ce,Ze+ge,Ae,lt,Ae+Ce,lt+ge,H.COLOR_BUFFER_BIT,H.NEAREST):rn?H.copyTexSubImage3D(Pe,xe,Ae,lt,Yt+jt,Ne,Ze,Ce,ge):H.copyTexSubImage2D(Pe,xe,Ae,lt,Ne,Ze,Ce,ge);pe.bindFramebuffer(H.READ_FRAMEBUFFER,null),pe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else rn?S.isDataTexture||S.isData3DTexture?H.texSubImage3D(Pe,xe,Ae,lt,Yt,Ce,ge,be,mt,Jt,nt.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Pe,xe,Ae,lt,Yt,Ce,ge,be,mt,nt.data):H.texSubImage3D(Pe,xe,Ae,lt,Yt,Ce,ge,be,mt,Jt,nt):S.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,xe,Ae,lt,Ce,ge,mt,Jt,nt.data):S.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,xe,Ae,lt,nt.width,nt.height,mt,nt.data):H.texSubImage2D(H.TEXTURE_2D,xe,Ae,lt,Ce,ge,mt,Jt,nt);pe.pixelStorei(H.UNPACK_ROW_LENGTH,_t),pe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,gt),pe.pixelStorei(H.UNPACK_SKIP_PIXELS,li),pe.pixelStorei(H.UNPACK_SKIP_ROWS,qt),pe.pixelStorei(H.UNPACK_SKIP_IMAGES,ks),xe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(Pe),pe.unbindTexture()},this.initRenderTarget=function(S){Le.get(S).__webglFramebuffer===void 0&&qe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qe.setTextureCube(S,0):S.isData3DTexture?qe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qe.setTexture2DArray(S,0):qe.setTexture2D(S,0),pe.unbindTexture()},this.resetState=function(){L=0,k=0,$=null,pe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var id={type:"change"},Eh={type:"start"},rd={type:"end"},w1=new ms,sd=new zn,T4=Math.cos(70*ch.DEG2RAD),hn=new F,In=2*Math.PI,yt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wh=1e-6,E1=class extends Xa{constructor(e,t=null){super(e,t),this.state=yt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:ys.ROTATE,TWO:ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new gn,this._lastTargetPosition=new F,this._quat=new gn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Br,this._sphericalDelta=new Br,this._scale=1,this._panOffset=new F,this._rotateStart=new ye,this._rotateEnd=new ye,this._rotateDelta=new ye,this._panStart=new ye,this._panEnd=new ye,this._panDelta=new ye,this._dollyStart=new ye,this._dollyEnd=new ye,this._dollyDelta=new ye,this._dollyDirection=new F,this._mouse=new ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=R4.bind(this),this._onPointerDown=A4.bind(this),this._onPointerUp=C4.bind(this),this._onContextMenu=U4.bind(this),this._onMouseWheel=L4.bind(this),this._onKeyDown=k4.bind(this),this._onTouchStart=D4.bind(this),this._onTouchMove=N4.bind(this),this._onMouseDown=P4.bind(this),this._onMouseMove=I4.bind(this),this._interceptControlDown=F4.bind(this),this._interceptControlUp=z4.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=yt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(id),this.update(),this.state=yt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;hn.copy(t).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===yt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),t.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=hn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(w1.origin.copy(this.object.position),w1.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(w1.direction))<T4?this.object.lookAt(this.target):(sd.setFromNormalAndCoplanarPoint(this.object.up,this.target),w1.intersectPlane(sd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wh||this._lastTargetPosition.distanceToSquared(this.target)>wh?(this.dispatchEvent(id),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){hn.setFromMatrixColumn(t,0),hn.multiplyScalar(-e),this._panOffset.add(hn)}_panUp(e,t){this.screenSpacePanning===!0?hn.setFromMatrixColumn(t,1):(hn.setFromMatrixColumn(t,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(e),this._panOffset.add(hn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;hn.copy(s).sub(this.target);let r=hn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function A4(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function R4(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function C4(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rd),this.state=yt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function P4(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=yt.DOLLY;break;case _s.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}break;case _s.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(Eh)}function I4(i){switch(this.state){case yt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case yt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case yt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function L4(i){this.enabled===!1||this.enableZoom===!1||this.state!==yt.NONE||(i.preventDefault(),this.dispatchEvent(Eh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(rd))}function k4(i){this.enabled!==!1&&this._handleKeyDown(i)}function D4(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ys.ROTATE:if(this.enableRotate===!1){this.state=yt.NONE;break}this._handleTouchStartRotate(i),this.state=yt.TOUCH_ROTATE;break;case ys.PAN:if(this.enablePan===!1){this.state=yt.NONE;break}this._handleTouchStartPan(i),this.state=yt.TOUCH_PAN;break;default:this.state=yt.NONE}break;case 2:switch(this.touches.TWO){case ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=yt.TOUCH_DOLLY_PAN;break;case ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=yt.TOUCH_DOLLY_ROTATE;break;default:this.state=yt.NONE}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(Eh)}function N4(i){switch(this._trackPointer(i),this.state){case yt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case yt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case yt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case yt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=yt.NONE}}function U4(i){this.enabled!==!1&&i.preventDefault()}function F4(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function z4(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var O4=new ht,B4=new je,H4=new F,G4=new F,V4=new F,W4=new gn,q4=new Cn,ad=new Map,X4=i=>{if(typeof i!="string")return new Se(i);let e=ad.get(i);return e||ad.set(i,e=new Se(i)),e},od=i=>{let e=i.index?i.toNonIndexed():i;return e.computeVertexNormals(),e},ri=i=>i.index?i.toNonIndexed():i,Y4={box:ri(new ki(1,1,1).translate(0,.5,0)),cyl:ri(new ei(.5,.5,1,14).translate(0,.5,0)),cyl6:ri(new ei(.5,.5,1,6).translate(0,.5,0)),taper:ri(new ei(.36,.5,1,6).translate(0,.5,0)),cone:ri(new za(.5,1,7).translate(0,.5,0)),ball:ri(new ts(.5,2)),ball1:ri(new ts(.5,1)),ball0:ri(new ts(.54,0)),taper4:ri(new ei(.4,.54,1,4,1,!0).translate(0,.5,0)),rock:od(new ts(.5,1)),ring:ri(new Ur(.5,.07,8,28).rotateX(Math.PI/2)),ringthin:ri(new Ur(.5,.014,6,64).rotateX(Math.PI/2)),puff:(()=>{let i=new ts(.5,4),e=i.attributes.position,t=new F;for(let a=0;a<e.count;a++){t.fromBufferAttribute(e,a);let o=t.clone().normalize(),l=Math.sin(o.x*7+1)*Math.sin(o.y*6+2)*Math.sin(o.z*7)+.5*Math.sin(o.x*13)*Math.sin(o.y*14+1)*Math.sin(o.z*12+2);t.multiplyScalar(1+l*.2),e.setXYZ(a,t.x,t.y,t.z)}i.computeVertexNormals();let n=i.attributes.normal,s=new Map,r=a=>[e.getX(a),e.getY(a),e.getZ(a)].map(o=>o.toFixed(4)).join();for(let a=0;a<e.count;a++){let o=s.get(r(a))??new F;o.x+=n.getX(a),o.y+=n.getY(a),o.z+=n.getZ(a),s.set(r(a),o)}for(let a=0;a<e.count;a++){let o=s.get(r(a)).clone().normalize();n.setXYZ(a,o.x,o.y,o.z)}return ri(i)})(),hull:(()=>{let i=new ki(1,1,1).translate(0,.5,0),e=i.attributes.position;for(let t=0;t<e.count;t++)e.getY(t)>.5&&(e.setX(t,e.getX(t)*.78),e.setZ(t,e.getZ(t)*.8));return od(i)})()},oo=class{constructor(e={}){this.swap=e,this.parts={},this.stack=[new ht]}get top(){return this.stack[this.stack.length-1]}push(e=0,t=0,n=0,s=0,r=0,a=0,o=1){let l=new ht().compose(new F(e,t,n),new gn().setFromEuler(new Cn(r,s,a,"YXZ")),new F(o,o,o));return this.stack.push(this.top.clone().multiply(l)),this}pop(){return this.stack.pop(),this}add(e,t,n,s,r,a,o,l,c,h=0,m=0,d=0){let f=this.parts[e]??={p:[],n:[],c:[]},x=O4.compose(H4.set(s,r,a),W4.setFromEuler(q4.set(m,h,d,"YXZ")),G4.set(o,l,c)).premultiply(this.top),v=Y4[this.swap[t]??t],p=B4.getNormalMatrix(x),u=v.attributes.position.array,_=v.attributes.normal.array,E=V4,{r:M,g:w,b:T}=X4(n),{p:g,n:y,c:I}=f;for(let P=0;P<u.length;P+=3)E.set(u[P],u[P+1],u[P+2]).applyMatrix4(x),g.push(E.x,E.y,E.z),E.set(_[P],_[P+1],_[P+2]).applyMatrix3(p).normalize(),y.push(E.x,E.y,E.z),I.push(M,w,T);return this}box(e,t,n,s,r,a,o,l,c,h,m){return this.add(e,"box",t,n,s,r,a,o,l,c,h,m)}bar(e,t,n,s,r,a="cyl6"){let o=new F(...n),l=new F(...s).sub(o),c=l.length(),h=new Cn().setFromQuaternion(new gn().setFromUnitVectors(new F(0,1,0),l.normalize()),"YXZ");return this.add(e,a,t,...n,r*2,c,r*2,h.y,h.x,h.z)}geometry(e){let t=this.parts[e];if(!t)return null;let n=new Ut;return n.setAttribute("position",new et(t.p,3)),n.setAttribute("normal",new et(t.n,3)),n.setAttribute("color",new et(t.c,3)),n}};function Ys(i){let e=i>>>0,t=()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+t()*(s-n),t.pick=n=>n[Math.floor(t()*n.length)],t}var ld={orange:"#ff7a1a",cyan:"#19c3e6",lime:"#a6e22e",pink:"#ff4f9a"},T1={A:{name:"\u96E8\u591C\u5199\u5B9E",outer:!0,team:ld,pal:{walls:["#8d8375","#7a5546","#6f7674","#8a7a62","#5f666b","#75695f"],trim:"#a39a8b",shutter:"#3f5650",roof:"#4b4a49",concrete:"#77756f",asphalt:"#2c2e31",patch:"#1f2124",lane:"#b9b4a4",side:"#5d5d5b",curb:"#7c7a74",paving:"#6a655e",joint:"#3b3936",glass:"#10161c",lit:["#ffb765","#ffd092","#ff9a4a"],neon:["#ff5a3c","#39d5ff","#ffcf6b"],sign:["#ff5a3c","#ff5a3c","#ffd9a8","#ff5a3c","#ff5a3c"],lamp:"#ffb060",litRate:.13,metal:"#6d7274",dark:"#1d1f21",tank:"#5a4a3c",solar:"#1a2740",rust:"#6b3a22",awning:["#7d2f28","#2f5a5c","#8a6a2c"],white:"#b8b2a6",tyre:"#141416",tail:"#7a1510",cars:["#7b2a22","#8b8c8a","#2d4a5c","#a08a4c","#3b3d3f"],bus:"#a8792c",wood:"#5a4431",trunk:"#3a2d22",leaf:["#2f3d27","#3a4a2c","#28351f"],sand:["#8d7f63","#7c7058","#978a70"],crate:"#6d5a3a",barrier:["#8b8982","#b5562a"],rubble:["#8d8375","#6f6a62","#7a5546","#55524d"],water:"#1b2a30",vehicle:"#6b705f",vehicleDark:"#26292a",head:"#fff2d8",sensor:"#7dffb0",uniform:"#59604f",uniformDark:"#3a3f37",skinHuman:"#a87f63",skinDead:["#8f9a86","#a3a392","#7d8a7c","#98907f"],hair:"#5a5450",shirts:["#6b3d38","#48586a","#8b8574","#4b5a45","#7a6a4a","#38383e","#9a9488","#5d4660"],trousers:["#2b3140","#3a352f","#24262a","#4b463c"],eyes:"#ffd27a",boss:["#6d4a48","#7c5650","#5a3f42"],bossDark:"#1c1012",bone:"#b9ab8e",sac:"#ffb03a"}},B:{name:"\u684C\u9762\u6C99\u76D8",outer:!1,team:ld,pal:{walls:["#ead9b5","#d98a66","#a9c0a4","#efc77e","#8fb3bd","#e3b2a0"],trim:"#f6efdf",shutter:"#3f8a80",roof:"#b9a48a",concrete:"#c9c0b0",asphalt:"#6b6a6c",patch:"#5e5d60",lane:"#f3e6b8",side:"#cfc3ae",curb:"#e6dcc9",paving:"#dcc6a0",joint:"#bda680",glass:"#4f7f93",lit:["#ffdf8f","#ffe9b0"],neon:["#e8503a","#2f9fb8","#f2b632"],sign:["#e8503a","#fff3da","#e8503a","#fff3da","#e8503a"],lamp:"#fff1c4",litRate:.05,metal:"#b7bdbd",dark:"#3d3a3b",tank:"#c0683c",solar:"#34507a",rust:"#a4552d",awning:["#d9432f","#2d8f8a","#e8a22c"],white:"#fbf6ea",tyre:"#38363a",tail:"#d23a2a",cars:["#d2412f","#f1ead9","#3c8fb0","#f0b93a","#6da86a"],bus:"#f2b22e",wood:"#a87646",trunk:"#8a5f3b",leaf:["#7fa64a","#94b956","#6a9440"],sand:["#dcc592","#cdb582","#e6d2a4"],crate:"#c79a58",barrier:["#ece6d8","#e8643a"],rubble:["#ead9b5","#c9c0b0","#d98a66","#b9a48a"],water:"#5fb7c4",vehicle:"#8a9a6a",vehicleDark:"#4a5040",head:"#fff6d6",sensor:"#7dffb0",uniform:"#7f8f5c",uniformDark:"#5d6b45",skinHuman:"#e0a883",skinDead:["#a3b795","#b5c3a3","#93a988","#c0c6a8"],hair:"#7a6f66",shirts:["#c4554a","#5a7fa6","#e3d6b8","#7a9a62","#d9a24a","#5a5762","#b98aa8","#6fa8a4"],trousers:["#4a5a7a","#6a5a48","#4a484e","#8a7a5c"],eyes:"#fff7d0",boss:["#a65a5c","#b96d68","#8f4c55"],bossDark:"#4a2028",bone:"#f3e4bd",sac:"#ffc23c"}},C:{name:"\u58A8\u7EBF\u6F2B\u753B",outer:!0,team:{orange:"#ff8a00",cyan:"#00c2e0",lime:"#b4e600",pink:"#ff3f8e"},pal:{walls:["#efe0c2","#d9694a","#6fa39c","#e9b44c","#3f6f78","#c9b79a"],trim:"#fbf1da",shutter:"#2f5a5c",roof:"#d6c4a0",concrete:"#d8cab0",asphalt:"#b7a78c",patch:"#a59579",lane:"#fff6df",side:"#e2d3b4",curb:"#fbf1da",paving:"#e9d9b8",joint:"#b9a582",glass:"#22304a",lit:["#ffd34d","#ffd34d"],neon:["#ff3b2f","#ffd34d","#ff3b2f"],sign:["#ff3b2f","#fff6df","#ff3b2f","#fff6df","#ff3b2f"],lamp:"#ffd34d",litRate:.1,metal:"#cfd2c4",dark:"#232338",tank:"#d9694a",solar:"#2c3f66",rust:"#d9694a",awning:["#ff3b2f","#2f7f86","#e9b44c"],white:"#fff6df",tyre:"#1b1b2c",tail:"#ff3b2f",cars:["#ff5a3c","#fff6df","#3f8f9c","#e9b44c","#8a8a9c"],bus:"#ffc233",wood:"#b07a4a",trunk:"#6a4632",leaf:["#5f8a5a","#76a066","#4a7450"],sand:["#e9d9a8","#dcc88f","#f3e6bd"],crate:"#d29a4a",barrier:["#fff6df","#ff5a3c"],rubble:["#efe0c2","#d8cab0","#d9694a","#c9b79a"],water:"#5fb3b8",vehicle:"#7f9a78",vehicleDark:"#2b3344",head:"#fff6df",sensor:"#00ffc8",uniform:"#8aa57c",uniformDark:"#4c6656",skinHuman:"#f0b48c",skinDead:["#c6e3a8","#d3e8b4","#b4d79a"],hair:"#4a4a66",shirts:["#8f7fc0","#6f8fc4","#b86f9a","#7f86b8","#c98a7a","#6c6a9c","#8fb0c4"],trousers:["#4a4a78","#565690","#3f4a70"],eyes:"#fffbe0",boss:["#a8325a","#c03f62","#8a2a52"],bossDark:"#2a0f26",bone:"#fff0c4",sac:"#ffd000"}}};function cd(i,e,t,n,s,r,a){i.push(t,0,n,s),i.add("metal","cyl6",e.dark,0,0,0,.5,.5,.5),i.add("metal","cyl6",e.dark,0,0,0,.17,7.2,.17),i.bar("metal",e.dark,[0,7.1,0],[0,7.5,2.1],.07),i.box("metal",e.dark,0,7.42,2.3,.42,.16,1),i.box(r?"glow":"glass",r?e.lamp:e.glass,0,7.34,2.3,.32,.09,.8),i.pop(),r&&a.push([t+Math.sin(s)*2.3,7.3,n+Math.cos(s)*2.3])}function hd(i,e,t,n,s,r,a,o){i.push(n,0,s,r);for(let l=0;l<o;l++)for(let c=0;c<a;c++)i.add("soft","ball",t.pick(e.sand),(c-a/2+(l%2?.5:0))*.78,.2+l*.32,t.range(-.05,.05),.9,.42,.55,t.range(-.12,.12));i.pop()}function ud(){let t=new Uint8Array(1769472),n=o=>{let l=new Float32Array(o*o*o),c=1234+o;for(let h=0;h<l.length;h++)c=Math.imul(c,1664525)+1013904223>>>0,l[h]=c/4294967296;return l},s=[16,32,64].map(o=>{let l=n(o),c=new Int32Array(96),h=new Int32Array(96),m=new Float32Array(96);for(let d=0;d<96;d++){let f=d/96*o,x=Math.floor(f),v=f-x;c[d]=x%o,h[d]=(x+1)%o,m[d]=v*v*(3-2*v)}return(d,f,x)=>{let v=c[d],p=h[d],u=c[f]*o,_=h[f]*o,E=c[x]*o*o,M=h[x]*o*o,w=m[d],T=m[f],g=m[x],y=(I,P,N)=>I+(P-I)*N;return y(y(y(l[v+u+E],l[p+u+E],w),y(l[v+_+E],l[p+_+E],w),T),y(y(l[v+u+M],l[p+u+M],w),y(l[v+_+M],l[p+_+M],w),T),g)}}),r=0;for(let o=0;o<96;o++)for(let l=0;l<96;l++)for(let c=0;c<96;c++){let h=s[0](c,l,o);t[r++]=255*(h*.5+s[1](c,l,o)*.28+s[2](c,l,o)*.18+.02),t[r++]=255*h}let a=new fs(t,96,96,96);return a.format=si,a.wrapS=a.wrapT=a.wrapR=Ar,a.magFilter=Nt,a.minFilter=Hn,a.generateMipmaps=!0,a.unpackAlignment=1,a.needsUpdate=!0,a}var Yr=`
uniform sampler3D tN3;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float fbm(vec3 p){return texture(tN3,p/16.).r;}
float vn(vec3 p){return texture(tN3,p/16.).g;}`,mi={min:[-60,0,-60],size:[160,14,120],cell:1};function dd(i){let[e,t,n]=mi.size.map(u=>Math.round(u/mi.cell)),s=new Uint16Array(e*t*n*4),r=new Uint8Array(e*t*n*4),a=kr.toHalfFloat,o=(u,_,E)=>{let M=Math.min(1,Math.max(0,(E-u)/(_-u)));return M*M*(3-2*M)},l=i.map(u=>{let _=new Se(u.c),E=u.to&&new F(...u.to).sub(new F(...u.p)).normalize();return{...u,rgb:[_.r*u.k,_.g*u.k,_.b*u.k],d:E,c0:Math.cos(u.ang??0),c1:Math.cos((u.ang??0)*(1-(u.pen??0)))}}),c=mi.cell,[h,m,d]=mi.min,f=new Float32Array(e*t*n*7),x=(u,_)=>Math.max(0,Math.floor((u-_)/c)),v=(u,_,E)=>Math.min(E-1,Math.floor((u-_)/c));for(let u of l){let _=Math.min(u.r,Math.sqrt(u.k/.02));for(let E=x(u.p[2]-_,d);E<=v(u.p[2]+_,d,n);E++)for(let M=x(u.p[1]-_,m);M<=v(u.p[1]+_,m,t);M++)for(let w=x(u.p[0]-_,h);w<=v(u.p[0]+_,h,e);w++){let T=u.p[0]-(h+(w+.5)*c),g=u.p[1]-(m+(M+.5)*c),y=u.p[2]-(d+(E+.5)*c),I=T*T+g*g+y*y;if(I>_*_)continue;let P=Math.sqrt(I)||1,N=Math.pow(1-Math.pow(P/u.r,4),2)/Math.max(I,2)-.02/u.k;if(u.d&&(N*=o(u.c0,u.c1,-(T*u.d.x+g*u.d.y+y*u.d.z)/P)),N<=0)continue;let B=(E*t*e+M*e+w)*7,C=N*u.k;f[B]+=u.rgb[0]*N,f[B+1]+=u.rgb[1]*N,f[B+2]+=u.rgb[2]*N,f[B+3]+=T/P*C,f[B+4]+=g/P*C,f[B+5]+=y/P*C,f[B+6]+=C}}for(let u=0,_=0;u<s.length;u+=4,_+=7){let E=f[_+6]||1;for(let M=0;M<3;M++)s[u+M]=a(f[_+M]),r[u+M]=127.5+127.5*f[_+3+M]/E;s[u+3]=a(1)}let p=(u,_)=>{let E=new fs(u,e,t,n);return E.type=_,E.format=en,E.minFilter=E.magFilter=Nt,E.needsUpdate=!0,E};return{tVC:{value:p(s,Vt)},tVD:{value:p(r,on)}}}var A1="uniform sampler3D tVC,tVD;",fd=i=>`{
  vec3 vq=(vWP+normalize(vWN)*.4-vec3(${mi.min.map(e=>e.toFixed(1)).join()}))/vec3(${mi.size.map(e=>e.toFixed(1)).join()});
  if(all(greaterThan(vq.xz,vec2(0.)))&&all(lessThan(vq.xz,vec2(1.)))){
    vec3 vc=texture(tVC,vq).rgb*(1.-smoothstep(.85,1.1,vq.y)),vd=texture(tVD,vq).xyz*2.-1.,wn=normalize(vWN);
    reflectedLight.directDiffuse+=diffuseColor.rgb*vc*RECIPROCAL_PI*max(dot(wn,vd)*.85+.15,0.);
    ${i?"vec3 hv=normalize(normalize(cameraPosition-vWP)+normalize(vd+.0001));float gl=1.-roughnessFactor;reflectedLight.directSpecular+=vc*pow(max(dot(wn,hv),0.),mix(6.,90.,gl))*gl*gl*.22;":""}
  }}`;function pd(i,e,t="if(abs(w.z)>7.)discard;"){let n=new Di;n.setAttribute("position",new et([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),n.setIndex([0,2,1,0,3,2]),n.setAttribute("ip",new Ii(new Float32Array(i.flatMap(r=>r.p)),3)),n.setAttribute("ic",new Ii(new Float32Array(i.flatMap(r=>new Se(r.c).multiplyScalar(r.k).toArray())),3)),n.setAttribute("is",new Ii(new Float32Array(i.flatMap(r=>[r.w,r.l])),2)),n.instanceCount=i.length;let s=new Ft(n,new Gt({transparent:!0,depthWrite:!1,side:Qt,blending:ii,uniforms:{tN3:{value:e}},vertexShader:"attribute vec3 ip,ic;attribute vec2 is;varying vec2 q;varying vec3 c,w;void main(){vec2 C=cameraPosition.xz,P=mix(C,ip.xz,cameraPosition.y/(cameraPosition.y+ip.y)),d=normalize(P-C),s=vec2(-d.y,d.x);P+=s*position.x*is.x+d*position.z*is.y;q=position.xz;c=ic;w=vec3(P.x,.035,P.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec2 q;varying vec3 c,w;${Yr}
      void main(){${t}float pud=1.-smoothstep(.36,.6,fbm(w*vec3(.33,1.,.33)+20.));float wob=(vn(w*4.)-.5)*.5;float f=exp(-pow(abs(q.x+wob)*2.2,2.))*pow(max(1.-abs(q.y),0.),1.6);gl_FragColor=vec4(c*f*mix(.25,1.,pud)*(.6+.8*vn(w*6.)),1.);}`}));return s.frustumCulled=!1,s.layers.set(1),s}var jr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var gi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},j4=new Bs(-1,1,1,-1,0,1),Th=class extends Ut{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}},Z4=new Th,Zr=class{constructor(e){this._mesh=new Ft(Z4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,j4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var $r=class extends gi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Xs.clone(e.uniforms),this.material=new Gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Zr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var lo=class extends gi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},R1=class extends gi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var C1=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ye);this._width=n.width,this._height=n.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $r(jr),this.copyPass.material.blending=ni,this.timer=new qa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}lo!==void 0&&(a instanceof lo?n=!0:a instanceof R1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var P1=class extends gi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Se}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var md={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Kr=class i extends gi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ye(e.x,e.y):new ye(256,256),this.clearColor=new Se(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(r,a,{type:Vt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let m=new Bt(r,a,{type:Vt,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+h,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let d=new Bt(r,a,{type:Vt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=md;this.highPassUniforms=Xs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ye(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xs.clone(jr.uniforms),this.blendMaterial=new Gt({uniforms:this.copyUniforms,vertexShader:jr.vertexShader,fragmentShader:jr.fragmentShader,premultipliedAlpha:!0,blending:ii,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Se,this._oldClearAlpha=1,this._basic=new bn,this._fsQuad=new Zr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ye(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Gt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ye(.5,.5)},direction:{value:new ye(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Kr.BlurDirectionX=new ye(1,0);Kr.BlurDirectionY=new ye(0,1);var Jr=ud(),co={};function yd(i,{color:e="",rough:t="",emit:n=""}){return i.onBeforeCompile=s=>{s.uniforms.tN3={value:Jr},Object.assign(s.uniforms,co),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+A1+Yr).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+fd(i.isMeshStandardMaterial))},i.customProgramCacheKey=()=>e+t+n,i}var Ln=(i,e)=>yd(new zs({vertexColors:!0,...i}),e),bd=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,gd=i=>bd+`
  vec3 fEm=vec3(0.);
  if(side>.5){
    bool xw=abs(vWN.x)>.5;float U=xw?vWP.z:vWP.x,pn=floor((xw?vWP.x:vWP.z)*.5+.3);vec2 cell=vec2(floor(U/3.),floor(vWP.y/3.2)),f=vec2(fract(U/3.)*3.-1.5,fract(vWP.y/3.2)*3.2),aa=max(vec2(fwidth(U),fwidth(vWP.y)),vec2(.004));
    float s1=h31(vec3(cell,pn+(xw?37.:0.))),s2=h31(vec3(cell.yx+5.,pn+3.));
    #define RECT(cx,cy,hx,hy) (clamp((hx-abs(f.x-(cx)))/aa.x+.5,0.,1.)*clamp((hy-abs(f.y-(cy)))/aa.y+.5,0.,1.))
    vec3 warm=mix(vec3(1.,.50,.16),vec3(1.,.72,.38),s2);
    if(cell.y>.5){
      float fr=RECT(0.,1.82,.80,1.02),gl=RECT(0.,1.84,.62,.84),mu=RECT(0.,1.98,.62,.04),sh=RECT(0.,2.60,.62,.12),si=RECT(0.,.78,.92,.09);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.32,.26)*(.6+.6*n),max(fr,si));
      vec3 g=vec3(.012,.018,.026);diffuseColor.rgb=mix(diffuseColor.rgb,g,gl*(1.-mu));
      float on=step(1.-${i.toFixed(3)},s1);float cur=step(.5,s2)*step(0.,f.x);fEm=warm*on*gl*(1.-mu)*(1.-sh*.6)*(1.-cur*.55)*1.25;
      diffuseColor.rgb*=1.-.55*RECT(0.,.60,.95,.10);
    }else{
      float wi=RECT(0.,1.35,1.22,1.2),bar=.6+.4*step(.18,abs(fract(vWP.y*3.2)-.5));
      float open=step(1.-${(i*2.2).toFixed(3)},s1);vec3 shut=vec3(.10,.115,.12)*bar;
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(shut,vec3(.02),open),wi);fEm=warm*open*wi*1.15*(1.-.85*RECT(.35,1.35,.03,1.2));
      float sg=RECT(0.,2.86,1.35,.2);vec3 neon=s2<.33?vec3(1.,.22,.12):s2<.6?vec3(.12,.62,.9):vec3(1.,.6,.18);diffuseColor.rgb=mix(diffuseColor.rgb,neon*.12,sg);fEm+=neon*sg*open*.95;
    }
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.31,.26)*(.5+.6*n),RECT(0.,.05,3.,.12)*.8);
  }`,xd=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,vd="roughnessFactor*=.55+.6*fbm(vWP*1.3);",Es={wall:Ln({roughness:.92},{color:bd}),facade:Ln({roughness:.9},{color:gd(.15),emit:"totalEmissiveRadiance+=fEm;"}),facadeDark:Ln({roughness:.9},{color:gd(0),emit:"totalEmissiveRadiance+=fEm;"}),ground:Ln({roughness:.62},{color:"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));",rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));"}),metal:Ln({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:vd}),soft:Ln({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:vd}),leaf:Ln({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"}),tower:Ln({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"}),cloth:Ln({roughness:.7,side:Qt},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"}),glass:Ln({roughness:.12,metalness:.3},{}),flesh:Ln({roughness:.38},{color:"float n=fbm(vWP*1.6);diffuseColor.rgb*=mix(.35,1.45,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.03,.03),smoothstep(.55,.7,fbm(vWP*2.7+9.))*.6);"}),water:Ln({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)));"}),uMetal:Ln({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:xd(".26")}),uSoft:Ln({roughness:.75},{color:"diffuseColor.rgb*=mix(.7,1.15,fbm(vWP*3.));",emit:xd(".13")}),horde:yd(new ti({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"}),glow:new bn({vertexColors:!0,color:new Se(1.7,1.7,1.7)}),ring:new bn({vertexColors:!0,color:new Se(.9,.9,.9)}),eyes:new bn({color:new Se(3,3,3)})};function Ah(i,e,t){for(let n of Object.keys(e.parts)){let s=new Ft(e.geometry(n),n==="glowp"?Es.ring:n==="glow"?Es.glow:t?n==="metal"?Es.uMetal:Es.uSoft:Es[n]??Es.soft);s.castShadow=!n.startsWith("glow")&&n!=="ground"&&n!=="water",s.receiveShadow=!0,i.add(s)}}var _d=Ys(42),$4=i=>{let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=Ys(i);for(let s=0;s<46;s++){let r=n()*6.28,a=Math.pow(n(),.7)*34,o=64+Math.cos(r)*a,l=64+Math.sin(r)*a,c=n.range(9,27),h=t.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,"rgba(255,255,255,.16)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(0,0,128,128)}return new Na(e)},K4=[1,2,3,4].map($4),yx=["#fff0c0","#ffc05a","#ff7a22","#c23a10"].map(i=>new Se(i).multiplyScalar(1.6));function Md(i,e,t){for(let n of e){let s=new Ia(new Dr({map:K4[Math.floor(_d()*4)],color:n.c,opacity:n.a,transparent:!0,depthWrite:!1,blending:t?ii:Ms,rotation:_d()*6.28,fog:!t}));s.position.set(n.x,n.y,n.z),s.scale.setScalar(n.s),s.layers.set(1),i.add(s)}}function Sd(i,e,t,n,s,r){let a=new F(...e),o=new F(...t).sub(a),l=o.length(),c=new ei(.12,s,l,128,1,!0).translate(0,-l/2,0),h=new Ft(c,new Gt({transparent:!0,depthWrite:!1,blending:ii,side:Qt,uniforms:{c:{value:new Se(n).multiplyScalar(r)},L:{value:l}},vertexShader:"varying float t;varying vec3 n,v;uniform float L;void main(){t=-position.y/L;vec4 q=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}",fragmentShader:"varying float t;varying vec3 n,v;uniform vec3 c;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.3)*smoothstep(0.,.03,t),1.);}"}));h.position.copy(a),h.quaternion.setFromUnitVectors(new F(0,-1,0),o.normalize()),h.layers.set(1),h.frustumCulled=!1,i.add(h)}function wd(i,[e,t,n,s,r],a,o,l){let c=new Float32Array(a*6),h=Ys(3);for(let f=0;f<a;f++){let x=h.range(e,t),v=h.range(0,n),p=h.range(s,r),u=o*h.range(.5,1.3);c.set([x,v,p,x+u*.16,v+u,p],f*6)}let m=new Ut;m.setAttribute("position",new mn(c,3));let d=new La(m,new Nr({color:"#8fa9c4",transparent:!0,opacity:l,blending:ii,depthWrite:!1}));d.layers.set(1),i.add(d)}function Ed(i){let e=new b1({antialias:!1,powerPreference:"high-performance"}),t=Math.min(devicePixelRatio,2),n=innerWidth,s=innerHeight;e.setPixelRatio(t),e.setSize(n,s),e.shadowMap.enabled=!0,e.shadowMap.type=Hs,document.body.prepend(e.domElement);let r=new Qi,a=new yn(i.fov,n/s,i.near??1,i.far??1400);i.up&&a.up.set(...i.up),a.position.set(...i.pos),a.lookAt(...i.look),a.layers.enable(1);let o=new C1(e,new Bt(n*t,s*t,{type:Vt,samples:2}));o.setPixelRatio(t),o.setSize(n,s),o.addPass(new P1(r,a));let l=new Kr(new ye(n,s),.2,.6,1.15),c=l.setSize.bind(l);return l.setSize=(h,m)=>c(h/2,m/2),o.addPass(l),o.addPass(new $r(new Gt({uniforms:{tDiffuse:{value:null},ex:{value:i.exposure??1.25},vg:{value:i.vignette??.85}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float ex,vg;varying vec2 vUv;float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 q=vUv-.5;vec3 c=texture2D(tDiffuse,vUv).rgb*ex;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,.92);c+=vec3(-.004,.002,.012)*(1.-l);c*=1.-dot(q,q)*vg;c=clamp(c,0.,1.);
      c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(hash(vUv*991.)-.5)*.022;gl_FragColor=vec4(c,1.);}`}))),{renderer:e,scene:r,camera:a,composer:o}}var zt={x:2,z:0,r:13},I1=[84,136],Rh={};function Qr(i=640){if(Rh[i])return Rh[i];let e=i/4,t=i/2,n=t-2;if(e%16)throw new Error("size of a map: a multiple of 64");return Rh[i]={size:i,n:e,cell:4,x0:-t,z0:-t,cellOf:(s,r)=>{let a=Math.floor((s+t)/4),o=Math.floor((r+t)/4);return a<0||o<0||a>=e||o>=e?-1:o*e+a},cellX:s=>s%e*4-n,cellZ:s=>Math.floor(s/e)*4-n}}function ho(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ch=(i,e,t)=>{let n=[],s=e;for(let[r,a]of i)n.push([s,r-a]),s=r+a;return n.push([s,t]),n},Ph=(i,e)=>{let t=0;for(;t<e.length&&i>=e[t][0];)t++;return t},xi=(i,e,t,n,s,r)=>({x:i,z:e,d:[t,n],half:s,side:r}),Rd=i=>i.map((e,t)=>({id:t+1,...e})),Td=4;function Cd({ground:i,size:e=640,reach:t={edge:204,line:184},...n}){let{n:s,cellOf:r,cellX:a,cellZ:o}=Qr(e),l=e/2,c=(C,A)=>A*s+C,h=t.edge,m=t.line,{GATES:d,zoneAt:f}=n,{solids:x,inSolid:v,ours:p,prune:u,shut:_,narrow:E}=i,M=n.outer??d.length;function w(C,A){for(let z=0;z<M;z++){let L=d[z],k=(C-L.x)*L.d[0]+(A-L.z)*L.d[1],$=Math.abs((C-L.x)*L.d[1]-(A-L.z)*L.d[0]);if(k>0&&$<=L.half+Td)return z}return-1}function T(C,A){return w(C,A)<0&&!p(C,A,0)?!1:Math.hypot(C-zt.x,A-zt.z)>=zt.r&&!v(C,A,0)}let g={size:e,n:s,cell:4,x0:-l,z0:-l,walk:new Uint8Array(s*s),zone:new Uint8Array(s*s).fill(255),solid:new Uint8Array(s*s),outside:new Uint8Array(s*s),gate:new Uint8Array(s*s).fill(255),nav:new Uint8Array(s*s)},y=null;function I(C,A,z){return p(C,A,z)&&!(y&&y[r(C,A)]>(z>2?0:1))&&Math.hypot(C-zt.x,A-zt.z)>=zt.r+z&&!v(C,A,z)}let P=d.map(()=>({wall:[],front:[],approach:[],spawn:[]})),N=d.map(C=>4*(Math.abs(C.d[0])+Math.abs(C.d[1])));for(let C=0;C<s*s;C++){let A=a(C),z=o(C),L=w(A,z);if(g.walk[C]=T(A,z)?1:0,g.zone[C]=f(A,z),g.solid[C]=v(A,z,0)||Math.hypot(A-zt.x,z-zt.z)<zt.r?1:0,g.nav[C]=I(A,z,2.5)?1:0,L>=0&&g.walk[C]){let k=d[L],$=(A-k.x)*k.d[0]+(z-k.z)*k.d[1],V=P[L];if($>I1[1]){g.walk[C]=0;continue}g.outside[C]=1,V.approach.push(C),$<N[L]?(V.wall.push(C),g.gate[C]=L):$<N[L]*2&&V.front.push(C),$>=I1[0]&&V.spawn.push(C)}}if(n.free){let{nav:C}=g,A=L=>[2.7,2.9,3.1,3.4].findIndex(k=>!I(a(L),o(L),k)),z=new Set;for(let L=s;L<s*s-s;L++)if(C[L])for(let k of[1,s,s+1,s-1]){let $=L+k;if(!C[$]||I((a(L)+a($))/2,(o(L)+o($))/2,2.42)||k!==1&&k!==s&&!(C[L+(k>s?1:-1)]&&C[L+s]))continue;let V=A(L)+5&7,Z=A($)+5&7;z.add(V<=Z?L:$)}for(let L of z)C[L]=0}if(_)for(let C of _)g.walk[C]=g.nav[C]=0;if(E){g.narrow=new Uint8Array(s*s);for(let C of E)g.narrow[C]=1,g.nav[C]=0}for(let C=M;C<d.length;C++){let A=d[C],z=A.half+Td,L=z+N[C]*2;for(let k=A.z-L;k<=A.z+L+4;k+=4)for(let $=A.x-L;$<=A.x+L+4;$+=4){let V=r($,k),Z=a(V)-A.x,ie=o(V)-A.z,de=Z*A.d[0]+ie*A.d[1];!g.walk[V]||de<0||de>=N[C]*2||Math.abs(Z*A.d[1]-ie*A.d[0])>z||P[C].wall.includes(V)||P[C].front.includes(V)||(de<N[C]?(P[C].wall.push(V),g.gate[V]=C):P[C].front.push(V))}}if(u){let{walk:C,nav:A}=g,z=Ad(C,r(zt.x,zt.z+20),s),L=Ad(A,r(zt.x,zt.z+20),s);if(y=new Uint8Array(s*s),E)for(let k of E)y[k]=1;if(_)for(let k of _)y[k]=2;for(let k=0;k<s*s;k++)C[k]&&!z[k]&&(C[k]=0,y[k]=2),A[k]&&(!L[k]||y[k])&&(A[k]=0);for(let k=s;k<s*s-s;k++)!y[k]&&!A[k]&&!A[k-1]&&!A[k+1]&&!A[k-s]&&!A[k+s]&&(y[k]=1);for(let k of P)for(let $ in k)k[$]=k[$].filter(V=>C[V])}n.lines&&J4(n.zones,d,P,g,s);let B=n.fences??[];if(!n.fences){let C=(L,k,$)=>{let V=null;for(let Z=0;Z<=s;Z++){let ie=Z<s&&g.walk[L(Z)]&&!g.walk[k(Z)]&&!g.solid[k(Z)];ie&&V===null&&(V=Z),!ie&&V!==null&&(B.push($(V*4-l,Z*4-l)),V=null)}},A=(-m+l)/4,z=(m+l)/4-1;C(L=>c(L,A),L=>c(L,A-1),(L,k)=>[L,-m,k,-m]),C(L=>c(A,L),L=>c(A-1,L),(L,k)=>[-m,L,-m,k]),C(L=>c(z,L),L=>c(z+1,L),(L,k)=>[m,L,m,k])}return{...n,outer:M,size:e,EDGE:h,LINE:m,TOWER:zt,FLOOR_H:3.2,SPAWN_DEPTH:I1,solids:x,airbase:n.depots.findIndex(C=>C.air&&C.always),fences:B,grid:g,closed:y,gateCells:P,walkable:T,unitFree:I,ours:p,approachAt:w,cellOf:r,cellX:a,cellZ:o}}function J4(i,e,t,{walk:n,zone:s},r){let a=new Int8Array(r*r).fill(-1),o=new Map(t.flatMap((h,m)=>e[m].line?h.wall.map(d=>[d,e[m].line]):[])),l=[];for(t.forEach((h,m)=>{if(!e[m].line)for(let d of h.wall)a[d]=0,l.push(d)});l.length;){let h=[];for(let m of l)for(let d of[1,-1,r,-r]){let f=m+d;!n[f]||a[f]>=0||(a[f]=Math.max(a[m],o.get(f)??0),h.push(f))}l=h}let c=i.map(()=>[0,0,0,0]);for(let h=0;h<r*r;h++)a[h]>=0&&s[h]<255&&c[s[h]][a[h]]++;i.forEach((h,m)=>{h.line=c[m].indexOf(Math.max(...c[m]))})}function Ad(i,e,t){let n=new Uint8Array(t*t),s=[e];for(n[e]=1;s.length;){let r=s.pop(),a=r%t,o=r/t|0;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=a+c,m=o+l,d=m*t+h;h<0||m<0||h>=t||m>=t||n[d]||!i[d]||c&&l&&(!i[r+c]||!i[r+l*t])||(n[d]=1,s.push(d))}}return n}function ea(i,e=4,t=640){let n=t/4,s=t/2,r=Array.from({length:n*n},()=>null),a=l=>Math.max(0,Math.floor((l+s-e)/4)),o=l=>Math.min(n-1,Math.floor((l+s+e)/4));for(let l of i)for(let c=a(l.z0);c<=o(l.z1);c++)for(let h=a(l.x0);h<=o(l.x1);h++)(r[c*n+h]??=[]).push(l);return r}var L1=i=>(e,t,n,s={})=>({id:e,x:t,z:n,r:8,zone:i(t,n),air:!1,always:!1,...s});function Pd(){let i=[];return{props:i,add:(t,n,s,r,a=1,o=null)=>i.push({id:i.length,type:t,x:n,z:s,ry:r,s:a,r:t==="lamp"?.4:.6*a,solid:!1,...o})}}var k1=(i,e,t)=>!e.some(([n,s])=>Math.abs(i-n)<s+t);function Id(){let i=[[-140,5],[-62,6],[0,9],[70,6],[142,5]],e=[[-145,5],[-70,6],[0,9],[72,6]],t=[117,141],n=[{x:-62,z0:117,z1:144,half:6},{x:70,z0:117,z1:144,half:6}],s=Rd([xi(-62,-184,0,-1,6,"N"),xi(0,-184,0,-1,9,"N"),xi(70,-184,0,-1,6,"N"),xi(184,-70,1,0,6,"E"),xi(184,0,1,0,9,"E"),xi(184,72,1,0,6,"E"),xi(70,144,0,1,6,"S"),xi(-62,144,0,1,6,"S"),xi(-184,72,-1,0,6,"W"),xi(-184,-70,-1,0,6,"W")]),r=[[-62,-70],[0,-70],[70,-70],[70,0],[70,72],[0,72],[-62,72],[-62,0]],a=[[-140,-196,0],[142,-196,0],[-196,-145,1],[196,-145,1],[-196,0,1]],o=Ch(i,-204,204),l=[...Ch(e,-204,204).slice(0,4),[78,116]],c=[1,1],h=[4,3],m=(C,A)=>(C===2||C===3)&&(A===2||A===3),d=[],f=[];for(let C=0;C<5;C++)for(let A=0;A<6;A++){if(m(A,C)){A===2&&C===2&&d.push({id:d.length,block:[2,2],ring:2,rect:[o[2][0],l[2][0],o[3][1],l[3][1]],relay:[20,14]}),f[C*6+A]=m(A,C)&&!(A===2&&C===2)?f[14]:d.length-1;continue}let[z,L]=o[A],[k,$]=l[C],V=A===0||A===5||C===0||C===4?0:1,Z=[A<=2?L-1.7:z+1.7,C<=2?$-1.7:k+1.7];f[C*6+A]=d.length,d.push({id:d.length,block:[A,C],ring:V,rect:[z,k,L,$],relay:Z})}let x=(C,A)=>Math.abs(C)>204||A<-204||A>144?255:f[Ph(A,e)*6+Ph(C,i)],v=C=>Math.ceil(C/3)*3,p=C=>Math.floor(C/3)*3,u=[],_=[],E=null,M=null;{let C=ho(909),A=(z,L,k,$,V,Z,ie="house")=>u.push({id:u.length,x0:z,x1:L,z0:k,z1:$,floors:V,h:V*3.2,zone:x((z+L)/2,(k+$)/2),block:Z,kind:ie});o.forEach(([z,L],k)=>l.forEach(([$,V],Z)=>{let ie=v(z+3.5),de=p(L-3.5),Ie=v($+3.5),K=p(V-3.5),he=de-ie,Ee=K-Ie,Re=m(k,Z),ve=[k,Z];if(k===h[0]&&Z===h[1]){M={x0:z,x1:L,z0:$,z1:V,zone:f[Z*6+k]};return}if(k===c[0]&&Z===c[1]){A(ie,de,Ie,Ie+21,6,ve,"hospital"),A(ie,ie+21,Ie+21,K,4,ve,"hospital"),E={x:de-14,z:K-13,r:10};return}let Be=he>36?2:1,ot=Ee>36?2:1,ze=p((he-(Be-1)*6)/Be),tt=p((Ee-(ot-1)*6)/ot);for(let Je=0;Je<Be;Je++)for(let Te=0;Te<ot;Te++){let Rt=Je?de-ze:ie,pt=Te?K-tt:Ie,$t=Rt+ze/2,St=pt+tt/2,Ht=[C(),C(),C(),C(),C()];if(Re&&Math.hypot($t-zt.x,St-zt.z)<47)continue;if(!Re&&Ht[0]<.07){_.push({x0:Rt,x1:Rt+ze,z0:pt,z1:pt+tt,zone:x($t,St)});continue}let wt=Math.hypot($t,St)<110;A(Rt,Rt+ze-(Ht[1]<.4?3:0),pt,pt+tt-(Ht[2]<.4?3:0),wt?4+Math.floor(Ht[3]*5):Ht[4]<.1?9:3+Math.floor(Ht[3]*3),ve)}}))}let w=L1(x),T=[w(0,28,24,{always:!0}),w(1,-10.7,-92),w(2,92,10.7),w(3,10.7,91),w(4,-104,-10.7),w(5,-24,-26,{air:!0,always:!0,r:10}),w(6,E.x,E.z,{air:!0,r:10})],{props:g,add:y}=Pd(),I=ho(417);for(let[C,A]of i)for(let z=-178,L=0;z<112;z+=27,L++)if(k1(z,e,3)){let k=L%2?1:-1;y("lamp",C+k*(A+.8),z,-k*Math.PI/2,1)}for(let[C,A]of e)for(let z=-178,L=0;z<182;z+=27,L++)if(k1(z,i,3)){let k=L%2?1:-1;y("lamp",z,C+k*(A+.8),k>0?Math.PI:0,1)}for(let C=-178;C<182;C+=22)k1(C,i,2)&&y("lamp",C,115,Math.PI,1);for(let C=0;C<18;C++){let A=C/18*6.283;Math.abs(Math.cos(A))<=.94&&Math.abs(Math.sin(A))<=.94&&y("tree",zt.x+Math.cos(A)*27,zt.z+Math.sin(A)*27,0,1)}for(let C=0;C<30;C++)y("tree",M.x0+5+I()*(M.x1-M.x0-10),M.z0+5+I()*(M.z1-M.z0-10),0,1+I()*.6);let{cellOf:P}=Qr(),N=ea(u),B={solids:u,inSolid(C,A,z){let L=N[P(C,A)];if(L){for(let k of L)if(C>k.x0-z&&C<k.x1+z&&A>k.z0-z&&A<k.z1+z)return!0}return!1},ours(C,A,z){if(Math.abs(C)<=184-z&&A>=-184+z&&A<=t[0]-z)return!0;for(let L=0;L<2;L++){let k=n[L];if(Math.abs(C-k.x)<=k.half+.5-z&&A>=k.z0-2*z-1&&A<=k.z1-z)return!0}if(Math.max(Math.abs(C),Math.abs(A))>=184-2*z-1)for(let[L,k,$]of a){let V=$?C:A,Z=$?A-k:C-L,ie=Math.sign($?L:k),de=V*ie;if(Math.abs(Z)<=8-z&&de>=184-2*z-1&&de<=192-z)return!0}return!1}};return{id:"block8",name:{zh:"\u7B2C\u516B\u8857\u533A",en:"BLOCK 8"},RV:i,RH:e,CANAL:t,BRIDGES:n,GATES:s,MID:r,BLOCKED:a,BX:o,BZ:l,HOSPITAL:c,PARK:h,zones:d,zoneAt:x,CORE_ZONE:d.findIndex(C=>C.ring===2),buildings:u,lots:_,helipad:E,park:M,depots:T,props:g,ground:B,landmarks:[{type:"tower",kind:"silent",x:zt.x,z:zt.z,r:zt.r},...n.map(C=>({type:"bridge",kind:"flat",...C})),{type:"helipad",...E}],bounds:{x0:-204,x1:204,z0:-204,z1:144}}}var Ld={cap:15.5,walker:1.2,runner:3,dark:1.25,beam:.7,beamHalf:.175,beamRange:270,beamPeriod:1/0,beamLinger:.5,lure:.72,gnaw:1,tower:.38,bite:22,biteMax:100,climb:{pack:7,thin:5,after:6,rate:6},hunt:{walker:28,runner:40,near:12,far:.4,bodies:100,pace:1.3,every:5},ebb:.35,lullToll:2,glare:1.5,share:.4};var U1={blocks:.06,depth:3,light:["rifle","pistol","gatling","mg","drone"]},uo={anvil:{hp:420,hide:.4,speed:7,run:1.6,turn:1.5,aimTurn:2.4,r:2.4,y:0,block:3.3,repair:1,relay:1,load:{ammo:16,belt:100,spare:5,charges:3},main:{w:"cannon",period:5,range:220,pierce:60,half:1.5,r:6,foe:480,least:3},side:{w:"mg",period:.5,range:24,r:3,n:.55,foe:7,use:4,change:4},ability:{w:"canister",cd:18,range:50,half:.36,rays:13,rows:2,foe:170},crush:{w:"crush",speed:2,period:.5,r:2.5,n:1.2,foe:6}},rain:{hp:170,speed:9,run:1.6,turn:2.6,aimTurn:3,r:2.2,y:0,block:0,repair:1,relay:1,load:{ammo:8,spare:0},main:{w:"rocket",period:8,range:350,min:60,count:1,every:.2,spread:4,scatter:.035,r:12,foe:300,flight:1.2,velocity:110,swap:20,least:5},ability:{w:"rocket",cd:40,every:.1,wide:2}},wick:{hp:200,speed:6.5,run:1.6,turn:9,aimTurn:9,r:1.4,y:0,block:0,repair:2.6,relay:2,load:{ammo:1200,charges:3},main:{w:"rifle",period:.5,range:70,r:3,n:2.05,foe:31,men:4,mag:30,use:2,change:2.5,stagger:2.5},sidearm:{w:"pistol",range:45,n:.2},ability:{w:"gatling",cd:22,time:6,draw:.5,range:70,half:.21,slow:.3,period:.2,lots:3,r:3,n:.85,foe:4,rocket:{w:"bazooka",draw:.6,stow:.5,min:10,range:80,near:2,r:5,foe:300,velocity:130},drone:{w:"drone",range:30,y:9,period:.4,r:2,n:.8,foe:3,rounds:4}},medic:{calm:.06,hit:.02,after:3,help:.02,range:10}},owl:{hp:150,speed:17,run:1.4,turn:4,aimTurn:5,r:2,y:34,block:0,repair:0,relay:0,load:{ammo:300,charges:3},main:{w:"gun",period:.3,range:120,r:4,n:1.5,foe:14,heat:.05,use:1.25},cool:.09,reset:.25,ability:{w:"strike",cd:20,count:8,draw:.1,every:.11,min:22,range:100,spread:8,velocity:95,r:5.5,foe:35}}};var Ex={cone:.105,wide:.21,first:15,guard:8,pace:1/1.5,think:7,error:1,near:30,nearer:1.6,same:6,keep:1.25,own:2.5,reach:180,gate:100,worth:{anvil:3,rain:25}},kd={near:10,lamp:16,arm:2.3,gate:{out:78,in:20,wide:.3,lines:[78,48,40]},plaza:45,depot:12,torch:{reach:40,half:Math.PI/9,run:16},pool:{ahead:13,r:16,round:30},head:{reach:45,half:Math.PI*25/180},search:{r:14,min:20,max:48},glow:["boss","spitter","siege"]};var{abs:ta,min:fo,max:po}=Math;function Dd(i,e,t,n,s,r,a,o){let l=(ta(r)*t+ta(s)*n)/2,c=(ta(s)*t+ta(r)*n)/2;return{x:i,z:e,w:t,d:n,f:[s,r],ry:Math.atan2(s,r),h:a,x0:i-l,x1:i+l,z0:e-c,z1:e+c,...o}}var Ud=(i,e,t,n)=>{let s=e-i.x,r=t-i.z,[a,o]=i.f;return ta(s*o-r*a)<i.w/2+n&&ta(s*a+r*o)<i.d/2+n},Q4=i=>({gate:i.id-1,pts:[[2,-1],[2,1],[72,1],[72,-1]].map(([e,t])=>{let n=(i.half+6+(e-2)*.22)*t;return[i.x+i.d[0]*e-i.d[1]*n,i.z+i.d[1]*e+i.d[0]*n].map(s=>Math.round(s*10)/10)})}),Nd=i=>{let e=[],t=0;for(let n of i?i.split(" "):[]){let[s,r=1]=n.split(".").map(a=>parseInt(a,36));t+=s;for(let a=0;a<r;a++)e.push(t++)}return e};function eg(i,e){let{cellOf:t}=Qr(e),n=ea(i,4,e);return(s,r,a)=>{let o=n[t(s,r)];if(o){for(let l=0;l<o.length;l++)if(Ud(o[l],s,r,a))return!1}return!0}}function F1(i){let e=i.size??640,{n:t,cellOf:n}=Qr(e),s=new Uint8Array(t*t).fill(255);{let w=0;for(let T of i.cells.split(" ")){let[g,y=1]=T.split(".").map(I=>parseInt(I,36));s.fill(g?g-1:255,w,w+y),w+=y}}let r=(w,T)=>{let g=n(w,T);return g<0?255:s[g]},a=i.zones.map((w,T)=>{let g=w.blocks.flatMap(P=>i.blocks[P]),y=g.map(P=>P[0]),I=g.map(P=>P[1]);return{id:T,block:null,...w,rect:[fo(...y),fo(...I),po(...y),po(...I)]}}),o=ho(i.seed),l=i.houses.map(([w,T,g,y,I,P,N,B,C],A)=>Dd(w,T,g,y,I,P,N*3.2,{id:A,floors:N,zone:r(w,T),block:null,kind:i.kinds[B],v:Math.round(o()*1e3)/1e3,...C?{top:C}:{},...N>8?{breaks:!1}:{}})),c=i.walls.map(([w,T,g,y,I,P,N,B])=>Dd(w,T,g,y,I,P,N,{kind:i.wallKinds[B]})),h=[...l,...c],m=ea(h,4,e),d=i.outline,f=d.map((w,T)=>{let g=d[(T+1)%d.length],y=g[0]-w[0],I=g[1]-w[1];return{ax:w[0],az:w[1],dx:y,dz:I,q:1/(y*y+I*I),x0:fo(w[0],g[0]),x1:po(w[0],g[0]),z0:fo(w[1],g[1]),z1:po(w[1],g[1])}}),x=ea(f,4,e),v=(w,T)=>{let g=!1;for(let y=0;y<f.length;y++){let I=f[y],P=I.az+I.dz;I.az>T!=P>T&&w<I.dx*(T-I.az)/I.dz+I.ax&&(g=!g)}return g},p={solids:h,prune:!0,shut:i.shut?Nd(i.shut):null,narrow:i.narrow?Nd(i.narrow):null,inSolid(w,T,g){let y=m[n(w,T)];if(y){for(let I=0;I<y.length;I++)if(Ud(y[I],w,T,g))return!0}return!1},ours(w,T,g){let y=n(w,T);if(y<0)return!1;let I=x[y];if(I)for(let P=0;P<I.length;P++){let N=I[P],B=w-N.ax,C=T-N.az,A=po(0,fo(1,(B*N.dx+C*N.dz)*N.q)),z=B-A*N.dx,L=C-A*N.dz;if(z*z+L*L<g*g)return!1}return I?v(w,T):(u[y]||=v(w,T)?1:2)===1}},u=new Uint8Array(t*t),_=i.zones.map((w,T)=>{let g=[w.relay];for(let y=w.pole;y>=0;y=i.poles[y][2])g.push([i.poles[y][0],i.poles[y][1]]);return g.push([zt.x,zt.z]),{zone:T,pts:g}}).filter(w=>a[w.zone].ring<2),E=i.gates.map((w,T)=>({id:T+1,x:w.x,z:w.z,d:w.d,half:w.half,side:w.side,name:w.name,road:w.road,door:w.door,...i.lines?{line:w.line??0,no:w.no,back:w.back??-1,out:kd.gate.lines[w.line??0]}:{}})),M=L1(r);return{id:i.id,name:i.name,size:e,reach:i.reach,free:!0,GATES:E,MID:i.mid,lanes:i.lanes,zones:a,zoneAt:r,CORE_ZONE:a.findIndex(w=>w.ring===2),buildings:l,walls:c,rampart:i.rampart,towers:i.towers,fields:i.fields,yards:i.yards??[],share:i.share,outer:i.lines?E.filter(w=>!w.line).length:E.length,lines:i.lines??null,spans:i.spans??[],mouths:i.mouths??[],kills:E.filter(w=>!w.line).map(Q4),airFree:eg(h.filter(w=>w.h>uo.owl.y-3),e),helipad:i.helipad,park:null,lots:[],decor:i.decor,landmarks:i.landmarks,roads:i.roads,blocks:i.blocks,water:i.water,fences:i.fences,edge:i.edge,outline:d,poles:i.poles,cables:_,stops:i.stops,bounds:i.bounds,ground:p,RV:null,RH:null,BX:null,BZ:null,CANAL:null,BRIDGES:[],BLOCKED:[],HOSPITAL:null,PARK:null,depots:i.depots.map(([w,T,g,y,I,P,N],B)=>M(B,w,T,{r:g,air:!!y,always:!!I,...i.lines?{line:P,guard:N??-1}:{}})),props:i.props.map(([w,T,g,y,I,P],N)=>({id:N,type:w?"tree":"lamp",x:T,z:g,ry:y,s:I,r:w?.6*I:.4,solid:!1,kind:i.propKinds[P]}))}}var tg={id:"shanghai",name:{zh:"\u4E0A\u6D77 \xB7 \u6CB3\u53E3",en:"SHANGHAI / RIVER MOUTH"},lines:[{line:0,name:"\u5916\u7EBF \xB7 \u6C5F\u9632\u4E0E\u5916\u73AF"},{line:1,name:"\u4E2D\u7EBF \xB7 \u9AD8\u67B6\u5185\u73AF"},{line:2,name:"\u5185\u7EBF \xB7 \u5854\u4E0B"}],shut:"6lm.5 5o.b f.d 55.6 7.j 8.f 4y.d 6.l 6.g 4s.j 6.l 6.g 4p.m 6.l 6.g 4l.q 6.l 7.f 4i.t 6.l 7.f 4f.w 6.m 6.f 4e.x 6.m 6.f 4f.w 6.m 6.f 4f.w 6.m 6.f 46.3 7.v 6.m 6.e 46.4 7.v 6.m 6.e 44.7 7.t 7.m 6.e 42.9 7.t 7.m 6.e 41.b 7.s 7.m 7.d 40.c 7.s 8.m 6.d 3z.e 6.a 5.d j.b 6.c 3z.f 7.6 8.d n.7 6.c 3x.h 7.6 a.b p.5 6.c 3w.j 7.3 g.7 6.6 g.2 6.c 3v.k s.5 6.d h.4 6 3v.m u.2 6.g o 3u.m k.3 g.i m 3t.l c.2 7.6 e.h l.3 3s.j e.f 3 b.h 6 9.7 3s.i g.e 5.2 9.h 6.2 6.9 3r.h a.2 7.d 5.4 7.i 4.3 6.9 3r.e a.5 7.d 5.4 8.i 2.4 6.8 3r.d a.8 7.c 5.4 8.o 6.8 3q.b b.a 7.d 3.5 8.o 6.8 3p.a a.e 7.k 8.o 6.7 3q.8 a.g 7.k 7.p 6.7 3p.8 8.k 7.j 7.p 6.6 3p.7 8.m 7.j 7.p 7.5 3o.7 7.p 7.i 7.p 7.5 3n.7 6.r 7.j 6.o 9.4 3n.6 6.s 8.i 6.o 9.4 3m.7 5.w 2.l 7.n 7.6 3m.6 5.x 2.l 7.q 4.6 3l.6 5.y 3.l 6.q 4.6 3l.6 4.10 2.m 3.s 4.6 3k.6 5.10 2.m 3.s 4.6 3k.6 4.11 2.n 2.s 4.6 3j.6 5.10 5 6.e 2.s 6.3 3k.6 4.z j.9 2.r 7.3 3j.6 4.w r.5 2.d l.3 3j.5 5.w 1x.2 3i.6 4.x e.3 1g 3j.6 4.x e.3 15.4 7 3j.17 f.8 3.2 g.4 2.c 7 3i.19 e.f 7.a 3.c 7 3i.19 e.f 7.a 3.c 3p.1b d.e 8.a 3.c 3p.1b e.d 8.a 3.d 3n.1c e.e 7.a 2.e 3n.1d e.d 5.b 3.c 3p.1c f.d 8.8 3.b 3q.1c g.b 9.8 3.a 3r.1d g.a e.3 2.a 3s.1d g.8 g.2 3.9 3s.1e 19.8 6 3m.1e 1e.2 6.2 3m.1e 1l.3 3m.1d n.5 s.5 3m.z 4.9 o.5 d.6 8.5 3m.h h.2 7.6 o.4 8.e 6.5 4t.5 q.3 6 1.d 5.7 4w.2 r.2 6.e 5.8 5p.3 1 6.9 6.9 4k.2 u a.2 7.a 5.9 4l u.2 7.4 6.a 5.a 47.3 6.7 5.4 k.3 9 c.2 6.b 3n.f 4.2 a.e k.5 q 1.b 3m.g 4 d.c k.7 o.d 3m.g i.c l.4 1 p.c 3m.f 4 f.b l.6 n.e 3m.f k.b l.8 l.e 3l.g k.b l.7 n.c 3m.g k.c k.7 n.c 3m.g 3 g.c k.6 p 1 2.5 3n.g 3 g.d j.6 r.2 3s.h 3 g.d k 1 1 4m.g 3 g.e h 2.2 4o.g 4 f.f 1m 3m.g 4 e.g 1e.2 5.2 3m.g 4.2 d.8 2.7 1b.3 6.2 3m.g 4.3 a.6 6 o.2 r.4 5.2 3m.h 4.4 6.4 1 v 2 1.2 n.6 3.3 3m.h 4.3 c v.7 n.d 3m.b 12.2 g.8 l.e 4v.5 i.7 n.b 4w.4 j.7 n 1.9 4m.2 8.4 j.6 o 1.9 4l 1.2 3.7 k.4 1.2 p.9 4b.n m.3 1 i.2 1 5.9 3y.6 6.n m.3 5 d 1.4 5.8 3n.g 7.m u.3 b.4 9.7 3m.h 8.l x.3 7.4 c.5 3m.h 8.l z.4 3.4 f.4 3l.h 8.l 12 5.2 h.2 3l.i 8.k 19.3 43.h 8.k 19.3 7.3 3t.h 7.m 18.4 6.5 3r.i 5.n 18.5 3.a 3o.i 7.m 9.3 3 r.l 3l.i 7.m 8.5 3 o.n 3l.i 7.n 5.7 3.2 o.n 3k.i 7.n 5.7 3.3 n.2 9.c 3l.h 9.l 8.3 3.5 g.2 4.2 c.9 3l.g b.e 4 a 8.2 e.3 4d.f b.a 8 y.3 4e.h 9.7 1 e.4 p.5 4d.g a 6.2 e.6 3.5 c.7 g.9 3q.f 4 s.6 3.6 8.a g.d 3m.f x.7 3.5 8.a 9.k 3n.b l.2 8 4.7 3.5 7.b 3 9.g 3n.7 q 7.3 4.7 3.4 7.9 g.g 3n s.e 5.6 3.4 5p.i 4.6 3.4 5k.n 6.4 2.3 5j.r 6.2 3.2 i.2 4.3 4n.2 6.q h.f 4.3 8.i 3t.6 6.r f.g 3.7 5.i 3o.b 7.s b.i 3.u 3n.b 8.t 8.i 7.s 3n.b 9.r 8.j 7.s 3o.b 8.r 8.j 7.t 3o.a 9.q 8.j 7.t 3o.b 8.p 8.k 7.t 3p.b 6.q 8.j 8.s 3r.a 7.q 7.j 8.s 3r.d 5.q 5.k 8.u 5 3k.d 5.n 1 3.o 3.v 1 3r.d 6.l 5 1.k 1 3 1.t 3u.d 6.k 6.m 6.u 3t.e 6.j 6.l 6.w 3t.e 6.i 6.l 6.w 3u.e 6.h 6.l 6.w 6 3o.e 6.f 7.i 9.w 6 3p.e 6.e 6.i b.p 3.2 7 3q.e 6.d 6.i b.o 5 7 3r.e 7.2 8 6.i b.o 5 6.2 3s.f f 6.j a.o 5 6.2 3t.f l.l 8.o 5 6.2 3t.g l.i a.c 3.a 3 7.3 3t.h l.6 6 d.7 9.2 i.3 3u.j 18.7 t.3 3w.h 10.2 6.7 t.3 3x.k a j.4 6.3 n.4 6.3 3y.m 7.4 e.6 m.e 6.3 40.k 6.9 8.8 m.e 6.3 41.j 6.9 8.9 c 7.f 6.3 42.i 6.9 5.c 8.6 1.k 6.3 43.h 6.q 6.t 6.3 45.e 7.q 6.t 6.3 46.d 6.r 6.t 6.3 48.b 6.r 6.t 6.3 4a.9 6.r 6.t 6.4 4b.7 6.r 6.t 6.4 4d.4 7.r 6.t 6.4 4f.2 7.r 6.t 6.4 4n.s 7.r 7.4 4o.r 7.r 7.4 4q.q 6.r 6.5 4t.n 6.r 6.5 4v.l 6.r 6.5 4y.i 7.p 8.4 51.8 f.l 66.e 6i.3",narrow:"g0y.4 6k.4 6k.3 6k.4 6k.4 6k.4 5h.4 z.4 5c 3.6 5 r.4 5d 4.6 w.4 5d 4.6 w.4 6k.3 5j.7 x 5e 3.9 6f.a 6e.a d1.a 6d.b 6d.b 3 6a.9 1ac.c 6c.c 3 68.c 3 69.b 27n 5.9 69 4.a 6d.b 6d.b cz.e 69.g 68.g 68.g 13u.3 6l.4 6k.4 6e.2 4.4 6c.6 1.7 6a.g 68.h 67 2.e 6c.5 3.4 6c.5 5.2 6d.4 6l.4 6k.4 6k.4 6k.4 6k.4 6k.3",mouths:[{x:37.4,z:-89.3,d:[-.2648,.9643],half:2.6,road:"store"},{x:49.1,z:-138.4,d:[.1946,-.9809],half:2.6,road:"store"},{x:-134,z:-103.7,d:[-1,0],half:2.4,road:"li-1"},{x:-133,z:-103.7,d:[1,0],half:2.4,road:"li-1"},{x:-123,z:-103.7,d:[-1,0],half:2.4,road:"li-1"},{x:-96,z:-103.7,d:[1,0],half:2.4,road:"li-1"},{x:-123,z:-83.7,d:[-1,0],half:2.4,road:"li-2"},{x:-83,z:-83.7,d:[1,0],half:2.4,road:"li-2"},{x:-133,z:-63.7,d:[-1,0],half:2.4,road:"li-3"},{x:-85,z:-63.7,d:[1,0],half:2.4,road:"li-3"},{x:-141,z:-23.7,d:[-1,0],half:2.4,road:"li-4"},{x:-91,z:-23.7,d:[1,0],half:2.4,road:"li-4"},{x:-127,z:36.3,d:[-1,0],half:2.4,road:"li-5"},{x:-81,z:36.3,d:[1,0],half:2.4,road:"li-5"},{x:-142,z:56.3,d:[-1,0],half:2.4,road:"li-6"},{x:-74,z:56.3,d:[1,0],half:2.4,road:"li-6"},{x:-95.1,z:82.1,d:[-.4649,-.8854],half:2.5,road:"old-a"},{x:-99.1,z:155.3,d:[-.3056,.9522],half:2.5,road:"old-a"},{x:-134,z:109.7,d:[-.8941,.4478],half:2.5,road:"old-b"},{x:-60.8,z:121.2,d:[.8436,.537],half:2.5,road:"old-b"}],spans:[{kind:"gatehouse",y:12,h:10,w:8,pts:[[-62.1,-137.3],[-58,-162]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[46.2,121.5],[45.8,96.5]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[38.8,156],[41.3,131.1]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-267.1,68.5],[-243.3,61]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-97.6,-18],[-72.7,-19.7]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[7.2,-74.6],[9,-99.5]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-60,276.4],[-62,251.5]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[103.1,-65.3],[128,-62.8]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[100.7,45.8],[125.5,42.2]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[102.6,-127.5],[127.2,-132.4]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[119.2,128.4],[143.4,122]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-98.9,-239.1],[-101.7,-263.9]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-50.1,-70.8],[-69.7,-55.4]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-4.4,73.8],[20.3,69.9]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-69.2,124.2],[-44.4,127.9]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-8,-206.6],[-33,-207.5]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-262.8,96.6],[-238,99.6]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[62.3,273.4],[57.4,248.9]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-148.4,260.1],[-147.7,235.1]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-254.8,179],[-232.9,166.9]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-2.4,-67.2],[-25.2,-57]]},{kind:"gatehouse",pts:[[-2.2,-127.7],[-27,-131.1]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[-94.1,-140.2],[-116.8,-129.8]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[-183.8,-72.3],[-187.1,-47.5]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[-179.5,14.3],[-173.5,38.5]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[-169.8,108.3],[-167.1,133.2]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[-116.9,173.4],[-93.2,181.2]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[-11.4,178.6],[13.5,180.7]],y:12,h:8,w:8},{kind:"gate",gate:1,pts:[[-161.2,-314.5],[-188.6,-302.3]],y:12,h:5,w:14},{kind:"gate",gate:2,pts:[[-.8,-340.5],[-30.7,-341.5]],y:12,h:5,w:14},{kind:"gate",gate:3,pts:[[106.2,-340.5],[76.4,-337.4]],y:12,h:5,w:14},{kind:"gate",gate:4,pts:[[125.7,342.3],[155.7,343.7]],y:12,h:5,w:14},{kind:"gate",gate:5,pts:[[-6.3,346.3],[23.6,343.6]],y:12,h:5,w:14},{kind:"gate",gate:6,pts:[[-148,322.1],[-118.6,327.7]],y:12,h:5,w:14},{kind:"gate",gate:7,pts:[[-326.1,138.9],[-319.6,168.2]],y:12,h:5,w:14},{kind:"gate",gate:8,pts:[[-350.2,27.6],[-347.7,57.5]],y:12,h:5,w:14},{kind:"gate",gate:9,pts:[[-347.8,-68.6],[-346.2,-38.6]],y:12,h:5,w:14},{kind:"ring",gate:10,pts:[[-7.5,-176.6],[-30.5,-173.4]],y:12,h:5,w:14},{kind:"ring",gate:11,pts:[[-108.9,-185.5],[-131.5,-179.9]],y:12,h:5,w:14},{kind:"ring",gate:12,pts:[[-199.4,-71],[-199.4,-50.6]],y:12,h:5,w:14},{kind:"ring",gate:13,pts:[[-197.2,19.4],[-195.2,39.8]],y:12,h:5,w:14},{kind:"ring",gate:14,pts:[[-190.2,113.9],[-186.2,133.9]],y:12,h:5,w:14},{kind:"ring",gate:15,pts:[[-119.6,195.1],[-99.4,198.5]],y:12,h:5,w:14},{kind:"ring",gate:16,pts:[[-11.3,198.2],[8.9,200.8]],y:12,h:5,w:14},{kind:"ring",gate:17,pts:[[130.6,196.6],[160.4,192.8]],y:12,h:5,w:14},{kind:"ring",gate:18,pts:[[121,-184.5],[91,-183.5]],y:12,h:5,w:14},{kind:"skybridge",pts:[[108.9,-285.5],[77,-282.2]],y:19,h:4,w:5},{kind:"skybridge",pts:[[155.1,290.5],[129.1,289.3]],y:13,h:4,w:5},{kind:"skybridge",pts:[[15.8,290.6],[-8.1,292.8]],y:17,h:4,w:5},{kind:"skybridge",pts:[[-30.2,-272.4],[-1.2,-271.3]],y:17,h:4,w:5},{kind:"skybridge",pts:[[-35.5,-320.6],[-2.5,-319.4]],y:21,h:4,w:5},{kind:"skybridge",pts:[[-137.8,-196.1],[-115.9,-205.8]],y:12,h:4,w:5},{kind:"skybridge",pts:[[-162.3,-250.9],[-140.4,-260.6]],y:14,h:4,w:5},{kind:"skybridge",pts:[[-111.3,273.2],[-134.9,268.7]],y:12,h:4,w:5},{kind:"skybridge",pts:[[-178.5,42.4],[-184.3,12.6]],y:13,h:4,w:5},{kind:"skybridge",pts:[[-24.9,-51.2],[4.5,-64.2]],y:19,h:4,w:5},{kind:"skybridge",pts:[[58.1,-86.4],[83.6,-60.4]],y:14,h:4,w:5},{kind:"skybridge",pts:[[69.2,101.9],[68.5,128.3]],y:14,h:4,w:5},{kind:"skybridge",pts:[[-231,85.1],[-267.2,89]],y:14,h:4,w:5},{kind:"skybridge",pts:[[62.8,241.1],[68.4,274]],y:15,h:4,w:5},{kind:"skybridge",pts:[[-288,-155.8],[-275.5,-148.7]],y:13,h:4,w:5},{kind:"skybridge",pts:[[-253.6,-200.9],[-243.4,-185.6]],y:12,h:4,w:5}],size:960,reach:{edge:364,line:344},seed:1930,zones:[{ring:2,kind:"core",name:"plaza",relay:[22,15],pole:-1,blocks:[0]},{ring:1,kind:"hospital",name:"hospital",relay:[53.5,55.5],pole:1,blocks:[1]},{ring:1,kind:"field",name:"south field",relay:[-41.5,61.5],pole:2,blocks:[2]},{ring:1,kind:"deco",name:"west inner",relay:[-37.5,-25.5],pole:3,blocks:[3]},{ring:1,kind:"deco",name:"arc",relay:[-34.5,31.5],pole:4,blocks:[4]},{ring:1,kind:"deco",name:"north inner",relay:[-29.5,-36.5],pole:3,blocks:[5,6,7]},{ring:1,kind:"deco",name:"arcade",relay:[38.5,-30.5],pole:5,blocks:[8,9]},{ring:1,kind:"bund",name:"bund north",relay:[48.5,-7.5],pole:6,blocks:[10,11]},{ring:1,kind:"bund",name:"bund south",relay:[49.5,3.5],pole:6,blocks:[12]},{ring:0,kind:"godown",name:"godown west",relay:[-31.5,-92.5],pole:8,blocks:[13,14]},{ring:0,kind:"godown",name:"godown north",relay:[-15.5,-93.5],pole:9,blocks:[15,16]},{ring:0,kind:"bund",name:"bridgehead",relay:[51.5,-86.5],pole:12,blocks:[17,18,19]},{ring:0,kind:"lilong",name:"terraces north",relay:[-89.5,-46.5],pole:16,blocks:[20,21,22,23]},{ring:0,kind:"lilong",name:"terraces mid",relay:[-85.5,19.5],pole:17,blocks:[24,25,26]},{ring:0,kind:"slab",name:"outer north",relay:[-138.5,-75.5],pole:24,blocks:[27]},{ring:0,kind:"lilong",name:"outer mid",relay:[-133.5,10.5],pole:26,blocks:[28]},{ring:0,kind:"lilong",name:"terraces south",relay:[-69.5,67.5],pole:29,blocks:[29,30,31]},{ring:0,kind:"lilong",name:"outer south",relay:[-132.5,22.5],pole:25,blocks:[32]},{ring:0,kind:"oldtown",name:"old town",relay:[-76.5,88.5],pole:31,blocks:[33,34,35,36]},{ring:0,kind:"oldtown",name:"south gate",relay:[-144.5,125.5],pole:36,blocks:[37]},{ring:0,kind:"deco",name:"south inner west",relay:[3.5,96.5],pole:38,blocks:[38]},{ring:0,kind:"deco",name:"south inner east",relay:[15.5,115.5],pole:41,blocks:[39]},{ring:0,kind:"godown",name:"south west",relay:[-2.5,147.5],pole:43,blocks:[40]},{ring:0,kind:"godown",name:"south east",relay:[8.5,147.5],pole:42,blocks:[41]},{ring:0,kind:"bund",name:"bund end",relay:[77.5,72.5],pole:44,blocks:[42,43,44]},{ring:0,kind:"godown",name:"north bank west",relay:[-133.5,-190.5],pole:49,blocks:[45]},{ring:0,kind:"godown",name:"north bank mid",relay:[-27.5,-186.5],pole:51,blocks:[46]},{ring:0,kind:"slab",name:"north bank yards",relay:[-29.5,-237.5],pole:53,blocks:[47]},{ring:0,kind:"godown",name:"north bank east",relay:[-12.5,-187.5],pole:51,blocks:[48]},{ring:0,kind:"slab",name:"radar hill",relay:[84.5,-249.5],pole:61,blocks:[49]},{ring:0,kind:"godown",name:"port",relay:[116.5,-193.5],pole:68,blocks:[50]},{ring:0,kind:"slab",name:"creek road",relay:[-210.5,-71.5],pole:73,blocks:[51]},{ring:0,kind:"slab",name:"estate west",relay:[-207.5,20.5],pole:75,blocks:[52]},{ring:0,kind:"slab",name:"estate west outer",relay:[-272.5,25.5],pole:84,blocks:[53]},{ring:0,kind:"slab",name:"estate southwest",relay:[-207.5,41.5],pole:85,blocks:[54,55]},{ring:0,kind:"slab",name:"estate southwest outer",relay:[-266.5,47.5],pole:86,blocks:[56,57]},{ring:0,kind:"slab",name:"corner",relay:[-120.5,206.5],pole:91,blocks:[58,59]},{ring:0,kind:"slab",name:"estate south",relay:[-12.5,210.5],pole:95,blocks:[60]},{ring:0,kind:"slab",name:"estate south outer",relay:[-10.5,251.5],pole:99,blocks:[61]},{ring:0,kind:"slab",name:"docks",relay:[99.5,149.5],pole:103,blocks:[62]},{ring:0,kind:"slab",name:"docks outer",relay:[42.5,270.5],pole:106,blocks:[63]}],blocks:[[[2,47],[14.2,45.4],[25.5,40.7],[35.2,33.2],[42.7,23.5],[47.4,12.2],[49,0],[47.4,-12.2],[42.7,-23.5],[35.2,-33.2],[25.5,-40.7],[14.2,-45.4],[2,-47],[-10.2,-45.4],[-21.5,-40.7],[-31.2,-33.2],[-38.7,-23.5],[-43.4,-12.2],[-45,0],[-43.4,12.2],[-38.7,23.5],[-31.2,33.2],[-21.5,40.7],[-10.2,45.4]],[[35,38],[42,42],[64,63],[77,71],[67,105],[15,106],[15,88],[11,60]],[[-29,43],[2,61],[6,86],[-55,101],[-58,94],[-62,90],[-62,87],[-49,71],[-36,50]],[[-76,-60],[-53,-46],[-46,-38],[-46,-36],[-42,-33],[-42,-31],[-37,-27],[-44,-12],[-45,-1],[-50,-1],[-70,5],[-79,4],[-81,-13],[-81,-42]],[[-47,7],[-44,7],[-42,18],[-33,33],[-38,38],[-55,65],[-59,68],[-68,49],[-77,15]],[[-38,-83],[-27,-83],[-23,-68],[-13,-47],[-13,-44],[-22,-41],[-29,-35],[-34,-39],[-34,-41],[-38,-44],[-38,-46],[-43,-50],[-43,-52],[-47,-55],[-47,-57],[-65,-78]],[[-73,-70],[-70,-68],[-70,-66],[-54,-46],[-76,-60]],[[-16,-84],[-10,-84],[-9,-66],[-13,-73]],[[-10,-84],[44,-79],[62,-75],[62,-72],[39,-47],[39,-45],[30,-37],[26,-41],[14,-46],[-2,-47],[-4,-55],[-9,-64]],[[49,-45],[50,-44],[41,-26],[37,-32]],[[108,-103],[109,-85],[100,-12],[73,-7],[48,-7],[46,-18],[41,-26],[51,-48],[70,-67],[73,-72],[76,-72],[78,-76],[89,-87],[91,-87]],[[123,-53],[124,-43],[122,-27],[122,18],[124,46],[129,76],[124,58],[118,11],[118,-17],[123,-45]],[[96,-3],[100,-3],[101,24],[106,55],[81,64],[70,57],[49,37],[47,37],[41,31],[41,25],[46,18],[49,2],[78,1]],[[-97,-147],[-61,-146],[-34,-137],[-20,-135],[-20,-128],[-26,-108],[-28,-92],[-71,-87],[-80,-100],[-82,-106],[-86,-110],[-87,-114],[-89,-115],[-90,-119],[-92,-120],[-103,-142],[-104,-146]],[[-109,-161],[-80,-161],[-68,-159],[-43,-152],[-20,-149],[-20,-143],[-64,-155],[-107,-154]],[[41,-139],[46,-139],[46,-134],[35,-88],[5,-92],[-16,-92],[-16,-101],[-10,-121],[-9,-134]],[[40,-153],[42,-153],[43,-147],[6,-143],[-9,-143],[-9,-149],[9,-149]],[[90,-142],[104,-141],[108,-113],[106,-113],[100,-106],[98,-106],[92,-99],[90,-99],[84,-92],[82,-92],[72,-81],[41,-87],[40,-91],[45,-105],[52,-139]],[[118,-163],[119,-161],[138,-163],[138,-153],[131,-121],[128,-90],[126,-122]],[[100,-159],[102,-152],[100,-150],[50,-147],[43,-147],[42,-150],[42,-153],[83,-156]],[[-119,-145],[-115,-145],[-109,-128],[-107,-127],[-102,-115],[-100,-114],[-96,-106],[-124,-106],[-136,-142]],[[-136,-61],[-85,-61],[-85,-59],[-88,-51],[-88,-45],[-90,-45],[-110,-51],[-139,-55]],[[-125,-81],[-80,-81],[-79,-78],[-83,-66],[-133,-66]],[[-123,-101],[-93,-101],[-84,-86],[-124,-86]],[[-141,-21],[-89,-21],[-89,-8],[-86,8],[-106,12],[-123,12],[-128,-1],[-130,-2],[-131,-6],[-135,-10]],[[-144,-47],[-118,-44],[-89,-37],[-90,-26],[-144,-26],[-146,-33]],[[-90,17],[-85,17],[-81,34],[-83,34],[-98,20]],[[-121,-161],[-118,-153],[-140,-150],[-146,-147],[-143,-133],[-133,-109],[-133,-106],[-136,-106],[-136,-102],[-131,-100],[-131,-90],[-133,-83],[-148,-57],[-165,-60],[-208,-123],[-210,-129],[-191,-136],[-159,-152],[-147,-156],[-124,-159]],[[-185,-56],[-152,-49],[-154,-42],[-153,-26],[-145,-10],[-136,2],[-132,13],[-151,15],[-189,25],[-204,25],[-204,20]],[[-144,59],[-72,59],[-64,77],[-68,82],[-70,82],[-74,78],[-87,73],[-109,73],[-122,78],[-135,89],[-144,71]],[[-130,39],[-79,39],[-75,54],[-141,54],[-141,52]],[[-102,19],[-98,19],[-83,34],[-126,34],[-122,25],[-122,21]],[[-136,21],[-130,21],[-131,25],[-136,34],[-140,34],[-140,39],[-147,46],[-153,58],[-153,70],[-151,76],[-140,96],[-144,115],[-168,116],[-200,122],[-185,32]],[[-89,112],[-79,112],[-73,115],[-61,124],[-61,128],[-66,139],[-74,148],[-85,154],[-97,156],[-92,144],[-92,132],[-99,122],[-101,116],[-97,116]],[[-125,108],[-118,108],[-111,114],[-107,115],[-103,125],[-97,133],[-97,143],[-102,155],[-111,154],[-122,148],[-128,142],[-134,131],[-136,114]],[[-93,81],[-85,82],[-77,86],[-71,93],[-68,94],[-61,108],[-60,118],[-78,107],[-90,107],[-98,110],[-88,100],[-88,90]],[[-100,80],[-98,81],[-93,91],[-93,99],[-97,103],[-99,103],[-105,109],[-105,111],[-116,103],[-126,103],[-134,107],[-130,97],[-122,88],[-111,82]],[[-147,123],[-144,123],[-143,130],[-138,142],[-128,154],[-116,161],[-106,163],[-106,168],[-112,185],[-114,202],[-117,205],[-121,204],[-134,194],[-138,193],[-154,181],[-164,176],[-160,124]],[[3,95],[7,95],[7,107],[5,108],[6,114],[0,137],[-33,140],[-57,139],[-52,126],[-53,109]],[[35,113],[74,113],[120,116],[125,138],[96,140],[46,140],[9,136],[14,114]],[[-8,146],[-1,146],[-4,189],[-101,207],[-106,206],[-104,188],[-97,164],[-90,164],[-80,161],[-68,154],[-64,149],[-28,149]],[[7,146],[23,146],[58,150],[98,150],[8,233],[6,211],[2,207],[6,177]],[[140,121],[151,154],[164,213],[171,277],[173,338],[150,336],[156,202],[151,166]],[[77,71],[87,76],[111,83],[117,107],[67,105]],[[104,55],[106,55],[109,74],[83,65],[84,63],[87,63]],[[-182,-298],[-179,-297],[-179,-294],[-174,-286],[-174,-283],[-170,-277],[-170,-274],[-166,-268],[-166,-265],[-162,-259],[-155,-241],[-180,-232],[-231,-209],[-234,-209],[-255,-197],[-259,-192],[-263,-190],[-263,-188],[-268,-184],[-268,-182],[-275,-174],[-286,-152],[-291,-146],[-292,-140],[-290,-138],[-286,-138],[-283,-141],[-265,-174],[-249,-191],[-229,-202],[-209,-209],[-189,-219],[-186,-219],[-182,-222],[-156,-231],[-154,-233],[-150,-232],[-141,-209],[-137,-203],[-137,-200],[-133,-194],[-133,-191],[-126,-181],[-145,-179],[-166,-173],[-207,-153],[-210,-153],[-233,-142],[-265,-130],[-331,-115],[-327,-129],[-316,-150],[-316,-153],[-310,-163],[-310,-166],[-303,-178],[-300,-187],[-286,-203],[-283,-209],[-279,-212],[-276,-218],[-272,-221],[-269,-227],[-265,-230],[-262,-236],[-236,-260],[-234,-260],[-228,-267],[-226,-267],[-221,-273],[-219,-273],[-213,-280],[-209,-281],[-208,-283],[-204,-284],[-203,-286],[-199,-287],[-198,-289]],[[-98,-248],[-83,-248],[-73,-246],[-54,-239],[-29,-227],[-30,-191],[-26,-187],[-24,-170],[-25,-172],[-36,-173],[-71,-182],[-115,-183],[-113,-187],[-113,-193],[-134,-239]],[[-37,-334],[-25,-334],[-28,-236],[-61,-251],[-79,-256],[-102,-256],[-138,-247],[-164,-306],[-97,-326]],[[-10,-259],[26,-257],[45,-254],[61,-249],[78,-241],[93,-237],[97,-200],[97,-180],[8,-171],[-12,-171],[-13,-169],[-15,-188],[-12,-191]],[[37,-340],[51,-338],[76,-331],[83,-331],[92,-246],[48,-262],[20,-266],[-9,-267],[-7,-334],[4,-334]],[[138,-341],[172,-338],[168,-290],[160,-249],[150,-217],[141,-197],[140,-185],[117,-183],[115,-180],[115,-201],[111,-236],[118,-236],[148,-242],[150,-244],[150,-248],[148,-250],[141,-250],[121,-245],[110,-244],[101,-333]],[[-212,-128],[-209,-127],[-208,-123],[-188,-95],[-187,-91],[-185,-90],[-167,-61],[-189,-65],[-204,-65],[-209,-70],[-341,-63],[-338,-87],[-334,-90],[-334,-92],[-262,-108],[-236,-117]],[[-204,-57],[-185,-56],[-204,24],[-207,22],[-216,22],[-263,26],[-269,4],[-270,-14],[-261,-48],[-257,-50],[-209,-52]],[[-276,-49],[-269,-49],[-278,-18],[-278,1],[-271,27],[-343,33],[-348,-10],[-340,-36],[-339,-45]],[[-163,124],[-160,124],[-160,133],[-164,176],[-201,215],[-212,204],[-214,204],[-233,184],[-246,160],[-250,146],[-205,137],[-200,133],[-199,130]],[[-186,32],[-185,36],[-200,122],[-205,119],[-211,119],[-252,128],[-246,101],[-246,82],[-251,62],[-258,44],[-207,40],[-202,36],[-202,34],[-193,34]],[[-259,148],[-253,165],[-239,190],[-221,209],[-219,209],[-213,215],[-246,249],[-273,220],[-273,218],[-281,211],[-281,209],[-288,203],[-314,163],[-313,160]],[[-276,45],[-266,45],[-255,79],[-254,97],[-260,122],[-260,130],[-318,143],[-320,135],[-338,97],[-341,51]],[[-214,216],[-211,216],[-197,231],[-195,231],[-190,237],[-188,237],[-185,241],[-175,247],[-154,252],[-129,252],[-141,316],[-145,316],[-191,294],[-246,250],[-246,248]],[[-165,176],[-162,176],[-158,180],[-154,181],[-153,183],[-118,205],[-121,209],[-127,244],[-159,243],[-170,240],[-183,232],[-200,216],[-200,214],[-192,207],[-192,205],[-182,196],[-182,194]],[[-6,189],[-4,189],[-6,206],[-8,206],[-12,211],[-10,231],[-11,242],[-16,243],[-40,255],[-59,260],[-79,258],[-109,247],[-103,215],[-104,207]],[[-11,250],[-9,250],[-8,254],[-1,339],[-65,340],[-79,334],[-94,330],[-96,328],[-108,325],[-110,323],[-123,320],[-111,255],[-78,267],[-55,268],[-30,260]],[[118,147],[128,147],[134,173],[138,203],[136,249],[67,255],[11,269],[8,233],[30,212],[32,212],[44,199],[46,199],[57,187],[59,187],[71,174],[73,174],[84,162],[86,162],[98,149]],[[130,257],[136,257],[132,336],[128,335],[84,348],[43,346],[28,339],[17,337],[12,287],[13,277],[65,264]]],cells:"0.5gt u.8 0.h v.e 0.56 s.6 u.l 0.9 v.k 0.4x s.d u.r v.n 0.4p s.l u.r v.n 0.4l s.p u.r v.n 0.4i s.s u.r v.n 0.4e s.w u.r v.n 0.4b s.z u.r v.n 0.48 s.12 u.r v.n 0.45 q s.14 u.r v.n 0.43 q.3 s.14 u.r v.n 0.41 q.5 s.14 u.r v.n 0.3z q.7 s.14 u.r v.n 0.3y q.8 s.14 u.r v.n 0.3w q.a s.14 u.s v.l 0.3v q.d s.13 u.s v.l 0.3u q.e s.13 u.s v.l 0.3t q.g s.12 u.s v.l 0.3r q.i s.11 u.t v.l 0.3q q.k s.10 u.t v.l 0.3p q.l s.10 u.t v.l 0.3o q.n s.z u.t v.l 0.3n q.o s.z u.t v.k 0.3n q.q s.y u.t v.k 0.3m q.r s.z u.t v.j 0.3k q.t s.z t.7 u.m v.j 0.3j q.v s.x t.g u.e v.j 0.3i q.w s.x t.j u.b v.i 0.3j q.x s.9 r.a s.d t.m u.8 v.i 0.3i q.y s.6 r.g s.a t.o u.6 v.i 0.3h q.10 s.2 r.l s.8 t.u v.i 0.3g q.11 r.p s.6 t.v v.g 0.3h q.11 r.r s.4 t.u v.h 0.3g q.13 r.t t.w v.g 0.3f q.14 r.u t.v v.f 0.3f q.16 r.t t.v v.f 0.3e q.17 r.t t.v v.f 0.3e q.18 r.s t.v v.e 0.3e q.19 r.s t.v v.e 0.3d q.1b r.r t.v v.e 0.3c q.1c r.r t.v v.d 0.3d q.1d r.q t.v v.d 0.3c q.1e r.q t.v v.c 0.3d q.1e r.q t.v v.c 0.3c q.1f r.q t.v v.9 0.3f q.1g r 0.b r.d t.v v.3 0.3k q.1a 0.6 q r.2 0.f r.8 t.n 0.6 t.2 v.3 0.3k q.16 0.a q r.2 0.j r.4 t.c 0.h t.2 v.3 0.3j q.15 0.c f.2 a 0.m r t.2 0.r t c.4 0.3j q.12 0.f f.2 a 0.m r t.2 0.s c.4 0.3i q.11 0.i f a.2 0.l r t.2 0.s c.5 0.2 c.6 0.39 q.z 0.g f.5 a.d 0.a a.2 t 0.q c.f 0.38 q.y 0.e f.a a.g 0.6 a.2 b.2 0.f c.p 0.38 q.w 0.d f.c d a.m 0 a b.2 0.4 b.9 c.q 0.39 q.t 0.e f.9 d.6 a.o b.f c.q 0.38 q.s 0.e f.a d.8 a.n b.g c.p 0.38 q.p 0.f f.c d.8 a.n b.g c.p 0.37 q.o 0.e f.f d.9 a.m b.g c.p 0.37 q.l 0.f f.i d.8 a.m b.g c.o 0.38 q.h 0.h w.2 f.i d.9 a.l b.g c.o 0.37 q.d 0.j w.5 f.j d.8 a.l b.f c.p 0.37 q.9 0.l w.8 f.i d.9 a.k b.f c.p 0.37 q.5 0.m w.c f.h d.9 a.j b.g c.p 0.37 q 0.n w.f f.i d.9 a.i b.g c.p 0.3s w.j f.h d.9 a.i b.f c.g 8.3 c.6 0.3o w.p f.g d.a a.h b.f c.f 8.4 c.6 0.3k w.t f.g d.b a.g b.f c.e 8.5 c.6 0.3f w.z f.f d.b a.f b.g c.d 8.6 c.6 0.3b w.14 f.e d.c a.e b.f c.d 8.7 c.6 0.37 w.18 f.e d.d a.7 6.9 7.8 b.4 c.b 8.a c.5 0.36 w.1a f.d d.e a 6.e 7.f c.7 8.b c.5 0.36 w.1b f.b d.f 6.g 7.i c.2 8.d c.4 0.36 w.1b f.b d.e 6.h 7.h 8.g c.4 0.36 w.1c f.9 d.f 6.h 7.h 8.h c.3 0.36 w.1d f.8 d.e 6.i 7.h 8.j 0.37 w.1d f.7 d.f 6.g 7.j 8.j 0.37 w.m y.2 w.2 x.j g.3 w f.6 d.g 4.2 6.f 7.h 8.k 0.37 w.6 y.j x.k g.7 f.3 d.f 4.5 6.d 7.g 8.l 0.37 y.p x.j g.a e.4 d.c 4.6 6.c 1 7.e 8.m 0.37 y.p x.j g.a e.a d.6 4.9 6.9 1.6 7.8 8.n 0.37 y.o x.k g.a e.e d 4.b 6.6 1.b 7.6 8.m 0.37 y.o x.k g.9 e.g 4.c 6.3 1.e 7.5 8.m 0.37 y.o x.j g.a e.h 4.c 1.i 7.2 8.n 0.37 y.n x.k g.b e.g 4.c 1.j 7 8.n 0.37 y.n x.k g.b e.g 4.c 1.j 8.o 0.37 y.n x.k g.c e.e 4.c 1.l 8.n 0.37 y.n x.j g.d e.f 4.a 1.m 8.n 0.37 y.m x.k g.e e.e 4.a 1.n 8.m 0.37 y.m x.k g.e e.e 4.a 1.n 8.m 0.37 y.m x.k g.f e.d 4.a 1.n 9 8.a 9.4 8.7 0.37 y.n x.i g.g e.d 4.a 1.o 9.e 8.7 0.37 y.n x.i g.h e.c 4.9 1.o 9.f 8.7 0.37 y.n x.i g.i e.b 5.2 4.4 5.3 1.o 9.f 8.7 0.37 y.n x.i g.i e.c 5.9 1.n 9.f 8.7 0.37 y.n x.h g.j e.b 5.a 1.n 9.f 8.7 0.37 y.o x.g g.f i.4 h.7 e.5 5.a 1.l 9.g 8.7 0.37 y.o x.g g.b i.8 h.8 e.4 5.a 1.l 9.g 8.7 0.37 y.o x.g g.7 i.c h.9 e.3 5.b 1.j 9.i 8.6 0.37 y.o x.g z.5 i.e h.a e.2 5.b 1.j 9.i 8.6 0.37 y.o x.4 z.h i.d h.c e.2 5.b 1.i 9.i 8.6 0.37 y.g 10.9 z.j i.d h.f 5.b 1.h 2.2 9.h 8.6 0.37 y.6 10.j z.j i.c h.g 5.c 1.e 2.5 9.g 8.6 0.37 10.q z.i i.c h.h 5.a 3.2 1.c 2.7 9.f 8.6 0.37 10.q z.i i.b h.i 5.8 3.6 1.9 2.9 9.e 8.6 0.37 10.q z.i i.a h.j 5.7 3.9 1.6 2.b 9.e 8.6 0.36 10.r z.h i.a h.k 5.5 3.b 1.4 2.d 9.8 p.5 8.6 0.36 10.r z.g i.b h.k 5.5 3.e 2.g 9.4 p.7 8.6 0.36 10.r z.g i.b h.l 5.3 3.f 2.h 9.2 p.8 8.6 0.36 10.s z.f i.b h.l 5.2 3.g 2.h p.a 8.6 0.36 10.s z.f i.b h.m 3.h 2.h p.a 8.6 0.36 10.s z.f i.c h.8 j.7 h.6 3.h 2.h p.a 8.7 0.35 10.s z.f i.c h.6 j.b h.3 3.i 2.g p.c 8.6 0.35 10.s z.e i.e h.4 j.d h 3.j 2.g p.d 8.5 0.35 10.s z.e i.e h.2 j.g 3.i l 2.g p.e 8.4 0.35 10.s z.e i.f j.i 3.d l.5 2.f p.k 0.34 10.s z.e i.f j.j 3.8 l.a 2.e p.k 0.35 10.r z.e i.f j.j 3.4 l.e 2.e p.k 0.35 10.r z.e i.e j.l l.h 2.e p.k 0.35 10.r z.d i.f j.l l.h m.l p.6 m.3 p.5 0.35 10.q z.d i.f j.l l.g m.v p.5 0.35 10.p z.e i.e j.m l.g m.v p.5 0.36 10.o z.e i.5 z.5 k.5 j.l l.g m.v p.6 0.35 10.o z.o k.5 j.l l.g m.v p.6 0.36 10.n z.o k.5 j.k l.g m.w p.6 0.36 10.n z.o k.6 j.j l.g m.w p.6 0.37 10.m z.o k.6 j.j l.g m.w p.7 0.36 10.m z.o k.7 j.h n l.c n.4 o.5 m.p 14.2 p.7 0.36 10.m z.n k.9 j.f n.i o.n 14.a p.6 0.37 10.m z.m k.a j.d n.j o.n 14.a p.7 0.36 10.m z.m k.b j.b n.k o.m 14.c p.6 0.36 10.m z.m k.d j.6 n.n o.l 14.d p.6 0.36 10.n z.l k.g n.p o.l 14.e p.6 0.37 10.m z.l k.g n.p o.k 14.f p.7 0.36 10.n z.k k.f n.q o.j 14.g p.7 0.36 10.n z.k k.f n.q o.i 14.i p.6 0.37 10.n z.i 11.2 k.e n.q o.h 14.j p.6 0.37 10.n z.h 11.5 k.b n.r o.g 14.k p.7 0.37 10.n z.f 11.7 k.a n.r o.f 14.l p.7 0.38 10.n z.d 11.a k.8 n.o 12.3 o.d 14.n p.7 0.38 10.o z.b 11.c k.7 n.i 12.9 o.c 14.o p.7 0.39 10.o z.a 11.e k.5 n.d 12.e o.b 14.p p.7 0.3a 10.o z.8 11.g k.3 n.8 12.k o.a 14.q p.8 0.39 10.p z.6 11.i k.2 n.3 12.o o.a 14.s p.7 0.3a 10.p z.4 11.l 12.r o.9 14.t p.7 0.3b 10.o 11 z.2 11.m 12.r o.8 14.u p.7 0.3c 10.m 11.3 z 11.m 12.r o.7 14.u p.8 0.3c 10.l 11.q 12.s o.6 14.v p.8 0.3d 10.j 11.r 12.s o.5 14.w p.9 0.3d 10.h 11.s 12.s o.4 14.x p.9 0.3e 10.f 11.t 12.t 14.10 p.9 0.3f 10.d 11.u 12.t 14.10 p.9 0.3g 10.b 11.u 12.u 14.10 p.9 0.3h 10.9 11.v 12.r 13.2 14.11 p.9 0.3i 10.7 11.w 13.2 12.n 13.5 14.10 p.9 0.3i 10.7 11.w 13.4 12.j 13.7 14.t 15.7 p.9 0.3j 10.6 11.w 13.7 12.d 13.a 14.j 15.h p.9 0.3k 10.5 11.w 13.a 12.7 13.d 14.e 15.m p.9 0.3l 10.4 11.v 13.v 14.a 15.q p.a 0.3l 10.3 11.v 13.w 14.5 15.u p.a 0.3m 10.2 11.v 13.w 15.z p.a 0.3o 11.v 13.w 15.z p.a 0.3p 11.u 13.w 15.z p.a 0.3q 11.s 13.x 15.z p.a 0.3r 11.r 13.x 15.z p.a 0.3t 11.p 13.x 15.z p.a 0.3u 11.o 13.x 15.z p.a 0.3v 11.n 13.x 15.z p.a 0.3x 11.k 13.y 15.y p.b 0.3y 11.j 13.y 15.y p.b 0.3z 11.i 13.y 15.y p.b 0.41 11.g 13.y 15.y p.b 0.43 11.d 13.10 15.x p.b 0.45 11.b 13.10 15.x p.b 0.48 11.8 13.10 15.x p.b 0.4a 11.6 13.10 15.x p.b 0.4c 11.4 13.10 15.x p.b 0.4h 13.z 15.x p.b 0.4l 13.v 15.x p.c 0.4m 13.t 15.x p.c 0.4p 13.q 15.x p.c 0.4s 13.n 15.x p.b 0.4w 13.j 0.4 15.p 0.5fu",kinds:["hospital","slab","godown","deco","bund","lilong"],houses:[[31,77,22,15,-.9982,.0599,5,0],[62,86,26,13,.0995,.995,4,0],[-178,-100,40,28,1,0,30,1],[-220,-100,30,22,1,0,30,1],[-92,-280,44,28,0,1,35,1],[-50.5,-304,30,22,0,1,27,1],[-304,-4,40,28,1,0,28,1],[-333,3.75,26,20,1,0,20,1],[-50,-107.25,23,13,0,1,25,1],[-69,-126.25,20,17,0,1,20,1],[-306,106,42,28,1,0,33,1],[-277,98.25,26,20,1,0,21,1],[-58,225,48,26,0,1,29,1],[-58,180,30,22,0,1,20,1],[72,228,52,28,0,1,26,1],[115.5,216.5,26,20,0,1,29,1],[40,-306,60,32,0,1,40,1],[69.75,-276.25,20,17,0,1,30,1],[84.75,-214.75,25,15.75,.9947,-.1024,8,2],[114.75,-311.75,33,18.75,-.9947,.1024,6,2],[117,-276.5,36.5,16,-.9947,.1024,8,2],[123.75,-209.25,43.75,15.5,-.9947,.1024,5,2],[161.75,268.5,18.5,12.5,-.9989,-.0461,7,3],[162.25,290.5,17.75,15.75,-.9989,-.0461,7,3],[162.25,312,17.25,17.5,-.9989,-.0461,8,3],[-293,60.25,32,21.5,-.083,-.9965,5,1],[-17.75,301.75,31,21.75,.9961,-.0884,7,1],[17.75,219.75,24.25,17.5,-.9961,.0884,7,2],[27.25,298.5,28,22.5,-.9961,.0884,7,1],[-108,-209.5,24,18.5,-.9131,.4077,6,2],[-134,-272.25,33,22.25,-.9131,.4077,15,1],[-149.25,-198.75,32.25,19.5,.9131,-.4077,6,1],[-176,-259.25,35.75,19,.9131,-.4077,6,1],[-105,289.75,45.25,19.5,-.9827,-.1854,7,1],[-219,152.75,26.25,20.75,-.2169,-.9762,5,1],[-281.75,167.5,35.75,22,-.2169,-.9762,5,1],[-274.75,-77.75,27.25,17.5,.0546,.9985,8,1],[90.5,-41.25,18,19,.9883,.1525,6,4,"clock"],[90,-23,15,15.5,.9943,.1066,8,4],[89,23,16,17.75,.9955,-.0947,7,4,"dome"],[119,160.25,15.75,16.5,.9747,-.2236,5,4],[121.75,178.5,17.75,18,.9892,-.1467,11,4],[70.5,-17.5,17.25,15.75,.077,.997,7,3],[-57,-9.25,15.75,16,.2302,.9731,6,3],[-152,8,25.25,10,.1856,.9826,5,5],[-53,20.25,21.5,17.5,-.2323,-.9726,4,3],[-5.25,122,17,12.75,.9711,.2389,8,3],[24,96.25,13.5,13,-.9994,.0339,7,3],[-30.75,-49,14,12,-.7777,.6286,8,3],[-71.5,-103.5,22.25,12.25,-.8426,.5385,5,2],[-49.25,-27.75,14,12,.7808,-.6248,5,3],[-47.5,158.75,26.25,15.5,.0042,-1,4,2],[-23.5,157.75,18.5,14.5,-.0784,-.9969,5,2],[90.25,158.75,36,15,-.0356,-.9994,4,2],[85,127,14,21.25,.0395,.9992,5,3],[107.75,127,15,19,.0568,.9984,4,3],[52.75,-34.25,22.25,14.75,-.7527,-.6584,5,3],[70,-54.5,21.5,14,-.7362,-.6768,5,3],[92.5,-76.75,16.75,13.75,-.6726,-.74,5,3],[31,-49.75,19.5,12.25,.7531,.6579,6,3],[41.25,-65.25,15.75,17,.7501,.6613,5,3],[76.25,-98,16,13.25,.6697,.7427,6,2],[89.5,-112,17,16.75,.6566,.7542,4,2],[90.5,87,25.75,14.75,.3402,-.9403,5,3],[52.25,26.5,16.25,16.75,-.661,.7503,7,3],[63,38,14,14.25,-.6699,.7425,8,3],[75.25,48.75,14,13.5,-.6049,.7963,7,3],[-48,38.25,14,13,.824,.5666,6,3],[-71,101,10,9.25,.85,-.5269,4,5],[-78,143,10,9,.6157,.788,3,5],[-109.25,146,8.5,13,-.3679,.9299,5,5],[-119.25,137.25,11.25,15.75,-.7414,.6711,4,5],[-128,127.25,10.25,10.5,-.9556,.2946,4,5],[-118.75,94.5,10.5,10.5,-.6643,-.7475,3,5],[-107.75,88.75,9.25,11.5,-.2599,-.9656,3,5],[-124.5,163.5,17.25,10.5,.4969,-.8678,4,5],[-138.5,152.5,14.25,11.75,.7623,-.6472,4,5],[-146.5,137.25,14.75,9.5,.9285,-.3713,3,5],[-38.75,-129.5,18.25,13.75,.2887,-.9574,5,2],[10,-127.5,20.25,11.5,-.086,-.9963,4,2],[29.5,-129.5,17,11.25,-.1009,-.9949,4,2],[75,-131.25,20,14,-.0595,-.9982,5,2],[-39,-74,14,12,-.1154,-.9933,4,3],[55.5,-94.5,18,15,-.2136,.9769,6,2],[68.25,121.75,14,12.25,.026,-.9997,5,3],[-162.5,-35.5,24.5,11.75,.9999,.0134,5,5],[-154,-11.25,22.25,10.75,.8794,-.4761,5,5],[-147.75,35.25,17,11,.789,.6143,5,5],[-161.25,54.25,25.5,14,.9598,.2806,5,5],[-157,83.25,25,13,.9155,-.4024,6,5],[-235.25,213.25,43.5,21.5,.7136,-.7005,5,1],[-207.5,236.25,26,18.75,.6788,-.7343,5,1],[-27.75,273.5,29,23,-.3781,-.9258,5,1],[-197.25,198.75,34,23.5,-.6722,.7404,8,1],[114.75,272.75,32,23,-.0832,-.9965,5,1],[-210.25,-194,31.5,22.75,-.382,-.9242,5,1],[-290,-170.25,43,18.75,.8565,.5162,7,1],[-260.25,-209.25,48.75,22,.6162,.7876,8,1],[-204.5,-236.25,35,23.25,.3947,.9188,8,1],[-53.25,-260.25,34.25,19,-.3582,.9336,16,1],[15,-278.5,36.75,20.25,-.0807,.9967,8,1],[-128,116,10.5,9.25,-.4244,-.9055,4,5],[-115.25,119.75,11,13.25,.5549,-.8319,3,5],[-89.75,120,11.5,11.25,-.327,-.945,4,5],[-76.75,119.75,10,8.5,.5156,-.8568,3,5],[-107.5,102.5,10.5,9.25,-.588,.8088,3,5],[52.5,-111.75,16.75,10,-.973,-.2307,5,2],[56.75,-128.25,16.25,11.25,-.9805,-.1965,4,2],[31,-100.5,17.25,10.75,.9648,.2629,4,2],[34.75,-116.25,12,11.5,.9732,.2301,4,2],[-105.75,130.5,13.75,9.25,.8529,-.522,4,5],[-82.25,96.25,18.5,8.5,-.9979,-.0653,4,5],[-84,132,11.5,14.25,-.9703,.2419,5,5],[161,246.25,18,9,-.9989,-.0461,9,3],[-229.25,52.75,24,17,-.083,-.9965,5,1],[19.75,245,24,17,-.9961,.0884,16,1],[-38,-280.25,24,17,.9994,.0357,13,1],[-137.75,219.25,24,25,.9827,.1854,7,1],[-145.5,279,32,18,.9827,.1854,6,1],[91.5,7.25,10.5,13,-.1829,-.9831,5,3],[-32.5,-105.75,21,8.25,.9861,.1662,7,2],[-37.5,128.75,10.5,17,.0141,.9999,9,3],[86.75,56.5,10.5,13,-.4511,.8925,6,3],[-68.5,161.5,13,8.25,-.567,-.8237,4,2],[-148.25,103.5,16,7.5,.9613,.2755,6,5],[-83.75,-140,14,9.25,-.0115,-.9999,5,2],[-71.25,-41.75,10.5,14,-.9894,-.1449,7,3],[-61.75,44.75,11.5,9,-.9377,.3474,7,3],[68.75,98,14,9,-.026,.9997,8,3],[107.25,100,10.5,9,-.0559,.9984,8,3],[-151.75,-125.25,24,18,.936,-.3519,6,1],[-151,-76.25,24,20,.8701,.4929,6,1],[-182,255,33,17,.4481,-.894,5,1],[-265,-152.25,32,16,-.8657,-.5005,6,1],[-183,-205.75,24,23,-.4002,-.9164,5,1],[-43,-222.5,18,15,.4147,-.91,5,2],[15.25,-247.5,18,15,.079,-.9969,4,2],[52.75,-240.25,18,16,.3268,-.9451,5,2],[-97.5,92.75,10,6.5,.9523,-.3051,3,5],[-88.5,146,7.5,6.5,-.9621,-.2729,4,5],[8.5,-66,13.75,11,.0832,-.9965,8,3],[21,-62.5,10.25,18.25,.1111,-.9938,7,3],[89.75,-58.5,13.75,13.5,.9948,.1014,7,3],[92.75,40,16.75,12.5,.9914,-.1305,7,3],[12.25,-111.5,25.5,18.25,-.091,-.9958,6,2],[-113,-75,18.5,9,0,-1,3,5],[-131,-36,20.25,10.5,0,-1,4,5],[-115,-15,33,10.25,0,-1,4,5],[-180,-39,19.5,11.25,.1775,-.9841,6,5],[-179.25,-20,19.75,16.75,.9669,-.2552,7,5],[-175,-5.75,28.5,9,.2621,.965,6,5],[-178,6.25,21,10.75,.2557,.9668,7,5],[-113,45,30.75,11,0,-1,3,5],[-131,66,18.75,12,0,-1,4,5],[-180,54,12.5,24,-.1592,-.9873,6,5],[-177.5,72,10.5,17.25,.9854,-.1704,6,5],[-174,87,16.25,12.75,.9276,-.3737,6,5],[-171.5,102,25.5,10.5,.106,.9944,6,5],[-162,138.25,15.5,9.75,-.0827,-.9966,3,5],[-163,150.5,10,9.5,.9028,-.43,4,5],[-154.75,158,9,14,.8075,-.5898,5,5],[-143.75,162.25,9.25,7.75,.7428,-.6696,3,5],[-139.25,172.5,8.25,12.5,.5941,-.8044,3,5],[-130,175.75,8.25,14.5,.5102,-.8601,5,5],[-21.5,120,15,10,.106,.9944,9,3],[-32.5,174,19,12.75,-.0329,-.9995,7,2],[63,159,16.25,13,.0093,-1,5,2],[24.5,165.5,18.25,15.5,-.9985,-.0547,6,2],[43,165.5,19.5,16.75,.0916,-.9958,5,2],[62.5,174,18.5,15.5,.0093,-1,4,2],[25,183,13.5,21.25,-.995,-.1001,7,2],[44.5,183,15.75,15.5,.0808,-.9967,6,2],[162,328,13.5,17.75,-.9989,-.0461,8,3],[-208,-261,36.75,23,.4027,.9153,8,1],[-174,-185,35,21.25,-.4027,-.9153,8,1],[-231,-174,20,34.25,-.5171,-.8559,6,1],[-86,-228,31.5,14.75,.0461,-.9989,7,2],[-78,-207,18,26.75,-.9328,.3604,6,2],[-52.5,-199,30.25,19,.9994,.0357,5,2],[-102,-309,42.5,19.75,.0881,.9961,12,1],[32,-234.25,17,28.5,.1637,-.9865,6,2],[6.5,-230.5,18.25,29.25,-.9994,-.0357,8,2],[53.75,-221.5,25.5,16.75,.366,-.9306,6,2],[9.5,-210,21.25,28,-.9994,-.0357,7,2],[39.25,-206.25,26,18.5,.3061,-.952,5,2],[66,-201,16.25,22.25,.9947,-.1024,8,2],[12,-189,15,35.25,-.9887,-.1498,6,2],[139.5,-326.75,23.75,21.25,-.9947,.1024,6,2],[159.25,-323,28.25,16.25,-.9947,.1024,8,2],[141,-303,22.75,19.5,-.9947,.1024,6,2],[138.5,-281.5,18,25.25,-.9947,.1024,9,2],[143.5,-264,32.25,16.25,.1104,.9939,8,2],[-249,-87,23,32.75,.0546,.9985,7,1],[-312,-81,41,19.5,.0546,.9985,6,1],[-218.25,79,36.25,27,-.9943,.1066,7,1],[-186.5,176,37.25,22.75,-.6538,.7567,6,1],[-273,192,21,31,.875,-.4842,9,1],[-162,204,21.5,30.25,-.625,.7807,8,1],[-210.25,262.75,44.25,22.25,.6254,-.7803,7,1],[-67,288,50,19.5,3e-4,-1,7,1],[-70.5,309.5,50.25,21.5,.0036,-1,9,1],[92,178,37.75,21.75,-.0462,-.9989,11,1],[60.25,286,43.25,21.25,-.2106,-.9776,7,1],[99,298,22.75,30,.9989,.0461,9,1],[63.5,309.5,36.75,24.75,-.2233,-.9748,7,1],[102,321,21.5,32.25,.9989,.0461,7,1],[-17.5,48.25,9.25,10.25,-.8212,-.5707,8,3],[26.5,47.75,11.75,10,.645,-.7642,8,3],[-65.25,-25.75,17.5,12,-.98,.1991,8,3],[71,-34.75,16.5,8.75,-.7526,-.6585,7,3],[54,-15.25,13.5,11.25,.0554,.9985,6,3],[55,9.5,13.25,9.5,-.0415,-.9991,5,3],[72,21.5,14.75,9.75,-.0654,-.9979,9,3],[129.5,-152.5,11.75,11,-.9875,.1578,4,2],[92.5,-134,14,10.5,-.0593,-.9982,4,2],[69.5,-117,9.5,17,-.9776,-.2106,7,2],[-108,-96,24.5,8.75,0,-1,3,5],[-108,-33,17.5,7.75,0,1,3,5],[-110,27,19.5,7.5,0,-1,3,5],[-110,66,14.5,7,0,-1,4,5],[-86,66,22.5,7.5,0,-1,4,5],[-150.25,167.75,9,7,.7395,-.6732,5,5],[-3.5,108,9.5,11.75,.9864,.1644,5,3],[-22.5,130.75,16.5,10,.0869,.9962,6,3],[50.5,126.5,11,8.75,-.0073,-1,7,3],[67,132,19.5,7.5,-.0093,1,8,3],[-80.5,172.5,11,12.25,-.3344,-.9424,5,2],[-86.75,185,10.25,11.5,-.9631,-.269,5,2],[-21,186,8.5,16.5,.9935,.1142,6,2],[84,99,15,7.5,-.0467,.9989,7,3],[-234,-237,17.5,30.25,.3844,.9232,9,1],[-119.5,-229.75,20.5,13.5,-.9131,.4077,5,2],[-138.25,-300.5,19.75,24.25,-.9131,.4077,17,1],[43,-186,23.5,12.5,.0604,.9982,8,2],[138.5,-224.5,14.5,22.5,-.199,-.98,5,2],[-318,-36,26.5,15.25,-.0546,-.9985,5,1],[-324,60.25,28.75,15.25,-.083,-.9965,5,1],[-258.75,218.75,34.75,18.5,.7171,-.6969,6,1],[-238,241.25,23.5,18.25,.6605,-.7508,8,1],[-180,282,18.5,25.5,.3291,-.9443,8,1],[-93,233,30.5,15.75,-.9827,-.1854,16,1],[-36.25,310.5,25.75,14.5,.9961,-.0884,6,1],[36.25,223.5,33.5,16.25,-.9961,.0884,15,1],[33,323,20,25.5,-.9961,.0884,9,1],[63.75,334.5,19,29.5,-.9961,.0884,8,1],[-5.75,52.5,11.25,7,.9918,-.1281,7,3],[24,60.5,10.75,7,-.9868,.1621,7,3],[44,89,9,10.5,.0155,.9999,8,3],[-57,-38.25,11.25,9,.7749,-.6321,5,3],[-69,21,10.75,7.75,-.9776,.2105,5,3],[-65.75,32.5,11.75,8,-.9594,.282,7,3],[-35.5,-61,10,9,-.7749,.6321,8,3],[9.25,-53,11.75,7,-.9347,.3555,7,3],[66.5,10.5,8.5,11,-.0514,-.9987,5,3],[75,33,8.75,8.25,-.6549,.7557,8,3],[81,39,6.5,7,-.6187,.7856,8,3],[-53.5,-128.75,8,7.75,.3051,-.9523,6,2],[-54.25,-119.5,7,9,.3228,-.9465,6,2],[-44.75,-119.25,8.75,8,.3143,-.9493,5,2],[99,-123.5,9.25,7.25,.9833,-.1821,4,2],[64.25,-106.75,11,10,-.9716,-.2367,5,2],[-120,-120,15.5,7,-1,0,4,5],[-92,-75,12.75,7,0,-1,3,5],[-117,2,13.5,7,-1,0,3,5],[-91,27,9,10.25,0,1,4,5],[-178.5,-130.5,14,23.25,.9563,-.2923,9,1],[-154.5,-101.25,18.75,15,.9958,-.0917,6,1],[-162,0,10.75,7,.2451,.9695,5,5],[-88,45,11,11.25,0,-1,4,5],[-153.75,146.75,7,8,.8891,-.4578,5,5],[-123.25,181,9,5.5,.9701,.2425,5,5],[38.5,126,12.25,7,-.0242,-.9997,7,3],[95.75,125.5,7,15,.0532,.9986,5,3],[-9,156.5,12.75,7,.9983,.0584,4,2],[-18.25,173.5,15.5,7.5,.9975,.0711,5,2],[-36,186,8.5,12,.9935,.1142,6,2],[61,186.5,15.75,8,.0273,-.9996,15,2],[96.25,59,7.5,10,-.354,.9353,9,3],[-161.5,-219.25,24.25,12.25,-.3666,-.9304,5,1],[-202.25,-172.25,24.5,21.25,-.3729,-.9279,7,1],[-306.25,-136.5,21,22.25,.9985,-.0555,6,1],[-98,-191.5,9.25,17.5,-.9962,.0866,8,2],[-71,-192,16,8.5,-.0358,.9994,8,2],[-45.5,-323,14.5,21.75,.9994,.0357,9,1],[-72.75,-311,32,13,.9994,.0357,15,1],[-.5,-248,12,14.5,.0633,-.998,5,2],[84,-192,18.5,8.25,.9998,.0215,7,2],[63,-186,10.75,15,.9993,-.0366,6,2],[34.5,-329.25,13.25,25.75,-.9994,-.0357,12,1],[3,-310.5,39.75,12,-.9994,-.0357,17,1],[46.25,-277.25,22,21.5,-.1637,.9865,13,1],[160.5,-299.75,13.25,12.5,-.2341,.9722,7,2],[159.75,-284,9.5,16.5,-.3396,.9406,6,2],[-276.5,-93.75,29.25,13,.0546,.9985,8,1],[-291.25,-35.5,23,19.25,-.0546,-.9985,5,1],[-215,104.75,29.5,12,.2169,.9762,9,1],[-214.75,175,20.25,13,-.8124,.5831,7,1],[-323.25,76.75,30.75,16.25,-.083,-.9965,8,1],[-277,120.25,26,12,.2169,.9762,15,1],[-179,220.75,21.25,15,-.652,.7582,8,1],[-161,277,32,12,.9827,.1854,8,1],[-151.5,302.25,13.25,20,.9827,.1854,7,1],[-63,328,28,14,3e-4,-1,6,1],[-15.5,327.5,20,20,.9961,-.0884,9,1],[-37,331,14,21,.9961,-.0884,8,1],[122,298,24.5,14,.9989,.0461,8,1]],wallKinds:["ring","levee","sluice","pier","bank","block","garden"],walls:[[-153.4,-316.5,14.8,14,.2768,.9609,17,0],[-139.9,-320.4,14.8,14,.2768,.9609,17,0],[-126.4,-324.2,14.8,14,.2768,.9609,17,0],[-113,-328.1,14.8,14,.2768,.9609,17,0],[-99.5,-331.7,14.8,14,.2374,.9714,17,0],[-85.8,-334.3,14.8,14,.1268,.9919,17,0],[-71.9,-336,14.8,14,.1268,.9919,17,0],[-58,-337.8,14.8,14,.1268,.9919,17,0],[-44.1,-339.6,14.8,14,.1268,.9919,17,0],[-34.5,-340.8,6.1,14,.1268,.9919,17,0],[6.9,-342,14.8,14,.1474,.9891,17,0],[20.7,-344.1,14.8,14,.1474,.9891,17,0],[34.6,-345.9,14.7,14,.1155,.9933,17,0],[48.3,-345.1,14.8,14,-.2289,.9734,17,0],[61.9,-341.9,14.8,14,-.2289,.9734,17,0],[71.8,-339.6,7.1,14,-.2289,.9734,17,0],[114.1,-342.4,14.8,14,.2132,.977,17,0],[127.8,-345.4,14.8,14,.2132,.977,17,0],[141.6,-347.1,14.6,14,.0195,.9998,17,0],[155.5,-346.6,14.8,14,-.0903,.9959,17,0],[167.6,-345.5,11.1,14,-.0903,.9959,17,0],[177.4,-330.4,14.8,12,-.996,-.0896,14,1],[176.1,-316.5,14.8,12,-.9962,-.0869,14,1],[174.8,-302.5,14.8,12,-.9952,-.0981,14,1],[173.2,-288.6,14.8,12,-.9911,-.1329,14,1],[171.1,-274.8,14.8,12,-.9851,-.1718,14,1],[168.3,-261.1,14.8,12,-.9747,-.2234,14,1],[165,-247.5,14.8,12,-.9694,-.2455,14,1],[161.4,-234,14.8,12,-.9594,-.2822,14,1],[157,-220.7,14.8,12,-.9423,-.3348,14,1],[152.1,-207.6,14.8,12,-.9294,-.369,14,1],[148.1,-197.4,8.6,12,-.9277,-.3733,14,1],[144.5,-188.7,14.8,8,-.9972,-.0748,16,2],[143.4,-174.8,14.8,8,-.9972,-.0748,16,2],[142.5,-161.7,12.9,8,-.9972,-.0748,16,2],[142.6,-148,14.8,12,-.9817,-.1907,14,1],[139.9,-134.3,14.8,12,-.9819,-.1894,14,1],[137.5,-120.5,14.8,12,-.9884,-.1521,14,1],[135.6,-106.6,14.8,12,-.9925,-.1225,14,1],[134,-92.7,14.8,12,-.994,-.1094,14,1],[132.5,-78.8,14.8,12,-.9956,-.0939,14,1],[131.3,-64.9,14.8,12,-.9964,-.085,14,1],[130.1,-50.9,14.8,12,-.9969,-.0789,14,1],[129.1,-36.9,14.8,12,-.9977,-.0683,14,1],[128.4,-23,14.8,12,-.9994,-.0348,14,1],[128.1,-9,14.8,12,-.9999,-.0107,14,1],[128.1,5,14.8,12,-.9998,.0174,14,1],[128.6,19,14.8,12,-.999,.0457,14,1],[129.4,33,14.8,12,-.9972,.075,14,1],[130.8,46.9,14.8,12,-.9926,.1215,14,1],[132.8,60.8,14.8,12,-.9862,.1654,14,1],[135.4,74.5,14.8,12,-.9788,.205,14,1],[138.4,88.2,14.8,12,-.9746,.2241,14,1],[141.7,101.8,14.8,12,-.9696,.2445,14,1],[145.3,115.3,14.8,12,-.9628,.2701,14,1],[149.2,128.8,14.8,12,-.9564,.2919,14,1],[153.3,142.2,14.8,12,-.9579,.2872,14,1],[157,155.6,14.8,12,-.968,.2511,14,1],[160.5,169.2,14.8,12,-.9711,.2387,14,1],[163.7,182.8,14.8,12,-.9749,.2226,14,1],[166.6,196.5,14.8,12,-.9821,.1886,14,1],[169,210.3,14.8,12,-.9866,.1629,14,1],[171.1,224.2,14.8,12,-.9904,.1385,14,1],[172.9,238,14.8,12,-.9929,.1193,14,1],[174.4,252,14.8,12,-.9956,.0935,14,1],[175.7,265.9,14.8,12,-.9965,.0836,14,1],[176.7,279.9,14.8,12,-.9981,.0609,14,1],[177.4,293.8,14.8,12,-.9991,.0423,14,1],[177.9,307.8,14.8,12,-.9993,.0361,14,1],[178.4,321.8,14.8,12,-.9995,.0312,14,1],[178.8,333.3,9.8,12,-.9992,.0408,14,1],[165.5,344.5,14.8,14,.0735,-.9973,17,0],[157,343.9,3.9,14,.0735,-.9973,17,0],[117.3,345.6,14.8,14,-.2628,-.9649,17,0],[103.7,349.3,14.8,14,-.2628,-.9649,17,0],[90.2,353,14.8,14,-.2628,-.9649,17,0],[76.5,354.5,14.8,14,.0385,-.9993,17,0],[62.5,353.9,14.8,14,.0545,-.9985,17,0],[48.6,353,14.8,14,.0751,-.9972,17,0],[35.1,349.9,14.8,14,.3621,-.9321,17,0],[27.2,346.8,3.8,14,.3621,-.9321,17,0],[-13.8,346.2,14.8,14,-.0133,-.9999,17,0],[-27.8,346.4,14.8,14,-.0133,-.9999,17,0],[-41.8,346.6,14.8,14,-.0133,-.9999,17,0],[-55.8,346.8,14.8,14,-.0133,-.9999,17,0],[-69.5,344.9,14.7,14,.2781,-.9605,17,0],[-82.7,340.7,14.8,14,.3327,-.943,17,0],[-95.9,336,14.8,14,.3327,-.943,17,0],[-109.1,331.4,14.8,14,.3327,-.943,17,0],[-116.7,328.7,2.9,14,.3327,-.943,17,0],[-155.9,318,14.8,14,.4306,-.9025,17,0],[-168.6,312,14.8,14,.4306,-.9025,17,0],[-181.2,306,14.8,14,.4306,-.9025,17,0],[-193.4,299.3,14.7,14,.5274,-.8496,17,0],[-204.9,291.3,14.8,14,.6143,-.789,17,0],[-215.9,282.7,14.8,14,.6143,-.789,17,0],[-227,274.1,14.8,14,.6143,-.789,17,0],[-238,265.5,14.8,14,.6143,-.789,17,0],[-248.6,256.4,14.7,14,.6886,-.7251,17,0],[-258.3,246.4,14.8,14,.7507,-.6606,17,0],[-267.5,235.8,14.8,14,.7507,-.6606,17,0],[-276.8,225.3,14.8,14,.7507,-.6606,17,0],[-286,214.8,14.8,14,.7507,-.6606,17,0],[-294.8,203.9,14.8,14,.8056,-.5925,17,0],[-302.8,192.5,14.8,14,.8283,-.5603,17,0],[-310.7,180.9,14.8,14,.8283,-.5603,17,0],[-316.2,172.7,6.7,14,.8283,-.5603,17,0],[-329.6,132,14.8,14,.9148,-.4038,17,0],[-335.3,119.2,14.8,14,.9148,-.4038,17,0],[-340.9,106.4,14.8,14,.9148,-.4038,17,0],[-344.7,93.1,14.7,14,.9909,-.1343,17,0],[-346.2,79.3,14.8,14,.9973,-.0733,17,0],[-347.2,65.3,14.8,14,.9973,-.0733,17,0],[-351.2,21,14.8,14,.9916,-.1294,17,0],[-353,7.1,14.8,14,.9916,-.1294,17,0],[-353.8,-6.7,14.6,14,.9999,.0167,17,0],[-351.9,-20.4,14.8,14,.9681,.2505,17,0],[-348.9,-32,10.8,14,.9681,.2505,17,0],[-346.2,-76.9,14.8,14,.988,.1545,17,0],[-343.4,-87.9,9.7,14,.919,.3942,17,0],[-340.3,-93.4,4.8,14,.7319,.6814,17,0],[-337.1,-97.4,14.8,8,.9911,.1332,16,2],[-335.2,-111.3,14.8,8,.9911,.1332,16,2],[-332,-124.8,14.7,8,.9454,.3258,16,2],[-329.4,-139.3,14.8,14,.9072,.4208,17,0],[-323.5,-152,14.8,14,.9072,.4208,17,0],[-317.6,-164.7,14.8,14,.9072,.4208,17,0],[-311.7,-177.4,14.8,14,.9072,.4208,17,0],[-305.1,-189.6,14.7,14,.8496,.5274,17,0],[-297.1,-201,14.8,14,.7896,.6136,17,0],[-288.5,-212.1,14.8,14,.7896,.6136,17,0],[-279.9,-223.2,14.8,14,.7896,.6136,17,0],[-271.3,-234.2,14.8,14,.7896,.6136,17,0],[-262.2,-244.8,14.7,14,.7208,.6931,17,0],[-252.1,-254.4,14.8,14,.6565,.7544,17,0],[-241.5,-263.6,14.8,14,.6565,.7544,17,0],[-231,-272.8,14.8,14,.6565,.7544,17,0],[-220.3,-281.9,14.8,14,.644,.765,17,0],[-209,-289.9,14.8,14,.511,.8596,17,0],[-196.9,-297.1,14.8,14,.511,.8596,17,0],[-190.1,-301.2,2.8,14,.511,.8596,17,0],[-201.4,-123.9,12.1,14,-.9958,.0917,17,0],[-200.6,-112.4,12.1,14,-.9987,.0516,17,0],[-200.1,-100.9,12.1,14,-.9995,.0331,17,0],[-199.8,-89.5,12.1,14,-.9997,.0252,17,0],[-199.5,-78,12.1,14,-.9997,.0237,17,0],[-198.4,-43.2,14.6,14,-.9994,.0333,17,0],[-198,-29.2,14.6,14,-.9994,.0333,17,0],[-197.5,-15.2,14.6,14,-.9994,.0333,17,0],[-197,-1.2,14.6,14,-.9995,.0325,17,0],[-196.6,12.7,14.6,14,-.9996,.0273,17,0],[-195.6,47.5,13.1,14,-.9992,.0399,17,0],[-195,60,13.1,14,-.9987,.0511,17,0],[-194.4,72.5,13.1,14,-.999,.0445,17,0],[-193.8,84.9,13.1,14,-.9982,.0595,17,0],[-192.7,97.4,13.1,14,-.9943,.1062,17,0],[-191,109.8,13.1,14,-.9842,.177,17,0],[-183.7,138.6,14.6,14,-.9431,.3326,17,0],[-178,151.3,14.6,14,-.8739,.4862,17,0],[-170.3,162.9,14.6,14,-.7873,.6165,17,0],[-161,173.2,14.6,14,-.6951,.7189,17,0],[-150.2,182.1,14.6,14,-.5679,.8231,17,0],[-138,188.8,14.6,14,-.3948,.9188,17,0],[-124.8,193.3,14.6,14,-.2517,.9678,17,0],[-94.6,198.4,13.1,14,-.0715,.9974,17,0],[-82.1,199,13.1,14,-.0208,.9998,17,0],[-69.6,199.1,13.1,14,.0039,1,17,0],[-57.1,199,13.1,14,.0088,1,17,0],[-44.6,199,13.1,14,-.0041,1,17,0],[-32.1,199.1,13.1,14,-.0113,.9999,17,0],[-19.6,199.2,13.1,14,-.006,1,17,0],[14.1,199.2,14.5,14,.008,1,17,0],[28,199,14.5,14,.0134,.9999,17,0],[41.9,198.8,14.5,14,.0192,.9998,17,0],[55.7,198.5,14.5,14,.0247,.9997,17,0],[69.6,198.1,14.5,14,.03,.9995,17,0],[83.5,197.6,14.5,14,.036,.9994,17,0],[97.4,197.1,14.5,14,.0433,.9991,17,0],[111.3,196.4,14.5,14,.0536,.9986,17,0],[125.1,195.6,14.5,14,.062,.9981,17,0],[-68.4,-145.2,13.5,3,.9866,.163,12,3],[-51.7,-154.1,13.5,3,.9866,.163,12,3],[38.6,114.9,13.5,3,.9999,-.0141,12,3],[53.4,103.2,13.5,3,.9999,-.0141,12,3],[32,148.6,13.5,3,.9951,.0987,12,3],[48.1,138.6,13.5,3,.9951,.0987,12,3],[-262.9,59.3,13.5,3,.3001,.9539,12,3],[-247.4,70.2,13.5,3,.3001,.9539,12,3],[-91.4,-25.9,13.5,3,.0678,.9977,12,3],[-78.9,-11.8,13.5,3,.0678,.9977,12,3],[.2,-81.9,13.5,3,.9974,.0727,12,3],[16,-92.2,13.5,3,.9974,.0727,12,3],[-68,270.3,13.5,3,.9966,-.0828,12,3],[-54,257.6,13.5,3,.9966,-.0828,12,3],[110.6,-72.1,13.5,3,-.0969,.9953,12,3],[120.6,-56,13.5,3,-.0969,.9953,12,3],[106.3,37.4,13.5,3,.1447,.9895,12,3],[119.9,50.6,13.5,3,.1447,.9895,12,3],[107.8,-136.2,13.5,3,.1947,.9809,12,3],[122,-123.7,13.5,3,.1947,.9809,12,3],[123.8,119.4,13.5,3,.2556,.9668,12,3],[138.8,131,13.5,3,.2556,.9668,12,3],[-107.1,-245,13.5,3,.9938,-.1109,12,3],[-93.5,-258.1,13.5,3,.9938,-.1109,12,3],[-50.7,-60.8,13.5,3,-.618,-.7861,12,3],[-69,-65.4,13.5,3,-.618,-.7861,12,3],[1.1,65.4,13.5,3,.1588,.9873,12,3],[14.8,78.3,13.5,3,.1588,.9873,12,3],[-61.4,117.8,13.5,3,-.1487,.9889,12,3],[-52.2,134.3,13.5,3,-.1487,.9889,12,3],[-15.1,-199.3,13.5,3,.0357,-.9994,12,3],[-26,-214.7,13.5,3,.0357,-.9994,12,3],[-255.2,89.9,13.5,3,-.1193,.9929,12,3],[-245.6,106.2,13.5,3,-.1193,.9929,12,3],[53.6,268.3,13.5,3,.9805,-.1965,12,3],[66.1,254.1,13.5,3,.9805,-.1965,12,3],[-155.7,253.1,13.5,3,.9995,.0314,12,3],[-140.4,242.1,13.5,3,.9995,.0314,12,3],[-245.3,182.3,13.5,3,.4842,.875,12,3],[-242.5,163.6,13.5,3,.4842,.875,12,3],[-11.6,-71.3,13.5,3,-.4077,-.9131,12,3],[-16,-52.9,13.5,3,-.4077,-.9131,12,3],[-10,-121.2,13.5,3,.1371,-.9906,12,3],[-19.3,-137.6,13.5,3,.1371,-.9906,12,3],[-97.1,-130.6,13.5,3,-.4158,-.9095,12,3],[-113.8,-139.5,13.5,3,-.4158,-.9095,12,3],[-177.3,-64.6,13.5,3,-.9913,-.1318,12,3],[-193.7,-55.2,13.5,3,-.9913,-.1318,12,3],[-170.6,19,13.5,3,-.9701,.2426,12,3],[-182.4,33.8,13.5,3,-.9701,.2426,12,3],[-161.6,114.3,13.5,3,-.9944,.106,12,3],[-175.3,127.3,13.5,3,-.9944,.106,12,3],[-108.1,168.4,13.5,3,-.3131,.9497,12,3],[-101.9,186.2,13.5,3,-.3131,.9497,12,3],[-4,171.7,13.5,3,-.0864,.9963,12,3],[6.1,187.6,13.5,3,-.0864,.9963,12,3],[-175,-142.2,12.7,2,.4329,.9014,4,4],[-164,-147.2,12.7,2,.3948,.9188,4,4],[-152.7,-151.4,12.7,2,.3141,.9494,4,4],[-141,-154.6,12.7,2,.2077,.9782,4,4],[-129.1,-156.8,12.7,2,.1482,.989,4,4],[-100,-159.2,10.1,2,.017,.9999,4,4],[-90.5,-159.1,10.1,2,-.023,.9997,4,4],[-5.2,-146.8,1.5,2,.0214,.9998,4,4],[5.1,-147.3,9,2,.062,.9981,4,4],[17,-148.2,5,2,.0889,.996,4,4],[26.7,-149.2,3.5,2,.1001,.995,4,4],[37.2,-150.2,4.5,2,.0957,.9954,4,4],[50.9,-151.5,10,2,.0847,.9964,4,4],[64.1,-152.6,14.1,2,.0939,.9956,4,4],[77.5,-154,14.1,2,.1012,.9949,4,4],[90.9,-155.4,14.1,2,.1073,.9942,4,4],[123.7,-159.1,3.6,2,.1198,.9928,4,4],[-306.3,-122.6,14.3,2,.2072,.9783,4,4],[-292.9,-125.5,14.3,2,.2168,.9762,4,4],[-279.6,-128.7,14.3,2,.2467,.9691,4,4],[-266.4,-132.4,14.3,2,.2979,.9546,4,4],[-253.4,-136.8,14.3,2,.3429,.9394,4,4],[-240.6,-141.7,14.3,2,.378,.9258,4,4],[-228,-147,14.3,2,.3903,.9207,4,4],[-215.3,-152.3,14.3,2,.3881,.9216,4,4],[-202.8,-157.8,14.3,2,.4129,.9108,4,4],[-190.3,-163.6,14.3,2,.4356,.9001,4,4],[-177.9,-169.4,14.3,2,.4104,.9119,4,4],[-165.2,-174.6,14.3,2,.3388,.9409,4,4],[-152.1,-178.6,14.3,2,.2502,.9682,4,4],[-138.8,-181.5,14.3,2,.1733,.9849,4,4],[-104.6,-185,12.7,2,.032,.9995,4,4],[-92.5,-185.1,12.7,2,-.013,.9999,4,4],[-80.5,-184.5,12.7,2,-.0838,.9965,4,4],[-68.5,-183,12.7,2,-.1781,.984,4,4],[-56.7,-180.5,12.7,2,-.2296,.9733,4,4],[-45,-177.7,12.7,2,-.2359,.9718,4,4],[-33.2,-175.1,12.7,2,-.1975,.9803,4,4],[-3.3,-173,13.6,2,.0369,.9993,4,4],[9.6,-173.7,13.6,2,.0787,.9969,4,4],[22.6,-174.9,13.6,2,.1004,.995,4,4],[35.5,-176.2,13.6,2,.0951,.9955,4,4],[48.5,-177.3,13.6,2,.0859,.9963,4,4],[61.4,-178.5,13.6,2,.0938,.9956,4,4],[74.4,-179.8,13.6,2,.101,.9949,4,4],[87.3,-181.1,13.6,2,.1069,.9943,4,4],[125,-185.5,12.9,2,.1241,.9923,4,4],[-59.7,-176.5,13.6,3,-.9983,-.0576,9,2],[-60.5,-163.5,13.6,3,-.9983,-.0576,9,2],[57.4,-167.9,12.8,3,-.9934,.1146,9,2],[58.8,-155.7,12.9,3,-.9934,.1146,9,2],[-204.3,-147.5,14.4,3,-.945,-.3271,9,2],[-208.8,-134.5,14.4,3,-.945,-.3271,9,2],[58.8,-24.6,3,3,-.9065,.4223,8,5],[60.9,19.1,1.5,3,-.9469,-.3214,8,5],[36.1,51.2,13.5,3,-.5539,-.8326,8,5],[16.2,60.2,4.5,3,-.207,-.9783,8,5],[-7.1,61,11.2,3,.1437,-.9896,8,5],[-17.4,58.6,11.2,3,.3118,-.9501,8,5],[-27.2,54.3,11.2,3,.4795,-.8775,8,5],[-55.9,-22,2,3,.9469,.3214,8,5],[-23.9,-56.2,4,3,.4423,.8969,8,5],[-2,-61.7,2.5,3,.0654,.9979,8,5],[42.8,-125.3,7.8,.6,.9794,.2018,3,6],[44.2,-132.4,7.8,.6,.9809,.1943,3,6],[43.4,-97.5,13,.6,.9647,.2634,3,6],[-116.1,-107.1,10.4,.6,0,1,3,6],[-106.4,-107.1,10.4,.6,0,1,3,6],[-114.7,-87.1,11.1,.6,0,1,3,6],[-104.2,-87.1,11.1,.6,0,1,3,6],[-93.7,-87.1,11.1,.6,0,1,3,6],[-115.7,-80.3,13.1,.6,0,1,3,6],[-103.2,-80.3,13.1,.6,0,1,3,6],[-90.7,-80.3,13.1,.6,0,1,3,6],[-121.1,-67.1,14.4,.6,0,1,3,6],[-107.2,-67.1,14.4,.6,0,1,3,6],[-93.4,-67.1,14.4,.6,0,1,3,6],[-126.6,-60.3,11.5,.6,0,1,3,6],[-115.7,-60.3,11.5,.6,0,1,3,6],[-104.8,-60.3,11.5,.6,0,1,3,6],[-93.9,-60.3,11.5,.6,0,1,3,6],[-135.1,-27.1,12.5,.6,0,1,3,6],[-123.2,-27.1,12.5,.6,0,1,3,6],[-111.3,-27.1,12.5,.6,0,1,3,6],[-99.4,-27.1,12.5,.6,0,1,3,6],[-134.7,-20.3,4.5,.6,0,1,3,6],[-95.5,-20.3,4,.6,0,1,3,6],[-115.9,32.9,12.8,.6,0,1,3,6],[-103.7,32.9,12.8,.6,0,1,3,6],[-91.6,32.9,12.8,.6,0,1,3,6],[-95.5,39.7,2,.6,0,1,3,6],[-131.1,52.9,12.3,.6,0,1,3,6],[-119.4,52.9,12.3,.6,0,1,3,6],[-107.7,52.9,12.3,.6,0,1,3,6],[-96.1,52.9,12.3,.6,0,1,3,6],[-84.4,52.9,12.3,.6,0,1,3,6],[-115,59.7,11.6,.6,0,1,3,6],[-104,59.7,11.6,.6,0,1,3,6],[-93,59.7,11.6,.6,0,1,3,6],[-82,59.7,11.6,.6,0,1,3,6],[-88.4,88.3,7,.6,-.9281,.3724,3,6],[-90.9,103.7,10.4,.6,-.756,-.6545,3,6],[-97.2,121.7,9,.6,-.8491,.5283,3,6],[-90.7,139.4,2.5,.6,-.998,-.0638,3,6],[-93.7,150.7,2,.6,-.9353,-.3538,3,6],[-97.4,85.3,2,.6,-.8855,.4647,3,6],[-98,101.4,10.5,.6,-.6798,-.7334,3,6],[-106.3,119.9,3,.6,-.909,.4167,3,6],[-98.3,139,9.4,.6,-.9976,-.0691,3,6],[-100.1,147.7,9.6,.6,-.94,-.3411,3,6],[-124.7,102.5,7.9,.6,.2115,.9774,3,6],[-116.7,102.4,2.5,.6,-.2931,.9561,3,6],[-90.8,106.9,6.5,.6,.3031,.953,3,6],[-74.3,108.3,8.6,.6,-.447,.8945,3,6],[-67.4,112.3,8.6,.6,-.5671,.8237,3,6],[-120.4,109.8,8,.6,-.1436,.9896,3,6],[-98.6,117,1,.6,.2637,.9646,3,6],[-82.6,112.9,5.4,.6,-.112,.9937,3,6],[-67,121.1,6.5,.6,-.5826,.8128,3,6]],rampart:[{kind:"ring",h:17,thick:14,decks:2,pts:[[-162,-314],[-96.4,-332.9],[-29.9,-341.4]],len:135.3},{kind:"ring",h:17,thick:14,decks:2,pts:[[-4,-340.4],[40.3,-347],[80.7,-337.5]],len:86.3},{kind:"ring",h:17,thick:14,decks:2,pts:[[103.4,-340.1],[139.6,-348],[172.7,-345]],len:70.3},{kind:"levee",h:14,thick:12,decks:1,pts:[[178,-337.4],[177.1,-327.8],[176.3,-318],[175.4,-308.1],[174.5,-298.4],[173.3,-288.6],[171.9,-279],[170,-268.4],[167.6,-257.9],[165.2,-247.5],[162.5,-237.7],[159.7,-228.2],[156.5,-219],[153.3,-210.3],[149.9,-202],[146.6,-193.8]],len:147.8},{kind:"sluice",h:16,thick:8,decks:0,pts:[[145,-195.7],[142,-155.7]],len:40.1},{kind:"levee",h:14,thick:12,decks:1,pts:[[143.9,-154.9],[142.1,-145.6],[140.3,-136.4],[138.5,-127],[136.9,-117.1],[135.8,-108.5],[134.7,-99.4],[133.6,-90],[132.7,-80.4],[131.8,-70.9],[131,-61.5],[130.1,-50.7],[129.3,-40],[128.6,-29.4],[128.2,-18.7],[128,-7.9],[128,1.5],[128.2,11],[128.6,20.6],[129.1,30.2],[129.9,39.7],[131,49.2],[132.3,58.8],[134.1,68.5],[136.1,78.1],[138.2,87.7],[140.5,97.3],[142.8,106.5],[145.5,116.3],[148.2,125.7],[151.1,135],[154.1,144.6],[156.8,154.5],[159,163.3],[161.2,172.2],[163.4,181.3],[165.4,190.4],[167.2,199.7],[168.9,209],[170.4,218.8],[171.8,228.8],[173.1,238.8],[174.2,249],[175.1,259.2],[176,269.5],[176.7,279.1],[177.2,288.8],[177.6,298.6],[178,308.4],[178.3,318.2],[178.6,328],[179,337.8]],len:499},{kind:"ring",h:17,thick:14,decks:2,pts:[[172.5,345],[153.5,343.6]],len:19.1},{kind:"ring",h:17,thick:14,decks:2,pts:[[129.8,342.2],[82.8,355],[42.5,352.8],[18.3,343.4]],len:115},{kind:"ring",h:17,thick:14,decks:2,pts:[[-4.8,346.1],[-65.1,346.9],[-121.5,327]],len:120.1},{kind:"ring",h:17,thick:14,decks:2,pts:[[-147.8,321.9],[-193.7,300],[-248.8,257.1],[-293.5,206.3],[-319,168.6]],len:233.9},{kind:"ring",h:17,thick:14,decks:2,pts:[[-325.2,142.1],[-344.8,97.7],[-347.9,55.5]],len:90.8},{kind:"ring",h:17,thick:14,decks:2,pts:[[-350,29.9],[-355,-8.4],[-346.1,-42.8]],len:74.2},{kind:"ring",h:17,thick:14,decks:2,pts:[[-347.6,-68],[-344.3,-89.1],[-338.9,-94.9]],len:29.3},{kind:"sluice",h:16,thick:8,decks:0,pts:[[-338,-90.5],[-333.9,-121],[-329.7,-131.5]],len:42.1},{kind:"ring",h:17,thick:14,decks:2,pts:[[-332.3,-132.9],[-306,-189.6],[-263.1,-244.8],[-216.1,-285.7],[-187.5,-302.7]],len:228}],towers:[{house:2,name:"SH-01",duty:"battery",h:96},{house:3,name:"SH-01b",duty:"battery",h:96},{house:4,name:"SH-02",duty:"shelter",h:112},{house:5,name:"SH-02b",duty:"shelter",h:86.4},{house:6,name:"SH-03",duty:"ammo",h:89.6},{house:7,name:"SH-03b",duty:"ammo",h:64},{house:8,name:"SH-04",duty:"battery",h:80},{house:9,name:"SH-04b",duty:"battery",h:64},{house:10,name:"SH-05",duty:"radar",h:105.6},{house:11,name:"SH-05b",duty:"radar",h:67.2},{house:12,name:"SH-06",duty:"battery",h:92.8},{house:13,name:"SH-06b",duty:"battery",h:64},{house:14,name:"SH-07",duty:"power",h:83.2},{house:15,name:"SH-07b",duty:"power",h:92.8},{house:16,name:"SH-08",duty:"radar",h:128},{house:17,name:"SH-08b",duty:"radar",h:96}],fields:[{pts:[[-24,39],[-21,42],[-26,47],[-26,51],[-16,58],[-11,52],[-10,61],[-2,60],[2,84],[-26,89],[-53,97],[-58,87],[-44,70]],zone:2,gate:6,area:1674},{pts:[[-13,102],[-11,102],[-11,107],[-19,113],[-32,114],[-31,117],[-43,116],[-43,118],[-45,118],[-45,135],[-52,136],[-49,129],[-48,111]],zone:20,gate:5,area:369},{pts:[[-268,53],[-261,70],[-259,78],[-260,82],[-258,82],[-258,100],[-261,111],[-264,111],[-261,82],[-264,80],[-271,58],[-271,54]],zone:35,gate:8,area:256},{pts:[[-243,84],[-236,85],[-238,103],[-232,103],[-232,105],[-241,105],[-244,109],[-244,115],[-239,120],[-233,120],[-228,116],[-228,118],[-232,121],[-240,121],[-245,116],[-242,97]],zone:34,gate:7,area:149},{pts:[[-10,-80],[17,-79],[22,-78],[22,-74],[-6,-76],[-1,-65],[-1,-59],[1,-59],[3,-55],[3,-53],[0,-53],[-10,-75]],zone:6,gate:2,area:225},{pts:[[-122,-141],[-117,-140],[-116,-135],[-103,-110],[-115,-110],[-115,-130],[-125,-130],[-126,-122],[-132,-139]],zone:12,gate:1,area:308},{pts:[[-28,-72],[-17,-48],[-18,-44],[-16,-44],[-26,-37],[-28,-38],[-18,-44],[-20,-44],[-19,-48],[-24,-53],[-29,-64],[-30,-71]],zone:5,gate:2,area:103},{pts:[[17,44],[19,45],[16,48],[20,51],[16,56],[18,56],[21,71],[21,85],[17,84],[12,51],[12,46]],zone:1,gate:5,area:194},{pts:[[15,124],[21,130],[27,130],[30,128],[31,132],[43,131],[43,133],[55,133],[55,137],[26,134],[27,131],[18,130]],zone:21,gate:5,area:118},{pts:[[-162,30],[-160,31],[-161,36],[-184,41],[-188,41],[-188,38],[-194,41],[-201,40],[-197,37],[-182,36]],zone:17,gate:8,area:174},{pts:[[-97,-18],[-93,-18],[-90,6],[-112,8],[-112,5],[-109,7],[-103,7],[-99,4],[-98,-4],[-101,-8],[-97,-8]],zone:13,gate:8,area:177},{pts:[[-156,107],[-157,112],[-180,114],[-197,118],[-196,115],[-192,113],[-184,113],[-183,110]],zone:17,gate:7,area:152},{pts:[[-132,-58],[-89,-57],[-91,-50],[-95,-50],[-112,-55]],zone:12,gate:9,area:170},{pts:[[-114,166],[-110,166],[-110,169],[-115,182],[-117,198],[-120,202],[-121,195],[-117,189],[-120,188],[-120,186],[-117,178],[-118,175]],zone:19,gate:6,area:137},{pts:[[10,166],[15,166],[12,181],[13,192],[12,195],[9,195],[10,203],[8,206],[6,206]],zone:23,gate:5,area:160},{pts:[[-94,167],[-90,167],[-90,173],[-94,180],[-99,202],[-102,205],[-101,190]],zone:22,gate:6,area:155},{pts:[[-168,11],[-166,11],[-165,16],[-193,22],[-203,21],[-198,18],[-193,19],[-192,17]],zone:15,gate:8,area:154},{pts:[[-157,127],[-153,127],[-153,130],[-172,132],[-172,134],[-179,135],[-194,134],[-192,132],[-182,130]],zone:34,gate:7,area:144},{pts:[[-10,165],[-6,165],[-6,177],[-9,203],[-12,204],[-10,184],[-12,179]],zone:22,gate:5,area:147},{pts:[[-259,164],[-256,164],[-250,179],[-244,187],[-247,192],[-262,167]],zone:35,gate:7,area:146},{pts:[[-241,154],[-239,155],[-226,179],[-229,182],[-241,163],[-243,158]],zone:34,gate:7,area:133},{pts:[[-198,-74],[-170,-71],[-170,-65],[-184,-68],[-199,-68],[-204,-70],[-203,-72],[-198,-72]],zone:31,gate:9,area:162},{pts:[[-249,47],[-247,47],[-239,73],[-241,76],[-244,76],[-245,74],[-247,63],[-252,52],[-252,48]],zone:34,gate:8,area:142},{pts:[[69,246],[72,246],[72,251],[70,252],[44,257],[44,251]],zone:39,gate:5,area:144},{pts:[[-203,-53],[-175,-51],[-172,-50],[-172,-47],[-179,-46],[-184,-48],[-201,-49],[-204,-50]],zone:15,gate:9,area:136},{pts:[[74,266],[76,266],[76,270],[49,276],[47,273],[49,271]],zone:40,gate:5,area:113},{pts:[[-161,254],[-134,255],[-134,261],[-162,259],[-163,257]],zone:36,gate:6,area:138},{pts:[[-48,269],[-46,271],[-46,275],[-49,276],[-75,276],[-75,271],[-59,272]],zone:38,gate:5,area:138},{pts:[[-106,-264],[-87,-264],[-87,-260],[-116,-257],[-115,-263]],zone:27,gate:1,area:136},{pts:[[-57,-77],[-55,-77],[-47,-68],[-47,-65],[-44,-64],[-45,-62],[-42,-58],[-45,-58],[-45,-60],[-53,-68],[-58,-75]],zone:5,gate:1,area:71},{pts:[[-78,-34],[-75,-34],[-74,-31],[-72,-5],[-76,-5],[-77,-8],[-76,-26],[-78,-28]],zone:3,gate:9,area:116},{pts:[[25,150],[49,152],[53,153],[53,156],[37,154],[27,155],[24,154]],zone:23,gate:5,area:95},{pts:[[-102,-244],[-85,-244],[-85,-241],[-104,-238],[-114,-239],[-112,-242]],zone:26,gate:1,area:122},{pts:[[-75,-143],[-54,-141],[-48,-139],[-48,-136],[-51,-135],[-75,-139]],zone:9,gate:2,area:120},{pts:[[-50,250],[-48,250],[-47,253],[-56,256],[-76,255],[-75,252]],zone:37,gate:6,area:115},{pts:[[-162,235],[-134,235],[-133,240],[-162,239]],zone:36,gate:6,area:137},{pts:[[49,96],[60,96],[60,101],[33,102],[33,97]],zone:1,gate:5,area:124},{pts:[[31,117],[59,117],[59,121],[32,121]],zone:21,gate:5,area:90},{pts:[[3,-100],[23,-99],[23,-97],[22,-94],[2,-95]],zone:10,gate:2,area:98},{pts:[[-138,74],[-122,75],[-134,83]],zone:16,gate:7,area:75}],yards:[[[-252,-184],[-248,-180],[-232,-152],[-226,-154],[-215,-162],[-213,-162],[-210,-155],[-185,-165],[-185,-167],[-155,-180],[-153,-179],[-153,-176],[-171,-171],[-198,-157],[-256,-133],[-292,-123],[-331,-115],[-329,-124],[-321,-142],[-319,-138],[-319,-123],[-292,-125],[-293,-136],[-286,-134],[-280,-140],[-265,-132],[-248,-161],[-248,-164],[-262,-171]],[[-76,179],[-75,193],[-29,193],[-29,191],[-11,193],[-11,205],[-15,209],[-15,222],[-24,221],[-29,226],[-29,234],[-26,238],[-16,239],[-13,237],[-13,239],[-45,253],[-47,253],[-48,250],[-75,252],[-76,255],[-86,252],[-84,240],[-32,240],[-32,210],[-84,210],[-84,217],[-100,214],[-101,203],[-99,202],[-97,191],[-94,190],[-81,194],[-79,184]],[[-197,133],[-192,135],[-172,134],[-172,148],[-170,153],[-167,159],[-163,161],[-160,167],[-157,168],[-151,176],[-146,177],[-140,183],[-137,182],[-130,187],[-117,188],[-121,195],[-120,203],[-124,208],[-145,204],[-141,198],[-143,198],[-160,183],[-164,185],[-164,187],[-176,200],[-178,197],[-162,179],[-192,153],[-194,153],[-200,159],[-207,169],[-210,168],[-212,164],[-202,162],[-206,140],[-201,139]],[[-337,-42],[-334,-42],[-333,-40],[-333,-26],[-320,-26],[-320,18],[-288,18],[-288,-24],[-280,-24],[-282,-4],[-276,24],[-331,29],[-343,28],[-344,19],[-321,19],[-321,-11],[-345,-11],[-346,11],[-348,-10],[-340,-40],[-337,-40]],[[37,-340],[76,-332],[80,-329],[88,-251],[57,-262],[57,-266],[82,-266],[82,-287],[61,-287],[72,-288],[72,-324],[49,-324],[50,-337],[30,-338]],[[-189,38],[-188,41],[-190,41],[-190,47],[-187,59],[-189,71],[-187,81],[-185,81],[-180,93],[-180,96],[-187,96],[-186,110],[-184,113],[-192,113],[-196,115],[-197,118],[-201,118],[-203,116],[-214,116],[-230,120],[-226,115],[-197,109],[-202,90],[-205,57],[-215,58],[-216,44],[-205,43],[-202,40],[-194,41]],[[-276,49],[-268,49],[-267,52],[-268,54],[-271,54],[-271,58],[-264,80],[-261,82],[-264,109],[-265,83],[-289,83],[-289,113],[-284,114],[-290,115],[-290,83],[-305,83],[-306,74],[-274,72]],[[-34,-217],[-34,-193],[-32,-187],[-29,-185],[-32,-173],[-71,-182],[-108,-183],[-87,-186],[-87,-192],[-81,-194],[-81,-186],[-64,-186],[-65,-182],[-42,-182],[-41,-211],[-36,-210]],[[-330,87],[-322,87],[-322,129],[-290,129],[-290,131],[-286,131],[-268,126],[-264,126],[-264,128],[-313,139],[-320,138],[-320,135],[-338,97],[-339,88]],[[121,312],[130,313],[129,333],[127,333],[127,336],[84,348],[59,347],[81,345],[80,322],[75,322],[80,320],[84,320],[83,333],[120,335]],[[73,-192],[78,-192],[78,-181],[90,-181],[91,-179],[8,-171],[-7,-171],[-6,-177],[-8,-182],[24,-177],[73,-179]],[[92,-158],[97,-158],[98,-154],[42,-151],[-2,-146],[-5,-146],[-6,-148]],[[-289,-201],[-287,-201],[-281,-193],[-285,-194],[-286,-196],[-289,-195],[-293,-186],[-312,-157],[-301,-149],[-317,-148],[-300,-187]],[[-132,-159],[-123,-159],[-123,-156],[-146,-152],[-150,-147],[-149,-141],[-156,-138],[-166,-135],[-167,-141],[-170,-143],[-189,-137],[-159,-152]],[[-85,-244],[-75,-243],[-58,-237],[-52,-234],[-51,-230],[-54,-228],[-54,-230],[-58,-233],[-68,-232],[-68,-237],[-103,-238],[-104,-226],[-108,-225],[-113,-238],[-86,-240]],[[-238,147],[-235,148],[-231,168],[-225,167],[-228,169],[-228,172],[-215,189],[-218,194],[-228,185],[-229,181],[-226,179],[-239,155],[-241,154],[-244,156],[-246,149]],[[-251,-247],[-249,-246],[-243,-231],[-248,-236],[-283,-208],[-262,-236]],[[-186,-296],[-182,-295],[-177,-284],[-177,-280],[-192,-274],[-194,-281],[-197,-281],[-225,-268],[-213,-280]],[[-306,162],[-303,162],[-299,184],[-280,181],[-294,189],[-288,201],[-312,167],[-310,163]],[[-152,211],[-151,214],[-154,231],[-129,235],[-130,240],[-133,240],[-134,235],[-162,235],[-162,238],[-165,238],[-173,234],[-166,224],[-162,225],[-160,223]],[[124,-338],[126,-338],[130,-300],[130,-292],[128,-291],[125,-292],[125,-294],[128,-294],[128,-299],[124,-331],[105,-329],[106,-334]],[[-336,-89],[-334,-68],[-307,-70],[-290,-69],[-339,-67],[-340,-75],[-338,-87]],[[-118,312],[-98,316],[-98,322],[-79,322],[-79,334],[-118,321]],[[159,-256],[161,-256],[160,-249],[149,-217],[145,-238],[148,-238],[153,-242],[154,-248],[148,-254]],[[-37,-334],[-30,-334],[-29,-332],[-30,-294],[-34,-294],[-32,-332],[-45,-332]],[[146,-213],[148,-212],[141,-197],[140,-185],[122,-183],[122,-185],[126,-186],[136,-186],[134,-210]],[[-261,169],[-248,190],[-248,193],[-258,203],[-261,199],[-255,197],[-252,195],[-252,193],[-262,177],[-260,176]],[[-242,64],[-235,64],[-232,91],[-233,103],[-238,103],[-236,85],[-243,84],[-244,76],[-239,75]],[[-145,-312],[-143,-311],[-156,-306],[-147,-287],[-151,-285],[-159,-302],[-159,-308]],[[-154,28],[-152,29],[-160,39],[-166,38],[-170,54],[-172,55],[-174,39],[-161,36],[-161,30]],[[-108,260],[-84,269],[-76,270],[-75,276],[-90,276],[-90,267],[-109,264]],[[-232,-263],[-230,-262],[-227,-252],[-223,-246],[-224,-242],[-230,-257],[-245,-251]],[[-141,-115],[-139,-115],[-137,-110],[-137,-108],[-140,-106],[-140,-102],[-137,-98],[-135,-98],[-135,-88],[-137,-85],[-147,-90],[-144,-91],[-146,-113]],[[-295,-101],[-293,-100],[-293,-94],[-331,-92]],[[90,264],[96,264],[98,285],[84,284],[81,269],[76,270],[76,266]],[[45,272],[48,273],[48,276],[35,278],[35,282],[16,283],[15,281]],[[-120,-296],[-116,-296],[-116,-265],[-128,-290],[-127,-293]],[[-68,-293],[-67,-291],[-48,-291],[-49,-271],[-66,-278],[-68,-277]],[[160,200],[163,207],[166,235],[158,235]],[[129,-145],[136,-145],[131,-114],[125,-141],[125,-144]],[[-83,-328],[-81,-328],[-81,-323],[-84,-322],[-114,-320],[-97,-326]],[[39,334],[47,334],[48,346],[43,346],[28,339],[22,338],[22,336]],[[-91,-133],[-81,-133],[-81,-116],[-77,-115],[-82,-112],[-90,-124],[-88,-128]],[[-172,293],[-162,295],[-164,306],[-183,298],[-180,297],[-174,300]],[[120,-257],[126,-257],[127,-252],[138,-252],[113,-248],[112,-256]],[[17,-337],[20,-337],[19,-324],[12,-324],[12,-332],[-2,-333]],[[-35,-266],[-31,-266],[-32,-242],[-39,-244],[-32,-261],[-32,-265]],[[-189,-255],[-186,-255],[-182,-243],[-177,-236],[-183,-234],[-191,-253]],[[-59,-99],[-40,-99],[-40,-95],[-66,-91],[-58,-96]],[[103,-75],[104,-69],[102,-51],[98,-51],[99,-67],[96,-68]],[[65,68],[79,75],[78,79],[76,80],[76,76],[60,78],[63,75]],[[-222,-224],[-220,-224],[-219,-218],[-236,-211],[-234,-214],[-232,-214],[-234,-219]],[[11,149],[25,150],[24,154],[15,154],[15,166],[10,166]],[[-72,-16],[-71,-14],[-68,-14],[-66,-3],[-69,1],[-75,2],[-76,-5],[-72,-5]],[[-100,-219],[-84,-219],[-81,-217],[-97,-211]],[[105,-96],[104,-79],[99,-84],[97,-89]],[[-60,-331],[-58,-331],[-58,-320],[-59,-317],[-64,-317],[-64,-329],[-68,-330]],[[22,-78],[34,-77],[36,-75],[29,-68],[29,-73],[23,-73]],[[70,-224],[74,-224],[75,-212],[66,-211]]],outline:[[-183.9,-296.7],[-160.1,-307.3],[-95,-326],[-29,-334.5],[-3,-333.5],[40,-340],[79.1,-330.7],[104.9,-333.3],[140,-341],[172,-338],[171.1,-328.3],[170.3,-318.5],[169.4,-308.7],[168.5,-299],[167.4,-289.4],[166,-280],[164.1,-269.6],[161.8,-259.2],[159.4,-249],[156.7,-239.3],[154,-230],[150.9,-221],[147.7,-212.5],[144.3,-204.3],[141,-196],[138,-156],[136.2,-146.7],[134.4,-137.5],[132.6,-128],[131,-118],[129.8,-109.3],[128.7,-100.1],[127.6,-90.6],[126.7,-81],[125.8,-71.4],[125,-62],[124.1,-51.2],[123.3,-40.4],[122.6,-29.7],[122.2,-18.9],[122,-8],[122,1.6],[122.2,11.2],[122.6,20.9],[123.1,30.6],[123.9,40.3],[125,50],[126.4,59.8],[128.2,69.6],[130.2,79.4],[132.4,89.1],[134.7,98.7],[137,108],[139.7,117.9],[142.5,127.4],[145.4,136.8],[148.3,146.3],[151,156],[153.2,164.8],[155.4,173.6],[157.5,182.6],[159.5,191.6],[161.3,200.8],[163,210],[164.5,219.7],[165.9,229.6],[167.1,239.5],[168.2,249.6],[169.1,259.7],[170,270],[170.7,279.5],[171.2,289.1],[171.6,298.8],[172,308.6],[172.3,318.4],[172.6,328.2],[173,338],[154,336.6],[128,335.4],[82,348],[44,346],[20.9,336.9],[-4.9,339.1],[-64,340],[-119.2,320.4],[-144.8,315.6],[-190,294],[-244,252],[-288,202],[-313.2,164.7],[-318.8,139.3],[-338,96],[-340.9,55],[-343.1,29],[-348,-8],[-339.3,-41],[-340.7,-67],[-338,-86],[-334,-90],[-330,-120],[-326,-130],[-300,-186],[-258,-240],[-212,-280]],gates:[{x:-172,z:-302,d:[-.4077,-.9131],half:9,side:"N",name:"north bank west",road:"nw-out",line:0,no:1,back:10,door:{w:26,h:18}},{x:-16,z:-334,d:[.0357,-.9994],half:9,side:"N",name:"north bank",road:"north-out",line:0,no:2,back:9,door:{w:26,h:18}},{x:92,z:-332,d:[-.1024,-.9947],half:9,side:"N",name:"port road",road:"bund-n",line:0,no:3,back:17,door:{w:26,h:18}},{x:141,z:336,d:[-.0461,.9989],half:9,side:"S",name:"embankment",road:"bund-s",line:0,no:4,back:16,door:{w:26,h:18}},{x:8,z:338,d:[.0884,.9961],half:9,side:"S",name:"south road",road:"south-out",line:0,no:5,back:15,door:{w:26,h:18}},{x:-132,z:318,d:[-.1854,.9827],half:9,side:"S",name:"south gate",road:"swgate-out",line:0,no:6,back:14,door:{w:26,h:18}},{x:-316,z:152,d:[-.9762,.2169],half:9,side:"W",name:"west gate",road:"wgate-out",line:0,no:7,back:13,door:{w:26,h:18}},{x:-342,z:42,d:[-.9965,.083],half:9,side:"W",name:"west road",road:"west-out",line:0,no:8,back:12,door:{w:26,h:18}},{x:-340,z:-54,d:[-.9985,.0546],half:9,side:"W",name:"creek road",road:"long-out",line:0,no:9,back:11,door:{w:26,h:18}},{x:-19,z:-175,d:[-.1343,-.9909],half:5.6,side:null,name:"middle 1",road:"north",line:1,no:1,back:18,door:{w:19.2,h:16,kind:"ring"}},{x:-120.2,z:-182.7,d:[-.2421,-.9702],half:5.6,side:null,name:"middle 2",road:"nw",line:1,no:2,back:19,door:{w:19.2,h:16,kind:"ring"}},{x:-199.4,z:-60.8,d:[-1,0],half:4.2,side:null,name:"middle 3",road:"long",line:1,no:3,back:20,door:{w:16.4,h:16,kind:"ring"}},{x:-196.2,z:29.6,d:[-.9952,.0979],half:4.2,side:null,name:"middle 4",road:"west",line:1,no:4,back:20,door:{w:16.4,h:16,kind:"ring"}},{x:-188.2,z:123.9,d:[-.9809,.1944],half:4.2,side:null,name:"middle 5",road:"wgate",line:1,no:5,back:21,door:{w:16.4,h:16,kind:"ring"}},{x:-109.5,z:196.8,d:[-.1643,.9864],half:4.2,side:null,name:"middle 6",road:"swgate",line:1,no:6,back:21,door:{w:16.4,h:16,kind:"ring"}},{x:-1.2,z:199.5,d:[-.1239,.9923],half:4.2,side:null,name:"middle 7",road:"south",line:1,no:7,back:22,door:{w:16.4,h:16,kind:"ring"}},{x:145.5,z:194.7,d:[.1251,.9921],half:9,side:null,name:"middle 8",road:"bund",line:1,no:8,back:23,door:{w:26,h:16,kind:"ring"}},{x:106,z:-184,d:[-.0366,-.9993],half:9,side:null,name:"middle 9",road:"bund",line:1,no:9,back:25,door:{w:26,h:16,kind:"ring"}},{x:-13,z:-60.3,d:[-.4113,-.9115],half:5.6,side:null,name:"inner 1",road:"north",line:2,no:1,back:-1,door:{w:19.2,h:9,kind:"block"}},{x:-43.4,z:-42.7,d:[-.6304,-.7763],half:5.6,side:null,name:"inner 2",road:"nw",line:2,no:2,back:-1,door:{w:19.2,h:9,kind:"block"}},{x:-59.6,z:6.2,d:[-.9715,.2372],half:4.2,side:null,name:"inner 3",road:"west",line:2,no:3,back:-1,door:{w:16.4,h:9,kind:"block"}},{x:-38.5,z:47.3,d:[-.5659,.8245],half:4.2,side:null,name:"inner 4",road:"sw",line:2,no:4,back:-1,door:{w:16.4,h:9,kind:"block"}},{x:6.3,z:61.8,d:[.1588,.9873],half:4.2,side:null,name:"inner 5",road:"south",line:2,no:5,back:-1,door:{w:16.4,h:9,kind:"block"}},{x:47.5,z:42.2,d:[.7388,.674],half:4.2,side:null,name:"inner 6",road:"se",line:2,no:6,back:-1,door:{w:16.4,h:9,kind:"block"}},{x:64,z:-2.7,d:[.9991,-.0435],half:4.2,side:null,name:"inner 7",road:"east",line:2,no:7,back:-1,door:{w:16.4,h:9,kind:"block"}},{x:44.2,z:-45.6,d:[.6554,-.7553],half:4.2,side:null,name:"inner 8",road:"ne",line:2,no:8,back:-1,door:{w:16.4,h:9,kind:"block"}}],mid:[[-131.2,-210.7],[-19.6,-234.1],[102.2,-232.5],[145.6,236.1],[-.8,238.4],[-113.5,219.7],[-218.4,130.3],[-242.3,33.7],[-240.1,-59.5],[-19.5,-76.5],[-80.5,-91.7],[-101,-44],[-97.7,14.6],[-113,78.9],[-56.5,123.9],[11,100.5],[124.3,97.1],[92.9,-95.2],[-2.3,-20.3],[-13.6,-14],[-19.2,1.7],[-12,15.7],[3.1,20.4],[17.5,14.5],[22.4,-.9],[16.1,-15.1]],lanes:[[[-172,-302],[-167.9,-292.9],[-163.8,-283.7],[-159.8,-274.6],[-155.7,-265.5],[-151.6,-256.3],[-147.5,-247.2],[-143.5,-238.1],[-139.4,-228.9],[-135.3,-219.8],[-131.2,-210.7],[-127.2,-201.6]],[[-16,-334],[-16.4,-324],[-16.7,-314],[-17.1,-304],[-17.4,-294],[-17.8,-284],[-18.1,-274],[-18.5,-264],[-18.9,-254.1],[-19.2,-244.1],[-19.6,-234.1],[-19.9,-224.1]],[[92,-332],[93,-322.1],[94,-312.1],[95.1,-302.2],[96.1,-292.2],[97.1,-282.3],[98.1,-272.3],[99.2,-262.4],[100.2,-252.4],[101.2,-242.5],[102.2,-232.5],[103.3,-222.6]],[[141,336],[141.5,326],[141.9,316],[142.4,306],[142.8,296],[143.3,286.1],[143.8,276.1],[144.2,266.1],[144.7,256.1],[145.1,246.1],[145.6,236.1],[146.1,226.1]],[[8,338],[7.1,328],[6.2,318.1],[5.3,308.1],[4.5,298.2],[3.6,288.2],[2.7,278.2],[1.8,268.3],[.9,258.3],[0,248.4],[-.8,238.4],[-1.7,228.4]],[[-132,318],[-130.1,308.2],[-128.3,298.3],[-126.4,288.5],[-124.6,278.7],[-122.7,268.9],[-120.9,259],[-119,249.2],[-117.2,239.4],[-115.3,229.6],[-113.5,219.7],[-111.6,209.9]],[[-316,152],[-306.2,149.8],[-296.5,147.7],[-286.7,145.5],[-277,143.3],[-267.2,141.2],[-257.4,139],[-247.7,136.8],[-237.9,134.6],[-228.1,132.5],[-218.4,130.3],[-208.6,128.1]],[[-342,42],[-332,41.2],[-322.1,40.3],[-312.1,39.5],[-302.1,38.7],[-292.2,37.8],[-282.2,37],[-272.2,36.2],[-262.3,35.4],[-252.3,34.5],[-242.3,33.7],[-232.4,32.9]],[[-340,-54],[-330,-54.5],[-320,-55.1],[-310,-55.6],[-300.1,-56.2],[-290.1,-56.7],[-280.1,-57.3],[-270.1,-57.8],[-260.1,-58.4],[-250.1,-58.9],[-240.1,-59.5],[-230.2,-60]],[[-19,-175],[-17.4,-165.1],[-15.7,-155.3],[-14.4,-145.4],[-14.1,-135.4],[-15.3,-125.5],[-17.7,-115.7],[-20.1,-106],[-21.8,-96.2],[-21.7,-86.2],[-19.5,-76.5],[-16,-67.1]],[[-120.2,-182.7],[-117.8,-173],[-115.3,-163.3],[-112.5,-153.7],[-109.3,-144.3],[-105.4,-135],[-101,-126.1],[-96.1,-117.3],[-91.1,-108.7],[-85.9,-100.1],[-80.5,-91.7],[-75,-83.4]],[[-199.4,-60.8],[-189.4,-60.3],[-179.5,-59],[-169.7,-57.2],[-159.9,-55.1],[-150.1,-53],[-140.3,-51.1],[-130.4,-49.5],[-120.5,-48.1],[-110.7,-46.3],[-101,-44],[-91.3,-41.6]],[[-196.2,29.6],[-186.3,28.4],[-176.5,26.4],[-166.8,23.9],[-157.1,21.3],[-147.4,19],[-137.5,17.5],[-127.6,16.7],[-117.6,16.4],[-107.6,15.8],[-97.7,14.6],[-87.8,12.8]],[[-188.2,123.9],[-178.4,122.1],[-168.5,120.8],[-158.5,119.9],[-148.5,119.4],[-140,117.5],[-138.5,107.6],[-135,98.3],[-129.3,90.1],[-121.9,83.5],[-113,78.9],[-103.2,76.8]],[[-109.5,196.8],[-107.6,187],[-105,177.3],[-102.1,167.8],[-98,159.9],[-88.1,158.7],[-78.8,155.2],[-70.6,149.6],[-63.9,142.3],[-59.1,133.5],[-56.5,123.9],[-56.3,113.9]],[[-1.2,199.5],[0,189.6],[1,179.6],[1.8,169.7],[2.3,159.7],[3,149.7],[4,139.7],[6,129.9],[8.5,120.3],[10.4,110.4],[11,100.5],[10.5,90.5]],[[145.5,194.7],[144.3,184.8],[142.9,174.9],[141.2,165],[139.1,155.2],[136.7,145.5],[134.2,135.9],[131.6,126.2],[129.1,116.5],[126.7,106.8],[124.3,97.1],[121.9,87.4]],[[106,-184],[107.2,-174.1],[108.7,-164.2],[110.3,-154.3],[112,-144.5],[113.9,-134.7],[115.9,-124.8],[115.3,-115],[108,-108.3],[100.5,-101.7],[92.9,-95.2],[85.4,-88.5]],[[-13,-60.3],[-9,-51.1],[-6.8,-41.4],[-4.7,-31.6],[-2.7,-21.8],[-2.3,-20.3],[-2.3,-20.3],[-2.3,-20.3],[-2.3,-20.3],[-2.3,-20.3],[-2.3,-20.3],[-2.3,-20.3]],[[-43.4,-42.7],[-37.1,-34.9],[-29.7,-28.3],[-22.2,-21.6],[-14.7,-14.9],[-13.6,-14],[-13.6,-14],[-13.6,-14],[-13.6,-14],[-13.6,-14],[-13.6,-14],[-13.6,-14]],[[-59.6,6.2],[-49.8,4],[-39.9,3.3],[-29.9,2.5],[-19.9,1.7],[-19.2,1.7],[-19.2,1.7],[-19.2,1.7],[-19.2,1.7],[-19.2,1.7],[-19.2,1.7],[-19.2,1.7]],[[-38.5,47.3],[-32.8,39.1],[-26.2,31.6],[-19.5,24.1],[-12.9,16.7],[-12,15.7],[-12,15.7],[-12,15.7],[-12,15.7],[-12,15.7],[-12,15.7],[-12,15.7]],[[6.3,61.8],[4.8,51.9],[4.2,41.9],[3.7,31.9],[3.1,22],[3.1,20.4],[3.1,20.4],[3.1,20.4],[3.1,20.4],[3.1,20.4],[3.1,20.4],[3.1,20.4]],[[47.5,42.2],[40,35.5],[32.7,28.7],[25.4,21.9],[18.1,15.1],[17.5,14.5],[17.5,14.5],[17.5,14.5],[17.5,14.5],[17.5,14.5],[17.5,14.5],[17.5,14.5]],[[64,-2.7],[54,-2.3],[44,-1.9],[34,-1.4],[24,-1],[22.4,-.9],[22.4,-.9],[22.4,-.9],[22.4,-.9],[22.4,-.9],[22.4,-.9],[22.4,-.9]],[[44.2,-45.6],[37.6,-38.1],[30.8,-30.8],[24,-23.5],[17.1,-16.2],[16.1,-15.1],[16.1,-15.1],[16.1,-15.1],[16.1,-15.1],[16.1,-15.1],[16.1,-15.1],[16.1,-15.1]]],helipad:{x:51,z:67,r:10},depots:[[28,25,8,0,1,2,-1],[-6,-98,8,0,0,1,-1],[78,8.5,8,0,0,1,-1],[24,122,8,0,0,1,-1],[-106,-1,8,0,0,1,-1],[-62,-224,8,0,0,0,1],[72,-233,8,0,0,0,2],[-246,-14,8,0,0,0,8],[-236,112,8,0,0,0,6],[-20,230,8,0,0,0,4],[118,236,8,0,0,0,3],[-26,-26,10,1,1,2,-1],[51,67,10,1,0,1,-1]],props:[[0,102.7,-324.1,-1.47,1,0],[0,85.9,-295.2,1.67,1,0],[0,108.2,-270.3,-1.47,1,0],[0,113.7,-216.6,-1.47,1,0],[0,156.4,215.4,-1.62,1,0],[0,135.6,241.5,1.52,1,0],[0,153.9,269.4,-1.62,1,0],[0,133.1,295.5,1.52,1,0],[0,151.4,323.3,-1.62,1,0],[0,-218.2,41.5,-3.06,1,0],[0,-246.7,24.2,.08,1,0],[0,-272,46,-3.06,1,0],[0,-300.5,28.7,.08,1,0],[0,-325.8,50.5,-3.06,1,0],[0,7.6,222.1,-1.48,1,0],[0,9.9,249,-1.48,1,0],[0,-7.2,277.6,1.66,1,0],[0,-4.8,304.5,1.66,1,0],[0,17.1,329.7,-1.48,1,0],[0,-30.5,-203.3,1.54,1,0],[0,-9.9,-229.6,-1.61,1,0],[0,-28.5,-257.3,1.54,1,0],[0,-8,-283.6,-1.61,1,0],[0,-26.6,-311.3,1.54,1,0],[0,-134.6,-194.2,1.99,1,0],[0,-127.7,-226.9,-1.15,1,0],[0,-156.6,-243.5,1.99,1,0],[0,-149.7,-276.2,-1.15,1,0],[0,-178.6,-292.8,1.99,1,0],[0,-104,222.7,-1.76,1,0],[0,-114.1,275.7,-1.76,1,0],[0,-138.3,298.6,1.38,1,0],[0,-214.7,139.5,-2.92,1,0],[0,-245.3,126.2,.22,1,0],[0,-267.4,151.2,-2.92,1,0],[0,-298,138,.22,1,0],[0,-220.5,-50.7,-3.09,1,0],[0,-248.5,-68.8,.05,1,0],[0,-274.4,-47.8,-3.09,1,0],[0,-302.4,-65.9,.05,1,0],[0,-328.3,-44.8,-3.09,1,0],[0,115.7,-187.4,-1.53,1,0],[0,123.7,-135.7,-1.37,1,0],[0,127.8,-107.4,-1.53,1,0],[0,107.3,-80.9,1.48,1,0],[0,104.8,-54.4,1.45,1,0],[0,120.3,-25.2,-1.7,1,0],[0,99.2,.7,1.6,1,0],[0,120.7,26.3,-1.46,1,0],[0,105,55.9,1.75,1,0],[0,123.9,135.5,1.83,1,0],[0,130.4,161.2,1.79,1,0],[0,154.1,184.5,-1.44,1,0],[0,56.8,-7.4,.04,1,0],[0,84.6,.4,-3,1,0],[0,-53.6,9.9,-2.91,1,0],[0,-107.2,20.8,-3.05,1,0],[0,-135.1,12.2,.1,1,0],[0,-159.8,27.1,-2.88,1,0],[0,-188.1,23.6,.16,1,0],[0,10.2,54.2,-1.42,1,0],[0,4.5,82.3,1.71,1,0],[0,0,133.8,1.36,1,0],[0,7.2,162,-1.63,1,0],[0,-4.9,188,1.46,1,0],[0,-4.5,-56.9,-1.15,1,0],[0,-14.3,-81.2,-1.29,1,0],[0,-26.3,-107.5,1.34,1,0],[0,-7.8,-132,-1.63,1,0],[0,-10.1,-160.3,-1.4,1,0],[0,-44.6,-34,2.25,1,0],[0,-61.6,-55,2.25,1,0],[0,-82.3,-106.5,-1.02,1,0],[0,-106.8,-123.5,2.06,1,0],[0,-55.9,138.7,-.01,1,0],[0,-28.7,149.3,-3.08,1,0],[0,24.3,147.4,3.04,1,0],[0,52.1,139.2,-.07,1,0],[0,78.8,150.2,-3.11,1,0],[0,105.4,138.2,.06,1,0],[0,36.2,-44,.85,1,0],[0,61.5,-57.7,-2.3,1,0],[0,73.2,-84,.75,1,0],[0,100,-94.7,-2.42,1,0],[0,47.2,35.2,-.73,1,0],[0,67.2,53,-.69,1,0],[0,88.9,66.2,-.4,1,0],[0,111,84.2,2.82,1,0],[0,-31,45.2,-2.17,1,0],[0,-88.2,72.4,-.18,1,0],[0,-51.2,114.9,-1.52,1,0],[0,-81.8,162.1,-2.8,1,0],[0,-111.2,163.1,2.9,1,0],[0,-135.7,145.9,2.21,1,0],[0,-135,118,-1.62,1,0],[0,-127.4,95.6,-2.21,1,0],[0,-110.4,72.9,.18,1,0],[0,-97.5,170,-1.84,1,0],[0,-114.1,193.9,1.4,1,0],[0,-148.8,124.4,-3.1,1,0],[0,-176.6,116.7,.14,1,0],[0,-134,-151.4,.17,1,0],[0,-106.7,-155.1,.07,1,0],[0,-79.3,-156.1,-.01,1,0],[0,-54,-143.2,2.87,1,0],[0,-25.9,-145,-.2,1,0],[0,-.3,-143.9,.06,1,0],[0,26.4,-146.4,.11,1,0],[0,54.1,-138.5,-3.08,1,0],[0,80.5,-150.1,.06,1,0],[0,-65.7,-88.1,.13,1,0],[0,-37.8,-81.7,-3.03,1,0],[0,15.1,-81.4,3.05,1,0],[0,43.2,-87.9,-.17,1,0],[0,-81.3,-74.9,1.27,1,0],[0,-79,-46.5,-1.74,1,0],[0,-80.3,-20.7,-1.52,1,0],[0,-87.3,7.1,1.72,1,0],[0,-72.2,31.5,-1.3,1,0],[0,-72.5,60.3,2,1,0],[0,17.9,104.8,.03,1,0],[0,45.1,114.1,-3.12,1,0],[0,72.1,104.2,-.03,1,0],[0,98.7,115.5,3.09,1,0],[0,-143.9,-134.7,1.93,1,0],[0,-134.5,-109.6,1.88,1,0],[0,-133.3,-85.9,1.32,1,0],[0,-145.2,-63.3,1.04,1,0],[0,-145,-36.1,-1.48,1,0],[0,-144.1,-8.3,2.13,1,0],[0,-130.2,40.4,-2.21,1,0],[0,-143.7,60.9,-1.75,1,0],[0,-145.6,87.8,2.07,1,0],[0,-95,-37.3,2.89,1,0],[0,-119.3,-53,-.16,1,0],[0,-172.2,-62.8,-.19,1,0],[0,-200,-55.8,3.13,1,0],[0,-259.7,-47.8,-1.88,1,0],[0,-277.1,-24.6,1.35,1,0],[0,-267.9,2.4,-1.39,1,0],[0,-253.6,53.7,-1.24,1,0],[0,-255.8,82,1.73,1,0],[0,-247.2,109,-1.79,1,0],[0,-245.1,158.7,-1.18,1,0],[0,-241.2,187.1,2.15,1,0],[0,-215.7,200.6,-.72,1,0],[0,-202.4,226,2.38,1,0],[0,-175.5,235.5,-.57,1,0],[0,-153.1,252.4,3.08,1,0],[0,-101.4,259.4,2.79,1,0],[0,-72.9,258.1,-.21,1,0],[0,-46,266.2,-2.87,1,0],[0,-24.5,246.7,.43,1,0],[0,12,278.6,-2.88,1,0],[0,38,271.5,-2.88,1,0],[0,62.2,255.6,.18,1,0],[0,90.3,261.7,-3.04,1,0],[0,116.3,249.4,.08,1,0],[0,-287.6,-152.1,1.05,1,0],[0,-265.6,-170.4,-2.13,1,0],[0,-255,-197.2,.64,1,0],[0,-226.5,-201.6,-2.73,1,0],[0,-205.5,-221.1,.41,1,0],[0,-176.8,-222.7,-2.74,1,0],[0,-129.2,-249.8,.29,1,0],[0,-102.3,-256.3,.15,1,0],[0,-75.9,-245.4,2.92,1,0],[0,-47.4,-245.5,-.43,1,0],[0,-8.7,-268.2,-.07,1,0],[0,17.5,-256.4,3.06,1,0],[0,45.8,-262.7,-.23,1,0],[0,68.3,-244.6,2.76,1,0],[0,123.5,-236.6,-2.95,1,0],[0,48.4,-118.1,-1.78,1,0],[1,-80.8,-78.8,0,1.23,1],[1,-84.4,-67.5,0,1.34,1],[1,-87.9,-55.6,0,1.07,1],[1,-91.2,-30.5,0,1.28,1],[1,-90.8,-18.1,0,1.17,1],[1,-89.7,-5.9,0,1.19,1],[1,-83.6,30.3,0,1.3,1],[1,-80.2,42.2,0,1.05,1],[1,-65.8,76,0,1.19,1],[1,-73.5,-64,0,1.15,1],[1,-76.8,-52.8,0,1.09,1],[1,-79.8,-30.5,0,1.15,1],[1,-78.4,-7.2,0,1.06,1],[1,-76.9,4.5,0,1.2,1],[1,-75,16.1,0,1,1],[1,-72.5,27.5,0,1.03,1],[1,-69.4,38.7,0,1.3,1],[1,-60.7,60.2,0,1.24,1]],propKinds:["street","plane"],roads:[{id:"bund",name:"\u4E34\u6C5F\u5927\u9053",kind:"avenue",tier:"avenue",half:9,pts:[[106,-196],[105.8,-188.4],[106.7,-177.7],[111.6,-146.4],[116.7,-119.9],[117.7,-112],[118.1,-104.3],[118.1,-96.8],[117.5,-85.2],[115,-58],[113.6,-46.5],[110.2,-23.7],[109.1,-12],[109.1,3.3],[110.4,22.6],[114,50],[117.7,69.5],[129,116.2],[138.4,152.4],[141,164],[143.6,179.6],[147,206]]},{id:"bund-n",name:"\u4E34\u6C5F\u5927\u9053",kind:"avenue",tier:"avenue",half:9,pts:[[92,-332],[106,-196]]},{id:"bund-s",name:"\u4E34\u6C5F\u5927\u9053",kind:"avenue",tier:"avenue",half:9,pts:[[147,206],[141,336]]},{id:"west-out",name:"\u897F\u5927\u8857",kind:"avenue",tier:"avenue",half:9,pts:[[-210,31],[-342,42]]},{id:"south-out",name:"\u5357\u5927\u8857",kind:"avenue",tier:"avenue",half:9,pts:[[-3,214],[8,338]]},{id:"north-out",name:"\u5317\u8857",kind:"avenue",tier:"avenue",half:9,pts:[[-21,-194],[-16,-334]]},{id:"nw-out",name:"\u897F\u5317\u8857",kind:"avenue",tier:"avenue",half:9,pts:[[-122,-190],[-172,-302]]},{id:"swgate-out",name:"\u5357\u95E8\u5927\u9053",kind:"avenue",tier:"avenue",half:9,pts:[[-112,212],[-132,318]]},{id:"wgate-out",name:"\u897F\u95E8\u5927\u9053",kind:"avenue",tier:"avenue",half:9,pts:[[-208,128],[-316,152]]},{id:"long-out",name:"\u6CB3\u6EE8\u5927\u9053",kind:"avenue",tier:"avenue",half:9,pts:[[-212,-61],[-340,-54]]},{id:"west",name:"\u897F\u5927\u8857",kind:"boulevard",tier:"street",half:4.2,pts:[[-46,3],[-81.2,11.4],[-96.3,14.4],[-107.9,15.9],[-130.7,16.9],[-142,18],[-153.8,20.4],[-173.3,25.6],[-184,28],[-191.9,29.2],[-210,31]]},{id:"south",name:"\u5357\u5927\u8857",kind:"boulevard",tier:"street",half:4.2,pts:[[4,46],[10,85.7],[11,97],[11,104],[10.7,108.4],[9.3,116.6],[5.5,132],[4,140],[2.8,151.9],[1,180],[-3,214]]},{id:"east",name:"\u5927\u9A6C\u8DEF",kind:"neon",tier:"street",half:4.2,pts:[[48,-2],[68.1,-3],[80,-4],[91.7,-6],[111,-10]]},{id:"north",name:"\u5317\u8857",kind:"street",tier:"street",half:5.6,pts:[[-7,-46],[-18.2,-72.4],[-20.6,-80.1],[-22,-88],[-22.1,-91.9],[-21.4,-99.8],[-19.7,-107.9],[-15.6,-124.2],[-14.2,-132.2],[-14,-136],[-14.7,-148.4],[-18.5,-171.7],[-21,-194]]},{id:"nw",name:"\u897F\u5317\u8857",kind:"street",tier:"street",half:5.6,pts:[[-34,-31],[-59.7,-62.8],[-71.8,-78.8],[-85.7,-99.8],[-98.1,-120.8],[-105,-134],[-108.1,-141],[-110.7,-148],[-115.1,-162.6],[-122,-190]]},{id:"ne",name:"\u6865\u5934\u8857",kind:"street",tier:"street",half:4.2,pts:[[34,-34],[58.3,-61.7],[70,-74],[84.6,-87.8],[119,-118]]},{id:"se",name:"\u4E1C\u5357\u8857",kind:"street",tier:"street",half:4.2,pts:[[37,33],[64.3,57.1],[70.5,61.8],[77,66],[84.5,69.8],[92.3,72.9],[120,82]]},{id:"sw",name:"\u8001\u57CE\u8857",kind:"street",tier:"street",half:4.2,pts:[[-30,35],[-56.3,73],[-62.6,81.3],[-69,89]]},{id:"ring",name:"\u73AF\u57CE\u8DEF",kind:"ring",tier:"street",half:4.2,pts:[[-98,76],[-85.8,78],[-81.9,79.2],[-78.2,81],[-74.7,83.1],[-71.3,85.6],[-68.3,88.3],[-65.6,91.3],[-63.1,94.7],[-61,98.2],[-59.2,101.9],[-57.8,105.8],[-56.8,109.8],[-56.2,113.9],[-56,118],[-56.2,122.1],[-56.8,126.2],[-57.8,130.2],[-59.2,134.1],[-61,137.8],[-63.1,141.3],[-65.6,144.7],[-68.3,147.7],[-71.3,150.4],[-74.7,152.9],[-78.2,155],[-81.9,156.8],[-85.8,158.2],[-89.8,159.2],[-93.9,159.8],[-98,160],[-102.1,159.8],[-106.2,159.2],[-110.2,158.2],[-114.1,156.8],[-117.8,155],[-121.3,152.9],[-124.7,150.4],[-127.7,147.7],[-130.4,144.7],[-132.9,141.3],[-135,137.8],[-136.8,134.1],[-138.2,130.2],[-139.2,126.2],[-139.8,122.1],[-140,118],[-139.8,113.9],[-139.2,109.8],[-138.2,105.8],[-136.8,101.9],[-135,98.2],[-132.9,94.7],[-130.4,91.3],[-127.7,88.3],[-124.7,85.6],[-121.3,83.1],[-117.8,81],[-114.1,79.2],[-110.2,78],[-98,76]]},{id:"swgate",name:"\u5357\u95E8",kind:"ring",tier:"street",half:4.2,pts:[[-100,160],[-103,171],[-107,184],[-108.5,191.2],[-112,212]]},{id:"wgate",name:"\u897F\u95E8",kind:"ring",tier:"street",half:4.2,pts:[[-140,119],[-160,120],[-174.1,121.4],[-185,123.2],[-208,128]]},{id:"quay",name:"\u5317\u6CB3\u6CBF",kind:"quay",tier:"street",half:4.2,pts:[[-142,-145],[-119.7,-148.7],[-108,-150],[-89.2,-151],[-73.5,-151],[-62,-150],[-54.3,-148.5],[-32.1,-141.4],[-24.2,-139.6],[-16.3,-138.7],[-8.8,-138.6],[7.4,-139.4],[40.9,-142.7],[112,-147]]},{id:"arc-n",name:"\u5F27\u8DEF",kind:"street",tier:"street",half:4.2,pts:[[-74,-82],[-43.2,-86.1],[-31.6,-87.4],[-20,-88],[-3.8,-87.8],[16.8,-86.3],[36,-84],[48,-81.9],[74,-76]]},{id:"arc-w",name:"\u68A7\u6850\u8DEF",kind:"street",tier:"street",half:4.2,pts:[[-74,-82],[-82,-55.6],[-84.5,-44],[-85.3,-36],[-85.5,-27.9],[-84.6,-11.1],[-81.4,13],[-79.1,24.4],[-76.3,35.4],[-73,46],[-70.2,53.1],[-59,77]]},{id:"arc-s",name:"\u5F27\u8DEF",kind:"street",tier:"street",half:4.2,pts:[[-57,106],[-28,98],[9,90]]},{id:"arc-e",name:"\u5F27\u8DEF",kind:"street",tier:"street",half:4.2,pts:[[9,110],[45.3,109],[62,109],[81.8,109.6],[127,112]]},{id:"outer",name:"\u897F\u5F27\u8DEF",kind:"street",tier:"street",half:4.2,pts:[[-142,-145],[-139.5,-137.4],[-132.2,-118.5],[-129.7,-111],[-127.8,-103.4],[-127,-95.8],[-127,-92],[-127.5,-88.3],[-129.8,-80.8],[-133.5,-73.4],[-142.3,-58.4],[-146.2,-50.9],[-149,-43.5],[-149.7,-39.7],[-150,-36],[-149.7,-32.2],[-148.8,-28.5],[-147.4,-24.6],[-143.5,-17],[-134.1,-1.7],[-129.8,5.7],[-126.9,13],[-126.2,16.5],[-126,20],[-126.6,23.8],[-127.9,27.4],[-129.8,31.1],[-132.1,34.6],[-145.1,51.8],[-147,55.2],[-148.4,58.6],[-149,62],[-148.9,65.7],[-148.3,69.3],[-147.2,72.9],[-144,80.1],[-138.3,90.8],[-135,98]]},{id:"long",name:"\u957F\u5F04",kind:"street",tier:"street",half:4.2,pts:[[-85,-40],[-114,-47],[-140,-51],[-178.9,-59],[-186,-60],[-193.9,-60.6],[-212,-61]]},{id:"w-arc",name:"\u5916\u73AF\u8DEF",kind:"boulevard",tier:"street",half:4.2,pts:[[-262,-58],[-270.6,-30],[-272.6,-22],[-273.8,-14],[-274,-10],[-273.6,-2.2],[-272.4,5.6],[-270.6,13.4],[-261.8,44.7],[-252.9,72.2],[-250.4,84],[-249.9,91.9],[-250.6,99.8],[-254.7,119.6],[-256,127.5],[-256.3,135.2],[-255.3,142.8],[-252.2,154.3],[-249.2,161.9],[-245.8,169.3],[-242,176.4],[-238,182.9],[-231.3,192.2],[-223.5,200.3],[-209,213],[-190.7,230.1],[-184.2,235.6],[-177.2,240.3],[-173.7,242.3],[-170,244],[-162.8,246.1],[-155.2,247.2],[-131.1,247.8],[-119,249],[-107.8,251.9],[-85,260],[-77.3,262.3],[-69.7,263.7],[-62,264],[-54.4,263.1],[-43,260],[-31.6,255.4],[-12.5,246.7],[-1,242]]},{id:"s-arc",name:"\u5916\u73AF\u8DEF",kind:"boulevard",tier:"street",half:4.2,pts:[[2,276],[45.5,264.4],[66,260],[77.2,258.3],[92.7,256.5],[144,252]]},{id:"n-arc",name:"\u5317\u5CB8\u8DEF",kind:"boulevard",tier:"street",half:4.2,pts:[[-288,-142],[-283.6,-149],[-271.2,-170.9],[-266.7,-177.8],[-261.7,-184.2],[-258.9,-187.2],[-256,-190],[-250.1,-194.6],[-240.2,-200.6],[-229.5,-205.8],[-203.6,-216.4],[-174.1,-229.2],[-159.2,-235],[-147.8,-238.8],[-120.7,-247.1],[-108.9,-250.1],[-96.9,-251.9],[-89,-252.2],[-85,-252],[-81.2,-251.6],[-73.6,-250],[-62.2,-246.3],[-50.7,-241.5],[-27.7,-231.1],[-20,-228]]},{id:"n-arc-e",name:"\u5317\u5CB8\u8DEF",kind:"boulevard",tier:"street",half:4.2,pts:[[-18,-264],[24.9,-260.8],[36.4,-259.3],[44,-258],[55.7,-254.7],[86.3,-243.2],[93.7,-241.2],[101,-240],[109.4,-239.9],[117.7,-240.7],[146,-246]]},{id:"store",name:"\u4ED3\u8857",kind:"lane",tier:"lane",half:2.6,pts:[[36,-84],[44,-114],[50,-143]]},{id:"li-1",name:"\u91CC\u5F04",kind:"lane",tier:"lane",half:2.4,pts:[[-134,-103.7],[-84,-103.7]]},{id:"li-2",name:"\u91CC\u5F04",kind:"lane",tier:"lane",half:2.4,pts:[[-131,-83.7],[-73,-83.7]]},{id:"li-3",name:"\u91CC\u5F04",kind:"lane",tier:"lane",half:2.4,pts:[[-139,-63.7],[-77,-63.7]]},{id:"li-4",name:"\u91CC\u5F04",kind:"lane",tier:"lane",half:2.4,pts:[[-146,-23.7],[-82,-23.7]]},{id:"li-5",name:"\u91CC\u5F04",kind:"lane",tier:"lane",half:2.4,pts:[[-138,36.3],[-75,36.3]]},{id:"li-6",name:"\u91CC\u5F04",kind:"lane",tier:"lane",half:2.4,pts:[[-147,56.3],[-70,56.3]]},{id:"cross",name:"\u5357\u6A2A\u8857",kind:"street",tier:"street",half:4.6,pts:[[-65,144],[-41.7,144.2],[-30,144],[-2.5,141.4],[6,141],[20.9,141.7],[53.5,144.7],[69.4,145],[88.5,144.5],[136,142]]},{id:"old-a",name:"\u5F2F\u5F04",kind:"crooked",tier:"lane",half:2.5,pts:[[-97,78],[-91.4,89.6],[-90.1,93.4],[-90,97],[-91.3,100],[-93.9,102.7],[-100.2,108.2],[-102.7,111],[-104,114],[-103.6,117.4],[-101.9,121],[-97.1,128.5],[-95,132.2],[-94,136],[-94.1,139.6],[-94.9,143.3],[-100,158]]},{id:"old-b",name:"\u5F2F\u5F04",kind:"crooked",tier:"lane",half:2.5,pts:[[-139,112],[-127.4,106.6],[-123.7,105.3],[-120,105],[-116.7,106],[-107.4,112.8],[-104,114],[-100.6,113.9],[-97,112.9],[-89.5,110],[-85.7,109],[-82,109],[-78.5,109.9],[-75.1,111.5],[-71.7,113.6],[-58,123]]}],water:[{kind:"creek",pts:[[-482.7,-76.7],[-472.6,-79.2],[-462.5,-81.7],[-452.4,-84.2],[-442.3,-86.7],[-432.3,-89.2],[-422.3,-91.7],[-412.4,-94.2],[-402.7,-96.7],[-392.5,-99.3],[-382.4,-101.9],[-372.4,-104.5],[-362.5,-107.1],[-352.5,-109.7],[-342.6,-112.2],[-332.6,-114.7],[-322.6,-117],[-312.6,-119.2],[-302.7,-121.3],[-293,-123.4],[-283.5,-125.5],[-274.2,-127.9],[-265.3,-130.5],[-255.6,-133.7],[-246.1,-137.3],[-236.7,-141.1],[-227.2,-145.1],[-217.7,-149.2],[-208.3,-153.1],[-199.6,-157],[-190.9,-161.1],[-182,-165.5],[-172.8,-169.7],[-163,-173.5],[-152.8,-176.6],[-143.3,-178.8],[-133.7,-180.5],[-123.9,-181.8],[-114,-182.6],[-104.1,-183.1],[-94.3,-183.2],[-84.3,-183],[-74.2,-182],[-64.2,-180.2],[-54.6,-178],[-45.3,-175.7],[-36.3,-173.5],[-27.7,-171.9],[-19.2,-171],[-10.7,-170.7],[-1.8,-170.9],[7.2,-171.5],[16.3,-172.2],[25.5,-173.2],[34.8,-174.1],[44,-175],[54.3,-175.8],[64.4,-176.8],[74.5,-177.8],[84.5,-178.8],[94.2,-179.9],[103.8,-180.9],[113.4,-182],[122.6,-183.2],[131.6,-184.3],[140.8,-185.5],[150.4,-186.9],[159.5,-188.3],[168.4,-190],[177.8,-191.7],[188,-193.6],[199.5,-195.3],[212.8,-196.9],[219.6,-197.6],[226.8,-198.3],[234.5,-198.9],[242.6,-199.5],[251.1,-200.1],[259.9,-200.7],[269.1,-201.2],[278.5,-201.8],[288.3,-202.3],[298.3,-202.8],[308.5,-203.3],[318.9,-203.8],[329.5,-204.3],[340.2,-204.8],[351.1,-205.3],[362,-205.7],[373,-206.2],[384,-206.7],[395,-207.1],[405.9,-207.6],[416.8,-208],[427.7,-208.5],[438.4,-209],[448.9,-209.5],[459.3,-210],[469.5,-210.5],[479.4,-211],[480.6,-189],[470.6,-188.5],[460.4,-188],[449.9,-187.5],[439.3,-187],[428.6,-186.5],[417.8,-186.1],[406.9,-185.6],[395.9,-185.1],[384.9,-184.7],[373.9,-184.2],[362.9,-183.7],[352,-183.3],[341.2,-182.8],[330.5,-182.3],[320,-181.8],[309.6,-181.4],[299.4,-180.9],[289.5,-180.3],[279.8,-179.8],[270.4,-179.3],[261.3,-178.7],[252.6,-178.2],[244.2,-177.6],[236.2,-177],[228.7,-176.4],[221.7,-175.7],[215.2,-175.1],[202.5,-173.5],[191.6,-171.8],[181.7,-170.1],[172.4,-168.4],[163.2,-166.7],[153.6,-165.1],[143.8,-163.7],[134.4,-162.5],[125.3,-161.3],[116,-160.2],[106.2,-159.1],[96.7,-158],[86.8,-156.9],[76.7,-155.9],[66.5,-154.9],[56.2,-153.9],[46,-153],[36.9,-152.2],[27.7,-151.3],[18.3,-150.3],[8.8,-149.5],[-.9,-148.9],[-10.8,-148.7],[-20.8,-149],[-30.9,-150.1],[-40.9,-152],[-50.5,-154.3],[-59.7,-156.6],[-68.6,-158.6],[-77.2,-160.2],[-85.7,-161],[-94.4,-161.2],[-103.4,-161.1],[-112.5,-160.7],[-121.5,-159.9],[-130.4,-158.7],[-139,-157.2],[-147.2,-155.4],[-155.8,-152.7],[-164.2,-149.4],[-172.6,-145.6],[-181.3,-141.3],[-190.4,-137],[-199.7,-132.9],[-209.2,-128.9],[-218.6,-124.9],[-228.3,-120.8],[-238.1,-116.8],[-248.3,-113],[-258.7,-109.5],[-268.5,-106.7],[-278.3,-104.2],[-288.2,-101.9],[-298.2,-99.8],[-308,-97.7],[-317.8,-95.6],[-327.4,-93.3],[-337.2,-90.9],[-347.1,-88.4],[-356.9,-85.8],[-366.8,-83.2],[-376.9,-80.6],[-387,-78],[-397.3,-75.3],[-407.1,-72.9],[-416.9,-70.4],[-426.9,-67.9],[-437,-65.4],[-447.1,-62.9],[-457.2,-60.3],[-467.3,-57.8],[-477.3,-55.3]]},{kind:"river",pts:[[190,-480],[184.9,-336.8],[184,-327.1],[183.2,-317.4],[182.4,-307.5],[181.4,-297.6],[180.3,-287.7],[178.8,-277.8],[176.8,-267],[174.5,-256.3],[172,-245.8],[169.3,-235.7],[166.4,-226.1],[163.2,-216.5],[159.7,-207.7],[156.4,-199.5],[153.7,-193.1],[150.9,-154.3],[149,-144.2],[147.2,-135],[145.4,-125.8],[143.9,-116.1],[142.7,-107.6],[141.6,-98.6],[140.6,-89.3],[139.6,-79.8],[138.7,-70.3],[138,-60.9],[137.1,-50.2],[136.3,-39.5],[135.6,-29],[135.2,-18.5],[135,-7.9],[135,1.4],[135.2,10.9],[135.5,20.3],[136.1,29.7],[136.9,39.1],[137.9,48.3],[139.3,57.7],[141,67.1],[142.9,76.7],[145.1,86.2],[147.3,95.6],[149.6,104.8],[152.2,114.3],[154.9,123.6],[157.9,133],[160.8,142.7],[163.6,152.7],[165.8,161.6],[168,170.6],[170.2,179.7],[172.2,188.9],[174.1,198.3],[175.8,207.8],[177.4,217.8],[178.8,227.9],[180,238.1],[181.1,248.3],[182.1,258.6],[183,269],[183.6,278.7],[184.2,288.5],[184.6,298.3],[184.9,308.2],[185.3,318],[185.6,327.8],[186,337.5],[190,400],[200,480],[480,480],[480,-480]]}],landmarks:[{type:"tower",kind:"silent",x:2,z:0,r:13,role:"\u4E09\u6761\u6CB3\u5CB8\u8DEF\u548C\u4E94\u6761\u8857\u5728\u5854\u4E0B\u6C47\u5408\uFF1B\u5931\u5B88\u524D\u6700\u540E\u4E00\u9053\u5708"},{type:"bridge",kind:"flat",x:-116.9095,z:-169.5191,d:[-.2442,-.9697],half:6.1,len:27,role:"\u897F\u6865\uFF0C\u4E2D\u7EBF\u7684\u53E3\u5B50\u3002\u6865\u7A84\uFF0C\u4E24\u4FA7\u662F\u6C34\uFF0C\u4E00\u8F86\u5766\u514B\u5C31\u80FD\u5835\u4F4F"},{type:"bridge",kind:"flat",x:-16.5684,z:-160.249,d:[-.1713,-.9852],half:6.1,len:27,role:"\u5317\u6865\uFF0C\u4E2D\u7EBF\u7684\u53E3\u5B50\u3002\u8DEF\u6700\u77ED\u7684\u4E00\u5EA7\u6865\uFF0C\u5317\u5CB8\u4E22\u4E86\u6700\u5148\u5403\u7D27"},{type:"bridge",kind:"truss",x:107.7471,z:-170.1178,d:[-.1557,-.9878],half:9.5,len:27,role:"\u94A2\u6865\uFF0C\u4E2D\u7EBF\u7684\u53E3\u5B50\uFF0C\u5168\u56FE\u7B2C\u4E00\u5730\u6807\u3002\u6865\u9762\u655E\u5F00\uFF0C\u5C38\u6F6E\u53EA\u80FD\u6CBF\u6865\u6392\u6210\u4E00\u6761\uFF0C\u706B\u7BAD\u8F66\u548C\u5766\u514B\u5C01\u6865\u6700\u5212\u7B97"},{type:"levee",kind:"mega",pts:[[177.9734,-337.4354],[177.0572,-327.7433],[176.2379,-317.9831],[175.4132,-308.1602],[174.4849,-298.3416],[173.3523,-288.5925],[171.9171,-279.0063],[169.9373,-268.376],[167.6729,-257.8511],[165.1792,-247.5575],[162.5132,-237.6352],[159.7187,-228.1843],[156.5758,-218.9324],[153.2408,-210.3211],[149.8772,-202.0842],[146.8465,-194.6513],[143.9475,-155.2076],[142.0958,-145.5288],[140.2769,-136.3411],[138.5317,-127.0046],[136.9344,-117.1153],[135.7609,-108.5276],[134.6515,-99.4285],[133.6139,-90.0076],[132.6532,-80.4353],[131.7739,-70.881],[130.9795,-61.505],[130.1068,-50.7087],[129.3027,-40.0184],[128.638,-29.3821],[128.1812,-18.7309],[127.9999,-7.9614],[128.0375,1.4869],[128.2099,11.039],[128.5525,20.627],[129.1004,30.2134],[129.8883,39.7606],[130.9501,49.2282],[132.3606,58.8009],[134.0988,68.4626],[136.0911,78.1471],[138.2607,87.7755],[140.5307,97.2706],[142.8097,106.5007],[145.4292,116.2308],[148.2541,125.6548],[151.1802,135.0455],[154.0793,144.6038],[156.8,154.4639],[159.0428,163.2987],[161.2332,172.2086],[163.3498,181.2376],[165.3587,190.3822],[167.2257,199.6386],[168.9158,208.9981],[170.4763,218.8633],[171.8528,228.8119],[173.0685,238.8475],[174.1463,248.9742],[175.1094,259.1961],[175.9821,269.5368],[176.6564,279.1081],[177.1827,288.8147],[177.6004,298.5976],[177.9502,308.4191],[178.2725,318.2411],[178.6072,328.0249],[178.9952,337.7611]],h:14,len:687,role:"\u6C5F\u9632\u5824\uFF0C\u5168\u56FE\u7684\u5DE8\u6784\uFF1A\u4E1C\u9762\u4E00\u9053 14 \u7C73\u9AD8\u7684\u70AE\u5899\uFF0C\u4E09\u9053\u9632\u7EBF\u90FD\u9760\u5728\u5B83\u4E0A\u9762\uFF0C\u5C38\u6F6E\u4E00\u4E2A\u4E5F\u8FC7\u4E0D\u6765\uFF1B\u5824\u5185\u7684\u4E34\u6C5F\u5927\u9053\u56E0\u6B64\u662F\u5168\u56FE\u6700\u5B89\u5168\u7684\u6362\u9632\u8DEF"},{type:"battery",kind:"levee",no:1,x:183.2496,z:-317.8285,d:[.9965,.0836],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:2,x:179.1449,z:-280.0136,d:[.989,.1481],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:3,x:171.1568,z:-242.8304,d:[.9657,.2595],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:4,x:159.324,z:-206.7026,d:[.9258,.378],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:5,x:152.0016,z:-169.8424,d:[.9974,.0715],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:6,x:146.6317,z:-132.2417,d:[.983,.1838],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:7,x:141.162,z:-94.601,d:[.994,.1095],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:8,x:137.6156,z:-56.7206,d:[.9967,.0806],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:9,x:135.188,z:-18.7542,d:[.9991,.0429],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:10,x:135.5086,z:19.2848,d:[.9994,-.0357],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:11,x:139.1893,z:57.1317,d:[.9893,-.1458],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:12,x:147.0305,z:94.3531,d:[.9726,-.2325],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:13,x:157.2489,z:130.9917,d:[.9547,-.2975],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:14,x:167.3262,z:167.6716,d:[.9711,-.2387],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:15,x:175.2832,z:204.8705,d:[.9841,-.1777],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:16,x:180.502,z:242.5503,d:[.9944,-.1058],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:17,x:183.7396,z:280.4565,d:[.9985,-.0542],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"battery",kind:"levee",no:18,x:185.2845,z:318.4716,d:[.9994,-.0342],role:"\u5824\u4E0A\u70AE\u4F4D"},{type:"crane",kind:"gun",no:1,x:190.1562,z:-267.7172,d:[.9831,.183],h:60,w:20,len:26,role:"\u95E8\u673A\u70AE\u67B6\uFF0C\u7AD9\u5728\u5824\u5916\u7684\u7801\u5934\u4E0A\uFF1A\u7B2C\u4E8C\u9053\u8F6E\u5ED3"},{type:"crane",kind:"gun",no:2,x:150.4351,z:-53.9642,d:[.9967,.0806],h:60,w:20,len:26,role:"\u95E8\u673A\u70AE\u67B6\uFF0C\u7AD9\u5728\u5824\u5916\u7684\u7801\u5934\u4E0A\uFF1A\u7B2C\u4E8C\u9053\u8F6E\u5ED3"},{type:"crane",kind:"gun",no:3,x:154.5227,z:68.4935,d:[.9795,-.2016],h:60,w:20,len:26,role:"\u95E8\u673A\u70AE\u67B6\uFF0C\u7AD9\u5728\u5824\u5916\u7684\u7801\u5934\u4E0A\uFF1A\u7B2C\u4E8C\u9053\u8F6E\u5ED3"},{type:"crane",kind:"gun",no:4,x:191.8929,z:227.9414,d:[.9927,-.1203],h:60,w:20,len:26,role:"\u95E8\u673A\u70AE\u67B6\uFF0C\u7AD9\u5728\u5824\u5916\u7684\u7801\u5934\u4E0A\uFF1A\u7B2C\u4E8C\u9053\u8F6E\u5ED3"},{type:"sluice",kind:"creek",x:142,z:-174,d:[1,-.12],w:24,h:16,role:"\u82CF\u5DDE\u6CB3\u6C34\u95F8\uFF1A\u5C01\u4F4F\u6CB3\u53E3\uFF0C\u94A2\u6865\u5916\u4FA7\u6CA1\u6709\u522B\u7684\u8DEF\u3002\u6CB3\u4E2D\u95F4\u8FD8\u6709\u4E24\u9053\u95F8\u95E8\uFF0C\u628A\u6CB3\u9762\u7684\u89C6\u7EBF\u5207\u65AD"},{type:"facade",kind:"bund",pts:[[104.0725,-125.4368],[105.8659,-114.5084],[106.6418,-104.0331],[106.4984,-93.4559],[105.7561,-82.2909],[104.6769,-70.7517],[103.5542,-59.1156],[102.2282,-48.1769],[100.4804,-36.9077],[98.7741,-25.0698],[97.6472,-12.5349],[97.5111,-.2882],[98.006,11.6789],[98.9881,23.722],[100.3606,35.7789],[102.0296,47.7844],[104.012,59.8141],[106.4731,71.9163],[109.2467,83.9442],[112.1531,95.7716],[115.0151,107.2607],[117.851,118.9339],[121.0925,131.4679],[124.3158,143.5449],[127.2694,155.1375],[129.7148,166.2121],[131.6426,177.4564]],role:"\u5916\u6EE9\u70AE\u53F0\u7EBF\uFF1A\u77F3\u697C\u80CC\u9760\u6C5F\u9632\u5824\u7AD9\u6210\u7B2C\u4E8C\u9053\u5899\uFF0C\u5927\u9053\u548C\u57CE\u91CC\u4E4B\u95F4\u53EA\u6709\u56DB\u4E2A\u53E3\u5B50\u80FD\u8FC7\u4EBA"},{type:"ringroad",kind:"oldwall",x:-98,z:118,r:42,role:"\u8001\u57CE\u53A2\u7684\u73AF\u8DEF\uFF1A\u5357\u95E8\u548C\u897F\u95E8\u8FDB\u6765\u7684\u5C38\u6F6E\u5728\u8FD9\u91CC\u5408\u6D41\uFF0C\u7ED5\u73AF\u8D70\u624D\u80FD\u5230\u5854\uFF1B\u5708\u5185\u5F2F\u5F04\u53EA\u8D70\u5F97\u4E86\u6B65\u5175"},{type:"lanes",kind:"lilong",x:-120,z:-50,role:"\u91CC\u5F04\uFF1A4.5 \u7C73\u5BBD\u7684\u5E73\u884C\u5F04\u5802\uFF0C\u5766\u514B\u8FDB\u4E0D\u53BB\uFF0C\u6B65\u5175\u5728\u5F04\u53E3\u6253\u6392\u961F\u7684\u5C38\u6F6E\uFF1B\u4ECE\u5F04\u5802\u91CC\u53EF\u4EE5\u7ED5\u5230\u5927\u8857\u4FA7\u9762"},{type:"gatehouse",kind:"bund",x:115,z:-58,d:[.2,1],w:26,h:26,role:"\u6D77\u5173\u95E8\u697C\uFF1A\u6C5F\u8FB9\u5927\u9053\u4E0A\u7684\u4E24\u5EA7\u95E8\u697C\u4E4B\u4E00\uFF0C\u628A\u957F\u5F2F\u5207\u6210\u4E09\u6BB5\uFF0C\u8C01\u4E5F\u4E0D\u80FD\u4E00\u773C\u770B\u7A7F\u6574\u6761\u6C5F\u5CB8"},{type:"square",kind:"yard",x:-231,z:-14,r:31,role:"\u96C6\u88C5\u7BB1\u7A7A\u573A\uFF1A\u5916\u7EBF\u540E\u9762\u7684\u96C6\u7ED3\u5730\uFF0C\u8230\u70AE\u548C\u706B\u7BAD\u8F66\u7684\u76EE\u6807\u533A"},{type:"field",kind:"south",x:-26,z:78,r:31,role:"\u5357\u5C04\u754C\uFF1A\u753B\u4E86\u5C04\u754C\u7EBF\u7684\u786C\u5730\uFF0C\u5357\u5927\u8857\u548C\u8001\u57CE\u8857\u90FD\u5728\u5C04\u7A0B\u91CC\uFF0C\u706B\u7BAD\u8F66\u7684\u9635\u5730"},{type:"neon",kind:"arch",x:58,z:-3,d:[1,-.05],w:14,role:"\u5927\u9A6C\u8DEF\uFF1A\u4ECE\u5854\u76F4\u901A\u6C5F\u8FB9\u7684\u77ED\u8857\uFF0C\u6362\u9632\u6700\u5FEB\u7684\u8DEF"},{type:"helipad",kind:"hospital",x:51,z:76,r:10,role:"\u6E38\u96BC\u7684\u524D\u8FDB\u8865\u7ED9\u70B9\uFF0C\u5728\u533B\u9662\u7684\u9662\u5B50\u91CC"},{type:"maglev",kind:"beam",pts:[[-396,-480],[-404,-90],[-392,180],[-410,480]],role:"\u573A\u5730\u4E4B\u5916\uFF0C\u7EAF\u666F"}],decor:[],edge:[{kind:"ring",pts:[[-160.1,-307.3],[-95,-326],[-29,-334.5]]},{kind:"ring",pts:[[-3,-333.5],[40,-340],[79.1,-330.7]]},{kind:"ring",pts:[[104.9,-333.3],[140,-341],[172,-338]]},{kind:"levee",pts:[[172,-338],[167.4,-289.4],[164.1,-269.6],[159.4,-249],[154,-230],[141,-196]]},{kind:"sluice",pts:[[141,-196],[138,-156]]},{kind:"levee",pts:[[138,-156],[129.8,-109.3],[124.1,-51.2],[122,-8],[123.1,30.6],[126.4,59.8],[130.2,79.4],[137,108],[151,156],[157.9,184.6],[163,210],[167.1,239.5],[170,270],[173,338]]},{kind:"ring",pts:[[173,338],[154,336.6]]},{kind:"ring",pts:[[128,335.4],[82,348],[44,346],[20.9,336.9]]},{kind:"ring",pts:[[-4.9,339.1],[-64,340],[-119.2,320.4]]},{kind:"ring",pts:[[-144.8,315.6],[-190,294],[-244,252],[-288,202],[-313.2,164.7]]},{kind:"ring",pts:[[-318.8,139.3],[-338,96],[-340.9,55]]},{kind:"ring",pts:[[-343.1,29],[-348,-8],[-339.3,-41]]},{kind:"ring",pts:[[-340.7,-67],[-338,-86],[-334,-90]]},{kind:"sluice",pts:[[-334,-90],[-330,-120],[-326,-130]]},{kind:"ring",pts:[[-326,-130],[-300,-186],[-258,-240],[-212,-280],[-183.9,-296.7]]}],fences:[[-160.1,-307.3,-95,-326],[-95,-326,-29,-334.5],[-3,-333.5,40,-340],[40,-340,79.1,-330.7],[104.9,-333.3,140,-341],[140,-341,172,-338],[172,-338,167.4,-289.4],[167.4,-289.4,164.1,-269.6],[164.1,-269.6,159.4,-249],[159.4,-249,154,-230],[154,-230,141,-196],[141,-196,138,-156],[138,-156,129.8,-109.3],[129.8,-109.3,124.1,-51.2],[124.1,-51.2,122,-8],[122,-8,123.1,30.6],[123.1,30.6,126.4,59.8],[126.4,59.8,130.2,79.4],[130.2,79.4,137,108],[137,108,151,156],[151,156,157.9,184.6],[157.9,184.6,163,210],[163,210,167.1,239.5],[167.1,239.5,170,270],[170,270,173,338],[173,338,154,336.6],[128,335.4,82,348],[82,348,44,346],[44,346,20.9,336.9],[-4.9,339.1,-64,340],[-64,340,-119.2,320.4],[-144.8,315.6,-190,294],[-190,294,-244,252],[-244,252,-288,202],[-288,202,-313.2,164.7],[-318.8,139.3,-338,96],[-338,96,-340.9,55],[-343.1,29,-348,-8],[-348,-8,-339.3,-41],[-340.7,-67,-338,-86],[-338,-86,-334,-90],[-334,-90,-330,-120],[-330,-120,-326,-130],[-326,-130,-300,-186],[-300,-186,-258,-240],[-258,-240,-212,-280],[-212,-280,-183.9,-296.7]],stops:[],poles:[[37.5,39.9,-1],[55.7,56.2,0],[-48.6,53.3,-1],[-28.5,-35.3,-1],[-34,32.2,-1],[37.7,-30.7,-1],[48.3,2.9,-1],[-10.4,-71.9,-1],[-29.2,-82.6,7],[-14.6,-83.1,7],[57.4,-53.3,5],[74.2,-71.2,10],[48.7,-76.7,11],[-61.9,1.7,-1],[-87.3,7,13],[-90,-18.2,14],[-88.2,-47.4,15],[-86.3,17.1,13],[-35.3,-42.7,-1],[-51,-62,18],[-92.3,-80.6,19],[-80.3,-77.4,19],[-102,-80.6,20],[-134.5,-84.4,22],[-137.8,-75.7,23],[-110.7,11.1,13],[-133.4,9.8,25],[-39.9,40.7,-1],[-54.4,61.7,27],[-70.5,65.9,28],[-52.3,75.8,2],[-71.6,79.3,30],[-80.9,85.1,30],[-98.8,71.2,32],[-124.4,79.3,33],[-143.2,105.8,34],[-134.3,125.5,35],[2.9,71.4,-1],[5.3,95.8,37],[1.3,61.6,-1],[3.6,86.3,39],[14,114.8,40],[2.5,123.7,38],[-2.6,149,42],[76.4,71.2,1],[-82.1,-106,21],[-94.4,-127.2,45],[-116.2,-144.7,46],[-111.1,-172.2,47],[-115.1,-198.4,48],[-11.4,-112,7],[-12.7,-189.7,50],[-10.8,-208.7,51],[-31.3,-227.3,52],[92.2,-88,11],[104.6,-111.8,54],[105.1,-129.5,55],[100.5,-154.5,56],[115.9,-182.1,57],[95.3,-205.1,58],[92.7,-230.3,59],[81.4,-239.7,60],[47.6,-42,-1],[64,-60.6,62],[81.3,-78.1,63],[99.7,-94.6,64],[106.9,-119.9,65],[102.4,-139.1,66],[96.2,-191.2,67],[-112.9,-51.8,16],[-137.7,-55.6,69],[-161.7,-60.5,70],[-186.7,-65.7,71],[-212.5,-70.7,72],[-156.8,15.4,25],[-181,22.4,74],[-71.9,3.4,-1],[-96.1,9.4,76],[-120.6,11.6,77],[-146.4,13.8,78],[-171.5,19.3,79],[-195.5,24.6,80],[-221,22.2,81],[-246.3,24.3,82],[-272.2,25.7,83],[-210.8,21.3,75],[-267.6,45.1,83],[-70.7,93,28],[-51.2,116.5,87],[-69.4,141.6,88],[-75.5,147.4,89],[-111.5,182,90],[4.9,109.6,40],[.1,133.6,92],[-2.5,159.1,93],[-4.3,183.8,94],[-3.4,174,43],[-6,198.5,96],[-11.8,224.8,97],[-12.2,241.2,98],[24.9,147.4,92],[50.1,149.8,100],[75.8,150.2,101],[101.1,149.2,102],[-8.7,259.5,99],[17.9,277.6,104],[41.7,270.4,105]],share:{built:39,hard:97,fields:3,low:9,mid:71,high:20},bounds:{x0:-348,x1:173,z0:-341,z1:348}},Fd=()=>F1(tg);var ng={id:"tokyo",name:{zh:"\u4E1C\u4EAC \xB7 \u9AD8\u67B6\u4E0B",en:"TOKYO / UNDER THE TRACKS"},lines:[{line:0,name:"\u5916\u7EBF \xB7 \u9996\u90FD\u9AD8\u53E0\u5C42\u73AF"},{line:1,name:"\u4E2D\u7EBF \xB7 \u7EA2\u7816\u9AD8\u67B6\u4E0E\u5185\u73AF"},{line:2,name:"\u5185\u7EBF \xB7 \u8DEF\u53E3"}],shut:"7nu.4 6k.9 6f.f 5w.6 8.j 5n.a 8.n 5f.f 8.q 5a.g 8.u 56.h 8.u 8.k 4c.i 8.u 7.n 49.j 9.t 7.q 45.l 8.t 7.s 42.m 8.t 7.v 3z.n 8.s 7.x 3w.o 8.r 8.y 3u.q 8.i 3.2 b.y 3t.r c.8 m.x 3t.t g.2 n.w 3t.t 15.w 3u.r 17.v a 3j.q z.3 7.f 3.d 9.3 3h.q f.2 h.5 7.7 e.9 9.5 3f.p i.9 9.5 7.5 i.6 a.6 3e.n a.2 8.9 3.b 7.2 m.4 a.8 3c.m a.5 8.2 3.h 7 n.4 a.9 3a.m a.6 8 5.g i.2 c.2 c.9 39.k a.9 d.g f.6 q.9 37.j a.b d.g c.b p.8 37.h a.d d.g b.e g 8.7 35.g b.f b.h 9.i d.3 8.7 33.f b.h 9.j 7.n 9.5 8.7 32.e a.k 8.i 8.m a.6 8.7 30.d a.m 8.i 8.l a.6 9.8 2z.c 9.p 8.h 8.k a.6 b.8 2x.c 8.r 8.h 8.k 9.7 5 6.8 2v.c 7.u 8.g 7.k 9.8 5 6.9 2u.b 7.v 8.g 1 4.l 9.8 5.2 6.8 2t.c 6.w 9.f 1 3.m 8.a 3.4 5.9 2s.b 6.y 8.g 5.k 8.i 6.8 2r.c 5.z 8.e 7.j 1 6.k 5.9 2q.b 6.10 7.e 7.l 5.l 5.9 2p.b 6.11 7.e 7.h 6 1.n 5.9 2o.b 6.12 7.d 7.g 7.p 5.9 2o.a 6.14 5.d 8.g 8.o 5.a 2m.b 5.15 1 5.b 8.f 9.p 4.a 2m.a 6.15 1 5.b 8.f 8.q 5.a 2k.b 6.17 6.a 7.f 9.q 5.9 2l.b 6.15 8.c 5.f 8.r 5.7 2n.b 7.14 i.2 5.f 8.s 4.4 2p.d 6.14 p.f 7.t 2x.e 7.12 p.2 k.t 2x.f 8.11 18.u 2x.g b.y 17.t 2z.g d.u 19.q m 2e.i e.q y.7 8.l m.4 2e.i g.n v.a b.i k.7 2e.j 5 b.k 4.3 p.a 5.2 6.g h.a 2e.j 5.3 a.i 4.4 p.9 6.4 4.e h.c 2d.k 5.6 b.d 4.6 o.8 6.7 3.9 2.2 e.f 2d.k 5.7 8.f 3.7 i 4.8 6.8 4 2.2 l.f 2d.l 4.9 7 1.8 8.6 n.8 6.9 n 5.f 2d.l 4.a a.4 1g.b e 2.6 6.e 2d.l 4.b 1 1q.b f 1.8 6.d 2d.k 5.d 16 1 h.9 e.e 5.d 2c.l 5.d 10.9 3 1.2 9.a b.h 6.c 2c.l 5.h j.7 5 1.6 5.3 9.a c.i 6.b 2c.l 5.j f.9 5.8 6.4 6.a b.k 6.b 2c.k 5.m 3 4.f 6.6 6 1.2 5.9 c.m 5.b 2c.k 5.m 3.k 1 4 b 7.9 b.p 5.a 2b.l 5.m 3.m m 1.8 b.q 5.a 2c.j 5.n 3.l n.a b.q 5.a 2o.7 5.n b.e m.7 c.t 4.a 30.a 9.2 g 3.7 l.4 f.u 4.a 36 2 y.4 l 2.2 d.v 4.a 38.2 x.2 1 13.w 4.9 48 2 y.2 3.w 4.9 3q 1c 3.5 2.w 5.9 39 c.6 1a.2 1.7 2.w 5.9 2b.b n a.8 e t.c 2.w 5.9 2b.f h.4 4.d e.3 r.c 2.w 5.9 2b.f 9.u 7 4 2 r.c 3.u 5.a 2b.f 9.u 4.5 3.6 r 2.3 7.u 5.a 2b.e 5 3.v 4.5 4.5 r.2 2 8.u 5.a 2b.e 5.z 4.6 3.5 14.u 5.a 2a.f 5.z 4.6 4.2 17.s 5.a 2b.f 4.10 4.7 4.2 16.s 5.7 2e.f 4.z 5.8 3 p.2 1.2 e.r 5 2k.f 4.z 5.6 v.4 h.o 2r.f 5.y 5.4 c j.9 f.h 2w.f 6.w 5.3 b.2 1.2 h.a m.5 31.e 7.w 5.3 c.4 g.a 3s.f 8.t m.3 h.a 3 3o.f 9.p p.5 f.a 3.4 1b 29.f 9.j 2 p 3 1 f.a 3.6 5.2 x.7 29.g 9.f t.3 3 1 3.8 5.9 3.6 5.2 5.5 l.9 29.h 8.c u.6 8.a 4.7 3.6 5.3 5.7 9 9.9 29.h 9.b h.8 4.7 a.6 7.5 4.6 5.3 5.h 9.9 29.i 9.2 1.4 1.2 i.j 9.7 6.3 5.7 5.3 5.i 7.a 29.j b.4 d.3 5.j 8.9 d.6 5.4 5.l 4.a 2a.l p.3 5.j 8.a a.8 5.4 5.l 4.a 2a.l n.6 5.i 8.a 5.c 5.5 5.l 4.a 2a.j e 1.2 5.8 5.i 8.b 5.b 5.5 5.l 4.a 2a.g f.4 1.2 1.c 5.i 6.2 4.6 5.a 6.5 5.k 5.a 2a.e h.k 6.g 5.3 6.4 7.9 5.6 5.k 5.a 2a.b k.l 5.g 5.3 h.9 5.6 5.k 5.a 2a.9 k.n 6.e 6 j.8 5.7 5.k 5.9 2b.6 k.r 6.d r.7 5.7 5.k 5.9 2b.4 k.u 6.b s.4 7.8 5.j 5.a 2w.x 7.a i.5 5.3 8.8 5.j 5.a 2u.10 7.8 d.b 5.2 a.7 6.i 5.a 2v.10 8.5 7.j 4.2 a.6 8.g 5.b 2v.11 a.2 5.l 5 a.6 a.e 5.a 2n.2 8.5 7.n i.l 5 a.6 b.c 6.a 2l.4 8.3 a.m h.4 f.3 5 a.5 d.b 5.b 2i.7 8.2 c.i 1b a.5 5 8.9 6.a 2h.a 8 c.h 8.4 10.2 8.5 6.3 7.8 5.b 2g.b m.f 8.6 z.3 6.5 6.5 7.6 6.a 2i.a m.e 9.6 10.b 8.6 7.5 5.b 2i.b m.c a.5 b.5 8.8 7.6 a.8 7.4 5.b 2i.b n.a b.5 8.8 8.8 m.a 7.2 5.b 2j.b n.a a.6 7.8 a.7 l.c 7 5.b 2j.d l.7 2 9.7 7.8 a.7 j.f b.c 2k.d k.8 a.8 7.8 a.7 h.i a.b 2l.d k.7 6 3.9 7.9 8.7 8.t 9.b 2l.e j.3 1.2 6.e 6.a 7.8 8.s 9.b 2m.f h.3 8.2 2.d 5.q 7.r a.b 2m.f g.3 9.h 3.s 7.r 9.b 2o.f e.2 a.g 7.q 7.q 6 2.b 2p.g b.3 b.g 7.q 7.p 6.e 2r.h 9 d.g 7.q 7.o 7.e 2s.h l.g 8.q 7.o 6.e 2v.h h.i 8.q 8.m 6.e 2x.h g.i 8.q 8.l 6.f 2y.i e.i 7.s 7.k 7.e 31.e g.i 7.s 7.j 7.e 33.c h.h 8.s 8.h 7.e 35.a j.g 8.s 8.g 7.f 36.8 c 8.f 7.t i.4 8.f 39.4 c.5 8.d 7.u s.e 3c.2 c.7 8.b 8.u r.e 3q.9 9.6 b.p 4 q.e 3q.a a.3 c.p u.f 3p.c p.p 6 k.h 3p.e s.2 4.f n.j 3q.g 12.a f.q 3q.i d o.4 k.p 3q.k a.3 1c.o 3s.k 3.8 8.2 13.n 3u.u 8.6 p.3 8.l 3w.t 7.7 l.7 8.j 3z.s 7.9 8.i 8.i 41.q 8.10 7.h 43.p 8.10 7.g 45.o 7.11 8.e 47.n 7.11 8.d 49.l 8.12 7.c 4a.l 8.12 7.b 4c.k 7.13 8.6 4h.j 7.13 8.3 4m.g 8.14 51.b 8.13 56.7 8.12 5b.3 7.z 5p.w 5s.s 61.k 6d.7",narrow:"h45.2 6k.4 15.2 5b.7 13.6 57.7 14.7 55.6 16.8 53.5 1b.6 52.4 1e.5 50.4 1g.4 50.4 c.e 4.3 j.5 4z.3 e.d 3.8 g.4 5g.c 4.4 l.2 5i.a 5.4 iq.3 6l.4 6l.3 6l.4 6k.3 6k.4 1o 4v.2 1o.3 6k.3 6k.4 6k.4 58.3 19.4 59.3 18.4 59.4 17.4 59.5 16.4 5a.4 16.4 5a.5 15.4 5b.4 16.4 5a.5 15.4 5b.4 15.4 5b.5 14.4 5c.4 15.4 5c.2 17.3 6c.3 6l.4 5n.3 u.3 5n.4 t.4 5n.5 s.4 5o.4 s.4 5p.4 q.4 5q.4 q.4 5r.4 n.5 5s.4 j.9 5t.3 j.8 5u.2 k.7 5w l.3",mouths:[{x:-40.5,z:-71.6,d:[-.9968,.0802],half:2.6,road:"yoko"},{x:12.4,z:-72.1,d:[.9982,.0592],half:2.6,road:"yoko"},{x:23.4,z:-71.3,d:[-.9965,-.0837],half:2.6,road:"yoko"},{x:56.2,z:-68.2,d:[.9957,.0928],half:2.6,road:"yoko"},{x:-102,z:-71.1,d:[-.3299,.944],half:2.6,road:"nw-a"},{x:-63.7,z:-105.6,d:[.9327,-.3607],half:2.6,road:"nw-a"},{x:-137.3,z:-55.6,d:[-.4191,-.9079],half:2.6,road:"w-a"},{x:-137.3,z:-27.6,d:[-.3994,.9168],half:2.6,road:"w-a"},{x:-88.9,z:-15.8,d:[-.4442,-.8959],half:2.8,road:"shop"},{x:-63.6,z:31.3,d:[.5045,.8634],half:2.8,road:"shop"},{x:-57.9,z:41.3,d:[-.4816,-.8764],half:2.8,road:"shop"},{x:-36.9,z:80.5,d:[.4741,.8805],half:2.8,road:"shop"},{x:39.4,z:76.8,d:[-.9922,.1247],half:2.6,road:"se-a"},{x:81.4,z:31.9,d:[.2969,-.9549],half:2.6,road:"se-a"},{x:107.6,z:-31.8,d:[.2298,-.9732],half:2.6,road:"e-a"},{x:112.4,z:33.5,d:[.2141,.9768],half:2.6,road:"e-a"},{x:132.1,z:-68.4,d:[.4971,.8677],half:2.6,road:"ne-a"},{x:91.8,z:-101.7,d:[-.9574,-.2888],half:2.6,road:"ne-a"}],spans:[{kind:"gatehouse",y:12,h:10,w:8,pts:[[-28.3,-229.7],[-32.4,-254.3]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[105.2,-209.8],[115.8,-232.4]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[45.2,189.4],[70.1,186.5]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-28.4,257],[-33,281.6]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-257.4,138.8],[-281.3,146]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-175.6,201],[-194.6,217.2]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-141.8,241.9],[-158.3,260.7]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[100,230.8],[100,255.8]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[95.4,45.8],[104.5,22.5]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[117.7,-30.7],[101.8,-49.9]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-80.3,32.9],[-68.7,55]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-62.6,-25.3],[-72,-2.1]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-41.2,68.5],[-17.2,75.4]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-61.9,-173.3],[-84.8,-163.3]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-254.3,46.8],[-275.1,60.7]]},{kind:"gatehouse",y:12,h:10,w:8,pts:[[-230.7,74.5],[-221.3,97.6]]},{kind:"gatehouse",pts:[[-47.3,-121.4],[-72.2,-120.1]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[-109.3,-77.4],[-105.3,-52.7]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[-176.7,-29],[-174.8,-4.1]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[-181.5,59.9],[-173,83.4]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[-135.5,150],[-117.7,167.5]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[-79.5,151.4],[-55.3,157.7]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[142.6,-52.8],[128.1,-73.2]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[114.8,-131],[93.3,-143.8]],y:12,h:8,w:8},{kind:"gatehouse",pts:[[25.3,-148],[.5,-151.4]],y:12,h:8,w:8},{kind:"gate",gate:1,pts:[[-126.7,-326.7],[-155,-314.1]],y:14,h:6,w:14},{kind:"gate",gate:2,pts:[[41.9,-296.1],[10.9,-297.9]],y:14,h:6,w:14},{kind:"gate",gate:3,pts:[[208.5,-251.9],[184.1,-271.1]],y:14,h:6,w:14},{kind:"gate",gate:4,pts:[[303.8,-109.7],[293.4,-138.9]],y:14,h:6,w:14},{kind:"gate",gate:5,pts:[[303.5,48.1],[298.4,17.6]],y:14,h:6,w:14},{kind:"gate",gate:6,pts:[[72.4,332.3],[102.7,325.4]],y:14,h:6,w:14},{kind:"gate",gate:7,pts:[[-124.7,341.1],[-94.6,348.5]],y:14,h:6,w:14},{kind:"gate",gate:8,pts:[[-263.1,246.2],[-243.9,270.5]],y:14,h:6,w:14},{kind:"gate",gate:9,pts:[[-346.3,118.3],[-334.6,147]],y:14,h:6,w:14},{kind:"gate",gate:10,pts:[[-339.7,-40],[-342.3,-9.1]],y:14,h:6,w:14},{kind:"viaduct",gate:11,pts:[[-52.7,-143.2],[-72.7,-137.8]],y:12,h:2,w:10},{kind:"viaduct",gate:12,pts:[[-159.9,-83.4],[-171.5,-66.2]],y:12,h:2,w:10},{kind:"viaduct",gate:13,pts:[[-196.3,-25.7],[-195.1,-4.9]],y:12,h:2,w:10},{kind:"wall",gate:14,pts:[[-199,67.3],[-193.8,87.5]],y:12,h:5,w:12},{kind:"wall",gate:15,pts:[[-148.1,163.1],[-135.9,179.9]],y:12,h:5,w:12},{kind:"wall",gate:16,pts:[[-82.5,183],[-61.9,185.2]],y:12,h:5,w:12},{kind:"viaduct",gate:17,pts:[[181.5,-70.2],[174.3,-89.8]],y:12,h:2,w:10},{kind:"viaduct",gate:18,pts:[[123.3,-148.8],[105.9,-160]],y:12,h:2,w:10},{kind:"viaduct",gate:19,pts:[[26.9,-167.1],[6.5,-171.5]],y:12,h:2,w:10},{kind:"skybridge",pts:[[11,-264.6],[49,-262.5]],y:23,h:4,w:5},{kind:"skybridge",pts:[[-123.2,-250.1],[-99.5,-260.7]],y:12,h:4,w:5},{kind:"skybridge",pts:[[-140.3,-288.5],[-116.6,-299.1]],y:12,h:4,w:5},{kind:"skybridge",pts:[[168.1,-245.8],[188.5,-229.7]],y:12,h:4,w:5},{kind:"skybridge",pts:[[86.9,220.3],[51.8,228.3]],y:12,h:4,w:5},{kind:"skybridge",pts:[[95.8,304.4],[69.5,310.4]],y:16,h:4,w:5},{kind:"skybridge",pts:[[-55.9,227.1],[-91.8,218.4]],y:19,h:4,w:5},{kind:"skybridge",pts:[[-85,300.3],[-111.2,293.9]],y:12,h:4,w:5},{kind:"skybridge",pts:[[-5.1,-131],[25.6,-133.2]],y:13,h:4,w:5},{kind:"skybridge",pts:[[-161.1,-1.4],[-164.3,-32]],y:13,h:4,w:5},{kind:"skybridge",pts:[[-42.2,-44.1],[-27.8,-52.7]],y:12,h:4,w:5},{kind:"skybridge",pts:[[-82.2,-149.8],[-53.6,-161.3]],y:12,h:4,w:5},{kind:"skybridge",pts:[[91,-147.6],[117.4,-131.6]],y:13,h:4,w:5},{kind:"skybridge",pts:[[104.5,-58.9],[127.4,-34.1]],y:15,h:4,w:5},{kind:"skybridge",pts:[[31.4,52.7],[16,59.4]],y:13,h:4,w:5},{kind:"skybridge",pts:[[-22.4,100.4],[-43.5,91.9]],y:16,h:4,w:5},{kind:"skybridge",pts:[[-53.4,173],[-85.9,168.7]],y:13,h:4,w:5},{kind:"skybridge",pts:[[-76.1,61.9],[-87.8,34.4]],y:13,h:4,w:5},{kind:"skybridge",pts:[[-106.6,158.3],[-131.3,136.7]],y:15,h:4,w:5},{kind:"skybridge",pts:[[191.9,151.9],[179.1,164.3]],y:14,h:4,w:5},{kind:"skybridge",pts:[[-48.2,-257.5],[-46.6,-225.7]],y:12,h:4,w:5},{kind:"skybridge",pts:[[224.2,-185.7],[203.6,-171.8]],y:12,h:4,w:5}],size:960,reach:{edge:364,line:344},seed:1964,zones:[{ring:2,kind:"core",name:"crossing",relay:[22,15],pole:-1,blocks:[0]},{ring:1,kind:"pencil",name:"corner east",relay:[82.5,-31.5],pole:1,blocks:[1]},{ring:1,kind:"pencil",name:"inner east",relay:[48.5,-9.5],pole:2,blocks:[2,3]},{ring:1,kind:"pencil",name:"inner southeast",relay:[46.5,16.5],pole:3,blocks:[4]},{ring:1,kind:"pencil",name:"south inner",relay:[32.5,89.5],pole:5,blocks:[5]},{ring:1,kind:"shotengai",name:"arcade south",relay:[-25.5,39.5],pole:6,blocks:[6,7,8]},{ring:1,kind:"shotengai",name:"arcade north",relay:[-45.5,-.5],pole:7,blocks:[9,10]},{ring:1,kind:"shotengai",name:"arcade west",relay:[-101.5,-19.5],pole:9,blocks:[11]},{ring:1,kind:"pencil",name:"under the arches",relay:[-57.5,-63.5],pole:11,blocks:[12,13]},{ring:1,kind:"pencil",name:"lantern row",relay:[27.5,-39.5],pole:12,blocks:[14,15,16,17]},{ring:0,kind:"station",name:"station",relay:[14.5,-83.5],pole:14,blocks:[18,19]},{ring:0,kind:"pencil",name:"arches north",relay:[25.5,-82.5],pole:14,blocks:[20,21]},{ring:0,kind:"pencil",name:"track side",relay:[97.5,-112.5],pole:18,blocks:[22,23,24]},{ring:0,kind:"pencil",name:"outer east",relay:[123.5,32.5],pole:20,blocks:[25]},{ring:0,kind:"shrine",name:"shrine",relay:[43.5,87.5],pole:5,blocks:[26]},{ring:0,kind:"pencil",name:"shrine gate",relay:[122.5,49.5],pole:21,blocks:[27,28,29,30]},{ring:0,kind:"pencil",name:"south",relay:[22.5,108.5],pole:25,blocks:[31]},{ring:0,kind:"pencil",name:"pillar hall",relay:[2.5,146.5],pole:29,blocks:[32,33]},{ring:0,kind:"pencil",name:"outer west",relay:[-116.5,6.5],pole:31,blocks:[34]},{ring:0,kind:"pencil",name:"viaduct west",relay:[-150.5,-25.5],pole:33,blocks:[35,36]},{ring:0,kind:"pencil",name:"southwest",relay:[-99.5,58.5],pole:36,blocks:[37,38]},{ring:0,kind:"mansion",name:"north block",relay:[9.5,-182.5],pole:38,blocks:[39]},{ring:0,kind:"mansion",name:"north block outer",relay:[-51.5,-245.5],pole:47,blocks:[40]},{ring:0,kind:"mansion",name:"kanda",relay:[29.5,-180.5],pole:38,blocks:[41]},{ring:0,kind:"mansion",name:"kanda outer",relay:[32.5,-213.5],pole:48,blocks:[42]},{ring:0,kind:"mansion",name:"ueno",relay:[128.5,-161.5],pole:50,blocks:[43]},{ring:0,kind:"mansion",name:"ueno outer",relay:[243.5,-118.5],pole:58,blocks:[44]},{ring:0,kind:"mansion",name:"river east",relay:[195.5,39.5],pole:61,blocks:[45]},{ring:0,kind:"mansion",name:"river east outer",relay:[226.5,-87.5],pole:62,blocks:[46]},{ring:0,kind:"mansion",name:"kiyosumi",relay:[191.5,61.5],pole:61,blocks:[47]},{ring:0,kind:"mansion",name:"kiyosumi outer",relay:[250.5,54.5],pole:64,blocks:[48]},{ring:0,kind:"mansion",name:"fuka",relay:[74.5,220.5],pole:67,blocks:[49]},{ring:0,kind:"mansion",name:"fuka outer",relay:[198.5,184.5],pole:73,blocks:[50]},{ring:0,kind:"mansion",name:"shiba",relay:[-63.5,195.5],pole:79,blocks:[51]},{ring:0,kind:"mansion",name:"shiba outer",relay:[55.5,268.5],pole:81,blocks:[52]},{ring:0,kind:"mansion",name:"azabu",relay:[-84.5,194.5],pole:82,blocks:[53]},{ring:0,kind:"mansion",name:"azabu outer",relay:[-98.5,253.5],pole:84,blocks:[54]},{ring:0,kind:"mansion",name:"moat bank",relay:[-169.5,178.5],pole:89,blocks:[55]},{ring:0,kind:"mansion",name:"moat bank outer",relay:[-213.5,213.5],pole:92,blocks:[56]},{ring:0,kind:"mansion",name:"yotsuya",relay:[-210.5,-4.5],pole:98,blocks:[57]},{ring:0,kind:"mansion",name:"yotsuya outer",relay:[-250.5,79.5],pole:104,blocks:[58]},{ring:0,kind:"mansion",name:"shinjuku",relay:[-179.5,-77.5],pole:111,blocks:[59]},{ring:0,kind:"mansion",name:"shinjuku outer",relay:[-239.5,-60.5],pole:114,blocks:[60]},{ring:0,kind:"mansion",name:"ochiai",relay:[-91.5,-182.5],pole:119,blocks:[61]},{ring:0,kind:"mansion",name:"ochiai outer",relay:[-130.5,-239.5],pole:122,blocks:[62]}],blocks:[[[2,47],[14.2,45.4],[25.5,40.7],[35.2,33.2],[42.7,23.5],[47.4,12.2],[49,0],[47.4,-12.2],[42.7,-23.5],[35.2,-33.2],[25.5,-40.7],[14.2,-45.4],[2,-47],[-10.2,-45.4],[-21.5,-40.7],[-31.2,-33.2],[-38.7,-23.5],[-43.4,-12.2],[-45,0],[-43.4,12.2],[-38.7,23.5],[-31.2,33.2],[-21.5,40.7],[-10.2,45.4]],[[89,-100],[93,-99],[111,-47],[99,-37],[86,-31],[64,-34],[62,-61],[78,-79]],[[99,-28],[104,-28],[101,-6],[104,13],[110,33],[88,25],[85,21],[82,22],[49,6],[48,-11],[82,-20]],[[63,-34],[82,-32],[84,-30],[45,-19]],[[46,15],[49,15],[63,23],[66,23],[78,29],[79,32],[71,59],[64,69],[54,73],[36,74],[31,60],[27,54],[26,46],[29,38],[32,37],[43,24]],[[-13,53],[19,55],[36,97],[-5,105],[-38,109],[-30,91],[-29,85]],[[-62,41],[-60,42],[-40,82],[-38,83],[-38,87],[-45,104],[-47,105],[-49,111],[-51,112],[-52,116],[-54,117],[-55,121],[-64,134],[-75,131],[-88,54],[-82,53],[-68,46]],[[-38,29],[-35,29],[-28,37],[-24,39],[-35,77],[-56,40],[-56,37],[-54,37],[-50,33]],[[-18,47],[-13,52],[-13,55],[-27,81]],[[-81,-14],[-59,-5],[-45,-2],[-45,7],[-41,19],[-44,19],[-45,21],[-61,30],[-68,20],[-70,14],[-72,13],[-84,-11]],[[-49,-35],[-36,-28],[-42,-18],[-44,-10],[-70,-19],[-69,-22],[-56,-29]],[[-114,-22],[-93,-19],[-79,12],[-77,13],[-75,19],[-66,32],[-67,35],[-83,44],[-92,47],[-103,49],[-117,49],[-107,21],[-107,6]],[[-61,-65],[-55,-65],[-49,-34],[-60,-28],[-70,-20],[-101,-30],[-116,-31],[-134,-28],[-130,-43],[-135,-57],[-124,-57],[-101,-62]],[[-65,-103],[-63,-103],[-61,-88],[-55,-74],[-99,-71],[-96,-82],[-89,-92]],[[-35,-70],[12,-70],[12,-68],[5,-47],[-10,-46],[-25,-39],[-26,-43],[-28,-44],[-29,-48],[-31,-49],[-32,-53],[-34,-54],[-35,-58],[-42,-68]],[[21,-69],[54,-65],[29,-39],[27,-39],[20,-44],[14,-45]],[[61,-60],[63,-53],[64,-34],[56,-29],[53,-25],[51,-25],[48,-21],[44,-20],[43,-24],[36,-32],[36,-34]],[[-55,-65],[-49,-64],[-48,-60],[-46,-59],[-45,-55],[-43,-54],[-33,-35],[-31,-34],[-35,-30],[-35,-28],[-49,-35]],[[9,-163],[11,-163],[8,-150],[8,-128],[10,-119],[-17,-123],[-35,-123],[-55,-119],[-57,-138],[-63,-156]],[[-35,-115],[-18,-115],[13,-110],[14,-108],[11,-106],[11,-102],[13,-100],[16,-100],[17,-95],[14,-75],[-22,-76],[-45,-74],[-52,-88],[-55,-111]],[[27,-180],[104,-147],[88,-116],[59,-117],[42,-115],[22,-110],[17,-128],[16,-141],[22,-175]],[[59,-109],[84,-108],[76,-92],[60,-71],[23,-74],[26,-103]],[[125,-163],[127,-163],[137,-153],[137,-151],[187,-98],[192,-90],[175,-83],[150,-76],[135,-68],[125,-87],[116,-96],[108,-100],[92,-104],[103,-128],[105,-129],[107,-135],[109,-136],[110,-140],[114,-144],[115,-148],[117,-149]],[[193,-82],[198,-82],[199,-79],[196,-74],[196,-70],[189,-53],[189,-49],[183,-31],[181,-29],[175,-8],[109,-24],[111,-36],[139,-61],[151,-67],[179,-75]],[[93,-99],[104,-96],[114,-91],[120,-85],[131,-66],[112,-48],[110,-49],[110,-52],[108,-54]],[[108,-24],[175,-8],[195,41],[188,42],[183,46],[128,38],[124,34],[115,35],[107,1]],[[49,78],[54,78],[85,94],[92,96],[92,100],[84,116],[84,120],[86,122],[90,122],[92,120],[99,101],[109,104],[127,114],[136,117],[133,130],[125,145],[115,154],[98,159],[77,160],[58,158],[51,113],[46,96],[39,81],[39,79]],[[143,126],[151,131],[161,141],[163,141],[173,152],[175,152],[179,156],[179,159],[168,164],[167,166],[151,174],[140,182],[134,184],[123,192],[117,194],[106,202],[100,204],[89,212],[83,214],[77,219],[72,220],[69,204],[66,200],[63,199],[60,167],[92,169],[117,163],[125,158],[134,148],[142,132]],[[146,50],[183,54],[186,59],[192,60],[169,135],[146,117],[148,102]],[[84,32],[99,39],[115,43],[93,97],[54,79],[55,77],[66,74],[72,68],[77,58]],[[123,46],[137,48],[137,72],[139,91],[137,117],[127,114],[109,104],[100,101]],[[38,104],[40,106],[44,122],[47,141],[12,137],[-16,137],[-52,142],[-52,138],[-54,137],[-53,132],[-49,128],[-45,119],[-42,117],[-5,113]],[[-15,145],[12,145],[48,149],[54,194],[-66,194],[-66,192],[-68,191],[-67,173],[-64,157],[-61,150],[-54,151]],[[-98,132],[-67,141],[-74,161],[-77,189],[-81,192],[-132,170],[-118,157],[-118,155],[-111,149],[-111,147],[-105,142],[-105,140],[-100,136]],[[-126,-21],[-122,-21],[-115,7],[-115,20],[-117,28],[-126,50],[-140,52],[-177,67],[-180,58],[-186,48],[-186,45],[-193,33],[-193,30],[-200,18],[-200,15],[-206,5],[-210,-7],[-208,-8],[-208,-10],[-161,-13]],[[-71,-150],[-68,-145],[-65,-133],[-64,-108],[-82,-102],[-91,-97],[-97,-91],[-103,-78],[-104,-72],[-107,-69],[-113,-69],[-123,-66],[-140,-66],[-146,-68],[-159,-75],[-191,-97],[-204,-102],[-200,-105],[-156,-119],[-154,-121],[-116,-133],[-114,-135],[-73,-148]],[[-179,-78],[-177,-78],[-175,-75],[-162,-68],[-161,-66],[-157,-65],[-156,-63],[-141,-58],[-136,-47],[-136,-37],[-141,-26],[-160,-22],[-195,-20]],[[-145,63],[-143,64],[-128,97],[-126,98],[-118,112],[-115,114],[-115,116],[-104,127],[-137,163],[-139,163],[-148,171],[-159,172],[-172,159],[-172,157],[-176,154],[-176,152],[-179,150],[-184,140],[-186,139],[-196,116],[-204,87],[-207,84],[-187,80],[-172,75],[-168,72]],[[-91,55],[-88,55],[-87,58],[-75,131],[-93,125],[-108,112],[-108,110],[-111,108],[-111,106],[-121,93],[-122,89],[-124,88],[-136,62],[-136,60],[-131,59],[-105,58]],[[10,-247],[14,-247],[11,-204],[11,-182],[14,-179],[14,-175],[11,-163],[-64,-156],[-66,-164],[-73,-177],[-71,-180],[-72,-191],[-77,-199],[-77,-202],[-81,-208],[-81,-211],[-96,-243],[-64,-236],[-38,-236],[-15,-240]],[[-128,-319],[-120,-319],[-93,-313],[-48,-306],[10,-291],[17,-291],[15,-257],[-15,-249],[-47,-244],[-71,-246],[-99,-253],[-101,-254],[-106,-264],[-106,-267],[-126,-309],[-126,-312],[-129,-316]],[[82,-224],[103,-220],[137,-203],[136,-199],[118,-178],[118,-167],[105,-147],[99,-148],[93,-152],[83,-155],[77,-159],[74,-159],[28,-180],[30,-186],[30,-202],[63,-219]],[[69,-290],[119,-290],[141,-280],[174,-268],[178,-265],[181,-265],[182,-263],[184,-263],[184,-261],[143,-209],[114,-225],[93,-232],[75,-232],[67,-230],[31,-212],[35,-289]],[[171,-215],[176,-213],[195,-196],[197,-196],[208,-185],[208,-183],[216,-174],[227,-146],[235,-114],[234,-111],[196,-98],[193,-94],[193,-91],[157,-129],[157,-131],[147,-140],[147,-142],[137,-151],[137,-153],[127,-162],[135,-167],[135,-169],[146,-181],[153,-192],[157,-195],[164,-206],[168,-209]],[[199,-250],[206,-245],[206,-243],[215,-235],[215,-233],[245,-202],[245,-200],[254,-192],[254,-190],[264,-181],[284,-140],[288,-135],[288,-130],[243,-115],[235,-150],[230,-165],[222,-181],[200,-205],[198,-205],[195,-209],[193,-209],[178,-222]],[[215,-85],[218,-83],[218,-81],[232,-62],[241,-45],[244,-34],[244,-17],[230,35],[195,41],[175,-6],[175,-11],[178,-16],[181,-29],[183,-31],[199,-81],[206,-81]],[[294,-113],[297,-109],[298,-44],[292,25],[239,33],[251,-6],[253,-18],[253,-33],[250,-46],[243,-61],[241,-62],[240,-66],[225,-88]],[[235,53],[241,53],[240,83],[237,104],[225,137],[206,173],[196,163],[196,161],[174,139],[169,136],[169,133],[191,61]],[[295,43],[296,55],[290,119],[282,138],[280,147],[278,149],[276,158],[274,160],[273,166],[271,168],[269,177],[260,188],[258,193],[255,195],[253,200],[251,200],[215,178],[215,175],[231,145],[244,112],[248,91],[250,51]],[[179,158],[195,174],[185,185],[168,211],[154,226],[141,234],[126,238],[76,238],[73,220],[89,212],[90,210],[106,202],[107,200],[111,199],[112,197],[123,192],[124,190],[128,189],[129,187],[140,182],[141,180],[145,179],[146,177],[157,172],[158,170],[162,169],[163,167]],[[214,177],[252,200],[245,211],[242,213],[240,218],[237,220],[235,225],[216,242],[214,242],[210,247],[208,247],[204,252],[197,256],[193,261],[191,261],[187,266],[185,266],[141,308],[95,320],[79,248],[126,247],[136,245],[151,239],[172,220],[172,218],[179,211],[188,196],[191,194],[193,189],[200,182],[200,180],[205,185],[211,185]],[[-65,194],[54,194],[55,200],[51,204],[51,213],[61,258],[20,266],[-9,268],[-42,263],[-78,254],[-65,203]],[[-80,262],[-42,272],[-19,276],[12,276],[64,266],[77,324],[-12,350],[-98,341],[-99,339]],[[-133,170],[-130,170],[-101,184],[-82,191],[-94,241],[-125,254],[-138,254],[-147,249],[-157,239],[-157,237],[-161,234],[-161,232],[-164,230],[-173,216],[-177,213],[-177,210],[-174,207],[-168,204],[-153,191],[-138,200],[-126,204],[-102,206],[-101,194],[-124,192],[-145,183],[-145,179]],[[-186,217],[-182,219],[-182,221],[-178,224],[-178,226],[-165,241],[-165,243],[-151,257],[-144,261],[-138,263],[-125,263],[-97,252],[-117,336],[-190,318],[-242,262]],[[-217,92],[-215,92],[-208,118],[-197,144],[-195,145],[-194,149],[-185,160],[-185,162],[-169,178],[-171,182],[-173,182],[-181,190],[-187,193],[-204,208],[-236,188],[-250,175],[-261,155],[-273,116]],[[-283,119],[-280,120],[-270,156],[-258,179],[-240,196],[-212,213],[-253,246],[-255,246],[-256,243],[-258,243],[-261,239],[-263,239],[-274,229],[-284,223],[-287,219],[-297,213],[-300,209],[-310,203],[-319,194],[-330,138],[-312,132],[-308,129],[-285,121]],[[-258,-8],[-228,-5],[-210,-6],[-177,67],[-209,76],[-217,39],[-216,19],[-228,18],[-228,48],[-223,70],[-220,74],[-237,80],[-262,51],[-268,38],[-267,18]],[[-335,-15],[-267,-9],[-276,18],[-277,38],[-275,45],[-267,59],[-245,84],[-338,121],[-340,114],[-346,53],[-335,-8]],[[-234,-104],[-205,-94],[-179,-79],[-195,-20],[-208,-19],[-210,-22],[-216,-24],[-240,-26],[-228,-65],[-228,-85]],[[-285,-185],[-279,-183],[-278,-181],[-272,-179],[-271,-177],[-265,-175],[-264,-173],[-244,-162],[-254,-141],[-260,-133],[-259,-126],[-252,-127],[-251,-125],[-249,-116],[-239,-93],[-236,-78],[-239,-56],[-250,-26],[-333,-33],[-333,-40],[-322,-99],[-311,-125],[-305,-144],[-303,-146],[-302,-152],[-298,-159],[-297,-165]],[[-116,-237],[-114,-237],[-112,-234],[-112,-231],[-108,-225],[-108,-222],[-104,-216],[-104,-213],[-100,-207],[-100,-204],[-96,-198],[-96,-195],[-88,-178],[-80,-174],[-80,-171],[-71,-153],[-71,-149],[-177,-113],[-179,-111],[-200,-105],[-202,-103],[-207,-103],[-240,-117],[-244,-131],[-249,-132],[-249,-134],[-232,-165],[-218,-180],[-216,-180],[-206,-188],[-165,-208],[-164,-210],[-158,-212],[-157,-214],[-142,-221],[-141,-223],[-135,-225],[-134,-227],[-128,-229],[-127,-231],[-119,-234]],[[-148,-310],[-146,-310],[-146,-307],[-141,-299],[-141,-296],[-137,-290],[-137,-287],[-133,-281],[-133,-278],[-129,-272],[-129,-269],[-125,-263],[-118,-245],[-150,-228],[-151,-226],[-159,-223],[-160,-221],[-166,-219],[-174,-213],[-213,-194],[-233,-178],[-243,-162],[-284,-185],[-258,-231],[-249,-240],[-245,-247],[-240,-251],[-240,-253],[-236,-256],[-236,-258],[-231,-262],[-231,-264],[-227,-267],[-227,-269],[-222,-273],[-222,-275],[-204,-296],[-150,-308]]],cells:"0.6d2 n.6 0.6g n.d 0.69 19.2 n.j 0.5z 19.6 n.o 0.5q 19.a n.t 0.5h 19.e n.x 0.59 19.i n.11 0.54 19.k n.16 p.2 0.8 p.e 0.49 19.m n.15 p.q 0.46 19.n n.15 p.t 0.42 19.p n.14 p.v 0.3z 19.q n.14 p.y 0.3w 19.r n.13 p.10 0.3t 19.s n.12 p.14 0.3p 19.u n.11 p.16 0.3m 19.v n.11 p.17 0.3k 19.w n.11 p.17 r.2 0.3i 19.x n.10 p.17 r.3 0.3g 19.y n.10 p.17 r.4 0.3e 19.10 n.z p.17 r.6 0.3b 19.11 n.z p.17 r.6 0.3a 19.13 n.y p.16 r.8 0.38 19.14 n.x p.17 r.9 0.37 19.15 n.s m.4 p.16 r.b 0.35 19.17 m.4 n.j m.9 p.14 r.d 0.33 19.15 18.2 m.9 n.a m.e p.13 r.f 0.32 19.13 18.5 m.w p.12 r.h 0.30 19.12 18.7 m.w p.11 r.j 0.2y 19.12 18.9 m.v p.11 r.k 0.2x 19.10 18.b m.v p.c o.6 p.i r.m 0.2v 19.z 18.e m.u p.9 o.c p.e q.2 r.m 0.2u 19.x 18.g m.t p.8 o.g p.b q.4 r.l 0.2t 19.x 18.i m.s p.6 o.k p.9 q.5 r.l 0.2r 19.w 18.k m.t p.3 o.o p.6 q.7 r.l 0.2q 19.u 18.m m.t o.t p.3 q.a r.k 0.2o 19.t 18.p m.r o.w q.c r.k 0.2n 19.r 18.r m.r o.v q.e r.k 0.2l 19.q 18.u m.q o.v q.f r.k 0.2j 19.p 18.w m.q o.u q.h r.j 0.2j 19.o 18.y m.p o.t q.j r.j 0.2h 17.9 19.e 18.10 m.p o.s q.l r.i 0.2h 17.b 19.b 18.11 m.p c.3 o.o q.m r.j 0.2f 17.e 19.8 18.13 m.n c.6 o.m q.n r.i 0.2f 17.g 19.6 18.13 m.n c.9 o.i d q.o r.i 0.2d 17.i 19.4 18.15 m.m c.b o.g d q.o r.j 0.2c 17.k 19 18.16 m.i b.4 c.d o.d d.2 q.o r.j 0.2c 17.l 18.17 m.6 b.f c.g o.9 d.4 q.o r.j 0.2a 17.l 18.18 b.k c.j o.6 d.6 q.n r.j 0.2a 17.l 18.17 k.2 b.j c.l o.4 d.7 q.m r.k 0.28 17.l 18.15 k.5 b.j c.o d.9 q.m r.j 0.28 17.l 18.13 k.7 b.j c.o d.a q.l r.k 0.27 17.k 18.11 k.a b.j c.n d.b q.l r.k 0.26 17.k 18.z k.e b.i c.m d.d q.k r.k 0.26 17.l 18.v k.h b.i c.m d.e q.k r.k 0.25 17.m 18.r k.k b.i c.l d.g q.j r.k 0.24 17.o 18.n k.n b.j c.k d.h q.i r.d t.7 0.24 17.o 18.k k.q b.i c.k d.j q.h r.b t.a 0.22 17.p 18.h k.t b.j c.j d.k q.h r.7 t.d 0.22 17.q 18.e k.v b.j c.i d.m q.g r.4 t.g 0.22 17.q 16.4 18.7 k.x 9 b.k c.h d.n q.f r t.j 0.21 17.r 16.6 18.3 k.w 9.4 b.k c.g 2.2 d.n q.d t.l 0.21 17.s 16.8 k.u 9.6 b.k c.g 2.2 d.o q.9 t.o 0.21 17.s 16.a k.q 9.9 b.j c.f 2.4 d.n q.6 s.2 t.p 0.21 17.s 16.c k.n 9.a b.j c.f 2.4 d.o q.2 s.5 t.p 0.21 17.t 16.c k.m 9.a b.j c.e 2.5 d.q s.5 t.p 0.21 17.t 16.d k.k 9.c b.i c.d 2.7 d.p s.6 t.o 0.20 17.u 16.d k.k 9.c b.i c.d 2.7 d.o s.7 t.o 0.20 17.u 16.d k.k 9.c b.h c.d 2.8 d.o s.8 t.n 0.20 17.u 16.d k.j 9.c a.o c.6 2.a d.n s.9 t.m 0.20 17.u 16.c k.k 9.c a.t 2.b d.m s.a t.m 0.20 17.u 16.c k.f 9.h a.s 2.c d.m s.b t.l 0.1z 17.u 16.d k.c 9.k a.t 2.c d.l s.c t.k 0.1z 17.u 16.c k.d 9.l a.s 2.c d.k s.d t.k 0.1z 17.u 16.c k.d 9.l a.f 1 a.d 2.b d.k s.e t.j 0.1z 17.t 16.d k.e 9.k a.a 1.6 a.d 2.c d.j s.e t.j 0.1z 17.t 16.d k.e 9.k a.8 1.b a.a 2.c d.i s.g t.i 0.1z 17.t 16.c k.f 9.l a.4 1.h a.7 2.b d.j s.g t.i 0.1z 17.s 16.d k.e 9.l 7 a.4 1.h a.7 3 2.9 d.k s.g t.i 0.1y 17.t 16.d k.e 9.k 7.4 a 1.j a.4 3.7 2.2 3.2 2.2 d.i s.h t.i 0.1y 17.t 16.c k.f 9.5 8.2 9.b 7.7 1.j a.3 3.d d.j s.h t.i 0.1y 15.c 17.h 16.c k.e j.5 8.7 9.6 7.7 1.l a 3.e e.4 d.f s.h t.i 0.1y 15.n 17.5 14 16.c k.9 j.a 8.8 9.2 7 9 7.7 1.n 3.e e.8 d.a s.i t.i 0.1y 15.o 14.d j.o 8.7 9.2 7.9 1.n 3.e e.c d.6 s.i t.i 0.1y 15.o 14.d j.o 8.7 7.b 1.n 3.e e.g d.2 s.i t.i 0.1y 15.o 14.d j.o 8.8 7.9 1.o 3.e e.i s.h t.i 0.1z 15.o 14.e j.o 8.7 7.a 1.n 3.e e.i s.h t.i 0.1y 15.o 14.f j.o 8.8 7.9 1.n 3.e e.j s.g t.i 0.1y 15.o 14.g j.n 8.8 7.9 1.n 3.e e.j s.g t.i 0.1y 15.o 14.g j.n 8.9 7.8 1.o 3.e e.i s.f t.j 0.1y 15.n 14.i j.m 8.9 7.8 1.n 4.2 3.d e.j s.e t.j 0.1y 15.n 14.b 0.3 14.4 j.m 8.a 7.8 1.l 4.5 3.b e.j s.e t.j 0.1y 15.n 14.b 0.3 14.5 j.l 8.b 7.6 1.m 4.7 3.9 e.k s.c t.k 0.1y 15.n 14.b 0.3 14.5 j.l 8.b 7.8 1.j 4.a 3.8 e.j s.c t.k 0.1y 15.n 14.b 0.3 14.6 j.j 8.d 7.3 6 7.2 6 1.i 4.c g.2 3.5 e.k s.b t.k 0.1y 15.n 14.b 0.3 14.6 j.j 8.d 7 6.7 1.g 4.c g.5 3.3 e.k s.b t.e v.6 0.1y 15.n 14.b 0.3 14.6 j.j 8.d 6.a 1.d 4.d g.8 e.k s.b t.8 v.d 0.1x 15.n 14.b 0.3 14.7 j.h 8.c 6.c 1.d 4.d g.c e.h s.9 u t.3 v.i 0.1x 15.o 14.a 0.3 14.7 j.h 8.a 6.e 1.c 4.d g.g e g.2 e.b s.6 u.6 v.j 0.1x 15.o 14.a 0.3 14.8 j.g 8.8 6.i 1.9 4.e g.r e.3 u.c v.j 0.1x 15.p 14.9 0.3 14.8 j.e l.a 6.j 5.6 1.3 4.d g.t u.d v.j 0.1x 15.q 14.9 0.3 14.8 j.a l.d 6.i 5.a 4.c g.u u.d v.j 0.1x 15.q 14.9 0.3 14.8 j.6 l.h 6.i 5.b 4.b g.u u.d v.j 0.1x 15.r 14.8 0.3 14.9 j.3 l.j 6.h 5.c 4.a g.u u.e v.j 0.1x 15.s 14.7 0.3 14.9 l.n 6.g 5.c 4.9 g.v u.e v.i 0.1y 15.t 14.g l.p 6.f 5.e 4.6 g.x u.e v.i 0.1y 15.u 14.b l.t 6.f 5.f f.4 g.x u.f v.i 0.1y 15.v 14.5 12 l.x 6.e 5.g f.6 g.v u.f v.i 0.1y 15.v 14.3 12.4 l 0 l.u 6.d 5.h f.9 g.s u.f v.i 0.1y 15.v 12.7 0.2 l.u 6.c 5.j f.a g.p u.g v.i 0.1y 15.t 12.8 0.3 l.v 6.b 5.j f.c g.n u.g v.i 0.1y 15.r 12.b 0.3 l.u 6.a 5.k f.e g.l u.f v.j 0.1y 15.o 12.e 0.3 l.u 6.a 5.h h.3 f.g g.j u.f v.j 0.1y 15.m 12.g 0.3 l.u 6.9 5.d h.9 f.h g.g u.g v.j 0.1y 15.k 13 12.h 0.4 l.t 6.9 5.6 h.g f.j g.e u.g v.j 0.1y 15.h 13.4 12.i 0.3 l.u 6.7 h.o f.k g.c u.f v.j 0.1z 15.f 13.7 12.h 0.3 l.u 6.7 h.o f.n g.8 u.g v.j 0.1z 15.c 13.a 12.h 0.4 l.t 6.6 h.p f.n g.8 u.g v.j 0.20 15.9 13.c 12.i 0.3 l.t 6.5 h.q f.n g.8 u.f v.k 0.20 15.7 13.f 12.h 0.3 l.m i.3 l.4 6.5 h.q f.m g.8 u.g v.k 0.20 13.m 12.i 0.3 l.l i.7 6.4 h.r f.m g.8 u.f v.k 0.22 13.l 12.i 0.3 l.k i.b 6 h.s f.k g.9 u.f v.k 0.22 13.m 12.i 0.3 l.i i.d h.9 i.c h.7 f.k g.9 u.f v.k 0.23 13.l 12.i 0.4 l.g i.15 f.k g.c u.c v.k 0.24 13.l 12.j 0.3 l.f i.17 f.i g.e u.b v.k 0.24 13.m 12.i 0.4 l.d i.18 f.h g.g u.9 v.k 0.25 13.m 12.j 0.4 l.b i.19 f.g g.g w u.9 v.k 0.26 13.l 12.k 0.4 l.9 i.1b f.c g.h w.4 u.7 v.l 0.26 13.m 12.k 0.4 l.7 i.1c g.r w.7 u.6 v.k 0.27 13.m 12.l 0.4 l.5 10.2 i.1b g.p w.a u.4 v.l 0.27 13.n 12.l 0.2 l.5 10.6 i.18 g.o w.c u.3 v.l 0.27 13.o 12.n l.2 10.a i.16 g.m w.d x.2 u x.2 v.j 0.29 13.o 12.m l 10.d i.14 g.k w.e x.8 v.h 0.29 13.p 12.k 10.4 0.3 10.a i.12 g.j w.f x.9 v.f 0.2a 13.q 12.i 10.4 0.6 10.b i.z g.h w.g x.c v.d 0.2a 13.r 12.g 10.6 0.c 10.5 i.4 y.v g.e w.h x.f v.a 0.2b 13.t 12.d 10.9 0.a 10.6 y.y g.d w.h x.h v.9 0.2c 13.u 12.a 10.d 0.6 10.7 y.y g.b w.j x.i v.7 0.2d 13.v 12.7 11 10.r y.y g.9 w.k x.p 0.2f 13.w 12.4 11.2 10.r y.y g.7 w.l x.p 0.2h 13.v 12.2 11.5 10.p y.z g.6 w.l x.q 0.2i 13.u 12 11.6 10.p y.10 g.3 w.n x.p 0.2k 13.t 11.8 10.o y.10 w.p x.p 0.2m 13.r 11.a 10.n y.10 w.o x.q 0.2o 13.n 11.d 10.l y.11 w.n x.q 0.2q 13.l 11.e 10.l y.11 w.l x.r 0.2s 13.j 11.g 10.k y.12 w.i x.s 0.2v 13.g 11.i 10.j y.12 w.e x.w 0.2w 13.d 11.l 10.h y.13 x.19 0.2y 13.b 11.n 10.c 11.4 y.13 x.17 0.32 13.8 11.p 10.8 11.7 y.14 x.15 0.34 13.6 11.s 10.4 11.9 z.2 y.12 x.14 0.36 11.1a z.6 y.v z.3 x.13 0.38 11.18 z.b y.m z.8 x.12 0.39 11.18 z.g y.c z.e x.z 0.3c 11.17 z.16 x.y 0.3e 11.16 z.16 x.x 0.3g 11.14 z.17 x.w 0.3i 11.13 z.17 x.v 0.3k 11.12 z.18 x.t 0.3m 11.11 z.18 x.r 0.3p 11.z z.19 x.q 0.3r 11.y z.19 x.p 0.3t 11.x z.1a x.n 0.3u 11.x z.1a x.m 0.3w 11.v z.1b x.l 0.3y 11.u z.1b x.k 0.40 11.t z.1c x.i 0.42 11.s z.1c x.h 0.44 11.q z.1d x.f 0.47 11.p z.1d x.b 0.4c 11.o z.1d x.8 0.4i 11.k z.1e x.4 0.4q 11.g z.1d 0.4z 11.c z.1a 0.56 11.8 z.16 0.5f 11.3 z.13 0.5m z.y 0.5gh",kinds:["station","shrine","bunker","mansion","crossing","pencil","shotengai"],houses:[[-19,-143,44,12,.3489,.9371,5,0],[78,142,17,11,.3903,-.9207,2,1],[-46,-272,46,30,0,1,39,2],[-90.25,-297.5,30,22,0,1,30,2],[106,-260,50,26,0,1,41,2],[61,-260,30,22,0,1,30,2],[274,-4,42,25,-1,0,34,2],[285,-44.5,30,22,-1,0,24,2],[104,216,40,22,0,1,35,2],[148.25,190.5,30,22,0,1,20,2],[-8,226,48,34,0,1,30,2],[-48.5,237,22,20,0,1,30,2],[-324,78,42,28,1,0,33,2],[-292,69.5,30,22,1,0,30,2],[-210,-240,40,26,.6222,.7828,37,2],[-239.75,-210.25,30,22,.6222,.7828,30,2],[-.75,-211,26.25,19.5,.9983,.0576,8,3],[-110.25,-193,35,22.75,.9132,-.4074,7,3],[-138.5,-256.25,30.5,23,.9132,-.4074,6,3],[-150.5,-282.25,26,23.75,.9132,-.4074,6,3],[153.5,-167,26,24.25,-.7863,-.6178,5,3],[170.75,-188.5,26.5,25,-.7863,-.6178,5,3],[198,-226,22.75,21.25,-.7863,-.6178,6,3],[143.25,-237.75,26,29.25,.7863,.6178,7,3],[249.25,-83.75,27,18.25,-.335,-.9422,5,3],[275.75,-90.25,26,24,-.335,-.9422,5,3],[209.5,-116.5,26,20,.335,.9422,8,3],[257.5,-132,28.5,17,.335,.9422,8,3],[208.75,72.5,26,22.75,-.1644,-.9864,5,3],[270,60.5,26,19.25,-.1644,-.9864,5,3],[203.75,23.5,26,25.25,.1644,.9864,8,3],[54,286.25,30,21.5,.975,-.2224,5,3],[100.75,272.5,26.75,25.75,-.975,.2224,6,3],[-103,223,26,19.75,.9718,.236,8,3],[-119,287.25,37.5,20,.9718,.236,6,3],[-70.75,282.75,28.25,21.25,-.9718,-.236,5,3],[-76.75,311.25,26,23,-.9718,-.236,6,3],[-244.5,220.5,33.25,23.5,.6186,.7857,6,3],[-197,243.5,30,21.75,-.6186,-.7857,5,3],[-221,263.75,23.25,23.5,-.6186,-.7857,5,3],[-247.5,123,21.25,27,-.3768,-.9263,5,3],[-298.25,140.5,26.25,21.25,-.3768,-.9263,5,3],[-268.75,-42,26,22,-.0844,.9964,7,3],[-302.5,-45.25,40.5,22.5,-.0844,.9964,6,3],[-296.25,.25,40.75,17,.0844,-.9964,5,3],[27.5,-55.75,16,14,-.9511,-.3088,5,4],[36,-80,9.25,19,-.9846,-.1749,7,5],[36,-92.75,10.75,16.75,-1,.0051,5,5],[31,-122.5,10.75,18.5,-.9588,.2842,9,5],[-3.75,-57.25,16,16.25,.9565,.2918,5,4],[49.75,30.25,18.25,19.25,.4226,-.9063,5,4],[128.25,56.75,11,15.5,.1712,-.9852,4,5],[155.75,60,13.75,13,.1393,-.9903,5,5],[169,63,9.75,15.75,.1194,-.9928,5,5],[61.75,.75,19,14,-.4191,.908,5,4],[78.5,7.25,16,16.75,-.4287,.9034,9,4],[137.25,29.25,9.5,14.5,-.1648,.9863,8,5],[152.5,32.5,13,13.5,-.153,.9882,6,5],[167.25,32,12,18.25,-.1233,.9924,9,5],[178.5,33.5,10,18,-.1178,.993,9,5],[-83.5,-36.25,10.25,17,-.3089,.9511,7,5],[-97.25,-41,15,19.5,-.1888,.982,8,5],[-120,-39.75,13.25,14.5,.082,.9966,7,5],[-148,-36.5,11,18.25,.2212,.9752,7,5],[-129.75,-10.5,13.5,13.5,-.2088,-.978,4,5],[-143.5,-7,9,14,-.2163,-.9763,5,5],[-152.5,-5.5,8,13,-.1632,-.9866,5,5],[-92,1.75,10,12.75,.8982,-.4396,2,6],[-87.75,11,9.75,13.5,.8917,-.4527,3,6],[-81.75,19.75,10.5,11,.8713,-.4907,3,6],[-60,57.75,11,11.5,.8809,-.4732,3,6],[-56.25,67.5,9.75,13.75,.8823,-.4707,2,6],[-65.75,9.75,12,10.5,-.8742,.4856,2,6],[-58.5,19.25,9.5,13.25,-.8499,.527,2,6],[-46.75,38.75,8.25,14,-.8777,.4792,4,6],[-42.5,47,10.5,13.25,-.8807,.4736,3,6],[103,56,11.75,10.5,.9203,.3911,3,6],[98.5,65.25,9.25,11.5,.9203,.3911,3,6],[94.5,74,9.75,11.75,.9203,.3911,4,6],[91,83,9.5,11.5,.9203,.3911,4,6],[86,93.25,13,12.75,.9203,.3911,4,6],[121.5,69.5,10.5,13.25,-.9203,-.3911,3,6],[116.25,79.5,11.5,11.5,-.9203,-.3911,3,6],[112.25,89.75,10.75,12,-.9203,-.3911,3,6],[107.5,100,11.75,11.25,-.9203,-.3911,4,6],[103,109.5,9,10.25,-.9203,-.3911,2,6],[76.5,177.25,11.25,13,.078,-.997,4,5],[89,177.5,10.5,13,-.0549,-.9985,4,5],[100.5,176.5,9.75,13.75,-.1655,-.9862,4,5],[114,173.5,13.75,14,-.3047,-.9525,5,5],[126,167,8.75,12.75,-.5465,-.8374,5,5],[136,157.75,13.25,12,-.7606,-.6492,5,5],[143.5,148,8.75,13.25,-.8694,-.4941,5,5],[147.75,139,8,13,-.9179,-.3968,5,5],[155.25,112,8,12.75,-.9927,-.121,5,5],[158.75,99.25,15,18,-1,-.0034,4,5],[156.75,84.75,12.5,14.5,-.9991,.0429,5,5],[155.75,73,9.75,14,-.9981,.062,4,5],[65.25,150.5,8,11,-.1027,.9947,5,5],[95.5,151.25,8,11,.1582,.9874,4,5],[105.5,148,8,13.25,.3067,.9518,4,5],[114.75,144,8,11,.6708,.7417,6,5],[116.5,133.25,8,21.5,.8618,.5072,5,5],[124.5,127.5,8,12,.9259,.3777,4,5],[127.5,118,8.5,13,.9622,.2725,6,5],[129.75,98.5,10.75,13.25,.9999,.0146,7,5],[-47,-37.25,17,16.75,.8619,-.507,6,4],[-70.25,-83.25,12.75,16.75,.9544,-.2985,7,5],[52,-35.5,18.5,14.25,-.7184,-.6957,5,4],[66.25,-46,15.75,20.25,-.719,-.695,5,4],[73.75,-58.5,10.75,15.5,-.7464,-.6655,5,5],[81.25,-66.5,9.75,16.5,-.7832,-.6218,5,5],[87.75,-76.25,11,15.75,-.8294,-.5586,5,5],[95.5,-86.25,12,18.75,-.8718,-.4898,5,5],[54.25,-79,9.5,13.75,.7542,.6566,6,5],[60,-88.5,10.5,16.5,.8026,.5966,8,5],[69,-98.75,11,13,.8654,.5011,5,5],[87,-11.25,18.5,14.5,-.3216,-.9469,5,4],[166,-59.5,12.5,17.75,-.2982,-.9545,5,5],[154,-88,18.75,16.25,.32,.9474,7,5],[181,-100,11.5,21.5,.385,.9229,8,5],[10.5,68,23,18.75,.9145,-.4045,7,4],[20,86.75,17.25,18.25,.9198,-.3924,5,5],[30,114.25,9.75,17.75,.9663,-.2573,5,5],[34.25,129.5,9,16.25,.9832,-.1827,8,5],[37.5,160,14.5,19,.9891,-.1469,5,5],[37,48.25,17,15.5,-.9173,.3983,8,4],[50.5,86.25,11.25,11.5,-.9326,.361,4,5],[55,96.75,10.25,13.25,-.9494,.3141,8,5],[60.5,111.5,9.75,15.75,-.9726,.2325,8,5],[-49.25,90,9.5,13.5,.9294,.3692,8,5],[-57,98.25,9.75,20.25,.8842,.4671,9,5],[-60,109.75,9.25,14.25,.8543,.5198,9,5],[-67.75,119.25,14.75,17.25,.8552,.5183,7,5],[-37.25,128.25,9,16.75,-.851,-.5251,5,5],[-103,39.5,10.5,13,.1091,.994,7,5],[-140.25,39.5,18,20.5,.2198,.9756,7,5],[-155.75,46.25,10.75,17.25,.3535,.9354,7,5],[-100.25,67.75,11.25,16.25,-.1069,-.9943,5,5],[-112.5,68.5,11.25,16.25,-.0492,-.9988,5,5],[-148.75,76.25,13.5,16.5,-.3709,-.9287,5,5],[-85.75,-80.5,10.75,13,.0751,.9972,5,5],[-132,-75,9.75,14,-.0036,1,6,5],[-162.5,-92.5,12.75,19,-.5643,.8256,7,5],[-175,-99.25,13.75,16.75,-.5273,.8497,7,5],[-185,-105.5,9,17.25,-.4933,.8699,6,5],[-195.75,-109.25,10.75,14.5,-.4087,.9127,7,5],[-56.5,-54,11,17,-.0707,-.9975,4,5],[-68.5,-54.25,11.75,14.75,-.0704,-.9975,5,5],[-81.75,-53.75,10.25,14,-.0743,-.9972,4,5],[-157,-54.25,14.75,13,.4369,-.8995,5,5],[-197.25,-75.25,26,18.75,.5007,-.8656,5,3],[-117.75,124.5,8.25,18.25,.7638,.6455,5,5],[-123.25,131,8.75,18.5,.7645,.6447,7,5],[-97.5,146.75,13,14,-.7646,-.6445,5,5],[157.5,149.5,9.5,14,.6595,-.7517,5,5],[166,159.5,15,17.5,.6973,-.7168,5,5],[169.25,118.75,11.5,21,-.6359,.7718,6,5],[179.75,125,11.5,25.25,-.6611,.7503,7,5],[-225.5,-146.75,29.5,22.5,-.8673,-.4978,5,3],[-194.25,-176.75,21.25,23.5,-.4847,-.8747,5,3],[-165,-195.25,46.25,17.5,-.4734,-.8808,5,3],[-132.75,-213.25,26,18,-.492,-.8706,5,3],[-259.25,-157.75,53.5,17,.8631,.5051,6,3],[-201.25,-214,29,19.25,.4569,.8895,7,3],[-177,-229.75,26,25,.4861,.8739,16,3],[52,-196,28,24,-.4742,-.8804,5,3],[221.75,-205.25,37.75,25.25,-.7245,.6893,6,3],[243.5,-174.75,28,27.5,-.9155,.4024,7,3],[211.75,-64.5,23.5,23.75,.8323,-.5543,5,3],[256,-61.25,26,18.25,-.8944,.4472,7,3],[214.25,128.25,26,19.75,.913,.4079,7,3],[261.75,96.5,43.5,23.75,-.9887,-.15,9,3],[249.75,137.5,35.75,23.25,-.921,-.3897,7,3],[200,202.75,26,19.75,-.8145,-.5801,5,3],[182,225.5,28.75,17.5,-.7716,-.6361,5,3],[152.75,254.25,39,24,-.4326,-.9016,5,3],[21,288.5,39.75,22.25,-.134,-.991,5,3],[-266.25,188,50.5,18.5,.7276,-.686,5,3],[-291.5,28.25,25.75,22.75,.9998,.0217,15,3],[-217.5,-49,41.5,22.75,-.968,-.251,8,3],[-7.5,-129,9.5,11,-.1407,.9901,7,5],[1,-127.75,7.5,11,-.1573,.9875,5,5],[48.5,-99.75,8,11,-.1578,-.9875,4,5],[45.75,-123.5,10,12.25,.1492,.9888,6,5],[57.5,-126.5,11.25,15.5,.0475,.9989,4,5],[70,-126,11.75,14.5,-.0198,.9998,6,5],[79.5,-125.5,6.75,14,-.0335,.9994,7,5],[-123.75,6.75,8.25,12,.9861,-.1663,7,5],[-123.5,17.5,6.5,12.25,.9886,.1503,4,5],[-125.25,25.75,8.25,11.5,.9486,.3165,5,5],[-100,21.75,13.75,11,-.987,-.1609,6,5],[-142.25,89.25,9.75,14.75,.8998,-.4364,5,5],[-137,98.75,10.25,14,.8687,-.4954,4,5],[-131.75,108,9,15,.8343,-.5513,5,5],[-115.25,85,11.75,12.75,-.8748,.4844,6,5],[-109.5,93.5,8.25,13.25,-.8333,.5529,6,5],[-102.5,102.25,12,15,-.8117,.5841,5,5],[-95.25,112.25,8.25,12.5,-.6684,.7438,7,5],[-88.25,118,6.75,11,-.4563,.8898,7,5],[-22.5,124,11.25,13.5,-.1291,-.9916,4,5],[-12.5,123,8.75,14,-.1382,-.9904,4,5],[-3.5,120.5,9.5,11.75,-.1545,-.988,4,5],[6.25,119.5,9.5,13,-.174,-.9848,4,5],[-21.25,98.5,8,12,.1322,.9912,7,5],[6.75,94.5,8,11.25,.1824,.9832,4,5],[-47.5,157.75,9,11.5,-.1378,-.9905,4,5],[-37.75,156.5,10.25,12,-.1445,-.9895,4,5],[-25.5,155,12,12.25,-.1243,-.9922,4,5],[20.75,158.75,10.75,20.5,.0922,-.9957,4,5],[18.25,128.5,12.25,14.25,-.0809,.9967,6,5],[-108.5,-86.5,9,15,.9199,.3921,5,5],[-101.75,-97.25,12,14,.7733,.6341,5,5],[-91.25,-105.5,9.5,13,.5123,.8588,5,5],[-80.5,-111.25,12,14.25,.3719,.9283,5,5],[62,82.25,10.25,10.5,-.3195,-.9476,4,5],[72.75,75.75,9.75,10.5,-.6797,-.7335,4,5],[81.5,68,8.5,15,-.8796,-.4757,4,5],[83.75,57.75,9,11.5,-.9434,-.3318,5,5],[87,48.75,9,12.5,-.9632,-.2689,3,5],[41,65.5,8.25,14.25,.102,.9948,5,5],[50.25,67,8,9.5,.1508,.9886,6,5],[58.75,65,6.5,9,.4955,.8686,5,5],[63,57,7,12.5,.8985,.4389,6,5],[66.5,49,7.25,11.75,.9525,.3047,5,5],[67.75,37.5,13.75,15.75,.9659,.2591,5,5],[95.5,-1.25,8,10.5,.9941,-.1082,5,5],[114.75,-17.25,9.75,12.25,-.9896,-.1441,4,5],[113,-7,8.5,10.5,-.9992,.039,4,5],[115.5,3.5,9.75,12.25,-.9817,.1904,6,5],[117.5,12.75,7.5,12.5,-.9695,.2452,4,5],[118.5,20.25,7.5,10.5,-.9678,.2518,6,5],[135.5,-85.5,7.75,15.25,-.858,.5136,5,5],[128.75,-91.75,7.75,10.5,-.7901,.613,6,5],[124.75,-101.75,7.25,18.75,-.6369,.771,4,5],[114.25,-106,9.5,14.75,-.4287,.9034,4,5],[103.75,-109.5,9,14,-.2993,.9542,4,5],[117.75,-74.5,10,11.5,.8592,-.5116,5,5],[112.5,-83,8.25,10,.7263,-.6874,3,5],[-3.75,-270,18,32,.9983,.0576,15,3],[-77,-224.75,18,14,-.9132,.4074,5,3],[-87.75,-271.5,18,32,-.9132,.4074,13,3],[114.25,-192.75,18,19,.7863,.6178,8,3],[163,-253,19,17,.7863,.6178,15,3],[39.25,233.75,19,27,.975,-.2224,6,3],[61.25,312.75,21,19,.975,-.2224,8,3],[77.25,208.25,10,9.75,-.975,.2224,7,5],[103,297.25,19,19,-.975,.2224,7,3],[-126.75,315.5,19,22,.9718,.236,7,3],[-53.5,213.75,21,22,-.9718,-.236,6,3],[-154.75,207.25,21,17,-.6186,-.7857,5,3],[-229.75,6.5,18,18,.0844,-.9964,5,3],[-53.75,77,6.75,18,.8823,-.4706,3,6],[75,153,10,8.25,-.1061,.9944,5,5],[88.25,153.5,6,8.25,.0631,.998,7,5],[132,90,6,8.25,.9994,-.0332,5,5],[131.5,78.25,9,8.25,.9983,-.059,6,5],[-21.5,-51.75,20,11.5,-.8626,.5059,6,4],[-69.5,-95.5,6.75,9.75,.9877,-.1565,4,5],[176,-63,7.75,17,-.3093,-.951,5,5],[194.25,-74,7.75,9.75,-.3882,-.9216,5,5],[82.25,-38.25,6.75,10.75,.3531,.9356,6,5],[59.5,123,9,8.5,-.9819,.1896,8,5],[60.75,134,6.75,7.5,-.9875,.1576,8,5],[61.75,140.75,6.75,7.5,-.9891,.1471,9,5],[-217,-118.25,26,14,-.3566,.9343,8,3],[-167.75,-59.75,6.75,14,.5303,-.8478,5,5],[201.5,151,18,17,-.7238,.69,7,3],[-232.75,-191.25,27,14,.6584,.7526,14,3],[-155,-240,18,21,.4927,.8702,16,3],[53,-235,32,15,.4232,.906,15,3],[247.75,-149,18,19,-.9647,.2634,8,3],[229.5,-10.25,18,19,.977,.2132,9,3],[226.5,9.75,18,14,.9571,.2899,7,3],[263.75,-35.75,20,17,-.9908,.1352,6,3],[225.5,100,18,17,.9779,.209,9,3],[19.25,253,18,19,.1574,.9875,12,3],[-1.75,254,19,21,.0209,.9998,6,3],[-252.5,-94,18,18,.9422,-.3351,7,3],[-41,-128,6,8.25,.1583,.9874,5,5],[-126.5,33.25,6,8.25,.9258,.3781,7,5],[-100.75,10.5,6,8.25,-.9988,.0481,7,5],[-83,145.25,7,12,.2737,-.9618,5,5],[-125,66.5,7,11,-.9101,.4144,5,5],[-123.5,73.5,6,8.25,-.9085,.4179,5,5],[14.75,115.5,8,8.25,-.1877,-.9822,4,5],[-46,135,6,8.25,.1434,.9897,4,5],[-1.25,130.5,6,8.25,-.0051,1,4,5],[10,-80.5,6.25,9,-.0563,.9984,5,5],[-78.75,-92,7,6.75,-.426,-.9047,4,5],[-143.75,-51.5,7,7.75,.9118,-.4106,4,5],[-140.5,-44,7,6.75,.9811,-.1935,3,5],[-127.25,-51.25,8,7.75,-.9426,.334,4,5],[98.5,6.25,6.25,6.75,.9816,-.191,5,5],[102.75,-66.75,18.25,15.25,.6868,.7268,7,5],[90,-54,14.75,11,.5636,.8261,7,5],[-9.25,72.5,17.75,10.5,-.9631,-.2692,6,5],[-73.25,67,14.75,13.5,-.433,-.9014,8,5],[-84.25,78.5,12.75,13,-.2789,-.9603,8,5],[-69.25,80.5,12.25,11.75,.8825,-.4703,7,5],[-75.75,93.25,11.25,15.5,.8689,.4949,6,5],[-66,-39,12,10.5,-.366,.9306,9,5],[52.75,-158,11.25,19.25,-.978,-.2087,7,5],[71.75,-155.5,12.25,14.25,.8606,.5093,8,5],[34,-153.25,18.75,13.25,-.983,-.1837,8,5],[87,-153,10.25,12.75,.8551,.5184,9,5],[49,-146.75,10.25,16.75,-.9868,-.162,8,5],[65,-141.5,14.25,11.75,-.0032,1,7,5],[123.5,-131.75,15.25,11.5,-.8503,-.5263,6,5],[132.25,-120.5,19,12.5,-.8606,-.5093,7,5],[143.25,-109.25,11.5,16.25,-.7574,.6529,9,5],[189,-58.5,12.25,16.75,-.37,-.929,8,5],[153.25,-50.5,14.25,11.25,-.4135,-.9105,8,5],[174.75,-46.75,18.75,11.25,-.2968,-.9549,6,5],[140,-41,14.25,10.75,-.671,-.7415,7,5],[159.25,-38.5,14.5,14.5,-.4135,-.9105,9,5],[178,-35.75,17.75,11,-.2907,-.9568,7,5],[129.25,-30.25,14.25,10,-.6782,-.7349,7,5],[144.25,-27.25,17,13.25,-.6886,-.7252,8,5],[162.25,-23,11.5,13.25,-.6207,-.7841,8,5],[177.25,-20.5,10.75,15.75,-.2955,-.9554,8,5],[150.25,-14.75,15.75,12,-.6868,-.7268,6,5],[129.5,-15.5,11.25,16.75,-.9893,-.1456,8,5],[165,-6.5,14,13.75,-.1327,.9912,7,5],[138,-3,10.75,12.25,-.9875,.1578,6,5],[162.5,6,17.25,10.25,-.1405,.9901,8,5],[139,9.25,12,12,-.9679,.2512,7,5],[182.5,8.25,18.5,11.25,.2747,.9615,8,5],[153,17.5,13.75,12.5,-.1614,.9869,6,5],[183.75,70,16.75,13.5,.4472,-.8944,5,5],[171,81,11.75,12.25,-.9986,.0527,7,5],[175.5,97,18.5,14.25,-.9999,.0105,7,5],[117,108,11.75,12.25,-.9203,-.3911,8,5],[146,165.75,17,11,-.7519,-.6593,8,5],[119.75,191,18.5,21.75,-.3098,-.9508,9,5],[81.25,192.5,11.5,13.5,-.7954,.606,7,5],[96.25,194,10.75,19,-.1382,-.9904,7,5],[-102,162,15.5,12.5,-.7518,-.6594,8,5],[-48,171,11.75,10.25,-.9884,-.1516,8,5],[-31,170.75,18.75,12.25,-.1434,-.9897,6,5],[29,176.75,13.75,12.25,.9919,-.1267,7,5],[36,189.5,12,15.5,.9933,-.1154,8,5],[-177,4,16,14,-.0723,-.9974,6,5],[-162,6,12.25,16,-.0957,-.9954,8,5],[-148,9.25,12.75,12,-.1726,-.985,8,5],[-186.5,18.5,18.5,12.75,-.0601,-.9982,8,5],[-168,21,16.25,12.25,-.0866,-.9962,9,5],[-150.25,23.5,15,12,.2961,.9551,8,5],[-190.5,33,14.5,11.25,.3644,.9312,9,5],[-173.5,35.75,13.75,11.75,.3879,.9217,8,5],[-170,47.5,15.5,11,.39,.9208,8,5],[-88.75,-142.75,16.5,19,.9353,-.3538,6,5],[-105.5,-139.5,18.75,11,.9353,-.3538,8,5],[-122.5,-134.5,17,20.25,.6343,.7731,9,5],[-141,-128.75,18.25,13.25,-.5664,.8242,7,5],[-155.75,-120.5,15.75,14.5,-.5453,.8382,7,5],[-114,-120,15,10.25,.6507,.7593,8,5],[-172.25,-114.75,19,10.75,-.5085,.8611,8,5],[-142,-110.25,17.25,15.5,-.5593,.829,7,5],[-177.5,-48.25,11.25,13.5,.5317,-.8469,8,5],[-165,-36.25,18.75,10.5,.0957,.9954,7,5],[-95.75,87.5,18.75,11,-.8299,.5579,6,5],[-168,90,15.25,14.25,-.3644,-.9312,7,5],[-155.5,99.75,11.5,15.25,.8927,-.4507,8,5],[-81.75,103.25,18.5,10.75,-.5039,.8638,8,5],[-170.5,107.75,15.5,16.25,-.3148,-.9492,7,5],[-147.75,111.5,14.25,15,.8451,-.5347,9,5],[-159.5,120.25,12.5,11.5,.8451,-.5347,7,5],[-144,126,12.25,16.75,.8206,-.5715,8,5],[-157.25,136,13,13.5,.661,.7504,8,5],[-138,138,17.25,10,.7421,.6703,8,5],[-35.5,-216.25,46.5,21.25,-.0859,-.9963,6,3],[-28,-195,17.25,30,.9983,.0576,7,3],[-51.25,-178.5,46.25,19.25,-.9155,.4022,8,3],[81.25,-206,17.25,27,-.133,-.9911,5,3],[198,-162,17.25,34.25,.8836,-.4682,7,3],[164.5,-145.5,34.5,18.25,-.7863,-.6178,7,3],[207.25,-140,22.75,26.75,.9637,-.2672,7,3],[201,-39,25.25,20.5,.8532,-.5216,8,3],[201,-9,23.5,33.5,.9642,.265,8,3],[197.25,100.75,28.25,23.75,.9555,.2949,6,3],[261,165,27.75,18.5,-.8989,-.4381,7,3],[235,172.75,38.75,19,-.8973,-.4414,7,3],[214.25,219.75,35.75,22.5,-.8201,-.5722,7,3],[126,279,18.75,35,-.1055,-.9944,7,3],[29.5,210.25,25.75,24.75,.9973,-.0739,12,3],[-47.5,291.5,25.5,23.25,.2231,-.9748,6,3],[-17,297,32.25,21,.0959,-.9954,6,3],[17.5,312.5,33.5,18,-.1089,-.994,7,3],[-48,315,19.75,32.75,-.9718,-.236,7,3],[-15.75,325,28,31.75,.0675,-.9977,8,3],[-140.75,225.5,26.75,19.5,-.7595,.6505,9,3],[-173.5,263.25,36.25,20.5,.7355,-.6775,7,3],[-201.5,276.5,37,18.25,-.6186,-.7857,7,3],[-144,285.5,28.25,18.75,.2169,-.9762,9,3],[-184.5,293,21.75,32,.6425,-.7663,7,3],[-155.5,309,33,29.5,.3203,-.9473,8,3],[-224.25,114.25,25.75,18.75,-.3768,-.9263,7,3],[-303.25,166.25,20.5,32,.9389,-.3443,8,3],[-299.75,189.5,19.75,25.25,.8758,-.4827,8,3],[-277,209,32.5,23.5,.6973,-.7168,8,3],[-252,21,26.5,17.5,-.9685,-.2489,7,3],[-327,12,17,33,.0844,-.9964,7,3],[-319,42.75,24.75,31.5,.9945,-.1049,13,3],[-271.75,-180.25,50,24.75,.8703,.4926,14,3],[-291.5,-144.25,28.5,23,.9285,.3714,8,3],[-282,-117,18.5,34.5,.8944,-.4472,7,3],[-303,-92.25,29.5,22.25,.7857,-.6186,6,3],[-273.75,-93.25,28.5,19.5,.9267,-.3757,9,3],[-280.5,-66.25,31.25,19.75,-.0844,.9964,7,3],[-139.5,-186.25,32.75,19.75,-.496,-.8683,6,3],[-164.5,-167,26.5,19.5,-.4447,-.8957,6,3],[-128.75,-161.75,28.75,28.5,.9132,-.4074,7,3],[-185.75,-152.5,22.5,26,-.5118,-.8591,8,3],[-154.75,-149.5,27.5,20,-.4447,-.8957,7,3],[-199.75,-129.75,36,17.75,-.3722,.9282,7,3],[-192,-285,19,30.5,.9132,-.4074,16,3],[-180,-267,21.75,33.75,.9132,-.4074,9,3],[-9.25,52,14,10.5,-.9604,-.2787,8,4],[54.25,49.5,10.75,9,.918,.3966,8,5],[-9,87.5,18.75,7.75,.1566,.9877,7,5],[-51,6,8.75,7.75,.3162,-.9487,5,5],[-90.25,32,14,7.5,.3441,.9389,7,5],[80,-143.5,11.75,11,.8699,.4932,6,5],[30,-136.5,13.75,8.75,-1,-.0061,7,5],[39,-136.5,11.75,8,-1,-.0061,8,5],[117,-120,10.25,12.25,-.8806,-.4739,9,5],[172.5,-116.75,14.75,8.75,.7907,.6122,7,5],[126,-.5,15.75,8.5,-.9808,.1948,7,5],[129.5,14.75,13,8.5,-.9673,.2537,7,5],[156,171,9.5,12,.6965,-.7175,7,5],[-90.25,170,13.25,9,.9914,.1306,7,5],[21.75,191.25,12,12.75,.9933,-.1154,8,5],[7.75,198,12,20.5,.053,-.9986,17,5],[-136,5.75,11.75,9.5,.9791,-.2034,9,5],[-188.75,45,15.75,11.25,.3644,.9312,8,5],[-129.5,-117.25,8.25,12.5,.7744,.6327,8,5],[-122.5,-87,9.25,10.75,.1898,.9818,9,5],[-147.25,149.5,10.5,9,.6304,.7763,8,5],[-15.25,-176,16.25,31.25,.9685,-.249,6,3],[-57.5,-297.25,33.25,15.25,-.0758,.9971,17,3],[-12.5,-287.5,14.5,19,.9983,.0576,8,3],[79.75,-181.75,15.75,22.5,.9714,.2375,9,3],[86.5,-281.25,13.75,29.5,-.9983,-.0576,17,3],[147.75,-264.25,19.75,19,.7863,.6178,9,3],[185.25,-132.25,16.5,24.5,.356,.9345,8,3],[264.75,-155.25,20.5,14.75,-.9637,.2672,6,3],[225,-45,20,13.25,.8856,-.4645,7,3],[283.25,-71.5,23.75,15.75,-.335,-.9422,16,3],[285,85,30,13,-.9971,-.0757,9,3],[280.25,112.25,22.5,16,-.9801,-.1987,7,3],[272.75,138.5,28.5,16.25,-.9308,-.3656,9,3],[249.5,187.25,21,15,-.8999,-.4362,8,3],[175.5,175.5,18.75,21,.7217,-.6922,6,3],[138.5,215,21.75,18.25,.4916,.8708,14,3],[190.5,245.75,29.5,19.5,-.7427,-.6696,8,3],[157.5,274.25,40.25,13.75,-.4204,-.9073,7,3],[-22.5,199.5,17,28.75,-1,0,9,3],[45,318,26.5,14.5,.975,-.2224,6,3],[12.25,331.5,24.25,16,-.0849,-.9964,7,3],[-79,333,15,28.75,-.9718,-.236,8,3],[-48.25,334.75,17.5,31,-.9718,-.236,7,3],[-311.5,-66,29,15.5,-.0844,.9964,9,3],[-254.25,-66.5,27.25,16,.9698,.2438,9,3],[-100,-162.25,22.5,14.75,.6536,-.7568,7,3],[3,52,9.25,8.25,.9363,-.3511,8,4],[72,-9,8.75,7,-.2567,-.9665,5,5],[-33.75,37.75,7.5,13.25,-.5088,-.8609,6,5],[-47.5,14.75,8.75,6.25,.5088,.8609,9,5],[134,-156.25,10.25,8.25,-.3511,-.9363,5,5],[153,-102,8,9,.2955,.9554,7,5],[136,-98.5,12,7,-.7574,.6529,7,5],[150,0,7.25,7,-.1643,.9864,6,5],[177.25,-.5,8.5,8,.2822,.9594,7,5],[167,17.25,11.25,9,-.1265,.992,7,5],[71,89.75,18.25,8,-.5743,-.8187,7,5],[135,174,7,7,-.5922,-.8058,8,5],[106,194,6.25,19.75,-.1869,-.9824,6,5],[-87.5,156,8.5,8,.9769,.2137,7,5],[39.25,175.5,14.25,7,.9911,-.1329,7,5],[-3,192,8,6.5,-.0094,-1,8,5],[-189,6.5,7,10.25,-.0601,-.9982,7,5],[-138,18,9,6.25,.9627,.2707,7,5],[-161.25,32.25,10.25,8,.3614,.9324,7,5],[-100.25,-127,12.5,5.75,.4797,.8775,6,5],[-159.5,-108.25,7.25,7.75,-.5609,.8279,8,5],[-150.75,-101,13.5,8,-.5664,.8242,8,5],[-143.25,-75.25,9.5,7.75,-.4129,.9108,7,5],[-183,-36.5,8,8.75,.067,.9978,8,5],[-156.25,87.75,7.5,8.25,-.39,-.9208,9,5],[-179.5,95,7,12.75,-.2855,-.9584,7,5],[-132.25,119.5,8,7.5,.8206,-.5715,7,5],[-168,126,5.75,9.5,.251,.968,8,5],[-.75,-233.5,18.75,13,-.2344,-.9721,5,3],[-114,-306,17.25,11,-.9132,.4074,6,3],[98.75,-178.5,18.5,13.25,.9833,.1821,6,3],[58,-279.75,15.5,25.5,-.9983,-.0576,15,3],[113,-281.5,20.25,11,-.265,.9642,14,3],[224.5,-27,11,18.25,.9992,-.0393,8,3],[195.25,125.75,11,16.75,-.6965,.7175,9,3],[234.25,204.25,11.25,21.75,-.749,-.6626,7,3],[122.75,305,13,14.75,-.975,.2224,8,3],[-123,240,16.75,12.25,.3361,.9418,8,3],[-316.75,148.75,12,19.5,-.3768,-.9263,5,3],[-237,27.5,17.25,11.75,-.9798,-.1999,7,3],[-240.75,51.25,29.75,12.25,-.8032,.5957,8,3],[-311,18.5,15,17.25,.0844,-.9964,13,3],[-212,-167,12.5,19.75,-.6762,-.7367,5,3],[-169.75,-130,16.25,14.5,-.519,.8548,8,3],[-167.25,-296,11,21.75,.9132,-.4074,6,3],[-163,-255,21.5,12,.4924,.8703,14,3],[-243,-234,18.25,12.25,.5371,.8435,8,3]],wallKinds:["wall","viaduct","pier","sluice","block","garden"],walls:[[-115.6,-324.8,14.8,14,-.1785,.9839,20,0],[-101.9,-322.3,14.8,14,-.1785,.9839,20,0],[-88.1,-319.8,14.8,14,-.1785,.9839,20,0],[-74.3,-317.3,14.8,14,-.1785,.9839,20,0],[-60.5,-314.8,14.8,14,-.1785,.9839,20,0],[-46.8,-312.3,14.8,14,-.1785,.9839,20,0],[-33.1,-309.4,14.8,14,-.2366,.9716,20,0],[-19.5,-306,14.8,14,-.243,.97,20,0],[-5.9,-302.6,14.8,14,-.243,.97,20,0],[5.6,-299.8,10.5,14,-.243,.97,20,0],[48.4,-296.3,14.8,14,.0088,1,20,0],[62.4,-296.4,14.8,14,.0088,1,20,0],[76.4,-296.5,14.8,14,.0088,1,20,0],[90.4,-296.6,14.8,14,.0088,1,20,0],[104.4,-296.8,14.8,14,.0088,1,20,0],[118.2,-295.7,14.5,14,-.161,.987,20,0],[131.4,-292,14.8,14,-.3741,.9274,20,0],[144.4,-286.8,14.8,14,-.3741,.9274,20,0],[157.4,-281.5,14.8,14,-.3741,.9274,20,0],[170.4,-276.3,14.8,14,-.3741,.9274,20,0],[179.5,-272.6,6.5,14,-.3741,.9274,20,0],[213.8,-245.7,14.8,14,-.7415,.671,20,0],[223.2,-235.3,14.8,14,-.7415,.671,20,0],[232.6,-225,14.8,14,-.7415,.671,20,0],[242,-214.6,14.8,14,-.7415,.671,20,0],[251.4,-204.2,14.8,14,-.7415,.671,20,0],[260.8,-193.8,14.8,14,-.7415,.671,20,0],[269.4,-182.9,14.7,14,-.8287,.5597,20,0],[276.5,-170.9,14.8,14,-.887,.4618,20,0],[283,-158.5,14.8,14,-.887,.4618,20,0],[289.4,-146.1,14.8,14,-.887,.4618,20,0],[303.7,-100.5,14.8,14,-.9997,.0251,20,0],[304.1,-86.5,14.8,14,-.9997,.0251,20,0],[304.4,-72.5,14.8,14,-.9997,.0251,20,0],[304.8,-58.5,14.8,14,-.9997,.0251,20,0],[304.4,-44.5,14.8,14,-.9973,-.0732,20,0],[303.3,-30.6,14.8,14,-.9962,-.0869,20,0],[302.1,-16.6,14.8,14,-.9962,-.0869,20,0],[300.9,-2.7,14.8,14,-.9962,-.0869,20,0],[299.8,10.3,12.8,14,-.9962,-.0869,20,0],[302.4,56.9,14.8,14,-.996,-.089,20,0],[301.2,70.8,14.8,14,-.996,-.089,20,0],[299.9,84.8,14.8,14,-.996,-.089,20,0],[298.7,98.7,14.8,14,-.996,-.089,20,0],[297.4,112.6,14.8,14,-.9958,-.0911,20,0],[294.4,126.2,14.8,14,-.9392,-.3435,20,0],[289.5,139.3,14.8,14,-.9392,-.3435,20,0],[284.7,152.5,14.8,14,-.9392,-.3435,20,0],[279.9,165.6,14.8,14,-.9392,-.3435,20,0],[274.6,178.5,14.7,14,-.907,-.421,20,0],[267.6,190.5,14.8,14,-.8114,-.5845,20,0],[259.4,201.8,14.8,14,-.8114,-.5845,20,0],[251.2,213.2,14.8,14,-.8114,-.5845,20,0],[243,224.6,14.8,14,-.8114,-.5845,20,0],[233.8,235,14.7,14,-.6808,-.7325,20,0],[223.4,244.2,14.8,14,-.6377,-.7703,20,0],[212.6,253.1,14.8,14,-.6377,-.7703,20,0],[201.8,262,14.8,14,-.6377,-.7703,20,0],[191.1,271.1,14.8,14,-.6536,-.7568,20,0],[180.6,280.3,14.8,14,-.6717,-.7408,20,0],[170.3,289.8,14.8,14,-.6717,-.7408,20,0],[159.9,299.2,14.8,14,-.6717,-.7408,20,0],[149.5,308.6,14.8,14,-.6717,-.7408,20,0],[137.7,315.4,14.7,14,-.3047,-.9524,20,0],[124.4,319.4,14.8,14,-.266,-.964,20,0],[110.9,323.1,14.8,14,-.266,-.964,20,0],[103.5,325.1,2,14,-.266,-.964,20,0],[66,334.2,14.8,14,-.276,-.9612,20,0],[52.6,338,14.8,14,-.276,-.9612,20,0],[39.1,341.9,14.8,14,-.276,-.9612,20,0],[25.7,345.8,14.8,14,-.276,-.9612,20,0],[12.2,349.6,14.8,14,-.276,-.9612,20,0],[-1.2,353.5,14.8,14,-.276,-.9612,20,0],[-14.8,355.8,14.5,14,-.0492,-.9988,20,0],[-28.7,355.4,14.8,14,.1063,-.9943,20,0],[-42.6,353.9,14.8,14,.1063,-.9943,20,0],[-56.5,352.4,14.8,14,.1063,-.9943,20,0],[-70.4,350.9,14.8,14,.1063,-.9943,20,0],[-84.3,349.4,14.8,14,.1063,-.9943,20,0],[-92.5,348.5,3.2,14,.1063,-.9943,20,0],[-131.5,339.4,14.8,14,.2416,-.9704,20,0],[-145.1,336,14.8,14,.2416,-.9704,20,0],[-158.7,332.7,14.8,14,.2416,-.9704,20,0],[-172.3,329.3,14.8,14,.2416,-.9704,20,0],[-185.9,325.9,14.8,14,.2416,-.9704,20,0],[-197.6,319.3,14.7,14,.7061,-.7081,20,0],[-207.3,309.3,14.8,14,.7295,-.684,20,0],[-216.9,299.1,14.8,14,.7295,-.684,20,0],[-226.4,288.9,14.8,14,.7295,-.684,20,0],[-236,278.7,14.8,14,.7295,-.684,20,0],[-242.1,272.2,4.5,14,.7295,-.684,20,0],[-271,240.9,14.8,14,.6143,-.7891,20,0],[-282,232.3,14.8,14,.6143,-.7891,20,0],[-293.1,223.7,14.8,14,.6143,-.7891,20,0],[-304.1,215.1,14.8,14,.6143,-.7891,20,0],[-315.1,206.5,14.8,14,.6143,-.7891,20,0],[-322.7,199,8.3,14,.8429,-.5381,20,0],[-326.2,189,14.8,14,.978,-.2086,20,0],[-329.1,175.3,14.8,14,.978,-.2086,20,0],[-332,161.6,14.8,14,.978,-.2086,20,0],[-334.2,151.3,7.9,14,.978,-.2086,20,0],[-347.1,109.4,14.8,14,.994,-.1097,20,0],[-348.6,95.4,14.8,14,.994,-.1097,20,0],[-350.2,81.5,14.8,14,.994,-.1097,20,0],[-351.7,67.6,14.8,14,.994,-.1097,20,0],[-352,53.7,14.7,14,.9977,.0672,20,0],[-350.4,39.9,14.8,14,.9869,.1611,20,0],[-348.1,26.1,14.8,14,.9869,.1611,20,0],[-345.9,12.3,14.8,14,.9869,.1611,20,0],[-343.6,-1.6,14.8,14,.9869,.1611,20,0],[-342.4,-9,2,14,.9869,.1611,20,0],[-338.2,-47.6,14.8,14,.9839,.1785,20,0],[-335.7,-61.3,14.8,14,.9839,.1785,20,0],[-333.2,-75.1,14.8,14,.9839,.1785,20,0],[-330.7,-88.9,14.8,14,.9839,.1785,20,0],[-327.3,-102.4,14.7,14,.9525,.3045,20,0],[-322.7,-115.6,14.8,14,.9341,.3569,20,0],[-317.7,-128.7,14.8,14,.9341,.3569,20,0],[-312.7,-141.8,14.8,14,.9341,.3569,20,0],[-307.7,-154.8,14.8,14,.9341,.3569,20,0],[-302.3,-167.7,14.8,14,.9064,.4224,20,0],[-295.7,-180,14.8,14,.8598,.5106,20,0],[-288.6,-192.1,14.8,14,.8598,.5106,20,0],[-281.5,-204.1,14.8,14,.8598,.5106,20,0],[-274.3,-216.1,14.8,14,.8598,.5106,20,0],[-267.1,-228.2,14.8,14,.8585,.5128,20,0],[-259.1,-239.6,14.8,14,.7715,.6363,20,0],[-250.2,-250.4,14.8,14,.7715,.6363,20,0],[-241.3,-261.2,14.8,14,.7715,.6363,20,0],[-232.4,-272,14.8,14,.7715,.6363,20,0],[-223.5,-282.8,14.8,14,.7715,.6363,20,0],[-214.6,-293.6,14.8,14,.7715,.6363,20,0],[-206.9,-300.9,8.4,14,.5142,.8577,20,0],[-196.8,-304.5,14.8,14,.2335,.9724,20,0],[-183.2,-307.8,14.8,14,.2335,.9724,20,0],[-169.6,-311.1,14.8,14,.2335,.9724,20,0],[-159.3,-313.5,8,14,.2335,.9724,20,0],[-194.6,-30.1,13.8,10,.9977,.0683,14,1],[-192.5,-43.1,13.8,10,.9694,.2455,14,1],[-187.3,-54.9,13.7,10,.83,.5578,14,1],[-178.6,-64.7,13.8,10,.6553,.7553,14,1],[-151.6,-84.2,13.2,10,.5554,.8316,14,1],[-140.9,-91,13.2,10,.5139,.8578,14,1],[-129.9,-97.3,13.2,10,.4824,.876,14,1],[-118.9,-103.4,13.2,10,.4839,.8751,14,1],[-108,-109.7,13.2,10,.5178,.8555,14,1],[-97.4,-116.6,13.2,10,.572,.8203,14,1],[-87.1,-124,13.2,10,.596,.803,14,1],[-76.9,-131.3,13.2,10,.5757,.8176,14,1],[-48.6,-147.6,13.4,10,.4304,.9026,14,1],[-36.9,-152.9,13.4,10,.3971,.9178,14,1],[-25.1,-157.7,13.4,10,.3549,.9349,14,1],[-13,-161.9,13.4,10,.3068,.9518,14,1],[-.7,-165.4,13.4,10,.2452,.9695,14,1],[34.4,-171,14.1,10,.0726,.9974,14,1],[47.9,-171.4,14.1,10,-.0052,1,14,1],[61.4,-170.8,14.1,10,-.0872,.9962,14,1],[74.7,-168.9,14.1,10,-.1927,.9813,14,1],[87.8,-165.6,14.1,10,-.3041,.9526,14,1],[100.4,-160.9,14.1,10,-.3874,.9219,14,1],[127,-146.1,14.3,10,-.572,.8203,14,1],[137.7,-137.6,14.3,10,-.6653,.7465,14,1],[147.3,-127.9,14.3,10,-.7573,.653,14,1],[155.6,-117.1,14.3,10,-.8276,.5614,14,1],[162.9,-105.6,14.3,10,-.8591,.5119,14,1],[169.8,-93.8,14.3,10,-.8689,.4949,14,1],[183.4,-71,2.4,10,-.8455,.5341,14,1],[15.9,179,12.9,12,-.1565,-.9877,17,0],[3.8,180.9,12.9,12,-.1591,-.9873,17,0],[-8.4,182.7,12.9,12,-.1269,-.9919,17,0],[-20.6,183.9,12.9,12,-.0752,-.9972,17,0],[-32.8,184.5,12.9,12,-.03,-.9996,17,0],[-45.1,184.7,12.9,12,.0059,-1,17,0],[-57.4,184.5,12.9,12,.0309,-.9995,17,0],[-90.1,183.7,12.7,12,.0119,-.9999,17,0],[-102.2,183.3,12.7,12,.054,-.9985,17,0],[-114.2,182,12.7,12,.1483,-.9889,17,0],[-125.9,179.1,12.7,12,.3321,-.9432,17,0],[-157.2,157.7,13.2,12,.7197,-.6943,17,0],[-165.6,148.2,13.2,12,.7794,-.6265,17,0],[-172.9,138,13.2,12,.8415,-.5403,17,0],[-179.1,127,13.2,12,.9042,-.427,17,0],[-183.9,115.3,13.2,12,.9427,-.3337,17,0],[-187.9,103.3,13.2,12,.9543,-.2987,17,0],[-191.7,91.3,13.2,12,.9537,-.3008,17,0],[-200.5,62.9,13.3,12,.9626,-.271,17,0],[-203.5,50.7,13.3,12,.9784,-.2068,17,0],[-205.4,38.2,13.3,12,.9955,-.0949,17,0],[-205.2,25.6,13.2,12,.9929,.1192,17,0],[-202.8,13.2,13.3,12,.9646,.2637,17,0],[-199.3,1,13.3,12,.9562,.2928,17,0],[-36.8,-235.1,13.5,3,.9863,-.1648,12,2],[-23.9,-248.9,13.5,3,.9863,-.1648,12,2],[101.3,-219.1,13.5,3,.9049,.4255,12,2],[119.7,-223.1,13.5,3,.9049,.4255,12,2],[51.1,181.1,13.5,3,.1154,.9933,12,2],[64.2,194.7,13.5,3,.1154,.9933,12,2],[-22.2,265,13.5,3,-.9831,-.1833,12,2],[-39.1,273.5,13.5,3,-.9831,-.1833,12,2],[-261.6,147.9,13.5,3,-.2905,-.9569,12,2],[-277,136.9,13.5,3,-.2905,-.9569,12,2],[-185.6,199.7,13.5,3,-.6505,-.7595,12,2],[-184.6,218.6,13.5,3,-.6505,-.7595,12,2],[-151.9,242,13.5,3,-.7506,-.6608,12,2],[-148.2,260.6,13.5,3,-.7506,-.6608,12,2],[107.5,237.6,13.5,3,-1,-.0018,12,2],[92.5,249.1,13.5,3,-1,-.0018,12,2],[90.9,36.8,13.5,3,.9321,.3622,12,2],[109,31.5,13.5,3,.9321,.3622,12,2],[107.7,-31.1,13.5,3,.7694,-.6388,12,2],[111.9,-49.5,13.5,3,.7694,-.6388,12,2],[-70.6,35.4,13.5,3,-.8844,.4667,12,2],[-78.4,52.5,13.5,3,-.8844,.4667,12,2],[-58.2,-16.2,13.5,3,-.9265,-.3763,12,2],[-76.4,-11.2,13.5,3,-.9265,-.3763,12,2],[-32.6,63.2,13.5,3,-.2759,.9612,12,2],[-25.7,80.7,13.5,3,-.2759,.9612,12,2],[-65.1,-163.7,13.5,3,-.4022,-.9155,12,2],[-81.6,-172.8,13.5,3,-.4022,-.9155,12,2],[-255.7,56.8,13.5,3,-.5557,-.8314,12,2],[-273.6,50.7,13.5,3,-.5557,-.8314,12,2],[-221.2,77.9,13.5,3,-.9263,.3768,12,2],[-230.8,94.2,13.5,3,-.9263,.3768,12,2],[-53.6,-113.6,13.5,3,-.0541,-.9985,12,2],[-65.9,-127.9,13.5,3,-.0541,-.9985,12,2],[-100.8,-71.9,13.5,3,-.9871,.16,12,2],[-113.8,-58.1,13.5,3,-.9871,.16,12,2],[-168.7,-22.9,13.5,3,-.9969,.0788,12,2],[-182.8,-10.2,13.5,3,-.9969,.0788,12,2],[-172.2,63.7,13.5,3,-.9392,.3435,12,2],[-182.3,79.6,13.5,3,-.9392,.3435,12,2],[-125.5,149.4,13.5,3,-.7022,.712,12,2],[-127.8,168.1,13.5,3,-.7022,.712,12,2],[-71,145.8,13.5,3,-.2539,.9672,12,2],[-63.7,163.2,13.5,3,-.2539,.9672,12,2],[132.6,-54,13.5,3,.8147,-.5799,12,2],[138.2,-72,13.5,3,.8147,-.5799,12,2],[105.1,-128,13.5,3,.5093,-.8606,12,2],[102.9,-146.8,13.5,3,.5093,-.8606,12,2],[17.6,-141.5,13.5,3,.1338,-.991,12,2],[8.2,-157.9,13.5,3,.1338,-.991,12,2],[-226.7,41,13.3,3,.158,.9874,8,3],[-214.2,39,13.3,3,.158,.9874,8,3],[-129.2,185.8,12.2,3,-.9916,.1293,9,3],[-127.7,197.3,12.2,3,-.9916,.1293,9,3],[-126.2,208.8,12.2,3,-.9916,.1293,9,3],[-124.7,220.3,12.2,3,-.9916,.1293,9,3],[-167.3,162.3,12.9,3,-.7071,-.7071,9,3],[-176,171,12.9,3,-.7071,-.7071,9,3],[-184.7,179.7,12.9,3,-.7071,-.7071,9,3],[57.5,-27.3,1,3,-.8969,.4423,8,4],[63.1,-9.8,3,3,-.9808,.1951,8,4],[46.7,42.9,2.5,3,-.7511,-.6601,8,4],[-14.6,59.6,3,3,.2857,-.9583,8,4],[-33.1,51,2,3,.5556,-.8315,8,4],[-59.8,2.2,7.5,3,.9993,-.0386,8,4],[-55.2,-23.1,9.5,3,.9267,.3758,8,4],[-15,-59.5,3,3,.3032,.9529,8,4],[-35,-75.7,12.2,.6,.076,.9971,3,5],[-23.4,-76.4,12.2,.6,.043,.9991,3,5],[-11.8,-76.6,12.2,.6,-.0057,1,3,5],[-.1,-76.3,12.2,.6,-.0394,.9992,3,5],[30.1,-74.3,8.6,.6,-.0921,.9957,3,5],[38.1,-73.6,8.6,.6,-.098,.9952,3,5],[-32.4,-68.6,11.5,.6,.0728,.9973,3,5],[-21.5,-69.2,11.5,.6,.0357,.9994,3,5],[-10.6,-69.4,11.5,.6,-.0097,1,3,5],[.2,-69.1,11.5,.6,-.0407,.9992,3,5],[27.7,-67.3,7.8,.6,-.0901,.9959,3,5],[35,-66.6,7.8,.6,-.0967,.9953,3,5],[-104.2,-75.8,5,.6,.947,.3212,3,5],[-69.1,-107.4,4,.6,.342,.9397,3,5],[-94.7,-80,12,.6,.9223,.3864,3,5],[-87.6,-90.5,8.9,.6,.648,.7617,3,5],[-67.6,-100.3,3,.6,.342,.9397,3,5],[-130.6,-38.8,12.8,.6,-.9921,-.1254,3,5],[-138.4,-35.5,10.5,.6,-.951,-.3092,3,5],[-80.4,-7.1,10.6,.6,-.8989,.4383,3,5],[-76,1.8,10.6,.6,-.8943,.4474,3,5],[-43.6,59.9,9.6,.6,-.8823,.4707,3,5],[-39.4,67.8,9.6,.6,-.8824,.4706,3,5],[-90.6,-10.7,9.5,.6,-.8978,.4403,3,5],[-70.8,26.8,10.5,.6,-.8504,.5261,3,5],[-59.3,46.7,5.5,.6,-.8782,.4783,3,5],[-41.7,79.6,7,.6,-.8815,.4722,3,5],[56.5,70.8,1,.6,.282,.9594,3,5],[65.4,65.2,3.5,.6,.7714,.6363,3,5],[47,79.7,8,.6,.1046,.9945,3,5],[83.1,39.1,6,.6,.9654,.2607,3,5],[110.3,-27.7,8,.6,-.9745,-.2243,3,5],[115,28.5,4.5,.6,-.9713,.2377,3,5],[101.7,-20.9,10.1,.6,-.9854,-.1704,3,5],[100.7,-11.5,10.1,.6,-.9991,-.0416,3,5],[104,14.4,10.6,.6,-.9713,.238,3,5],[106.4,24.1,10.6,.6,-.968,.251,3,5],[127.3,-69.8,5.5,.6,.8772,-.4801,3,5],[107.6,-92.4,11.6,.6,.4329,-.9014,3,5],[97.4,-96.3,11.6,.6,.2853,-.9584,3,5],[132.8,-74.7,6,.6,.8772,-.4801,3,5]],rampart:[{kind:"wall",h:20,thick:14,decks:3,pts:[[-124.5,-326.4],[-38.5,-310.8],[14.2,-297.6]],len:141.7},{kind:"wall",h:20,thick:14,decks:3,pts:[[39.4,-296.2],[119.3,-296.9],[184,-270.8]],len:149.7},{kind:"wall",h:20,thick:14,decks:3,pts:[[207.8,-252.4],[269.7,-184],[293.7,-137.9]],len:144.2},{kind:"wall",h:20,thick:14,decks:3,pts:[[303.5,-109.5],[305,-49.8],[298.8,21.3]],len:131.1},{kind:"wall",h:20,thick:14,decks:3,pts:[[303.2,47.9],[296.8,119.5],[274.2,181.3],[237.1,232.8],[190.6,271.3],[143.4,314.1],[101,325.8]],len:369.2},{kind:"wall",h:20,thick:14,decks:3,pts:[[74.7,331.7],[-13.4,357],[-95.7,348.2]],len:174.4},{kind:"wall",h:20,thick:14,decks:3,pts:[[-122.8,341.6],[-193.5,324],[-244.7,269.4]],len:147.7},{kind:"wall",h:20,thick:14,decks:3,pts:[[-260.7,248.9],[-323.9,199.7],[-335.8,143.9]],len:137.1},{kind:"wall",h:20,thick:14,decks:3,pts:[[-346.1,118.3],[-353,55.8],[-342,-11.6]],len:131.2},{kind:"wall",h:20,thick:14,decks:3,pts:[[-339.8,-38.7],[-328.7,-99.9],[-302.3,-169],[-263.7,-234],[-207.7,-301.9],[-151.9,-315.3]],len:357.2}],towers:[{house:2,name:"TK-01",duty:"battery",h:124.8},{house:3,name:"TK-01b",duty:"battery",h:96},{house:4,name:"TK-02",duty:"radar",h:131.2},{house:5,name:"TK-02b",duty:"radar",h:96},{house:6,name:"TK-03",duty:"shelter",h:108.8},{house:7,name:"TK-03b",duty:"shelter",h:76.8},{house:8,name:"TK-04",duty:"battery",h:112},{house:9,name:"TK-04b",duty:"battery",h:64},{house:10,name:"TK-05",duty:"power",h:96},{house:11,name:"TK-05b",duty:"power",h:96},{house:12,name:"TK-06",duty:"ammo",h:105.6},{house:13,name:"TK-06b",duty:"ammo",h:96},{house:14,name:"TK-07",duty:"battery",h:118.4},{house:15,name:"TK-07b",duty:"battery",h:96}],fields:[{pts:[[153,-64],[156,-64],[156,-62],[132,-46],[130,-41],[128,-41],[124,-35],[113,-27],[114,-34],[119,-37],[131,-50],[133,-50],[141,-58]],zone:12,gate:4,area:224},{pts:[[123,-70],[126,-68],[125,-64],[117,-59],[117,-57],[100,-42],[91,-37],[89,-38],[90,-41],[109,-55],[113,-60],[117,-59],[115,-64]],zone:12,gate:4,area:203},{pts:[[109,-165],[112,-164],[95,-139],[90,-127],[87,-127],[85,-131],[93,-142],[101,-158],[104,-157],[104,-160]],zone:23,gate:3,area:192},{pts:[[-110,152],[-107,156],[-113,161],[-113,163],[-129,179],[-133,178],[-135,181],[-141,183],[-141,180],[-125,169]],zone:17,gate:8,area:183},{pts:[[-161,73],[-159,73],[-158,78],[-164,78],[-179,84],[-181,87],[-187,89],[-190,87],[-194,89],[-202,88],[-201,86],[-188,84]],zone:20,gate:9,area:175},{pts:[[125,-157],[126,-151],[123,-144],[115,-134],[108,-119],[103,-119]],zone:12,gate:3,area:159},{pts:[[-167,54],[-165,54],[-164,58],[-168,60],[-186,67],[-205,71],[-205,69],[-200,66],[-174,58]],zone:39,gate:9,area:174},{pts:[[-125,139],[-122,140],[-122,143],[-140,161],[-147,166],[-152,167],[-152,165],[-147,162]],zone:20,gate:8,area:155},{pts:[[-168,245],[-154,259],[-146,264],[-140,265],[-145,272],[-170,250]],zone:36,gate:7,area:183},{pts:[[-266,123],[-262,123],[-261,125],[-257,142],[-252,154],[-252,164],[-253,155],[-256,156],[-258,153]],zone:37,gate:9,area:161},{pts:[[-280,43],[-278,44],[-278,47],[-270,61],[-261,70],[-261,72],[-265,75],[-279,56],[-279,53],[-281,53],[-284,48],[-284,46]],zone:40,gate:10,area:178},{pts:[[100,-240],[130,-226],[130,-222],[127,-221],[118,-227],[98,-234]],zone:24,gate:3,area:166},{pts:[[26,-175],[28,-173],[28,-166],[24,-149],[24,-135],[23,-131],[21,-131],[20,-147]],zone:11,gate:2,area:152},{pts:[[-183,-29],[-160,-29],[-159,-26],[-204,-23],[-198,-27]],zone:19,gate:10,area:168},{pts:[[-165,-10],[-159,-10],[-159,-5],[-170,-6],[-192,-3],[-203,-6]],zone:18,gate:10,area:162},{pts:[[-285,129],[-281,129],[-278,143],[-271,161],[-277,161],[-281,149],[-279,146],[-286,132]],zone:38,gate:9,area:146},{pts:[[91,-219],[106,-215],[122,-207],[122,-205],[121,-203],[118,-203],[113,-208],[110,-207],[91,-216]],zone:23,gate:3,area:134},{pts:[[-78,-31],[-48,-20],[-47,-17],[-50,-15],[-70,-24],[-76,-25],[-79,-27]],zone:6,gate:2,area:153},{pts:[[-265,34],[-261,36],[-255,47],[-252,49],[-245,60],[-246,62],[-248,62],[-257,52],[-263,42]],zone:39,gate:10,area:127},{pts:[[97,115],[100,115],[103,120],[103,136],[96,144],[91,144],[97,140],[101,132],[101,124],[97,118]],zone:14,gate:6,area:96},{pts:[[-18,59],[-13,61],[-19,83],[-21,83],[-21,90],[-26,91]],zone:4,gate:6,area:138},{pts:[[-155,231],[-132,251],[-138,250],[-145,246],[-154,237],[-156,234]],zone:35,gate:8,area:108},{pts:[[-49,274],[-15,279],[-15,281],[-16,284],[-28,283],[-30,281],[-48,278]],zone:34,gate:7,area:142},{pts:[[-19,-257],[-16,-257],[-15,-253],[-33,-249],[-49,-248],[-49,-252],[-21,-255]],zone:22,gate:2,area:143},{pts:[[-17,-237],[-13,-237],[-12,-232],[-40,-228],[-45,-228],[-46,-230],[-46,-232],[-42,-233],[-27,-234]],zone:21,gate:2,area:152},{pts:[[-90,-175],[-82,-170],[-74,-149],[-79,-149]],zone:43,gate:1,area:121},{pts:[[-45,254],[-15,259],[-13,260],[-13,264],[-43,259],[-46,258]],zone:33,gate:7,area:143},{pts:[[-67,-184],[-55,-159],[-58,-156],[-60,-156],[-69,-177]],zone:21,gate:2,area:120},{pts:[[-73,-145],[-68,-130],[-68,-110],[-72,-110],[-74,-137]],zone:19,gate:2,area:139},{pts:[[-95,-59],[-89,-59],[-89,-55],[-105,-54],[-106,-52],[-119,-50],[-121,-50],[-122,-53],[-120,-55]],zone:8,gate:10,area:136},{pts:[[64,171],[68,171],[69,173],[68,185],[70,185],[72,202],[66,196]],zone:15,gate:6,area:122},{pts:[[44,172],[48,172],[49,178],[51,199],[49,200],[48,204],[46,200],[47,195]],zone:17,gate:6,area:114},{pts:[[83,251],[117,251],[117,256],[112,256],[112,254],[106,256],[84,256]],zone:32,gate:6,area:160},{pts:[[-58,-151],[-52,-146],[-51,-138],[-48,-138],[-47,-124],[-52,-123],[-54,-141]],zone:10,gate:2,area:109},{pts:[[86,37],[109,45],[109,50],[101,46],[97,47],[96,44],[85,42]],zone:15,gate:5,area:101},{pts:[[9,-178],[10,-173],[4,-149],[1,-157],[2,-166],[5,-168],[6,-174]],zone:21,gate:2,area:107},{pts:[[-79,-10],[-56,-1],[-57,4],[-61,3],[-63,-1],[-68,0],[-75,-3]],zone:6,gate:10,area:99},{pts:[[-74,29],[-71,30],[-72,34],[-85,41],[-91,43],[-95,42],[-95,40],[-89,37],[-80,35],[-80,32]],zone:7,gate:10,area:103},{pts:[[-76,142],[-72,143],[-72,145],[-76,154],[-78,169],[-81,169],[-83,168],[-83,163]],zone:17,gate:7,area:124},{pts:[[83,231],[117,231],[117,235],[83,235]],zone:31,gate:6,area:136},{pts:[[-63,46],[-61,48],[-62,51],[-80,60],[-80,55]],zone:5,gate:8,area:87},{pts:[[-31,46],[-31,51],[-37,68],[-39,59],[-37,52],[-32,50]],zone:5,gate:8,area:72},{pts:[[-59,154],[-55,154],[-55,158],[-59,174],[-62,174],[-63,170]],zone:17,gate:7,area:86},{pts:[[-108,-78],[-106,-77],[-110,-72],[-125,-70],[-125,-75]],zone:19,gate:10,area:87}],yards:[[[-338,4],[-337,12],[-339,30],[-336,55],[-340,55],[-340,101],[-308,101],[-308,56],[-305,56],[-305,86],[-279,86],[-279,56],[-266,75],[-260,72],[-251,82],[-335,117],[-339,116],[-346,53]],[[34,-195],[44,-176],[68,-188],[65,-175],[105,-166],[109,-183],[115,-179],[113,-176],[114,-167],[109,-165],[104,-160],[104,-157],[101,-158],[93,-142],[85,-131],[84,-136],[87,-142],[92,-144],[98,-155],[85,-163],[83,-163],[82,-160],[79,-160],[69,-167],[66,-163],[45,-168],[43,-168],[42,-163],[30,-166],[27,-165],[27,-175],[33,-182]],[[-11,-196],[7,-195],[7,-182],[9,-177],[6,-174],[5,-168],[2,-166],[2,-158],[0,-159],[-43,-143],[-44,-140],[-41,-134],[-47,-133],[-47,-124],[-48,-138],[-51,-138],[-52,-146],[-58,-151],[-59,-156],[-55,-158],[-53,-152],[-50,-151],[-31,-160],[-41,-185],[-27,-184],[-35,-182],[-30,-162],[4,-170],[0,-189],[-3,-190],[-11,-188]],[[-204,87],[-199,89],[-190,87],[-187,89],[-178,118],[-177,120],[-174,120],[-171,134],[-168,133],[-169,136],[-158,148],[-153,143],[-149,142],[-157,149],[-149,159],[-138,151],[-138,148],[-128,137],[-125,137],[-124,139],[-147,162],[-149,162],[-152,167],[-162,169],[-172,159],[-186,139],[-196,116]],[[165,183],[174,192],[177,189],[178,191],[161,214],[147,227],[139,231],[123,235],[117,235],[117,231],[83,231],[83,235],[79,235],[75,216],[81,214],[82,229],[126,229],[127,220],[132,231],[134,231],[135,229],[155,219],[147,203],[165,203]],[[142,-157],[153,-149],[144,-138],[152,-130],[162,-124],[172,-137],[175,-132],[176,-126],[173,-128],[162,-114],[170,-107],[176,-93],[176,-91],[170,-89],[168,-85],[165,-89],[162,-101],[159,-101],[157,-110],[150,-116],[150,-118],[147,-121],[144,-121],[139,-116],[145,-127],[136,-131],[134,-133],[134,-137],[123,-143],[126,-156],[129,-148],[131,-148],[143,-153]],[[-76,-137],[-73,-137],[-72,-113],[-76,-123],[-87,-119],[-94,-113],[-101,-110],[-100,-107],[-104,-109],[-112,-100],[-112,-95],[-115,-96],[-116,-92],[-117,-95],[-128,-94],[-130,-93],[-129,-84],[-139,-84],[-139,-80],[-147,-83],[-151,-75],[-155,-77],[-158,-85],[-152,-94],[-147,-91],[-143,-98],[-138,-96],[-132,-107],[-130,-109],[-126,-108],[-122,-114],[-116,-108],[-104,-120],[-91,-126],[-92,-131]],[[275,-28],[296,-28],[292,20],[290,20],[290,22],[244,29],[255,-8],[256,-23],[260,-23],[260,19],[288,19],[288,-27]],[[-55,155],[-54,166],[-56,178],[-45,180],[-42,180],[-41,178],[-41,180],[-35,180],[-21,178],[-18,175],[-17,178],[-11,182],[0,183],[8,179],[12,173],[12,170],[15,170],[20,171],[22,183],[13,184],[13,186],[0,185],[0,187],[-9,187],[-9,189],[-39,189],[-39,204],[-59,200],[-61,199],[-61,194],[-63,192],[-61,188],[-63,173],[-59,174]],[[78,-273],[79,-245],[127,-245],[121,-236],[143,-218],[145,-218],[144,-215],[140,-214],[129,-220],[131,-224],[130,-226],[101,-240],[98,-234],[90,-236],[73,-235],[67,-247],[78,-247]],[[-205,-7],[-199,-4],[-187,-3],[-187,-1],[-195,0],[-194,11],[-198,11],[-197,28],[-202,29],[-198,38],[-198,41],[-201,42],[-196,55],[-179,50],[-176,58],[-200,66],[-208,72],[-210,71],[-212,65],[-216,47],[-216,19],[-220,18],[-220,16],[-218,-1],[-212,-1]],[[-39,210],[-34,210],[-34,245],[-13,245],[-13,260],[-42,254],[-45,254],[-46,258],[-48,258],[-73,251],[-67,223],[-61,225],[-61,249],[-36,249],[-36,225],[-43,225]],[[-115,164],[-103,175],[-97,169],[-98,178],[-92,179],[-85,179],[-84,169],[-78,169],[-79,175],[-83,179],[-83,189],[-87,194],[-90,211],[-107,207],[-102,206],[-101,194],[-124,192],[-141,185],[-141,183],[-135,181],[-133,178],[-129,179]],[[-180,-75],[-171,-64],[-175,-57],[-180,-59],[-188,-47],[-188,-44],[-186,-43],[-189,-43],[-189,-30],[-177,-30],[-176,-37],[-176,-29],[-194,-28],[-207,-23],[-210,-25],[-210,-27],[-200,-63],[-190,-58]],[[223,66],[228,71],[237,70],[236,88],[234,91],[217,87],[213,109],[230,112],[229,118],[209,110],[215,89],[206,87],[226,83]],[[-213,-286],[-211,-286],[-204,-268],[-200,-267],[-198,-261],[-201,-263],[-201,-265],[-205,-264],[-233,-240],[-237,-246],[-240,-246],[-250,-239],[-236,-258],[-227,-267],[-227,-269],[-218,-278],[-218,-280],[-213,-284]],[[-199,288],[-198,290],[-206,299],[-187,315],[-172,299],[-178,319],[-168,323],[-190,318],[-203,305],[-209,296]],[[-189,156],[-171,177],[-183,187],[-190,190],[-202,202],[-206,203],[-219,194],[-213,194],[-205,191],[-194,181],[-189,170]],[[-329,143],[-327,144],[-321,158],[-324,163],[-315,184],[-318,188],[-316,189],[-309,203],[-319,194]],[[231,151],[232,154],[215,186],[227,192],[227,194],[220,200],[216,195],[207,189],[214,187],[216,184],[216,181]],[[-244,-86],[-241,-86],[-240,-82],[-241,-62],[-251,-32],[-252,-30],[-255,-30],[-253,-50],[-248,-49],[-241,-76],[-242,-80],[-250,-81],[-252,-83]],[[-59,-36],[-51,-23],[-34,-32],[-39,-26],[-44,-13],[-48,-15],[-48,-20],[-78,-31],[-77,-35],[-74,-35],[-61,-29]],[[-72,-267],[-71,-255],[-31,-254],[-49,-252],[-49,-248],[-61,-248],[-94,-256]],[[172,277],[173,278],[141,308],[133,310],[131,298],[139,297],[138,286],[141,291],[144,291]],[[-149,194],[-126,204],[-111,206],[-116,228],[-118,230],[-124,232],[-122,229],[-136,214],[-136,212],[-139,210],[-139,206]],[[172,-210],[195,-193],[207,-179],[198,-174],[198,-186],[194,-189],[190,-189],[192,-192],[171,-207]],[[40,-289],[44,-289],[44,-247],[55,-246],[36,-238],[38,-281]],[[-309,-133],[-293,-128],[-290,-125],[-304,-119],[-301,-112],[-306,-112],[-309,-108],[-321,-100]],[[116,-66],[117,-65],[115,-62],[118,-58],[113,-60],[109,-55],[90,-41],[90,-37],[88,-37],[86,-43],[102,-52]],[[-266,116],[-263,117],[-254,142],[-244,139],[-250,146],[-252,154],[-257,142],[-261,125],[-262,123],[-267,124],[-268,117]],[[-256,-233],[-251,-227],[-250,-223],[-246,-222],[-261,-210],[-255,-202],[-270,-210]],[[112,-290],[119,-290],[137,-283],[144,-280],[144,-277],[133,-265],[133,-275],[124,-275],[127,-286]],[[219,-156],[223,-147],[231,-115],[229,-113],[226,-113],[221,-128],[221,-130],[226,-132]],[[228,-59],[231,-57],[239,-40],[241,-30],[240,-19],[236,-20],[235,-35],[233,-35],[237,-37],[238,-40],[234,-45]],[[76,93],[75,98],[86,102],[84,108],[76,109],[71,112],[69,103],[52,106],[68,100]],[[-158,261],[-146,272],[-141,266],[-126,266],[-128,276],[-132,277],[-153,272],[-151,269],[-158,263]],[[272,-164],[287,-137],[287,-135],[285,-135],[286,-133],[277,-130],[275,-130],[271,-141],[272,-145],[277,-146]],[[-248,56],[-238,69],[-234,68],[-225,61],[-222,71],[-236,76],[-237,73],[-247,64],[-245,60]],[[91,-216],[110,-208],[110,-205],[99,-193],[99,-190],[86,-190],[94,-192]],[[-32,342],[-7,344],[-1,344],[1,342],[12,343],[-12,350],[-19,350],[-33,348]],[[-109,-297],[-107,-297],[-107,-285],[-86,-284],[-107,-275],[-107,-278],[-115,-293]],[[-266,-128],[-263,-128],[-262,-124],[-254,-122],[-249,-109],[-250,-106],[-265,-102],[-268,-112],[-260,-115],[-260,-117]],[[-166,215],[-163,216],[-160,222],[-144,240],[-154,231],[-156,233],[-158,232],[-158,230],[-168,219],[-168,216]],[[233,215],[237,216],[239,219],[227,233],[225,233],[215,242]],[[-228,-98],[-206,-90],[-216,-74],[-215,-72],[-224,-74],[-224,-82]],[[-209,120],[-206,120],[-200,137],[-213,130],[-231,131],[-231,129]],[[-190,224],[-188,224],[-184,230],[-182,228],[-178,230],[-172,240],[-168,243],[-169,248],[-171,248],[-179,240]],[[153,-276],[180,-265],[180,-261],[176,-257]],[[192,-120],[198,-102],[194,-101],[190,-97],[184,-114],[177,-113],[180,-116],[184,-116]],[[293,-109],[297,-108],[297,-76],[286,-105],[287,-107]],[[185,15],[188,17],[191,35],[191,38],[186,40],[185,34],[187,23],[174,22],[175,18]],[[-215,95],[-213,101],[-216,98],[-235,107],[-241,107]],[[-230,30],[-226,57],[-240,39],[-231,39]],[[184,131],[186,131],[192,138],[198,134],[199,139],[189,148],[187,148],[178,139]],[[-110,-317],[-76,-310],[-108,-310]],[[-71,-234],[-46,-232],[-45,-228],[-62,-227],[-62,-220],[-66,-221]],[[109,113],[119,117],[118,123],[117,126],[115,126],[108,122],[104,129],[103,120],[100,116],[107,118]],[[-267,224],[-263,226],[-260,232],[-252,240],[-254,243],[-255,241],[-258,243],[-261,239],[-272,232],[-271,228]],[[-38,-303],[-14,-297],[-24,-297],[-24,-289],[-39,-289]],[[-323,-95],[-321,-95],[-307,-75],[-326,-77]],[[180,-177],[184,-172],[191,-170],[176,-163],[177,-161],[175,-161],[170,-166]],[[203,-247],[215,-235],[215,-233],[218,-231],[217,-229],[199,-242],[199,-245]],[[254,-190],[264,-181],[269,-169],[263,-168]],[[-205,-158],[-193,-139],[-210,-145]],[[-118,-232],[-115,-232],[-115,-229],[-108,-216],[-114,-212],[-124,-227]],[[-93,-180],[-84,-161],[-101,-175]],[[292,47],[294,47],[294,49],[296,48],[294,69],[286,68],[283,50]],[[-77,-213],[-75,-213],[-75,-208],[-72,-204],[-60,-204],[-60,-202],[-72,-197],[-78,-210]],[[-106,-53],[-105,-48],[-108,-34],[-111,-34],[-112,-50],[-120,-50]],[[-21,-260],[5,-258],[-15,-253],[-16,-257],[-21,-256]],[[67,-217],[69,-217],[70,-214],[72,-194],[61,-212],[61,-214]],[[-243,-137],[-229,-130],[-233,-118],[-237,-119],[-240,-130],[-242,-134],[-244,-134]],[[-14,-137],[-15,-126],[-36,-126],[-35,-129]],[[-301,43],[-280,43],[-284,46],[-281,53],[-300,53]],[[-6,148],[14,149],[13,162],[8,153]],[[-141,324],[-119,329],[-120,333],[-126,334],[-143,330]],[[262,-77],[265,-77],[266,-72],[269,-72],[272,-63],[272,-55],[261,-75]],[[-282,147],[-280,149],[-277,161],[-284,167],[-289,150]],[[-329,-58],[-324,-57],[-326,-36],[-333,-38]],[[45,196],[49,216],[49,220],[46,221],[44,218],[43,205],[43,197]],[[122,250],[128,250],[131,259],[113,261],[112,256],[117,256],[117,251]],[[-104,258],[-102,258],[-104,269],[-121,266]],[[110,307],[114,307],[115,315],[100,319],[100,317],[98,317],[97,310]],[[-1,-294],[12,-291],[12,-280],[-1,-281]],[[27,322],[37,322],[39,335],[27,338]],[[-219,-211],[-212,-200],[-214,-196],[-217,-196],[-218,-199],[-225,-205]],[[-179,-254],[-176,-253],[-174,-248],[-182,-243],[-185,-243],[-189,-249]],[[-115,-82],[-106,-78],[-125,-75],[-125,-79],[-117,-80]],[[178,257],[187,265],[181,271],[175,260]],[[218,19],[229,22],[227,32],[220,33]],[[130,23],[130,34],[126,31],[120,31],[120,28],[117,28],[117,26]],[[53,242],[55,242],[57,255],[49,256],[49,248],[46,244]],[[-155,-308],[-151,-308],[-151,-306],[-149,-307],[-146,-300],[-154,-297],[-158,-306]],[[18,226],[22,226],[25,241],[18,241]],[[-15,279],[-2,280],[-1,286],[-16,285]]],outline:[[-150.3,-308.5],[-125.7,-319.5],[-40,-304],[12.5,-290.8],[39.5,-289.2],[118,-290],[181.4,-264.3],[202.6,-247.7],[264,-180],[287.5,-134.7],[296.5,-109.3],[298,-50],[291.8,20.7],[296.2,47.3],[290,118],[268,178],[232,228],[186,266],[140,308],[99.2,319],[72.8,325],[-14,350],[-94.9,341.2],[-121.1,334.8],[-190,318],[-239.6,264.6],[-256.4,243.4],[-318,196],[-328.9,142.5],[-339.1,117.5],[-346,56],[-335.1,-10.5],[-332.9,-37.5],[-322,-98],[-296,-166],[-258,-230],[-204,-296]],gates:[{x:-138,z:-314,d:[-.4074,-.9132],half:9.5,side:"N",name:"northwest",road:"nw-out",line:0,no:1,back:10,door:{w:27,h:18}},{x:26,z:-290,d:[.0576,-.9983],half:9.5,side:"N",name:"north",road:"n-out",line:0,no:2,back:18,door:{w:27,h:18}},{x:192,z:-256,d:[.6178,-.7863],half:9.5,side:"N",name:"northeast",road:"ne-out",line:0,no:3,back:17,door:{w:27,h:18}},{x:292,z:-122,d:[.9422,-.335],half:9.5,side:"E",name:"track road",road:"ene-out",line:0,no:4,back:16,door:{w:27,h:18}},{x:294,z:34,d:[.9864,-.1644],half:9.5,side:"E",name:"east",road:"ese-out",line:0,no:5,back:24,door:{w:27,h:18}},{x:86,z:322,d:[.2224,.975],half:9.5,side:"S",name:"south",road:"sse-out",line:0,no:6,back:23,door:{w:27,h:18}},{x:-108,z:338,d:[-.236,.9718],half:9.5,side:"S",name:"southwest",road:"ssw-out",line:0,no:7,back:15,door:{w:27,h:18}},{x:-248,z:254,d:[-.7857,.6186],half:9.5,side:"S",name:"moat road",road:"sw-out",line:0,no:8,back:14,door:{w:27,h:18}},{x:-334,z:130,d:[-.9263,.3768],half:9.5,side:"W",name:"lower west",road:"wsw-out",line:0,no:9,back:13,door:{w:27,h:18}},{x:-334,z:-24,d:[-.9964,-.0844],half:9.5,side:"W",name:"west",road:"w-out",line:0,no:10,back:12,door:{w:27,h:18}},{x:-62.7,z:-140.5,d:[-.2633,-.9647],half:4.4,side:null,name:"middle 1",road:"nw",line:1,no:1,back:19,door:{w:16.8,h:16,kind:"viaduct"}},{x:-165.7,z:-74.8,d:[-.829,-.5593],half:4.4,side:null,name:"middle 2",road:"wnw",line:1,no:2,back:19,door:{w:16.8,h:16,kind:"viaduct"}},{x:-195.7,z:-15.3,d:[-.9983,.0585],half:4.4,side:null,name:"middle 3",road:"w",line:1,no:3,back:20,door:{w:16.8,h:16,kind:"viaduct"}},{x:-196.4,z:77.4,d:[-.9694,.2454],half:4.4,side:null,name:"middle 4",road:"wsw",line:1,no:4,back:21,door:{w:16.8,h:16,kind:"wall"}},{x:-142,z:171.5,d:[-.8115,.5843],half:4.4,side:null,name:"middle 5",road:"swout",line:1,no:5,back:22,door:{w:16.8,h:16,kind:"wall"}},{x:-72.2,z:184.1,d:[-.1094,.994],half:4.4,side:null,name:"middle 6",road:"ssw",line:1,no:6,back:22,door:{w:16.8,h:16,kind:"wall"}},{x:177.9,z:-80,d:[.9385,-.3452],half:4.4,side:null,name:"middle 7",road:"ene",line:1,no:7,back:25,door:{w:16.8,h:16,kind:"viaduct"}},{x:114.6,z:-154.4,d:[.5419,-.8405],half:4.4,side:null,name:"middle 8",road:"ne",line:1,no:8,back:26,door:{w:16.8,h:16,kind:"viaduct"}},{x:16.7,z:-169.3,d:[.2125,-.9772],half:4.4,side:null,name:"middle 9",road:"n",line:1,no:9,back:27,door:{w:16.8,h:16,kind:"viaduct"}},{x:-35.8,z:-49.7,d:[-.5222,-.8529],half:4.4,side:null,name:"inner 1",road:"nw",line:2,no:1,back:-1,door:{w:16.8,h:9,kind:"block"}},{x:-59.2,z:-10.5,d:[-.9294,-.369],half:4.4,side:null,name:"inner 2",road:"w",line:2,no:2,back:-1,door:{w:16.8,h:9,kind:"block"}},{x:-52.5,z:30.1,d:[-.8372,.5469],half:4.4,side:null,name:"inner 3",road:"wsw",line:2,no:3,back:-1,door:{w:16.8,h:9,kind:"block"}},{x:-24.8,z:56,d:[-.2663,.9639],half:4.4,side:null,name:"inner 4",road:"ssw",line:2,no:4,back:-1,door:{w:16.8,h:9,kind:"block"}},{x:24.5,z:57.9,d:[.4051,.9143],half:4.4,side:null,name:"inner 5",road:"sse",line:2,no:5,back:-1,door:{w:16.8,h:9,kind:"block"}},{x:62,z:16.9,d:[.903,.4296],half:4.4,side:null,name:"inner 6",road:"ese",line:2,no:6,back:-1,door:{w:16.8,h:9,kind:"block"}},{x:60.9,z:-19.3,d:[.966,-.2584],half:4.4,side:null,name:"inner 7",road:"ene",line:2,no:7,back:-1,door:{w:16.8,h:9,kind:"block"}},{x:42.6,z:-47.1,d:[.6997,-.7144],half:4.4,side:null,name:"inner 8",road:"ne",line:2,no:8,back:-1,door:{w:16.8,h:9,kind:"block"}},{x:13.8,z:-60.8,d:[.3129,-.9498],half:4.4,side:null,name:"inner 9",road:"n",line:2,no:9,back:-1,door:{w:16.8,h:9,kind:"block"}}],mid:[[-97.3,-222.7],[20.2,-190.2],[130.2,-177.4],[197.9,-88.3],[195.4,50.4],[63.8,224.5],[-84.4,240.8],[-169.4,192.1],[-241.4,92.3],[-234.4,-15.6],[-34,-46.7],[-69.4,-68.3],[-96.8,-24.1],[-100.4,52.6],[-63.6,137.8],[-35.8,92.3],[93.2,-29.6],[63.4,-68.8],[17.1,-71.2],[-11.4,-17],[-19.5,-3],[-16.9,10.2],[-7.8,19.1],[9.6,19.8],[21.8,4.8],[21.5,-6.6],[15.8,-16.3],[5.3,-19.9]],lanes:[[[-138,-314],[-133.9,-304.9],[-129.9,-295.7],[-125.8,-286.6],[-121.7,-277.5],[-117.6,-268.3],[-113.6,-259.2],[-109.5,-250.1],[-105.4,-240.9],[-101.3,-231.8],[-97.3,-222.7],[-93.2,-213.5]],[[26,-290],[25.4,-280],[24.8,-270],[24.3,-260],[23.7,-250.1],[23.1,-240.1],[22.5,-230.1],[22,-220.1],[21.4,-210.1],[20.8,-200.1],[20.2,-190.2],[19,-180.3]],[[192,-256],[185.8,-248.1],[179.6,-240.3],[173.5,-232.4],[167.3,-224.5],[161.1,-216.7],[154.9,-208.8],[148.8,-201],[142.6,-193.1],[136.4,-185.2],[130.2,-177.4],[124.3,-169.3]],[[292,-122],[282.6,-118.6],[273.2,-115.3],[263.7,-111.9],[254.3,-108.6],[244.9,-105.2],[235.5,-101.9],[226,-98.5],[216.6,-95.2],[207.2,-91.8],[197.9,-88.3],[188.7,-84.4]],[[294,34],[284.1,35.6],[274.3,37.3],[264.4,38.9],[254.5,40.6],[244.7,42.2],[234.8,43.9],[225,45.5],[215.1,47.2],[205.2,48.8],[195.4,50.4],[185.5,50.2]],[[86,322],[83.8,312.3],[81.6,302.5],[79.3,292.8],[77.1,283],[74.9,273.3],[72.7,263.5],[70.4,253.8],[68.2,244],[66,234.3],[63.8,224.5],[61.5,214.8]],[[-108,338],[-105.6,328.3],[-103.3,318.6],[-100.9,308.8],[-98.6,299.1],[-96.2,289.4],[-93.8,279.7],[-91.5,270],[-89.1,260.3],[-86.8,250.5],[-84.4,240.8],[-82,231.1]],[[-248,254],[-240.1,247.8],[-232.3,241.6],[-224.4,235.4],[-216.6,229.3],[-208.7,223.1],[-200.9,216.9],[-193,210.7],[-185.1,204.5],[-177.3,198.3],[-169.4,192.1],[-161.6,186]],[[-334,130],[-324.7,126.2],[-315.5,122.5],[-306.2,118.7],[-296.9,114.9],[-287.7,111.2],[-278.4,107.4],[-269.2,103.6],[-259.9,99.9],[-250.6,96.1],[-241.4,92.3],[-232.1,88.6]],[[-334,-24],[-324,-23.2],[-314.1,-22.3],[-304.1,-21.5],[-294.1,-20.6],[-284.2,-19.8],[-274.2,-18.9],[-264.3,-18.1],[-254.3,-17.2],[-244.3,-16.4],[-234.4,-15.6],[-224.4,-14.7]],[[-62.7,-140.5],[-60.7,-130.7],[-59.8,-120.8],[-59.3,-110.8],[-58.5,-100.8],[-56.8,-91],[-53.6,-81.5],[-49.3,-72.5],[-44.4,-63.8],[-39.2,-55.2],[-34,-46.7],[-28.3,-38.5]],[[-165.7,-74.8],[-157.2,-69.5],[-148.4,-64.9],[-138.9,-61.8],[-128.9,-61.4],[-119,-62.8],[-109.2,-64.7],[-99.3,-66.1],[-89.3,-66.9],[-79.3,-67.6],[-69.4,-68.3],[-59.4,-69]],[[-195.7,-15.3],[-185.7,-15.9],[-175.7,-16.6],[-165.8,-17.4],[-155.8,-18.6],[-146,-20.5],[-136.3,-22.8],[-126.5,-24.8],[-116.6,-26],[-106.6,-25.8],[-96.8,-24.1],[-87.2,-21.3]],[[-196.4,77.4],[-186.7,74.8],[-177.3,71.6],[-168,67.9],[-158.8,64],[-149.5,60.3],[-140,57.1],[-130.3,54.9],[-120.3,53.9],[-110.3,53.4],[-100.4,52.6],[-90.6,50.7]],[[-142,171.5],[-134,165.5],[-126.6,158.7],[-119.8,151.4],[-113.2,143.9],[-106.8,136.2],[-100.3,128.6],[-92.3,129.1],[-83,132.6],[-73.3,135.3],[-63.6,137.8],[-57.5,132.3]],[[-72.2,184.1],[-71.1,174.2],[-69.6,164.3],[-67.4,154.5],[-64.1,145.1],[-59.6,136.1],[-54.6,127.5],[-49.4,119],[-44.2,110.4],[-39.6,101.5],[-35.8,92.3],[-32.5,82.9]],[[177.9,-80],[168.4,-76.8],[158.9,-73.8],[149.5,-70.5],[140.4,-66.2],[132.2,-60.6],[124.6,-54],[117.4,-47.1],[109.9,-40.4],[102,-34.4],[93.2,-29.6],[83.9,-25.9]],[[114.6,-154.4],[109.3,-145.9],[104,-137.4],[99.1,-128.7],[94.5,-119.8],[90.1,-110.8],[85.7,-101.9],[81,-93.1],[75.7,-84.6],[69.8,-76.5],[63.4,-68.8],[56.6,-61.5]],[[16.7,-169.3],[14.6,-159.5],[12.9,-149.7],[12.1,-139.7],[12.7,-129.7],[14.9,-120],[17.8,-110.4],[20.2,-100.7],[20.9,-90.8],[19.6,-80.9],[17.1,-71.2],[14.1,-61.7]],[[-35.8,-49.7],[-30.5,-41.2],[-24.3,-33.4],[-18.1,-25.5],[-11.9,-17.7],[-11.4,-17],[-11.4,-17],[-11.4,-17],[-11.4,-17],[-11.4,-17],[-11.4,-17],[-11.4,-17]],[[-59.2,-10.5],[-49.8,-7.3],[-39.9,-5.9],[-30,-4.5],[-20.1,-3.1],[-19.5,-3],[-19.5,-3],[-19.5,-3],[-19.5,-3],[-19.5,-3],[-19.5,-3],[-19.5,-3]],[[-52.5,30.1],[-44,24.9],[-35.2,20.1],[-26.4,15.3],[-17.6,10.6],[-16.9,10.2],[-16.9,10.2],[-16.9,10.2],[-16.9,10.2],[-16.9,10.2],[-16.9,10.2],[-16.9,10.2]],[[-24.8,56],[-21.8,46.5],[-17.2,37.6],[-12.7,28.7],[-8.1,19.8],[-7.8,19.1],[-7.8,19.1],[-7.8,19.1],[-7.8,19.1],[-7.8,19.1],[-7.8,19.1],[-7.8,19.1]],[[24.5,57.9],[20.6,48.7],[17,39.4],[13.5,30],[9.9,20.7],[9.6,19.8],[9.6,19.8],[9.6,19.8],[9.6,19.8],[9.6,19.8],[9.6,19.8],[9.6,19.8]],[[62,16.9],[52.9,12.7],[43.3,10.1],[33.6,7.7],[23.9,5.3],[21.8,4.8],[21.8,4.8],[21.8,4.8],[21.8,4.8],[21.8,4.8],[21.8,4.8],[21.8,4.8]],[[60.9,-19.3],[51.3,-16.6],[41.8,-13.4],[32.3,-10.2],[22.8,-7],[21.5,-6.6],[21.5,-6.6],[21.5,-6.6],[21.5,-6.6],[21.5,-6.6],[21.5,-6.6],[21.5,-6.6]],[[42.6,-47.1],[35.7,-39.8],[29.3,-32.2],[22.8,-24.6],[16.3,-16.9],[15.8,-16.3],[15.8,-16.3],[15.8,-16.3],[15.8,-16.3],[15.8,-16.3],[15.8,-16.3],[15.8,-16.3]],[[13.8,-60.8],[10.8,-51.3],[8.9,-41.4],[7.3,-31.6],[5.6,-21.7],[5.3,-19.9],[5.3,-19.9],[5.3,-19.9],[5.3,-19.9],[5.3,-19.9],[5.3,-19.9],[5.3,-19.9]]],helipad:{x:-20,z:-95,r:10},depots:[[27,27,8,0,1,2,-1],[48,-66,8,0,0,1,-1],[92,16,8,0,0,1,-1],[-4,98,8,0,0,1,-1],[-100,-8,8,0,0,1,-1],[-88,58,8,0,0,1,-1],[-66,-212,8,0,0,0,1],[190,-180,8,0,0,0,2],[232,62,8,0,0,0,4],[40,252,8,0,0,0,5],[-228,162,8,0,0,0,7],[-250,0,8,0,0,0,9],[-27,-24,10,1,1,2,-1],[-20,-95,10,1,0,1,-1]],props:[[0,10.2,-195.6,1.51,1,0],[0,32.4,-221.3,-1.63,1,0],[0,33.9,-248.3,-1.63,1,0],[0,35.5,-275.3,-1.63,1,0],[0,-93.1,-188,1.99,1,0],[0,-85.3,-221.1,-1.15,1,0],[0,-107.3,-270.4,-1.15,1,0],[0,-137.1,-286.7,1.99,1,0],[0,123.5,-185.4,.9,1,0],[0,156.3,-193.9,-2.24,1,0],[0,156.8,-227.9,.9,1,0],[0,189.7,-236.4,-2.24,1,0],[0,207,-102.7,.34,1,0],[0,239.4,-92.4,-2.8,1,0],[0,257.9,-120.8,.34,1,0],[0,290.2,-110.4,-2.8,1,0],[0,199.2,39.4,.17,1,0],[0,225.8,34.9,.17,1,0],[0,252.4,30.5,.17,1,0],[0,282.5,46.4,-2.98,1,0],[0,72,214.5,-1.35,1,0],[0,58,245.4,1.8,1,0],[0,84.1,267.1,-1.35,1,0],[0,70,298,1.8,1,0],[0,-66.1,209.2,-1.81,1,0],[0,-92.5,230.6,1.33,1,0],[0,-98.9,256.8,1.33,1,0],[0,-105.2,283,1.33,1,0],[0,-91.6,314.1,-1.81,1,0],[0,-154.7,193.7,-2.47,1,0],[0,-188.7,194.2,.67,1,0],[0,-197.1,227.1,-2.47,1,0],[0,-231.1,227.6,.67,1,0],[0,-220.5,94.9,-2.76,1,0],[0,-253.2,86,.39,1,0],[0,-270.5,115.3,-2.76,1,0],[0,-303.2,106.4,.39,1,0],[0,-320.5,135.6,-2.76,1,0],[0,-225.8,-4.5,3.06,1,0],[0,-251,-27.3,-.08,1,0],[0,-279.6,-9.1,3.06,1,0],[0,-304.8,-31.9,-.08,1,0],[0,6.6,-55.2,1.26,1,0],[0,24.4,-78.3,-1.8,1,0],[0,17.5,-132.6,-1.5,1,0],[0,9.4,-160.1,1.37,1,0],[0,57.4,9,-.44,1,0],[0,77.4,30,2.7,1,0],[0,106.2,30.9,-.35,1,0],[0,129.7,47.6,2.96,1,0],[0,157.9,41.6,-.13,1,0],[0,184.7,44.8,-.12,1,0],[0,-57.3,-4.2,2.77,1,0],[0,-78.7,-23.8,-.36,1,0],[0,-107.2,-20.7,3.03,1,0],[0,-132.2,-18.4,-2.92,1,0],[0,-159.1,-12.9,-3.01,1,0],[0,-187,-21,.06,1,0],[0,-77,16,2.09,1,1],[0,-50.4,62.8,2.06,1,1],[0,114.1,44.4,1.17,1,2],[0,103.5,69.3,1.17,1,2],[0,101.8,97.9,-1.97,1,2],[0,66.6,157.6,-.11,1,0],[0,93.6,169.1,-3,1,0],[0,116,151.8,.51,1,0],[0,139.8,137.7,-2.01,1,0],[0,137.2,109,1.46,1,0],[0,148,82.4,-1.52,1,0],[0,146.4,55.5,-1.54,1,0],[0,-37.9,-43.1,2.11,1,0],[0,-62.6,-92.8,1.78,1,0],[0,-54.6,-121,-1.52,1,0],[0,-69.7,-145.4,1.91,1,0],[0,-70.3,-174.2,-1.16,1,0],[0,35.4,-47.2,.8,1,0],[0,61.8,-59.3,-2.33,1,0],[0,70.9,-86.6,.97,1,0],[0,93,-104.9,-2.03,1,0],[0,96,-133.9,1.06,1,0],[0,119,-151.5,-2.14,1,0],[0,53.2,-22.6,.27,1,0],[0,82.3,-19.9,-2.82,1,0],[0,101.7,-40.6,.65,1,0],[0,128.6,-50.6,-2.39,1,0],[0,145,-74.3,.43,1,0],[0,174.4,-73.2,-2.82,1,0],[0,27.3,51.2,-1.16,1,0],[0,28.7,80,1.98,1,0],[0,48.1,101.6,-1.27,1,0],[0,44.2,130.3,1.74,1,0],[0,48.3,156.9,1.72,1,0],[0,51.9,183.5,1.69,1,0],[0,-18.5,53,-1.85,1,0],[0,-35.8,76.1,1.28,1,0],[0,-35.6,105.2,-2.03,1,0],[0,-58.3,123.5,1.02,1,0],[0,-61.1,151.8,-1.87,1,0],[0,-76.5,176,1.45,1,0],[0,-45.9,32.1,-2.57,1,0],[0,-74,37.7,.52,1,0],[0,-97.2,46.9,.15,1,0],[0,-123,59.3,-3.07,1,0],[0,-147.7,65.2,-2.78,1,0],[0,-176.4,65.7,.37,1,0],[0,-199.1,83.4,-2.91,1,0],[0,-54.6,-64.2,-3.07,1,0],[0,-82.3,-72.6,.07,1,0],[0,-107.8,-59.7,-2.95,1,0],[0,-135.2,-66.6,-.05,1,0],[0,-163,-66.9,2.59,1,0],[0,-180.1,-90.7,-.54,1,0],[0,-208.6,-94,2.75,1,0],[0,-230,-113.3,-.36,1,0],[0,-99.9,136.2,-2.27,1,0],[0,-117.6,156.8,-2.31,1,0],[0,-138.5,175.4,-2.52,1,0],[0,151.2,119.7,-.68,1,0],[0,165.3,144.9,2.42,1,0],[0,191.7,156.3,-.81,1,0],[0,-256.1,-140.3,1.07,1,0],[0,-234.2,-158.9,-2.1,1,0],[0,-224.7,-186.1,.69,1,0],[0,-196.1,-191.7,-2.66,1,0],[0,-176.8,-213.1,.49,1,0],[0,-148.3,-217.3,-2.62,1,0],[0,-124.8,-230.5,-2.63,1,0],[0,-78.3,-238.2,2.91,1,0],[0,-50.3,-234.8,-3.13,1,0],[0,-22.5,-238.1,-2.94,1,0],[0,1.5,-254.4,.24,1,0],[0,31.5,-201.1,-2.67,1,0],[0,55.3,-213.9,-2.66,1,0],[0,77.6,-232.7,.13,1,0],[0,106.5,-228.4,-.37,1,0],[0,131.3,-216.2,-.5,1,0],[0,192.4,-198,2.45,1,0],[0,218.8,-186,-.92,1,0],[0,222,-157.2,1.91,1,0],[0,239.3,-134.2,-1.33,1,0],[0,216.1,-83.4,2.14,1,0],[0,231.1,-60.9,2.14,1,0],[0,251.9,-40.7,-1.31,1,0],[0,242.1,-13.4,1.41,1,0],[0,245.5,15,-1.87,1,0],[0,250.6,51.3,-1.62,1,0],[0,239,77.6,1.51,1,0],[0,245.8,105.9,-1.8,1,0],[0,227.4,128.2,1.16,1,0],[0,225.3,157,-2.03,1,0],[0,190.2,177.8,.92,1,0],[0,174.4,199.9,.96,1,0],[0,165.4,227.6,-2.34,1,0],[0,137.6,233.9,.37,1,0],[0,113.2,248.4,-3.1,1,0],[0,85.9,238,0,1,0],[0,35.7,261.9,.2,1,0],[0,10.6,276.5,-3.03,1,0],[0,-16.4,266.1,-.1,1,0],[0,-44.6,271.7,2.92,1,0],[0,-68.4,255.1,-.24,1,0],[0,-119.9,251.1,.34,1,0],[0,-141.4,251,-.56,1,0],[0,-159.5,233.5,-.89,1,0],[0,-175.9,212.1,-.89,1,0],[0,-204.6,206.5,-.58,1,0],[0,-233.1,200.9,2.57,1,0],[0,-254.9,183,2.31,1,0],[0,-259.7,154.3,-1.19,1,0],[0,-277.8,132,1.85,1,0],[0,-253.7,59.5,-.87,1,0],[0,-276.5,41.3,1.84,1,0],[0,-264.8,14.8,-1.86,1,0],[0,-231.5,-49.5,-1.88,1,0],[0,-237.3,-77.3,1.63,1,0],[0,-243.5,-101.7,1.95,1,0],[0,3.1,-120.4,-.16,1,0],[0,50.8,-107,-3.01,1,0],[0,77.3,-117.1,-.03,1,0],[0,-115.8,11.4,1.65,1,0],[0,-112.4,39,-1.96,1,0],[0,-129.5,94.8,2.1,1,0],[0,-106.4,111.7,-.9,1,0],[0,-87,126.2,-.38,1,0],[0,-9.6,114,-3,1,0],[0,15.4,100,.19,1,0],[0,-49.7,141.1,.14,1,0],[0,-21.8,146.9,-3.02,1,0],[0,4.8,136.3,-.04,1,0],[0,31.1,148,3.04,1,0],[0,-39.8,-68.3,-3.06,1,1],[0,-97.6,-73.3,-1.89,1,0],[0,-88.1,-99.1,.57,1,0],[0,-139.5,-52.4,1.98,1,0],[0,74.4,44.5,1.3,1,0],[0,118.5,-94.3,-.74,1,0],[1,31.3,-190.4,0,1.24,3],[1,33.3,-226.3,0,1.1,3],[1,34.4,-244.3,0,1.08,3],[1,35.4,-262.2,0,1.08,3],[1,36.5,-280.2,0,1.27,3],[1,9.3,-191.6,0,1.1,3],[1,10.3,-209.6,0,1.2,3],[1,11.4,-227.6,0,1.2,3],[1,12.4,-245.5,0,1,3],[1,13.5,-263.5,0,1.2,3],[1,14.5,-281.5,0,1.33,3],[1,198.7,61,0,1.31,3],[1,216.5,58.1,0,1.11,3],[1,234.3,55.1,0,1.15,3],[1,269.8,49.2,0,1.17,3],[1,287.5,46.2,0,1.14,3],[1,212.9,36.4,0,1.3,3],[1,248.4,30.5,0,1.14,3],[1,266.1,27.5,0,1.06,3],[1,283.9,24.5,0,1.24,3],[1,-220.1,-25.4,0,1.01,3],[1,-238,-26.9,0,1.12,3],[1,-255.9,-28.4,0,1.33,3],[1,-273.9,-29.9,0,1.12,3],[1,-291.8,-31.5,0,1.1,3],[1,-309.7,-33,0,1.25,3],[1,-327.7,-34.5,0,1.22,3],[1,-221.9,-3.5,0,1.01,3],[1,-239.8,-5,0,1.07,3],[1,-257.8,-6.5,0,1.08,3],[1,-275.7,-8,0,1.21,3],[1,-293.7,-9.5,0,1.31,3],[1,-311.6,-11.1,0,1.01,3],[1,-329.5,-12.6,0,1.22,3],[1,89.9,138.5,0,1.02,4],[1,80.6,132.7,0,1.26,4],[1,80.8,119.3,0,1.13,4],[1,71.3,107.4,0,.91,4],[1,70.9,123.9,0,1.35,4],[1,99.4,134.6,0,1.2,4],[1,66.3,103.6,0,1.26,4],[1,102.5,121,0,1.3,4],[1,79.6,109.5,0,.96,4],[1,80,100.9,0,1.2,4],[1,76,120.8,0,.92,4],[1,92.1,143.1,0,1.33,4],[1,97.4,125.2,0,1.3,4],[1,74,99.2,0,.91,4],[1,67.2,116.4,0,1.31,4],[1,75.6,129.7,0,1.06,4],[1,83.7,114.5,0,1.23,4],[1,88.7,131.6,0,.96,4],[1,93.1,118.9,0,1.18,4],[1,84.6,127.2,0,.95,4],[1,76.4,115.5,0,.91,4],[1,69.6,129.9,0,1.27,4]],propKinds:["street","lantern","stone","ginkgo","camphor"],roads:[{id:"n",name:"\u5317\u5927\u901A",kind:"avenue",tier:"street",half:4.4,pts:[[9,-45],[17.5,-72.5],[19.5,-80.3],[20.8,-88.1],[20.9,-96],[20.4,-100],[18.5,-108],[13.8,-123.8],[12.3,-131.9],[12,-136],[12.2,-143.5],[13.1,-151.1],[20,-186]]},{id:"n-out",name:"\u5317\u5927\u901A",kind:"avenue",tier:"avenue",half:9.5,pts:[[20,-186],[26,-290]]},{id:"nw-out",name:"\u5317\u897F\u901A",kind:"avenue",tier:"avenue",half:9.5,pts:[[-80,-184],[-138,-314]]},{id:"ne-out",name:"\u5317\u6771\u901A",kind:"avenue",tier:"avenue",half:9.5,pts:[[126,-172],[192,-256]]},{id:"ene-out",name:"\u7DDA\u8DEF\u901A",kind:"avenue",tier:"avenue",half:9.5,pts:[[202,-90],[292,-122]]},{id:"ese-out",name:"\u6771\u5927\u901A",kind:"avenue",tier:"avenue",half:9.5,pts:[[192,51],[294,34]]},{id:"sse-out",name:"\u5357\u901A",kind:"avenue",tier:"avenue",half:9.5,pts:[[60,208],[86,322]]},{id:"ssw-out",name:"\u5357\u897F\u901A",kind:"avenue",tier:"avenue",half:9.5,pts:[[-74,198],[-108,338]]},{id:"sw-out",name:"\u6FE0\u7AEF\u901A",kind:"avenue",tier:"avenue",half:9.5,pts:[[-154,180],[-248,254]]},{id:"wsw-out",name:"\u897F\u5357\u901A",kind:"avenue",tier:"avenue",half:9.5,pts:[[-216,82],[-334,130]]},{id:"w-out",name:"\u897F\u5927\u901A",kind:"avenue",tier:"avenue",half:9.5,pts:[[-216,-14],[-334,-24]]},{id:"nw",name:"\u5317\u897F\u901A",kind:"street",tier:"street",half:4.4,pts:[[-29,-38],[-47.9,-69.9],[-51.6,-77.1],[-54.7,-84.3],[-57,-91.8],[-58.4,-99.4],[-59.1,-107.2],[-60.2,-126.6],[-61.2,-134.3],[-62,-138],[-64.3,-145.9],[-67.1,-153.6],[-80,-184]]},{id:"ne",name:"\u5317\u6771\u901A",kind:"street",tier:"street",half:4.4,pts:[[33,-37],[61.3,-66.4],[69.2,-75.6],[74,-82],[78.4,-88.6],[82.4,-95.6],[96.6,-124.1],[102,-134],[110.8,-148.3],[126,-172]]},{id:"ene",name:"\u7DDA\u8DEF\u901A",kind:"street",tier:"street",half:4.4,pts:[[46,-15],[80.1,-24.7],[87.5,-27.2],[94.6,-30.3],[101.3,-33.9],[107.6,-38.5],[113.6,-43.7],[131,-59.7],[137,-64.1],[140,-66],[143.8,-68],[151.6,-71.3],[178,-80],[202,-90]]},{id:"ese",name:"\u6771\u5927\u901A",kind:"avenue",tier:"street",half:4.4,pts:[[47,10],[91,30.4],[101.4,34.7],[112.1,38.3],[127.2,41.8],[149.7,45.6],[192,51]]},{id:"sse",name:"\u5357\u901A",kind:"street",tier:"street",half:4.4,pts:[[19,45],[34.1,79.4],[38.8,90.9],[42.8,102.2],[46.1,113.8],[50,133.3],[54.6,164.1],[60,208]]},{id:"ssw",name:"\u5357\u897F\u901A",kind:"street",tier:"street",half:4.4,pts:[[-21,43],[-31.1,78.6],[-35,90.3],[-38,98],[-43.2,108.6],[-59.7,136.2],[-63.2,143],[-66,150],[-68.3,158],[-69.9,165.9],[-74,198]]},{id:"wsw",name:"\u897F\u5357\u901A",kind:"street",tier:"street",half:4.4,pts:[[-41,23],[-70.9,41.9],[-81.1,47.3],[-88,50],[-91.9,51.1],[-99.8,52.6],[-124,54.1],[-132,55.2],[-136,56],[-143.6,58.2],[-151.2,60.9],[-173.6,70.2],[-184,74],[-196.4,77.4],[-216,82]]},{id:"w",name:"\u897F\u5927\u901A",kind:"avenue",tier:"street",half:4.4,pts:[[-47,-6],[-58.5,-10.2],[-77.7,-17.9],[-89.2,-22],[-100.6,-24.9],[-108,-26],[-116.1,-26.1],[-124.2,-25.2],[-132.1,-23.7],[-151.9,-19.3],[-160,-18],[-179.8,-16.3],[-216,-14]]},{id:"wnw",name:"\u9AD8\u67B6\u4E0B\u901A",kind:"street",tier:"street",half:4.4,pts:[[-46,-70],[-100,-66],[-108.4,-64.8],[-120.4,-62.5],[-128.2,-61.4],[-136.1,-61.4],[-140,-62],[-147.1,-64.3],[-154.4,-67.8],[-161.8,-72.2],[-181.4,-85.4],[-194.1,-93],[-198,-95],[-210.5,-100.3],[-241,-112]]},{id:"swout",name:"\u6FE0\u7AEF\u901A",kind:"street",tier:"street",half:4.4,pts:[[-98,126],[-119.5,151.1],[-127.4,159.5],[-136.1,167.1],[-154,180]]},{id:"seout",name:"\u53C2\u9053\u5916",kind:"street",tier:"street",half:4.4,pts:[[141,118],[162.6,135.7],[172,144],[183,154.8],[208,181]]},{id:"yoko",name:"\u6A2A\u4E01",kind:"lane",tier:"lane",half:2.6,pts:[[-49,-71],[-21.9,-72.9],[-6.3,-72.9],[21.6,-71.5],[58,-68]]},{id:"n-a",name:"\u5C0F\u8DEF",kind:"alley",tier:"street",half:4,pts:[[-60,-114],[-40.3,-117.8],[-32.2,-118.8],[-28,-119],[-20.7,-118.8],[-13.2,-118],[14,-114]]},{id:"n-b",name:"\u5C0F\u8DEF",kind:"alley",tier:"street",half:4,pts:[[15,-104],[39.6,-109.9],[52,-112],[63.3,-112.6],[90,-112]]},{id:"nw-a",name:"\u5C0F\u8DEF",kind:"lane",tier:"lane",half:2.6,pts:[[-104,-66],[-98.3,-81.6],[-96.6,-85.4],[-94.6,-88.9],[-92,-92],[-89.2,-94.4],[-82.3,-98.4],[-58,-108]]},{id:"w-a",name:"\u5C0F\u8DEF",kind:"lane",tier:"lane",half:2.6,pts:[[-140,-62],[-134.8,-50],[-133.5,-46],[-133,-42],[-133.3,-38.5],[-134.3,-35],[-140,-21]]},{id:"w-b",name:"\u5C0F\u8DEF",kind:"alley",tier:"street",half:4,pts:[[-119,-24],[-111.9,4.1],[-111,12],[-111,16],[-111.4,19.9],[-113.4,27.8],[-116.2,35.6],[-124,55]]},{id:"shop",name:"\u5546\u5E97\u8857",kind:"shop",tier:"lane",half:2.8,pts:[[-90,-18],[-74,14],[-60.4,36.9],[-35,84]]},{id:"sw-b",name:"\u5C0F\u8DEF",kind:"alley",tier:"street",half:4,pts:[[-141,60],[-129.4,84.8],[-124,94.9],[-112.5,111.7],[-107.2,118],[-104.4,120.9],[-98,126],[-94.8,127.9],[-87.7,131.1],[-80,133.5],[-56,140]]},{id:"s-a",name:"\u5C0F\u8DEF",kind:"alley",tier:"street",half:4,pts:[[-46,114],[-2,108],[40,100]]},{id:"s-b",name:"\u5C0F\u8DEF",kind:"alley",tier:"street",half:4,pts:[[-58,147],[-22.2,142.1],[-6,141],[2,141],[14.2,141.7],[51,145]]},{id:"se-a",name:"\u5C0F\u8DEF",kind:"lane",tier:"lane",half:2.6,pts:[[32,78],[35.9,77.3],[48.1,76],[55.9,74.7],[59.6,73.7],[63,72.1],[66,70],[68.4,67.6],[70.4,64.6],[73.8,57.6],[76.5,49.5],[81.3,32.1],[84,24]]},{id:"sando",name:"\u53C2\u9053",kind:"sando",tier:"street",half:4,pts:[[122,38],[88,118]]},{id:"se-b",name:"\u5C0F\u8DEF",kind:"alley",tier:"street",half:4.5,pts:[[57,162],[76.7,164],[84.5,164.4],[92,164],[104,162],[111.8,159.8],[115.4,158.2],[118.9,156.3],[122,154],[124.6,151.5],[129.4,145.6],[133.5,138.6],[137,130.7],[139.8,122.3],[141,118],[142.2,111.4],[142.9,104.2],[143.1,92.7],[141.3,60],[141,48]]},{id:"e-a",name:"\u5C0F\u8DEF",kind:"lane",tier:"lane",half:2.6,pts:[[110,-43],[105,-20],[104.1,-12.1],[104,-8],[104.6,-.3],[106,7.6],[113,36]]},{id:"ne-a",name:"\u5C0F\u8DEF",kind:"lane",tier:"lane",half:2.6,pts:[[136,-62],[123.6,-83.3],[118.8,-89.5],[116,-92],[112.7,-94.3],[105.2,-97.7],[85,-104]]},{id:"b-nw",name:"\u5916\u90ED\u901A",kind:"boulevard",tier:"street",half:4.4,pts:[[-256,-130],[-251.9,-137],[-240.4,-158.6],[-236.2,-165.5],[-231.5,-172],[-228.8,-175.1],[-226,-178],[-220.4,-182.9],[-214.2,-187.3],[-204.1,-193.4],[-171.5,-210],[-108,-246]]},{id:"b-n",name:"\u5916\u90ED\u901A",kind:"boulevard",tier:"street",half:4.4,pts:[[-112,-252],[-72.5,-242.3],[-60.4,-240.4],[-48.2,-240],[-36.6,-241],[-24.7,-243],[11.9,-251.5],[24,-254]]},{id:"b-ne",name:"\u5916\u90ED\u901A",kind:"boulevard",tier:"street",half:4.4,pts:[[21,-202],[32.1,-207.3],[50.5,-217.3],[61.6,-222.7],[69,-225.5],[72.7,-226.5],[80.2,-227.8],[84,-228],[87.7,-227.8],[95.2,-226.6],[98.9,-225.5],[106.5,-222.8],[117.8,-217.5],[140.6,-205.3],[152,-200]]},{id:"b-ene",name:"\u5916\u90ED\u901A",kind:"boulevard",tier:"street",half:4.4,pts:[[168,-225],[174,-219.6],[193.1,-204.2],[202.3,-196.2],[210.8,-187.6],[215.8,-181.3],[218,-178],[223.5,-167.7],[227.8,-156.5],[231.3,-144.6],[238.5,-115.9],[242,-104]]},{id:"b-e",name:"\u5916\u90ED\u901A",kind:"boulevard",tier:"street",half:4.4,pts:[[216,-94],[220,-87],[233.7,-66.4],[240,-56],[245,-45.3],[247.3,-37.8],[248,-34],[248.4,-30.4],[248.5,-23],[247.7,-15.5],[246.3,-7.7],[243.3,4.2],[234.9,32.2],[232,44]]},{id:"b-ese",name:"\u5916\u90ED\u901A",kind:"boulevard",tier:"street",half:4.4,pts:[[246,42],[243.8,84.7],[242.4,96.3],[240,108],[236.6,118.9],[230.8,133.5],[208,181]]},{id:"b-se",name:"\u5916\u90ED\u901A",kind:"boulevard",tier:"street",half:4.4,pts:[[200,174],[190.1,186.6],[173.5,210],[166,219.3],[160.7,225],[155.1,230],[149.2,234.2],[146,236],[142.6,237.6],[135.4,240.1],[127.9,241.7],[120,242.7],[107.7,243.3],[78.3,243.3],[66,244]]},{id:"b-s",name:"\u5916\u90ED\u901A",kind:"boulevard",tier:"street",half:4.4,pts:[[72,260],[60.3,262.1],[33.1,267.7],[21.4,269.8],[5.8,271.7],[-6,272],[-17.6,271.2],[-33.2,268.8],[-88,256]]},{id:"b-sw",name:"\u5916\u90ED\u901A",kind:"boulevard",tier:"street",half:4.4,pts:[[-85,242],[-92.6,244.8],[-115.9,255.2],[-123.5,257.6],[-130.9,258.7],[-134.5,258.6],[-138,258],[-141.1,257],[-144,255.5],[-149.9,251.5],[-152.7,249],[-158.3,243.2],[-163.7,236.7],[-179.8,215.5],[-188,206]]},{id:"b-wsw",name:"\u5916\u90ED\u901A",kind:"boulevard",tier:"street",half:4.4,pts:[[-200,216],[-209.9,209.3],[-227.1,198.6],[-237,192],[-246.2,184.5],[-251.6,179],[-254,176],[-256.2,172.9],[-260.1,166.2],[-264.9,155.3],[-268.9,143.7],[-276,119.6],[-280,108]]},{id:"b-w",name:"\u5916\u90ED\u901A",kind:"boulevard",tier:"street",half:4.4,pts:[[-234,90],[-241.9,80.4],[-256.3,64.5],[-264,54.8],[-268.1,48.2],[-269.7,44.9],[-272,38],[-272.6,34.2],[-272.7,30.4],[-272.5,26.4],[-271.1,18.5],[-268.9,10.4],[-262.1,-9.9],[-260,-18]]},{id:"b-wnw",name:"\u5916\u90ED\u901A",kind:"boulevard",tier:"street",half:4.4,pts:[[-248,-17],[-245.6,-24.9],[-237.2,-48.7],[-234.8,-56.6],[-232.4,-68.3],[-232,-76],[-232.7,-83.6],[-235.5,-94.8],[-238.1,-102.2],[-245.5,-120.6],[-248,-128]]}],water:[{kind:"moat",pts:[[-101.1,194.5],[-112.4,193.6],[-123.6,191.7],[-134.3,188.1],[-143.9,183],[-152.7,176.9],[-160.9,169.8],[-168.3,162.2],[-175.1,154.3],[-181.1,146.1],[-187.2,136],[-192,125.3],[-195.9,114.5],[-199.3,103.8],[-202.5,93.3],[-205.5,83.9],[-208.7,74],[-211.8,63.7],[-214.4,53.1],[-216.3,42.5],[-217,31.8],[-215.7,18.7],[-227.6,17.5],[-229,31.7],[-228.2,44],[-226.2,55.6],[-223.4,66.8],[-220.2,77.5],[-217,87.6],[-213.9,97],[-210.7,107.4],[-207.3,118.3],[-203.1,129.8],[-197.8,141.5],[-191.1,152.8],[-184.5,161.8],[-177.2,170.3],[-169.1,178.6],[-160.1,186.3],[-150.2,193.3],[-139.1,199.1],[-126.5,203.3],[-113.9,205.6],[-102,206.5]]}],landmarks:[{type:"tower",kind:"silent",x:2,z:0,r:13,role:"\u5854\u7684\u56DB\u53EA\u811A\u8DE8\u5728\u5168\u5411\u8DEF\u53E3\u4E0A\uFF0C\u4E5D\u6761\u8DEF\u5728\u8FD9\u91CC\u6C47\u5408\uFF1A\u5766\u514B\u505C\u5728\u8DEF\u53E3\u4E2D\u592E\u53EF\u4EE5\u6253\u5230\u6BCF\u4E00\u6761\u8DEF"},{type:"archgate",kind:"shotengai",x:-88.2231,z:-14.4163,d:[.4442,.8959],w:9,role:"\u5546\u5E97\u8857\u659C\u7A7F\u4E09\u4E2A\u8857\u574A\uFF1A\u6B65\u5175\u7ED5\u8FC7\u897F\u5927\u901A\u548C\u897F\u5357\u901A\u7684\u6377\u5F84\uFF0C\u5766\u514B\u5F00\u4E0D\u8FDB\u53BB"},{type:"archgate",kind:"shotengai",x:-36.8965,z:80.4782,d:[.4741,.8805],w:9,role:"\u5546\u5E97\u8857\u5357\u53E3"},{type:"torii",kind:"red",x:118.4797,z:46.283,d:[-.3911,.9203],w:9,role:"\u53C2\u9053\u662F\u4E00\u6761\u6CA1\u6709\u906E\u6321\u7684\u76F4\u7EBF\uFF0C\u4E24\u8FB9\u662F\u56DB\u5341\u7C73\u9AD8\u7684\u697C\u58C1\uFF1A\u5766\u514B\u4E00\u70AE\u6253\u7A7F\u6574\u6761\u8DEF"},{type:"torii",kind:"red",x:93.476,z:105.1154,d:[-.3911,.9203],w:9,role:"\u9662\u5B50\u524D\u7684\u7B2C\u4E8C\u9053\u9E1F\u5C45"},{type:"court",kind:"shrine",x:84,z:128,r:17,role:"\u795E\u793E\u7684\u9662\u5B50\uFF1A\u88AB\u697C\u58C1\u56F4\u4F4F\u7684\u4E00\u5757\u7A7A\u5730\uFF0C\u706B\u7BAD\u8F66\u7684\u9635\u5730\uFF1B\u53EA\u6709\u53C2\u9053\u548C\u6811\u6797\u4E24\u4E2A\u65B9\u5411\u80FD\u8FDB"},{type:"crossing",kind:"scramble",x:2,z:0,r:46,stripes:[[[1.8872,-41.773],[17.5992,-38.7513]],[[27.8837,-32.3579],[36.0703,-23.5842]],[[40.6906,-14.8336],[43.3187,-3.1249]],[[43.7675,.6893],[40.4446,16.3405]],[[23.5489,35.3927],[12.5036,40.0833]],[[-10.7628,39.4222],[-21.5239,34.112]],[[-30.793,25.3301],[-36.6762,14.8712]],[[-39.6847,2.7171],[-37.6485,-13.1528]],[[-28.5353,-28.0106],[-19.2285,-35.5858]]],role:"\u5168\u5411\u8DEF\u53E3\uFF1A\u4E5D\u6761\u8DEF\u6C47\u8FDB\u6765\uFF0C\u5766\u514B\u7684\u9635\u5730"},{type:"train",kind:"armoured",pts:[[-78.1449,-130.6189],[-69.6385,-136.4304],[-60,-142],[-51.0389,-146.4873],[-41.4826,-150.9515],[-31.4805,-155.2519],[-21.1819,-159.2477],[-10.736,-162.7982],[-.2923,-165.7625],[10,-168],[19.9655,-169.5857],[30.1083,-170.7586],[37.4311,-171.2533]],h:14,role:"\u505C\u5728\u7AD9\u4E0A\u7684\u88C5\u7532\u5217\u8F66\uFF1A\u4E2D\u7EBF\u5317\u6BB5\u7684\u70AE\u4F4D\uFF0C\u4ECE\u5854\u4E0A\u770B\u662F\u9AD8\u67B6\u7684\u523B\u5EA6"},{type:"station",kind:"forecourt",x:-20,z:-95,r:14,role:"\u7AD9\u524D\u5E7F\u573A\uFF1A\u6E38\u96BC\u7684\u524D\u8FDB\u8865\u7ED9\u70B9\uFF0C\u4E5F\u662F\u5317\u9762\u51E0\u4E2A\u6865\u6D1E\u7684\u9884\u5907\u961F\u4F4D\u7F6E"},{type:"square",kind:"moat",x:-221,z:162,r:31,role:"\u6FE0\u7AEF\u5E7F\u573A\uFF1A\u5916\u7EBF\u540E\u9762\u7684\u96C6\u7ED3\u5730\uFF0C\u4E00\u8FB9\u662F\u6C34\uFF0C\u4E09\u6761\u8DEF\u901A\u8FDB\u6765\uFF1B\u8230\u70AE\u548C\u706B\u7BAD\u8F66\u7684\u76EE\u6807\u533A"},{type:"moat",kind:"canal",pts:[[-101.5296,200.4815],[-113.1395,199.6029],[-125.0644,197.5111],[-136.699,193.6244],[-147.0587,188.1479],[-156.4288,181.5906],[-164.9856,174.2178],[-172.7601,166.2929],[-179.7543,158.0524],[-186.141,149.4356],[-192.5077,138.7474],[-197.5678,127.5206],[-201.5743,116.3964],[-204.9786,105.5817],[-208.2052,95.1373],[-211.2488,85.7766],[-214.4742,75.7526],[-217.592,65.237],[-220.2924,54.377],[-222.2353,43.2554],[-222.9982,31.7531],[-221.6602,18.0867]],x:-150,z:176,role:"\u65E7\u6C34\u9053\u8D34\u5728\u5185\u73AF\u9AD8\u67B6\u5916\u4FA7\uFF1A\u897F\u5357\u9762\u8981\u5148\u8FC7\u6865\u624D\u78B0\u5F97\u5230\u4E2D\u7EBF"},{type:"gatehouse",kind:"belt",x:-31,z:-246,d:[1,-.1],w:18,h:22,role:"\u5916\u90ED\u901A\u7684\u95E8\u697C\uFF1A\u628A\u5317\u9762\u7684\u6A2A\u8857\u5207\u6210\u4E24\u6BB5\uFF0C\u5766\u514B\u4E0D\u80FD\u4E00\u773C\u770B\u7A7F"},{type:"pillars",kind:"hall",x:-4,z:166,w:44,len:18,h:18,cols:[5,2],role:"\u5DE8\u67F1\u5927\u5385\uFF1A\u5730\u4E0B\u5206\u6D2A\u795E\u6BBF\u9732\u51FA\u5730\u9762\u7684\u4E00\u6BB5\uFF0C\u67F1\u5B50\u4E4B\u95F4\u80FD\u8D70\uFF0C\u91CC\u9762\u653E\u4E2D\u7EBF\u7684\u5F39\u836F"},{type:"viaduct",kind:"brick",pts:[[-196,-10],[-193.4665,-42.3394],[-177.5025,-66.0643],[-152,-84],[-128.3089,-98.2084],[-104,-112],[-78.4545,-130.4073],[-51.0389,-146.4873],[-21.1819,-159.2477],[10,-168],[40.3291,-171.4491],[70.4631,-169.9328],[98.3335,-161.9886],[124.4673,-148.109],[146.5338,-129.3123],[163.3502,-105.0405],[178.6477,-78.4732]],half:5,h:14,role:"\u4E2D\u7EBF\u5317\u534A\u6BB5\uFF1A\u7EA2\u7816\u9AD8\u67B6\u662F\u4E00\u9053\u5899\uFF0C\u5C38\u6F6E\u548C\u5730\u9762\u5355\u4F4D\u90FD\u53EA\u80FD\u8D70\u4E94\u4E2A\u6865\u6D1E"},{type:"expressway",kind:"mega",h:20,len:2118,role:"\u9996\u90FD\u9AD8\u53E0\u5C42\u73AF\uFF0C\u5168\u56FE\u7684\u5DE8\u6784\uFF1A\u4E09\u5C42\u8DEF\u9762\u628A\u57CE\u56F4\u6210\u4E00\u5708\uFF0C\u5916\u7EBF\u7684\u5341\u5EA7\u95F8\u95E8\u90FD\u5F00\u5728\u5B83\u4E0B\u9762"}],decor:[],edge:[{kind:"wall",pts:[[-125.7,-319.5],[-40,-304],[12.5,-290.8]]},{kind:"wall",pts:[[39.5,-289.2],[118,-290],[181.4,-264.3]]},{kind:"wall",pts:[[202.6,-247.7],[264,-180],[287.5,-134.7]]},{kind:"wall",pts:[[296.5,-109.3],[298,-50],[291.8,20.7]]},{kind:"wall",pts:[[296.2,47.3],[290,118],[268,178],[232,228],[186,266],[140,308],[99.2,319]]},{kind:"wall",pts:[[72.8,325],[-14,350],[-94.9,341.2]]},{kind:"wall",pts:[[-121.1,334.8],[-190,318],[-239.6,264.6]]},{kind:"wall",pts:[[-256.4,243.4],[-318,196],[-328.9,142.5]]},{kind:"wall",pts:[[-339.1,117.5],[-346,56],[-335.1,-10.5]]},{kind:"wall",pts:[[-332.9,-37.5],[-322,-98],[-296,-166],[-258,-230],[-204,-296],[-150.3,-308.5]]}],fences:[[-125.7,-319.5,-40,-304],[-40,-304,12.5,-290.8],[39.5,-289.2,118,-290],[118,-290,181.4,-264.3],[202.6,-247.7,264,-180],[264,-180,287.5,-134.7],[296.5,-109.3,298,-50],[298,-50,291.8,20.7],[296.2,47.3,290,118],[290,118,268,178],[268,178,232,228],[232,228,186,266],[186,266,140,308],[140,308,99.2,319],[72.8,325,-14,350],[-14,350,-94.9,341.2],[-121.1,334.8,-190,318],[-190,318,-239.6,264.6],[-256.4,243.4,-318,196],[-318,196,-328.9,142.5],[-339.1,117.5,-346,56],[-346,56,-335.1,-10.5],[-332.9,-37.5,-322,-98],[-322,-98,-296,-166],[-296,-166,-258,-230],[-258,-230,-204,-296],[-204,-296,-150.3,-308.5]],stops:[],poles:[[61.8,-14.2,-1],[86.3,-21.3,0],[47.5,-10.1,-1],[44.9,14.7,-1],[22.3,65.4,-1],[32.2,88,4],[-25.9,41.5,-1],[-45.4,-10.8,-1],[-72.8,-21.5,7],[-97.1,-29.4,8],[-35,-58.1,-1],[-56.2,-74.4,10],[36.7,-33.5,-1],[18.2,-57.7,-1],[25.1,-82.3,13],[54,-51.4,-1],[71.3,-70.1,15],[85.9,-91.4,16],[97.3,-114,17],[72.3,27.5,3],[95.7,37.9,19],[113.7,45.6,20],[16.2,51.6,-1],[26.3,74.4,22],[45.3,93.7,23],[20.8,108.6,24],[43.4,125.2,24],[45.6,149.3,26],[25.8,147.4,27],[1.3,145.7,28],[-122.4,-17.8,9],[-116.2,6.6,30],[-123.5,-30.5,9],[-148.1,-25.3,32],[-56.7,26.8,-1],[-77.7,39.9,34],[-99.9,47.4,35],[17.4,-132.3,14],[19.1,-155.8,37],[-48.4,-84.2,10],[-54,-107,39],[-55.8,-132.7,40],[-63.4,-158,41],[-79,-206.7,42],[-89.3,-229.9,43],[-100.9,-255.4,44],[-79.5,-238.6,45],[-54,-235,46],[32.2,-201.6,38],[111.5,-139.8,18],[124.9,-160.8,49],[99.7,-39,1],[125.1,-47.4,51],[143.6,-62.1,52],[166.1,-70.7,53],[190.1,-79.4,54],[205.4,-80.4,55],[229.1,-88.8,56],[232.9,-117.3,57],[147.7,39.4,20],[171.3,53.6,59],[198.5,60.3,60],[216.7,-82.7,56],[227.7,55.4,61],[250.4,52.3,63],[50.8,174,27],[53.7,198.7,65],[53.4,225.1,66],[147.7,67.5,59],[148.2,92.5,68],[135.4,116.1,69],[157.5,138.1,70],[176.1,155.1,71],[193.7,173.4,72],[-28.7,51.2,-1],[-35.5,75.3,74],[-43.7,98.3,75],[-55.7,119.5,76],[-68.3,142,77],[-75.3,167.4,78],[58.4,250.1,67],[51.6,258.6,80],[-83.9,195.6,79],[-91.6,224.4,82],[-96.3,240.8,83],[-91.1,134.8,78],[-111.4,133.9,85],[-127.3,152.1,86],[-145,167.4,87],[-155.5,194.2,88],[-172.1,181.2,88],[-191.6,196.7,90],[-205.5,206,91],[-63.6,-17.7,-1],[-87.1,-26.6,93],[-113,-31.3,94],[-136.2,-17.6,95],[-162.2,-22.9,96],[-186.7,-21.6,97],[-130.1,49.7,36],[-155.5,57.2,99],[-178.8,66.8,100],[-202.4,73.6,101],[-229.3,76.4,102],[-242.9,71.6,103],[-80.9,-72.6,11],[-106,-70.4,105],[-129.8,-66.4,106],[-26.5,-45.3,-1],[-138.6,-67.6,107],[-150.9,-71.8,109],[-171.2,-84.7,110],[-234.8,-25.8,98],[-236.9,-34.4,112],[-229,-58.9,113],[-52.1,-93,108],[-64.7,-116.6,115],[-58.1,-143.1,116],[-67.4,-167.4,117],[-72.8,-192.8,118],[-85.2,-220.7,119],[-114.2,-235.6,120],[-127.1,-229.4,121]],share:{built:45,hard:98,fields:2,low:5,mid:79,high:15},bounds:{x0:-346,x1:298,z0:-319.5,z1:350}},zd=()=>F1(ng);var z1={block8:{block8:Id},shanghai:{"shanghai.1":Fd},tokyo:{"tokyo.1":zd}},mo=i=>String(i??"").split(".")[0],ig={},zx=Object.values(z1).flatMap(Object.keys),Od=i=>{let e=Object.hasOwn(z1,mo(i))?z1[mo(i)]:null;return e?i===mo(i)?Object.keys(e)[0]:Object.hasOwn(e,i)?i:null:null},sg=i=>Od(i)!==null;function rg(i=Zt.id){let e=Od(i);if(!e)throw new Error("no such map: "+i);return ig[e]??=Cd({...z1[mo(e)][e](),id:e,city:mo(e)})}var Zt=null,ag,og,Ts,lg,cg,hg,ug,dg,fg,pg,Ih,mg,gg,xg,vg,_g,yg,bg,Mg,Sg,wg,Eg,Tg,Ag,Rg,Cg,Pg,Ig,Lg,kg,Dg,Ng;function Ug(i){return Zt=rg(sg(i)?i:"block8"),Ts=Zt.grid,{EDGE:ag,LINE:og,cellOf:lg,cellX:cg,cellZ:hg,RV:ug,RH:dg,CANAL:fg,BRIDGES:pg,GATES:Ih,MID:mg,BLOCKED:gg,BX:xg,BZ:vg,HOSPITAL:_g,PARK:yg,CORE_ZONE:bg,zones:Mg,buildings:Sg,lots:wg,helipad:Eg,park:Tg,depots:Ag,props:Rg,fences:Cg,grid:Pg,gateCells:Ig,walkable:Lg,unitFree:kg,zoneAt:Dg,approachAt:Ng}=Zt,Zt}Ug("block8");var As=!!Zt.free,go=Zt.city==="tokyo",Fg=i=>{try{return localStorage.getItem(i)}catch{return null}},Pt=(()=>{if(typeof document>"u"||!document.getElementById("start"))return!1;let i=new URLSearchParams(location.search).get("time");return(i==="day"||i==="night"?i:Fg("ls.time"))==="day"})(),O1=(As?new F(-.52,.8,.3):new F(-.7,.574,.424)).normalize(),kh=[-O1.x/O1.y,-O1.z/O1.y],zg=As?{bg:go?"#2f62ad":"#4c6f9c",haze:go?"#35588f":"#48617f",sky:go?"#8fb6ff":"#9dbcf2",soil:go?"#5f7fc4":"#6a82b4",hemi:1.5,sun:go?"#fff8ea":"#fff2dc",sunK:3.6,ex:.9,fogK:25e-5,sat:1,won:{haze:"#7f9cc4",sun:"#ffe9c4",sunK:4.4,ex:.98,fogK:2e-4,sat:1.05},lost:{haze:"#2b3440",sunK:.6,hemi:.7,ex:.9,fogK:.0012}}:{bg:"#a99474",haze:"#a99474",sky:"#a4b6da",soil:"#94775a",hemi:1.42,sun:"#ffdcb0",sunK:5.3,ex:.9,fogK:.0015,sat:.9,won:{haze:"#dcb67c",sun:"#ffc582",sunK:6.6,ex:1,fogK:.001,sat:1.06},lost:{haze:"#85694a",sunK:1,hemi:.95,ex:.97,fogK:.0028}},Gx={...T1.A.pal,walls:["#d3bf9c","#c2a072","#b98a55","#a8694a","#cbb89a","#bf9c7c"],plaster:["#d9cdb6","#cbb48e","#bd9a68","#a8694a","#c7a58b","#d6c8ac","#9fa08c","#b4845c","#b9836a","#cfc0a2"],trim:"#cbbb9d",roof:"#b7a381",roofs:["#b5a384","#c6b698","#9c9284","#a87f5f","#8c867d","#b89a72","#a5967f","#7f766c"],concrete:"#a39782",shutter:"#2f7268",asphalt:"#6f675d",lane:"#efe6cf",side:"#b7a585",curb:"#c9bb9e",paving:"#c0ab88",metal:"#9a9b92",dark:"#3a352f",tank:"#46606c",tanks:["#d9d2c0","#2b2d2d","#3f6679","#c9c0aa","#8a4b33"],solar:"#22314a",rust:"#7a4426",neon:["#a8402c","#2f6f78","#c08a34"],sign:["#a8402c"],lamp:"#cfc6b0",awning:["#b23b2c","#2f648c","#3f7a4c"],white:"#e8dec8",cars:["#d6cbb4","#8e3527","#4d7078","#b08a45","#77766c","#c9bda4"],trunk:"#7d6244",leaf:["#4f6b34","#5d773a","#456030"],wood:"#8a6840",crate:"#a27a48",sand:["#c0a677","#b39a6d","#cbb287"],barrier:["#b8ab94","#b5562a"],water:"#7f9d90",cloth:["#b23b2c","#2f648c","#c9963a","#e8dec8","#3f7a4c","#8d4f6a","#d08a5a"]},Bd={skin:["#5d604a","#6b614d","#515844","#6f594d"],tops:["#3f1e18","#2f2b27","#4a392b","#262c2e","#594636","#2a1916","#373a30","#5a2e24"],legs:["#2b2d33","#3b322a","#26262a","#443a30"]},B1=Zt.free?840:528,Dh=Zt.free?`uniform sampler2D tOut;float outside(vec2 p){return texture(tOut,p/${Zt.size}.+.5).r*255.-20.;}`:"float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}",Lh=(i,e,t)=>{let n=new Qn(new Uint8Array([i,e,t,255]),1,1);return n.needsUpdate=!0,n},Og=As?[.04,.047,.06]:[.128,.081,.044],Hd={tDust:{value:Lh(0,0,0)},tGround:{value:Lh(0,0,0)},tStain:{value:Lh(0,0,0)},tSh:{value:null},uShM:{value:new ht},uShK:{value:0},uHaze:{value:new Se(zg.haze)},uPall:{value:new Se(...As?Og:[.128,.081,.044])},uDBox:{value:new vt(-B1/2,-B1/2,1/B1,1/B1)}},Bg=800,Nh=`uniform vec4 uBeam;uniform vec2 uBeamK,uTw;
float ray(vec2 d,vec2 q){float al=dot(d,q);if(al<=0.)return 0.;float ac=(q.x*d.y-q.y*d.x)/(2.6+al*.15);return exp(-2.2*ac*ac)*smoothstep(8.,46.,al)*(1.-smoothstep(196.,290.,al));}
float beamAt(vec2 p){vec2 q=p-uTw;return uBeamK.x*ray(uBeam.xy,q)+uBeamK.y*ray(uBeam.zw,q);}`,Gd=`${Nh}
uniform sampler2D tDyn,tDynD,tDust;uniform vec4 uDB,uDBox;uniform float uClk,uShK;uniform mat4 uShM;uniform sampler2DShadow tSh;uniform vec3 uHaze,uPall;
${Dh}`,Vd=`
  vec2 dzW=texture(tN3,vec3(vWP.xz*.0047+uClk*vec2(.0016,-.001),uClk*.003)).rg-.5;
  float dz=texture(tDust,(vWP.xz+dzW*vec2(34.,22.)-uDBox.xy)*uDBox.zw).r,dh=dz*exp(-max(vWP.y-16.,0.)*.045); // dh: tall things (the lighthouse) rise out of it into the sun
`;var Wd="diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15)))*vec3("+(As?".62,.68,.78":"1.05,.9,.72")+"),dh*.72);",qd=i=>`{
  vec3 wn=normalize(vWN);float sh=1.;
  if(uShK>0.){vec4 sc=uShM*vec4(vWP+wn*.10,1.);vec2 e=min(sc.xy,1.-sc.xy);float ed=min(e.x,e.y);
    if(ed>0.&&sc.z<1.){vec2 t=1./vec2(textureSize(tSh,0));float s=texture(tSh,vec3(sc.xy+t*vec2(-.5,-.9),sc.z))+texture(tSh,vec3(sc.xy+t*vec2(.9,-.5),sc.z))+texture(tSh,vec3(sc.xy+t*vec2(.5,.9),sc.z))+texture(tSh,vec3(sc.xy+t*vec2(-.9,.5),sc.z));sh=mix(1.,s*.25,smoothstep(0.,.04,ed)*uShK);}}
  float sk=sh*(1.-.9*dh);reflectedLight.directDiffuse*=sk;reflectedLight.directSpecular*=sk;
  reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(${As?".52,.56,.64":".98,.74,.50"}),dz)*${i}${As?"*(1.+vec3(1.25,1.,.60)*(1.-smoothstep(1.2,5.,vWP.y)))":""};
  vec2 dq=(vWP.xz-uDB.xy)*uDB.zw;vec3 dc=texture(tDyn,dq).rgb;
  if(dc.r+dc.g>.02){
    vec4 dd=texture(tDynD,dq);dc*=.26*exp(-max(vWP.y-5.,0.)*.09);vec3 ld=normalize(dd.xyz+vec3(0.,.0005-dd.w*max(vWP.y-2.,0.)*.06,0.));
    reflectedLight.directDiffuse+=diffuseColor.rgb*dc*RECIPROCAL_PI*max(dot(wn,ld)*.85+.15,0.);
  }
  if(uBeamK.x+uBeamK.y>.001){
    vec2 bq=vWP.xz-uTw;float bk=beamAt(vWP.xz);if(bk>.001)reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.93,.74)*bk*mix(.30,.62,dz)*max(dot(wn,normalize(vec3(-bq.x,38.-vWP.y,-bq.y)))*.8+.2,0.);
  }}`,Xd=i=>`{
  outgoingLight=mix(uPall*(.75+.45*texture(tN3,vWP*.011).r),outgoingLight,mix(.2,1.,SEEN));                       // whom nobody can see is a shape in the dust and nothing more (look.js: SEEN)
  float b=texture(tN3,vec3(vWP.xz*.0031+uClk*vec2(.0042,-.0026),uClk*.004)).r;
  float k=dz*${[".66",".40",".27"][+i]}*(.45+.95*smoothstep(.36,.62,b))*exp(-max(vWP.y-3.,0.)*.018);
  outgoingLight=mix(outgoingLight,uPall*(.55+.95*b),min(k,.86));
  outgoingLight=mix(outgoingLight,${As?"vec3(.012,.016,.024)":"uHaze"},smoothstep(14.,190.,outside(vWP.xz))*.86);}`,Hg=`vec3 tl(vec2 p,float s,float o){return vec3(p.x*s,dot(p,vec2(.371,.233))*s+o,p.y*s);}
`,Yd=`{vec4 bl=texture(tStain,(P-uDBox.xy)*uDBox.zw);if(bl.r+bl.a>.012){float q=fbm(tl(P,1.9,3.)),e=fbm(tl(P,.52,9.)),pool=smoothstep(.36,.60,bl.a+(q-.5)*.62),old=smoothstep(.06,.62,bl.r+(e-.5)*.55)*(.42+.58*smoothstep(.36,.60,q))*smoothstep(.02,.10,bl.r);
  vec3 dry=mix(vec3(.150,.052,.032),vec3(.105,.026,.017),pool),wet=vec3(.135,.012,.010);diffuseColor.rgb=mix(diffuseColor.rgb,mix(dry,wet,bl.g*pool)*(.65+.7*q),max(pool*.90,old*.76));}}`,jd=Yd,Gg=`vec2 P=vWP.xz;float n=fbm(tl(P,.5,0.)),m=fbm(tl(P,.085,7.)),big=vn(tl(P,.021,3.)),fine=vn(tl(P,5.5,1.));vec4 gm=texture(tGround,P/${Bg.toFixed(1)}+.5);float ao=smoothstep(.02,.55,gm.r);
  vec3 sand=mix(vec3(.335,.250,.160),vec3(.52,.415,.285),m*.65+big*.45)*(.78+.42*n);
  if(vWP.y<.1){
    float paint=step(.6,diffuseColor.r),road=smoothstep(.3,.62,gm.g+(n-.5)*.55);
    vec3 as=mix(vec3(.165,.150,.138),vec3(.265,.240,.212),n*.7+big*.4)*(.86+.28*fine);
    float patchy=smoothstep(.60,.63,vn(tl(P,.19,21.)));as*=1.-.26*patchy;
    float ck=abs(fbm(tl(P,.31,5.))-.5);as*=1.-.42*(1.-smoothstep(.0,.009,ck))*smoothstep(.50,.62,vn(tl(P,.27,51.)));
    as=mix(as,vec3(.36,.345,.30)*(.8+.4*fine),paint*smoothstep(.36,.60,n+.16*m)*.85);
    float drift=smoothstep(.50,.80,gm.b*.55+m*.62+(n-.5)*.5);as=mix(as,sand*.92,drift*.78);
    diffuseColor.rgb=mix(sand,as,road);
  }else{
    vec2 g=P/1.6,c=floor(g),f=abs(fract(g)-.5),w=fwidth(g);float j=smoothstep(.5-.035-w.x,.5-.02,f.x)+smoothstep(.5-.035-w.y,.5-.02,f.y);j=min(j,1.)*(1.-smoothstep(.25,.6,max(w.x,w.y)));
    vec3 sl=diffuseColor.rgb*(.72+.36*h31(vec3(c,3.)))*(.66+.62*n)*(.80+.36*big);sl=mix(sl,sl*.60,j*smoothstep(.30,.62,n+.25*big)*.8);
    float gone=step(.93,h31(vec3(c,9.)));sl=mix(sl,sand*.7,gone*.75);
    sl=mix(sl,sand,smoothstep(.40,.62,m*.62+n*.42)*.85);sl*=1.-.34*smoothstep(.58,.72,fbm(tl(P,.24,31.)));
    diffuseColor.rgb=sl;
  }
  diffuseColor.rgb*=1.-.52*ao;${Yd}`,Zd=`float side=step(.5,1.-abs(normalize(vWN).y));float n=fbm(vWP*.83),m=fbm(vWP*.17+3.);
  if(side>.5){
    float st=fbm(vec3(vWP.x*2.3,vWP.y*.13,vWP.z*2.3));diffuseColor.rgb*=mix(.80,1.14,n)*mix(.86,1.12,m)*(smoothstep(.22,.55,st)*.30+.72);
    float ft=1.-smoothstep(0.,2.6,vWP.y+(n-.5)*2.4);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.60,.50,.40),ft*.8);
    float pf=fbm(vWP*.41+11.)+.05*fbm(vWP*2.7);float pl=smoothstep(.695,.705,pf),rim=smoothstep(.675,.695,pf)*(1.-pl);
    vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.4,vWP.y*5.5);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);float br=step(bf.x,.45)*step(bf.y,.40);
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.25*rim),vec3(.30,.185,.120)*(.65+.6*h31(vec3(floor(bu),1.)))*(.55+.45*br),pl);
  }`,Vg=Zd+`else{
    vec2 P=vWP.xz;float a=fbm(tl(P,.36,2.)),b=fbm(tl(P,.11,9.)),c=vn(tl(P,3.6,4.));
    diffuseColor.rgb*=mix(.66,1.20,a)*(.86+.24*c);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.34,.23),smoothstep(.50,.66,b)*.45);
    vec2 g=P/2.45,cc=floor(g),ff=abs(fract(g)-.5),w=fwidth(g);diffuseColor.rgb*=.90+.17*h31(vec3(cc,7.));diffuseColor.rgb*=1.-.30*max(smoothstep(.478-w.x,.49,ff.x),smoothstep(.478-w.y,.49,ff.y))*smoothstep(.36,.6,a)*(1.-smoothstep(.12,.4,max(w.x,w.y)));
    diffuseColor.rgb*=1.-.42*smoothstep(.56,.70,fbm(tl(P,.27,41.)));
  }`,Wg=Zd+`
  if(side>.5){
    bool xw=abs(vWN.x)>.5;float U=xw?vWP.z:vWP.x,pn=floor((xw?vWP.x:vWP.z)*.5+.3);vec2 cell=vec2(floor(U/3.),floor(vWP.y/3.2)),f=vec2(fract(U/3.)*3.-1.5,fract(vWP.y/3.2)*3.2),aa=max(vec2(fwidth(U),fwidth(vWP.y)),vec2(.004));
    float s1=h31(vec3(cell,pn+(xw?37.:0.))),s2=h31(vec3(cell.yx+5.,pn+3.)),s3=h31(vec3(cell+17.,pn+9.)),fh=h31(vec3(pn,floor(U/24.),xw?2.:7.)),lee=xw?1.:-1.;
    #define RECT(cx,cy,hx,hy) (clamp((hx-abs(f.x-(cx)))/aa.x+.5,0.,1.)*clamp((hy-abs(f.y-(cy)))/aa.y+.5,0.,1.))
    vec3 paint=fh<.34?vec3(.055,.215,.195):fh<.56?vec3(.10,.225,.12):fh<.74?vec3(.11,.215,.29):fh<.88?vec3(.24,.125,.065):vec3(.30,.245,.16);paint*=.72+.62*fbm(vWP*1.9+5.);
    if(cell.y>.5){
      float has=step(.13,s3),shd=RECT(-.10*lee,1.72,.74,1.00)*has;                                  // soft shade round the opening
      vec3 lime=diffuseColor.rgb*1.12+.03;diffuseColor.rgb=mix(diffuseColor.rgb,lime,RECT(0.,1.84,.82,1.04)*has*.8);
      float gl=RECT(0.,1.84,.60,.84)*has,shut=step(.62,s1),open=step(s1,.44);
      vec3 g=mix(vec3(.030,.034,.036),vec3(.115,.135,.150),smoothstep(-.2,1.6,f.y-1.+f.x*.5)*step(.4,s2));g=mix(g,vec3(.33,.27,.20),step(.80,s2)*step(0.,f.x*lee)*.8);
      float mu=max(RECT(0.,1.84,.028,.84),RECT(0.,2.10,.60,.028));g=mix(g,paint*1.15,mu);
      float lou=.62+.38*smoothstep(.22,.5,abs(fract(f.y*7.)-.5));vec3 sl=paint*lou*(1.-.45*RECT(0.,1.84,.03,.84));
      vec3 w=mix(g,sl,shut);w*=1.-.55*(1.-smoothstep(.05,.34,2.68-f.y))*(1.-shut)-.35*(1.-smoothstep(.02,.24,.60+f.x*lee))*(1.-shut);
      diffuseColor.rgb=mix(diffuseColor.rgb,w,gl);
      float pr=(RECT(-.94,1.84,.30,.86)+RECT(.94,1.84,.30,.86))*open*has,ps=(RECT(-.94-.09*lee,1.74,.33,.88)+RECT(.94-.09*lee,1.74,.33,.88))*open*has;
      diffuseColor.rgb*=1.-.40*max(ps-pr,0.);diffuseColor.rgb=mix(diffuseColor.rgb,paint*lou*1.12,pr);
      diffuseColor.rgb*=1.-.42*RECT(0.,.74,.80,.10)*has;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.44,.34),RECT(0.,.90,.86,.07)*has);
      diffuseColor.rgb*=1.-.30*has*(1.-smoothstep(.0,.55,abs(f.x)-.1+.3*n))*smoothstep(.7,.1,f.y)*step(.35,s2);      // drips under the sill
    }else{
      float ar=RECT(0.,1.28,1.16,1.18),kind=s1,bar=.66+.34*smoothstep(.12,.42,abs(fract(vWP.y*3.4)-.5));
      vec3 roll=mix(paint,mix(vec3(.30,.27,.22),vec3(.34,.15,.08),step(.5,s2)),step(.45,s3))*bar*(.75+.5*fbm(vWP*1.4+2.)),d=kind<.52?roll:kind<.80?vec3(.030,.026,.022)+vec3(.13,.09,.055)*smoothstep(1.2,.1,f.y):paint*(.6+.4*step(.05,abs(fract(f.x*2.4)-.5)));
      float nar=step(.80,kind),dw=mix(ar,RECT(0.,1.14,.62,1.06),nar);d*=1.-.5*(1.-smoothstep(.04,.40,2.42-f.y));
      diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.25*(RECT(-.07*lee,1.24,1.26,1.26)-ar)*(1.-nar)),d,dw);
      vec3 sg=s2<.3?vec3(.36,.075,.045):s2<.55?vec3(.05,.19,.23):s2<.8?vec3(.42,.27,.07):vec3(.46,.40,.30);float sb=RECT(0.,2.84,1.30,.22)*step(.35,s3);sg*=.7+.6*fbm(vWP*2.3+8.);
      sg=mix(sg,vec3(.62,.55,.42),step(.42,h31(vec3(floor(vec2(f.x*5.,f.y*6.)),s2*40.)))*RECT(0.,2.84,1.0,.10)*.75);diffuseColor.rgb=mix(diffuseColor.rgb,sg,sb);
    }
    diffuseColor.rgb*=1.-.22*RECT(0.,3.10,3.,.10);
  }`,qg="float up=smoothstep(.35,.9,normalize(vWN).y);",$d={wall:{color:Vg},facade:{color:Wg},ground:{color:Gg},metal:{color:qg+"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.72,1.18,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.085,.035),smoothstep(.60,.72,fbm(vWP*2.6+4.))*.65);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.35,.22),up*smoothstep(.40,.66,fbm(vWP*.7+9.))*.42);",rough:"roughnessFactor*=.8+.5*fbm(vWP*1.3);"},soft:{color:"diffuseColor.rgb*=mix(.70,1.22,fbm(vWP*3.));"},leaf:{color:"diffuseColor.rgb*=mix(.55,1.35,fbm(vWP*2.4));"},tower:{color:"diffuseColor.rgb*=mix(.80,1.08,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));float tp=smoothstep(.61,.63,fbm(vWP*.8+4.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),tp*.6);"},cloth:{color:"float cn=fbm(vWP*2.1);diffuseColor.rgb*=mix(.74,1.16,cn);if(dz>.3&&fbm(vWP*1.25+4.)>.86-dz*.34)discard;"},glass:{},water:{color:"diffuseColor.rgb*=.7+.6*fbm(vWP*vec3(.35,1.,1.1)+vec3(uClk*.05,0.,uClk*.02));"},uMetal:{color:"diffuseColor.rgb*=mix(.8,1.12,fbm(vWP*2.2));"},horde:{color:"diffuseColor.rgb*=mix(.62,1.2,fbm(vWP*4.))*mix(.42,1.,smoothstep(0.,1.4,vWP.y));"},glow:{emit:"totalEmissiveRadiance+=diffuseColor.rgb*(vWP.y>30.?1.2:.05);"}},Kd=`
uniform sampler2D tGround,tStain;
`+Hg;var jx=Pt&&Zt.free?{time:"day",sprayColor:[.42,.44,.48],dustColor:[.36,.39,.44],smokeColor:[.07,.078,.09]}:Pt?{time:"day",sprayColor:[.56,.44,.29],dustColor:[.56,.44,.29],smokeColor:[.13,.11,.095]}:{time:"night",sprayColor:[.3,.36,.44],dustColor:[.1,.085,.07],smokeColor:[.03,.034,.042]},js=(i,e,t)=>{let n=new Qn(new Uint8Array([i,e,t,255]),1,1);return n.needsUpdate=!0,n};var Xg=Zt.zones.length,af=Xg+Zt.GATES.length,Zx=af+1,Yg=af+2,of=Yg<64?64:128,Fh=Zt.size,jg=new Uint8Array(of*4).fill(127),lf=new Qn(jg,of,1);lf.needsUpdate=!0;var Oh={uClk:{value:0},tCirc:{value:lf},tLamp:{value:js(127,127,0)},uLB:{value:new vt(0,0,1,1)},uDay:{value:0},uBeam:{value:new vt(0,1,0,-1)},uBeamK:{value:new ye(0,0)},uTw:{value:new ye(2,0)},tDyn:{value:js(0,0,0)},tDynD:{value:js(0,0,0)},uDB:{value:new vt(0,0,1,1)},uXr:{value:new vt(0,0,50,0)},tWalk:{value:js(0,0,0)},tBlood:{value:js(0,0,0)},tSeen:{value:js(255,255,255)},tOut:{value:js(0,0,0)}},H1=`uniform sampler2D tSeen;
#define SEEN_AT(p) textureLod(tSeen,((p)+`+Fh/2+".)/"+Fh+`.,0.).r
`,cf=`
#ifndef SEEN
#define SEEN 1.
#endif
#define DIM .4
`,Zg=`${Nh}
uniform sampler2D tLamp,tDyn,tDynD,tBlood;uniform vec4 uLB,uDB;uniform float uDay,uClk;${cf}${Dh}`,$g=(i,e)=>`{
  float sn=max(SEEN,uDay);
  vec3 wn=normalize(vWN);vec2 pw=texture(tLamp,(vWP.xz-uLB.xy)*uLB.zw).rg*2.;float amb=mix(mix(${e?".34,1.":".62,1.55"},min(pw.g,1.)),1.,uDay);
  amb*=1.-.68*smoothstep(0.,45.,outside(vWP.xz))*(1.-uDay);
  amb=mix(min(amb,${e?".34":".62"})*DIM,amb,sn);reflectedLight.directDiffuse*=amb;reflectedLight.indirectDiffuse*=amb;reflectedLight.directSpecular*=amb;
  vec3 eye=normalize(cameraPosition-vWP);
  vec3 vq=(vWP+wn*.4-vec3(${mi.min.map(t=>t.toFixed(1)).join()}))/vec3(${mi.size.map(t=>t.toFixed(1)).join()});
  if(all(greaterThan(vq.xz,vec2(0.)))&&all(lessThan(vq.xz,vec2(1.)))){
    vec3 vc=texture(tVC,vq).rgb*(1.-smoothstep(.85,1.1,vq.y))*pw.r*mix(.06,1.,sn),vd=texture(tVD,vq).xyz*2.-1.;
    reflectedLight.directDiffuse+=diffuseColor.rgb*vc*RECIPROCAL_PI*max(dot(wn,vd)*.85+.15,0.);
    ${i?"vec3 hv=normalize(eye+normalize(vd+.0001));float gl=1.-roughnessFactor;reflectedLight.directSpecular+=vc*pow(max(dot(wn,hv),0.),mix(6.,90.,gl))*gl*gl*.22;":""}
  }
  vec2 dq=(vWP.xz-uDB.xy)*uDB.zw;vec4 dy=texture(tDyn,dq);vec3 dc=dy.rgb;
  if(dc.r+dc.g>.004){
    vec4 dd=texture(tDynD,dq);dc*=exp(-max(vWP.y-5.,0.)*.09);vec3 ld=normalize(dd.xyz+vec3(0.,.0005-dd.w*max(vWP.y-2.,0.)*.06,0.));
    reflectedLight.directDiffuse+=diffuseColor.rgb*dc*RECIPROCAL_PI*max(dot(wn,ld)*.85+.15,0.);
    ${i?"float gm=1.-roughnessFactor;reflectedLight.directSpecular+=dc*(1.-.9*min(dy.a/max(dot(dy.rgb,vec3(.4,.5,.1)),.001),1.))*pow(max(dot(wn,normalize(eye+ld)),0.),mix(6.,70.,gm))*gm*gm*.2;":""}
  }
  if(uBeamK.x+uBeamK.y>.001){
    vec2 bq=vWP.xz-uTw;float bk=beamAt(vWP.xz);if(bk>.001)reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.5,.45,.35)*bk*max(dot(wn,normalize(vec3(-bq.x,38.-vWP.y,-bq.y)))*.8+.2,0.);
  }}`,Bh=`
uniform vec4 uXr;uniform sampler2D tWalk;`,Uh=(i="1.6",e="uXr.z")=>`if(uXr.w>0.&&vWP.y>${i}){vec3 xr=vWP-cameraPosition;vec2 xg=vWP.xz+xr.xz*((.8-vWP.y)/xr.y);float xm=distance(vWP.xz,uTw)<${Zt.free?"19.":"11."}?15.:${e},xk=texture2D(tWalk,xg/${Fh}.+.5).r*(1.-smoothstep(xm*.72,xm,distance(xg,uXr.xy)))*uXr.w;
  float xn=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(xk>.46+xn*.03)discard;}`,Hh={true:Uh(),high:Uh("9."),near:Uh("1.6","12.")};var Kg=30,hf=`
attribute float aZ;uniform sampler2D tCirc;varying float vPow;`,uf=`
vPow=texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.;`;function Gh(i,{color:e="",rough:t="",emit:n=""},{xray:s=!1,power:r=!1,dusk:a=!0,thin:o=!1}={}){return Pt?Qg(i,{color:e,rough:t,emit:n},{xray:s,thin:o}):(i.onBeforeCompile=l=>{l.uniforms.tN3={value:Jr},Object.assign(l.uniforms,co,Oh),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?hf:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`+(r?uf:"")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?"varying float vPow;":"")+A1+Zg+Yr+(s?Bh:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?Hh[s]:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <opaque_fragment>",(a?`outgoingLight=mix(outgoingLight,vec3(.0035,.0062,.011),smoothstep(35.,165.,outside(vWP.xz))*.96*(1.-uDay));
`:"")+"#include <opaque_fragment>").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+$g(i.isMeshStandardMaterial,!a))},i.customProgramCacheKey=()=>"game"+e+t+n+s+r+a,i)}var Jg=/tGround|tl\(/;function Qg(i,{color:e,rough:t,emit:n},{xray:s,thin:r}){return i.onBeforeCompile=a=>{a.uniforms.tN3={value:Jr},Object.assign(a.uniforms,Oh,Hd),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+cf+Gd+Yr+(Jg.test(e)?Kd:"")+(s?Bh:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?Hh[s]:"")+Vd).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+Wd+n).replace("#include <opaque_fragment>",Xd(r)+`
#include <opaque_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+qd(r===2?"1.45":"1."))},i.customProgramCacheKey=()=>"day"+e+t+n+s+r,i}var xo={xray:!0},vo={xray:"high"},bt=(i,e,t)=>Gh(new zs({vertexColors:!0,...i}),e,t),df=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,e6=i=>df+`
  vec3 fEm=vec3(0.);
  if(side>.5){
    bool xw=abs(vWN.x)>.5;float U=xw?vWP.z:vWP.x,pn=floor((xw?vWP.x:vWP.z)*.5+.3);vec2 cell=vec2(floor(U/3.),floor(vWP.y/3.2)),f=vec2(fract(U/3.)*3.-1.5,fract(vWP.y/3.2)*3.2),aa=max(vec2(fwidth(U),fwidth(vWP.y)),vec2(.004));
    float s1=h31(vec3(cell,pn+(xw?37.:0.))),s2=h31(vec3(cell.yx+5.,pn+3.));
    #define RECT(cx,cy,hx,hy) (clamp((hx-abs(f.x-(cx)))/aa.x+.5,0.,1.)*clamp((hy-abs(f.y-(cy)))/aa.y+.5,0.,1.))
    vec3 warm=mix(vec3(1.,.50,.16),vec3(1.,.72,.38),s2);
    if(cell.y>.5){
      float fr=RECT(0.,1.82,.80,1.02),gl=RECT(0.,1.84,.62,.84),mu=RECT(0.,1.98,.62,.04),sh=RECT(0.,2.60,.62,.12),si=RECT(0.,.78,.92,.09);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.32,.26)*(.6+.6*n),max(fr,si));
      vec3 g=vec3(.012,.018,.026)+vec3(.05,.07,.09)*uDay;diffuseColor.rgb=mix(diffuseColor.rgb,g,gl*(1.-mu));
      float on=step(1.-${i.toFixed(3)},s1);float cur=step(.5,s2)*step(0.,f.x);fEm=warm*on*gl*(1.-mu)*(1.-sh*.6)*(1.-cur*.55)*.86;
      diffuseColor.rgb*=1.-.55*RECT(0.,.60,.95,.10);
    }else{
      float wi=RECT(0.,1.35,1.22,1.2),bar=.6+.4*step(.18,abs(fract(vWP.y*3.2)-.5));
      float open=step(1.-${(i*2.2).toFixed(3)},s1);vec3 shut=vec3(.10,.115,.12)*bar;
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(shut,vec3(.02),open),wi);fEm=warm*open*wi*.84*(1.-.85*RECT(.35,1.35,.03,1.2));
      float sg=RECT(0.,2.86,1.35,.2);vec3 neon=s2<.33?vec3(1.,.22,.12):s2<.6?vec3(.12,.62,.9):vec3(1.,.6,.18);diffuseColor.rgb=mix(diffuseColor.rgb,neon*.12,sg);fEm+=neon*sg*open*.75;
    }
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.31,.26)*(.5+.6*n),RECT(0.,.05,3.,.12)*.8);
  }`,t6=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,Jd="roughnessFactor*=.55+.6*fbm(vWP*1.3);",n6=(i,e)=>{let t=new bn({vertexColors:!0});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,Oh),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`+hf).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`+uf),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying float vPow;uniform vec2 uTw;`+Bh).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+Hh.high).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=max(vPow*${i.toFixed(2)},.03);`)},t.customProgramCacheKey=()=>"gameglow"+i,t},ff="vec4 bl=texture(tBlood,(vWP.xz-uLB.xy)*uLB.zw);float bk=0.;",pf=`if(bl.r+bl.a>.012){vec2 bp=vWP.xz;float q=fbm(vec3(bp.x*1.9,dot(bp,vec2(.70,.44))+3.,bp.y*1.9))*.62+fbm(vec3(bp.x*6.1,dot(bp,vec2(2.26,1.42)),bp.y*6.1))*.38,e=fbm(vec3(bp.x*.52,dot(bp,vec2(.19,.12))+9.,bp.y*.52));
  float s=bl.a+(q-.5)*1.05,pool=smoothstep(.30,.62,s),deep=smoothstep(.52,1.02,s),old=smoothstep(.04,.62,bl.r+(e-.5)*.55)*(.30+.70*smoothstep(.36,.62,q))*smoothstep(.02,.10,bl.r);
  vec3 film=diffuseColor.rgb*vec3(.52,.058,.052)+vec3(.010,.0,.0);bk=max(pool,old*.82);diffuseColor.rgb=mix(diffuseColor.rgb,mix(film,vec3(.050,.0032,.0036),max(deep*.92,old*.45)),bk);}`,Qd=()=>({wall:bt({roughness:.92},{color:df},xo),facade:bt({roughness:.9},{color:e6(.15),emit:"totalEmissiveRadiance+=fEm*vPow;"},{xray:!0,power:!0}),ground:bt({roughness:.62},{color:ff+"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));"+pf,rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));roughnessFactor=mix(roughnessFactor,mix(.42,.20,bl.g),bk);"}),metal:bt({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:Jd},vo),soft:bt({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:Jd}),leaf:bt({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"},{xray:"near"}),tower:bt({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=vPow*diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"},{xray:!0,power:!0}),cloth:bt({roughness:.7,side:Qt},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"},xo),glass:bt({roughness:.12,metalness:.3},{}),water:bt({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4)+vec3(uClk*.12,0.,uClk*.05));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)+vec3(0.,uClk*.5,uClk*.16)));"}),uMetal:bt({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:t6(".26")}),horde:Gh(new ti({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"},{dusk:!1}),glow:n6(1.7),eyes:new bn({color:new Se(3,3,3)})}),ef={side:Qt},Vn=$d,tf=()=>({wall:bt({roughness:.95},Vn.wall,xo),facade:bt({roughness:.92},Vn.facade,xo),ground:bt({roughness:.97},Vn.ground),metal:bt({roughness:.6,metalness:.15},Vn.metal,vo),soft:bt({roughness:.88},Vn.soft),leaf:bt({roughness:.75,...ef},Vn.leaf,{xray:"near"}),tower:bt({roughness:.85},Vn.tower,xo),cloth:bt({roughness:.85,...ef},Vn.cloth,vo),glass:bt({roughness:.18,metalness:.3},Vn.glass),water:bt({roughness:.3,metalness:.1},Vn.water),uMetal:bt({roughness:.55,metalness:.1},Vn.uMetal,{thin:2}),horde:Gh(new ti({vertexColors:!0}),Vn.horde,{thin:1}),glow:bt({roughness:.6},Vn.glow,vo),eyes:new bn({color:"#000000"})}),i6=`float cE=0.;
#ifdef USE_COLOR_ALPHA
cE=1.-vColor.a;
#endif
`,zh="fract(sin(dot(floor(pj),vec2(12.9898,78.233)))*43758.5453)",nf=i6+`if(cE>.5)diffuseColor.rgb*=${Pt?".75":".12"};else{vec3 cn=normalize(vWN);if(abs(cn.y)<.5){vec2 pj=vec2(dot(vWP.xz,normalize(vec2(cn.z,-cn.x)))/4.8,vWP.y/3.2),pq=abs(fract(pj)-.5),pf=fwidth(pj);
    diffuseColor.rgb*=(1.-.30*max(smoothstep(.488-pf.x,.494,pq.x),smoothstep(.484-pf.y,.492,pq.y))*(1.-smoothstep(.1,.4,max(pf.x,pf.y))))*(.93+.14*${zh})*mix(.96,1.04,vn(vWP*.83));
    diffuseColor.rgb*=1.-.34*(1.-smoothstep(0.,2.6,vWP.y));
  }else{vec2 pj=vWP.xz/4.8,pq=abs(fract(pj)-.5),pf=fwidth(pj);diffuseColor.rgb*=(1.-.15*max(smoothstep(.488-pf.x,.494,pq.x),smoothstep(.488-pf.y,.494,pq.y))*(1.-smoothstep(.1,.4,max(pf.x,pf.y))))*(.95+.08*${zh})*mix(.95,1.05,vn(vWP*.36));}}`,s6=Pt?"totalEmissiveRadiance+=diffuseColor.rgb*cE*.10;":"totalEmissiveRadiance+=vColor.rgb*cE*1.15*vPow;",sf=`
#ifdef USE_COLOR_ALPHA
${s6}
#endif
`,rf=`{float oz=outside(vWP.xz);vec2 pj=vWP.xz/6.,pq=abs(fract(pj)-.5),pf=fwidth(pj);float jt=max(smoothstep(.494-pf.x*1.5,.5,pq.x),smoothstep(.494-pf.y*1.5,.5,pq.y))*(1.-smoothstep(.05,.25,max(pf.x,pf.y)));
  diffuseColor.rgb*=(1.-.30*jt)*(.94+.10*${zh})*mix(.90,1.08,fbm(vWP*vec3(.5,1.,.5)));diffuseColor.rgb*=1.-.20*smoothstep(.58,.74,fbm(vWP*.21+31.));
  diffuseColor.rgb=mix(diffuseColor.rgb,${Pt?"vec3(.030,.034,.042)":"vec3(.020,.023,.029)"}*(.7+.6*fbm(vWP*.31+3.)),smoothstep(1.,16.,oz)*.86);}`,r6=i=>{let e=i.onBeforeCompile,t=i.customProgramCacheKey;return i.onBeforeCompile=(n,s)=>{e(n,s),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aT;uniform vec4 uXr;varying float vSink;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      {vec2 sd=aT.xy-uXr.xy;vSink=uXr.w*(1.-smoothstep(aT.z+22.,aT.z+38.,abs(sd.x)))*smoothstep(-24.-aT.z,-12.-aT.z,sd.y)*(1.-smoothstep(24.+aT.z+aT.w*.7,38.+aT.z+aT.w*.7,sd.y));}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vSink;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vWP.y>${Kg}.&&vSink>.02&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))<vSink*1.02)discard;`)},i.customProgramCacheKey=()=>t.call(i)+"sink",i},a6=i=>{let e={color:nf,emit:sf},t={xray:!0,power:!0};return Object.assign(i,{wall:bt({roughness:.9},e,t),hi:r6(bt({roughness:.9},e,t)),tower:bt({roughness:.8},Pt?e:{color:nf,emit:sf+"totalEmissiveRadiance+=vPow*diffuseColor.rgb*(1.-cE)*vec3(1.,.80,.55)*mix(.50,.10,smoothstep(8.,70.,vWP.y))*(.55+.45*abs(normal.z));"},t),ground:bt({roughness:.8},Pt?{color:"vec2 P=vWP.xz;"+rf+jd}:{color:ff+rf+pf,rough:"roughnessFactor=mix(.42,.88,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));roughnessFactor=mix(roughnessFactor,mix(.42,.20,bl.g),bk);"}),...Pt?{water:bt({roughness:.35,metalness:.1},{color:"diffuseColor.rgb*=.80+.40*fbm(vec3(vWP.x*.10,uClk*.05,vWP.z*.16));"})}:{},metal:bt({roughness:.55,metalness:.2},{color:"diffuseColor.rgb*=mix(.84,1.10,vn(vWP*2.2));"},vo),soft:bt({roughness:.85},{color:"diffuseColor.rgb*=mix(.80,1.12,fbm(vWP*3.));"}),leaf:bt({roughness:.75,flatShading:!0},{color:"diffuseColor.rgb*=mix(.6,1.3,fbm(vWP*2.4));"},{xray:"near"})})},o6=Zt.free?a6(Pt?tf():Qd()):Pt?tf():Qd();if(Zt.free)for(let i of["wall","hi","tower"])o6[i].shadowSide=Qt;var vi=Ts.n,as=vi*2,_i=256,G1=4096,Wn=24,Zs=16,_o=8,Vh=`
#define LEG .8
#define STANCE_W .56
#define STANCE_R .42
uniform vec2 uSpd;
// stride angle for this body at this speed (in a hurry the steps get longer, not only quicker), and metres per walk cycle: a planted foot must move back exactly as fast as the body moves forward
float gait(float seed,float run,float v){float a=mix(.32+.18*hh(seed+5.),.6+.14*hh(seed+5.),run);float q=v/mix(uSpd.x,uSpd.y,run);return (.1+(a-.1)*min(1.,q*1.25))*(1.+.45*clamp((q-1.6)*.8,0.,1.));}
float stride(float a,float run){return 2.*LEG*sin(a)/mix(STANCE_W,STANCE_R,run);}`,V1=`
#define FREE 0
#define ALIVE 1
#define RISE 2
#define OVER 3
#define DEAD 4
#define DROP 5
#define FLAT 6
float hh(float x){return fract(sin(x*91.73+.37)*4375.85);}
struct Body{int mode;float run,ph,head,seed,y,vy,t,air;vec2 p,v;};
Body unpack(uvec4 a,uvec4 b){Body o;vec4 f=uintBitsToFloat(a);o.p=f.xy;o.v=f.zw;o.y=uintBitsToFloat(b.x);o.vy=uintBitsToFloat(b.y);o.t=uintBitsToFloat(b.z);uint k=b.w;
  o.mode=int(k&7u);o.run=float((k>>3)&1u);o.ph=float((k>>4)&511u)/512.;o.head=float((k>>13)&511u)/512.*6.2831853;o.seed=float(k>>22)/1024.;o.air=o.vy!=0.?o.y:0.;return o;}
Body body(highp usampler2D a,highp usampler2D b,int i){ivec2 q=ivec2(i%${_i},i/${_i});return unpack(texelFetch(a,q,0),texelFetch(b,q,0));}`,mf="precision highp float;in float position;void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}",l6=`precision highp float;precision highp int;precision highp usampler2D;precision highp sampler2D;
layout(location=0) out uvec4 o0;layout(location=1) out uvec4 o1;
uniform usampler2D s0,s1,tTable,tPick;uniform sampler2D f0,f1,f2,tDen,tWall;uniform int uA,uB,uB0,uOff,uEv;uniform uint uSeed;uniform float dt,uT,uHaste,uSnap,uLife,uMip,uCells,uPush;uniform vec4 uWin;uniform mat4 uVP;uniform vec4 uE0[${Wn}],uE1[${Wn}],uH0[${Zs}],uH1[${Zs}],uU[${_o}];uniform int uHn,uUn;
${V1}${Vh}
uint rs;float rnd(){rs=rs*747796405u+2891336453u;uint w=((rs>>((rs>>28)+4u))^rs)*277803737u;return float((w>>22)^w)*2.3283064e-10;}
vec2 fuv(vec2 p){return (p+${as}.)/${vi*4}.;}
float wall(vec2 p){return textureLod(tWall,fuv(p),0.).r*8.-2.;}                                          // metres to the nearest wall, negative inside
vec2 away(vec2 p){vec2 g=vec2(wall(p+vec2(.7,0.))-wall(p-vec2(.7,0.)),wall(p+vec2(0.,.7))-wall(p-vec2(0.,.7)));return g/max(length(g),1e-4);}
float den(vec2 p){return textureLod(tDen,(p-uWin.xy)/uWin.z,0.).g;}
vec2 count(vec2 p,float up){return textureLod(tDen,(p-uWin.xy)/uWin.z,uMip+up).rb*uCells;}                // bodies and runners per 4 m cell
float gap(vec2 p){return textureLod(f0,fuv(p),1.).r*64.-count(p,1.).x;}                                   // how many are missing here, smoothed over 8 m
vec2 flowAt(vec2 p){vec2 f=textureLod(f1,fuv(p),0.).rg*2.-1.;float l=length(f);return l<.03?vec2(0.):f/l;}
bool seen(vec2 p){vec4 c=uVP*vec4(p.x,.9,p.y,1.);vec2 q=abs(c.xy)/max(c.w,.001);return c.w>0.&&max(q.x,q.y)<1.06;}
bool inWin(vec2 p){vec2 q=(p-uWin.xy)/uWin.z;return all(greaterThan(q,vec2(.01)))&&all(lessThan(q,vec2(.99)));}
// Closed cells: 1 = solid. .5 = a barricade or a vehicle, whose middle the front row leans on.
bool shut(vec2 p,vec2 fl){vec2 c=(p+${as}.)*.25;float b=texelFetch(f2,ivec2(clamp(c,0.,${vi-1}.)),0).b;if(b<.25)return false;if(b>.75)return true;return dot(fract(c)-.5,fl)>uPush;}
bool gate(vec2 p){float b=texelFetch(f2,ivec2(clamp((p+${as}.)*.25,0.,${vi-1}.)),0).b;return b>.25&&b<.75;}
// Height of the feet on the way over, by metres from the inner edge of the barricade cell outwards: up the heap of bodies, over the wire (2 m), the sandbags and the car, down on our side.
float crest(float f){return f>2.?1.65*(1.-smoothstep(2.1,4.3,f)):f>.3?mix(1.2,1.65,smoothstep(.6,1.8,f)):0.;}
float wants(vec2 p){return texelFetch(f0,ivec2(clamp((p+${as}.)*.25,0.,${vi-1}.)),0).r;}
// The way to the nearest cell that has somebody in the rules, zero when there is none around.
vec2 home(vec2 p){vec2 o=(floor(p*.25)+.5)*4.,r=vec2(0.);float best=99.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 c=o+vec2(float(i),float(j))*4.;if(wants(c)<=0.)continue;vec2 k=clamp(p,c-1.2,c+1.2)-p;float l=length(k);if(l<best){best=l;r=k/max(l,.01);}}return r;}
void save(Body b){uint k=uint(b.mode)|(uint(b.run)<<3)|((uint(fract(b.ph)*512.+rnd())&511u)<<4)|((uint(fract(b.head/6.2831853)*512.+rnd())&511u)<<13)|(uint(b.seed*1024.)<<22);
  o0=floatBitsToUint(vec4(b.p,b.v));o1=uvec4(floatBitsToUint(b.y),floatBitsToUint(b.vy),floatBitsToUint(b.t),k);}
uvec4 A0,A1;void load(int i){if(i>=uB0){A0=uvec4(0u);A1=uvec4(0u);return;}ivec2 q=ivec2(i%${_i},i/${_i});A0=texelFetch(s0,q,0);A1=texelFetch(s1,q,0);}
float ground(vec2 p){return textureLod(tWall,fuv(p),0.).g*8.+textureLod(f2,fuv(p),0.).r*1.6;}
// how: 0 bullets and everything without a cause, 1 explosion, 2 the shell passing through, 3 run over (in the events also 4: bullets, front row first; 5: the shell's strip, everybody in it; 6: a cell that bullets have emptied; 7: nobody dies, these climb over the barricade). Only an explosion lifts anyone, and less and less towards its rim.
void die(inout Body b,vec2 from,vec2 dir,float r,float power,float how){
  vec2 q=b.p-from;float d=length(q)+.01,u=min(d/max(r,.1),1.),a=b.head+(rnd()<.7?3.1416:0.)+(rnd()-.5)*1.6;b.mode=DROP;b.t=-rnd()*.12;b.vy=0.;vec2 f=vec2(sin(a),cos(a)),own=b.v*.15;
  if(how<.5){if(dot(dir,dir)>.1&&rnd()<.75)f=dir+f*.45;b.v=own+dir*(.5+1.7*rnd());}                       // slides less than half a metre
  else if(how<1.5){b.t=-d*.012;f=q/d+dir;if(u<.62+.2*rnd()){float k=power*(1.-u);b.mode=DEAD;b.v=(q/d*(4.+4.*rnd())+dir*(3.+4.*rnd()))*(power*.25+k*.75);b.vy=1.2+k*(4.+4.*rnd());}else b.v=f/max(length(f),.1)*(2.+3.*rnd());}
  else if(how<2.5){b.t=0.;f=dir+f*.25;b.v=dir*(3.+4.*rnd());}
  else{b.t=0.;b.mode=FLAT;b.v=vec2(0.);if(dot(dir,dir)>.1)f=dir+f*.35;}                         // flat along the way the tracks went: gore.js smears that way
  if(wall(b.p+normalize(f+1e-4)*1.7)<.1){f=-f;}b.ph=atan(f.x,f.y)/6.2831853+1.;}
bool strip(vec2 p,vec4 e,vec2 d){vec2 r=p-e.xy;return abs(dot(r,d))<e.z&&abs(dot(r,vec2(-d.y,d.x)))<e.w;}   // e: middle, half length, half width
void main(){
  ivec2 q=ivec2(gl_FragCoord.xy);int i=q.y*${_i}+q.x;o0=uvec4(0u);o1=uvec4(0u);if(i>=uB)return;rs=uint(i)*2654435769u^uSeed;rnd();
  // Keeping the list short without anyone vanishing: a body past the end moves into a free place further down. Both sides work out the same pairing.
  load(i);
  if(i<uA){if(uB>uA&&(A1.w&7u)==0u){int p=uA+(i+uOff)%uA;if(p<uB)load(p);}}
  else{if((A1.w&7u)==0u)return;int r=i-uA;if(r<uA){uvec4 k0=A0,k1=A1;load((r-uOff+uA)%uA);if((A1.w&7u)==0u)return;A0=k0;A1=k1;}}
  Body b=unpack(A0,A1);
  if(b.mode==FREE){                                                       // look for a cell that is short of bodies
    if(i>=uA)return;uint c=texelFetch(tTable,ivec2(int(rnd()*4095.99)&63,int(rnd()*63.99)),0).r;if(c==65535u)return;
    vec2 p=vec2(float(c%${vi}u),float(c/${vi}u))*4.-${as}.+vec2(rnd(),rnd())*4.;if(wall(p)<.4||!inWin(p)||shut(p,flowAt(p)))return;
    vec4 f=texelFetch(f0,ivec2(int(c%${vi}u),int(c/${vi}u)),0);float want=f.r*64.,miss=want-count(p,0.).x;bool vis=uSnap<.5&&seen(p);if(miss<.05)return;
    for(int k=0;k<uHn;k++)if(uH0[k].w>0.?strip(p,uH0[k],uH1[k].xy):distance(p,uH0[k].xy)<uH0[k].z)return;                              // where an explosion has just emptied the street nobody rises: it fills from its edge
    if(!vis){if(rnd()>.9*miss/max(want,.5))return;}else{float g=gap(p);if(g<.7+.15*want||rnd()>g/max(want,.5)*dt*1.2)return;}
    b.mode=vis?RISE:ALIVE;b.p=p;b.run=rnd()<f.g?1.:0.;b.seed=rnd();b.ph=rnd();b.t=0.;b.vy=0.;vec2 fl=flowAt(p);b.v=fl*mix(uSpd.x,uSpd.y,b.run)*uHaste*f.a*3.*(1.-f.b);b.head=atan(fl.x,fl.y)+(rnd()-.5)*.7;b.y=ground(p)-(vis?1.95:0.);save(b);return;
  }
  if(!inWin(b.p))return;
  if(b.mode>=DEAD){
    for(int k=0;k<uEv;k++)if(abs(uE1[k].w-1.)<.5&&b.t>.25&&distance(b.p,uE0[k].xy)<uE0[k].z*.9){float s=b.ph;die(b,uE0[k].xy,uE1[k].yz,uE0[k].z,uE1[k].x*.8,1.);b.ph=s;b.t=.43;}   // a blast throws the fallen too
    b.t+=dt;if(b.t>0.){
      vec2 n=b.p+b.v*dt;float w=wall(n);if(w<.25){n=b.p;b.v*=0.;}b.p=n;float g=ground(n);
      if(b.mode!=DEAD){b.v*=exp(-dt*7.);b.y=max(g,b.y-dt*(1.+9.*b.t));}
      else if(b.vy!=0.||b.y>g+.02){b.vy-=13.*dt;b.y+=b.vy*dt;if(b.y<=g&&b.vy<=0.){b.y=g;b.vy=0.;}}else b.v*=exp(-dt*7.);
      float life=(4.5+hh(b.seed+7.)*3.)*uLife;if(b.t>life){b.vy=0.;b.y=g-(b.t-life)*.3;if(b.t>life+1.6)return;}
    }save(b);return;
  }
  vec4 f=textureLod(f0,fuv(b.p),0.);float J=f.b,want4=texelFetch(f0,ivec2((b.p+${as}.)*.25),0).r*64.,h=b.seed,cnt=max(count(b.p,0.).x,1.),want8=max(textureLod(f0,fuv(b.p),1.).r*64.,0.);
  bool vis=uSnap<.5&&seen(b.p);
  if(b.mode==OVER){if(!vis)return;}
  else if(!vis){if(rnd()<(cnt-want4-.5)/cnt)return;}                           // out of sight the numbers are simply put right
  else{float over=-gap(b.p);if(over>1.+.25*want8&&cnt>want4&&rnd()<over/cnt*dt*mix(.45,.08,textureLod(f1,fuv(b.p),0.).b)){die(b,b.p,vec2(0.),1.,0.,0.);save(b);return;}}
  for(int k=0;k<uEv;k++){if(uE1[k].w>6.5){if(b.mode==ALIVE&&distance(b.p,uE0[k].xy)<uE0[k].z&&rnd()<uE0[k].w){b.mode=OVER;b.t=-rnd()*.9;b.v=uE1[k].yz*(1.15+.6*rnd());}continue;}
    if(uE1[k].w>5.5){vec2 c=abs(b.p-uE0[k].xy);if(max(c.x,c.y)<uE0[k].z){die(b,uE0[k].xy,uE1[k].yz,1.,0.,0.);save(b);return;}continue;}
    if(uE1[k].w>4.5){if(strip(b.p,uE0[k],uE1[k].yz)){die(b,uE0[k].xy,uE1[k].yz,uE0[k].z,1.,2.);save(b);return;}continue;}
    if(uE1[k].w>3.5){ivec2 own=ivec2(floor((b.p-uWin.xy)/uWin.w));bool hit=false;for(int r=0;r<2;r++){uvec4 t=texelFetch(tPick,ivec2(r,k),0);if(t.w>0u&&ivec2(t.xy)==own&&rnd()*float(t.z)<1.)hit=true;}if(hit){die(b,uE0[k].xy,uE1[k].yz,1.,0.,0.);save(b);return;}continue;}
    vec2 d=b.p-uE0[k].xy;float l=length(d);if(l<uE0[k].z&&rnd()<uE0[k].w){die(b,uE0[k].xy,uE1[k].yz,uE0[k].z,uE1[k].x,uE1[k].w);save(b);return;}}

  if(b.mode==OVER){                                                       // b.v is the way over. It ends where the barricade ends, also when that has just been broken
    b.t+=dt;vec2 d=normalize(b.v);bool on=gate(b.p);if(!on&&!gate(b.p+d*3.)||b.t>8.){b.mode=ALIVE;b.t=0.;}
    else{float f=on?2.-dot(fract((b.p+${as}.)*.25)-.5,d)*4.:4.3,up=crest(f),q=b.t<0.?0.:f>2.?.6:1.;vec2 n=b.p+b.v*uHaste*q*dt;if(wall(n)>.35)b.p=n;b.y+=clamp(max(ground(b.p),up)-b.y,-4.5*dt,2.*dt);
      float dh=atan(d.x,d.y)-b.head;dh-=6.2831853*floor(dh/6.2831853+.5);b.head+=clamp(dh,-4.*dt,4.*dt);b.ph=fract(b.ph+q*length(b.v)*uHaste*dt*.8);save(b);return;}}
  vec4 f4=textureLod(f1,fuv(b.p),0.);float truth=f4.b;bool lost=truth>.6&&want4<=0.&&textureLod(f2,fuv(b.p),0.).b<.25;                 // near people nobody stands where the rules have nobody
  vec2 fl=flowAt(b.p),way=vec2(0.);if(lost){way=home(b.p);if(dot(way,way)<.1&&rnd()<dt*2.5){die(b,b.p,vec2(0.),1.,0.,0.);save(b);return;}if(dot(way,way)>.1)fl=way;}
  int foe=-1;float fd=1e9;for(int k=0;k<uUn;k++){float l=distance(b.p,uU[k].xy);if(l<fd){fd=l;foe=k;}}if(foe>=0&&!lost&&f4.a>.5&&fd<12.){vec2 k=(uU[foe].xy-b.p)/max(fd,.01);if(dot(k,fl)>.2||dot(fl,fl)<.1)fl=k;}
  float edge=textureLod(f2,fuv(b.p),0.).a,top=mix(uSpd.x,uSpd.y,b.run)*uHaste,base=top*(.84+.32*hh(h+9.))*f.a*3.;
  // Hurry when there is room ahead, hang back when it is full: this is what makes the bodies follow the field, and what makes them pour through a breach.
  float along=(gap(b.p+fl*7.)-gap(b.p-fl*2.))/(want8+mix(3.,.7,truth)),v=base*max(1.-J,.1)*clamp(1.+1.3*along,.3,2.1);if(edge>.4)v=max(v,base*.5);if(lost)v=max(v,top*1.5);
  float T=uT*(.35+h*.5)+h*97.;vec2 sd=vec2(-fl.y,fl.x),a=fl*v+sd*sin(T)*.18*min(v,2.);
  vec2 g=vec2(gap(b.p+vec2(5.,0.))-gap(b.p-vec2(5.,0.)),gap(b.p+vec2(0.,5.))-gap(b.p-vec2(0.,5.)))/(want8+3.);g-=fl*dot(g,fl);float gl=length(g);a+=g/max(gl,1e-4)*min(gl*1.6,1.)*max(base,1.)*(1.-.6*J)*(f4.a>.5&&fd<14.?.45:1.);
  float e=max(.8,uWin.w);vec2 pg=vec2(den(b.p+vec2(e,0.))-den(b.p-vec2(e,0.)),den(b.p+vec2(0.,e))-den(b.p-vec2(0.,e)))/(2.*e);float w0=wall(b.p),keep=.42+hh(h+13.)*mix(1.1,.25,J);vec2 aw=w0<2.4?away(b.p):vec2(0.);pg-=aw*max(dot(pg,aw),0.);float pl=length(pg);a-=pg/max(pl,1e-4)*min(pl*.9,1.3)*(b.run>.5?1.6:1.);
  if(J>.5)a+=vec2(sin(T*1.7),cos(T*1.3))*.07;
  float al=length(a),cap=max(base,.8)*2.;if(al>cap)a*=cap/al;if(al<.12)a=vec2(0.);
  b.v+=(a-b.v)*min(1.,dt*4.5);
  vec2 n=b.p+b.v*dt;float w=wall(n);if(w<keep){vec2 k=away(n);n+=k*min(keep-w,dt*(w<.42?3.:.6));b.v-=k*min(dot(b.v,k),0.);}
  if(foe>=0&&fd<uU[foe].z+1.){vec2 k=n-uU[foe].xy;float l=length(k);if(l<uU[foe].z){k/=max(l,.01);n+=k*min(uU[foe].z-l,dt*3.);b.v-=k*min(dot(b.v,k),0.);}}         // at arm's length, not inside
  if(truth>.6&&want4>0.&&wants(n)<=0.&&textureLod(f2,fuv(n),0.).b<.25){if(wants(vec2(n.x,b.p.y))>0.)n.y=b.p.y;else if(wants(vec2(b.p.x,n.y))>0.)n.x=b.p.x;else n=b.p;}
  if(shut(n,fl)){
    if(shut(b.p,fl)){vec2 c=vec2(textureLod(f2,fuv(b.p+vec2(2.,0.)),0.).b-textureLod(f2,fuv(b.p-vec2(2.,0.)),0.).b,textureLod(f2,fuv(b.p+vec2(0.,2.)),0.).b-textureLod(f2,fuv(b.p-vec2(0.,2.)),0.).b);n=b.p-(length(c)>.05?normalize(c):fl)*dt*2.5;}   // a barricade was rebuilt on top of this one
    else if(!shut(vec2(n.x,b.p.y),fl))n.y=b.p.y;else if(!shut(vec2(b.p.x,n.y),fl))n.x=b.p.x;else n=b.p;}
  vec2 go=(n-b.p)/max(dt,1e-4);b.p=n;float sp=length(go);
  bool after=f4.a>.5&&foe>=0&&fd<14.&&!lost;float to=(sp>(J<.6?.3:.6)&&edge<.6&&!after)?atan(go.x,go.y):atan(fl.x,fl.y)+(sin(T*.8)*.45+(h-.5)*.5)*(after?.5:1.),dh=to-b.head;dh-=6.2831853*floor(dh/6.2831853+.5);float tr=(b.run>.5?6.:2.6)*dt;b.head+=clamp(dh*min(1.,dt*5.),-tr,tr);
  float fw=dot(go,vec2(sin(b.head),cos(b.head)));b.ph=fract(b.ph+fw*dt/stride(gait(h,b.run,length(b.v)),b.run)+1.);
  // At a barricade that holds, the crowd climbs onto itself.
  float r=hh(h+11.),climb=(smoothstep(.40,.46,r)*.55+smoothstep(.68,.74,r)*.5+smoothstep(.88,.93,r)*.5)*smoothstep(.3,.95,edge)*smoothstep(1.2,2.6,den(b.p)),gy=ground(b.p)+climb;
  if(b.mode==RISE){b.y+=dt*1.7;if(b.y>=gy){b.mode=ALIVE;b.y=gy;}}else b.y+=clamp(gy-b.y,-3.2*dt,.75*dt);
  save(b);
}`,c6=`precision highp float;precision highp int;precision highp sampler2D;out uvec4 o;uniform sampler2D tDen;uniform vec4 uWin,uE0[${Wn}],uE1[${Wn}];uniform int uEv,uLan;uniform uint uSeed;
#define LANES 31
float hh(float x){return fract(sin(x*91.73+.37)*4375.85);}
int heads(ivec2 q){return int(texelFetch(tDen,q,0).r+.5);}
void main(){
  ivec2 f=ivec2(gl_FragCoord.xy);o=uvec4(0u);vec4 a=uE0[f.y],g=uE1[f.y];if(f.y>=uEv||abs(g.w-4.)>.5||float(f.x)>=g.x)return;
  float m=uWin.w,W=.8*m,D=.4*m,mid=float(uLan/2),d[LANES+4],cost[LANES];vec2 s=vec2(-g.z,g.y);int at[LANES+4];for(int j=0;j<uLan+4;j++){d[j]=99.;at[j]=-1;}
  for(int j=0;j<uLan;j++){vec2 l=a.xy+s*(float(j)-mid)*W-uWin.xy;for(float k=-a.w;k<a.z;k+=D){ivec2 c=ivec2(floor((l+g.yz*k)/m));if(heads(c)>0){d[j+2]=k;at[j+2]=c.x+c.y*4096;break;}}}
  int one=-1,two=-1;float c1=1e8,c2=1e8;for(int j=0;j<uLan;j++){float e=d[j+2],side=min(d[j+1],d[j+3]);if(m<.75)side=min(side,min(d[j],d[j+4]));if(e>90.||side<e-.1||at[j+2]==one||at[j+2]==two)continue;
    float c=abs(float(j)-mid)*W*.5+max(0.,e+1.5)+hh(float(j)*3.1+float(uSeed&1023u))*2.;if(c<c1){c2=c1;two=one;c1=c;one=at[j+2];}else if(c<c2){c2=c;two=at[j+2];}}
  int r=f.x==0?one:two;if(r>=0)o=uvec4(uint(r&4095),uint(r>>12),uint(heads(ivec2(r&4095,r>>12))),1u);
}`,h6=`precision highp float;precision highp int;precision highp usampler2D;in float position;uniform usampler2D s0,s1;uniform vec4 uWin;uniform float uSize,uTex;out vec2 vC;out vec3 vK;
${V1}
void main(){Body b=body(s0,s1,gl_VertexID);vec2 q=(b.p-uWin.xy)/uWin.z;vC=q*uTex;vK=vec3(1.,b.run,0.);gl_PointSize=uSize;gl_Position=(b.mode>FREE&&b.mode<DEAD)?vec4(q*2.-1.,0.,1.):vec4(3.,3.,3.,1.);}`,u6=`precision highp float;in vec2 vC;in vec3 vK;uniform vec4 uWin;uniform float uSig;out vec4 o;
void main(){vec2 d=(gl_FragCoord.xy-vC)*uWin.w;float r=dot(d,d)/(uSig*uSig);bool own=all(equal(floor(gl_FragCoord.xy),floor(vC)));o=vec4(own?1.:0.,r<5.?exp(-.5*r)/(6.2831853*uSig*uSig*.918):0.,own?vK.y:0.,0.);}`;function gf(i,{size:e,den:t,fields:n,speed:s}){let r=Math.ceil(e/_i),a=()=>new Bt(_i,r,{count:2,format:Ws,type:Pn,internalFormat:"RGBA32UI",minFilter:Dt,magFilter:Dt,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1}),o=a(),l=a(),c=new Bt(t,t,{format:en,type:Vt,minFilter:Hn,magFilter:Nt,generateMipmaps:!0,depthBuffer:!1,stencilBuffer:!1}),h={value:new ye(s.walker,s.runner)},m={value:new vt(-as,-as,vi*4,vi*4/t)},d={s0:{value:null},s1:{value:null},tDen:{value:c.texture},uWin:m,uSpd:h},f=L=>Array.from({length:L},()=>new vt),x={...n,uSpd:h,tDen:{value:c.texture},s0:{value:null},s1:{value:null},uA:{value:0},uB:{value:0},uB0:{value:0},uOff:{value:0},uEv:{value:0},uSeed:{value:1},dt:{value:0},uT:{value:0},uHaste:{value:1},uSnap:{value:1},uLife:{value:1},uMip:{value:0},uCells:{value:1},uPush:{value:.02},uWin:{value:m.value.clone()},uVP:{value:new ht},uE0:{value:f(Wn)},uE1:{value:f(Wn)},uH0:{value:f(Zs)},uH1:{value:f(Zs)},uU:{value:f(_o)},uUn:{value:0},uHn:{value:0},tPick:{value:null}},v=new Ut;v.setAttribute("position",new mn(new Uint8Array(3),1));let p=new Ut;p.setAttribute("position",new mn(new Uint8Array(_i*r),1));let u=L=>new Fr({glslVersion:no,depthTest:!1,depthWrite:!1,...L}),_=new Ft(v,u({uniforms:x,vertexShader:mf,fragmentShader:l6,blending:ni})),E={s0:d.s0,s1:d.s1,uWin:m,uSize:{value:5},uSig:{value:.7},uTex:{value:t}},M=new ka(p,u({uniforms:E,vertexShader:h6,fragmentShader:u6,transparent:!0,blending:kl,blendEquation:ns,blendSrc:Ya,blendDst:Ya})),w=new Bt(2,Wn,{format:Ws,type:Pn,internalFormat:"RGBA32UI",minFilter:Dt,magFilter:Dt,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1});x.tPick.value=w.texture;let T=new Ft(v,u({uniforms:{tDen:x.tDen,uWin:x.uWin,uE0:x.uE0,uE1:x.uE1,uEv:x.uEv,uSeed:x.uSeed,uLan:{value:t>320?31:21}},vertexShader:mf,fragmentShader:c6,blending:ni})),g=new Qi;T.frustumCulled=!1,g.add(T),g.matrixWorldAutoUpdate=!1;let y=!0,I=new Qi,P=new Qi,N=new Os;_.frustumCulled=M.frustumCulled=!1,I.add(_),P.add(M),I.matrixWorldAutoUpdate=P.matrixWorldAutoUpdate=!1;let B=new Se(0),C=new Se,A=0;v.boundingSphere=p.boundingSphere=new Pi;for(let L of[o,l,c,w])i.initRenderTarget(L);let z=()=>{d.s0.value=o.textures[0],d.s1.value=o.textures[1]};return z(),{uniforms:d,move:x,step(L,k,$,V,Z,ie,de){let Ie=i.getRenderTarget(),K=i.autoClear,he=i.shadowMap.needsUpdate,Ee=i.getClearAlpha();i.getClearColor(C),i.shadowMap.needsUpdate=!1;let Re=x.uWin.value.copy(m.value);x.uMip.value=Math.log2(4/Re.w),x.uCells.value=(4/Re.w)**2;let ve=l;l=o,o=ve,x.s0.value=l.textures[0],x.s1.value=l.textures[1],x.uA.value=V,x.uB.value=Z,x.uB0.value=A,x.uOff.value=Math.random()*V|0,x.uSeed.value=Math.random()*4294967295>>>0,x.dt.value=L,x.uT.value=k,x.uEv.value=ie,x.uSnap.value=de?1:0,A=Z,i.autoClear=!1;let Be=y;for(let ot=0;ot<ie;ot++)x.uE1.value[ot].w===4&&(Be=!0);Be&&(i.setRenderTarget(w),i.render(g,N),y=!1),i.setRenderTarget(o),i.render(I,N),z(),m.value.set($[0],$[1],$[2],$[2]/t),E.uSig.value=Math.max(.62,m.value.w*.7),E.uSize.value=Math.ceil(E.uSig.value*2.24/m.value.w)*2+1,p.setDrawRange(0,Math.max(1,Z)),i.setClearColor(B,0),i.setRenderTarget(c),i.clear(!0,!1,!1),i.render(P,N),i.setRenderTarget(Ie),i.setClearColor(C,Ee),i.autoClear=K,i.shadowMap.needsUpdate=he},read(){let L=_i*r*4,k=new Uint32Array(L),$=new Uint32Array(L),V=new Float32Array(k.buffer),Z=new Float32Array($.buffer),ie=[];i.readRenderTargetPixels(o,0,0,_i,r,k,void 0,0),i.readRenderTargetPixels(o,0,0,_i,r,$,void 0,1);for(let de=0;de<A;de++){let Ie=de*4,K=$[Ie+3];K&7&&ie.push({i:de,mode:K&7,run:K>>3&1,seed:K>>>22,x:V[Ie],z:V[Ie+1],vx:V[Ie+2],vz:V[Ie+3],y:Z[Ie],vy:Z[Ie+1],t:Z[Ie+2]})}return ie},dispose(){o.dispose(),l.dispose(),c.dispose(),w.dispose(),v.dispose(),p.dispose(),_.material.dispose(),T.material.dispose(),M.material.dispose()}}}var Wh={leg:0,torso:1,head:2,arm:3,card:4},qh={skin:0,top:1,legs:2,raw:4,hair:5,sleeve:6},na=class{constructor(){this.p=[],this.n=[],this.c=[],this.l=[],this.i=[]}loft(e,t,n,s,r,a,{cap:o=!1,turn:l=0,skip:c=[]}={}){let h=[],m=[],d=this.p.length/3;for(let[p,u,_,E=0,M=0]of a)for(let w=0;w<r;w++){let T=(w+l)/r*Math.PI*2;h.push(M+Math.sin(T)*u,p,E+Math.cos(T)*_)}for(let p=0;p+1<a.length;p++)for(let u=0;u<r;u++){if(c.includes(u))continue;let _=p*r+u,E=p*r+(u+1)%r;m.push(_,E,_+r,E,E+r,_+r)}let f=(a.length-1)*r;if(o)for(let p=1;p+1<r;p++)m.push(f,f+p,f+p+1);let x=new Ut;x.setAttribute("position",new et(h,3)),x.setIndex(m),x.computeVertexNormals();let v=new Se(s);a.forEach(p=>{for(let u=0;u<r;u++)this.c.push(v.r,v.g,v.b),this.l.push(Wh[e],t,p[5]??0,qh[p[6]??n])}),this.p.push(...h),this.n.push(...x.attributes.normal.array),this.i.push(...m.map(p=>p+d))}box(e,t,n,s,[r,a,o],[l,c,h],m,d){let f=new Se(s),x={X:[1,0,0],x:[-1,0,0],Y:[0,1,0],y:[0,-1,0],Z:[0,0,1],z:[0,0,-1]};for(let v of d){let p=new F(...x[v]),u=new F(...Math.abs(p.y)?[1,0,0]:[0,1,0]),_=p.clone().cross(u),E=this.p.length/3;for(let[M,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])this.p.push(r+(p.x+u.x*M+_.x*w)*l/2,a+(p.y+u.y*M+_.y*w)*c/2,o+(p.z+u.z*M+_.z*w)*h/2),this.n.push(p.x,p.y,p.z),this.c.push(f.r,f.g,f.b),this.l.push(Wh[e],t,m,qh[n]);this.i.push(E,E+1,E+2,E,E+2,E+3)}}card(e){let t=this.p.length/3;e.forEach(([n,s,r])=>{for(let a of[-1,1])this.p.push(a*s,n,0),this.n.push(0,1,0),this.c.push(1,1,1),this.l.push(Wh.card,0,0,qh[r])});for(let n=0;n+1<e.length;n++){let s=t+n*2;this.i.push(s,s+1,s+2,s+1,s+3,s+2)}}},Xh=Pt?Bd:{skin:["#575650","#5d574e","#50534b","#605950"],tops:["#414347","#4a453f","#3d4248","#4c4741","#43403d","#4a3f3b","#40443f","#524d46"],legs:["#2c2f34","#35312d","#2a2d30","#38342f"]},Oi="#ffffff",d6="#1d1a1a";function f6(){let i=new na;i.loft("torso",0,"top",Oi,6,[[.71,.225,.175],[1.2,.235,.165],[1.47,.2,.12,-.02]],{cap:!0}),i.loft("head",0,"skin",Oi,5,[[1.45,.075,.085,.03],[1.7,.145,.165,.045],[1.93,.085,.105,0,0,0,"hair"]],{cap:!0,turn:.5});for(let e of[-1,1])i.loft("arm",e,"sleeve",Oi,3,[[.62,.05,.06,0,e*.33,1,"skin"],[1.05,.066,.07,0,e*.33,.5,"skin"],[1.45,.1,.095,0,e*.31,0]]),i.loft("leg",e,"legs",Oi,3,[[.05,.085,.09,0,e*.13,1],[.44,.1,.105,0,e*.13,.5],[.86,.095,.11,0,e*.095,0]]),i.box("leg",e,"raw",d6,[e*.13,.05,.06],[.13,.1,.29],2,"YZ");return i}function p6(){let i=new na;i.loft("torso",0,"top",Oi,4,[[.74,.25,.2],[1.46,.32,.2]],{cap:!0,turn:.5}),i.loft("head",0,"skin",Oi,3,[[1.47,.14,.15,.04],[1.9,.17,.19,.02,0,0,"hair"]],{cap:!0});for(let e of[-1,1])i.loft("arm",e,"sleeve","#d8d8d8",3,[[.66,.06,.065,0,e*.33,0,"skin"],[1.44,.09,.085,0,e*.32,0]],{skip:[1]}),i.loft("leg",e,"legs",Oi,3,[[0,.1,.11,0,e*.13,0],[.86,.12,.13,0,e*.12,0]],{skip:[e<0?0:2]});return i}function m6(){let i=new na;i.loft("torso",0,"top",Oi,3,[[.72,.29,.22],[1.48,.36,.23]],{cap:!0,turn:.5}),i.loft("head",0,"skin",Oi,3,[[1.47,.15,.16,.04],[1.93,.15,.17,.02,0,0,"hair"]],{cap:!0});for(let e of[-1,1])i.loft("arm",e,"sleeve","#b8b8b8",3,[[.66,.075,.07,0,e*.33,0,"skin"],[1.44,.1,.09,0,e*.32,0]],{turn:.5,skip:[0,1]}),i.loft("leg",e,"legs",Oi,3,[[0,.1,.11,0,e*.13,0],[.86,.12,.13,0,e*.12,0]],{skip:[e<0?0:2]});return i}function g6(){let i=new na;return i.card([[0,.15,"legs"],[.8,.24,"top"],[1.45,.3,"top"],[1.92,.1,"skin"]]),i}var x6=[f6,p6,m6,g6];function xf(i){let e=x6[i](),t=new Di;return t.setAttribute("position",new et(e.p,3)),t.setAttribute("normal",new et(e.n,3)),t.setAttribute("color",new et(e.c,3)),t.setAttribute("aL",new et(e.l,4)),t.setIndex(e.i),t.userData.tris=e.i.length/3,t}var vf=`
attribute vec4 aL;uniform highp usampler2D s0,s1;uniform highp sampler2D tHeap;uniform sampler2D f0,f2;uniform int uLive;uniform float uT,uGrow;uniform vec3 uSkin[4],uTop[8],uLeg[4];vec3 hP,hN,hC;float hDead;
#define BLOODY ${Pt?"vec3(.115,.016,.012)":"vec3(.10,.010,.009)"}
${V1}${Vh}
void rX(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);}
void rZ(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);}
void rY(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);}
// x: foot position -1..1, linear while planted so the sole does not slide; y: lift while swinging forward
vec2 step1(float u,float d){if(u<d)return vec2(1.-2.*u/d,0.);float w=(u-d)/(1.-d);return vec2(-1.+2.*w*w*(3.-2.*w),sin(w*PI));}
void horde(){
  vec4 at;float ph=0.,A=.1,cl=0.,run=0.,sd,dead=0.,fall=0.,off=0.,up1=0.,buck=0.,flat_=0.;hDead=0.;                              // at: x, y, z, heading
  if(gl_InstanceID<uLive){
    Body b=body(s0,s1,gl_InstanceID);if(b.mode==FREE){hP=vec3(0.,-9e3,0.);hN=vec3(0.,1.,0.);hC=vec3(0.);return;}
    at=vec4(b.p.x,b.y,b.p.y,b.head);sd=b.seed;run=b.run;
    if(b.mode>=DEAD){dead=max(b.t,0.);fall=b.ph*PI2;off=max(b.air,0.);buck=b.mode==DROP?1.:0.;if(b.mode==FLAT){flat_=min(dead*8.,1.);dead*=3.;}if(b.t<=0.)A=.12;}
    else{ph=b.ph;A=gait(sd,run,length(b.v));vec2 q=(b.p+${Zt.size/2}.)/${Zt.size}.;float J=textureLod(f0,q,0.).b,E=textureLod(f2,q,0.).a;up1=clamp((b.y-.5)*1.6,0.,1.)*E;cl=max(smoothstep(.45,.8,E),smoothstep(.4,.8,J)*(fract(sd*7.)<.3?.7:.12));if(b.mode==OVER){up1=clamp(b.y*1.1-.2,0.,1.);cl=.8*(1.-up1);A=.5;}}      // on all fours over the barricade
  }else{
    int k=(gl_InstanceID-uLive)*2;vec4 a=texelFetch(tHeap,ivec2(k&127,k>>7),0),c=texelFetch(tHeap,ivec2((k&127)+1,k>>7),0);
    at=a;sd=c.x;fall=c.y;dead=9.;at.y-=.55*(1.-smoothstep(0.,2.5,uT-c.z))+.7*smoothstep(0.,2.5,uT-c.w);
  }
  float h1=hh(sd),h2=hh(sd+1.),h3=hh(sd+2.),h4=hh(sd+3.),h5=hh(sd+4.),sc=(.96+.22*h2)*uGrow;
  float pt=aL.w;vec3 skin=uSkin[int(h1*3.99)],top=uTop[int(h2*7.99)]*mix(vec3(1.),vec3(1.5,.75,.65),run*.6);
  hC=pt<.5?skin:pt<1.5?top:pt<2.5?uLeg[int(h3*3.99)]:pt<4.5?vec3(1.):pt<5.5?skin*(.25+.5*h4):h5<.5?top:skin;
  hDead=smoothstep(0.,.5,dead);if(dead>0.)hC=mix(hC,BLOODY,hDead*(pt>.5&&pt<1.5?.75:hh(sd+pt)*.65));                      // the dead are bloody, above all the chest
  float limp=smoothstep(0.,.35,dead),k=min(dead/.42,1.);k*=k;k-=step(.42,dead)*.07*abs(sin((dead-.42)*11.))*exp(-(dead-.42)*7.);
  vec3 p=position,n=normal;
  if(aL.x>3.5){                                                                                          // a flat outline, turned to the camera
    vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec2 F=vec2(sin(fall),cos(fall));float w=sin(ph*PI2)*.08*p.y;
    p.x+=w;p*=sc;hP=at.xyz+r*p.x*mix(1.,1.35,k)+mix(vec3(0.,p.y,0.),vec3(F.x*p.y,.2+off*.4,F.y*p.y),k);hN=normalize(vec3(r.z*-.4+sin(at.w)*.3,1.,.5+cos(at.w)*.3));return;}
  float sA=sin(A),d=mix(STANCE_W,STANCE_R,run),side=aL.y,w=aL.z;
  vec2 L=step1(ph,d),Rr=step1(fract(ph+.5),d);float sl=L.x*sA,sr=Rr.x*sA,cA=cos(A);
  float drop=LEG*(1.-max(L.y>0.?cA:sqrt(1.-sl*sl),Rr.y>0.?cA:sqrt(1.-sr*sr)))*(1.-limp);
  float wob=sin(uT*(1.1+h1)+sd*40.),beat=sin(ph*PI2),tq=uT*(4.2+2.6*h2)+sd*50.;
  float lean=mix(mix(.12+.26*h1,.5+.12*h1,run),.3+.12*sin(tq*.5),cl)+wob*.04+up1*.75;lean*=1.-limp;      // up1: on top of the others, crawling forward
  if(aL.x<.5){
    vec2 g=side<0.?L:Rr;float lame=abs(side-(h3<.5?-1.:1.))<.5&&h4<.6?mix(.3,1.,run):1.;                 // most drag one foot
    float th=asin(g.x*sA),kn=g.y*(.2+1.25*A+.75*run)*lame+.03+up1*.9;float up=-(th+kn*.5)-up1*(.2+.5*h2)*side;
    float dk=side<0.?h2:h5;up=mix(up,-dk*.55+.1,limp);kn=mix(kn,dk*1.1,limp);
    p-=vec3(0.,.86,0.);
    if(w>1.5){p.y+=.8;rX(p,n,-(up+kn)*.85*(1.-limp)+limp*.6);p.y-=.8;}
    if(w>.01){p.y+=.42;rX(p,n,kn*min(w,1.));p.y-=.42;}
    rX(p,n,up);rZ(p,n,side*(.03+limp*.28*dk));p.y+=.86;
  }else{
    if(aL.x>2.5){
      float s=side<0.?-beat:beat,hang=(h2<.3&&side<0.)||(h2>.7&&side>0.)?1.:0.;
      float a=mix(-(1.12+.45*h3+.12*side*(h4-.5))+.13*s,.12-.45*s*A,hang);a=mix(a,-1.15+.75*s,run);
      float el=-mix(.3+.3*h5,.12+.2*h3,hang);el=mix(el,-1.+.3*s,run);
      float ck=sin(tq+side*(1.2+h4));a=mix(a,-(1.75+.35*h3)-.55*ck,cl);el=mix(el,-(.55-.5*ck),cl);
      float dk=side<0.?h3:h4;a=mix(a,dk<.55?-.7*dk:-3.5+.9*dk,limp);el=mix(el,-.5*h2,limp);
      vec3 j=vec3(side*.33,1.41,0.);p-=j;
      if(w>.01){p.y+=.36;rX(p,n,el*min(w,1.));p.y-=.36;}
      rX(p,n,a);rZ(p,n,side*(mix(.1,-.12,step(a,-.6))+.1*h5*(1.-hang)+limp*(.25+1.1*dk)));p+=j;
    }else if(aL.x>1.5){
      vec3 j=vec3(0.,1.47,.02);p-=j;rZ(p,n,(h4-.5)*.75+beat*.05);rX(p,n,-lean*.55+(h5-.5)*.3+cl*.12*sin(tq*.7)-limp*.3);rY(p,n,(h3-.5)*.7+wob*.12);p+=j;
    }
    p.y-=.81;rX(p,n,lean);rZ(p,n,beat*.09*(.4+A)+(h5-.5)*.16+wob*.02);rY(p,n,(sl-sr)*.22+cl*.18*sin(tq*.5));p.y+=.81;
  }
  p.y-=drop;p.xz+=vec2(wob,sin(uT*1.3+sd*70.))*.02*p.y*(1.-limp);p*=sc;
  if(dead>0.){
    // topple towards fall; while still in the air the body keeps turning, by its height, so that it always lands flat
    float q=fall-at.w,an=k*1.5+off*(1.1+h3)*(h4<.5?-1.:1.);vec2 F=vec2(sin(q),cos(q));p.y-=.8*min(off,1.)+buck*1.5*k*max(1.-k,0.);float c=cos(an),s=sin(an),a=dot(p.xz,F),na=dot(n.xz,F);
    p.xz+=F*(a*c+p.y*s-a);p.y=p.y*c-a*s+.17*k+.8*min(off,1.);n.xz+=F*(na*c+n.y*s-na);n.y=n.y*c-na*s;p.y*=1.-.6*flat_;p.xz*=1.+.12*flat_;
  }
  rY(p,n,at.w);hP=p+at.xyz;hN=n;
}`,Yh=(i,e)=>Array.from({length:e},(t,n)=>new Se(i[n%i.length])),$s=(i,e,t)=>{if(!i.includes(e))throw new Error("walker shader: missing "+e);return i.replace(e,t)},_f=()=>({uSkin:{value:Yh(Xh.skin,4)},uTop:{value:Yh(Xh.tops,8)},uLeg:{value:Yh(Xh.legs,4)}});function yf(i,e){let t=new ti({vertexColors:!0}),n={...e,..._f()};return t.onBeforeCompile=(s,r)=>{i.onBeforeCompile(s,r),Object.assign(s.uniforms,n);let a=$s(s.vertexShader,"#include <common>",`#include <common>
varying float vSeen;`+H1+vf);a=$s(a,"#include <color_vertex>",`#include <color_vertex>
horde();vColor.rgb*=hC;vSeen=mix(SEEN_AT(hP.xz),1.,hDead);`),a=$s(a,"#include <beginnormal_vertex>","vec3 objectNormal=hN;"),s.vertexShader=$s(a,"#include <project_vertex>",`transformed=hP;vWP=hP;vWN=hN;
#include <project_vertex>`),s.fragmentShader=$s(s.fragmentShader,"#include <common>",`#include <common>
varying float vSeen;
#define SEEN vSeen
`),Pt||(s.fragmentShader=$s($s(s.fragmentShader,"#include <common>",`#include <common>
uniform float uSky;`),"#include <lights_fragment_end>",`#include <lights_fragment_end>
float up=max(normalize(vWN).y,0.);up*=up*up;reflectedLight.directDiffuse*=uSky*(.9+.15*up);reflectedLight.indirectDiffuse*=uSky*(.45+9.*up);totalEmissiveRadiance+=vec3(.0075,.0115,.018)*up*(1.-vSeen)*(1.-uDay);`))},t.customProgramCacheKey=()=>"walker"+i.customProgramCacheKey(),t}function bf(i){let e=new bn({side:Qt});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,i,_f()),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+vf).replace("#include <project_vertex>",`horde();transformed=hP;
#include <project_vertex>`)},e.customProgramCacheKey=()=>"walkershadow",e}var W1=Ts.n*2,yo=(i,e,t)=>{if(!i.includes(e))throw new Error("crowd carpet: missing "+e);return i.replace(e,t)},bo=Pt?{near:"vec3(.055,.034,.022)",far:"vec3(.105,.018,.012)",head:"vec3(.34,.085,.05)",top:".93",glow:"vec3(0.)"}:{near:"vec3(.0008,.0008,.001)",far:"vec3(.012,.012,.014)",head:"vec3(.075,.068,.062)",top:".95",glow:"vec3(.27,.050,.030)"};function Mf(i,e,{max:t=7e3,cast:n=!1}={}){let s=new Di;s.setAttribute("position",new et([0,0,0,1,0,0,1,0,1,0,0,1],3)),s.setAttribute("normal",new et([0,1,0,0,1,0,0,1,0,0,1,0],3)),s.setIndex([0,2,1,0,3,2]);let r=new Ii(new Uint8Array(t*4),4);r.setUsage(sh),s.setAttribute("aCell",r),s.instanceCount=0;let a=new ti({transparent:!0,depthWrite:!1});a.onBeforeCompile=(l,c)=>{i.onBeforeCompile(l,c),Object.assign(l.uniforms,e);let h=yo(l.vertexShader,"#include <common>",`#include <common>
attribute vec4 aCell;varying vec2 vAt;`);l.vertexShader=yo(h,"#include <project_vertex>",`transformed=vec3((aCell.x+position.x)*4.-${W1}.,.235,(aCell.y+position.z)*4.-${W1}.);vAt=transformed.xz;vWP=vec3(vAt.x,1.3,vAt.y);vWN=vec3(0.,1.,0.);
#include <project_vertex>`);let m=yo(l.fragmentShader,"#include <common>",`#include <common>
      ${H1}#define SEEN SEEN_AT(vWP.xz)
      varying vec2 vAt;uniform sampler2D tDen,f1,f2;uniform vec4 uWin;uniform float uMap,uT,uFill;float gM;
      float h21(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
      float heads(vec2 p,float s,float d){vec2 g=p/s,c=floor(g),o=vec2(h21(c),h21(c+7.3))*.6+.2;return step(h21(c+3.1),d*1.25)*(1.-smoothstep(.18,.46,distance(g-c,o)));}`);l.fragmentShader=yo(yo(m,"#include <color_fragment>",`
      vec2 cu=(vAt+${W1}.)/${W1*2}.,cw=(vAt-uWin.xy)/uWin.z;float mass=textureLod(f2,cu,0.).g,crowd=textureLod(tDen,cw,0.).g;
      ${n?`crowd=max(crowd,textureLod(tDen,cw-vec2(${kh[0].toFixed(3)},${kh[1].toFixed(3)})*1.0/uWin.z,0.).g*.8);`:""}
      float foot=1.-exp(-crowd*${Pt?1.3:"2.4"}*uFill),body=smoothstep(.015,.42,mass),al=mix(foot*${Pt?.78:.96},body*${bo.top},uMap);${Pt?"al*=mix(.3,1.,SEEN);":""}if(al<.02)discard;
      vec3 tone=${bo.near};gM=0.;
      if(uMap>.01){vec2 fl=textureLod(f1,cu,0.).rg*2.-1.;fl/=max(length(fl),.05);float s=max(1.5,fwidth(vAt.x)*3.2),t=uT*.32,a=fract(t),b=fract(t+.5);                      // two layers take turns, so the drift never tears
        float m=mix(heads(vAt-fl*a*4.2,s,mass),heads(vAt-fl*b*4.2+17.,s,mass),abs(a*2.-1.));gM=(.45+m*1.1)*(.4+.9*mass);tone=mix(tone,mix(${bo.far},${bo.head},m),uMap);}
      diffuseColor=vec4(tone,al);`),"#include <lights_fragment_end>",`#include <lights_fragment_end>
`+(Pt?"":`reflectedLight.directDiffuse*=.8;totalEmissiveRadiance+=${bo.glow}*gM*uMap;`))},a.customProgramCacheKey=()=>"carpet"+n+i.customProgramCacheKey();let o=new Ft(s,a);return o.frustumCulled=!1,o.layers.set(1),o.renderOrder=-1,o.receiveShadow=!1,o.name="crowd-ground",{mesh:o,max:t,cells:r.array,set(l){s.instanceCount=l,o.visible=l>0,l&&(r.clearUpdateRanges(),r.addUpdateRange(0,l*4),r.needsUpdate=!0)},dispose(){s.dispose(),a.dispose()}}}var v6=3,Ke=Ts.n,It=Ke*Ke,q1=4,We=Ts.x0,_6=64,Sf={high:{max:36e3,x:3,heap:2600,den:640,lod:[27,5.2],tris:2e5},mid:{max:2e4,x:2,heap:1500,den:640,lod:[34,5.6],tris:13e4},pad:{max:9e3,x:1.5,heap:700,den:320,lod:[46,7],tris:8e4},low:{max:9e3,x:1,heap:600,den:320,lod:[46,7],tris:8e4}},An=(i,e,t)=>i<e?e:i>t?t:i,y6=i=>{let e=Math.sin(i*127.1)*43758.5453;return e-Math.floor(e)},X1=null;function b6(i,e,t,n){if(X1?.walk===i)return X1.tex;let s=Ke*q1,r=new Float32Array(s*s),a=new Uint8Array(s*s*2),o=1,l=Math.SQRT2,c=new Uint8Array(s*s);for(let f=0;f<s;f++)for(let x=0;x<s;x++)c[f*s+x]=i&&!i[(f>>2)*Ke+(x>>2)]||e&&e(x+We+.5,f+We+.5)?1:0;for(let f of t)for(let x=Math.floor(f.z0-We);x<f.z1-We;x++)for(let v=Math.floor(f.x0-We);v<f.x1-We;v++)(!f.f||Math.abs((v+We+.5-f.x)*f.f[1]-(x+We+.5-f.z)*f.f[0])<f.w/2&&Math.abs((v+We+.5-f.x)*f.f[0]+(x+We+.5-f.z)*f.f[1])<f.d/2)&&(c[x*s+v]=1);let h=f=>{for(let v=0;v<r.length;v++)r[v]=c[v]===f?0:99;let x=(v,p)=>v<0||p<0||v>=s||p>=s?99:r[v*s+p];for(let v=0;v<s;v++)for(let p=0;p<s;p++){let u=v*s+p;r[u]&&(r[u]=Math.min(r[u],x(v,p-1)+o,x(v-1,p)+o,x(v-1,p-1)+l,x(v-1,p+1)+l))}for(let v=s-1;v>=0;v--)for(let p=s-1;p>=0;p--){let u=v*s+p;r[u]&&(r[u]=Math.min(r[u],x(v,p+1)+o,x(v+1,p)+o,x(v+1,p+1)+l,x(v+1,p-1)+l))}},m=new Float32Array(s*s);h(1);for(let f=0;f<r.length;f++)m[f]=r[f]-.5;h(0);for(let f=0;f<r.length;f++)c[f]&&(m[f]=.5-r[f]);for(let f=0;f<s;f++)for(let x=0;x<s;x++){let v=f*s+x;a[v*2]=An((m[v]+2)/8,0,1)*255,a[v*2+1]=n?An(n(x+We+.5,f+We+.5)/8,0,1)*255:0}let d=new Qn(a,s,s,si);return d.minFilter=d.magFilter=Nt,d.needsUpdate=!0,X1={walk:i,tex:d,signed:m,out:a},d}function wf({renderer:i,scene:e,materials:t,tier:n="high",walk:s,blocked:r=null,houses:a=[],groundY:o=null,speed:l={walker:1.2,runner:3},cap:c=10,seed:h=1,gore:m=null}){let d=Sf[n]??Sf.low,f=d.max,x=d.x,v=h>>>0,p=()=>{v=v+1831565813|0;let U=Math.imul(v^v>>>15,1|v);return U=U+Math.imul(U^U>>>7,61|U)^U,((U^U>>>14)>>>0)/4294967296},u=(U,W,G,ne,Me,Ve=on)=>{let He=new Qn(U,W,G,ne,Ve);return He.minFilter=He.magFilter=Me,He.needsUpdate=!0,He},_=new Uint8Array(It*4),E=new Uint8Array(It*4),M=new Uint8Array(It*4),w=new Uint16Array(G1).fill(65535),T=128,g=new Float32Array(T*Math.ceil(d.heap*2/T)*4),y=u(_,Ke,Ke,en,Nt),I=u(E,Ke,Ke,en,Nt),P=u(M,Ke,Ke,en,Nt),N=u(w,64,64,Wr,Dt,Ss),B=u(g,T,g.length/T/4,en,Dt,Gn);y.minFilter=Vr,y.generateMipmaps=!0;let C=b6(s,r,a,o),A=X1.signed,z={f0:{value:y},f1:{value:I},f2:{value:P},tWall:{value:C},tTable:{value:N}},L=gf(i,{size:f,den:d.den,fields:z,speed:l}),k=L.uniforms;m?.attach(k,B,f+g.length/8,n);let $={...k,f0:z.f0,f2:z.f2,tHeap:{value:B},uLive:{value:0},uT:{value:0},uGrow:{value:1},uSky:{value:.85}},V={value:0},Z=new On,ie=yf(t.horde,$),de=[0,1,2,3].map(xf),Ie=de.map(U=>U.userData.tris),K=new Ft(de[1],ie);K.receiveShadow=!0,K.frustumCulled=!1,K.name="crowd",Z.name="crowd",Z.add(K);let he=null;Pt&&d.den>320&&(he=new Ft(de[2],bf($)),he.frustumCulled=!1,he.layers.set(4),Z.add(he));let Ee=Mf(t.horde,{...k,f1:z.f1,f2:z.f2,uMap:V,uT:$.uT,uFill:{value:x<2?2:x<3?1.3:1}},{cast:Pt&&!he});Z.add(Ee.mesh),e.add(Z);let Re=new Float32Array(24),ve=new Li,Be=new ht,ot=new F,ze=new F(1e9,0,0),tt=new F,Je=[We,We,Ke*q1],Te=[0,0,0,0],Rt=10,pt=1,$t=2500;function St(U,W){U.updateMatrixWorld(),Be.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ve.setFromProjectionMatrix(Be),ve.planes.forEach((Fe,Oe)=>{Re[Oe*4]=Fe.normal.x,Re[Oe*4+1]=Fe.normal.y,Re[Oe*4+2]=Fe.normal.z,Re[Oe*4+3]=Fe.constant}),ot.setFromMatrixPosition(U.matrixWorld),L.move.uVP.value.copy(Be);let G=1e9,ne=-1e9,Me=1e9,Ve=-1e9,He=0;for(let Fe=0;Fe<5;Fe++){tt.set(Fe===4?0:Fe&1?1:-1,Fe===4?0:Fe&2?1:-1,.5).unproject(U).sub(ot);let Oe=tt.length(),dt=tt.y<-.02*Oe?Math.min($t/Oe,-ot.y/tt.y):$t/Oe;if(Fe===4){He=dt*Oe;continue}let kn=ot.x+tt.x*dt,Xn=ot.z+tt.z*dt;G=Math.min(G,kn),ne=Math.max(ne,kn),Me=Math.min(Me,Xn),Ve=Math.max(Ve,Xn)}Rt=W/(2*Math.tan(U.fov*Math.PI/360)*Math.max(He,1));let ct=20;Te[0]=An(G-ct,We,-We-1),Te[1]=An(Me-ct,We,-We-1),Te[2]=An(ne+ct,We+1,-We),Te[3]=An(Ve+ct,We+1,-We);let xt=Math.max(Te[2]-Te[0],Te[3]-Te[1])<308?320:Ke*q1;if(Je[2]=xt,xt!==320)Je[0]=Je[1]=We;else for(let Fe of[0,1])Je[Fe]=An(Math.round(((Te[Fe]+Te[Fe+2])/2-160)/8)*8,We,-We-320)}let Ht=(U,W,G,ne)=>{for(let Me=0;Me<24;Me+=4)if(Re[Me]*U+Re[Me+1]*W+Re[Me+2]*G+Re[Me+3]<-ne)return!1;return!0},wt=5,un=new Uint8Array(It*2),dn=new Uint8Array(It*2),tn=new Float32Array(It),H=new Float32Array(It);for(let U=0;U<It;U++)tn[U]=H[U]=.65+.7*y6(U*.37+1);let Sn=()=>{un.fill(0),dn.fill(0);for(let U=0;U<It;U++)if(s[U]){let W=U%Ke,G=U/Ke|0,ne=0;for(;ne<wt&&W-ne>0&&s[U-ne-1];)ne++;for(un[U*2]=ne,ne=0;ne<wt&&W+ne<Ke-1&&s[U+ne+1];)ne++;for(un[U*2+1]=ne,ne=0;ne<wt&&G-ne>0&&s[U-(ne+1)*Ke];)ne++;for(dn[U*2]=ne,ne=0;ne<wt&&G+ne<Ke-1&&s[U+(ne+1)*Ke];)ne++;dn[U*2+1]=ne}};Sn();let Ct=NaN;function Lt(U){let W=0;for(let G=7;G<It*2;G+=61)W=(W*31+U[G]+128)%1000003;if(W!==Ct){Ct=W,R.length=0;for(let G=0;G<It;G++){if(!s[G])continue;let ne=U[G*2],Me=U[G*2+1],Ve=Math.abs(ne)>Math.abs(Me),He=Ve?dn:un,ct=Ve?Ke:1,xt=0,Fe=0,Oe=0;for(let kn=-He[G*2];kn<=He[G*2+1];kn++){let Xn=G+kn*ct;xt+=U[Xn*2],Fe+=U[Xn*2+1],Oe++}xt=ne+xt/Oe*2,Fe=Me+Fe/Oe*2;let dt=Math.hypot(xt,Fe)||1;E[G*4]=127.5+127.5*xt/dt,E[G*4+1]=127.5+127.5*Fe/dt}I.needsUpdate=!0}}let pe=28,Wt=16,Le=new Float32Array(It),qe=[],R=[],b=[],X=null,re=null;function se(U){for(let W of R)E[W*4]=ce[W*2],E[W*4+1]=ce[W*2+1],E[W*4+3]=0;R.length=0;for(let W of qe)Le[W]=0,E[W*4+2]=0;qe.length=b.length=0;for(let W of X??[])!W.down&&W.kind!=="owl"&&W.x>Te[0]-pe&&W.x<Te[2]+pe&&W.z>Te[1]-pe&&W.z<Te[3]+pe&&b.push(W);for(let W of b)me(W.x,W.z,pe+Wt,(G,ne)=>{let Me=An((pe+Wt-ne)/Wt,0,1),Ve=Me*Me*(3-2*Me);Ve<=Le[G]||(Le[G]||qe.push(G),Le[G]=Ve,E[G*4+2]=Ve*255)});if(U.drift)for(let W of U.hunted)E[W*4+3]||(R.push(W),ce[W*2]=E[W*4],ce[W*2+1]=E[W*4+1],E[W*4+3]=255,E[W*4]=127.5+U.drift[W*2],E[W*4+1]=127.5+U.drift[W*2+1]);b.sort((W,G)=>Math.hypot(W.x-(Te[0]+Te[2])/2,W.z-(Te[1]+Te[3])/2)-Math.hypot(G.x-(Te[0]+Te[2])/2,G.z-(Te[1]+Te[3])/2)),I.needsUpdate=!0}let ce=new Uint8Array(It*2),me=(U,W,G,ne)=>{let Me=Math.max(0,Math.floor((U-G-We)/4)),Ve=Math.min(Ke-1,Math.floor((U+G-We)/4)),He=Math.max(0,Math.floor((W-G-We)/4)),ct=Math.min(Ke-1,Math.floor((W+G-We)/4));for(let xt=He;xt<=ct;xt++)for(let Fe=Me;Fe<=Ve;Fe++){let Oe=xt*Ke+Fe,dt=Math.hypot(We+Fe*4+2-U,We+xt*4+2-W);dt<G&&s[Oe]&&ne(Oe,dt)}},J=new Float32Array(It),ee=new Float32Array(It),le=new Float32Array(It),D=new Uint8Array(It),te=new Float32Array(It),Q=new Int32Array(It),fe=new Uint8Array(It);for(let U=0;U<It;U++)fe[U]=s[U]?0:255;let oe=[],ue=[],ke=new Float32Array(It),Qe=.86,ae=0,De=1,Xe=0,_e=0,rt=0;function Kt(U){let{walkers:W,runners:G,flow:ne,shut:Me}=U;Lt(ne),se(U),ae++;for(let Ue of oe)J[Ue]=ee[Ue]=te[Ue]=D[Ue]=0,_[Ue*4]=M[Ue*4+1]=M[Ue*4+3]=0;oe.length=ue.length=0;let Ve=Math.max(0,Math.floor((Te[0]-We)/4)-wt),He=Math.min(Ke-1,Math.floor((Te[2]-We)/4)+wt),ct=Math.max(0,Math.floor((Te[1]-We)/4)-wt),xt=Math.min(Ke-1,Math.floor((Te[3]-We)/4)+wt),Fe=(Ue,nn,it)=>{Q[Ue]!==ae&&(Q[Ue]=ae,oe.push(Ue)),J[Ue]+=nn,ee[Ue]+=it};for(let Ue=ct;Ue<=xt;Ue++)for(let nn=Ve;nn<=He;nn++){let it=Ue*Ke+nn,Yn=W[it]+G[it];if(Yn<.03)continue;let jn=G[it],Dn=Math.abs(ne[it*2])>Math.abs(ne[it*2+1]),pn=Dn?dn:un,At=Dn?Ke:1,Ai=it,hi=it,or=1-Le[it],tc=tn[it]*or;for(let Zn=pn[it*2];Zn>0&&!Me?.[Ai-At];Zn--)Ai-=At,tc+=tn[Ai]*(1-Le[Ai]);for(let Zn=pn[it*2+1];Zn>0&&!Me?.[hi+At];Zn--)hi+=At,tc+=tn[hi]*(1-Le[hi]);if(or<=0){Fe(it,Yn,jn);continue}let nc=Qe*or,Bf=nc/tc;Fe(it,Yn*(1-nc),jn*(1-nc));for(let Zn=Ai;Zn<=hi;Zn+=At)if(Le[Zn]<1){let o0=Bf*tn[Zn]*(1-Le[Zn]);Fe(Zn,Yn*o0,jn*o0)}}for(let Ue of qe){let nn=J[Ue];if(Le[Ue]<.6||!(nn>0)||W[Ue]+G[Ue]>U1.blocks)continue;let it=-1,Yn=U1.blocks;for(let jn=-1;jn<=1;jn++)for(let Dn=-1;Dn<=1;Dn++){let pn=Ue+Dn+jn*Ke;pn>=0&&pn<It&&W[pn]+G[pn]>Yn&&(Yn=W[pn]+G[pn],it=pn)}it>=0&&Fe(it,nn,ee[Ue]),J[Ue]=ee[Ue]=0}Xe=0;for(let Ue=0,nn=oe.length;Ue<nn;Ue++){let it=oe[Ue],Yn=(E[it*4]-127.5)/127.5,jn=(E[it*4+1]-127.5)/127.5,Dn=Math.abs(Yn)>.38?Math.sign(Yn):0,pn=Math.abs(jn)>.38?Math.sign(jn):0,At=it+Dn+pn*Ke,Ai=0,hi=0;if(At===it||At<0||At>=It||!s[At]?Ai=1:Me?.[At]?(Ai=1,hi=1):(Ai=An((J[At]-c*.5)/(c*.35),0,1)*le[At],D[At]===1&&(hi=.5)),le[it]+=An(Ai-le[it],-.5,.34),D[it]=hi===1?1:0,M[it*4+3]=hi*255,hi===1&&J[it]>.5){let or=J[it]*.3;Q[At]!==ae&&(Q[At]=ae,oe.push(At)),J[At]+=or,ee[At]+=ee[it]*.3,J[it]-=or,ee[it]*=.7,le[At]=1,D[At]=0,M[At*4+3]=255,M[At*4]=Math.max(M[At*4],M[it*4])}}for(let Ue of oe){let nn=We+Ue%Ke*4+2,it=We+(Ue/Ke|0)*4+2;J[Ue]<.02||nn<Je[0]+4||it<Je[1]+4||nn>Je[0]+Je[2]-4||it>Je[1]+Je[2]-4||!Ht(nn,1,it,15)||(ue.push(Ue),Xe+=J[Ue])}let Oe=f*.96-mt-Math.min(rt,f*.2);De=Math.min(1,Oe/Math.max(1,Xe*x)),_e=0;let dt=G1/Math.max(.5,Xe),kn=p(),Xn=0,la=0,a0=Ee.cells,Of=Ee.max;for(let Ue of ue){let nn=J[Ue],it=te[Ue]=Math.min(62,nn*x*De),Yn=Ue%Ke,jn=Ue/Ke|0;for(_e+=nn,_[Ue*4]=Math.max(1,Math.round(it/_6*255)),_[Ue*4+1]=An(ee[Ue]/nn,0,1)*255,_[Ue*4+2]=le[Ue]*255,_[Ue*4+3]=An((E[Ue*4+3]?Ld.hunt.pace:1)*(U.zoneDark?.[Ue]?1.25:1)*(U.pace?U.pace[Ue]:1)/3,0,1)*255,M[Ue*4+1]=An(nn/c,0,1)*255,kn+=nn*dt;kn>=1&&Xn<G1;kn--)w[Xn++]=Ue;for(let Dn=-1;Dn<=1;Dn++)for(let pn=-1;pn<=1;pn++){let At=Ue+pn+Dn*Ke;Q[At]===-ae||At<0||At>=It||la>=Of||(Q[At]=-ae,a0[la*4]=Yn+pn,a0[la*4+1]=jn+Dn,la++)}}w.fill(Xn?w[0]:65535,Xn);for(let Ue=0;Ue<It;Ue++)M[Ue*4+2]=Me?.[Ue]&&s[Ue]?128:fe[Ue];Ee.set(la),y.needsUpdate=P.needsUpdate=N.needsUpdate=!0}let xn=L.move.uE0.value,os=L.move.uE1.value,Gi=new Float32Array(24),Et=0,Vi=0;function Is(U,W,G){let ne=0,Me=Math.max(0,Math.floor((U-G-We)/4)),Ve=Math.min(Ke-1,Math.floor((U+G-We)/4)),He=Math.max(0,Math.floor((W-G-We)/4)),ct=Math.min(Ke-1,Math.floor((W+G-We)/4)),xt=Math.min(1,Math.PI*G*G/16);for(let Fe=He;Fe<=ct;Fe++)for(let Oe=Me;Oe<=Ve;Oe++){let dt=Math.hypot(Oe*4+We+2-U,Fe*4+We+2-W);dt<G+2&&(ne+=te[Fe*Ke+Oe]*Math.min(xt,(G+2-dt)/4))}return ne}function oi(U,W,G,ne,Me,Ve=0,He=0,ct=0,xt=1){if(Et>=Wn||!Ht(U,1,W,G+14))return 0;let Fe=Is(U,W,G);if(Fe<.2)return 0;let Oe=ne*x*De/Fe;Oe>1&&(ne<1e5&&(G*=Math.min(1.6,Math.sqrt(Oe))),Oe=1),xn[Et].set(U,W,G,Oe),os[Et].set(Ve,He,ct,Me),Et++;let dt=Oe*Fe*xt;return rt+=dt,Gi[Vi|0]+=dt,xt===1&&gt(U,W,G,dt),dt}let tr=0,Si=1,nr=2,ir=3,Ls={rocket:1.5,bazooka:1.1,strike:1.2,canister:1.2,cannon:1.1,stomp:1},oa=[],wi=[],Q1=new Set(["rocket","bazooka","strike","cannon","canister"]),sr=uo.anvil.main.half+.3,Ei=[],Eo=[],rr=0;function ec(U,W){let G=W===nr,ne=U.r??1.5;if(Et>=Wn||!Ht(U.x,1,U.z,ne+14))return 0;let Me=G||W===tr?1:0,Ve=U.dx??0,He=U.dz??0,ct=G?To(U.x,U.z,Ve,He,ne,sr):Is(U.x,U.z,ne);return xn[Et].set(U.x,U.z,G?ne+.2:ne,G?sr:1),os[Et].set(G?1:Ls[U.w],Ve*Me,He*Me,G?5:Si),Et++,rt+=ct,Gi[Vi|0]+=ct,gt(U.x,U.z,G?Math.min(ne,3):ne,Math.min(ct,d.heap*.2)),Ei.length>=Zs&&Ei.shift(),Ei.push({x:U.x,z:U.z,r:ne,w:G?sr:0,dx:Ve,dz:He,t:_t}),rr=-1,ct}function To(U,W,G,ne,Me,Ve){let He=0;for(let ct=-Me+.5;ct<Me;ct++)for(let xt of[-Ve/2,Ve/2]){let Fe=qt(U+G*ct-ne*xt,W+ne*ct+G*xt);Fe>=0&&(He+=te[Fe]/16*Ve)}return He}function S(){let U=0;for(let W=Ei.length-1;W>=0;W--){let G=Ei[W],ne=_t-G.t,Me=G.w?G.r:G.r-ne*1.6;if(Me<G.r*.35||ne<0||G.w&&ne>1.5){Ei.splice(W,1),rr=-1;continue}L.move.uH0.value[U].set(G.x,G.z,Me,G.w),L.move.uH1.value[U++].set(G.dx,G.dz,0,0)}for(let W=$e.length-1;W>=0;W--){let G=$e[W];_t-G.t>3.5?$e.splice(W,1):U<Zs&&(L.move.uH0.value[U].set(G.x+G.dx*7,G.z+G.dz*7,9,G.w),L.move.uH1.value[U++].set(G.dx,G.dz,0,0))}if(L.move.uHn.value=U,rr!==U){rr=U;for(let W of Eo.splice(0))tn[W]=H[W];for(let W of Ei)if(!W.w)for(let G=W.z-W.r;G<=W.z+W.r;G+=4)for(let ne=W.x-W.r;ne<=W.x+W.r;ne+=4){let Me=qt(ne,G);Me>=0&&Math.hypot(We+Me%Ke*4+2-W.x,We+(Me/Ke|0)*4+2-W.z)<W.r-1&&(tn[Me]=.04*H[Me],Eo.push(Me))}}}let O=new Set(["rifle","pistol","mg","gatling"]),j=[],q=2,Y=14;function xe(U){if(!Ht(U.x,1,U.z,14))return 0;let W=j.find(ne=>ne.slot===U.slot&&(ne.w===U.w||ne.owed<1));W||j.push(W={slot:U.slot,owed:0});let G=U.n*x*De;return Object.assign(W,{w:U.w,x:U.x,z:U.z,dx:U.dx,dz:U.dz,t:_t,d:U.d??10}),W.owed+=G,W.owed-=Ce(U,W.owed),rt+=G,Gi[Vi|0]+=G,gt(U.x,U.z,Math.max(1.5,U.r??1.5),G),G}function Ce(U,W){let G=0;return re&&me(U.x,U.z,5.5,ne=>{Et>=Wn-6||re.shut?.[ne]||D[ne]||Le[ne]<.6||!(te[ne]>0)||te[ne]>W-G+1.5||re.walkers[ne]+re.runners[ne]>U1.blocks||(G+=te[ne],te[ne]=0,xn[Et].set(We+ne%Ke*4+2,We+(ne/Ke|0)*4+2,2,1),os[Et].set(0,U.dx,U.dz,6),Et++)}),Math.min(G,W)}function ge(){let U=Et;for(let W=j.length-1;W>=0;W--)_t-j[W].t>2&&(rn.late+=j[W].owed,j.splice(W,1));j.sort((W,G)=>(W.turn??0)-(G.turn??0));for(let W of j){if(Et>=Wn||Et-U>=6)break;if(W.owed<1||Is(W.x+W.dx*3,W.z+W.dz*3,6)<.5)continue;let G=!1;for(let Me=U;Me<Et;Me++)Math.hypot(xn[Me].x-W.x,xn[Me].y-W.z)<9&&(G=!0);if(G)continue;let ne=Math.min(q,Math.floor(W.owed));W.owed-=ne,W.turn=_t,xn[Et].set(W.x,W.z,Y,Math.min(10,Math.max(1,W.d-2))),os[Et].set(ne,W.dx,W.dz,4),Et++}}let be=U=>{let W=U.w==="crush"?ir:U.w==="cannon"&&!U.burst?nr:Ls[U.w]?Si:tr,G=W===Si&&U.w!=="canister"?0:1,ne=Q1.has(U.w)&&(W===Si||U.dx!==void 0)?ec(U,W):O.has(U.w)&&U.dx!==void 0?xe(U):oi(U.x,U.z,Math.max(1.5,U.r??1.5),U.n,W,W===Si?Ls[U.w]:0,(U.dx??0)*G,(U.dz??0)*G);m?.kill(U.x,U.z,Math.max(1.5,U.r??1.5),ne||U.n*v6,W===Si,Ls[U.w]??0,(U.dx??0)*G,(U.dz??0)*G,ne>0)};function Ne(U,W){X=W;for(let G of W??[]){let ne=wi[G.slot]??={x:G.x,z:G.z,dx:0,dz:0},Me=G.x-ne.x,Ve=G.z-ne.z,He=Math.hypot(Me,Ve);He>.4&&(ne.x=G.x,ne.z=G.z,ne.dx=Me/He,ne.dz=Ve/He)}for(let G of U)G.t==="climb"&&Ze.push(G);for(let G of U)if(G.t==="shot"&&G.w==="cannon"&&G.slot!==void 0){let ne=Math.hypot(G.tx-G.x,G.tz-G.z)||1;oa[G.slot]={tx:G.tx,tz:G.tz,dx:(G.tx-G.x)/ne,dz:(G.tz-G.z)/ne}}for(let G of U)if(G.t==="kills"&&G.slot!==void 0){let ne=W?.[G.slot],Me=ne?G.x-ne.x:0,Ve=ne?G.z-ne.z:0,He=Math.hypot(Me,Ve);if(He>.5&&(G.dx=Me/He,G.dz=Ve/He,G.d=He),G.w==="crush"&&wi[G.slot]&&(G.dx=wi[G.slot].dx,G.dz=wi[G.slot].dz),G.w==="cannon"){let ct=oa[G.slot];ct&&(G.dx=ct.dx,G.dz=ct.dz,G.burst=Math.hypot(G.x-ct.tx,G.z-ct.tz)<.3)}}}let Ze=[],$e=[],Ae=[];function lt(U){let W=qt(U.x,U.z),G=Ih[U.gate];if(!G||W<0||Et>=Wn||!Ht(U.x,1,U.z,6))return;let ne=-G.d[0],Me=-G.d[1],Ve=U.x-ne*5,He=U.z-Me*5,ct=U.n*x*De*(1+.35*Le[W]),xt=Is(Ve,He,4.4);if(xt<.5)return;let Fe=xt;for(let dt of Ae)Math.hypot(dt.x-Ve,dt.z-He)<5&&(xt-=dt.m*Math.max(0,1-(_t-dt.t)/3.2));xn[Et].set(Ve,He,4.4,Math.min(1,ct/Math.max(xt,Fe*.3))),Ae.push({x:Ve,z:He,m:ct,t:_t})>12&&Ae.shift(),os[Et].set(0,ne,Me,7),Et++;let Oe=$e.findIndex(dt=>dt.gate===U.gate);Oe>=0&&$e.splice(Oe,1),$e.push({gate:U.gate,x:G.x,z:G.z,dx:ne,dz:Me,w:G.half+6,t:_t})}function Yt(U,W,G,{dir:ne=[0,0],power:Me=1,n:Ve=1e6}={}){if(Me<=1&&(ne[0]||ne[1])){let He=Math.hypot(ne[0],ne[1]);oi(U,W,G,Ve,nr,0,ne[0]/He,ne[1]/He,Me*.6);return}for(let He=nt.length-1;He>=0;He--)Math.hypot(nt[He].x-U,nt[He].z-W)<G*.7&&li(He);Jt=!0,oi(U,W,G,Ve,Si,Math.max(.5,Me),ne[0],ne[1],.6)}let nt=[],mt=0,Jt=!1,Pe=new F(1e9,0,0),_t=0;function gt(U,W,G,ne){let Me=D[qt(U,W)]||M[qt(U,W)*4+3]>60?.55:.2;for(let Ve=ne*Me+p();Ve>=1;Ve--){let He=p()*6.2832,ct=Math.sqrt(p())*(G+1),xt=U+Math.sin(He)*ct,Fe=W+Math.cos(He)*ct,Oe=qt(xt,Fe),dt=(Fe-We|0)*Ke*q1+(xt-We|0);if(Oe<0||!(A[dt]>.6))continue;nt.length>=d.heap*1.1&&li(0);let kn=ke[Oe],Xn=Math.min(1.5,kn*p()*1.25);nt.push({x:xt,z:Fe,y:Xn+(o?o(xt,Fe):0)+.02,a:p()*6.2832,s:p(),f:p()*6.2832,born:_t+2.5+p()*3,gone:1e6,c:Oe}),ke[Oe]=Math.min(1.5,kn+.045),ks(Oe),Jt=!0}for(let Ve=0;Ve<nt.length-d.heap;Ve++)nt[Ve].gone>1e5&&(nt[Ve].gone=_t);for(;nt.length&&nt[0].gone<_t-3;)li(0)}function li(U){let W=nt[U];ke[W.c]=Math.max(0,ke[W.c]-.045),ks(W.c),nt.splice(U,1)}let qt=(U,W)=>{let G=Math.floor((U-We)/4),ne=Math.floor((W-We)/4);return G<0||ne<0||G>=Ke||ne>=Ke?-1:ne*Ke+G},ks=U=>{M[U*4]=ke[U]/1.6*.8*255};function Ti(){Jt=!1,Pe.copy(ot),mt=0;for(let U of nt){if(!Ht(U.x,.5,U.z,9))continue;let W=mt++*8;g[W]=U.x,g[W+1]=U.y,g[W+2]=U.z,g[W+3]=U.a,g[W+4]=U.s,g[W+5]=U.f,g[W+6]=U.born%3600,g[W+7]=U.gone<1e5?U.gone%3600:1e6}B.needsUpdate=!0}let rn={alive:0,corpses:0,particles:0,drawn:[0,0,0,0],tris:0,inView:0,share:1,passes:2,ms:0,late:0},ut=1,kt=0,jt=0,Tt=0,Xt=0;function ci(U,W){re=W;let G=performance.now(),ne=W.height??1080;U=Math.min(U,.1),_t=W.time??_t+U,St(W.camera,ne),$.uT.value=_t%3600,V.value=W.map??0;let Me=ot.distanceTo(ze)>25;if(ze.copy(ot),Et=0,Me&&($e.length=0),W.events)for(let Oe of W.events)Oe.type==="kills"&&Oe.n>0&&be(Oe);for(let Oe of ar.splice(0))Array.isArray(Oe)?Yt(...Oe):be(Oe);for(let Oe of Ze.splice(0))lt(Oe);let Ve=Et;ge(),S(),(Vi+=U*(rt>f*.15?5:3))>=24&&(Vi=0);{let Oe=(Vi+1)%24|0;rt-=Gi[Oe],Gi[Oe]=0}if((ut+=U)>=.095||Me||Ve){if(ut=0,Me){le.fill(1);for(let Oe=0;Oe<5;Oe++)Kt(W)}Kt(W)}kt=Math.min(f-mt,Math.ceil(Xe*x*De*1.05+Math.max(0,rt)*1.1+96)),kt>=jt?(jt=kt,Xt=Tt=0):(Xt+=U,Tt=Math.max(Tt,kt),Xt>.7&&(jt=Math.max(kt,Math.min(jt,Tt)),Xt=Tt=0),jt>kt*2&&(jt=kt*2)),L.move.uLife.value=rt>f*.3?.25:rt>f*.15?.45:1;for(let Oe=Me?5:1;Oe>0;Oe--){L.move.uHaste.value=W.haste??1,L.move.uUn.value=Math.min(_o,b.length);for(let dt=0;dt<_o&&dt<b.length;dt++)L.move.uU.value[dt].set(b[dt].x,b[dt].z,uo[b[dt].kind].r+.45,0);L.step(Me?1/60:U,_t%3600,Je,kt,jt,Et,Me),Me&&(Et=0)}(Jt||Pe.distanceTo(ot)>5)&&Ti(),m?.frame(Me?5/60:U,_t,jt,mt,V.value>.5);let He=d.lod,ct=pt===0?.92:1.05,xt=pt===3?1.05:.95,Fe=jt+mt;pt=Rt>He[0]*ct?0:Rt<=He[1]*xt?3:Fe*Ie[1]>d.tris*(pt===2?.8:1)?2:1,$.uGrow.value=An(3.4/Rt,1,1.5)*(x<2?1.1:1)*(Pt?1:An(1.6-V.value*1.6,0,1)),K.geometry=de[pt],$.uLive.value=jt,de[pt].instanceCount=Fe,K.visible=Fe>0&&(Pt||V.value<.995),he&&(he.visible=pt<3,de[2].instanceCount=Fe),rn.particles=Fe,rn.corpses=mt,rn.alive=Math.round(Xe*x*De),rn.drawn.fill(0),rn.drawn[pt]=Fe,rn.tris=Fe*Ie[pt],rn.inView=_e,rn.share=De,rn.ms=performance.now()-G}let ar=[];function zf(){e.remove(Z);for(let U of de)U.dispose();ie.dispose(),he?.material.dispose(),Ee.dispose(),L.dispose();for(let U of[y,I,P,N,B])U.dispose()}return{update:ci,brief:Ne,reshape:()=>{Sn(),Ct=NaN;for(let U=0;U<It;U++)fe[U]=s[U]?0:255},dispose:zf,group:Z,stats:rn,max:f,x,tris:Ie,fling:(...U)=>{ar.push(U)},debug:{sim:L.move,read:()=>L.read(),strike:U=>{ar.push(U)},want:te,jam:le,sp:J,heaps:nt,uniforms:$}}}var Cs=new URLSearchParams(location.search),Qs=T1.A.pal,bi=Cs.get("field")==="full",Kh=Cs.get("tier")??"high",Ef=Cs.get("manual")==="1",Df={game:{pos:[-8,130,92],look:[-14,0,0],fov:30,fog:.0018,exposure:1.5},gate:{pos:[-6,46,33],look:[-9,0,0],fov:30,fog:.0018,exposure:1.5},near:{pos:[10,10,4.5],look:[-9,.5,-1],fov:38,fog:.005,exposure:1.4},front:{pos:[4.5,3.2,3.5],look:[-6,1.2,-1],fov:45,fog:.005,exposure:1.4},side:{pos:[-60,2.2,7.4],look:[-61,1,0],fov:50,fog:.004,exposure:2.2},far:{pos:[44,44,5],look:[-24,0,0],fov:38,fog:.004,exposure:1.5},top:{pos:[-24,88,.1],look:[-24,0,0],fov:38,fog:.002,exposure:1.6,vignette:.3},crowd:{pos:[20,20,0],look:[-40,0,0],fov:55,fog:.004,exposure:1.5},full:{pos:[62,74,0],look:[-52,0,0],fov:52,fog:.003,exposure:1.6}},K1=Df[Cs.get("view")]?Cs.get("view"):bi?"full":"near",Mo=Df[K1];Object.assign(mi,{min:[-220,0,-90],size:[260,14,180],cell:2});var Mi=160,Jh=15.5,Qh=new Uint8Array(Mi*Mi),ai=new Float32Array(Mi*Mi),yi=new Float32Array(Mi*Mi),e0=new Int8Array(Mi*Mi*2),t0=new Uint8Array(Mi*Mi),qn=(i,e)=>e*Mi+i,Rs=bi?44:30,Nf=79,ia=bi?62:78,sa=bi?97:81,Bi=Ys(11),ra=Nf;for(let i=ia;i<=sa;i++)for(let e=Rs;e<=96;e++)t0[qn(e,i)]=1,e0[qn(e,i)*2]=127,e===Nf+1&&(Qh[qn(e,i)]=1);for(let i=ia;i<=sa;i++)for(let e=Rs;e<=ra;e++){let t=(e-Rs)/(ra-Rs);if(bi)ai[qn(e,i)]=14.6;else{let n=t>.82?14:t>.35?5+3*Math.sin(e*.7+i):6;ai[qn(e,i)]=Math.max(0,n)*.88,yi[qn(e,i)]=Math.max(0,n)*.12}}var Y1=0,Zh=[],Tf=1.2,Af=.1;function Rf(i,e,t){for(let n=ra-1;n>=Rs;n--)for(let s=ia;s<=sa;s++){let r=qn(n,s),a=Math.max(0,Jh-i[r+1]-e[r+1]),o=Math.min(i[r]*t*.1/4,a);i[r]-=o,i[r+1]+=o}}function Cf(i,e,t,n){let s=[],r=0;for(let l=ia;l<=sa;l++)for(let c=Rs;c<=ra;c++){let h=Math.hypot(c*4-318-i,l*4-318-e),m=Math.max(0,Math.min(1,(t+2-h)/3))*(ai[qn(c,l)]+yi[qn(c,l)]);m>0&&(s.push([qn(c,l),m]),r+=m)}let a=Math.min(1,n/(r||1)),o=0;for(let[l,c]of s){let h=ai[l]+yi[l],m=c*a/h;o+=c*a,ai[l]*=1-m,yi[l]*=1-m}o>0&&Zh.push({type:"kills",x:i,z:e,r:t,n:o})}var Uf=[];function M6(){Y1+=.1,Rf(ai,yi,1.2),Rf(yi,ai,3);for(let i=Rs;i<=ra;i++)for(let e=ia;e<sa;e++)for(let t of[ai,yi]){let n=qn(i,e),s=qn(i,e+1),r=(t[n]-t[s])*.02;t[n]-=r,t[s]+=r}for(let i=ia;i<=sa;i++){let e=qn(Rs,i),t=1+.7*Math.sin(Y1*.35+i),n=(bi?.12:.55)*t,s=Jh-ai[e]-yi[e];ai[e]+=Math.min(s,n)*.86,yi[e]+=Math.min(s,n)*.14}if(Y1>=Tf){Tf+=1.5;let i=Bi.range(bi?-90:-26,-5),e=bi?Bi.range(-60,60):Bi.range(-6,6);Cf(i,e,4,30),Uf.push([i,e])}Y1>=Af&&(Af+=.2,Cf(Bi.range(-7,-1),Bi.range(-7,7),1.2,1.4))}var{renderer:So,scene:Hi,camera:n0,composer:S6}=Ed(Mo),i0=new E1(n0,So.domElement);i0.target.set(...Mo.look);i0.maxPolarAngle=1.5;K1!=="top"&&i0.update();var Ps=new oo,Ff=new oo,J1=[],s0=[];Ps.box("ground",Qs.asphalt,-60,-.5,0,500,.5,400);for(let i=-200;i<60;i+=6)Ps.box("ground",Qs.lane,i,0,0,2.6,.02,.18);if(!bi)for(let i of[-1,1])for(let e=-201,t=0;e<48;e+=27,t++){let s=(4+(t*5+(i>0?2:0))%4)*3.2;Ps.box("facade",Qs.walls[(t+(i>0?3:0))%6],e+12,0,i*17,24,s,18),Ps.box("wall",Qs.trim,e+12,s,i*17,24+.4,.5,18.4)}var $h=bi?72:8;for(let i=-$h+2.4;i<$h;i+=4.6)hd(Ff,Qs,Bi,.75,i,Math.PI/2,6,3);for(let i=-186,e=0;i<30;i+=24,e++)cd(Ps,Qs,i,(e%2?1:-1)*($h-.2),e%2?Math.PI:0,!0,J1);for(let i of bi?[-60,-36,-12,12,36,60]:[-7,7])Ps.box("metal",Qs.dark,3,0,i,.18,6,.18),Ps.box("glow","#e6f1ff",2.7,5.7,i,.9,.55,.9),s0.push({p:[2,6,i],c:"#dfeaff",k:700,r:60,to:[-9,0,i*.6],ang:1,pen:.6});Ah(Hi,Ps,!1);var r0=new On;Ah(r0,Ff,!1);Hi.add(r0);for(let i of J1)s0.push({p:i,c:"#ff9d45",k:290,r:34,to:[i[0],0,i[2]],ang:1.2,pen:.7});Object.assign(co,dd(s0));Hi.background=new Se("#0a1018");Hi.fog=new Aa("#101a26",Mo.fog);Hi.add(new Ha("#6f8fb5","#1b1a1c",.95));var er=new Wa("#8fb2e0",.95);er.position.set(60,230,-120);er.castShadow=!0;Object.assign(er.shadow.camera,{left:-220,right:220,top:160,bottom:-160,near:10,far:500});er.shadow.mapSize.set(2048,2048);er.shadow.bias=-5e-4;er.shadow.normalBias=.12;Hi.add(er);var Ks=new Va("#ff8a3a",0,34,1.6);Hi.add(Ks);var wo=new On;Hi.add(wo);for(let i of J1)Sd(wo,i,[i[0],0,i[2]],"#ff9d45",5,.12);Cs.get("rain")==="1"&&wd(wo,[Mo.pos[0]-70,Mo.pos[0]+20,40,-40,40],7e3,1,.16);Hi.add(pd(J1.map(i=>({p:i,c:"#ff9d45",k:.55,w:.9,l:3.6})),Jr,"if(abs(w.z)>8.)discard;"));var Rn=wf({renderer:So,scene:Hi,materials:Es,tier:Kh,walk:t0,cap:Jh}),Z1=[];function w6(i,e){let t=new On,n=[];for(let s=0;s<14;s++){let r=Bi()*6.28,a=Bi()*2.6;n.push({x:i+Math.cos(r)*a,y:.8+Bi()*2.6,z:e+Math.sin(r)*a,s:Bi.range(2,4),a:.55,c:["#ffd080","#ff9a3a","#ff6a20"][s%3]})}Md(t,n,!0),wo.add(t),Z1.push({g:t,t:0}),Ks.position.set(i,3.5,e),Ks.userData.t=0}var Pf=0,jh=0;function aa(i){for(jh+=i,Pf+=i;jh>=.1-1e-6;)jh-=.1,M6();for(let[t,n]of Uf.splice(0))w6(t,n);Ks.userData.t=(Ks.userData.t??9)+i,Ks.intensity=260*Math.exp(-Ks.userData.t*7);for(let t=Z1.length-1;t>=0;t--){let n=Z1[t];n.t+=i;let s=Math.max(0,1-n.t/.55);n.g.children.forEach(r=>{r.material.opacity=.55*s*s}),n.g.position.y=n.t*2.5,s===0&&(wo.remove(n.g),n.g.children.forEach(r=>r.material.dispose()),Z1.splice(t,1))}let e=Zh;Zh=[],Rn.update(i,{walkers:ai,runners:yi,flow:e0,shut:Qh,camera:n0,events:e,time:Pf,height:So.domElement.height})}for(let i=0,e=+(Cs.get("t")??6)*30;i<e;i++)aa(1/30);var If=0,j1=0,Lf=document.getElementById("hud"),Js=()=>S6.render(),E6=()=>({tier:Kh,view:K1,triPerLod:Rn.tris,figures:Rn.x,...Rn.stats});(function i(e=0){if(requestAnimationFrame(i),window.__hold||Ef&&j1>5)return;let t=Math.min(.05,(e-If)/1e3||.016);If=e,Ef||aa(t),Js(),++j1===2&&(So.shadowMap.autoUpdate=!1),j1===6&&(window.__ready=E6()),Lf&&j1%20===0&&(Lf.textContent=`${Rn.stats.alive} \u53EA \xB7 ${Rn.stats.corpses} \u5C38\u4F53 \xB7 ${(Rn.stats.tris/1e3).toFixed(0)}k \u4E09\u89D2\u5F62 \xB7 \u66F4\u65B0 ${Rn.stats.ms.toFixed(2)} ms`)})();window.__breach=()=>{ra=96,Qh.fill(0),r0.visible=!1};window.__horde=Rn;window.__camera=n0;window.__field={walkers:ai,runners:yi,flow:e0,walk:t0};window.__step=(i,e=1)=>{for(let t=0;t<e;t++)aa(i);return Js(),{...Rn.stats}};var $1=()=>{let i=So.getContext(),e=new Uint8Array(4);return i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,e),performance.now()};window.__bench=i=>{window.__hold=!0;for(let n=0;n<5;n++)aa(1/60),Js();let e=$1();for(let n=0;n<i;n++)aa(1/60),Js();let t=($1()-e)/i;return window.__hold=!1,t};window.__benchDetail=i=>{window.__hold=!0;let e=[],t=0;for(let r=0;r<i;r++)aa(1/60),e.push(Rn.stats.ms),Js(),t+=Rn.stats.tris;Rn.group.visible=!1,Js();let n=$1();for(let r=0;r<i;r++)Js();let s=($1()-n)/i;return Rn.group.visible=!0,window.__hold=!1,e.sort((r,a)=>r-a),{updateAvg:e.reduce((r,a)=>r+a,0)/i,updateP95:e[Math.floor(i*.95)],updateMax:e[i-1],sceneWithoutHorde:s,tris:t/i,...Rn.stats}};addEventListener("resize",()=>location.reload());var kf=document.getElementById("bar");if(Cs.get("ui")==="0")document.body.classList.add("bare");else if(kf){let i=(e,t,n)=>{let s=new URLSearchParams(location.search);for(let r in e)s.set(r,e[r]);return`<a class="${n?"on":""}" href="?${s}">${t}</a>`};kf.innerHTML=[["game","\u6E38\u620F"],["gate","\u5173\u53E3"],["near","\u8FD1"],["front","\u5E73\u89C6"],["far","\u8FDC"],["top","\u4FEF\u89C6"]].map(([e,t])=>i({view:e},t,e===K1)).join("")+"<i></i>"+[["high","\u9AD8"],["mid","\u4E2D"],["pad","\u5E73\u677F"],["low","\u4F4E"]].map(([e,t])=>i({tier:e},t,e===Kh)).join("")}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
