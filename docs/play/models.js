(()=>{var Mm=Object.defineProperty;var Sm=(i,t)=>{for(var e in t)Mm(i,e,{get:t[e],enumerable:!0})};var Oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},df=0,Lc=1,pf=2;var ts=1,mf=2,Zs=3,zi=0,rn=1,Ie=2,gi=0,es=1,Fn=2,Nc=3,Uc=4,La=5;var ns=100,gf=101,xf=102,_f=103,vf=104,yf=200,Na=201,bf=202,Mf=203,Fc=204,Yr=205,Sf=206,wf=207,Ef=208,Tf=209,Af=210,Rf=211,Cf=212,Pf=213,If=214,na=0,ia=1,sa=2,Is=3,ra=4,oa=5,aa=6,la=7,Ua=0,Df=1,Lf=2,Zn=0,Oc=1,Bc=2,zc=3,kc=4,Hc=5,Vc=6,Gc=7,Mc="attached",Nf="detached",Wc=300,is=301,Ks=302,Fa=303,Oa=304,Ds=1e3,Wn=1001,ca=1002,We=1003,Uf=1004;var Zr=1005;var Ue=1006,Ba=1007;var On=1008;var qe=1009,Xc=1010,qc=1011,$s=1012,za=1013,Bn=1014,wn=1015,we=1016,ka=1017,Ha=1018,ss=1020,Yc=35902,Zc=35899,Kc=1021,$c=1022,on=1023,ui=1026,xi=1027,Jc=1028,Va=1029,Kn=1030,Ga=1031;var Wa=1033,Kr=33776,$r=33777,Jr=33778,jr=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,Ka=36196,$a=37492,Ja=37496,ja=37488,Qa=37489,Qr=37490,tl=37491,el=37808,nl=37809,il=37810,sl=37811,rl=37812,ol=37813,al=37814,ll=37815,cl=37816,hl=37817,ul=37818,fl=37819,dl=37820,pl=37821,ml=36492,gl=36494,xl=36495,_l=36283,vl=36284,to=36285,yl=36286;var _r=2300,ha=2301,ta=2302,Sc=2303,wc=2400,Ec=2401,Tc=2402;var Ff=3200;var eo=0,Of=1,_i="",dn="srgb",vr="srgb-linear",yr="linear",le="srgb";var ea=7680;var Bf=519,zf=512,kf=513,Hf=514,jc=515,Vf=516,Gf=517,Qc=518,th=519,Wf=35044;var eh="300 es",Mn=2e3,Ls=2001;function wm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){let i=br("canvas");return i.style.display="block",i}var Pu={},Ns=null;function nh(...i){let t="THREE."+i.shift();Ns?Ns("log",t,...i):console.log(t,...i)}function qf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=qf(i);let t="THREE."+i.shift();if(Ns)Ns("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=qf(i);let t="THREE."+i.shift();if(Ns)Ns("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mr(...i){let t=i.join(" ");t in Pu||(Pu[t]=!0,Nt(...i))}function Yf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zf={[na]:na,[sa]:aa,[ra]:ra,[Is]:oa,[ia]:ia,[aa]:sa,[la]:la,[oa]:Is},Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Iu=1234567,gr=Math.PI/180,Us=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function ih(i,t){return(i%t+t)%t}function Tm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Am(i,t,e){return i!==t?(e-i)/(t-i):0}function xr(i,t,e){return(1-e)*i+e*t}function Rm(i,t,e,n){return xr(i,t,1-Math.exp(-e*n))}function Cm(i,t=1){return t-Math.abs(ih(i,t*2)-t)}function Pm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Im(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Lm(i,t){return i+Math.random()*(t-i)}function Nm(i){return i*(.5-Math.random())}function Um(i){i!==void 0&&(Iu=i);let t=Iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fm(i){return i*gr}function Om(i){return i*Us}function Bm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function zm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function km(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),p=r((t-n)/2),d=o((t-n)/2),m=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*p,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*p,a*c);break;case"ZXZ":i.set(l*p,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*m,a*h,a*c);break;default:Nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kf(i,t){if(t.constructor===Float32Array)return i;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $f(i,t){if(t.constructor===Float32Array)return i;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var oh={DEG2RAD:gr,RAD2DEG:Us,generateUUID:rs,clamp:Qt,euclideanModulo:ih,mapLinear:Tm,inverseLerp:Am,lerp:xr,damp:Rm,pingpong:Cm,smoothstep:Pm,smootherstep:Im,randInt:Dm,randFloat:Lm,randFloatSpread:Nm,seededRandom:Um,degToRad:Fm,radToDeg:Om,isPowerOfTwo:Bm,ceilPowerOfTwo:zm,floorPowerOfTwo:sh,setQuaternionFromProperEuler:km,normalize:$f,denormalize:Kf},wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],d=r[o+0],m=r[o+1],x=r[o+2],g=r[o+3];if(p!==g||l!==d||c!==m||h!==x){let f=l*d+c*m+h*x+p*g;f<0&&(d=-d,m=-m,x=-x,g=-g,f=-f);let u=1-a;if(f<.9995){let y=Math.acos(f),M=Math.sin(y);u=Math.sin(u*y)/M,a=Math.sin(a*y)/M,l=l*u+d*a,c=c*u+m*a,h=h*u+x*a,p=p*u+g*a}else{l=l*u+d*a,c=c*u+m*a,h=h*u+x*a,p=p*u+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=y,c*=y,h*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],d=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+h*p+l*m-c*d,t[e+1]=l*x+h*d+c*p-a*m,t[e+2]=c*x+h*m+a*d-l*p,t[e+3]=h*x-a*p-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),d=l(n/2),m=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*p+c*m*x,this._y=c*m*p-d*h*x,this._z=c*h*x+d*m*p,this._w=c*h*p-d*m*x;break;case"YXZ":this._x=d*h*p+c*m*x,this._y=c*m*p-d*h*x,this._z=c*h*x-d*m*p,this._w=c*h*p+d*m*x;break;case"ZXY":this._x=d*h*p-c*m*x,this._y=c*m*p+d*h*x,this._z=c*h*x+d*m*p,this._w=c*h*p-d*m*x;break;case"ZYX":this._x=d*h*p-c*m*x,this._y=c*m*p+d*h*x,this._z=c*h*x-d*m*p,this._w=c*h*p+d*m*x;break;case"YZX":this._x=d*h*p+c*m*x,this._y=c*m*p+d*h*x,this._z=c*h*x-d*m*p,this._w=c*h*p-d*m*x;break;case"XZY":this._x=d*h*p-c*m*x,this._y=c*m*p-d*h*x,this._z=c*h*x+d*m*p,this._w=c*h*p+d*m*x;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],d=n+a+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>p){let m=2*Math.sqrt(1+n-a-p);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>p){let m=2*Math.sqrt(1+a-n-p);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ql=new L,Du=new me,zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],m=n[5],x=n[8],g=s[0],f=s[3],u=s[6],y=s[1],M=s[4],v=s[7],T=s[2],E=s[5],_=s[8];return r[0]=o*g+a*y+l*T,r[3]=o*f+a*M+l*E,r[6]=o*u+a*v+l*_,r[1]=c*g+h*y+p*T,r[4]=c*f+h*M+p*E,r[7]=c*u+h*v+p*_,r[2]=d*g+m*y+x*T,r[5]=d*f+m*M+x*E,r[8]=d*u+m*v+x*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,d=a*l-h*r,m=c*r-o*l,x=e*p+n*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=p*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=m*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tc.makeScale(t,e)),this}rotate(t){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tc=new zt,Lu=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hm(){let i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:t,whitePoint:n,transfer:yr,toXYZ:Lu,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Lu,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var ne=Hm();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=br("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vm=0,Fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ec(s[o].image)):r.push(ec(s[o]))}else r=ec(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var Gm=0,nc=new L,sn=class i extends Nn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=Ue,o=On,a=on,l=qe,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=rs(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ds:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ds:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Wc;sn.DEFAULT_ANISOTROPY=1;var se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],d=l[1],m=l[5],x=l[9],g=l[2],f=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-g)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+g)<.1&&Math.abs(x+f)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(m+1)/2,T=(u+1)/2,E=(h+d)/4,_=(p+g)/4,b=(x+f)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=_/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((f-x)*(f-x)+(p-g)*(p-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-x)/y,this.y=(p-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends Nn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Te=class extends fa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mr=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ci=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ft=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,p,d,m,x,g,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,p,d,m,x,g,f)}set(t,e,n,s,r,o,a,l,c,h,p,d,m,x,g,f){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=p,u[14]=d,u[3]=m,u[7]=x,u[11]=g,u[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*p,x=a*h,g=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=m+x*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=x+m*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,m=l*p,x=c*h,g=c*p;e[0]=d+g*a,e[4]=x*a-m,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=m*a-x,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,m=l*p,x=c*h,g=c*p;e[0]=d-g*a,e[4]=-o*p,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,m=o*p,x=a*h,g=a*p;e[0]=l*h,e[4]=x*c-m,e[8]=d*c+g,e[1]=l*p,e[5]=g*c+d,e[9]=m*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=g-d*p,e[8]=x*p+m,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*p+x,e[10]=d-g*p}else if(t.order==="XZY"){let d=o*l,m=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=d*p+g,e[5]=o*h,e[9]=m*p-x,e[2]=x*p-m,e[6]=a*h,e[10]=g*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wm,t,Xm)}lookAt(t,e,n){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Si.crossVectors(n,un),Si.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Si.crossVectors(n,un)),Si.normalize(),Co.crossVectors(un,Si),s[0]=Si.x,s[4]=Co.x,s[8]=un.x,s[1]=Si.y,s[5]=Co.y,s[9]=un.y,s[2]=Si.z,s[6]=Co.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],m=n[13],x=n[2],g=n[6],f=n[10],u=n[14],y=n[3],M=n[7],v=n[11],T=n[15],E=s[0],_=s[4],b=s[8],I=s[12],A=s[1],R=s[5],D=s[9],O=s[13],P=s[2],k=s[6],H=s[10],V=s[14],et=s[3],Y=s[7],$=s[11],nt=s[15];return r[0]=o*E+a*A+l*P+c*et,r[4]=o*_+a*R+l*k+c*Y,r[8]=o*b+a*D+l*H+c*$,r[12]=o*I+a*O+l*V+c*nt,r[1]=h*E+p*A+d*P+m*et,r[5]=h*_+p*R+d*k+m*Y,r[9]=h*b+p*D+d*H+m*$,r[13]=h*I+p*O+d*V+m*nt,r[2]=x*E+g*A+f*P+u*et,r[6]=x*_+g*R+f*k+u*Y,r[10]=x*b+g*D+f*H+u*$,r[14]=x*I+g*O+f*V+u*nt,r[3]=y*E+M*A+v*P+T*et,r[7]=y*_+M*R+v*k+T*Y,r[11]=y*b+M*D+v*H+T*$,r[15]=y*I+M*O+v*V+T*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],d=t[10],m=t[14],x=t[3],g=t[7],f=t[11],u=t[15],y=l*m-c*d,M=a*m-c*p,v=a*d-l*p,T=o*m-c*h,E=o*d-l*h,_=o*p-a*h;return e*(g*y-f*M+u*v)-n*(x*y-f*T+u*E)+s*(x*M-g*T+u*_)-r*(x*v-g*E+f*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],d=t[10],m=t[11],x=t[12],g=t[13],f=t[14],u=t[15],y=e*a-n*o,M=e*l-s*o,v=e*c-r*o,T=n*l-s*a,E=n*c-r*a,_=s*c-r*l,b=h*g-p*x,I=h*f-d*x,A=h*u-m*x,R=p*f-d*g,D=p*u-m*g,O=d*u-m*f,P=y*O-M*D+v*R+T*A-E*I+_*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return t[0]=(a*O-l*D+c*R)*k,t[1]=(s*D-n*O-r*R)*k,t[2]=(g*_-f*E+u*T)*k,t[3]=(d*E-p*_-m*T)*k,t[4]=(l*A-o*O-c*I)*k,t[5]=(e*O-s*A+r*I)*k,t[6]=(f*v-x*_-u*M)*k,t[7]=(h*_-d*v+m*M)*k,t[8]=(o*D-a*A+c*b)*k,t[9]=(n*A-e*D-r*b)*k,t[10]=(x*E-g*v+u*y)*k,t[11]=(p*v-h*E-m*y)*k,t[12]=(a*I-o*R-l*b)*k,t[13]=(e*R-n*I+s*b)*k,t[14]=(g*M-x*T-f*y)*k,t[15]=(h*T-p*M+d*y)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,d=r*c,m=r*h,x=r*p,g=o*h,f=o*p,u=a*p,y=l*c,M=l*h,v=l*p,T=n.x,E=n.y,_=n.z;return s[0]=(1-(g+u))*T,s[1]=(m+v)*T,s[2]=(x-M)*T,s[3]=0,s[4]=(m-v)*E,s[5]=(1-(d+u))*E,s[6]=(f+y)*E,s[7]=0,s[8]=(x+M)*_,s[9]=(f-y)*_,s[10]=(1-(d+g))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=_s.set(s[0],s[1],s[2]).length(),a=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(o=-o),In.copy(this);let c=1/o,h=1/a,p=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=p,In.elements[9]*=p,In.elements[10]*=p,e.setFromRotationMatrix(In),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Mn,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===Mn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ls)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mn,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===Mn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===Ls)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_s=new L,In=new Ft,Wm=new L(0,0,0),Xm=new L(1,1,1),Si=new L,Co=new L,un=new L,Uu=new Ft,Fu=new me,Je=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qm=0,Ou=new L,vs=new me,si=new Ft,Po=new L,lr=new L,Ym=new L,Zm=new me,Bu=new L(1,0,0),zu=new L(0,1,0),ku=new L(0,0,1),Hu={type:"added"},Km={type:"removed"},ys={type:"childadded",child:null},ic={type:"childremoved",child:null},ue=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Je,n=new me,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new zt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(ku,t)}translateOnAxis(t,e){return Ou.copy(t).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(lr,Po,this.up):si.lookAt(Po,lr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(si),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hu),ys.child=t,this.dispatchEvent(ys),ys.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Km),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hu),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,Ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Zm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),d=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ue.DEFAULT_UP=new L(0,1,0);ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=class extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},$m={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let f=e.getJointPose(g,n),u=this._getHandJoint(c,g);f!==null&&(u.matrix.fromArray(f.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=f.radius),u.visible=f!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),m=.02,x=.005;c.inputState.pinching&&d>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($m)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Io={h:0,s:0,l:0};function sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=ih(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sc(o,r,t+1/3),this.g=sc(o,r,t),this.b=sc(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=Jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return ne.workingToColorSpace($e.copy(this),t),Math.round(Qt($e.r*255,0,255))*65536+Math.round(Qt($e.g*255,0,255))*256+Math.round(Qt($e.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=dn){ne.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Io);let n=xr(wi.h,Io.h,e),s=xr(wi.s,Io.s,e),r=xr(wi.l,Io.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new ct;ct.NAMES=Jf;var wr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ct(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Er=class extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new L,ri=new L,rc=new L,oi=new L,bs=new L,Ms=new L,Vu=new L,oc=new L,ac=new L,lc=new L,cc=new se,hc=new se,uc=new se,Ri=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),ri.subVectors(n,e),rc.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(ri),l=Dn.dot(rc),c=ri.dot(ri),h=ri.dot(rc),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,m=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,n),uc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cc,r.x),o.addScaledVector(hc,r.y),o.addScaledVector(uc,r.z),o}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),ri.subVectors(t,e),Dn.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Dn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;bs.subVectors(s,n),Ms.subVectors(r,n),oc.subVectors(t,n);let l=bs.dot(oc),c=Ms.dot(oc);if(l<=0&&c<=0)return e.copy(n);ac.subVectors(t,s);let h=bs.dot(ac),p=Ms.dot(ac);if(h>=0&&p<=h)return e.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(bs,o);lc.subVectors(t,r);let m=bs.dot(lc),x=Ms.dot(lc);if(x>=0&&m<=x)return e.copy(r);let g=m*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Ms,a);let f=h*x-m*p;if(f<=0&&p-h>=0&&m-x>=0)return Vu.subVectors(r,s),a=(p-h)/(p-h+(m-x)),e.copy(s).addScaledVector(Vu,a);let u=1/(f+g+d);return o=g*u,a=d*u,e.copy(n).addScaledVector(bs,o).addScaledVector(Ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),Lo.subVectors(this.max,cr),Ss.subVectors(t.a,cr),ws.subVectors(t.b,cr),Es.subVectors(t.c,cr),Ei.subVectors(ws,Ss),Ti.subVectors(Es,ws),Zi.subVectors(Ss,Es);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Zi.z,Zi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Zi.z,0,-Zi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Zi.y,Zi.x,0];return!fc(e,Ss,ws,Es,Lo)||(e=[1,0,0,0,1,0,0,0,1],!fc(e,Ss,ws,Es,Lo))?!1:(No.crossVectors(Ei,Ti),e=[No.x,No.y,No.z],fc(e,Ss,ws,Es,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new L,new L,new L,new L,new L,new L,new L,new L],Ln=new L,Do=new fi,Ss=new L,ws=new L,Es=new L,Ei=new L,Ti=new L,Zi=new L,cr=new L,Lo=new L,No=new L,Ki=new L;function fc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ci=Jm();function Jm(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function jm(i){Math.abs(i)>65504&&Nt("DataUtils.toHalfFloat(): Value out of range."),i=Qt(i,-65504,65504),ci.floatView[0]=i;let t=ci.uint32View[0],e=t>>23&511;return ci.baseTable[e]+((t&8388607)>>ci.shiftTable[e])}function Qm(i){let t=i>>10;return ci.uint32View[0]=ci.mantissaTable[ci.offsetTable[t]+(i&1023)]+ci.exponentTable[t],ci.floatView[0]}var Bs=class{static toHalfFloat(t){return jm(t)}static fromHalfFloat(t){return Qm(t)}},Pe=new L,Uo=new wt,t0=0,Ge=class extends Nn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wf,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$f(t,this.array)}};var zs=class extends Ge{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var Tr=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},e0=new fi,hr=new L,dc=new L,Un=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):e0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(dc)),this.expandByPoint(hr.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},n0=0,bn=new Ft,pc=new ue,Ts=new L,fn=new fi,ur=new fi,Ve=new L,ge=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wm(t)?Ar:Tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(fn.min,ur.min),fn.expandByPoint(Ve),Ve.addVectors(fn.max,ur.max),fn.expandByPoint(Ve)):(fn.expandByPoint(ur.min),fn.expandByPoint(ur.max))}fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ve.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(t,c),Ve.add(Ts)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;let h=new L,p=new L,d=new L,m=new wt,x=new wt,g=new wt,f=new L,u=new L;function y(I,A,R){c[I]=c[A]=c[R]=1,h.fromBufferAttribute(n,I),p.fromBufferAttribute(n,A),d.fromBufferAttribute(n,R),m.fromBufferAttribute(r,I),x.fromBufferAttribute(r,A),g.fromBufferAttribute(r,R),p.sub(h),d.sub(h),x.sub(m),g.sub(m);let D=1/(x.x*g.y-g.x*x.y);isFinite(D)&&(f.copy(p).multiplyScalar(g.y).addScaledVector(d,-x.y).multiplyScalar(D),u.copy(d).multiplyScalar(x.x).addScaledVector(p,-g.x).multiplyScalar(D),a[I].add(f),a[A].add(f),a[R].add(f),l[I].add(u),l[A].add(u),l[R].add(u))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,A=M.length;I<A;++I){let R=M[I],D=R.start,O=R.count;for(let P=D,k=D+O;P<k;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new L,T=new L,E=new L,_=new L;function b(I){E.fromBufferAttribute(s,I),_.copy(E);let A=a[I];v.copy(A),v.sub(E.multiplyScalar(E.dot(A))).normalize(),T.crossVectors(_,A);let D=T.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,D)}for(let I=0,A=n.count;I<A;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,p=new L;if(t)for(let d=0,m=t.count;d<m;d+=3){let x=t.getX(d+0),g=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,f),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,d=new c.constructor(l.length*h),m=0,x=0;for(let g=0,f=l.length;g<f;g++){a.isInterleavedBufferAttribute?m=l[g]*a.data.stride+a.offset:m=l[g]*h;for(let u=0;u<h;u++)d[x++]=c[m++]}return new Ge(d,h,p)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let m=c[p];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,m=p.length;d<m;d++)h.push(p[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mc=new L,i0=new L,s0=new zt,pn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=mc.subVectors(n,e).cross(i0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||s0.getNormalMatrix(t),s=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},r0=0,Xn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=es,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Yr,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ea,this.stencilZFail=ea,this.stencilZPass=ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var li=new L,gc=new L,Fo=new L,Oo=new L,Pi=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gc.copy(t).add(e).multiplyScalar(.5),Fo.copy(e).sub(t).normalize(),Oo.copy(this.origin).sub(gc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fo),a=Oo.dot(this.direction),l=-Oo.dot(Fo),c=Oo.lengthSq(),h=Math.abs(1-o*o),p,d,m,x;if(h>0)if(p=o*l-a,d=o*a-l,x=r*h,p>=0)if(d>=-x)if(d<=x){let g=1/h;p*=g,d*=g,m=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),m=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),m=-p*p+d*(d+2*l)+c;else d<=-x?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+c):d<=x?(p=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),m=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(gc).addScaledVector(Fo,d),m}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,d=t.y-o.y,m=t.z-o.z,x=e.x-o.x,g=e.y-o.y,f=e.z-o.z,u=n.x-o.x,y=n.y-o.y,M=n.z-o.z,v=Math.abs(l),T=Math.abs(c),E=Math.abs(h),_,b,I,A,R,D,O,P,k,H,V,et;if(v>=T&&v>=E?(I=l,D=p,k=x,et=u,l>=0?(_=c,b=h,A=d,R=m,O=g,P=f,H=y,V=M):(_=h,b=c,A=m,R=d,O=f,P=g,H=M,V=y)):T>=E?(I=c,D=d,k=g,et=y,c>=0?(_=h,b=l,A=m,R=p,O=f,P=x,H=M,V=u):(_=l,b=h,A=p,R=m,O=x,P=f,H=u,V=M)):(I=h,D=m,k=f,et=M,h>=0?(_=l,b=c,A=p,R=d,O=x,P=g,H=u,V=y):(_=c,b=l,A=d,R=p,O=g,P=x,H=y,V=u)),I===0)return null;let Y=_/I,$=b/I,nt=1/I,Mt=A-Y*D,Dt=R-$*D,U=O-Y*k,rt=P-$*k,B=H-Y*et,K=V-$*et,q=B*rt-K*U,ot=Mt*K-Dt*B,Rt=U*Dt-rt*Mt;if(s){if(q<0||ot<0||Rt<0)return null}else if((q<0||ot<0||Rt<0)&&(q>0||ot>0||Rt>0))return null;let _t=q+ot+Rt;if(_t===0)return null;let Ot=nt*(q*D+ot*k+Rt*et);return(_t>0?Ot<0:Ot>0)?null:this.at(Ot/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gu=new Ft,$i=new Pi,Bo=new Un,Wu=new L,zo=new L,ko=new L,Ho=new L,xc=new L,Vo=new L,Xu=new L,Go=new L,Fe=class extends ue{constructor(t=new ge,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],p=r[l];h!==0&&(xc.fromBufferAttribute(p,t),o?Vo.addScaledVector(xc,h):Vo.addScaledVector(xc.sub(e),h))}e.add(Vo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Bo.containsPoint($i.origin)===!1&&($i.intersectSphere(Bo,Wu)===null||$i.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Gu.copy(r).invert(),$i.copy(t.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let f=d[x],u=o[f.materialIndex],y=Math.max(f.start,m.start),M=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let v=y,T=M;v<T;v+=3){let E=a.getX(v),_=a.getX(v+1),b=a.getX(v+2);s=Wo(this,u,t,n,c,h,p,E,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let f=x,u=g;f<u;f+=3){let y=a.getX(f),M=a.getX(f+1),v=a.getX(f+2);s=Wo(this,o,t,n,c,h,p,y,M,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let f=d[x],u=o[f.materialIndex],y=Math.max(f.start,m.start),M=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let v=y,T=M;v<T;v+=3){let E=v,_=v+1,b=v+2;s=Wo(this,u,t,n,c,h,p,E,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let f=x,u=g;f<u;f+=3){let y=f,M=f+1,v=f+2;s=Wo(this,o,t,n,c,h,p,y,M,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function o0(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zi,a),l===null)return null;Go.copy(a),Go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Go);return c<e.near||c>e.far?null:{distance:c,point:Go.clone(),object:i}}function Wo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,zo),i.getVertexPosition(l,ko),i.getVertexPosition(c,Ho);let h=o0(i,t,e,n,zo,ko,Ho,Xu);if(h){let p=new L;Ri.getBarycoord(Xu,zo,ko,Ho,p),s&&(h.uv=Ri.getInterpolatedAttribute(s,a,l,c,p,new wt)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,a,l,c,p,new wt)),o&&(h.normal=Ri.getInterpolatedAttribute(o,a,l,c,p,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};Ri.getNormal(zo,ko,Ho,d.normal),h.face=d,h.barycoord=p}return h}var fr=new se,qu=new se,Yu=new se,a0=new se,Zu=new Ft,Xo=new L,_c=new Un,Ku=new Ft,vc=new Pi,Rr=class extends Fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mc,this.bindMatrix=new Ft,this.bindMatrixInverse=new Ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new fi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xo),this.boundingBox.expandByPoint(Xo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xo),this.boundingSphere.expandByPoint(Xo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(s),t.ray.intersectsSphere(_c)!==!1&&(Ku.copy(s).invert(),vc.copy(t.ray).applyMatrix4(Ku),!(this.boundingBox!==null&&vc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,vc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new se,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Mc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;qu.fromBufferAttribute(s.attributes.skinIndex,t),Yu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(fr.copy(e),e.set(0,0,0,0)):(fr.set(e.x,e.y,e.z,1),e.set(0,0,0)),fr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Yu.getComponent(r);if(o!==0){let a=qu.getComponent(r);Zu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(a0.copy(fr).applyMatrix4(Zu),o)}}return e.isVector4&&(e.w=fr.w),e.applyMatrix4(this.bindMatrixInverse)}},ks=class extends ue{constructor(){super(),this.isBone=!0,this.type="Bone"}},qn=class extends sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=We,h=We,p,d){super(null,o,a,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$u=new Ft,l0=new Ft,Hs=class i{constructor(t=[],e=[]){this.uuid=rs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ft)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ft;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:l0;$u.multiplyMatrices(a,e[r]),$u.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new qn(e,t,t,on,wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Nt("Skeleton: No bone found with UUID:",r),o=new ks),this.bones.push(o),this.boneInverses.push(new Ft().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Ii=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ji=new Un,c0=new wt(.5,.5),qo=new L,Di=class{constructor(t=new pn,e=new pn,n=new pn,s=new pn,r=new pn,o=new pn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],m=r[7],x=r[8],g=r[9],f=r[10],u=r[11],y=r[12],M=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,m-h,u-x,T-y).normalize(),s[1].setComponents(c+o,m+h,u+x,T+y).normalize(),s[2].setComponents(c+a,m+p,u+g,T+M).normalize(),s[3].setComponents(c-a,m-p,u-g,T-M).normalize(),n)s[4].setComponents(l,d,f,v).normalize(),s[5].setComponents(c-l,m-d,u-f,T-v).normalize();else if(s[4].setComponents(c-l,m-d,u-f,T-v).normalize(),e===Mn)s[5].setComponents(c+l,m+d,u+f,T+v).normalize();else if(e===Ls)s[5].setComponents(l,d,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);let e=c0.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qo.x=s.normal.x>0?t.max.x:t.min.x,qo.y=s.normal.y>0?t.max.y:t.min.y,qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ju=new Ft,da=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ju.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(Ju,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Vs=class extends Xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pa=new L,ma=new L,ju=new Ft,dr=new Pi,Yo=new Un,yc=new L,Qu=new L,ga=class extends ue{constructor(t=new ge,e=new Vs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)pa.fromBufferAttribute(e,s-1),ma.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=pa.distanceTo(ma);t.setAttribute("lineDistance",new ie(n,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;ju.copy(s).invert(),dr.copy(t.ray).applyMatrix4(ju);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=m,f=x-1;g<f;g+=c){let u=h.getX(g),y=h.getX(g+1),M=Zo(this,t,dr,l,u,y,g);M&&e.push(M)}if(this.isLineLoop){let g=h.getX(x-1),f=h.getX(m),u=Zo(this,t,dr,l,g,f,x-1);u&&e.push(u)}}else{let m=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let g=m,f=x-1;g<f;g+=c){let u=Zo(this,t,dr,l,g,g+1,g);u&&e.push(u)}if(this.isLineLoop){let g=Zo(this,t,dr,l,x-1,m,x-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(pa.fromBufferAttribute(a,s),ma.fromBufferAttribute(a,r),e.distanceSqToSegment(pa,ma,yc,Qu)>n)return;yc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yc);if(!(c<t.near||c>t.far))return{distance:c,point:Qu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var tf=new L,ef=new L,Cr=class extends ga{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)tf.fromBufferAttribute(e,s),ef.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+tf.distanceTo(ef);t.setAttribute("lineDistance",new ie(n,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pr=class extends sn{constructor(t=[],e=is,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ir=class extends sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends sn{constructor(t,e,n=Bn,s,r,o,a=We,l=We,c,h=ui,p=1){if(h!==ui&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Dr=class extends di{constructor(t,e=Bn,n=is,s,r,o=We,a=We,l,c=ui){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lr=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yn=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],d=0,m=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(p,2));function x(g,f,u,y,M,v,T,E,_,b,I){let A=v/_,R=T/b,D=v/2,O=T/2,P=E/2,k=_+1,H=b+1,V=0,et=0,Y=new L;for(let $=0;$<H;$++){let nt=$*R-O;for(let Mt=0;Mt<k;Mt++){let Dt=Mt*A-D;Y[g]=Dt*y,Y[f]=nt*M,Y[u]=P,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[f]=0,Y[u]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),p.push(Mt/_),p.push(1-$/b),V+=1}}for(let $=0;$<b;$++)for(let nt=0;nt<_;nt++){let Mt=d+nt+k*$,Dt=d+nt+k*($+1),U=d+(nt+1)+k*($+1),rt=d+(nt+1)+k*$;l.push(Mt,Dt,rt),l.push(Dt,U,rt),et+=6}a.addGroup(m,et,I),m+=et,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Sn=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],m=[],x=0,g=[],f=n/2,u=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(m,2));function y(){let v=new L,T=new L,E=0,_=(e-t)/n;for(let b=0;b<=r;b++){let I=[],A=b/r,R=A*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,P=O*l+a,k=Math.sin(P),H=Math.cos(P);T.x=R*k,T.y=-A*n+f,T.z=R*H,p.push(T.x,T.y,T.z),v.set(k,_,H).normalize(),d.push(v.x,v.y,v.z),m.push(O,1-A),I.push(x++)}g.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let A=g[I][b],R=g[I+1][b],D=g[I+1][b+1],O=g[I][b+1];(t>0||I!==0)&&(h.push(A,R,O),E+=3),(e>0||I!==r-1)&&(h.push(R,D,O),E+=3)}c.addGroup(u,E,0),u+=E}function M(v){let T=x,E=new wt,_=new L,b=0,I=v===!0?t:e,A=v===!0?1:-1;for(let D=1;D<=s;D++)p.push(0,f*A,0),d.push(0,A,0),m.push(.5,.5),x++;let R=x;for(let D=0;D<=s;D++){let P=D/s*l+a,k=Math.cos(P),H=Math.sin(P);_.x=I*H,_.y=f*A,_.z=I*k,p.push(_.x,_.y,_.z),d.push(0,A,0),E.x=k*.5+.5,E.y=H*.5*A+.5,m.push(E.x,E.y),x++}for(let D=0;D<s;D++){let O=T+D,P=R+D;v===!0?h.push(P,P+1,O):h.push(P+1,P,O),b+=3}c.addGroup(u,b,v===!0?1:2),u+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nr=class i extends Sn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xa=class i extends ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new L,v=new L,T=new L;for(let E=0;E<e.length;E+=3)m(e[E+0],M),m(e[E+1],v),m(e[E+2],T),l(M,v,T,y)}function l(y,M,v,T){let E=T+1,_=[];for(let b=0;b<=E;b++){_[b]=[];let I=y.clone().lerp(v,b/E),A=M.clone().lerp(v,b/E),R=E-b;for(let D=0;D<=R;D++)D===0&&b===E?_[b][D]=I:_[b][D]=I.clone().lerp(A,D/R)}for(let b=0;b<E;b++)for(let I=0;I<2*(E-b)-1;I++){let A=Math.floor(I/2);I%2===0?(d(_[b][A+1]),d(_[b+1][A]),d(_[b][A])):(d(_[b][A+1]),d(_[b+1][A+1]),d(_[b+1][A]))}}function c(y){let M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=f(y)/2/Math.PI+.5,T=u(y)/Math.PI+.5;o.push(v,1-T)}x(),p()}function p(){for(let y=0;y<o.length;y+=6){let M=o[y+0],v=o[y+2],T=o[y+4],E=Math.max(M,v,T),_=Math.min(M,v,T);E>.9&&_<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function x(){let y=new L,M=new L,v=new L,T=new L,E=new wt,_=new wt,b=new wt;for(let I=0,A=0;I<r.length;I+=9,A+=6){y.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),E.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),T.copy(y).add(M).add(v).divideScalar(3);let R=f(T);g(E,A+0,y,R),g(_,A+2,M,R),g(b,A+4,v,R)}}function g(y,M,v,T){T<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=T/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};function h0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=m0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,p=l;for(let d=e;d<s;d+=e){let m=i[d],x=i[d+1];m<a&&(a=m),x<l&&(l=x),m>h&&(h=m),x>p&&(p=x)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return Ur(r,o,e,a,l,c,0),o}function jf(i,t,e,n,s){let r;if(s===T0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=nf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=nf(o/n|0,i[o],i[o+1],r);return r&&Gs(r,r.next)&&(Or(r),r=r.next),r}function ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gs(e,e.next)||be(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ur(i,t,e,n,s,r,o){if(!i)return;!o&&r&&y0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?f0(i,n,s,r):u0(i)){t.push(l.i,i.i,c.i),Or(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=d0(ji(i),t),Ur(i,t,e,n,s,r,2)):o===2&&p0(i,t,e,n,s,r):Ur(ji(i),t,e,n,s,r,1);break}}}function u0(i){let t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),p=Math.min(a,l,c),d=Math.max(s,r,o),m=Math.max(a,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=p&&x.y<=m&&pr(s,a,r,l,o,c,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function f0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,p=r.y,d=o.y,m=Math.min(a,l,c),x=Math.min(h,p,d),g=Math.max(a,l,c),f=Math.max(h,p,d),u=Ac(m,x,t,e,n),y=Ac(g,f,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=u&&v&&v.z<=y;){if(M.x>=m&&M.x<=g&&M.y>=x&&M.y<=f&&M!==s&&M!==o&&pr(a,h,l,p,c,d,M.x,M.y)&&be(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=m&&v.x<=g&&v.y>=x&&v.y<=f&&v!==s&&v!==o&&pr(a,h,l,p,c,d,v.x,v.y)&&be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=u;){if(M.x>=m&&M.x<=g&&M.y>=x&&M.y<=f&&M!==s&&M!==o&&pr(a,h,l,p,c,d,M.x,M.y)&&be(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=m&&v.x<=g&&v.y>=x&&v.y<=f&&v!==s&&v!==o&&pr(a,h,l,p,c,d,v.x,v.y)&&be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function d0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gs(n,s)&&td(n,e,e.next,s)&&Fr(n,s)&&Fr(s,n)&&(t.push(n.i,e.i,s.i),Or(e),Or(e.next),e=i=s),e=e.next}while(e!==i);return ji(e)}function p0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S0(o,a)){let l=ed(o,a);o=ji(o,o.next),l=ji(l,l.next),Ur(o,t,e,n,s,r,0),Ur(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function m0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=jf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(M0(c))}s.sort(g0);for(let r=0;r<s.length;r++)e=x0(s[r],e);return e}function g0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function x0(i,t){let e=_0(i,t);if(!e)return t;let n=ed(e,i);return ji(n,n.next),ji(e,e.next)}function _0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Gs(i,e))return e;do{if(Gs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,o=e.x<e.next.x?e:e.next,p===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Fr(e,i)&&(p<h||p===h&&(e.x>o.x||e.x===o.x&&v0(o,e)))&&(o=e,h=p)}e=e.next}while(e!==a);return o}function v0(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function y0(i,t,e,n){let s=i;do s.z===0&&(s.z=Ac(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,b0(s)}function b0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ac(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function M0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function pr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Qf(i,t,e,n,s,r,o,a)}function S0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!w0(i,t)&&(Fr(i,t)&&Fr(t,i)&&E0(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||Gs(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gs(i,t){return i.x===t.x&&i.y===t.y}function td(i,t,e,n){let s=$o(be(i,t,e)),r=$o(be(i,t,n)),o=$o(be(e,n,i)),a=$o(be(e,n,t));return!!(s!==r&&o!==a||s===0&&Ko(i,e,t)||r===0&&Ko(i,n,t)||o===0&&Ko(e,i,n)||a===0&&Ko(e,t,n))}function Ko(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $o(i){return i>0?1:i<0?-1:0}function w0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&td(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fr(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function E0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ed(i,t){let e=Rc(i.i,i.x,i.y),n=Rc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function nf(i,t,e,n){let s=Rc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cc=class{static triangulate(t,e,n=2){return h0(t,e,n)}},Br=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];sf(t),rf(n,t);let o=t.length;e.forEach(sf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,rf(n,e[l]);let a=Cc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var pi=class i extends xa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zr=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=t/a,d=e/l,m=[],x=[],g=[],f=[];for(let u=0;u<h;u++){let y=u*d-o;for(let M=0;M<c;M++){let v=M*p-r;x.push(v,-y,0),g.push(0,0,1),f.push(M/a),f.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<a;y++){let M=y+c*u,v=y+c*(u+1),T=y+1+c*(u+1),E=y+1+c*u;m.push(M,v,E),m.push(v,T,E)}this.setIndex(m),this.setAttribute("position",new ie(x,3)),this.setAttribute("normal",new ie(g,3)),this.setAttribute("uv",new ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ws=class i extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new L,m=new L,x=new L;for(let g=0;g<=n;g++){let f=o+g/n*a;for(let u=0;u<=s;u++){let y=u/s*r;m.x=(t+e*Math.cos(f))*Math.cos(y),m.y=(t+e*Math.cos(f))*Math.sin(y),m.z=e*Math.sin(f),c.push(m.x,m.y,m.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),x.subVectors(m,d).normalize(),h.push(x.x,x.y,x.z),p.push(u/s),p.push(g/n)}}for(let g=1;g<=n;g++)for(let f=1;f<=s;f++){let u=(s+1)*g+f-1,y=(s+1)*(g-1)+f-1,M=(s+1)*(g-1)+f,v=(s+1)*g+f;l.push(u,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(of(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(of(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=os(i[e]);for(let s in n)t[s]=n[s]}return t}function of(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function A0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var as={clone:os,merge:Qe},R0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R0,this.fragmentShader=C0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=A0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_a=class extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mi=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Li=class extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eo,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},va=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ya=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function As(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Jo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ba=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ec:r=t,a=2*e-n;break;case Tc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:o=t,l=2*n-e;break;case Tc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),g=x*x,f=g*x,u=-d*f+2*d*g-d*x,y=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*x+1,M=(-1-m)*f+(1.5+m)*g+.5*x,v=m*f-m*g;for(let T=0;T!==a;++T)r[T]=u*o[h+T]+y*o[c+T]+M*o[l+T]+v*o[p+T];return r}},Ma=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),p=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*h;return r}},Sa=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wa=class extends Ni{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-e)/(s-e),g=1-x;for(let f=0;f!==a;++f)r[f]=o[c+f]*g+o[l+f]*x;return r}let d=a*2,m=t-1;for(let x=0;x!==a;++x){let g=o[c+x],f=o[l+x],u=m*d+x*2,y=p[u],M=p[u+1],v=t*d+x*2,T=h[v],E=h[v+1],_=I0(n,e,y,T,s);r[x]=nd(_,g,M,E,f)}return r}};function nd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function P0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function I0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=nd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=P0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=As(e,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:As(t.times,Array),values:As(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Jo(t.settings)&&(n.settings={inTangents:As(t.settings.inTangents,Array),outTangents:As(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case ha:e=this.InterpolantFactoryMethodLinear;break;case ta:e=this.InterpolantFactoryMethodSmooth;break;case Sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return ta;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Jo(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Jo(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Vt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Em(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ta,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*n,d=p-n,m=p+n;for(let x=0;x!==n;++x){let g=e[p+x];if(g!==e[d+x]||g!==e[m+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[p+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function lf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=ha;var Ui=class extends gn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=_r;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Ea.prototype.ValueTypeName="color";var Ta=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="number";var Aa=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)me.slerpFlat(r,0,o,c-a,o,c,l);return r}},kr=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends gn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=_r;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="vector";var Ca=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let m=c[p],x=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},id=new Ca,Pa=class{constructor(t){this.manager=t!==void 0?t:id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vr=class extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bc=new Ft,cf=new L,hf=new L,Ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=qe,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(cf),hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ls||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},jo=new L,Qo=new me,Gn=new L,Gr=class extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jo,Qo,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Qo,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(jo,Qo,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Qo,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ai=new L,uf=new wt,ff=new wt,nn=class extends Gr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,uf,ff),e.subVectors(ff,uf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qi=class extends Gr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pc=class extends Ia{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new Pc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xs=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Rs=-90,Cs=1,qs=class extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Rs,Cs,t,e);s.layers=this.layers,this.add(s);let r=new nn(Rs,Cs,t,e);r.layers=this.layers,this.add(r);let o=new nn(Rs,Cs,t,e);o.layers=this.layers,this.add(o);let a=new nn(Rs,Cs,t,e);a.layers=this.layers,this.add(a);let l=new nn(Rs,Cs,t,e);l.layers=this.layers,this.add(l);let c=new nn(Rs,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,d,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Da=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Xr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=D0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function D0(){this._document.hidden===!1&&this.reset()}var lh="\\[\\]\\.:\\/",L0=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",N0="[^"+lh.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",ch),F0=/(WCOD+)?/.source.replace("WCOD",N0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),B0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),z0=new RegExp("^"+U0+F0+O0+B0+"$"),k0=["material","materials","bones","map"],Ic=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L0,"")}static parseTrackName(t){let e=z0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Ic;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _b=new Float32Array(1);var Ys=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Dc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var qr=class extends Nn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function hh(i,t,e,n){let s=H0(n);switch(e){case Kc:return i*t;case Jc:return i*t/s.components*s.byteLength;case Va:return i*t/s.components*s.byteLength;case Kn:return i*t*2/s.components*s.byteLength;case Ga:return i*t*2/s.components*s.byteLength;case $c:return i*t*3/s.components*s.byteLength;case on:return i*t*4/s.components*s.byteLength;case Wa:return i*t*4/s.components*s.byteLength;case Kr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:case Za:return Math.max(i,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case Ka:case $a:case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Qr:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ml:case gl:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _l:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case to:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function H0(i){switch(i){case qe:case Xc:return{byteLength:1,components:1};case $s:case qc:case we:return{byteLength:2,components:1};case ka:case Ha:return{byteLength:2,components:4};case Bn:case za:case wn:return{byteLength:4,components:1};case Yc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ed(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function X0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,p=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,h);else{p.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<p.length;m++){let x=p[d],g=p[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,p[d]=g)}p.length=d+1;for(let m=0,x=p.length;m<x;m++){let g=p[m];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rg=`#ifdef USE_IRIDESCENCE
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
#endif`,og=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mg=`#define PI 3.141592653589793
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
} // validated`,gg=`vec3 transformedNormal = objectNormal;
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
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dg=`#ifdef USE_GRADIENTMAP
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
}`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vg=`PhysicalMaterial material;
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
#endif`,Gg=`uniform sampler2D dfgLUT;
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
}`,Wg=`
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ex=`#if defined( USE_POINTS_UV )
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
#endif`,nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,px=`#ifdef USE_NORMALMAP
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
#endif`,mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Px=`float getShadowMask() {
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
}`,Ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ox=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform float backgroundBlurriness;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`#include <common>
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
}`,jx=`#if DEPTH_PACKING == 3200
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
}`,Qx=`#define DISTANCE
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
}`,t_=`#define DISTANCE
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`uniform float scale;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,o_=`uniform vec3 diffuse;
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
}`,a_=`#define LAMBERT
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
}`,l_=`#define LAMBERT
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
}`,c_=`#define MATCAP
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
}`,h_=`#define MATCAP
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
}`,u_=`#define NORMAL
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
}`,f_=`#define NORMAL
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
}`,d_=`#define PHONG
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
}`,p_=`#define PHONG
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
}`,m_=`#define STANDARD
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
}`,g_=`#define STANDARD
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
}`,x_=`#define TOON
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
}`,__=`#define TOON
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
}`,v_=`uniform float size;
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
}`,y_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,M_=`uniform vec3 color;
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
}`,S_=`uniform float rotation;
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
}`,w_=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:q0,alphahash_pars_fragment:Y0,alphamap_fragment:Z0,alphamap_pars_fragment:K0,alphatest_fragment:$0,alphatest_pars_fragment:J0,aomap_fragment:j0,aomap_pars_fragment:Q0,batching_pars_vertex:tg,batching_vertex:eg,begin_vertex:ng,beginnormal_vertex:ig,bsdfs:sg,iridescence_fragment:rg,bumpmap_pars_fragment:og,clipping_planes_fragment:ag,clipping_planes_pars_fragment:lg,clipping_planes_pars_vertex:cg,clipping_planes_vertex:hg,color_fragment:ug,color_pars_fragment:fg,color_pars_vertex:dg,color_vertex:pg,common:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:_g,emissivemap_fragment:vg,emissivemap_pars_fragment:yg,colorspace_fragment:bg,colorspace_pars_fragment:Mg,envmap_fragment:Sg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Eg,envmap_pars_vertex:Tg,envmap_physical_pars_fragment:Og,envmap_vertex:Ag,fog_vertex:Rg,fog_pars_vertex:Cg,fog_fragment:Pg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Dg,lightmap_pars_fragment:Lg,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:Ug,lights_pars_begin:Fg,lights_toon_fragment:Bg,lights_toon_pars_fragment:zg,lights_phong_fragment:kg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Vg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:qg,lightprobes_pars_fragment:Yg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Jg,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:tx,map_particle_pars_fragment:ex,metalnessmap_fragment:nx,metalnessmap_pars_fragment:ix,morphinstance_vertex:sx,morphcolor_vertex:rx,morphnormal_vertex:ox,morphtarget_pars_vertex:ax,morphtarget_vertex:lx,normal_fragment_begin:cx,normal_fragment_maps:hx,normal_pars_fragment:ux,normal_pars_vertex:fx,normal_vertex:dx,normalmap_pars_fragment:px,clearcoat_normal_fragment_begin:mx,clearcoat_normal_fragment_maps:gx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:_x,opaque_fragment:vx,packing:yx,premultiplied_alpha_fragment:bx,project_vertex:Mx,dithering_fragment:Sx,dithering_pars_fragment:wx,roughnessmap_fragment:Ex,roughnessmap_pars_fragment:Tx,shadowmap_pars_fragment:Ax,shadowmap_pars_vertex:Rx,shadowmap_vertex:Cx,shadowmask_pars_fragment:Px,skinbase_vertex:Ix,skinning_pars_vertex:Dx,skinning_vertex:Lx,skinnormal_vertex:Nx,specularmap_fragment:Ux,specularmap_pars_fragment:Fx,tonemapping_fragment:Ox,tonemapping_pars_fragment:Bx,transmission_fragment:zx,transmission_pars_fragment:kx,uv_pars_fragment:Hx,uv_pars_vertex:Vx,uv_vertex:Gx,worldpos_vertex:Wx,background_vert:Xx,background_frag:qx,backgroundCube_vert:Yx,backgroundCube_frag:Zx,cube_vert:Kx,cube_frag:$x,depth_vert:Jx,depth_frag:jx,distance_vert:Qx,distance_frag:t_,equirect_vert:e_,equirect_frag:n_,linedashed_vert:i_,linedashed_frag:s_,meshbasic_vert:r_,meshbasic_frag:o_,meshlambert_vert:a_,meshlambert_frag:l_,meshmatcap_vert:c_,meshmatcap_frag:h_,meshnormal_vert:u_,meshnormal_frag:f_,meshphong_vert:d_,meshphong_frag:p_,meshphysical_vert:m_,meshphysical_frag:g_,meshtoon_vert:x_,meshtoon_frag:__,points_vert:v_,points_frag:y_,shadow_vert:b_,shadow_frag:M_,sprite_vert:S_,sprite_frag:w_},bt={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Jn={basic:{uniforms:Qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Qe([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Qe([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Qe([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ct(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Qe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Qe([bt.points,bt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Qe([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Qe([bt.common,bt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Qe([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Qe([bt.sprite,bt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:Qe([bt.common,bt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:Qe([bt.lights,bt.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Jn.physical={uniforms:Qe([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var bl={r:0,b:0,g:0},E_=new Ft,Td=new zt;Td.set(-1,0,0,0,1,0,0,0,1);function T_(i,t,e,n,s,r){let o=new ct(0),a=s===!0?0:1,l,c,h=null,p=0,d=null;function m(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=t.get(M,v)}return M}function x(y){let M=!1,v=m(y);v===null?f(o,a):v&&v.isColor&&(f(v,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,M){let v=m(M);v&&v.isCubeTexture?(c===void 0&&(c=new Fe(new Yn(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:os(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Td),c.material.toneMapped=ne.getTransfer(v.colorSpace)!==le,(h!==v||p!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,p=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Fe(new zr(2,2),new de({name:"BackgroundMaterial",uniforms:os(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ne.getTransfer(v.colorSpace)!==le,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||p!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,p=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,M){y.getRGB(bl,ah(i)),e.buffers.color.setClear(bl.r,bl.g,bl.b,M,r)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,f(o,a)},render:x,addToRenderList:g,dispose:u}}function A_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(R,D,O,P,k){let H=!1,V=p(R,P,O,D);r!==V&&(r=V,c(r.object)),H=m(R,P,O,k),H&&x(R,P,O,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(R,D,O,P),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function p(R,D,O,P){let k=P.wireframe===!0,H=n[D.id];H===void 0&&(H={},n[D.id]=H);let V=R.isInstancedMesh===!0?R.id:0,et=H[V];et===void 0&&(et={},H[V]=et);let Y=et[O.id];Y===void 0&&(Y={},et[O.id]=Y);let $=Y[k];return $===void 0&&($=d(l()),Y[k]=$),$}function d(R){let D=[],O=[],P=[];for(let k=0;k<e;k++)D[k]=0,O[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:P,object:R,attributes:{},index:null}}function m(R,D,O,P){let k=r.attributes,H=D.attributes,V=0,et=O.getAttributes();for(let Y in et)if(et[Y].location>=0){let nt=k[Y],Mt=H[Y];if(Mt===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(Mt=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(Mt=R.instanceColor)),nt===void 0||nt.attribute!==Mt||Mt&&nt.data!==Mt.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function x(R,D,O,P){let k={},H=D.attributes,V=0,et=O.getAttributes();for(let Y in et)if(et[Y].location>=0){let nt=H[Y];nt===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(nt=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(nt=R.instanceColor));let Mt={};Mt.attribute=nt,nt&&nt.data&&(Mt.data=nt.data),k[Y]=Mt,V++}r.attributes=k,r.attributesNum=V,r.index=P}function g(){let R=r.newAttributes;for(let D=0,O=R.length;D<O;D++)R[D]=0}function f(R){u(R,0)}function u(R,D){let O=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;O[R]=1,P[R]===0&&(i.enableVertexAttribArray(R),P[R]=1),k[R]!==D&&(i.vertexAttribDivisor(R,D),k[R]=D)}function y(){let R=r.newAttributes,D=r.enabledAttributes;for(let O=0,P=D.length;O<P;O++)D[O]!==R[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function M(R,D,O,P,k,H,V){V===!0?i.vertexAttribIPointer(R,D,O,k,H):i.vertexAttribPointer(R,D,O,P,k,H)}function v(R,D,O,P){g();let k=P.attributes,H=O.getAttributes(),V=D.defaultAttributeValues;for(let et in H){let Y=H[et];if(Y.location>=0){let $=k[et];if($===void 0&&(et==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),et==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){let nt=$.normalized,Mt=$.itemSize,Dt=t.get($);if(Dt===void 0)continue;let U=Dt.buffer,rt=Dt.type,B=Dt.bytesPerElement,K=rt===i.INT||rt===i.UNSIGNED_INT||$.gpuType===za;if($.isInterleavedBufferAttribute){let q=$.data,ot=q.isInterleavedBuffer===!0?q.stride:q.itemSize,Rt=$.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let _t=0;_t<Y.locationSize;_t++)u(Y.location+_t,q.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let _t=0;_t<Y.locationSize;_t++)f(Y.location+_t);i.bindBuffer(i.ARRAY_BUFFER,U);for(let _t=0;_t<Y.locationSize;_t++)M(Y.location+_t,Mt/Y.locationSize,rt,nt,ot*B,(Rt+Mt/Y.locationSize*_t)*B,K)}else{if($.isInstancedBufferAttribute){for(let q=0;q<Y.locationSize;q++)u(Y.location+q,$.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let q=0;q<Y.locationSize;q++)f(Y.location+q);i.bindBuffer(i.ARRAY_BUFFER,U);for(let q=0;q<Y.locationSize;q++)M(Y.location+q,Mt/Y.locationSize,rt,nt,Mt*B,Mt/Y.locationSize*q*B,K)}}else if(V!==void 0){let nt=V[et];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(Y.location,nt);break;case 3:i.vertexAttrib3fv(Y.location,nt);break;case 4:i.vertexAttrib4fv(Y.location,nt);break;default:i.vertexAttrib1fv(Y.location,nt)}}}}y()}function T(){I();for(let R in n){let D=n[R];for(let O in D){let P=D[O];for(let k in P){let H=P[k];for(let V in H)h(H[V].object),delete H[V];delete P[k]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let D=n[R.id];for(let O in D){let P=D[O];for(let k in P){let H=P[k];for(let V in H)h(H[V].object),delete H[V];delete P[k]}}delete n[R.id]}function _(R){for(let D in n){let O=n[D];for(let P in O){let k=O[P];if(k[R.id]===void 0)continue;let H=k[R.id];for(let V in H)h(H[V].object),delete H[V];delete k[R.id]}}}function b(R){for(let D in n){let O=n[D],P=R.isInstancedMesh===!0?R.id:0,k=O[P];if(k!==void 0){for(let H in k){let V=k[H];for(let et in V)h(V[et].object),delete V[et];delete k[H]}delete O[P],Object.keys(O).length===0&&delete n[D]}}}function I(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:f,disableUnusedAttributes:y}}function R_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function C_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==on&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===we&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==qe&&_!==wn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:f,maxAttributes:u,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:T,samples:E}}function P_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new pn,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||n!==0||s;return s=d,n=p.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,m){let x=p.clippingPlanes,g=p.clipIntersection,f=p.clipShadows,u=i.get(p);if(!s||x===null||x.length===0||r&&!f)r?h(null):c();else{let y=r?0:n,M=y*4,v=u.clippingState||null;l.value=v,v=h(x,d,M,m);for(let T=0;T!==M;++T)v[T]=e[T];u.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,d,m,x){let g=p!==null?p.length:0,f=null;if(g!==0){if(f=l.value,x!==!0||f===null){let u=m+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(f===null||f.length<u)&&(f=new Float32Array(u));for(let M=0,v=m;M!==g;++M,v+=4)o.copy(p[M]).applyMatrix4(y,a),o.normal.toArray(f,v),f[v+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,f}}var so=class extends Te{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:gi});r.uniforms.tEquirect.value=e;let o=new Fe(s,r),a=e.minFilter;return e.minFilter===On&&(e.minFilter=Ue),new qs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sd=256,I_=3,D_=20,Ad=256,Rd=16,L_=3,N_=new L,U_=new ct,Sl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qs(1,10,null),this._boxMesh=new Fe(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=N_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(U_));let f=new qs(n,s,h);return f.position.copy(a),f.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=x,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sd,sh(t))}_fromTexture(t,e){t.mapping===is||t.mapping===Ks?this._setSize(t.image.length===0?sd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rd(t,!1,!1),n=Math.log2(t)-I_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===is||t.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=od()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=F_(),this._integrationMaterial=O_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-L_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ad*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=B_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function rd(i,t,e){return new so(i,{minFilter:On,generateMipmaps:t,type:we,colorSpace:vr,depthBuffer:e})}function ro(i,t,e){return new de({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:rn,blending:gi,depthTest:!1,depthWrite:!1})}function F_(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ad}u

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
	`)}function O_(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rd}},`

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
	`)}function B_(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D_}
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
	`)}function od(){return ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ad(){return ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function z_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Fa||m===Oa)if(t.has(d)){let x=t.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let g=new so(x.height);return g.fromEquirectangularTexture(i,d),t.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,x=m===Fa||m===Oa,g=m===is||m===Ks;if(x||g){let f=e.get(d),u=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new Sl(i)),f=x?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let y=d.image;return x&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new Sl(i)),f=x?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function a(d,m){return m===Fa?d.mapping=is:m===Oa&&(d.mapping=Ks),d}function l(d){let m=0,x=6;for(let g=0;g<x;g++)d[g]!==void 0&&m++;return m===x}function c(d){let m=d.target;m.removeEventListener("dispose",c);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function k_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mr("WebGLRenderer: "+n+" extension not supported."),s}}}function H_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let g=r.get(x);g&&(t.remove(g),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function h(x){let g=x.attributes;for(let f in g)t.update(g[f],i.ARRAY_BUFFER)}function p(x){let g=x.index,f=x.attributes.position,u=0;if(f===void 0)return;let y=g!==null?g.array.length:f.array.length/3-1,M=f.count>=65535?Ar:Tr,v=new M(Math.ceil(y/3)*6,1),T=v.array;if(g!==null){let _=g.array;u=g.version;for(let b=0,I=0;b<y;b+=3){let A=_[b+0],R=_[b+1],D=_[b+2];T[I++]=A,T[I++]=R,T[I++]=R,T[I++]=D,T[I++]=D,T[I++]=A}}else{u=f.version;for(let _=0,b=0;_<y;_+=3){let I=_+0,A=_+1,R=_+2;T[b++]=I,T[b++]=A,T[b++]=A,T[b++]=R,T[b++]=R,T[b++]=I}}v.version=u;let E=r.get(x);E&&t.remove(E),r.set(x,v)}function d(x){let g=r.get(x);if(g){let f=x.index;f!==null&&g.version<f.version&&p(x)}else p(x);return r.get(x)}function m(){for(let x in s){let g=s[x].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function V_(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}function c(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,p*o,m),e.update(d,n,m))}function h(p,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,m);let g=0;for(let f=0;f<m;f++)g+=d[f];e.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function G_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Vt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function W_(i,t,e){let n=new WeakMap,s=new se;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==p){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;m===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*T*4*p),_=new Mr(E,v,T,p);_.type=wn,_.needsUpdate=!0;let b=M*4;for(let A=0;A<p;A++){let R=f[A],D=u[A],O=y[A],P=v*T*4*A;for(let k=0;k<R.count;k++){let H=k*b;m===!0&&(s.fromBufferAttribute(R,k),E[P+H+0]=s.x,E[P+H+1]=s.y,E[P+H+2]=s.z,E[P+H+3]=0),x===!0&&(s.fromBufferAttribute(D,k),E[P+H+4]=s.x,E[P+H+5]=s.y,E[P+H+6]=s.z,E[P+H+7]=0),g===!0&&(s.fromBufferAttribute(O,k),E[P+H+8]=s.x,E[P+H+9]=s.y,E[P+H+10]=s.z,E[P+H+11]=O.itemSize===4?s.w:1)}}d={count:p,texture:_,size:new wt(v,T)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];let x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function X_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var q_={[Oc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[kc]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Gc]:"NEUTRAL_TONE_MAPPING",[Hc]:"CUSTOM_TONE_MAPPING"};function Y_(i,t,e,n,s,r){let o=new Te(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ge;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let p=new _a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Fe(h,p),m=new Qi(-1,1,1,-1,0,1),x=null,g=null,f=!1,u,y=null,M=[],v=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let _=0;_<M.length;_++){let b=M[_];b.setSize&&b.setSize(T,E)}},this.setEffects=function(T){M=T,v=M.length>0&&M[0].isRenderPass===!0;let E=o.width,_=o.height;M.length>0&&a===null&&(a=new Te(E,_,{type:we,depthBuffer:!1,stencilBuffer:!1}),l=new Te(E,_,{type:we,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(I=>I.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new di(E,_),r===!0&&(c.format=xi,c.type=ss)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let I=0;I<M.length;I++){let A=M[I];A.setSize&&A.setSize(E,_),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,E){if(f||T.toneMapping===Zn&&M.length===0)return!1;if(y=E,E!==null){let _=E.width,b=E.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return v===!1&&T.setRenderTarget(o),u=T.toneMapping,T.toneMapping=Zn,!0},this.hasRenderPass=function(){return v},this.end=function(T,E){T.toneMapping=u,f=!0;let _=o,b=a;for(let I=0;I<M.length;I++){let A=M[I];A.enabled!==!1&&(A.render(T,b,_,E),A.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(x!==T.outputColorSpace||g!==T.toneMapping){x=T.outputColorSpace,g=T.toneMapping,p.defines={},ne.getTransfer(x)===le&&(p.defines.SRGB_TRANSFER="");let I=q_[g];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(y),T.render(d,m),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var Cd=new sn,Pd=new di(1,1),Id=new Dr(1),Dd=new Mr,Ld=new Ci,Nd=new Pr,ld=[],cd=[],hd=new Float32Array(16),ud=new Float32Array(9),fd=new Float32Array(4);function js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ld[s];if(r===void 0&&(r=new Float32Array(s),ld[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function El(i,t){let e=cd[t];e===void 0&&(e=new Int32Array(t),cd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function j_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;fd.set(n),i.uniformMatrix2fv(this.addr,!1,fd),Be(e,n)}}function Q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;ud.set(n),i.uniformMatrix3fv(this.addr,!1,ud),Be(e,n)}}function tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;hd.set(n),i.uniformMatrix4fv(this.addr,!1,hd),Be(e,n)}}function ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Tl(i){return i.version===0&&(i.compareFunction=th,i.needsUpdate=!0),i}function cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tl(Pd):r=Cd,e.setTexture2D(t||r,s)}function hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ld,s)}function uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tl(Id):r=Nd,e.setTextureCube(t||r,s)}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dd,s)}function dv(i){switch(i){case 5126:return Z_;case 35664:return K_;case 35665:return $_;case 35666:return J_;case 35674:return j_;case 35675:return Q_;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return ov;case 36295:return av;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return fv}}function pv(i,t){i.uniform1fv(this.addr,t)}function mv(i,t){let e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function gv(i,t){let e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function xv(i,t){let e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function _v(i,t){let e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vv(i,t){let e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yv(i,t){let e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bv(i,t){i.uniform1iv(this.addr,t)}function Mv(i,t){i.uniform2iv(this.addr,t)}function Sv(i,t){i.uniform3iv(this.addr,t)}function wv(i,t){i.uniform4iv(this.addr,t)}function Ev(i,t){i.uniform1uiv(this.addr,t)}function Tv(i,t){i.uniform2uiv(this.addr,t)}function Av(i,t){i.uniform3uiv(this.addr,t)}function Rv(i,t){i.uniform4uiv(this.addr,t)}function Cv(i,t,e){let n=this.cache,s=t.length,r=El(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Tl(Pd):o=Cd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Pv(i,t,e){let n=this.cache,s=t.length,r=El(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ld,r[o])}function Iv(i,t,e){let n=this.cache,s=t.length,r=El(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Tl(Id):o=Nd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Dv(i,t,e){let n=this.cache,s=t.length,r=El(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Dd,r[o])}function Lv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return xv;case 35674:return _v;case 35675:return vv;case 35676:return yv;case 5124:case 35670:return bv;case 35667:case 35671:return Mv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Ev;case 36294:return Tv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Dv}}var dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dv(e.type)}},ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lv(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},uh=/(\w+)(\])?(\[|\.)?/g;function dd(i,t){i.seq.push(t),i.map[t.id]=t}function Nv(i,t,e){let n=i.name,s=n.length;for(uh.lastIndex=0;;){let r=uh.exec(n),o=uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){dd(e,c===void 0?new dh(a,i,t):new ph(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new mh(a),dd(e,p)),e=p}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Nv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function pd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Uv=37297,Fv=0;function Ov(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var md=new zt;function Bv(i){ne._getMatrix(md,ne.workingColorSpace,i);let t=`mat3( ${md.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case yr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ov(i.getShaderSource(t),a)}else return r}function zv(i,t){let e=Bv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kv={[Oc]:"Linear",[Bc]:"Reinhard",[zc]:"Cineon",[kc]:"ACESFilmic",[Vc]:"AgX",[Gc]:"Neutral",[Hc]:"Custom"};function Hv(i,t){let e=kv[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ml=new L;function Vv(){ne.getLuminanceCoefficients(Ml);let i=Ml.x.toFixed(4),t=Ml.y.toFixed(4),e=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function Wv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function io(i){return i!==""}function xd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _d(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(i){return i.replace(qv,Yv)}function Yv(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gh(e)}var Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(i){return i.replace(Zv,Kv)}function Kv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var $v={[ts]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function Jv(i){return $v[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jv={[Ks]:"ENVMAP_MODE_REFRACTION"};function Qv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t1={[Ua]:"ENVMAP_BLENDING_MULTIPLY",[Df]:"ENVMAP_BLENDING_MIX",[Lf]:"ENVMAP_BLENDING_ADD"};function e1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t1[i.combine]||"ENVMAP_BLENDING_NONE"}function n1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Jv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qv(e),p=e1(e),d=Gv(e),m=Wv(r),x=s.createProgram(),g,f,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(io).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(io).join(`
`),f.length>0&&(f+=`
`)):(g=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),f=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,zv("linearToOutputTexel",e.outputColorSpace),Vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),o=gh(o),o=xd(o,e),o=_d(o,e),a=gh(a),a=xd(a,e),a=_d(a,e),o=vd(o),a=vd(a),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=u+g+o,M=u+f+a,v=pd(s,s.VERTEX_SHADER,y),T=pd(s,s.FRAGMENT_SHADER,M);s.attachShader(x,v),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(A){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(T)||"",P=R.trim(),k=D.trim(),H=O.trim(),V=!0,et=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,v,T);else{let Y=gd(s,v,"vertex"),$=gd(s,T,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+Y+`
`+$)}else P!==""?Nt("WebGLProgram: Program Info Log:",P):(k===""||H==="")&&(et=!1);et&&(A.diagnostics={runnable:V,programLog:P,vertexShader:{log:k,prefix:g},fragmentShader:{log:H,prefix:f}})}s.deleteShader(v),s.deleteShader(T),_=new Js(s,x),b=Xv(s,x)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,Uv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=T,this}var i1=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _h(t),e.set(t,n)),n}},_h=class{constructor(t){this.id=i1++,this.code=t,this.usedTimes=0}};function s1(i){return i===Kn||i===Qr||i===to}function r1(i,t,e,n,s,r){let o=new Sr,a=new xh,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,b,I,A,R,D){let O=A.fog,P=R.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||k,H),et=d[_.type],Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&Nt("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,nt=$!==void 0?$.length:0,Mt=0;P.morphAttributes.position!==void 0&&(Mt=1),P.morphAttributes.normal!==void 0&&(Mt=2),P.morphAttributes.color!==void 0&&(Mt=3);let Dt,U,rt,B;if(et){let yt=Jn[et];Dt=yt.vertexShader,U=yt.fragmentShader}else{Dt=_.vertexShader,U=_.fragmentShader;let yt=a.getVertexShaderStage(_),ce=a.getFragmentShaderStage(_);a.update(_,yt,ce),rt=yt.id,B=ce.id}let K=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),ot=R.isInstancedMesh===!0,Rt=R.isBatchedMesh===!0,_t=!!_.map,Ot=!!_.matcap,Ht=!!V,Tt=Ht&&V.isPMREMTexture===!0,Zt=!!_.aoMap,Gt=!!_.lightMap,Xt=!!_.bumpMap&&_.wireframe===!1,Et=!!_.normalMap,Yt=!!_.displacementMap,Kt=!!_.emissiveMap,Ae=!!_.metalnessMap,Le=!!_.roughnessMap,Re=_.anisotropy>0,z=_.clearcoat>0,yn=_.diffuseRoughness>0,_e=_.dispersion>0,ve=_.retroreflectivity>0,vt=_.iridescence>0,Ne=_.sheen>0,Bt=_.transmission>0,Wt=Re&&!!_.anisotropyMap,C=z&&!!_.clearcoatMap,S=z&&!!_.clearcoatNormalMap,W=z&&!!_.clearcoatRoughnessMap,at=yn&&!!_.diffuseRoughnessMap,st=vt&&!!_.iridescenceMap,ut=vt&&!!_.iridescenceThicknessMap,gt=Ne&&!!_.sheenColorMap,j=Ne&&!!_.sheenRoughnessMap,Q=!!_.specularMap,dt=!!_.specularColorMap,N=!!_.specularIntensityMap,tt=Bt&&!!_.transmissionMap,J=Bt&&!!_.thicknessMap,pt=!!_.gradientMap,ht=!!_.alphaMap,ft=_.alphaTest>0,Lt=!!_.alphaHash,Jt=!!_.extensions,lt=Zn;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Ut=Tt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,$t={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:Dt,fragmentShader:U,defines:_.defines,customVertexShaderID:rt,customFragmentShaderID:B,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:Rt,batchingColor:Rt&&R._colorsTexture!==null,instancing:ot,instancingColor:ot&&R.instanceColor!==null,instancingMorph:ot&&R.morphTexture!==null,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:_t,matcap:Ot,envMap:Ht,envMapMode:Ht&&V.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?Ut.length-1:null,envMapSize:Tt?Ut[0].width:null,aoMap:Zt,lightMap:Gt,bumpMap:Xt,normalMap:Et,displacementMap:Yt,emissiveMap:Kt,normalMapObjectSpace:Et&&_.normalMapType===Of,normalMapTangentSpace:Et&&_.normalMapType===eo,packedNormalMap:Et&&_.normalMapType===eo&&s1(_.normalMap.format),metalnessMap:Ae,roughnessMap:Le,anisotropy:Re,anisotropyMap:Wt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:yn,diffuseRoughnessMap:at,dispersion:_e,retroreflection:ve,iridescence:vt,iridescenceMap:st,iridescenceThicknessMap:ut,sheen:Ne,sheenColorMap:gt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:dt,specularIntensityMap:N,transmission:Bt,transmissionMap:tt,thicknessMap:J,gradientMap:pt,opaque:_.transparent===!1&&_.blending===es&&_.alphaToCoverage===!1,alphaMap:ht,alphaTest:ft,alphaHash:Lt,combine:_.combine,mapUv:_t&&m(_.map.channel),aoMapUv:Zt&&m(_.aoMap.channel),lightMapUv:Gt&&m(_.lightMap.channel),bumpMapUv:Xt&&m(_.bumpMap.channel),normalMapUv:Et&&m(_.normalMap.channel),displacementMapUv:Yt&&m(_.displacementMap.channel),emissiveMapUv:Kt&&m(_.emissiveMap.channel),metalnessMapUv:Ae&&m(_.metalnessMap.channel),roughnessMapUv:Le&&m(_.roughnessMap.channel),anisotropyMapUv:Wt&&m(_.anisotropyMap.channel),clearcoatMapUv:C&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:st&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&m(_.sheenRoughnessMap.channel),specularMapUv:Q&&m(_.specularMap.channel),specularColorMapUv:dt&&m(_.specularColorMap.channel),specularIntensityMapUv:N&&m(_.specularIntensityMap.channel),transmissionMapUv:tt&&m(_.transmissionMap.channel),thicknessMapUv:J&&m(_.thicknessMap.channel),alphaMapUv:ht&&m(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Et||Re),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(_t||ht),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:q,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Mt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:_t&&_.map.isVideoTexture===!0&&ne.getTransfer(_.map.colorSpace)===le,decodeVideoTextureEmissive:Kt&&_.emissiveMap.isVideoTexture===!0&&ne.getTransfer(_.emissiveMap.colorSpace)===le,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ie,flipSided:_.side===rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&_.extensions.multiDraw===!0||Rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function g(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)b.push(I),b.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(f(b,_),u(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function f(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function u(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let b=d[_.type],I;if(b){let A=Jn[b];I=as.clone(A.uniforms)}else I=_.uniforms;return I}function M(_,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new n1(i,b,_,s),c.push(I),h.set(b,I)),I}function v(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function E(){a.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:E}}function o1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Md(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,x,g,f,u){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:m,material:x,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:f,group:u},i[t]=y):(y.id=d.id,y.object=d,y.geometry=m,y.material=x,y.materialVariant=o(d),y.groupOrder=g,y.renderOrder=d.renderOrder,y.z=f,y.group=u),t++,y}function l(d,m,x,g,f,u,y){y.reversedDepth===!0&&(f=-f);let M=a(d,m,x,g,f,u);x.transmission>0?n.push(M):x.transparent===!0?s.push(M):e.push(M)}function c(d,m,x,g,f,u){let y=a(d,m,x,g,f,u);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,m){e.length>1&&e.sort(d||a1),n.length>1&&n.sort(m||bd),s.length>1&&s.sort(m||bd)}function p(){for(let d=t,m=i.length;d<m;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function l1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Md,i.set(n,[o])):s>=r.length?(o=new Md,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function c1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new ct};break;case"SpotLight":e={position:new L,direction:new L,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":e={color:new ct,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function h1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var u1=0;function f1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function d1(i){let t=new c1,e=h1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ft,o=new Ft;function a(c){let h=0,p=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let m=0,x=0,g=0,f=0,u=0,y=0,M=0,v=0,T=0,E=0,_=0,b=0,I=0,A=0;c.sort(f1);for(let D=0,O=c.length;D<O;D++){let P=c[D],k=P.color,H=P.intensity,V=P.distance,et=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Kn?et=P.shadow.map.texture:et=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=k.r*H,p+=k.g*H,d+=k.b*H;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],H);A++}else if(P.isSunLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,nt=e.get(P);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[x]=nt,n.sunShadowMap[x]=et;let Mt=$.getViewportCount();for(let Dt=0;Dt<Mt;Dt++)n.sunShadowMatrix[g+Dt]=$.getMatrix(Dt),n.sunShadowCascade[g+Dt]=$._cascadeData[Dt];g+=Mt,x++}n.sun[m]=Y,m++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,nt=e.get(P);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,n.directionalShadow[f]=nt,n.directionalShadowMap[f]=et,n.directionalShadowMatrix[f]=P.shadow.matrix,T++}n.directional[f]=Y,f++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(k).multiplyScalar(H),Y.distance=V,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[y]=Y;let $=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,$.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[y]=$.matrix,P.castShadow){let nt=e.get(P);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,n.spotShadow[y]=nt,n.spotShadowMap[y]=et,_++}y++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(k).multiplyScalar(H),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=Y,M++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let $=P.shadow,nt=e.get(P);nt.shadowIntensity=$.intensity,nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,nt.shadowCameraNear=$.camera.near,nt.shadowCameraFar=$.camera.far,n.pointShadow[u]=nt,n.pointShadowMap[u]=et,n.pointShadowMatrix[u]=P.shadow.matrix,E++}n.point[u]=Y,u++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(H),Y.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[v]=Y,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let R=n.hash;(R.sunLength!==m||R.directionalLength!==f||R.pointLength!==u||R.spotLength!==y||R.rectAreaLength!==M||R.hemiLength!==v||R.numSunShadows!==x||R.numDirectionalShadows!==T||R.numPointShadows!==E||R.numSpotShadows!==_||R.numSpotMaps!==b||R.numLightProbes!==A)&&(n.sun.length=m,n.directional.length=f,n.spot.length=y,n.rectArea.length=M,n.point.length=u,n.hemi.length=v,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=A,R.sunLength=m,R.directionalLength=f,R.pointLength=u,R.spotLength=y,R.rectAreaLength=M,R.hemiLength=v,R.numSunShadows=x,R.numDirectionalShadows=T,R.numPointShadows=E,R.numSpotShadows=_,R.numSpotMaps=b,R.numLightProbes=A,n.version=u1++)}function l(c,h){let p=0,d=0,m=0,x=0,g=0,f=0,u=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(u),p++}else if(v.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),d++}else if(v.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(u),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),x++}else if(v.isRectAreaLight){let T=n.rectArea[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(u),o.identity(),r.copy(v.matrixWorld),r.premultiply(u),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(u),m++}else if(v.isHemisphereLight){let T=n.hemi[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(u),f++}}}return{setup:a,setupView:l,state:n}}function Sd(i){let t=new d1(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function l(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function p1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Sd(i),t.set(s,[a])):r>=o.length?(a=new Sd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var m1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g1=`uniform sampler2D shadow_pass;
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
}`,x1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],_1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],wd=new Ft,no=new L,fh=new L;function v1(i,t,e){let n=new Di,s=new wt,r=new wt,o=new se,a=new va,l=new ya,c={},h=e.maxTextureSize,p={[zi]:rn,[rn]:zi,[Ie]:Ie},d=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:m1,fragmentShader:g1}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new ge;x.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Fe(x,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let u=this.type;this.render=function(E,_,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===mf&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(gi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=u!==this.type;O&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=E.length;P<k;P++){let H=E[P],V=H.shadow;if(V===void 0){Nt("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let et=V.getFrameExtents();s.multiply(et),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,V.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||O===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Zs){if(H.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Te(s.x,s.y,{format:Kn,type:we,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),V.map.texture.name=H.name+".shadowMap",V.map.depthTexture=new di(s.x,s.y,wn),V.map.depthTexture.name=H.name+".shadowMapDepth",V.map.depthTexture.format=ui,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=We,V.map.depthTexture.magFilter=We}else H.isPointLight?(V.map=new so(s.x),V.map.depthTexture=new Dr(s.x,Bn)):(V.map=new Te(s.x,s.y),V.map.depthTexture=new di(s.x,s.y,Bn)),V.map.depthTexture.name=H.name+".shadowMap",V.map.depthTexture.format=ui,this.type===ts?(V.map.depthTexture.compareFunction=Y?Qc:jc,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=We,V.map.depthTexture.magFilter=We);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let $=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();H.isPointLight!==!0&&V.updateMatrices(H,b);let nt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let Mt=0;Mt<$;Mt++){let Dt=V.getCamera(Mt);if(H.isPointLight){let U=V.camera,rt=V.matrix,B=H.distance||U.far;B!==U.far&&(U.far=B,U.updateProjectionMatrix()),no.setFromMatrixPosition(H.matrixWorld),U.position.copy(no),fh.copy(U.position),fh.add(x1[Mt]),U.up.copy(_1[Mt]),U.lookAt(fh),U.updateMatrixWorld(),rt.makeTranslation(-no.x,-no.y,-no.z),wd.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),V._frustum.setFromProjectionMatrix(wd,U.coordinateSystem,U.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(V.map),i.clear());let U=V.getViewport(Mt);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),D.viewport(o)}n=V.getFrustum(Mt),v(_,b,Dt,H,nt,this.type)}V.isPointLightShadow!==!0&&this.type===Zs&&y(V,b),V.needsUpdate=!1}u=this.type,f.needsUpdate=!1,i.setRenderTarget(I,A,R)};function y(E,_){let b=t.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new Te(s.x,s.y,{format:Kn,type:we}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,g,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,b,m,g,null)}function M(E,_,b,I){let A=null,R=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)A=R;else if(A=b.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=A.uuid,O=_.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let k=P[O];k===void 0&&(k=A.clone(),P[O]=k,_.addEventListener("dispose",T)),A=k}if(A.visible=_.visible,A.wireframe=_.wireframe,I===Zs?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:p[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=b}return A}function v(E,_,b,I,A,R){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===Zs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let P=t.update(E),k=E.material;if(Array.isArray(k)){let H=P.groups;for(let V=0,et=H.length;V<et;V++){let Y=H[V],$=k[Y.materialIndex];if($&&$.visible){let nt=M(E,$,I,R);E.onBeforeShadow(i,E,_,b,P,nt,Y),i.renderBufferDirect(b,null,P,nt,E,Y),E.onAfterShadow(i,E,_,b,P,nt,Y)}}}else if(k.visible){let H=M(E,k,I,R);E.onBeforeShadow(i,E,_,b,P,H,null),i.renderBufferDirect(b,null,P,H,E,null),E.onAfterShadow(i,E,_,b,P,H,null)}}let O=E.children;for(let P=0,k=O.length;P<k;P++)v(O[P],_,b,I,A,R)}function T(E){E.target.removeEventListener("dispose",T);for(let b in c){let I=c[b],A=E.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function y1(i,t){function e(){let N=!1,tt=new se,J=null,pt=new se(0,0,0,0);return{setMask:function(ht){J!==ht&&!N&&(i.colorMask(ht,ht,ht,ht),J=ht)},setLocked:function(ht){N=ht},setClear:function(ht,ft,Lt,Jt,lt){lt===!0&&(ht*=Jt,ft*=Jt,Lt*=Jt),tt.set(ht,ft,Lt,Jt),pt.equals(tt)===!1&&(i.clearColor(ht,ft,Lt,Jt),pt.copy(tt))},reset:function(){N=!1,J=null,pt.set(-1,0,0,0)}}}function n(){let N=!1,tt=!1,J=null,pt=null,ht=null;return{setReversed:function(ft){if(tt!==ft){let Lt=t.get("EXT_clip_control");ft?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),tt=ft;let Jt=ht;ht=null,this.setClear(Jt)}},getReversed:function(){return tt},setTest:function(ft){ft?q(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(ft){J!==ft&&!N&&(i.depthMask(ft),J=ft)},setFunc:function(ft){if(tt&&(ft=Zf[ft]),pt!==ft){switch(ft){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case oa:i.depthFunc(i.GEQUAL);break;case aa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=ft}},setLocked:function(ft){N=ft},setClear:function(ft){ht!==ft&&(ht=ft,tt&&(ft=1-ft),i.clearDepth(ft))},reset:function(){N=!1,J=null,pt=null,ht=null,tt=!1}}}function s(){let N=!1,tt=null,J=null,pt=null,ht=null,ft=null,Lt=null,Jt=null,lt=null;return{setTest:function(Ut){N||(Ut?q(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(Ut){tt!==Ut&&!N&&(i.stencilMask(Ut),tt=Ut)},setFunc:function(Ut,$t,yt){(J!==Ut||pt!==$t||ht!==yt)&&(i.stencilFunc(Ut,$t,yt),J=Ut,pt=$t,ht=yt)},setOp:function(Ut,$t,yt){(ft!==Ut||Lt!==$t||Jt!==yt)&&(i.stencilOp(Ut,$t,yt),ft=Ut,Lt=$t,Jt=yt)},setLocked:function(Ut){N=Ut},setClear:function(Ut){lt!==Ut&&(i.clearStencil(Ut),lt=Ut)},reset:function(){N=!1,tt=null,J=null,pt=null,ht=null,ft=null,Lt=null,Jt=null,lt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},p={},d={},m=new WeakMap,x=[],g=null,f=!1,u=null,y=null,M=null,v=null,T=null,E=null,_=null,b=new ct(0,0,0),I=0,A=!1,R=null,D=null,O=null,P=null,k=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,et=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=et>=1):Y.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=et>=2);let $=null,nt={},Mt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),U=new se().fromArray(Mt),rt=new se().fromArray(Dt);function B(N,tt,J,pt){let ht=new Uint8Array(4),ft=i.createTexture();i.bindTexture(N,ft),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<J;Lt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(tt+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ft}let K={};K[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Is),Xt(!1),Et(Lc),q(i.CULL_FACE),Zt(gi);function q(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ot(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Rt(N,tt){return d[N]!==tt?(i.bindFramebuffer(N,tt),d[N]=tt,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=tt),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function _t(N,tt){let J=x,pt=!1;if(N){J=m.get(tt),J===void 0&&(J=[],m.set(tt,J));let ht=N.textures;if(J.length!==ht.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Lt=ht.length;ft<Lt;ft++)J[ft]=i.COLOR_ATTACHMENT0+ft;J.length=ht.length,pt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,pt=!0);pt&&i.drawBuffers(J)}function Ot(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let Ht={[ns]:i.FUNC_ADD,[gf]:i.FUNC_SUBTRACT,[xf]:i.FUNC_REVERSE_SUBTRACT};Ht[_f]=i.MIN,Ht[vf]=i.MAX;let Tt={[yf]:i.ZERO,[Na]:i.ONE,[bf]:i.SRC_COLOR,[Fc]:i.SRC_ALPHA,[Af]:i.SRC_ALPHA_SATURATE,[Ef]:i.DST_COLOR,[Sf]:i.DST_ALPHA,[Mf]:i.ONE_MINUS_SRC_COLOR,[Yr]:i.ONE_MINUS_SRC_ALPHA,[Tf]:i.ONE_MINUS_DST_COLOR,[wf]:i.ONE_MINUS_DST_ALPHA,[Rf]:i.CONSTANT_COLOR,[Cf]:i.ONE_MINUS_CONSTANT_COLOR,[Pf]:i.CONSTANT_ALPHA,[If]:i.ONE_MINUS_CONSTANT_ALPHA};function Zt(N,tt,J,pt,ht,ft,Lt,Jt,lt,Ut){if(N===gi){f===!0&&(ot(i.BLEND),f=!1);return}if(f===!1&&(q(i.BLEND),f=!0),N!==La){if(N!==u||Ut!==A){if((y!==ns||T!==ns)&&(i.blendEquation(i.FUNC_ADD),y=ns,T=ns),Ut)switch(N){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFunc(i.ONE,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",N);break}else switch(N){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nc:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",N);break}M=null,v=null,E=null,_=null,b.set(0,0,0),I=0,u=N,A=Ut}return}ht=ht||tt,ft=ft||J,Lt=Lt||pt,(tt!==y||ht!==T)&&(i.blendEquationSeparate(Ht[tt],Ht[ht]),y=tt,T=ht),(J!==M||pt!==v||ft!==E||Lt!==_)&&(i.blendFuncSeparate(Tt[J],Tt[pt],Tt[ft],Tt[Lt]),M=J,v=pt,E=ft,_=Lt),(Jt.equals(b)===!1||lt!==I)&&(i.blendColor(Jt.r,Jt.g,Jt.b,lt),b.copy(Jt),I=lt),u=N,A=!1}function Gt(N,tt){N.side===Ie?ot(i.CULL_FACE):q(i.CULL_FACE);let J=N.side===rn;tt&&(J=!J),Xt(J),N.blending===es&&N.transparent===!1?Zt(gi):Zt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let pt=N.stencilWrite;a.setTest(pt),pt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Kt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(N){R!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),R=N)}function Et(N){N!==df?(q(i.CULL_FACE),N!==D&&(N===Lc?i.cullFace(i.BACK):N===pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),D=N}function Yt(N){N!==O&&(V&&i.lineWidth(N),O=N)}function Kt(N,tt,J){N?(q(i.POLYGON_OFFSET_FILL),(P!==tt||k!==J)&&(P=tt,k=J,o.getReversed()&&(tt=-tt,J=-J),i.polygonOffset(tt,J))):ot(i.POLYGON_OFFSET_FILL)}function Ae(N){N?q(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function Le(N){N===void 0&&(N=i.TEXTURE0+H-1),$!==N&&(i.activeTexture(N),$=N)}function Re(N,tt,J){J===void 0&&($===null?J=i.TEXTURE0+H-1:J=$);let pt=nt[J];pt===void 0&&(pt={type:void 0,texture:void 0},nt[J]=pt),(pt.type!==N||pt.texture!==tt)&&($!==J&&(i.activeTexture(J),$=J),i.bindTexture(N,tt||K[N]),pt.type=N,pt.texture=tt)}function z(){let N=nt[$];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function yn(){try{i.compressedTexImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function ve(){try{i.texSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function vt(){try{i.texSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Wt(){try{i.texStorage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function S(){try{i.texImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function W(){try{i.texImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function at(N){return p[N]!==void 0?p[N]:i.getParameter(N)}function st(N,tt){p[N]!==tt&&(i.pixelStorei(N,tt),p[N]=tt)}function ut(N){U.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),U.copy(N))}function gt(N){rt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),rt.copy(N))}function j(N,tt){let J=c.get(tt);J===void 0&&(J=new WeakMap,c.set(tt,J));let pt=J.get(N);pt===void 0&&(pt=i.getUniformBlockIndex(tt,N.name),i.uniformBlockBinding(tt,pt,pt),J.set(N,pt))}function Q(N,tt,J){let ht=c.get(tt).get(N);l[ht]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,J),l[ht]=J)}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},$=null,nt={},d={},l={},m=new WeakMap,x=[],g=null,f=!1,u=null,y=null,M=null,v=null,T=null,E=null,_=null,b=new ct(0,0,0),I=0,A=!1,R=null,D=null,O=null,P=null,k=null,U.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:ot,bindFramebuffer:Rt,drawBuffers:_t,useProgram:Ot,setBlending:Zt,setMaterial:Gt,setFlipSided:Xt,setCullFace:Et,setLineWidth:Yt,setPolygonOffset:Kt,setScissorTest:Ae,activeTexture:Le,bindTexture:Re,unbindTexture:z,compressedTexImage2D:yn,compressedTexImage3D:_e,texImage2D:S,texImage3D:W,pixelStorei:st,getParameter:at,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:Wt,texStorage3D:C,texSubImage2D:ve,texSubImage3D:vt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Bt,scissor:ut,viewport:gt,reset:dt}}function b1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,p=new Set,d,m=new WeakMap,x=new Set,g=new FinalizationRegistry(C=>x.delete(C)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(C,S){return f?new OffscreenCanvas(C,S):br("canvas")}function y(C,S,W){let at=1,st=Wt(C);if((st.width>W||st.height>W)&&(at=W/Math.max(st.width,st.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ut=Math.floor(at*st.width),gt=Math.floor(at*st.height);d===void 0&&(d=u(ut,gt));let j=S?u(ut,gt):d;return j.width=ut,j.height=gt,j.getContext("2d").drawImage(C,0,0,ut,gt),Nt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+ut+"x"+gt+")."),j}else return"data"in C&&Nt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function M(C){return C.generateMipmaps}function v(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,S,W,at,st,ut=!1){if(C!==null){if(i[C]!==void 0)return i[C];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let gt;at&&(gt=t.get("EXT_texture_norm16"),gt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&gt&&(j=gt.R16_EXT),W===i.SHORT&&gt&&(j=gt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),S===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&gt&&(j=gt.RG16_EXT),W===i.SHORT&&gt&&(j=gt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&gt&&(j=gt.RGB16_EXT),W===i.SHORT&&gt&&(j=gt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){let Q=ut?yr:ne.getTransfer(st);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Q===le?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&gt&&(j=gt.RGBA16_EXT),W===i.SHORT&&gt&&(j=gt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(C,S){let W;return C?S===null||S===Bn||S===ss?W=i.DEPTH24_STENCIL8:S===wn?W=i.DEPTH32F_STENCIL8:S===$s&&(W=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Bn||S===ss?W=i.DEPTH_COMPONENT24:S===wn?W=i.DEPTH_COMPONENT32F:S===$s&&(W=i.DEPTH_COMPONENT16),W}function b(C,S){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==We&&C.minFilter!==Ue?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function I(C){let S=new WeakRef(C);n.get(C).__ref=S,x.add(S),g.register(C,S,S)}function A(C){let S=n.get(C).__ref;S!==void 0&&(x.delete(S),g.unregister(S))}function R(C){O(C.target)}function D(C){P(C.target)}function O(C){C.removeEventListener("dispose",R),A(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&p.delete(C)}function P(C){C.removeEventListener("dispose",D),A(C),et(C)}function k(){for(let C of x){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):O(S))}x.clear(),p.clear()}function H(C){let S=n.get(C);if(S.__webglInit===void 0)return;let W=C.source,at=m.get(W);if(at){let st=at[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&V(C),Object.keys(at).length===0&&m.delete(W)}n.remove(C)}function V(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let W=C.source,at=m.get(W);delete at[S.__cacheKey],o.memory.textures--}function et(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&O(W),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let ut=0;ut<S.__webglFramebuffer[st].length;ut++)i.deleteFramebuffer(S.__webglFramebuffer[st][ut]);else i.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)i.deleteFramebuffer(S.__webglFramebuffer[st]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let at=C.textures;for(let st=0,ut=at.length;st<ut;st++){let gt=n.get(at[st]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),o.memory.textures--),n.remove(at[st])}n.remove(C)}let Y=0;function $(){Y=0}function nt(){return Y}function Mt(C){Y=C}function Dt(){let C=Y;return C>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function U(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function rt(C,S){let W=n.get(C);if(C.isVideoTexture&&Ne(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let at=C.image;if(at===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(W,C,S);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function B(C,S){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Gt(W,C,S);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function K(C,S){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Gt(W,C,S);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function q(C,S){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Xt(W,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let ot={[Ds]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},Rt={[We]:i.NEAREST,[Uf]:i.NEAREST_MIPMAP_NEAREST,[Zr]:i.NEAREST_MIPMAP_LINEAR,[Ue]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},_t={[zf]:i.NEVER,[th]:i.ALWAYS,[kf]:i.LESS,[jc]:i.LEQUAL,[Hf]:i.EQUAL,[Qc]:i.GEQUAL,[Vf]:i.GREATER,[Gf]:i.NOTEQUAL};function Ot(C,S){if(S.type===wn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ue||S.magFilter===Ba||S.magFilter===Zr||S.magFilter===On||S.minFilter===Ue||S.minFilter===Ba||S.minFilter===Zr||S.minFilter===On)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ot[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ot[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ot[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Rt[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Rt[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,_t[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===We||S.minFilter!==Zr&&S.minFilter!==On||S.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ht(C,S){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",R),I(S));let at=S.source,st=m.get(at);st===void 0&&(st={},m.set(at,st));let ut=U(S);if(ut!==C.__cacheKey){st[ut]===void 0&&(st[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),st[ut].usedTimes++;let gt=st[C.__cacheKey];gt!==void 0&&(st[C.__cacheKey].usedTimes--,gt.usedTimes===0&&V(S)),C.__cacheKey=ut,C.__webglTexture=st[ut].texture}return W}function Tt(C,S,W){return Math.floor(Math.floor(C/W)/S)}function Zt(C,S,W,at){let ut=C.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,at,S.data);else{ut.sort((N,tt)=>N.start-tt.start);let gt=0;for(let N=1;N<ut.length;N++){let tt=ut[gt],J=ut[N],pt=tt.start+tt.count,ht=Tt(J.start,S.width,4),ft=Tt(tt.start,S.width,4);J.start<=pt+1&&ht===ft&&Tt(J.start+J.count-1,S.width,4)===ht?tt.count=Math.max(tt.count,J.start+J.count-tt.start):(++gt,ut[gt]=J)}ut.length=gt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let N=0,tt=ut.length;N<tt;N++){let J=ut[N],pt=Math.floor(J.start/4),ht=Math.ceil(J.count/4),ft=pt%S.width,Lt=Math.floor(pt/S.width),Jt=ht,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,ft,Lt,Jt,lt,W,at,S.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function Gt(C,S,W){let at=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=i.TEXTURE_3D);let st=Ht(C,S),ut=S.source;e.bindTexture(at,C.__webglTexture,i.TEXTURE0+W);let gt=n.get(ut);if(ut.version!==gt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let lt=ne.getPrimaries(ne.workingColorSpace),Ut=S.colorSpace===_i?null:ne.getPrimaries(S.colorSpace),$t=S.colorSpace===_i||lt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=y(S.image,!1,s.maxTextureSize);Q=Bt(S,Q);let dt=r.convert(S.format,S.colorSpace),N=r.convert(S.type),tt=E(S.internalFormat,dt,N,S.normalized,S.colorSpace,S.isVideoTexture);Ot(at,S);let J,pt=S.mipmaps,ht=S.isVideoTexture!==!0,ft=gt.__version===void 0||st===!0,Lt=ut.dataReady,Jt=b(S,Q);if(S.isDepthTexture)tt=_(S.format===xi,S.type),ft&&(ht?e.texStorage2D(i.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,dt,N,null));else if(S.isDataTexture)if(pt.length>0){ht&&ft&&e.texStorage2D(i.TEXTURE_2D,Jt,tt,pt[0].width,pt[0].height);for(let lt=0,Ut=pt.length;lt<Ut;lt++)J=pt[lt],ht?Lt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,dt,N,J.data):e.texImage2D(i.TEXTURE_2D,lt,tt,J.width,J.height,0,dt,N,J.data);S.generateMipmaps=!1}else ht?(ft&&e.texStorage2D(i.TEXTURE_2D,Jt,tt,Q.width,Q.height),Lt&&Zt(S,Q,dt,N)):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,dt,N,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ht&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,tt,pt[0].width,pt[0].height,Q.depth);for(let lt=0,Ut=pt.length;lt<Ut;lt++)if(J=pt[lt],S.format!==on)if(dt!==null)if(ht){if(Lt)if(S.layerUpdates.size>0){let $t=hh(J.width,J.height,S.format,S.type);for(let yt of S.layerUpdates){let ce=J.data.subarray(yt*$t/J.data.BYTES_PER_ELEMENT,(yt+1)*$t/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,yt,J.width,J.height,1,dt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,Q.depth,dt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,tt,J.width,J.height,Q.depth,0,J.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,Q.depth,dt,N,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,tt,J.width,J.height,Q.depth,0,dt,N,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ht&&ft&&e.texStorage2D(i.TEXTURE_2D,Jt,tt,pt[0].width,pt[0].height);for(let lt=0,Ut=pt.length;lt<Ut;lt++)J=pt[lt],S.format!==on?dt!==null?ht?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,dt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,tt,J.width,J.height,0,J.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Lt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,dt,N,J.data):e.texImage2D(i.TEXTURE_2D,lt,tt,J.width,J.height,0,dt,N,J.data)}else if(S.isDataArrayTexture)if(ht){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,tt,Q.width,Q.height,Q.depth),Lt)if(S.layerUpdates.size>0){let lt=hh(Q.width,Q.height,S.format,S.type);for(let Ut of S.layerUpdates){let $t=Q.data.subarray(Ut*lt/Q.data.BYTES_PER_ELEMENT,(Ut+1)*lt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,Q.width,Q.height,1,dt,N,$t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,N,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,dt,N,Q.data);else if(S.isData3DTexture)ht?(ft&&e.texStorage3D(i.TEXTURE_3D,Jt,tt,Q.width,Q.height,Q.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,N,Q.data)):e.texImage3D(i.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,dt,N,Q.data);else if(S.isFramebufferTexture){if(ft)if(ht)e.texStorage2D(i.TEXTURE_2D,Jt,tt,Q.width,Q.height);else{let lt=Q.width,Ut=Q.height;for(let $t=0;$t<Jt;$t++)e.texImage2D(i.TEXTURE_2D,$t,tt,lt,Ut,0,dt,N,null),lt>>=1,Ut>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let lt=i.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),Q.parentNode!==lt){lt.appendChild(Q),p.add(S),lt.onpaint=Ut=>{let $t=Ut.changedElements;for(let yt of p)$t.includes(yt.image)&&(yt.needsUpdate=!0)},lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let $t=i.RGBA,yt=i.RGBA,ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$t,yt,ce,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ht&&ft){let lt=Wt(pt[0]);e.texStorage2D(i.TEXTURE_2D,Jt,tt,lt.width,lt.height)}for(let lt=0,Ut=pt.length;lt<Ut;lt++)J=pt[lt],ht?Lt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,dt,N,J):e.texImage2D(i.TEXTURE_2D,lt,tt,dt,N,J);S.generateMipmaps=!1}else if(ht){if(ft){let lt=Wt(Q);e.texStorage2D(i.TEXTURE_2D,Jt,tt,lt.width,lt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,N,Q)}else e.texImage2D(i.TEXTURE_2D,0,tt,dt,N,Q);M(S)&&S.mipmapsAutoUpdate===!0&&v(at),gt.__version=ut.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Xt(C,S,W){if(S.image.length!==6)return;let at=Ht(C,S),st=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let ut=n.get(st);if(st.version!==ut.__version||at===!0){e.activeTexture(i.TEXTURE0+W);let gt=ne.getPrimaries(ne.workingColorSpace),j=S.colorSpace===_i?null:ne.getPrimaries(S.colorSpace),Q=S.colorSpace===_i||gt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let dt=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,tt=[];for(let yt=0;yt<6;yt++)!dt&&!N?tt[yt]=y(S.image[yt],!0,s.maxCubemapSize):tt[yt]=N?S.image[yt].image:S.image[yt],tt[yt]=Bt(S,tt[yt]);let J=tt[0],pt=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),ft=E(S.internalFormat,pt,ht,S.normalized,S.colorSpace),Lt=S.isVideoTexture!==!0,Jt=ut.__version===void 0||at===!0,lt=st.dataReady,Ut=b(S,J);Ot(i.TEXTURE_CUBE_MAP,S);let $t;if(S.isDepthTexture){if(ft=_(S.format===xi,S.type),Jt)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,J.width,J.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,J.width,J.height,0,pt,ht,null)}else if(dt){Lt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ft,J.width,J.height);for(let yt=0;yt<6;yt++){$t=tt[yt].mipmaps;for(let ce=0;ce<$t.length;ce++){let ke=$t[ce];S.format!==on?pt!==null?Lt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,0,0,ke.width,ke.height,pt,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,ft,ke.width,ke.height,0,ke.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,0,0,ke.width,ke.height,pt,ht,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,ft,ke.width,ke.height,0,pt,ht,ke.data)}}}else{if($t=S.mipmaps,Lt&&Jt){$t.length>0&&Ut++;let yt=Wt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ft,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(N){Lt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,tt[yt].width,tt[yt].height,pt,ht,tt[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,tt[yt].width,tt[yt].height,0,pt,ht,tt[yt].data);for(let ce=0;ce<$t.length;ce++){let bi=$t[ce].image[yt].image;Lt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,0,0,bi.width,bi.height,pt,ht,bi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,ft,bi.width,bi.height,0,pt,ht,bi.data)}}else{Lt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,pt,ht,tt[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,pt,ht,tt[yt]);for(let ce=0;ce<$t.length;ce++){let ke=$t[ce];Lt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,0,0,pt,ht,ke.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,ft,pt,ht,ke.image[yt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ut.__version=st.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Et(C,S,W,at,st,ut){let gt=r.convert(W.format,W.colorSpace),j=r.convert(W.type),Q=E(W.internalFormat,gt,j,W.normalized,W.colorSpace),dt=n.get(S),N=n.get(W);if(N.__renderTarget=S,!dt.__hasExternalTextures){let tt=Math.max(1,S.width>>ut),J=Math.max(1,S.height>>ut);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,ut,Q,tt,J,S.depth,0,gt,j,null):e.texImage2D(st,ut,Q,tt,J,0,gt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,st,N.__webglTexture,0,ve(S)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,st,N.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(C,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let at=S.depthTexture,st=at&&at.isDepthTexture?at.type:null,ut=_(S.stencilBuffer,st),gt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(S),ut,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(S),ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ut,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,C)}else{let at=S.textures;for(let st=0;st<at.length;st++){let ut=at[st],gt=r.convert(ut.format,ut.colorSpace),j=r.convert(ut.type),Q=E(ut.internalFormat,gt,j,ut.normalized,ut.colorSpace);vt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(S),Q,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(S),Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(C,S,W){let at=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(S.depthTexture);st.__renderTarget=S;let ut=at?S.depthTexture.image[0]:S.depthTexture.image;(!st.__webglTexture||ut.width!==S.width||ut.height!==S.height)&&(ut.width=S.width,ut.height=S.height,S.depthTexture.needsUpdate=!0),at?q(S.depthTexture,0):rt(S.depthTexture,0);let gt=st.__webglTexture,j=ve(S),Q=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,dt=S.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ui)vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Q,gt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Q,gt,0);else if(S.depthTexture.format===xi)vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Q,gt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Q,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(C){let S=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let at=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",st)};at.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=at}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let at=0;at<6;at++)Kt(S.__webglFramebuffer[at],C,at);else C.texture.mipmaps.length>0?Kt(S.__webglFramebuffer[0],C,0):Kt(S.__webglFramebuffer,C,0);else if(W){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=i.createRenderbuffer(),Yt(S.__webglDepthbuffer[at],C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ut)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Yt(S.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(C,S,W){let at=n.get(C);S!==void 0&&Et(at.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ae(C)}function Re(C){let S=C.texture,W=n.get(C),at=n.get(S);C.addEventListener("dispose",D),I(C);let st=C.textures,ut=C.isWebGLCubeRenderTarget===!0,gt=st.length>1;if(gt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=S.version,o.memory.textures++),ut){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let Q=0;Q<S.mipmaps.length;Q++)W.__webglFramebuffer[j][Q]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(gt)for(let j=0,Q=st.length;j<Q;j++){let dt=n.get(st[j]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&vt(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<st.length;j++){let Q=st[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let dt=r.convert(Q.format,Q.colorSpace),N=r.convert(Q.type),tt=E(Q.internalFormat,dt,N,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=ve(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)Et(W.__webglFramebuffer[j][Q],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Et(W.__webglFramebuffer[j],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let j=0,Q=st.length;j<Q;j++){let dt=st[j],N=n.get(dt),tt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,N.__webglTexture),Ot(tt,dt),Et(W.__webglFramebuffer,C,dt,i.COLOR_ATTACHMENT0+j,tt,0),M(dt)&&v(tt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,at.__webglTexture),Ot(j,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)Et(W.__webglFramebuffer[Q],C,S,i.COLOR_ATTACHMENT0,j,Q);else Et(W.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,j,0);M(S)?v(j):S.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ae(C)}function z(C){let S=C.textures;for(let W=0,at=S.length;W<at;W++){let st=S[W];if(M(st)&&st.mipmapsAutoUpdate===!0){let ut=T(C),gt=n.get(st).__webglTexture;e.bindTexture(ut,gt),v(ut),e.unbindTexture()}}}let yn=[];function _e(C){if(C.samples>0){if(vt(C)===!1){let S=C.textures,W=C.width,at=C.height,st=i.COLOR_BUFFER_BIT,ut=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(C),j=S.length>1;if(j)for(let dt=0;dt<S.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<S.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let N=n.get(S[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,W,at,0,0,W,at,st,i.NEAREST),l===!0&&(yn.length=0,yn.push(i.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&yn.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let dt=0;dt<S.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let N=n.get(S[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ve(C){return Math.min(s.maxSamples,C.samples)}function vt(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ne(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Bt(C,S){let W=C.colorSpace,at=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==vr&&W!==_i&&(ne.getTransfer(W)===le?(at!==on||st!==qe)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",W)),S}function Wt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=$,this.getTextureUnits=nt,this.setTextureUnits=Mt,this.setTexture2D=rt,this.setTexture2DArray=B,this.setTexture3D=K,this.setTextureCube=q,this.rebindTextures=Le,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=vt,this.dispose=k}function M1(i,t){function e(n,s=_i){let r,o=ne.getTransfer(s);if(n===qe)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xc)return i.BYTE;if(n===qc)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===we)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===$c)return i.RGB;if(n===on)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===Jc)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Kn)return i.RG;if(n===Ga)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===Kr||n===$r||n===Jr||n===jr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===$a||n===Ja||n===ja||n===Qa||n===Qr||n===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===$a)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ja)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ja)return r.COMPRESSED_R11_EAC;if(n===Qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qr)return r.COMPRESSED_RG11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ml)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===vl||n===to||n===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w1=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new de({vertexShader:S1,fragmentShader:w1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new zr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends Nn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,d=null,m=null,x=null,g=typeof XRWebGLBinding<"u",f=new vh,u={},y=e.getContextAttributes(),M=null,v=null,T=[],E=[],_=new wt,b=null,I=null,A=new nn;A.viewport=new se;let R=new nn;R.viewport=new se;let D=[A,R],O=new Da,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let rt=T[U];return rt===void 0&&(rt=new Os,T[U]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(U){let rt=T[U];return rt===void 0&&(rt=new Os,T[U]=rt),rt.getGripSpace()},this.getHand=function(U){let rt=T[U];return rt===void 0&&(rt=new Os,T[U]=rt),rt.getHandSpace()};function H(U){let rt=E.indexOf(U.inputSource);if(rt===-1)return;let B=T[rt];B!==void 0&&(B.update(U.inputSource,U.frame,c||o),B.dispatchEvent({type:U.type,data:U.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",et);for(let U=0;U<T.length;U++){let rt=E[U];rt!==null&&(E[U]=null,T[U].disconnect(rt))}P=null,k=null,f.reset();for(let U in u)delete u[U];if(t.setRenderTarget(M),m=null,d=null,p=null,s=null,v=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),I!==null){let U=I.camera;U.fov=I.fov,U.zoom=I.zoom,U.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p===null&&g&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",et),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,K=null,q=null;y.depth&&(q=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,B=y.stencil?xi:ui,K=y.stencil?ss:Bn);let ot={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Te(d.textureWidth,d.textureHeight,{format:on,type:qe,depthTexture:new di(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let B={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,B),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Te(m.framebufferWidth,m.framebufferHeight,{format:on,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function et(U){for(let rt=0;rt<U.removed.length;rt++){let B=U.removed[rt],K=E.indexOf(B);K>=0&&(E[K]=null,T[K].disconnect(B))}for(let rt=0;rt<U.added.length;rt++){let B=U.added[rt],K=E.indexOf(B);if(K===-1){for(let ot=0;ot<T.length;ot++)if(ot>=E.length){E.push(B),K=ot;break}else if(E[ot]===null){E[ot]=B,K=ot;break}if(K===-1)break}let q=T[K];q&&q.connect(B)}}function Y(U,rt){rt===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(rt.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let rt=U.near,B=U.far;f.texture!==null&&(f.depthNear>0&&(rt=f.depthNear),f.depthFar>0&&(B=f.depthFar)),O.near=R.near=A.near=rt,O.far=R.far=A.far=B,(P!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,k=O.far),O.layers.mask=U.layers.mask|6,A.layers.mask=O.layers.mask&-5,R.layers.mask=O.layers.mask&-3;let K=U.parent,q=O.cameras;Y(O,K);for(let ot=0;ot<q.length;ot++)Y(q[ot],K);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&U.isPerspectiveCamera&&(I={camera:U,fov:U.fov,zoom:U.zoom}),$(U,O,K)};function $(U,rt,B){B===null?U.matrix.copy(rt.matrixWorld):(U.matrix.copy(B.matrixWorld),U.matrix.invert(),U.matrix.multiply(rt.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(rt.projectionMatrix),U.projectionMatrixInverse.copy(rt.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Us*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(U){l=U,d!==null&&(d.fixedFoveation=U),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=U)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(U){return u[U]};let nt=null;function Mt(U,rt){if(h=rt.getViewerPose(c||o),x=rt,h!==null){let B=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let K=!1;B.length!==O.cameras.length&&(O.cameras.length=0,K=!0);for(let _t=0;_t<B.length;_t++){let Ot=B[_t],Ht=null;if(m!==null)Ht=m.getViewport(Ot);else{let Zt=p.getViewSubImage(d,Ot);Ht=Zt.viewport,_t===0&&(t.setRenderTargetTextures(v,Zt.colorTexture,Zt.depthStencilTexture),t.setRenderTarget(v))}let Tt=D[_t];Tt===void 0&&(Tt=new nn,Tt.layers.enable(_t),Tt.viewport=new se,D[_t]=Tt),Tt.matrix.fromArray(Ot.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(Ot.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),_t===0&&(O.matrix.copy(Tt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),K===!0&&O.cameras.push(Tt)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){p=n.getBinding();let _t=p.getDepthInformation(B[0]);_t&&_t.isValid&&_t.texture&&f.init(_t,s.renderState)}if(q&&q.includes("camera-access")&&g){t.state.unbindTexture(),p=n.getBinding();for(let _t=0;_t<B.length;_t++){let Ot=B[_t].camera;if(Ot){let Ht=u[Ot];Ht||(Ht=new Lr,u[Ot]=Ht);let Tt=p.getCameraImage(Ot);Ht.sourceTexture=Tt}}}}for(let B=0;B<T.length;B++){let K=E[B],q=T[B];K!==null&&q!==void 0&&q.update(K,rt,c||o)}nt&&nt(U,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),x=null}let Dt=new Ed;Dt.setAnimationLoop(Mt),this.setAnimationLoop=function(U){nt=U},this.dispose=function(){}}},E1=new Ft,Ud=new zt;Ud.set(-1,0,0,0,1,0,0,0,1);function T1(i,t){function e(f,u){f.matrixAutoUpdate===!0&&f.updateMatrix(),u.value.copy(f.matrix)}function n(f,u){u.color.getRGB(f.fogColor.value,ah(i)),u.isFog?(f.fogNear.value=u.near,f.fogFar.value=u.far):u.isFogExp2&&(f.fogDensity.value=u.density)}function s(f,u,y,M,v){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(f,u):u.isMeshLambertMaterial?(r(f,u),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(f,u),p(f,u)):u.isMeshPhongMaterial?(r(f,u),h(f,u),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(f,u),d(f,u),u.isMeshPhysicalMaterial&&m(f,u,v)):u.isMeshMatcapMaterial?(r(f,u),x(f,u)):u.isMeshDepthMaterial?r(f,u):u.isMeshDistanceMaterial?(r(f,u),g(f,u)):u.isMeshNormalMaterial?r(f,u):u.isLineBasicMaterial?(o(f,u),u.isLineDashedMaterial&&a(f,u)):u.isPointsMaterial?l(f,u,y,M):u.isSpriteMaterial?c(f,u):u.isShadowMaterial?(f.color.value.copy(u.color),f.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(f,u){f.opacity.value=u.opacity,u.color&&f.diffuse.value.copy(u.color),u.emissive&&f.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.bumpMap&&(f.bumpMap.value=u.bumpMap,e(u.bumpMap,f.bumpMapTransform),f.bumpScale.value=u.bumpScale,u.side===rn&&(f.bumpScale.value*=-1)),u.normalMap&&(f.normalMap.value=u.normalMap,e(u.normalMap,f.normalMapTransform),f.normalScale.value.copy(u.normalScale),u.side===rn&&f.normalScale.value.negate()),u.displacementMap&&(f.displacementMap.value=u.displacementMap,e(u.displacementMap,f.displacementMapTransform),f.displacementScale.value=u.displacementScale,f.displacementBias.value=u.displacementBias),u.emissiveMap&&(f.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,f.emissiveMapTransform)),u.specularMap&&(f.specularMap.value=u.specularMap,e(u.specularMap,f.specularMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest);let y=t.get(u),M=y.envMap,v=y.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Ud),f.reflectivity.value=u.reflectivity,f.ior.value=u.ior,f.refractionRatio.value=u.refractionRatio),u.lightMap&&(f.lightMap.value=u.lightMap,f.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,f.lightMapTransform)),u.aoMap&&(f.aoMap.value=u.aoMap,f.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,f.aoMapTransform))}function o(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform))}function a(f,u){f.dashSize.value=u.dashSize,f.totalSize.value=u.dashSize+u.gapSize,f.scale.value=u.scale}function l(f,u,y,M){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.size.value=u.size*y,f.scale.value=M*.5,u.map&&(f.map.value=u.map,e(u.map,f.uvTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function c(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.rotation.value=u.rotation,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function h(f,u){f.specular.value.copy(u.specular),f.shininess.value=Math.max(u.shininess,1e-4)}function p(f,u){u.gradientMap&&(f.gradientMap.value=u.gradientMap)}function d(f,u){f.metalness.value=u.metalness,u.metalnessMap&&(f.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,f.metalnessMapTransform)),f.roughness.value=u.roughness,u.roughnessMap&&(f.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,f.roughnessMapTransform)),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)}function m(f,u,y){f.ior.value=u.ior,u.diffuseRoughness>0&&(f.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),u.sheen>0&&(f.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),f.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(f.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,f.sheenColorMapTransform)),u.sheenRoughnessMap&&(f.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,f.sheenRoughnessMapTransform))),u.clearcoat>0&&(f.clearcoat.value=u.clearcoat,f.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(f.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,f.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(f.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===rn&&f.clearcoatNormalScale.value.negate())),u.dispersion>0&&(f.dispersion.value=u.dispersion),u.retroreflectivity>0&&(f.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(f.iridescence.value=u.iridescence,f.iridescenceIOR.value=u.iridescenceIOR,f.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(f.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,f.iridescenceMapTransform)),u.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),u.transmission>0&&(f.transmission.value=u.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(f.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,f.transmissionMapTransform)),f.thickness.value=u.thickness,u.thicknessMap&&(f.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=u.attenuationDistance,f.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(f.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(f.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=u.specularIntensity,f.specularColor.value.copy(u.specularColor),u.specularColorMap&&(f.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,f.specularColorMapTransform)),u.specularIntensityMap&&(f.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,u){u.matcap&&(f.matcap.value=u.matcap)}function g(f,u){let y=t.get(u).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A1(i,t,e,n){let s={},r={};function o(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,M){let v=s[y.id];v===void 0&&(x(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",f));let T=M.program;n.updateUBOMapping(y,T);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let M=i.createBuffer(),v=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,_=v.length;E<_;E++){let b=v[E];if(Array.isArray(b))for(let I=0,A=b.length;I<A;I++)h(b[I],E,I,T);else h(b,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,v,T){if(d(y,M,v,T)===!0){let E=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let I=0;I<_.length;I++){let A=_[I],R=g(A,!0);p(A,y.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function p(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function d(y,M,v,T){let E=y.value,_=M+"_"+v;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);let b=T[_],I=!1;for(let A=0;A<E.length;A++)m(E[A],b,A)===!0&&(I=!0);return I}return m(E,T,_)}function m(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let T=M[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function x(y){let M=y.uniforms,v=0,T=16;for(let _=0,b=M.length;_<b;_++){let I=Array.isArray(M[_])?M[_]:[M[_]];for(let A=0,R=I.length;A<R;A++){let D=I[A],O=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(M[_])||Array.isArray(D.value),k=v;for(let V=0,et=O.length;V<et;V++){let Y=O[V],$=g(Y,P),nt=v%T,Mt=nt%$.boundary,Dt=nt+Mt;v+=Mt,Dt!==0&&T-Dt<$.storage&&(v+=T-Dt),V===0&&(k=v),v+=$.storage}let H=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new H((v-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let E=v%T;return E>0&&(v+=T-E),y.__size=v,y.__cache={},this}function g(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(y){let M=y.target;M.removeEventListener("dispose",f),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:u}}var R1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function C1(){return $n===null&&($n=new qn(R1,16,16,Kn,we),$n.name="DFG_LUT",$n.minFilter=Ue,$n.magFilter=Ue,$n.wrapS=Wn,$n.wrapT=Wn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var wl=class{constructor(t={}){let{canvas:e=Xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:m=qe}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let g=m,f=new Set([Wa,Ga,Va]),u=new Set([qe,Bn,$s,ss,ka,Ha]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,E=null,_=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,D=null,O=null,P=null,k=null;this._outputColorSpace=dn;let H=0,V=0,et=null,Y=-1,$=null,nt=new se,Mt=new se,Dt=null,U=new ct(0),rt=0,B=e.width,K=e.height,q=1,ot=null,Rt=null,_t=new se(0,0,B,K),Ot=new se(0,0,B,K),Ht=!1,Tt=new Di,Zt=new da,Gt=!1,Xt=!1,Et=new Ft,Yt=new L,Kt=new se,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Re(){return et===null?q:1}let z=n;function yn(w,F){return e.getContext(w,F)}let _e,ve,vt,Ne,Bt,Wt,C,S,W,at,st,ut,gt,j,Q,dt,N,tt,J,pt,ht,ft,Lt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let F="webgl2";if(z=yn(F,w),z===null)throw yn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(w){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Vt("WebGLRenderer: "+w.message),w}function Jt(){_e=new k_(z),_e.init(),ht=new M1(z,_e),ve=new C_(z,_e,t,ht),vt=new y1(z,_e),ve.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),O=z.createFramebuffer(),P=z.createFramebuffer(),k=z.createFramebuffer(),Ne=new G_(z),Bt=new o1,Wt=new b1(z,_e,vt,Bt,ve,ht,Ne),C=new z_(A),S=new X0(z),ft=new A_(z,S),W=new H_(z,S,Ne,ft),at=new X_(z,W,S,ft,Ne),tt=new W_(z,ve,Wt),Q=new P_(Bt),st=new r1(A,C,_e,ve,ft,Q),ut=new T1(A,Bt),gt=new l1,j=new p1(_e),N=new T_(A,C,vt,at,x,l),dt=new v1(A,at,ve),Lt=new A1(z,Ne,ve,vt),J=new R_(z,_e,Ne),pt=new V_(z,_e,Ne),Ne.programs=st.programs,A.capabilities=ve,A.extensions=_e,A.properties=Bt,A.renderLists=gt,A.shadowMap=dt,A.state=vt,A.info=Ne}g!==qe&&(I=new Y_(g,e.width,e.height,a,s,r));let lt=new yh(A,z);this.xr=lt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=_e.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=_e.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(B,K,!1))},this.getSize=function(w){return w.set(B,K)},this.setSize=function(w,F,Z=!0){if(lt.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,K=F,e.width=Math.floor(w*q),e.height=Math.floor(F*q),Z===!0&&(e.style.width=w+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(B*q,K*q).floor()},this.setDrawingBufferSize=function(w,F,Z){B=w,K=F,q=Z,e.width=Math.floor(w*Z),e.height=Math.floor(F*Z),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(g===qe){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(nt)},this.getViewport=function(w){return w.copy(_t)},this.setViewport=function(w,F,Z,G){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,F,Z,G),vt.viewport(nt.copy(_t).multiplyScalar(Re()).round())},this.getScissor=function(w){return w.copy(Ot)},this.setScissor=function(w,F,Z,G){w.isVector4?Ot.set(w.x,w.y,w.z,w.w):Ot.set(w,F,Z,G),vt.scissor(Mt.copy(Ot).multiplyScalar(Re()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(w){vt.setScissorTest(Ht=w)},this.setOpaqueSort=function(w){ot=w},this.setTransparentSort=function(w){Rt=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,Z=!0){let G=0;if(w){let X=!1;if(et!==null){let xt=et.texture.format;X=f.has(xt)}if(X){let xt=et.texture.type,At=u.has(xt),mt=N.getClearColor(),St=N.getClearAlpha(),It=mt.r,qt=mt.g,te=mt.b;At?(y[0]=It,y[1]=qt,y[2]=te,y[3]=St,z.clearBufferuiv(z.COLOR,0,y)):(M[0]=It,M[1]=qt,M[2]=te,M[3]=St,z.clearBufferiv(z.COLOR,0,M))}else G|=z.COLOR_BUFFER_BIT}F&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),N.dispose(),gt.dispose(),j.dispose(),Wt.dispose(),Bt.dispose(),C.dispose(),at.dispose(),W.dispose(),ft.dispose(),Lt.dispose(),st.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",yu),lt.removeEventListener("sessionend",bu),Xi.stop()};function Ut(w){w.preventDefault(),nh("WebGLRenderer: Context Lost."),R=!0}function $t(){nh("WebGLRenderer: Context Restored."),R=!1;let w=Ne.autoReset,F=dt.enabled,Z=dt.autoUpdate,G=dt.needsUpdate,X=dt.type;Jt(),Ne.autoReset=w,dt.enabled=F,dt.autoUpdate=Z,dt.needsUpdate=G,dt.type=X}function yt(w){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ce(w){let F=w.target;F.removeEventListener("dispose",ce),ke(F)}function ke(w){bi(w),Bt.remove(w)}function bi(w){let F=Bt.get(w).programs;F!==void 0&&(F.forEach(function(Z){st.releaseProgram(Z)}),w.isShaderMaterial&&st.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,Z,G,X,xt){F===null&&(F=Ae);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,mt=vm(w,F,Z,G,X);vt.setMaterial(G,At);let St=Z.index,It=1;if(G.wireframe===!0){if(St=W.getWireframeAttribute(Z),St===void 0)return;It=2}let qt=Z.drawRange,te=Z.attributes.position,Ct=qt.start*It,ee=(qt.start+qt.count)*It;xt!==null&&(Ct=Math.max(Ct,xt.start*It),ee=Math.min(ee,(xt.start+xt.count)*It)),St!==null?(Ct=Math.max(Ct,0),ee=Math.min(ee,St.count)):te!=null&&(Ct=Math.max(Ct,0),ee=Math.min(ee,te.count));let Ce=ee-Ct;if(Ce<0||Ce===1/0)return;ft.setup(X,G,mt,Z,St);let fe,he=J;if(St!==null&&(fe=S.get(St),he=pt,he.setIndex(fe)),X.isMesh)G.wireframe===!0?(vt.setLineWidth(G.wireframeLinewidth*Re()),he.setMode(z.LINES)):he.setMode(z.TRIANGLES);else if(X.isLine){let Ye=G.linewidth;Ye===void 0&&(Ye=1),vt.setLineWidth(Ye*Re()),X.isLineSegments?he.setMode(z.LINES):X.isLineLoop?he.setMode(z.LINE_LOOP):he.setMode(z.LINE_STRIP)}else X.isPoints?he.setMode(z.POINTS):X.isSprite&&he.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))he.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ye=X._multiDrawStarts,Pt=X._multiDrawCounts,en=X._multiDrawCount,oe=St?S.get(St).bytesPerElement:1,qi=Bt.get(G).currentProgram.getUniforms();for(let Ze=0;Ze<en;Ze++)qi.setValue(z,"_gl_DrawID",Ze),he.render(Ye[Ze]/oe,Pt[Ze])}else if(X.isInstancedMesh)he.renderInstances(Ct,Ce,X.count);else if(Z.isInstancedBufferGeometry){let Ye=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pt=Math.min(Z.instanceCount,Ye);he.renderInstances(Ct,Ce,Pt)}else he.render(Ct,Ce)};function vu(w,F,Z,G){D!==null&&w.isNodeMaterial&&D.setObject(G,w),Gt===!0&&Q.setState(w,Z,!1),w.transparent===!0&&w.side===Ie&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,ar(w,F,G),w.side=zi,w.needsUpdate=!0,ar(w,F,G),w.side=Ie):ar(w,F,G)}this.compile=function(w,F,Z=null){Z===null&&(Z=w),D!==null&&D.renderStart(w,F,Z),E=j.get(Z),E.init(F),b.push(E),Z.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),w!==Z&&w.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Xt=this.localClippingEnabled,Gt=Q.init(this.clippingPlanes,Xt),Gt===!0&&Q.setGlobalState(this.clippingPlanes,F),D!==null&&dt.render(E.state.shadowsArray,Z,F);let G=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let At=0;At<xt.length;At++){let mt=xt[At];vu(mt,Z,F,X),G.add(mt)}else vu(xt,Z,F,X),G.add(xt)}),E=b.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(w,F,Z=null){let G=this.compile(w,F,Z);return new Promise(X=>{function xt(){if(G.forEach(function(At){let St=Bt.get(At).currentProgram;(St===void 0||St.isReady())&&G.delete(At)}),G.size===0){X(w);return}setTimeout(xt,10)}_e.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Jl=null;function xm(w){Jl&&Jl(w)}function yu(){Xi.stop()}function bu(){Xi.start()}let Xi=new Ed;Xi.setAnimationLoop(xm),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(w){Jl=w,lt.setAnimationLoop(w),w===null?Xi.stop():Xi.start()},lt.addEventListener("sessionstart",yu),lt.addEventListener("sessionend",bu),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(w,F);let Z=lt.enabled===!0&&lt.isPresenting===!0,G=I!==null&&(et===null||Z)&&I.begin(A,et);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,F,et),E=j.get(w,b.length),E.init(F),E.state.textureUnits=Wt.getTextureUnits(),b.push(E),Et.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Zt.setFromArrayCamera(F):Tt.setFromProjectionMatrix(Et,Mn,F.reversedDepth),Xt=this.localClippingEnabled,Gt=Q.init(this.clippingPlanes,Xt),T=gt.get(w,_.length),T.init(),_.push(T),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let At=A.xr.getDepthSensingMesh();At!==null&&jl(At,F,-1/0,A.sortObjects)}jl(w,F,0,A.sortObjects),T.finish(),D!==null&&D.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(ot,Rt),Le=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Le&&N.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&Q.beginShadows();let X=E.state.shadowsArray;if(dt.render(X,w,F),Gt===!0&&Q.endShadows(),(G&&I.hasRenderPass())===!1){let At=T.opaque,mt=T.transmissive;if(E.setupLights(),F.isArrayCamera){let St=F.cameras;if(mt.length>0)for(let It=0,qt=St.length;It<qt;It++){let te=St[It];Su(At,mt,w,te)}Le&&N.render(w);for(let It=0,qt=St.length;It<qt;It++){let te=St[It];Mu(T,w,te,te.viewport)}}else mt.length>0&&Su(At,mt,w,F),Le&&N.render(w),Mu(T,w,F)}et!==null&&V===0&&(Wt.updateMultisampleRenderTarget(et),Wt.updateRenderTargetMipmap(et)),G&&I.end(A),w.isScene===!0&&w.onAfterRender(A,w,F),ft.resetDefaultState(),Y=-1,$=null,b.pop(),b.length>0?(E=b[b.length-1],Wt.setTextureUnits(E.state.textureUnits),Gt===!0&&Q.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,D!==null&&D.renderEnd()};function jl(w,F,Z,G){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let At=F.isArrayCamera?Zt:Tt;if(!w.frustumCulled||w.intersectsFrustum(At)){G&&Kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);let mt=at.update(w),St=w.material;St.visible&&T.push(w,mt,St,Z,Kt.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let At=F.isArrayCamera?Zt:Tt;if(!w.frustumCulled||w.intersectsFrustum(At)){let mt=at.update(w),St=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Kt.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Kt.copy(mt.boundingSphere.center)),Kt.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(St)){let It=mt.groups;for(let qt=0,te=It.length;qt<te;qt++){let Ct=It[qt],ee=St[Ct.materialIndex];ee&&ee.visible&&T.push(w,mt,ee,Z,Kt.z,Ct,F)}}else St.visible&&T.push(w,mt,St,Z,Kt.z,null,F)}}}let xt=w.children;for(let At=0,mt=xt.length;At<mt;At++)jl(xt[At],F,Z,G)}function Mu(w,F,Z,G){let{opaque:X,transmissive:xt,transparent:At}=w;E.setupLightsView(Z),Gt===!0&&Q.setGlobalState(A.clippingPlanes,Z),G&&vt.viewport(nt.copy(G)),X.length>0&&Ao(X,F,Z),xt.length>0&&Ao(xt,F,Z),At.length>0&&Ao(At,F,Z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Su(w,F,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Ct=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new Te(1,1,{generateMipmaps:!0,type:Ct?we:qe,minFilter:On,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let xt=E.state.transmissionRenderTarget[G.id],At=G.viewport||nt;xt.setSize(At.z*A.transmissionResolutionScale,At.w*A.transmissionResolutionScale);let mt=A.getRenderTarget(),St=A.getActiveCubeFace(),It=A.getActiveMipmapLevel();A.setRenderTarget(xt),A.getClearColor(U),rt=A.getClearAlpha(),rt<1&&A.setClearColor(16777215,.5),A.clear(),Le&&N.render(Z);let qt=A.toneMapping;A.toneMapping=Zn;let te=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),Gt===!0&&Q.setGlobalState(A.clippingPlanes,G),Ao(w,Z,G),Wt.updateMultisampleRenderTarget(xt),Wt.updateRenderTargetMipmap(xt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ee=0,Ce=F.length;ee<Ce;ee++){let fe=F[ee],{object:he,geometry:Ye,material:Pt,group:en}=fe;if(Pt.side===Ie&&he.layers.test(G.layers)){let oe=Pt.side;Pt.side=rn,Pt.needsUpdate=!0,wu(he,Z,G,Ye,Pt,en),Pt.side=oe,Pt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Wt.updateMultisampleRenderTarget(xt),Wt.updateRenderTargetMipmap(xt))}A.setRenderTarget(mt,St,It),A.setClearColor(U,rt),te!==void 0&&(G.viewport=te),A.toneMapping=qt}function Ao(w,F,Z){let G=F.isScene===!0?F.overrideMaterial:null;for(let X=0,xt=w.length;X<xt;X++){let At=w[X],{object:mt,geometry:St,group:It}=At,qt=At.material;qt.allowOverride===!0&&G!==null&&(qt=G),mt.layers.test(Z.layers)&&wu(mt,F,Z,St,qt,It)}}function wu(w,F,Z,G,X,xt){D!==null&&X.isNodeMaterial&&D.setObject(w,X),w.onBeforeRender(A,F,Z,G,X,xt),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(A,F,Z,G,w,xt),X.transparent===!0&&X.side===Ie&&X.forceSinglePass===!1?(X.side=rn,X.needsUpdate=!0,A.renderBufferDirect(Z,F,G,X,w,xt),X.side=zi,X.needsUpdate=!0,A.renderBufferDirect(Z,F,G,X,w,xt),X.side=Ie):A.renderBufferDirect(Z,F,G,X,w,xt),w.onAfterRender(A,F,Z,G,X,xt)}function Eu(w){let F=0;for(let Z of w)Z.texture!==null&&F++;return F}function ar(w,F,Z){F.isScene!==!0&&(F=Ae);let G=Bt.get(w),X=E.state.lights,xt=E.state.shadowsArray,At=X.state.version,mt=st.getParameters(w,X.state,xt,F,Z,E.state.lightProbeGridArray),St=st.getProgramCacheKey(mt),It=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let qt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=C.get(w.envMap||G.environment,qt),G.envMapRotation=G.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",ce),It=new Map,G.programs=It,G.programVariants=new Map);let te=It.get(St);if(te!==void 0){if(G.currentProgram===te&&G.lightsStateVersion===At)return Au(w,mt),te}else mt.uniforms=st.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,Z,mt),w.onBeforeCompile(mt,A),te=st.acquireProgram(mt,St),It.set(St,te),G.uniforms=mt.uniforms;let Ct=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ct.clippingPlanes=Q.uniform),Au(w,mt),G.needsLights=bm(w),G.lightsStateVersion=At,G.needsLights&&(Ct.ambientLightColor.value=X.state.ambient,Ct.lightProbe.value=X.state.probe,Ct.sunLights.value=X.state.sun,Ct.sunLightShadows.value=X.state.sunShadow,Ct.directionalLights.value=X.state.directional,Ct.directionalLightShadows.value=X.state.directionalShadow,Ct.spotLights.value=X.state.spot,Ct.spotLightShadows.value=X.state.spotShadow,Ct.rectAreaLights.value=X.state.rectArea,Ct.ltc_1.value=X.state.rectAreaLTC1,Ct.ltc_2.value=X.state.rectAreaLTC2,Ct.pointLights.value=X.state.point,Ct.pointLightShadows.value=X.state.pointShadow,Ct.hemisphereLights.value=X.state.hemi,Ct.sunShadowMatrix.value=X.state.sunShadowMatrix,Ct.sunShadowCascade.value=X.state.sunShadowCascade,Ct.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ct.spotLightMatrix.value=X.state.spotLightMatrix,Ct.spotLightMap.value=X.state.spotLightMap,Ct.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=Eu(E.state.lightProbeGridArray),G.currentProgram=te,G.uniformsList=null,te}function _m(w,F,Z,G,X){let xt=Bt.get(w),At=xt.currentProgram.id+","+G+","+X,mt=xt.programVariants.get(At);return mt===void 0?(mt=ar(w,F,Z),xt.programVariants.set(At,mt)):(xt.currentProgram=mt,xt.uniformsList=null,xt.outputColorSpace=G,xt.toneMapping=X),mt}function Tu(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Js.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Au(w,F){let Z=Bt.get(w);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function vm(w,F,Z,G,X){F.isScene!==!0&&(F=Ae),Wt.resetTextureUnits();let xt=F.fog,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,mt=et===null?A.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ne.workingColorSpace,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,It=C.get(G.envMap||At,St),qt=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,te=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!Z.morphAttributes.position,ee=!!Z.morphAttributes.normal,Ce=!!Z.morphAttributes.color,fe=Zn;G.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(fe=A.toneMapping);let he=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ye=he!==void 0?he.length:0,Pt=Bt.get(G),en=E.state.lights;if(Gt===!0&&(Xt===!0||w!==$)){let ye=w===$&&G.id===Y;Q.setState(G,w,ye)}let oe=!1,qi=!1;G.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==en.state.version||X.isBatchedMesh&&Pt.batching===!1||!X.isBatchedMesh&&Pt.batching===!0||X.isBatchedMesh&&Pt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pt.instancing===!1||!X.isInstancedMesh&&Pt.instancing===!0||X.isSkinnedMesh&&Pt.skinning===!1||!X.isSkinnedMesh&&Pt.skinning===!0||X.isInstancedMesh&&Pt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pt.instancingMorph===!1&&X.morphTexture!==null||Pt.envMap!==It||G.fog===!0&&Pt.fog!==xt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Q.numPlanes||Pt.numIntersection!==Q.numIntersection)||Pt.vertexAlphas!==qt||Pt.vertexTangents!==te||Pt.morphTargets!==Ct||Pt.morphNormals!==ee||Pt.morphColors!==Ce||Pt.morphTargetsCount!==Ye||Pt.numLightProbeGrids!==Eu(E.state.lightProbeGridArray)?oe=!0:(Pt.outputColorSpace!==mt||Pt.toneMapping!==fe)&&(qi=!0):(oe=!0,Pt.__version=G.version);let Ze=Pt.currentProgram;(oe===!0||qi===!0)&&(Ze=qi===!0?_m(G,F,X,mt,fe):ar(G,F,X),D&&G.isNodeMaterial&&D.onUpdateProgram(G,Ze,Pt));let Ro=!1,Mi=!1,Yi=!1,re=Ze.getUniforms(),Xe=Pt.uniforms;if(vt.useProgram(Ze.program)&&(Ro=!0,Mi=!0,Yi=!0),G.id!==Y&&(Y=G.id,Mi=!0),Ro||$!==w){vt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),re.setValue(z,"projectionMatrix",w.projectionMatrix),re.setValue(z,"viewMatrix",w.matrixWorldInverse);let He=re.map.cameraPosition;He!==void 0&&He.setValue(z,Yt.setFromMatrixPosition(w.matrixWorld)),ve.logarithmicDepthBuffer&&re.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&re.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),$!==w&&($=w,Mi=!0,Yi=!0)}if(Pt.needsLights&&(en.state.sunShadowMap.length>0&&re.setValue(z,"sunShadowMap",en.state.sunShadowMap,Wt),en.state.directionalShadowMap.length>0&&re.setValue(z,"directionalShadowMap",en.state.directionalShadowMap,Wt),en.state.spotShadowMap.length>0&&re.setValue(z,"spotShadowMap",en.state.spotShadowMap,Wt),en.state.pointShadowMap.length>0&&re.setValue(z,"pointShadowMap",en.state.pointShadowMap,Wt)),X.isSkinnedMesh){re.setOptional(z,X,"bindMatrix"),re.setOptional(z,X,"bindMatrixInverse");let ye=X.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),re.setValue(z,"boneTexture",ye.boneTexture,Wt))}X.isBatchedMesh&&(re.setOptional(z,X,"batchingTexture"),re.setValue(z,"batchingTexture",X._matricesTexture,Wt),re.setOptional(z,X,"batchingIdTexture"),re.setValue(z,"batchingIdTexture",X._indirectTexture,Wt),re.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&re.setValue(z,"batchingColorTexture",X._colorsTexture,Wt));let Pn=Z.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&tt.update(X,Z,Ze),(Mi||Pt.receiveShadow!==X.receiveShadow)&&(Pt.receiveShadow=X.receiveShadow,re.setValue(z,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Xe.envMapIntensity.value=F.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=C1()),Mi){if(re.setValue(z,"toneMappingExposure",A.toneMappingExposure),Pt.needsLights&&ym(Xe,Yi),xt&&G.fog===!0&&ut.refreshFogUniforms(Xe,xt),ut.refreshMaterialUniforms(Xe,G,q,K,E.state.transmissionRenderTarget[w.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let ye=v,He=0;for(let ii of E.state.lightProbeGridArray)ii.texture!==null&&(ye.textures[He]=ii.texture,ye.min[He]=ii.boundingBox.min,ye.max[He]=ii.boundingBox.max,ye.resolution[He]=ii.resolution,He++);for(let ii in ye)ye[ii].length=He;Xe.probesSH.value=ye.textures,Xe.probesMin.value=ye.min,Xe.probesMax.value=ye.max,Xe.probesResolution.value=ye.resolution}Js.upload(z,Tu(Pt),Xe,Wt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Js.upload(z,Tu(Pt),Xe,Wt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&re.setValue(z,"center",X.center),re.setValue(z,"modelViewMatrix",X.modelViewMatrix),re.setValue(z,"normalMatrix",X.normalMatrix),re.setValue(z,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let ye=G.uniformsGroups;for(let He=0,ii=ye.length;He<ii;He++){let Cu=ye[He];Lt.update(Cu,Ze),Lt.bind(Cu,Ze)}}return Ze}function ym(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function bm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(w,F,Z){let G=Bt.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Bt.get(w.texture).__webglTexture=F,Bt.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let Z=Bt.get(w);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,Z=0){et=w,H=F,V=Z;let G=null,X=!1,xt=!1;if(w){let mt=Bt.get(w);if(mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(z.FRAMEBUFFER,mt.__webglFramebuffer),nt.copy(w.viewport),Mt.copy(w.scissor),Dt=w.scissorTest,vt.viewport(nt),vt.scissor(Mt),vt.setScissorTest(Dt),Y=-1;return}else if(mt.__webglFramebuffer===void 0)Wt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Wt.rebindTextures(w,Bt.get(w.texture).__webglTexture,Bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let qt=w.depthTexture;if(mt.__boundDepthTexture!==qt){if(qt!==null&&Bt.has(qt)&&(w.width!==qt.image.width||w.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(w)}}let St=w.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(xt=!0);let It=Bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(It[F])?G=It[F][Z]:G=It[F],X=!0):w.samples>0&&Wt.useMultisampledRTT(w)===!1?G=Bt.get(w).__webglMultisampledFramebuffer:Array.isArray(It)?G=It[Z]:G=It,nt.copy(w.viewport),Mt.copy(w.scissor),Dt=w.scissorTest}else nt.copy(_t).multiplyScalar(q).floor(),Mt.copy(Ot).multiplyScalar(q).floor(),Dt=Ht;if(Z!==0&&(G=O),vt.bindFramebuffer(z.FRAMEBUFFER,G)&&vt.drawBuffers(w,G),vt.viewport(nt),vt.scissor(Mt),vt.setScissorTest(Dt),X){let mt=Bt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,mt.__webglTexture,Z)}else if(xt){let mt=F;for(let St=0;St<w.textures.length;St++){let It=Bt.get(w.textures[St]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+St,It.__webglTexture,Z,mt)}}else if(w!==null&&Z!==0){let mt=Bt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,mt.__webglTexture,Z)}Y=-1};function Ru(w){let F=Bt.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=ve.textureFormatReadable(w.format),F.__typeReadable=ve.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,Z,G,X,xt,At,mt=0){if(!(w&&w.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At],Array.isArray(St)&&(St=St[0])),St){vt.bindFramebuffer(z.FRAMEBUFFER,St);try{let It=w.textures[mt],qt=It.format,te=It.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+mt);let Ct=Ru(It);if(Ct.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-G&&Z>=0&&Z<=w.height-X&&z.readPixels(F,Z,G,X,ht.convert(qt),ht.convert(te),xt)}finally{let It=et!==null?Bt.get(et).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(w,F,Z,G,X,xt,At,mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At],Array.isArray(St)&&(St=St[0])),St)if(F>=0&&F<=w.width-G&&Z>=0&&Z<=w.height-X){vt.bindFramebuffer(z.FRAMEBUFFER,St);let It=w.textures[mt],qt=It.format,te=It.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+mt);let Ct=Ru(It);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ee),z.bufferData(z.PIXEL_PACK_BUFFER,xt.byteLength,z.STREAM_READ),z.readPixels(F,Z,G,X,ht.convert(qt),ht.convert(te),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ce=et!==null?Bt.get(et).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,Ce);let fe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Yf(z,fe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ee),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ee),z.deleteSync(fe),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,Z=0){let G=Math.pow(2,-Z),X=Math.floor(w.image.width*G),xt=Math.floor(w.image.height*G),At=F!==null?F.x:0,mt=F!==null?F.y:0;Wt.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,At,mt,X,xt),vt.unbindTexture()},this.copyTextureToTexture=function(w,F,Z=null,G=null,X=0,xt=0){let At,mt,St,It,qt,te,Ct,ee,Ce,fe=w.isCompressedTexture?w.mipmaps[xt]:w.image;if(Z!==null)At=Z.max.x-Z.min.x,mt=Z.max.y-Z.min.y,St=Z.isBox3?Z.max.z-Z.min.z:1,It=Z.min.x,qt=Z.min.y,te=Z.isBox3?Z.min.z:0;else{let re=Math.pow(2,-X);At=Math.floor(fe.width*re),mt=Math.floor(fe.height*re),w.isDataArrayTexture?St=fe.depth:w.isData3DTexture?St=Math.floor(fe.depth*re):St=1,It=0,qt=0,te=0}G!==null?(Ct=G.x,ee=G.y,Ce=G.z):(Ct=0,ee=0,Ce=0);let he=ht.convert(F.format),Ye=ht.convert(F.type),Pt;F.isData3DTexture?(Wt.setTexture3D(F,0),Pt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Wt.setTexture2DArray(F,0),Pt=z.TEXTURE_2D_ARRAY):(Wt.setTexture2D(F,0),Pt=z.TEXTURE_2D),vt.activeTexture(z.TEXTURE0),vt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),vt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),vt.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let en=vt.getParameter(z.UNPACK_ROW_LENGTH),oe=vt.getParameter(z.UNPACK_IMAGE_HEIGHT),qi=vt.getParameter(z.UNPACK_SKIP_PIXELS),Ze=vt.getParameter(z.UNPACK_SKIP_ROWS),Ro=vt.getParameter(z.UNPACK_SKIP_IMAGES);vt.pixelStorei(z.UNPACK_ROW_LENGTH,fe.width),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,fe.height),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,It),vt.pixelStorei(z.UNPACK_SKIP_ROWS,qt),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,te);let Mi=w.isDataArrayTexture||w.isData3DTexture,Yi=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let re=Bt.get(w),Xe=Bt.get(F),Pn=Bt.get(re.__renderTarget),ye=Bt.get(Xe.__renderTarget);vt.bindFramebuffer(z.READ_FRAMEBUFFER,Pn.__webglFramebuffer),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let He=0;He<St;He++)Mi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.get(w).__webglTexture,X,te+He),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.get(F).__webglTexture,xt,Ce+He)),z.blitFramebuffer(It,qt,It+At,qt+mt,Ct,ee,Ct+At,ee+mt,z.DEPTH_BUFFER_BIT,z.NEAREST);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Bt.has(w)){let re=Bt.get(w),Xe=Bt.get(F);vt.bindFramebuffer(z.READ_FRAMEBUFFER,P),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let Pn=0;Pn<St;Pn++)Mi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,re.__webglTexture,X,te+Pn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,re.__webglTexture,X),Yi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xe.__webglTexture,xt,Ce+Pn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xe.__webglTexture,xt),X!==0?z.blitFramebuffer(It,qt,It+At,qt+mt,Ct,ee,Ct+At,ee+mt,z.COLOR_BUFFER_BIT,z.NEAREST):Yi?z.copyTexSubImage3D(Pt,xt,Ct,ee,Ce+Pn,It,qt,At,mt):z.copyTexSubImage2D(Pt,xt,Ct,ee,It,qt,At,mt);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Yi?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Pt,xt,Ct,ee,Ce,At,mt,St,he,Ye,fe.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Pt,xt,Ct,ee,Ce,At,mt,St,he,fe.data):z.texSubImage3D(Pt,xt,Ct,ee,Ce,At,mt,St,he,Ye,fe):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xt,Ct,ee,At,mt,he,Ye,fe.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xt,Ct,ee,fe.width,fe.height,he,fe.data):z.texSubImage2D(z.TEXTURE_2D,xt,Ct,ee,At,mt,he,Ye,fe);vt.pixelStorei(z.UNPACK_ROW_LENGTH,en),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,oe),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,qi),vt.pixelStorei(z.UNPACK_SKIP_ROWS,Ze),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ro),xt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Pt),vt.unbindTexture()},this.initRenderTarget=function(w){Bt.get(w).__webglFramebuffer===void 0&&Wt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Wt.setTextureCube(w,0):w.isData3DTexture?Wt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Wt.setTexture2DArray(w,0):Wt.setTexture2D(w,0),vt.unbindTexture()},this.resetState=function(){H=0,V=0,et=null,vt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Fd={type:"change"},Mh={type:"start"},Bd={type:"end"},Al=new Pi,Od=new pn,P1=Math.cos(70*oh.DEG2RAD),ze=new L,ln=2*Math.PI,ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bh=1e-6,Rl=class extends qr{constructor(t,e=null){super(t,e),this.state=ae.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new me,this._lastTargetPosition=new L,this._quat=new me().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ys,this._sphericalDelta=new Ys,this._scale=1,this._panOffset=new L,this._rotateStart=new wt,this._rotateEnd=new wt,this._rotateDelta=new wt,this._panStart=new wt,this._panEnd=new wt,this._panDelta=new wt,this._dollyStart=new wt,this._dollyEnd=new wt,this._dollyDelta=new wt,this._dollyDirection=new L,this._mouse=new wt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=D1.bind(this),this._onPointerDown=I1.bind(this),this._onPointerUp=L1.bind(this),this._onContextMenu=k1.bind(this),this._onMouseWheel=F1.bind(this),this._onKeyDown=O1.bind(this),this._onTouchStart=B1.bind(this),this._onTouchMove=z1.bind(this),this._onMouseDown=N1.bind(this),this._onMouseMove=U1.bind(this),this._interceptControlDown=H1.bind(this),this._interceptControlUp=V1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ae.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Fd),this.update(),this.state=ae.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;ze.copy(e).sub(this.target),ze.applyQuaternion(this._quat),this._spherical.setFromVector3(ze),this.autoRotate&&this.state===ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ln:n>Math.PI&&(n-=ln),s<-Math.PI?s+=ln:s>Math.PI&&(s-=ln),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ze.setFromSpherical(this._spherical),ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ze.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Al.origin.copy(this.object.position),Al.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Al.direction))<P1?this.object.lookAt(this.target):(Od.setFromNormalAndCoplanarPoint(this.object.up,this.target),Al.intersectPlane(Od,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bh||this._lastTargetPosition.distanceToSquared(this.target)>bh?(this.dispatchEvent(Fd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ln/60*this.autoRotateSpeed*t:ln/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ze.setFromMatrixColumn(e,0),ze.multiplyScalar(-t),this._panOffset.add(ze)}_panUp(t,e){this.screenSpacePanning===!0?ze.setFromMatrixColumn(e,1):(ze.setFromMatrixColumn(e,0),ze.crossVectors(this.object.up,ze)),ze.multiplyScalar(t),this._panOffset.add(ze)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ze.copy(s).sub(this.target);let r=ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new wt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function I1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function D1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function L1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bd),this.state=ae.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function N1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ae.DOLLY;break;case Oi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ae.ROTATE}break;case Oi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ae.PAN}break;default:this.state=ae.NONE}this.state!==ae.NONE&&this.dispatchEvent(Mh)}function U1(i){switch(this.state){case ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function F1(i){this.enabled===!1||this.enableZoom===!1||this.state!==ae.NONE||(i.preventDefault(),this.dispatchEvent(Mh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Bd))}function O1(i){this.enabled!==!1&&this._handleKeyDown(i)}function B1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1){this.state=ae.NONE;break}this._handleTouchStartRotate(i),this.state=ae.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1){this.state=ae.NONE;break}this._handleTouchStartPan(i),this.state=ae.TOUCH_PAN;break;default:this.state=ae.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ae.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ae.TOUCH_DOLLY_ROTATE;break;default:this.state=ae.NONE}break;default:this.state=ae.NONE}this.state!==ae.NONE&&this.dispatchEvent(Mh)}function z1(i){switch(this._trackPointer(i),this.state){case ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ae.NONE}}function k1(i){this.enabled!==!1&&i.preventDefault()}function H1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function V1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var G1=new Ft,W1=new zt,X1=new L,q1=new L,Y1=new L,Z1=new me,K1=new Je,zd=new Map,$1=i=>{if(typeof i!="string")return new ct(i);let t=zd.get(i);return t||zd.set(i,t=new ct(i)),t},kd=i=>{let t=i.index?i.toNonIndexed():i;return t.computeVertexNormals(),t},En=i=>i.index?i.toNonIndexed():i,J1={box:En(new Yn(1,1,1).translate(0,.5,0)),cyl:En(new Sn(.5,.5,1,14).translate(0,.5,0)),cyl6:En(new Sn(.5,.5,1,6).translate(0,.5,0)),taper:En(new Sn(.36,.5,1,6).translate(0,.5,0)),cone:En(new Nr(.5,1,7).translate(0,.5,0)),ball:En(new pi(.5,2)),ball1:En(new pi(.5,1)),ball0:En(new pi(.54,0)),taper4:En(new Sn(.4,.54,1,4,1,!0).translate(0,.5,0)),rock:kd(new pi(.5,1)),ring:En(new Ws(.5,.07,8,28).rotateX(Math.PI/2)),ringthin:En(new Ws(.5,.014,6,64).rotateX(Math.PI/2)),puff:(()=>{let i=new pi(.5,4),t=i.attributes.position,e=new L;for(let o=0;o<t.count;o++){e.fromBufferAttribute(t,o);let a=e.clone().normalize(),l=Math.sin(a.x*7+1)*Math.sin(a.y*6+2)*Math.sin(a.z*7)+.5*Math.sin(a.x*13)*Math.sin(a.y*14+1)*Math.sin(a.z*12+2);e.multiplyScalar(1+l*.2),t.setXYZ(o,e.x,e.y,e.z)}i.computeVertexNormals();let n=i.attributes.normal,s=new Map,r=o=>[t.getX(o),t.getY(o),t.getZ(o)].map(a=>a.toFixed(4)).join();for(let o=0;o<t.count;o++){let a=s.get(r(o))??new L;a.x+=n.getX(o),a.y+=n.getY(o),a.z+=n.getZ(o),s.set(r(o),a)}for(let o=0;o<t.count;o++){let a=s.get(r(o)).clone().normalize();n.setXYZ(o,a.x,a.y,a.z)}return En(i)})(),hull:(()=>{let i=new Yn(1,1,1).translate(0,.5,0),t=i.attributes.position;for(let e=0;e<t.count;e++)t.getY(e)>.5&&(t.setX(e,t.getX(e)*.78),t.setZ(e,t.getZ(e)*.8));return kd(i)})()},Qs=class{constructor(t={}){this.swap=t,this.parts={},this.stack=[new Ft]}get top(){return this.stack[this.stack.length-1]}push(t=0,e=0,n=0,s=0,r=0,o=0,a=1){let l=new Ft().compose(new L(t,e,n),new me().setFromEuler(new Je(r,s,o,"YXZ")),new L(a,a,a));return this.stack.push(this.top.clone().multiply(l)),this}pop(){return this.stack.pop(),this}add(t,e,n,s,r,o,a,l,c,h=0,p=0,d=0){let m=this.parts[t]??={p:[],n:[],c:[]},x=G1.compose(X1.set(s,r,o),Z1.setFromEuler(K1.set(p,h,d,"YXZ")),q1.set(a,l,c)).premultiply(this.top),g=J1[this.swap[e]??e],f=W1.getNormalMatrix(x),u=g.attributes.position.array,y=g.attributes.normal.array,M=Y1,{r:v,g:T,b:E}=$1(n),{p:_,n:b,c:I}=m;for(let A=0;A<u.length;A+=3)M.set(u[A],u[A+1],u[A+2]).applyMatrix4(x),_.push(M.x,M.y,M.z),M.set(y[A],y[A+1],y[A+2]).applyMatrix3(f).normalize(),b.push(M.x,M.y,M.z),I.push(v,T,E);return this}box(t,e,n,s,r,o,a,l,c,h,p){return this.add(t,"box",e,n,s,r,o,a,l,c,h,p)}bar(t,e,n,s,r,o="cyl6"){let a=new L(...n),l=new L(...s).sub(a),c=l.length(),h=new Je().setFromQuaternion(new me().setFromUnitVectors(new L(0,1,0),l.normalize()),"YXZ");return this.add(t,o,e,...n,r*2,c,r*2,h.y,h.x,h.z)}geometry(t){let e=this.parts[t];if(!e)return null;let n=new ge;return n.setAttribute("position",new ie(e.p,3)),n.setAttribute("normal",new ie(e.n,3)),n.setAttribute("color",new ie(e.c,3)),n}};function zn(i){let t=i>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+e()*(s-n),e.pick=n=>n[Math.floor(e()*n.length)],e}var Hd={orange:"#ff7a1a",cyan:"#19c3e6",lime:"#a6e22e",pink:"#ff4f9a"},Cl={A:{name:"\u96E8\u591C\u5199\u5B9E",outer:!0,team:Hd,pal:{walls:["#8d8375","#7a5546","#6f7674","#8a7a62","#5f666b","#75695f"],trim:"#a39a8b",shutter:"#3f5650",roof:"#4b4a49",concrete:"#77756f",asphalt:"#2c2e31",patch:"#1f2124",lane:"#b9b4a4",side:"#5d5d5b",curb:"#7c7a74",paving:"#6a655e",joint:"#3b3936",glass:"#10161c",lit:["#ffb765","#ffd092","#ff9a4a"],neon:["#ff5a3c","#39d5ff","#ffcf6b"],sign:["#ff5a3c","#ff5a3c","#ffd9a8","#ff5a3c","#ff5a3c"],lamp:"#ffb060",litRate:.13,metal:"#6d7274",dark:"#1d1f21",tank:"#5a4a3c",solar:"#1a2740",rust:"#6b3a22",awning:["#7d2f28","#2f5a5c","#8a6a2c"],white:"#b8b2a6",tyre:"#141416",tail:"#7a1510",cars:["#7b2a22","#8b8c8a","#2d4a5c","#a08a4c","#3b3d3f"],bus:"#a8792c",wood:"#5a4431",trunk:"#3a2d22",leaf:["#2f3d27","#3a4a2c","#28351f"],sand:["#8d7f63","#7c7058","#978a70"],crate:"#6d5a3a",barrier:["#8b8982","#b5562a"],rubble:["#8d8375","#6f6a62","#7a5546","#55524d"],water:"#1b2a30",vehicle:"#6b705f",vehicleDark:"#26292a",head:"#fff2d8",sensor:"#7dffb0",uniform:"#59604f",uniformDark:"#3a3f37",skinHuman:"#a87f63",skinDead:["#8f9a86","#a3a392","#7d8a7c","#98907f"],hair:"#5a5450",shirts:["#6b3d38","#48586a","#8b8574","#4b5a45","#7a6a4a","#38383e","#9a9488","#5d4660"],trousers:["#2b3140","#3a352f","#24262a","#4b463c"],eyes:"#ffd27a",boss:["#6d4a48","#7c5650","#5a3f42"],bossDark:"#1c1012",bone:"#b9ab8e",sac:"#ffb03a"}},B:{name:"\u684C\u9762\u6C99\u76D8",outer:!1,team:Hd,pal:{walls:["#ead9b5","#d98a66","#a9c0a4","#efc77e","#8fb3bd","#e3b2a0"],trim:"#f6efdf",shutter:"#3f8a80",roof:"#b9a48a",concrete:"#c9c0b0",asphalt:"#6b6a6c",patch:"#5e5d60",lane:"#f3e6b8",side:"#cfc3ae",curb:"#e6dcc9",paving:"#dcc6a0",joint:"#bda680",glass:"#4f7f93",lit:["#ffdf8f","#ffe9b0"],neon:["#e8503a","#2f9fb8","#f2b632"],sign:["#e8503a","#fff3da","#e8503a","#fff3da","#e8503a"],lamp:"#fff1c4",litRate:.05,metal:"#b7bdbd",dark:"#3d3a3b",tank:"#c0683c",solar:"#34507a",rust:"#a4552d",awning:["#d9432f","#2d8f8a","#e8a22c"],white:"#fbf6ea",tyre:"#38363a",tail:"#d23a2a",cars:["#d2412f","#f1ead9","#3c8fb0","#f0b93a","#6da86a"],bus:"#f2b22e",wood:"#a87646",trunk:"#8a5f3b",leaf:["#7fa64a","#94b956","#6a9440"],sand:["#dcc592","#cdb582","#e6d2a4"],crate:"#c79a58",barrier:["#ece6d8","#e8643a"],rubble:["#ead9b5","#c9c0b0","#d98a66","#b9a48a"],water:"#5fb7c4",vehicle:"#8a9a6a",vehicleDark:"#4a5040",head:"#fff6d6",sensor:"#7dffb0",uniform:"#7f8f5c",uniformDark:"#5d6b45",skinHuman:"#e0a883",skinDead:["#a3b795","#b5c3a3","#93a988","#c0c6a8"],hair:"#7a6f66",shirts:["#c4554a","#5a7fa6","#e3d6b8","#7a9a62","#d9a24a","#5a5762","#b98aa8","#6fa8a4"],trousers:["#4a5a7a","#6a5a48","#4a484e","#8a7a5c"],eyes:"#fff7d0",boss:["#a65a5c","#b96d68","#8f4c55"],bossDark:"#4a2028",bone:"#f3e4bd",sac:"#ffc23c"}},C:{name:"\u58A8\u7EBF\u6F2B\u753B",outer:!0,team:{orange:"#ff8a00",cyan:"#00c2e0",lime:"#b4e600",pink:"#ff3f8e"},pal:{walls:["#efe0c2","#d9694a","#6fa39c","#e9b44c","#3f6f78","#c9b79a"],trim:"#fbf1da",shutter:"#2f5a5c",roof:"#d6c4a0",concrete:"#d8cab0",asphalt:"#b7a78c",patch:"#a59579",lane:"#fff6df",side:"#e2d3b4",curb:"#fbf1da",paving:"#e9d9b8",joint:"#b9a582",glass:"#22304a",lit:["#ffd34d","#ffd34d"],neon:["#ff3b2f","#ffd34d","#ff3b2f"],sign:["#ff3b2f","#fff6df","#ff3b2f","#fff6df","#ff3b2f"],lamp:"#ffd34d",litRate:.1,metal:"#cfd2c4",dark:"#232338",tank:"#d9694a",solar:"#2c3f66",rust:"#d9694a",awning:["#ff3b2f","#2f7f86","#e9b44c"],white:"#fff6df",tyre:"#1b1b2c",tail:"#ff3b2f",cars:["#ff5a3c","#fff6df","#3f8f9c","#e9b44c","#8a8a9c"],bus:"#ffc233",wood:"#b07a4a",trunk:"#6a4632",leaf:["#5f8a5a","#76a066","#4a7450"],sand:["#e9d9a8","#dcc88f","#f3e6bd"],crate:"#d29a4a",barrier:["#fff6df","#ff5a3c"],rubble:["#efe0c2","#d8cab0","#d9694a","#c9b79a"],water:"#5fb3b8",vehicle:"#7f9a78",vehicleDark:"#2b3344",head:"#fff6df",sensor:"#00ffc8",uniform:"#8aa57c",uniformDark:"#4c6656",skinHuman:"#f0b48c",skinDead:["#c6e3a8","#d3e8b4","#b4d79a"],hair:"#4a4a66",shirts:["#8f7fc0","#6f8fc4","#b86f9a","#7f86b8","#c98a7a","#6c6a9c","#8fb0c4"],trousers:["#4a4a78","#565690","#3f4a70"],eyes:"#fffbe0",boss:["#a8325a","#c03f62","#8a2a52"],bossDark:"#2a0f26",bone:"#fff0c4",sac:"#ffd000"}}};function oo(i,t,e,n,s,r,o){i.push(e,0,n,s),i.add("metal","cyl6",t.dark,0,0,0,.5,.5,.5),i.add("metal","cyl6",t.dark,0,0,0,.17,7.2,.17),i.bar("metal",t.dark,[0,7.1,0],[0,7.5,2.1],.07),i.box("metal",t.dark,0,7.42,2.3,.42,.16,1),i.box(r?"glow":"glass",r?t.lamp:t.glass,0,7.34,2.3,.32,.09,.8),i.pop(),r&&o.push([e+Math.sin(s)*2.3,7.3,n+Math.cos(s)*2.3])}function Vd(){let e=new Uint8Array(1769472),n=a=>{let l=new Float32Array(a*a*a),c=1234+a;for(let h=0;h<l.length;h++)c=Math.imul(c,1664525)+1013904223>>>0,l[h]=c/4294967296;return l},s=[16,32,64].map(a=>{let l=n(a),c=new Int32Array(96),h=new Int32Array(96),p=new Float32Array(96);for(let d=0;d<96;d++){let m=d/96*a,x=Math.floor(m),g=m-x;c[d]=x%a,h[d]=(x+1)%a,p[d]=g*g*(3-2*g)}return(d,m,x)=>{let g=c[d],f=h[d],u=c[m]*a,y=h[m]*a,M=c[x]*a*a,v=h[x]*a*a,T=p[d],E=p[m],_=p[x],b=(I,A,R)=>I+(A-I)*R;return b(b(b(l[g+u+M],l[f+u+M],T),b(l[g+y+M],l[f+y+M],T),E),b(b(l[g+u+v],l[f+u+v],T),b(l[g+y+v],l[f+y+v],T),E),_)}}),r=0;for(let a=0;a<96;a++)for(let l=0;l<96;l++)for(let c=0;c<96;c++){let h=s[0](c,l,a);e[r++]=255*(h*.5+s[1](c,l,a)*.28+s[2](c,l,a)*.18+.02),e[r++]=255*h}let o=new Ci(e,96,96,96);return o.format=Kn,o.wrapS=o.wrapT=o.wrapR=Ds,o.magFilter=Ue,o.minFilter=On,o.generateMipmaps=!0,o.unpackAlignment=1,o.needsUpdate=!0,o}var ki=`
uniform sampler3D tN3;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float fbm(vec3 p){return texture(tN3,p/16.).r;}
float vn(vec3 p){return texture(tN3,p/16.).g;}`,kn={min:[-60,0,-60],size:[160,14,120],cell:1};function Gd(i){let[t,e,n]=kn.size.map(u=>Math.round(u/kn.cell)),s=new Uint16Array(t*e*n*4),r=new Uint8Array(t*e*n*4),o=Bs.toHalfFloat,a=(u,y,M)=>{let v=Math.min(1,Math.max(0,(M-u)/(y-u)));return v*v*(3-2*v)},l=i.map(u=>{let y=new ct(u.c),M=u.to&&new L(...u.to).sub(new L(...u.p)).normalize();return{...u,rgb:[y.r*u.k,y.g*u.k,y.b*u.k],d:M,c0:Math.cos(u.ang??0),c1:Math.cos((u.ang??0)*(1-(u.pen??0)))}}),c=kn.cell,[h,p,d]=kn.min,m=new Float32Array(t*e*n*7),x=(u,y)=>Math.max(0,Math.floor((u-y)/c)),g=(u,y,M)=>Math.min(M-1,Math.floor((u-y)/c));for(let u of l){let y=Math.min(u.r,Math.sqrt(u.k/.02));for(let M=x(u.p[2]-y,d);M<=g(u.p[2]+y,d,n);M++)for(let v=x(u.p[1]-y,p);v<=g(u.p[1]+y,p,e);v++)for(let T=x(u.p[0]-y,h);T<=g(u.p[0]+y,h,t);T++){let E=u.p[0]-(h+(T+.5)*c),_=u.p[1]-(p+(v+.5)*c),b=u.p[2]-(d+(M+.5)*c),I=E*E+_*_+b*b;if(I>y*y)continue;let A=Math.sqrt(I)||1,R=Math.pow(1-Math.pow(A/u.r,4),2)/Math.max(I,2)-.02/u.k;if(u.d&&(R*=a(u.c0,u.c1,-(E*u.d.x+_*u.d.y+b*u.d.z)/A)),R<=0)continue;let D=(M*e*t+v*t+T)*7,O=R*u.k;m[D]+=u.rgb[0]*R,m[D+1]+=u.rgb[1]*R,m[D+2]+=u.rgb[2]*R,m[D+3]+=E/A*O,m[D+4]+=_/A*O,m[D+5]+=b/A*O,m[D+6]+=O}}for(let u=0,y=0;u<s.length;u+=4,y+=7){let M=m[y+6]||1;for(let v=0;v<3;v++)s[u+v]=o(m[y+v]),r[u+v]=127.5+127.5*m[y+3+v]/M;s[u+3]=o(1)}let f=(u,y)=>{let M=new Ci(u,t,e,n);return M.type=y,M.format=on,M.minFilter=M.magFilter=Ue,M.needsUpdate=!0,M};return{tVC:{value:f(s,we)},tVD:{value:f(r,qe)}}}var Pl="uniform sampler3D tVC,tVD;",Wd=i=>`{
  vec3 vq=(vWP+normalize(vWN)*.4-vec3(${kn.min.map(t=>t.toFixed(1)).join()}))/vec3(${kn.size.map(t=>t.toFixed(1)).join()});
  if(all(greaterThan(vq.xz,vec2(0.)))&&all(lessThan(vq.xz,vec2(1.)))){
    vec3 vc=texture(tVC,vq).rgb*(1.-smoothstep(.85,1.1,vq.y)),vd=texture(tVD,vq).xyz*2.-1.,wn=normalize(vWN);
    reflectedLight.directDiffuse+=diffuseColor.rgb*vc*RECIPROCAL_PI*max(dot(wn,vd)*.85+.15,0.);
    ${i?"vec3 hv=normalize(normalize(cameraPosition-vWP)+normalize(vd+.0001));float gl=1.-roughnessFactor;reflectedLight.directSpecular+=vc*pow(max(dot(wn,hv),0.),mix(6.,90.,gl))*gl*gl*.22;":""}
  }}`;function Xd(i,t,e="if(abs(w.z)>7.)discard;"){let n=new Xs;n.setAttribute("position",new ie([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),n.setIndex([0,2,1,0,3,2]),n.setAttribute("ip",new Ii(new Float32Array(i.flatMap(r=>r.p)),3)),n.setAttribute("ic",new Ii(new Float32Array(i.flatMap(r=>new ct(r.c).multiplyScalar(r.k).toArray())),3)),n.setAttribute("is",new Ii(new Float32Array(i.flatMap(r=>[r.w,r.l])),2)),n.instanceCount=i.length;let s=new Fe(n,new de({transparent:!0,depthWrite:!1,side:Ie,blending:Fn,uniforms:{tN3:{value:t}},vertexShader:"attribute vec3 ip,ic;attribute vec2 is;varying vec2 q;varying vec3 c,w;void main(){vec2 C=cameraPosition.xz,P=mix(C,ip.xz,cameraPosition.y/(cameraPosition.y+ip.y)),d=normalize(P-C),s=vec2(-d.y,d.x);P+=s*position.x*is.x+d*position.z*is.y;q=position.xz;c=ic;w=vec3(P.x,.035,P.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec2 q;varying vec3 c,w;${ki}
      void main(){${e}float pud=1.-smoothstep(.36,.6,fbm(w*vec3(.33,1.,.33)+20.));float wob=(vn(w*4.)-.5)*.5;float f=exp(-pow(abs(q.x+wob)*2.2,2.))*pow(max(1.-abs(q.y),0.),1.6);gl_FragColor=vec4(c*f*mix(.25,1.,pud)*(.6+.8*vn(w*6.)),1.);}`}));return s.frustumCulled=!1,s.layers.set(1),s}var tr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},j1=new Qi(-1,1,1,-1,0,1),Sh=class extends ge{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}},Q1=new Sh,er=class{constructor(t){this._mesh=new Fe(Q1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,j1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var nr=class extends Hn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof de?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=as.clone(t.uniforms),this.material=new de({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new er(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ao=class extends Hn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Il=class extends Hn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Dl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new wt);this._width=n.width,this._height=n.height,e=new Te(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:we}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nr(tr),this.copyPass.material.blending=gi,this.timer=new Xr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ao!==void 0&&(o instanceof ao?n=!0:o instanceof Il&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ll=class extends Hn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ct}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var qd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ct(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ir=class i extends Hn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new ct(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Te(r,o,{type:we,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new Te(r,o,{type:we,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new Te(r,o,{type:we,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=qd;this.highPassUniforms=as.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new de({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new wt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=as.clone(tr.uniforms),this.blendMaterial=new de({uniforms:this.copyUniforms,vertexShader:tr.vertexShader,fragmentShader:tr.fragmentShader,premultipliedAlpha:!0,blending:Fn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ct,this._oldClearAlpha=1,this._basic=new je,this._fsQuad=new er(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new wt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new de({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new de({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ir.BlurDirectionX=new wt(1,0);ir.BlurDirectionY=new wt(0,1);var Hi=Vd(),lo={};function $d(i,{color:t="",rough:e="",emit:n=""}){return i.onBeforeCompile=s=>{s.uniforms.tN3={value:Hi},Object.assign(s.uniforms,lo),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+Pl+ki).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+e).replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Wd(i.isMeshStandardMaterial))},i.customProgramCacheKey=()=>t+e+n,i}var cn=(i,t)=>$d(new mi({vertexColors:!0,...i}),t),Jd=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,Yd=i=>Jd+`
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
  }`,Zd=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,Kd="roughnessFactor*=.55+.6*fbm(vWP*1.3);",sr={wall:cn({roughness:.92},{color:Jd}),facade:cn({roughness:.9},{color:Yd(.15),emit:"totalEmissiveRadiance+=fEm;"}),facadeDark:cn({roughness:.9},{color:Yd(0),emit:"totalEmissiveRadiance+=fEm;"}),ground:cn({roughness:.62},{color:"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));",rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));"}),metal:cn({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:Kd}),soft:cn({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:Kd}),leaf:cn({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"}),tower:cn({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"}),cloth:cn({roughness:.7,side:Ie},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"}),glass:cn({roughness:.12,metalness:.3},{}),flesh:cn({roughness:.38},{color:"float n=fbm(vWP*1.6);diffuseColor.rgb*=mix(.35,1.45,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.03,.03),smoothstep(.55,.7,fbm(vWP*2.7+9.))*.6);"}),water:cn({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)));"}),uMetal:cn({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:Zd(".26")}),uSoft:cn({roughness:.75},{color:"diffuseColor.rgb*=mix(.7,1.15,fbm(vWP*3.));",emit:Zd(".13")}),horde:$d(new Li({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"}),glow:new je({vertexColors:!0,color:new ct(1.7,1.7,1.7)}),ring:new je({vertexColors:!0,color:new ct(.9,.9,.9)}),eyes:new je({color:new ct(3,3,3)})};function jd(i,t,e){for(let n of Object.keys(t.parts)){let s=new Fe(t.geometry(n),n==="glowp"?sr.ring:n==="glow"?sr.glow:e?n==="metal"?sr.uMetal:sr.uSoft:sr[n]??sr.soft);s.castShadow=!n.startsWith("glow")&&n!=="ground"&&n!=="water",s.receiveShadow=!0,i.add(s)}}var hw=zn(42),ty=i=>{let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=zn(i);for(let s=0;s<46;s++){let r=n()*6.28,o=Math.pow(n(),.7)*34,a=64+Math.cos(r)*o,l=64+Math.sin(r)*o,c=n.range(9,27),h=e.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,"rgba(255,255,255,.16)"),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.fillRect(0,0,128,128)}return new Ir(t)},uw=[1,2,3,4].map(ty),fw=["#fff0c0","#ffc05a","#ff7a22","#c23a10"].map(i=>new ct(i).multiplyScalar(1.6));function Qd(i,t,e,n,s,r){let o=new L(...t),a=new L(...e).sub(o),l=a.length(),c=new Sn(.12,s,l,128,1,!0).translate(0,-l/2,0),h=new Fe(c,new de({transparent:!0,depthWrite:!1,blending:Fn,side:Ie,uniforms:{c:{value:new ct(n).multiplyScalar(r)},L:{value:l}},vertexShader:"varying float t;varying vec3 n,v;uniform float L;void main(){t=-position.y/L;vec4 q=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}",fragmentShader:"varying float t;varying vec3 n,v;uniform vec3 c;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.3)*smoothstep(0.,.03,t),1.);}"}));h.position.copy(o),h.quaternion.setFromUnitVectors(new L(0,-1,0),a.normalize()),h.layers.set(1),h.frustumCulled=!1,i.add(h)}function wh(i,[t,e,n,s,r],o,a,l){let c=new Float32Array(o*6),h=zn(3);for(let m=0;m<o;m++){let x=h.range(t,e),g=h.range(0,n),f=h.range(s,r),u=a*h.range(.5,1.3);c.set([x,g,f,x+u*.16,g+u,f],m*6)}let p=new ge;p.setAttribute("position",new Ge(c,3));let d=new Cr(p,new Vs({color:"#8fa9c4",transparent:!0,opacity:l,blending:Fn,depthWrite:!1}));d.layers.set(1),i.add(d)}function tp(i){let t=new wl({antialias:!1,powerPreference:"high-performance"}),e=Math.min(devicePixelRatio,2),n=innerWidth,s=innerHeight;t.setPixelRatio(e),t.setSize(n,s),t.shadowMap.enabled=!0,t.shadowMap.type=ts,document.body.prepend(t.domElement);let r=new Er,o=new nn(i.fov,n/s,i.near??1,i.far??1400);i.up&&o.up.set(...i.up),o.position.set(...i.pos),o.lookAt(...i.look),o.layers.enable(1);let a=new Dl(t,new Te(n*e,s*e,{type:we,samples:2}));a.setPixelRatio(e),a.setSize(n,s),a.addPass(new Ll(r,o));let l=new ir(new wt(n,s),.2,.6,1.15),c=l.setSize.bind(l);return l.setSize=(h,p)=>c(h/2,p/2),a.addPass(l),a.addPass(new nr(new de({uniforms:{tDiffuse:{value:null},ex:{value:i.exposure??1.25},vg:{value:i.vignette??.85}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float ex,vg;varying vec2 vUv;float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 q=vUv-.5;vec3 c=texture2D(tDiffuse,vUv).rgb*ex;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,.92);c+=vec3(-.004,.002,.012)*(1.-l);c*=1.-dot(q,q)*vg;c=clamp(c,0.,1.);
      c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(hash(vUv*991.)-.5)*.022;gl_FragColor=vec4(c,1.);}`}))),{renderer:t,scene:r,camera:o,composer:a}}var du={};Sm(du,{SQUAD:()=>us,TEAM:()=>jn,anvil:()=>ou,barricade:()=>hu,bend:()=>ps,boss:()=>rb,brute:()=>nb,drone:()=>eb,owl:()=>cu,rain:()=>au,relay:()=>uu,respawnMark:()=>fu,spitter:()=>ib,tickModels:()=>su,wick:()=>lu});var ey=i=>{try{return localStorage.getItem(i)}catch{return null}},Ul=(()=>{if(typeof document>"u"||!document.getElementById("start"))return!1;let i=new URLSearchParams(location.search).get("time");return(i==="day"||i==="night"?i:ey("ls.time"))==="day"})(),Nl=new L(-.7,.574,.424).normalize(),mw=[-Nl.x/Nl.y,-Nl.z/Nl.y],ny={bg:"#a99474",haze:"#a99474",sky:"#a4b6da",soil:"#94775a",hemi:1.42,sun:"#ffdcb0",sunK:5.3,ex:.9,fogK:.0015,sat:.9,won:{haze:"#dcb67c",sun:"#ffc582",sunK:6.6,ex:1,fogK:.001,sat:1.06},lost:{haze:"#85694a",sunK:1,hemi:.95,ex:.97,fogK:.0028}},gw={...Cl.A.pal,walls:["#d3bf9c","#c2a072","#b98a55","#a8694a","#cbb89a","#bf9c7c"],plaster:["#d9cdb6","#cbb48e","#bd9a68","#a8694a","#c7a58b","#d6c8ac","#9fa08c","#b4845c","#b9836a","#cfc0a2"],trim:"#cbbb9d",roof:"#b7a381",roofs:["#b5a384","#c6b698","#9c9284","#a87f5f","#8c867d","#b89a72","#a5967f","#7f766c"],concrete:"#a39782",shutter:"#2f7268",asphalt:"#6f675d",lane:"#efe6cf",side:"#b7a585",curb:"#c9bb9e",paving:"#c0ab88",metal:"#9a9b92",dark:"#3a352f",tank:"#46606c",tanks:["#d9d2c0","#2b2d2d","#3f6679","#c9c0aa","#8a4b33"],solar:"#22314a",rust:"#7a4426",neon:["#a8402c","#2f6f78","#c08a34"],sign:["#a8402c"],lamp:"#cfc6b0",awning:["#b23b2c","#2f648c","#3f7a4c"],white:"#e8dec8",cars:["#d6cbb4","#8e3527","#4d7078","#b08a45","#77766c","#c9bda4"],trunk:"#7d6244",leaf:["#4f6b34","#5d773a","#456030"],wood:"#8a6840",crate:"#a27a48",sand:["#c0a677","#b39a6d","#cbb287"],barrier:["#b8ab94","#b5562a"],water:"#7f9d90",cloth:["#b23b2c","#2f648c","#c9963a","#e8dec8","#3f7a4c","#8d4f6a","#d08a5a"]};var Eh=(i,t,e)=>{let n=new qn(new Uint8Array([i,t,e,255]),1,1);return n.needsUpdate=!0,n},ep={tDust:{value:Eh(0,0,0)},tGround:{value:Eh(0,0,0)},tStain:{value:Eh(0,0,0)},tSh:{value:null},uShM:{value:new Ft},uShK:{value:0},uHaze:{value:new ct(ny.haze)},uPall:{value:new ct(.128,.081,.044)},uDBox:{value:new se(-264,-264,1/528,1/528)}},iy=800,Th=`uniform vec4 uBeam;uniform vec2 uBeamK,uTw;
float ray(vec2 d,vec2 q){float al=dot(d,q);if(al<=0.)return 0.;float ac=(q.x*d.y-q.y*d.x)/(4.+al*.155);return exp(-2.2*ac*ac)*smoothstep(8.,46.,al)*(1.-smoothstep(150.,262.,al));}
float beamAt(vec2 p){vec2 q=p-uTw;return uBeamK.x*ray(uBeam.xy,q)+uBeamK.y*ray(uBeam.zw,q);}`,np=`${Th}
uniform sampler2D tDyn,tDynD,tDust;uniform vec4 uDB,uDBox;uniform float uClk,uShK;uniform mat4 uShM;uniform sampler2DShadow tSh;uniform vec3 uHaze,uPall;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,ip=`
  vec2 dzW=texture(tN3,vec3(vWP.xz*.0047+uClk*vec2(.0016,-.001),uClk*.003)).rg-.5;
  float dz=texture(tDust,(vWP.xz+dzW*vec2(34.,22.)-uDBox.xy)*uDBox.zw).r,dh=dz*exp(-max(vWP.y-16.,0.)*.045); // dh: tall things (the lighthouse) rise out of it into the sun
`,sp="diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15)))*vec3(1.05,.9,.72),dh*.72);",rp=i=>`{
  vec3 wn=normalize(vWN);float sh=1.;
  if(uShK>0.){vec4 sc=uShM*vec4(vWP+wn*.10,1.);vec2 e=min(sc.xy,1.-sc.xy);float ed=min(e.x,e.y);
    if(ed>0.&&sc.z<1.){vec2 t=1./vec2(textureSize(tSh,0));float s=texture(tSh,vec3(sc.xy+t*vec2(-.5,-.9),sc.z))+texture(tSh,vec3(sc.xy+t*vec2(.9,-.5),sc.z))+texture(tSh,vec3(sc.xy+t*vec2(.5,.9),sc.z))+texture(tSh,vec3(sc.xy+t*vec2(-.9,.5),sc.z));sh=mix(1.,s*.25,smoothstep(0.,.04,ed)*uShK);}}
  float sk=sh*(1.-.9*dh);reflectedLight.directDiffuse*=sk;reflectedLight.directSpecular*=sk;
  reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.98,.74,.50),dz)*${i};
  vec2 dq=(vWP.xz-uDB.xy)*uDB.zw;vec3 dc=texture(tDyn,dq).rgb;
  if(dc.r+dc.g>.02){
    vec4 dd=texture(tDynD,dq);dc*=.26*exp(-max(vWP.y-5.,0.)*.09);vec3 ld=normalize(dd.xyz+vec3(0.,.0005-dd.w*max(vWP.y-2.,0.)*.06,0.));
    reflectedLight.directDiffuse+=diffuseColor.rgb*dc*RECIPROCAL_PI*max(dot(wn,ld)*.85+.15,0.);
  }
  if(uBeamK.x+uBeamK.y>.001){
    vec2 bq=vWP.xz-uTw;float bk=beamAt(vWP.xz);if(bk>.001)reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.93,.74)*bk*mix(.30,.62,dz)*max(dot(wn,normalize(vec3(-bq.x,38.-vWP.y,-bq.y)))*.8+.2,0.);
  }}`,op=i=>`{
  float b=texture(tN3,vec3(vWP.xz*.0031+uClk*vec2(.0042,-.0026),uClk*.004)).r;
  float k=dz*${[".66",".40",".27"][+i]}*(.45+.95*smoothstep(.36,.62,b))*exp(-max(vWP.y-3.,0.)*.018);
  outgoingLight=mix(outgoingLight,uPall*(.55+.95*b),min(k,.86));
  outgoingLight=mix(outgoingLight,uHaze,smoothstep(14.,190.,outside(vWP.xz))*.86);}`,sy=`vec3 tl(vec2 p,float s,float o){return vec3(p.x*s,dot(p,vec2(.371,.233))*s+o,p.y*s);}
`,ry=`{vec4 bl=texture(tStain,(P-uDBox.xy)*uDBox.zw);if(bl.r+bl.a>.012){float q=fbm(tl(P,1.9,3.)),e=fbm(tl(P,.52,9.)),pool=smoothstep(.36,.60,bl.a+(q-.5)*.62),old=smoothstep(.06,.62,bl.r+(e-.5)*.55)*(.42+.58*smoothstep(.36,.60,q))*smoothstep(.02,.10,bl.r);
  vec3 dry=mix(vec3(.150,.052,.032),vec3(.105,.026,.017),pool),wet=vec3(.135,.012,.010);diffuseColor.rgb=mix(diffuseColor.rgb,mix(dry,wet,bl.g*pool)*(.65+.7*q),max(pool*.90,old*.76));}}`,oy=`vec2 P=vWP.xz;float n=fbm(tl(P,.5,0.)),m=fbm(tl(P,.085,7.)),big=vn(tl(P,.021,3.)),fine=vn(tl(P,5.5,1.));vec4 gm=texture(tGround,P/${iy.toFixed(1)}+.5);float ao=smoothstep(.02,.55,gm.r);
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
  diffuseColor.rgb*=1.-.52*ao;${ry}`,ap=`float side=step(.5,1.-abs(normalize(vWN).y));float n=fbm(vWP*.83),m=fbm(vWP*.17+3.);
  if(side>.5){
    float st=fbm(vec3(vWP.x*2.3,vWP.y*.13,vWP.z*2.3));diffuseColor.rgb*=mix(.80,1.14,n)*mix(.86,1.12,m)*(smoothstep(.22,.55,st)*.30+.72);
    float ft=1.-smoothstep(0.,2.6,vWP.y+(n-.5)*2.4);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.60,.50,.40),ft*.8);
    float pf=fbm(vWP*.41+11.)+.05*fbm(vWP*2.7);float pl=smoothstep(.695,.705,pf),rim=smoothstep(.675,.695,pf)*(1.-pl);
    vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.4,vWP.y*5.5);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);float br=step(bf.x,.45)*step(bf.y,.40);
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.25*rim),vec3(.30,.185,.120)*(.65+.6*h31(vec3(floor(bu),1.)))*(.55+.45*br),pl);
  }`,ay=ap+`else{
    vec2 P=vWP.xz;float a=fbm(tl(P,.36,2.)),b=fbm(tl(P,.11,9.)),c=vn(tl(P,3.6,4.));
    diffuseColor.rgb*=mix(.66,1.20,a)*(.86+.24*c);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.34,.23),smoothstep(.50,.66,b)*.45);
    vec2 g=P/2.45,cc=floor(g),ff=abs(fract(g)-.5),w=fwidth(g);diffuseColor.rgb*=.90+.17*h31(vec3(cc,7.));diffuseColor.rgb*=1.-.30*max(smoothstep(.478-w.x,.49,ff.x),smoothstep(.478-w.y,.49,ff.y))*smoothstep(.36,.6,a)*(1.-smoothstep(.12,.4,max(w.x,w.y)));
    diffuseColor.rgb*=1.-.42*smoothstep(.56,.70,fbm(tl(P,.27,41.)));
  }`,ly=ap+`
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
  }`,cy="float up=smoothstep(.35,.9,normalize(vWN).y);",lp={wall:{color:ay},facade:{color:ly},ground:{color:oy},metal:{color:cy+"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.72,1.18,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.085,.035),smoothstep(.60,.72,fbm(vWP*2.6+4.))*.65);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.35,.22),up*smoothstep(.40,.66,fbm(vWP*.7+9.))*.42);",rough:"roughnessFactor*=.8+.5*fbm(vWP*1.3);"},soft:{color:"diffuseColor.rgb*=mix(.70,1.22,fbm(vWP*3.));"},leaf:{color:"diffuseColor.rgb*=mix(.55,1.35,fbm(vWP*2.4));"},tower:{color:"diffuseColor.rgb*=mix(.80,1.08,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));float tp=smoothstep(.61,.63,fbm(vWP*.8+4.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),tp*.6);"},cloth:{color:"float cn=fbm(vWP*2.1);diffuseColor.rgb*=mix(.74,1.16,cn);if(dz>.3&&fbm(vWP*1.25+4.)>.86-dz*.34)discard;"},glass:{},water:{color:"diffuseColor.rgb*=.7+.6*fbm(vWP*vec3(.35,1.,1.1)+vec3(uClk*.05,0.,uClk*.02));"},uMetal:{color:"diffuseColor.rgb*=mix(.8,1.12,fbm(vWP*2.2));"},horde:{color:"diffuseColor.rgb*=mix(.62,1.2,fbm(vWP*4.))*mix(.42,1.,smoothstep(0.,1.4,vWP.y));"},glow:{emit:"totalEmissiveRadiance+=diffuseColor.rgb*(vWP.y>30.?1.2:.05);"}},cp=`
uniform sampler2D tGround,tStain;
`+sy;var fp=Ul?{time:"day",sprayColor:[.56,.44,.29],dustColor:[.56,.44,.29],smokeColor:[.13,.11,.095]}:{time:"night",sprayColor:[.3,.36,.44],dustColor:[.1,.085,.07],smokeColor:[.03,.034,.042]},co=(i,t,e)=>{let n=new qn(new Uint8Array([i,t,e,255]),1,1);return n.needsUpdate=!0,n},dp=64;var hy=new Uint8Array(dp*4).fill(127),pp=new qn(hy,dp,1);pp.needsUpdate=!0;var Rh={uClk:{value:0},tCirc:{value:pp},tLamp:{value:co(127,127,0)},uLB:{value:new se(0,0,1,1)},uDay:{value:0},uBeam:{value:new se(0,1,0,-1)},uBeamK:{value:new wt(0,0)},uTw:{value:new wt(2,0)},tDyn:{value:co(0,0,0)},tDynD:{value:co(0,0,0)},uDB:{value:new se(0,0,1,1)},uXr:{value:new se(0,0,50,0)},tWalk:{value:co(0,0,0)},tBlood:{value:co(0,0,0)}},uy=`${Th}
uniform sampler2D tLamp,tDyn,tDynD,tBlood;uniform vec4 uLB,uDB;uniform float uDay,uClk;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,fy=(i,t)=>`{
  vec3 wn=normalize(vWN);vec2 pw=texture(tLamp,(vWP.xz-uLB.xy)*uLB.zw).rg*2.;float amb=mix(mix(${t?".34,1.":".62,1.55"},min(pw.g,1.)),1.,uDay);
  amb*=1.-.68*smoothstep(0.,45.,outside(vWP.xz))*(1.-uDay);
  reflectedLight.directDiffuse*=amb;reflectedLight.indirectDiffuse*=amb;reflectedLight.directSpecular*=amb;
  vec3 eye=normalize(cameraPosition-vWP);
  vec3 vq=(vWP+wn*.4-vec3(${kn.min.map(e=>e.toFixed(1)).join()}))/vec3(${kn.size.map(e=>e.toFixed(1)).join()});
  if(all(greaterThan(vq.xz,vec2(0.)))&&all(lessThan(vq.xz,vec2(1.)))){
    vec3 vc=texture(tVC,vq).rgb*(1.-smoothstep(.85,1.1,vq.y))*pw.r,vd=texture(tVD,vq).xyz*2.-1.;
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
  }}`,Ch=`
uniform vec4 uXr;uniform sampler2D tWalk;`,Ah=(i="1.6",t="uXr.z")=>`if(uXr.w>0.&&vWP.y>${i}){vec3 xr=vWP-cameraPosition;vec2 xg=vWP.xz+xr.xz*((.8-vWP.y)/xr.y);float xm=distance(vWP.xz,uTw)<11.?15.:${t},xk=texture2D(tWalk,xg/640.+.5).r*(1.-smoothstep(xm*.72,xm,distance(xg,uXr.xy)))*uXr.w;
  float xn=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(xk>.46+xn*.03)discard;}`,Ph={true:Ah(),high:Ah("9."),near:Ah("1.6","12.")};var mp=`
attribute float aZ;uniform sampler2D tCirc;varying float vPow;`,gp=`
vPow=texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.;`;function Ih(i,{color:t="",rough:e="",emit:n=""},{xray:s=!1,power:r=!1,dusk:o=!0,thin:a=!1}={}){return Ul?py(i,{color:t,rough:e,emit:n},{xray:s,thin:a}):(i.onBeforeCompile=l=>{l.uniforms.tN3={value:Hi},Object.assign(l.uniforms,lo,Rh),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?mp:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`+(r?gp:"")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?"varying float vPow;":"")+Pl+uy+ki+(s?Ch:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?Ph[s]:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+e).replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <opaque_fragment>",(o?`outgoingLight=mix(outgoingLight,vec3(.0035,.0062,.011),smoothstep(35.,165.,outside(vWP.xz))*.96*(1.-uDay));
`:"")+"#include <opaque_fragment>").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+fy(i.isMeshStandardMaterial,!o))},i.customProgramCacheKey=()=>"game"+t+e+n+s+r+o,i)}var dy=/tGround|tl\(/;function py(i,{color:t,rough:e,emit:n},{xray:s,thin:r}){return i.onBeforeCompile=o=>{o.uniforms.tN3={value:Hi},Object.assign(o.uniforms,Rh,ep),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+np+ki+(dy.test(t)?cp:"")+(s?Ch:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?Ph[s]:"")+ip).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+e).replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+sp+n).replace("#include <opaque_fragment>",op(r)+`
#include <opaque_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+rp(r===2?"1.45":"1."))},i.customProgramCacheKey=()=>"day"+t+e+n+s+r,i}var ho={xray:!0},Fl={xray:"high"},Me=(i,t,e)=>Ih(new mi({vertexColors:!0,...i}),t,e),xp=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,my=i=>xp+`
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
  }`,gy=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,hp="roughnessFactor*=.55+.6*fbm(vWP*1.3);",xy=(i,t)=>{let e=new je({vertexColors:!0});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,Rh),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`+mp).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`+gp),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying float vPow;uniform vec2 uTw;`+Ch).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+Ph.high).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=max(vPow*${i.toFixed(2)},.03);`)},e.customProgramCacheKey=()=>"gameglow"+i,e},_y="vec4 bl=texture(tBlood,(vWP.xz-uLB.xy)*uLB.zw);float bk=0.;",vy=`if(bl.r+bl.a>.012){vec2 bp=vWP.xz;float q=fbm(vec3(bp.x*1.9,dot(bp,vec2(.70,.44))+3.,bp.y*1.9))*.62+fbm(vec3(bp.x*6.1,dot(bp,vec2(2.26,1.42)),bp.y*6.1))*.38,e=fbm(vec3(bp.x*.52,dot(bp,vec2(.19,.12))+9.,bp.y*.52));
  float s=bl.a+(q-.5)*1.05,pool=smoothstep(.30,.62,s),deep=smoothstep(.52,1.02,s),old=smoothstep(.04,.62,bl.r+(e-.5)*.55)*(.30+.70*smoothstep(.36,.62,q))*smoothstep(.02,.10,bl.r);
  vec3 film=diffuseColor.rgb*vec3(.52,.058,.052)+vec3(.010,.0,.0);bk=max(pool,old*.82);diffuseColor.rgb=mix(diffuseColor.rgb,mix(film,vec3(.050,.0032,.0036),max(deep*.92,old*.45)),bk);}`,yy=()=>({wall:Me({roughness:.92},{color:xp},ho),facade:Me({roughness:.9},{color:my(.15),emit:"totalEmissiveRadiance+=fEm*vPow;"},{xray:!0,power:!0}),ground:Me({roughness:.62},{color:_y+"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));"+vy,rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));roughnessFactor=mix(roughnessFactor,mix(.42,.20,bl.g),bk);"}),metal:Me({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:hp},Fl),soft:Me({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:hp}),leaf:Me({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"},{xray:"near"}),tower:Me({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=vPow*diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"},{xray:!0,power:!0}),cloth:Me({roughness:.7,side:Ie},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"},ho),glass:Me({roughness:.12,metalness:.3},{}),water:Me({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4)+vec3(uClk*.12,0.,uClk*.05));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)+vec3(0.,uClk*.5,uClk*.16)));"}),uMetal:Me({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:gy(".26")}),horde:Ih(new Li({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"},{dusk:!1}),glow:xy(1.7),eyes:new je({color:new ct(3,3,3)})}),up={side:Ie},xn=lp,by=()=>({wall:Me({roughness:.95},xn.wall,ho),facade:Me({roughness:.92},xn.facade,ho),ground:Me({roughness:.97},xn.ground),metal:Me({roughness:.6,metalness:.15},xn.metal,Fl),soft:Me({roughness:.88},xn.soft),leaf:Me({roughness:.75,...up},xn.leaf,{xray:"near"}),tower:Me({roughness:.85},xn.tower,ho),cloth:Me({roughness:.85,...up},xn.cloth,Fl),glass:Me({roughness:.18,metalness:.3},xn.glass),water:Me({roughness:.3,metalness:.1},xn.water),uMetal:Me({roughness:.55,metalness:.1},xn.uMetal,{thin:2}),horde:Ih(new Li({vertexColors:!0}),xn.horde,{thin:1}),glow:Me({roughness:.6},xn.glow,Fl),eyes:new je({color:"#000000"})}),uo=Ul?by():yy();var My={role:{name:"\u804C\u8D23\u8272\uFF08\u8C01\u4E5F\u4E0D\u8BB8\u632A\u7528\uFF0C\u89C1 ls-art-style\uFF09",of:{me:["#ff7a1a","\u81EA\u5DF1"],mate:["#19c3e6","\u540C\u5173\u53E3\u7684\u961F\u53CB"],other:["#d9dde0","\u5176\u4ED6\u961F\u53CB"],acid:["#6cff10","\u55B7\u5410\u8005\u7684\u5149\u3002\u5168\u6E38\u620F\u53EA\u6709\u5B83\u662F\u7EFF\u7684"],acidCore:["#78ff12","\u55B7\u5410\u8005\u56CA\u4F53\u91CC\u9762\u7684\u5149"],furnace:["#ff5a14","Boss \u80F8\u53E3\u7684\u7089\u706B"]}},light:{name:"\u706F\u548C\u706B",of:{headlight:["#ffe2b0","\u8F66\u706F\u3001\u63A2\u7167\u706F\u706F\u9762"],lantern:["#ff9836","\u706F\u82AF\u80CC\u4E0A\u7684\u63D0\u706F"],tailRed:["#ff2a16","\u5C3E\u706F"],warnAmber:["#ffa11f","\u8B66\u793A\u706F"],searchlight:["#fff0d0","\u6E38\u96BC\u673A\u8179\u63A2\u7167\u706F"],droneLamp:["#ffe9c8","\u5C0F\u961F\u65E0\u4EBA\u673A\u7684\u7167\u660E\u706F"],navRed:["#ff2414","\u5DE6\u7FFC\u5C16\u822A\u706F"],navWhite:["#eaf2ff","\u53F3\u7FFC\u5C16\u822A\u706F"],flood:["#e4eeff","\u8DEF\u969C\u6CDB\u5149\u706F"],relayLit:["#ff8f24","\u914D\u7535\u7BB1\uFF1A\u4EAE\u7740"],relayOut:["#ff2a14","\u914D\u7535\u7BB1\uFF1A\u65AD\u7535"],markAmber:["#ffc070","\u91CD\u751F\u70B9\u7684\u5149\u5708"],beacon:["#fff2d0","\u706F\u5854\u706F\u5BA4"],mastRed:["#ff3020","\u9AD8\u697C\u9876\u7684\u822A\u7A7A\u969C\u788D\u706F"]}},vehicle:{name:"\u8F66\u4F53\u548C\u88C5\u5907",of:{hullOlive:["#4c5446","\u8F66\u4F53\u4E3B\u8272"],hullOliveDark:["#3c433a","\u8F66\u4F53\u6697\u4E00\u6863\u7684\u9762\u3001\u519B\u670D"],hullDeep:["#262b28","\u8F66\u4F53\u6700\u6697\u5904\u3001\u88E4\u5B50"],gunmetal:["#2b3033","\u67AA\u70AE\u3001\u652F\u67B6"],steel:["#596063","\u88F8\u94A2\u3001\u5C65\u5E26"],pitch:["#0d0f10","\u5B54\u6D1E\u3001\u683C\u6805\u5E95"],rubber:["#121314","\u8F6E\u80CE\u3001\u5C65\u5E26\u80F6\u9762"],canvas:["#5b5342","\u5E06\u5E03\u3001\u80CC\u5305"],glassDark:["#0c1419","\u8F66\u7A97"],humanSkin:["#a07a60","\u58EB\u5175\u7684\u8138"],rotorBlur:["#5c6b78","\u65CB\u7FFC\u865A\u5F71"],helmetPale:["#8a9180","\u6B65\u5175\u5934\u76D4\uFF1A\u6BD4\u519B\u670D\u4EAE\uFF0C\u4ECE\u4E0A\u9762\u5148\u770B\u5230\u5934"],gunPale:["#a8b0b2","\u6B65\u5175\u67AA\u7BA1\uFF1A\u591C\u91CC\u4E5F\u770B\u5F97\u51FA\u4E00\u6761\u7EBF"],gunGrey:["#737b7e","\u6B65\u5175\u67AA\u8EAB"],brass:["#8a6a34","\u5F39\u94FE\u3001\u706B\u7BAD\u5F39\u5934"],medicWhite:["#c3c8c0","\u533B\u7597\u5175\u7684\u767D\u5341\u5B57\uFF08\u4E0D\u7528\u7EA2\u5341\u5B57\uFF09"]}},foe:{name:"\u654C\u4EBA",of:{bruteSkin:["#a19e93","\u5DE8\u6C49\uFF1A\u76AE\u80A4"],bruteCloth:["#2c3038","\u5DE8\u6C49\uFF1A\u7834\u88E4\u5B50"],bruteFist:["#6f5a54","\u5DE8\u6C49\uFF1A\u62F3\u5934"],bruteBack:["#6f6964","\u5DE8\u6C49\uFF1A\u80CC\u810A"],bruteEye:["#ff9a3c","\u5DE8\u6C49\uFF1A\u773C"],bruteTooth:["#b5a88c","\u5DE8\u6C49\uFF1A\u7360\u7259"],maw:["#140b0c","\u5634\u91CC"],spitSkin:["#6e5f62","\u55B7\u5410\u8005\uFF1A\u76AE\u80A4"],spitSac:["#2f3018","\u55B7\u5410\u8005\uFF1A\u56CA\u58C1"],spitClaw:["#3a3032","\u55B7\u5410\u8005\uFF1A\u722A\u548C\u811A"],spitEye:["#ffb45a","\u55B7\u5410\u8005\uFF1A\u773C"],bossHide:["#18171a","Boss\uFF1A\u76AE"],bossHideTop:["#232225","Boss\uFF1A\u671D\u4E0A\u7684\u76AE\uFF0C\u4EAE\u4E00\u6863"],bossRib:["#17100f","Boss\uFF1A\u80F8\u53E3\u7684\u808B\u6761"],bossTooth:["#6d6152","Boss\uFF1A\u7259"],bossPole:["#5a6267","Boss\uFF1A\u80CC\u4E0A\u7684\u706F\u6746"],bossPoleRust:["#6a5040","Boss\uFF1A\u9508\u4E86\u7684\u706F\u6746"],bossLampHead:["#4b5358","Boss\uFF1A\u706D\u4E86\u7684\u706F\u5934"],bossCable:["#101214","Boss\uFF1A\u65AD\u7535\u7EBF"],bossSlab:["#34353a","Boss\uFF1A\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u9762"],bossSlabPale:["#4b4a48","Boss\uFF1A\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u7F18\u77F3"],bossLane:["#8f8c80","Boss\uFF1A\u8DEF\u9762\u788E\u5757\u4E0A\u6B8B\u7559\u7684\u8F66\u9053\u7EBF"]}},prop:{name:"\u8DEF\u969C\u3001\u914D\u7535\u7BB1\u3001\u8857\u4E0A\u7269\u4EF6",of:{sandA:["#6a5f49","\u6C99\u888B\u4E00"],sandB:["#5b5140","\u6C99\u888B\u4E8C"],sandC:["#72664e","\u6C99\u888B\u4E09"],jersey:["#6e6e69","\u6C34\u6CE5\u9694\u79BB\u58A9"],hazard:["#a34a20","\u9694\u79BB\u58A9\u6A59\u6761"],hazardPale:["#8d8a80","\u9694\u79BB\u58A9\u767D\u6761"],wreckDark:["#30353a","\u5E9F\u8F66\u4E0B\u534A"],wreck:["#4d5a62","\u5E9F\u8F66\u8F66\u8EAB"],wreckRust:["#5a3322","\u5E9F\u8F66\u5F15\u64CE\u76D6\u9508"],wreckTail:["#4a1410","\u5E9F\u8F66\u706D\u4E86\u7684\u5C3E\u706F"],crossRust:["#54483f","\u94A2\u67B6\u62D2\u9A6C"],wire:["#8b9498","\u94C1\u4E1D\u7F51"],drumRust:["#5a3a2a","\u6CB9\u6876"],drumRustLight:["#6b4530","\u6CB9\u6876\u4EAE\u4E00\u6863"],drumLid:["#2a2422","\u6CB9\u6876\u76D6"],mastFoot:["#5c5b57","\u706F\u67B6\u5E95\u5EA7"],debrisA:["#5f5e5a","\u788E\u5757\u4E00"],debrisB:["#4a4844","\u788E\u5757\u4E8C"],debrisC:["#3a3431","\u788E\u5757\u4E09"],boxGrey:["#5d6260","\u914D\u7535\u7BB1\u7BB1\u4F53"],boxGreyDark:["#4a4f4e","\u914D\u7535\u7BB1\u6697\u9762"],boxPlinth:["#66645f","\u914D\u7535\u7BB1\u5E95\u5EA7"],boxDoor:["#6b706d","\u914D\u7535\u7BB1\u95E8"],boxSign:["#a5742a","\u914D\u7535\u7BB1\u8B66\u793A\u724C"],crateRed:["#7a3326","\u96C6\u88C5\u7BB1\u7EA2"],crateTeal:["#2f5a66","\u96C6\u88C5\u7BB1\u9752"],crateOchre:["#8a6a2c","\u96C6\u88C5\u7BB1\u9EC4"],crateGrey:["#54585a","\u96C6\u88C5\u7BB1\u7070"],fenceA:["#5a6468","\u94C1\u76AE\u56F4\u680F\u4E00"],fenceB:["#4b5357","\u94C1\u76AE\u56F4\u680F\u4E8C"],fenceC:["#6a5a48","\u94C1\u76AE\u56F4\u680F\u4E09"],fenceD:["#54606a","\u94C1\u76AE\u56F4\u680F\u56DB"],carGlass:["#10161c","\u505C\u7740\u7684\u8F66\uFF1A\u8F66\u7A97"],carUnder:["#1d1f21","\u505C\u7740\u7684\u8F66\uFF1A\u5E95\u76D8"],carTyre:["#141416","\u505C\u7740\u7684\u8F66\uFF1A\u8F6E\u80CE"],carLamp:["#b8b2a6","\u505C\u7740\u7684\u8F66\uFF1A\u706D\u4E86\u7684\u524D\u706F"],carTail:["#7a1510","\u505C\u7740\u7684\u8F66\uFF1A\u5C3E\u706F"],white:["#ffffff","\u7559\u7ED9\u5B9E\u4F8B\u989C\u8272\u7684\u767D"]}},landmark:{name:"\u5730\u6807",of:{towerRed:["#a34632","\u706F\u5854\u7EA2\u6761\u3001\u5854\u9876"],towerPale:["#b9b2a2","\u706F\u5854\u767D\u6761"],towerHouse:["#8a8170","\u706F\u5854\u4E0B\u7684\u77F3\u5C4B"],hospitalNight:["#9a978c","\u533B\u9662\u5916\u5899\uFF08\u591C\uFF09"],hospitalDay:["#d9d0bc","\u533B\u9662\u5916\u5899\uFF08\u663C\uFF09"]}},roof:{name:"\u8857\u533A\u5916\u7684\u5C4B\u9876\uFF08\u591C\uFF09",of:{roofFarA:["#1c2024",""],roofFarB:["#23262a",""],roofFarC:["#171b1f",""],roofFarD:["#282725",""]}},ui:{name:"\u754C\u9762\uFF08\u5199\u8FDB\u9875\u9762\u7684 CSS \u53D8\u91CF\uFF09",of:{uiAmber:["#ffb25a","\u754C\u9762\u4E3B\u8272\uFF0C\u5B88\u4F4F\u7684"],uiCyan:["#39cdea","\u961F\u53CB"],uiMe:["#ff8a2e","\u81EA\u5DF1"],uiRed:["#ff5a48","\u5371\u9669"],uiInk:["#eef2f5","\u6B63\u6587"],uiDim:["#aab6c2","\u6B21\u8981\u6587\u5B57"]}}},Sy=Object.fromEntries(Object.values(My).flatMap(i=>Object.entries(i.of).map(([t,[e]])=>[t,e]))),it=new Proxy(Sy,{get(i,t){if(typeof t=="string"&&!(t in i)&&t!=="then"&&t!=="toJSON")throw new Error(`\u989C\u8272\u8868\u91CC\u6CA1\u6709\u300C${t}\u300D`);return i[t]}}),jn={me:it.me,mate:it.mate,other:it.other};function Ol(i,t={}){let e={};for(let[n,s]of Object.entries(i?.params??{}))e[n]="color"in s?it[t[n]??s.color]:t[n]??s.v;return e}var kt=(i,t,e)=>new L(i,t,e),fo=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),po=(i,t,e)=>i+(t-i)*e,wy={metal:[.42,.3,.15,0],paint:[.5,.12,.17,0],dark:[.5,.3,.1,0],rubber:[.72,0,.07,0],cloth:[.8,0,.15,0],glass:[.1,.4,.05,0],conc:[.85,0,.05,0],glow:[1,0,0,1.9],glowS:[1,0,0,1],eye:[1,0,2.6,0],hide:[.5,0,.05,0],bone:[.6,0,.08,0]},Ey=i=>i.reduce((t,[e,n],s)=>{let[r,o]=i[(s+1)%i.length];return t+e*o-r*n},0)/2;function _p(i,t){if(!t)return i;let e=i.length,n=Math.sign(Ey(i)),s=i.map(([r,o],a)=>{let[l,c]=i[(a+1)%e],h=Math.hypot(l-r,c-o),p=-(c-o)/h*n,d=(l-r)/h*n;return[p,d,p*r+d*o+t]});return i.map((r,o)=>{let[a,l,c]=s[(o+e-1)%e],[h,p,d]=s[o],m=a*p-l*h;return Math.abs(m)<1e-6?[i[o][0]+h*t,i[o][1]+p*t]:[(c*p-l*d)/m,(a*d-c*h)/m]})}var ls=(i,t,e)=>{let n=Math.sqrt(i);return([s,r])=>n===1?[s,r]:[t+(s-t)*n,e+(r-e)*n]},De=(i,t,e,n,s=0)=>s?[[i+s,e],[t-s,e],[t,e+s],[t,n-s],[t-s,n],[i+s,n],[i,n-s],[i,e+s]]:[[i,e],[t,e],[t,n],[i,n]];function Ty(i,t,e){let n=i.map(()=>new Float64Array(10)),s=i.map(()=>new Set),r=kt(),o=kt(),a=kt();t.forEach((d,m)=>{r.subVectors(i[d[1]],i[d[0]]),o.subVectors(i[d[2]],i[d[0]]),a.crossVectors(r,o);let x=a.length()||1e-9;a.divideScalar(x);let g=-a.dot(i[d[0]]),f=[a.x*a.x,a.x*a.y,a.x*a.z,a.x*g,a.y*a.y,a.y*a.z,a.y*g,a.z*a.z,a.z*g,g*g];for(let u of d){s[u].add(m);for(let y=0;y<10;y++)n[u][y]+=f[y]*x}});let l=t.length,c=(d,m)=>d[0]*m.x*m.x+2*d[1]*m.x*m.y+2*d[2]*m.x*m.z+2*d[3]*m.x+d[4]*m.y*m.y+2*d[5]*m.y*m.z+2*d[6]*m.y+d[7]*m.z*m.z+2*d[8]*m.z+d[9],h=(d,m,x)=>{for(let g of s[d]){let f=t[g];if(f.includes(m))continue;let[u,y,M]=f.map(b=>i[b]),[v,T,E]=f.map(b=>b===d?x:i[b]);a.crossVectors(r.subVectors(y,u),o.subVectors(M,u));let _=kt().crossVectors(r.subVectors(T,v),o.subVectors(E,v));if(a.dot(_)<.25*a.length()*_.length()||_.length()<1e-7)return!0}return!1},p=d=>{let m=new Set;for(let x of s[d])for(let g of t[x])g!==d&&m.add(g);return m};for(let d=0;l>e&&d<60;d++){let m=[],x=new Set,g=new Set,f=0;t.forEach(y=>{if(y)for(let M=0;M<3;M++){let v=Math.min(y[M],y[(M+1)%3]),T=Math.max(y[M],y[(M+1)%3]),E=v*1e6+T;if(x.has(E))continue;x.add(E);let _=n[v].map((A,R)=>A+n[T][R]),b=i[v].distanceToSquared(i[T]),I=null;for(let A of[i[v].clone().lerp(i[T],.5),i[v].clone(),i[T].clone()]){let R=c(_,A)+b*b*.002;(!I||R<I[0])&&(I=[R,v,T,A])}m.push(I)}}),m.sort((y,M)=>y[0]-M[0]);let u=Math.max(20,m.length*.12);for(let[,y,M,v]of m){if(l<=e||f>u)break;if(g.has(y)||g.has(M))continue;let T=p(y),E=p(M),_=0;for(let b of T)E.has(b)&&_++;if(!(_!==2||h(y,M,v)||h(M,y,v))){i[y]=v;for(let b=0;b<10;b++)n[y][b]+=n[M][b];for(let b of s[M]){let I=t[b];if(I.includes(y)){for(let A of I)s[A]?.delete(b);t[b]=null,l--}else I[I.indexOf(M)]=y,s[y].add(b)}s[M]=new Set;for(let b of T)g.add(b);for(let b of E)g.add(b);g.add(y),f++}}if(!f)break}return t.filter(Boolean)}var xe=class extends Qs{constructor(){super(),this.bones=[{name:"root",parent:-1,at:kt(0,0,0)}],this.cur=0,this.a={p:[],n:[],c:[],s:[],i:[],w:[]},this.f={p:[],n:[],c:[],k:[],i:[],w:[]}}bone(t,e,n,s,r){return this.bones.push({name:t,parent:this.idx(e),at:kt(n,s,r).applyMatrix4(this.top)}),this.cur=this.bones.length-1,this}idx(t){let e=this.bones.findIndex(n=>n.name===t);if(e<0)throw new Error("no part "+t);return e}on(t){return this.cur=this.idx(t),this}vert(t,e,n,s,r,o){let a=this.a;a.p.push(t.x,t.y,t.z),a.n.push(e.x,e.y,e.z),a.c.push(n.r,n.g,n.b),a.s.push(...s),a.i.push(...r??[this.cur,0,0,0]),a.w.push(...o??[1,0,0,0])}emit(t,e){let n=this.top,s=new zt().getNormalMatrix(n),r=wy[t],o=new ct,a=kt();for(let[l,c,h,p,d]of e){let m=[l,c,h].map(x=>x.clone().applyMatrix4(n));a.subVectors(m[1],m[0]).cross(kt().subVectors(m[2],m[0])),!(a.lengthSq()<1e-12)&&(a.normalize(),o.set(p),m.forEach((x,g)=>this.vert(x,d?d[g].clone().applyMatrix3(s).normalize():a,o,r)))}return this}loft(t,e,n,s={}){let r=n.map(g=>g.map(f=>kt(...f))),o=r[0].length,a=[],l=r.map(g=>g.reduce((f,u)=>f.add(u),kt()).divideScalar(o)),c=g=>Array.isArray(e)?e[Math.min(g,e.length-1)]:e;for(let g=0;g+1<r.length;g++)for(let f=0;f<o;f++){let u=(f+1)%o,y=[r[g][f],r[g][u],r[g+1][u],r[g+1][f]],M=s.smooth?[[g,f],[g,u],[g+1,u],[g+1,f]].map(([T,E])=>r[T][E].clone().sub(l[T]).normalize()):null,v=c(g);a.push([y[0],y[1],y[2],v,M&&[M[0],M[1],M[2]]],[y[0],y[2],y[3],v,M&&[M[0],M[2],M[3]]])}let h=(g,f,u)=>{let y=r[g],M=kt().subVectors(y[1],y[0]).normalize(),v=kt();for(let _=0;_<o;_++)v.add(kt().crossVectors(kt().subVectors(y[_],l[g]),kt().subVectors(y[(_+1)%o],l[g])));v.normalize();let T=kt().crossVectors(v,M),E=y.map(_=>new wt(_.clone().sub(l[g]).dot(M),_.clone().sub(l[g]).dot(T)));for(let[_,b,I]of Br.triangulateShape(E,[]))a.push(u?[y[_],y[I],y[b],f]:[y[_],y[b],y[I],f])},p=a.length;h(r.length-1,s.cap||"#000",!1);let d=a.length;h(0,s.base||"#000",!0);let m=0;for(let[g,f,u]of a)m+=g.dot(kt().crossVectors(f,u));if(m<0)for(let g of a)[g[1],g[2]]=[g[2],g[1]],g[4]&&([g[4][1],g[4][2]]=[g[4][2],g[4][1]]);let x=a.filter((g,f)=>f<p||(f<d?s.cap!==!1:!!s.base));for(let g=p;g<a.length;g++)g<d&&!s.cap&&(a[g][3]=c(99));return this.emit(t,x)}plan(t,e,n,s,r){return this.loft(t,e,s.map(([o,a,l=0])=>_p(n,a).map(([c,h])=>[c,o,h+l])),r)}side(t,e,n,s,r,o=0,a={}){let l=o?[[s,o],[s+o,0],[r-o,0],[r,o]]:[[s,0],[r,0]];return this.loft(t,e,l.map(([c,h])=>_p(n,h).map(([p,d])=>[c,d,p])),{base:Array.isArray(e)?e[0]:e,...a})}cbox(t,e,n,s,r,o,a,l,c=.05,h={}){return this.plan(t,e,De(n-o/2,n+o/2,r-l/2,r+l/2,h.cut),c?[[s,0],[s+a-c,0],[s+a,c]]:[[s,0],[s+a,0]],h)}lathe(t,e,n,s,r={}){let o=(l,c,h)=>{let p=(h+(r.off??0))/s*Math.PI*2;return kt(Math.cos(p)*l,c,Math.sin(p)*l)},a=[];for(let l=0;l+1<n.length;l++){let[c,h]=n[l],[p,d]=n[l+1],m=Array.isArray(e)?e[Math.min(l,e.length-1)]:e,x=c-p,g=d-h;for(let f=0;f<s;f++){let u=o(c,h,f),y=o(c,h,f+1),M=o(p,d,f+1),v=o(p,d,f),T=o(g,x,f),E=o(g,x,f+1),_=r.flat?null:1;p>1e-4?a.push([u,M,y,m,_&&[T,E,E]],[u,v,M,m,_&&[T,T,E]]):a.push([u,v,y,m,_&&[T,T,E]]),c<1e-4&&a.splice(-2,2,[u,v,M,m,_&&[T,T,E]])}}return this.emit(t,a)}tube(t,e,n,s,r,o=r,a=6,l=!1,c){let h=kt(...n),p=kt(...s).sub(h),d=p.length(),m=new me().setFromUnitVectors(kt(0,1,0),p.normalize());return this.stack.push(this.top.clone().multiply(new Ft().compose(h,m,kt(1,1,1)))),this.lathe(t,c?[e,c]:e,l?[[r,0],[o,d],[0,d]]:[[r,0],[o,d]],a),this.pop()}sculpt(t,{cell:e,tris:n=1e9,k:s=.15,cut:r=[],ck:o=.1,lump:a=0,lumpF:l=3,paint:c,soft:h=.12}){let p=t.map(([B,K,q,ot,Rt,_t={}])=>({bone:this.idx(B),a:kt(...K),d:kt(...q).sub(kt(...K)),ra:ot,rb:Rt,k:_t.k??s,sq:_t.sq})),d=r.map(([B,K,q,ot])=>({a:kt(...B),d:kt(...K).sub(kt(...B)),ra:q,rb:ot})),m=kt(),x=(B,K)=>{m.copy(K).sub(B.a),B.sq&&(m.x/=B.sq[0],m.y/=B.sq[1],m.z/=B.sq[2]);let q=B.d.lengthSq(),ot=q?fo(m.dot(B.d)/q):0,Rt=m.x-B.d.x*ot,_t=m.y-B.d.y*ot,Ot=m.z-B.d.z*ot;return(Math.sqrt(Rt*Rt+_t*_t+Ot*Ot)-po(B.ra,B.rb,ot))*(B.sq?Math.min(...B.sq):1)},g=(B,K,q)=>{let ot=Math.max(q-Math.abs(B-K),0)/q;return Math.min(B,K)-ot*ot*q*.25},f=B=>{let K=1e9;for(let q of d)K=g(K,x(q,B),o);return K},u=B=>{let K=1e9;for(let q of p)K=g(K,x(q,B),q.k);return a&&(K+=a*Math.sin(B.x*l+1)*Math.sin(B.y*l*1.1+2)*Math.sin(B.z*l*.9)),d.length&&(K=-g(-K,f(B),o)),K},y=kt(1e9,1e9,1e9),M=kt(-1e9,-1e9,-1e9);for(let B of p)for(let[K,q]of[[B.a,B.ra],[B.a.clone().add(B.sq?B.d.clone().multiply(kt(...B.sq)):B.d),B.rb]]){let ot=q*Math.max(1,...B.sq??[1])+e*1.5;y.min(K.clone().addScalar(-ot)),M.max(K.clone().addScalar(ot))}let v=kt().subVectors(M,y).divideScalar(e).ceil(),[T,E,_]=[v.x+1,v.y+1,v.z+1],b=new Float32Array(T*E*_),I=(B,K,q)=>(q*E+K)*T+B,A=kt();for(let B=0;B<_;B++)for(let K=0;K<E;K++)for(let q=0;q<T;q++)b[I(q,K,B)]=u(A.set(y.x+q*e,y.y+K*e,y.z+B*e));let R=B=>{let K=e*.3,q=kt();for(let ot of["x","y","z"]){let Rt=B[ot];B[ot]=Rt+K;let _t=u(B);B[ot]=Rt-K,q[ot]=_t-u(B),B[ot]=Rt}return q.normalize()},D=new Map,O=[],P=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],k=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],H=(B,K,q)=>{let ot=I(B,K,q);if(D.has(ot))return D.get(ot);let Rt=kt(),_t=0;for(let[Ot,Ht]of k){let Tt=P[Ot],Zt=P[Ht],Gt=b[I(B+Tt[0],K+Tt[1],q+Tt[2])],Xt=b[I(B+Zt[0],K+Zt[1],q+Zt[2])];if(Gt<0==Xt<0)continue;let Et=Gt/(Gt-Xt);Rt.x+=po(Tt[0],Zt[0],Et),Rt.y+=po(Tt[1],Zt[1],Et),Rt.z+=po(Tt[2],Zt[2],Et),_t++}return Rt.divideScalar(_t),O.push(kt(y.x+(B+Rt.x)*e,y.y+(K+Rt.y)*e,y.z+(q+Rt.z)*e)),D.set(ot,O.length-1),O.length-1},V=B=>{let K=R(B);B.addScaledVector(K,-fo(u(B),-e*.5,e*.5)),K=R(B);let q=0;for(let Et of[1,2.2,4])q+=fo(1-u(A.copy(B).addScaledVector(K,Et*e))/(Et*e))/Et;let ot=fo(1-q*.62,.12)*po(.45,1,fo(K.y*.5+.62)),Rt=new Map,_t=1e9,Ot=p.map(Et=>[Et.bone,x(Et,B)]);for(let[,Et]of Ot)_t=Math.min(_t,Et);for(let[Et,Yt]of Ot)Rt.set(Et,Math.max(Rt.get(Et)??0,Math.exp(-(Yt-_t)/h)));let Ht=[...Rt].sort((Et,Yt)=>Yt[1]-Et[1]).slice(0,4),Tt=Ht.reduce((Et,Yt)=>Et+Yt[1],0);for(;Ht.length<4;)Ht.push([0,0]);let[Zt,Gt]=c(B,K,this.bones[Ht[0][0]].name,d.length?f(B):1e9),Xt=new ct(Zt).multiplyScalar(Gt[3]>.5?1:ot);return{P:B,N:K,C:Xt,s:Gt,bi:Ht.map(Et=>Et[0]),bw:Ht.map(Et=>Et[1]/Tt)}},et=this.top,Y=new zt().getNormalMatrix(et),$=B=>{this.vert(B.P.clone().applyMatrix4(et),B.N.clone().applyMatrix3(Y).normalize(),B.C,B.s,B.bi,B.bw)},nt=[],Mt=(B,K,q)=>nt.push([B,K,q]),Dt=(B,K,q,ot,Rt)=>{B&&([q,Rt]=[Rt,q]);let _t=(Ot,Ht)=>O[Ot].distanceToSquared(O[Ht]);_t(K,ot)<_t(q,Rt)?(Mt(K,q,ot),Mt(K,ot,Rt)):(Mt(K,q,Rt),Mt(q,ot,Rt))};for(let B=1;B<_-1;B++)for(let K=1;K<E-1;K++)for(let q=1;q<T-1;q++){let ot=b[I(q,K,B)]<0;b[I(q+1,K,B)]<0!==ot&&Dt(!ot,H(q,K-1,B-1),H(q,K,B-1),H(q,K,B),H(q,K-1,B)),b[I(q,K+1,B)]<0!==ot&&Dt(ot,H(q-1,K,B-1),H(q,K,B-1),H(q,K,B),H(q-1,K,B)),b[I(q,K,B+1)]<0!==ot&&Dt(!ot,H(q-1,K-1,B),H(q,K-1,B),H(q,K,B),H(q-1,K,B))}nt=Ty(O,nt,n);let U=new Map,rt=B=>(U.has(B)||U.set(B,V(O[B].clone())),U.get(B));for(let B of nt)for(let K of B)$(rt(K));return this.sculpted=this.a.p.length/3,this}fxTri(t,e,n,s,r){let o=this.top,a=Array.isArray(s)?{r:s[0],g:s[0],b:s[0]}:s;t.forEach((l,c)=>{let h=kt(...l).applyMatrix4(o),p=this.f;p.p.push(h.x,h.y,h.z);let d=r?r[c]:[0,1,0];p.n.push(...d),p.c.push(a.r,a.g,a.b),p.k.push(...e[c],n),p.i.push(this.cur,0,0,0),p.w.push(1,0,0,0)})}decal(t,e,n,s,r,o,a,l){let c=t===0?[n]:new ct(e).multiplyScalar(n),h=[[-1,-1],[-1,1],[1,1],[1,-1]],p=d=>[s+h[d][0]*a,r,o+h[d][1]*l];for(let d of[[0,1,2],[0,2,3]])this.fxTri(d.map(p),d.map(m=>h[m]),t,c);return this}halo(t,e,n,s,r,o,a=0){let l=new ct(t).multiplyScalar(e),c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(()=>[n,s,r]),h.map(p=>c[p]),5+a*20,l,h.map(()=>[o,0,0]));return this}shadow(t,e,n,s,r=.62,o=.045){return this.decal(0,null,r,t,o,e,n,s)}pool(t,e,n,s,r,o,a=.06){return this.decal(1,t,e,n,a,s,r,o)}throwLight(t,e,n,s,r,o,a=.065){let l=new ct(t).multiplyScalar(e),c=[[-1,0],[-1,1],[1,1],[1,0]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(p=>[n+c[p][0]*r,a,s+c[p][1]*o]),h.map(p=>c[p]),3,l);return this}shaft(t,e,n,s,r,o,a=14){let l=kt(...n),c=kt(...s).sub(l),h=c.length(),p=new me().setFromUnitVectors(kt(0,0,1),c.normalize()),d=new ct(t).multiplyScalar(e),m=(g,f)=>{let u=g/a*Math.PI*2,y=f?o:r;return kt(Math.cos(u)*y,Math.sin(u)*y,f*h).applyQuaternion(p).add(l).toArray()},x=g=>{let f=g/a*Math.PI*2;return kt(Math.cos(f),Math.sin(f),0).applyQuaternion(p).toArray()};for(let g=0;g<a;g++)this.fxTri([m(g,0),m(g+1,0),m(g+1,1)],[[0,0],[0,0],[0,1]],2,d,[x(g),x(g+1),x(g+1)]),this.fxTri([m(g,0),m(g+1,1),m(g,1)],[[0,0],[0,1],[0,1]],2,d,[x(g),x(g+1),x(g)]);return this}scaled(t,e,n,s,r,o,a,l=0,c=0,h=0){return this.stack.push(this.top.clone().multiply(new Ft().compose(kt(t,e,n),new me().setFromEuler(new Je(c,l,h,"YXZ")),kt(s,r,o)))),a(this),this.pop()}occlude(t=.2,e=.75){let n=this.a.p,s=this.a.n,r=this.a.c,o=new Set,a=(x,g,f)=>Math.floor(x/t)*73856093^Math.floor(g/t)*19349663^Math.floor(f/t)*83492791,l=kt(),c=kt(),h=kt();for(let x=0;x<n.length;x+=9){l.fromArray(n,x),c.fromArray(n,x+3).sub(l),h.fromArray(n,x+6).sub(l);let g=Math.min(60,Math.ceil(Math.max(c.length(),h.length(),c.distanceTo(h))/t*1.3)+1);for(let f=0;f<=g;f++)for(let u=0;u<=g-f;u++){let y=f/g,M=u/g;o.add(a(l.x+c.x*y+h.x*M,l.y+c.y*y+h.y*M,l.z+c.z*y+h.z*M))}}let p=Array.from({length:22},(x,g)=>{let f=1-(g+.5)/11,u=Math.sqrt(1-f*f),y=g*2.39996;return kt(Math.cos(y)*u,f,Math.sin(y)*u)}),d=new Map,m=kt();for(let x=this.sculpted?this.sculpted*3:0;x<n.length;x+=3){let g=[n[x],n[x+1],n[x+2],s[x],s[x+1],s[x+2]].map(u=>Math.round(u*50)).join(),f=d.get(g);if(f===void 0){m.fromArray(s,x),l.fromArray(n,x).addScaledVector(m,t*1.45);let u=0,y=0;for(let M of p){let v=M.dot(m);if(!(v<.1)){y+=v;for(let T=0;T<5;T++){let E=t*1.2*T,_=l.y+M.y*E;if(_<0){u+=v*.5;break}if(o.has(a(l.x+M.x*E,_,l.z+M.z*E))){u+=v*(1-T*.16);break}}}}f=1-e*u/y,d.set(g,f)}this.a.s[x/3*4+3]<.01&&(r[x]*=f,r[x+1]*=f,r[x+2]*=f)}return this}done(t="hard",{rest:e={},at:n={}}={}){let s=new ge,r=(c,h,p)=>s.setAttribute(c,new ie(h,p)),o=this.a;r("position",o.p,3),r("normal",o.n,3),r("color",o.c,3),r("aS",o.s,4),s.setAttribute("skinIndex",new zs(o.i,4)),r("skinWeight",o.w,4),s.computeBoundingSphere();let a=t==="hard"?this.bones.length:0;if(a){let c=s.attributes.skinIndex.array;for(let h=3;h<c.length;h+=4)c[h]=a;for(let h=3;h<this.f.i.length;h+=4)this.f.i[h]=a}let l=null;if(this.f.p.length){l=new ge;let c=this.f;for(let[h,p,d]of[["position",c.p,3],["normal",c.n,3],["color",c.c,3],["aF",c.k,3],["skinWeight",c.w,4]])l.setAttribute(h,new ie(p,d));l.setAttribute("skinIndex",new zs(c.i,4)),l.computeBoundingSphere()}return{g:s,fg:l,mat:t,rest:e,at:n,par:a,bones:this.bones,inv:this.bones.map(c=>new Ft().makeTranslation(-c.at.x,-c.at.y,-c.at.z)),tris:o.p.length/9,fxTris:this.f.p.length/9}}};var zl={value:0},vp="vec4 par=vec4(0.,0.,1.,0.);if(skinIndex.w>.5){int pj=int(skinIndex.w+.5)*4,pw=textureSize(boneTexture,0).x;par=texelFetch(boneTexture,ivec2(pj%pw,pj/pw),0);}";function Bl(i,t,e,n){let s=new mi({vertexColors:!0,roughness:1,metalness:1}),r={value:new ct(e)};return s.onBeforeCompile=(o,a)=>{i.onBeforeCompile(o,a),o.uniforms.uT=zl,o.uniforms.uGlow=r,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS;varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;`).replace("vWP=(modelMatrix*wq).xyz;vWN=wn;","").replace("#include <skinning_vertex>",`#include <skinning_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*objectNormal;vOP=position;vS=aS;{`+vp+"vPar=par;}");let l=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;uniform float uT;uniform vec3 uGlow;`);for(let[c,h]of Object.entries(t))l=l.replace(new RegExp(`#include <${c}>[^#]*`),`#include <${c}>
${h}
`);o.fragmentShader=l},s.customProgramCacheKey=()=>n,s.userData.glow=r.value,s}var yp="float rimF=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);",Ay={color_fragment:"float gA=vS.w*vPar.z;float nA=fbm(vOP*2.2+3.),nB=fbm(vOP*.7+7.);diffuseColor.rgb*=mix(1.,mix(.62,1.22,nA)*mix(.8,1.15,nB),step(gA,.01));float rainS=smoothstep(.45,.62,fbm(vec3(vOP.x*3.4,vOP.y*.35,vOP.z*3.4)))*(1.-abs(normalize(vWN).y));diffuseColor.rgb*=1.-.35*rainS;float chA=smoothstep(.1,.5,vPar.x*1.3-nA*.9+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.012,.011)*(.4+1.4*nA),chA);",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.6+.75*fbm(vOP*1.3)),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:yp+"if(gA>.01){totalEmissiveRadiance+=diffuseColor.rgb*gA;diffuseColor.rgb*=.1;}else totalEmissiveRadiance+=diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z*.8*(1.-.7*chA);if(vPar.y>.01)totalEmissiveRadiance+=vec3(1.1,.23,.03)*vPar.y*vPar.y*chA*(1.-smoothstep(0.,.013,abs(fbm(vOP*1.9+5.)-.5)))*smoothstep(.42,.62,fbm(vOP*1.1+vec3(0.,uT*.3,uT*.2)));if(vPar.w>.01)totalEmissiveRadiance+=vPar.w*(diffuseColor.rgb*2.2+vec3(1.,.82,.55)*(.12+.8*rimF));"},Ry={color_fragment:"float nA=fbm(vOP*1.7),nB=fbm(vOP*5.);diffuseColor.rgb*=mix(.55,1.3,nA)*mix(.75,1.2,nB);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.045,.04),smoothstep(.54,.68,fbm(vOP*1.5+9.))*BLO);float gA=smoothstep(.42,.58,vS.w+(nB-.5)*.55);float vein=(1.-smoothstep(.0,.035,abs(fbm(vOP*2.1+5.)-.5)))*smoothstep(.06,.4,vS.w);",normal_fragment_maps:"if(vS.y<.01){vec3 q=vOP*BF,e=vec3(.12,0.,0.);float h0=fbm(q);vec3 gB=vec3(fbm(q+e.xyy),fbm(q+e.yxy),fbm(q+e.yyx))-h0;gB=(viewMatrix*vec4(gB,0.)).xyz;normal=normalize(normal-(gB-normal*dot(gB,normal))*BA*smoothstep(1.,.4,vS.w));}",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.55+.8*nB),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:yp+"float heat=fbm(vOP*HF+vec3(0.,-uT*.9,uT*.2));vec3 gl=mix(uGlow*.35,uGlow*1.15+vec3(.25)*uGlow.g,smoothstep(.3,.62,heat+(vS.w-.86)*COOL));float face=mix(1.,pow(clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.6)*1.1+.08,MEM);face*=mix(1.,.3+.7*smoothstep(.015,.09,abs(fbm(vOP*4.5+2.)-.5)),MEM);totalEmissiveRadiance+=gl*GAIN*face*max(gA,vein*.7)+(diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z)*(1.-gA);diffuseColor.rgb*=1.-.85*gA;"},Dh=(i,t,e,n="0.",s="1.3",r="0.",o=".45")=>Object.fromEntries(Object.entries(Ry).map(([a,l])=>[a,l.replaceAll("GAIN",i).replaceAll("BF",t).replaceAll("BA",e).replaceAll("MEM",n).replaceAll("HF",s).replaceAll("BLO",r).replaceAll("COOL",o)])),Lh={hard:Bl(uo.uMetal,Ay,"#ffffff","kit-hard"),brute:Bl(uo.uMetal,Dh("0.","3.","3.","0.","1.3",".55"),"#000000","kit-flesh0"),spitter:Bl(uo.uMetal,Dh(".8","5.","2.","1.","4."),it.acidCore,"kit-flesh1"),boss:Bl(uo.uMetal,Dh("1.75","1.1","4.","0.",".8","0.","1.5"),it.furnace,"kit-flesh2")},Cy=new de({transparent:!0,depthWrite:!1,side:Ie,blending:La,blendSrc:Na,blendDst:Yr,uniforms:{tN3:{value:Hi},uT:zl},vertexShader:`attribute vec3 aF;varying vec3 vF,vC,vN,vV,vWP;
    #include <common>
    #include <skinning_pars_vertex>
    void main(){vec3 transformed=position,objectNormal=normal;
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    vWP=(modelMatrix*vec4(transformed,1.)).xyz;vec4 q=viewMatrix*vec4(vWP,1.);vF=aF;${vp}if(aF.z<1.5||(aF.z>2.5&&aF.z<3.5)||aF.z>5.6)q.xyz*=1.-.4/max(length(q.xyz),1.);
    if(aF.z>4.99&&aF.z<5.5){float sz=length(objectNormal);if(sz>.001)sz=max(sz,-q.z*(aF.z-5.)*.1/projectionMatrix[1][1]);q.xyz*=1.-.6/max(length(q.xyz),1.);q.xy+=aF.xy*sz;}vC=color;if(aF.z>.5)vC*=par.z;vN=normalMatrix*objectNormal;vV=-q.xyz;gl_Position=par.z<.04&&aF.z>.5?vec4(2.,2.,2.,1.):projectionMatrix*q;}`,vertexColors:!0,fragmentShader:`varying vec3 vF,vC,vN,vV,vWP;uniform float uT;${ki}
    void main(){vec2 q=vF.xy;float k=vF.z;
      if(k>6.5){float a=q.x*(k>7.5?smoothstep(22.,45.,distance(cameraPosition,vWP)):1.);gl_FragColor=vec4(vC*a,a);return;}                     // paint: covers instead of adding light (q.x = opacity), so it keeps its colour in daylight; 8 = only from playing distance, not in portraits
      if(k<.5){vec2 a=max(abs(q)-.45,0.)/.55;float s=max(1.-dot(a,a),0.);gl_FragColor=vec4(0.,0.,0.,s*s*vC.r);return;}
      float wetN=mix(.55,1.25,1.-smoothstep(.36,.6,fbm(vWP*vec3(.33,1.,.33)+20.)))*(.75+.5*vn(vWP*5.));
      if(k<1.5){float r=max(1.-dot(q,q),0.);gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;}
      if(k<2.5){float e=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;}
      if(k<3.5){float w=mix(.16,1.,q.y),r=q.x/w;float f=max(1.-r*r,0.);gl_FragColor=vec4(vC*f*f*smoothstep(0.,.14,q.y)*pow(max(1.-q.y,0.),1.5)*wetN,0.);return;}
      if(k<4.5){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x);float s=.5+.5*sin(a*5.+uT*21.);gl_FragColor=vec4(vC*(.5+.5*s)*smoothstep(.12,.7,r),(.10+.16*s)*smoothstep(.1,.3,r));return;}
      if(k<5.5){float r=length(q);if(r>1.)discard;gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;}
      gl_FragColor=vec4(vC*wetN,0.);}`});function Tn(i){let t=new mn,e={},n=i.bones.map(l=>{let c=new ks;return c.name=l.name,c.position.copy(l.at),l.parent>=0&&c.position.sub(i.bones[l.parent].at),e[l.name]=c,c});i.bones.forEach((l,c)=>(l.parent>=0?n[l.parent]:t).add(n[c]));for(let[l,c]of Object.entries(i.rest))e[l].rotation.set(...c,"YXZ");let s=new Hs(i.par?[...n,null]:n,i.par?[...i.inv,new Ft]:i.inv),r=new Ft,o=(l,c)=>{let h=new Rr(l,c);return h.bind(s,r),h.boundingSphere=l.boundingSphere.clone(),h.boundingSphere.radius*=1.35,t.add(h),h};if(i.par){let l=t.userData.par=new Float32Array([0,0,1,0]);s.update=function(){Hs.prototype.update.call(this),this.boneMatrices.set(l,i.par*16)}}let a=o(i.g,Lh[i.mat]);if(a.castShadow=a.receiveShadow=!0,i.fg){let l=o(i.fg,Cy);l.layers.set(1),l.renderOrder=2,t.userData.fx=l}return n.forEach(l=>{l.userData.p0=l.position.clone(),l.userData.r0=l.rotation.clone()}),Object.assign(t.userData,{parts:e,body:a,at:i.at,tris:i.tris,fxTris:i.fxTris}),t}var rr=[[-140,5],[-62,6],[0,9],[70,6],[142,5]],_o=[[-145,5],[-70,6],[0,9],[72,6]],hs=204,An=184,Sp=[117,141],wp=[{x:-62,z0:117,z1:144,half:6},{x:70,z0:117,z1:144,half:6}],hn={x:2,z:0,r:13},Qn=(i,t,e,n,s,r)=>({x:i,z:t,d:[e,n],half:s,side:r}),vo=[Qn(-62,-184,0,-1,6,"N"),Qn(0,-184,0,-1,9,"N"),Qn(70,-184,0,-1,6,"N"),Qn(184,-70,1,0,6,"E"),Qn(184,0,1,0,9,"E"),Qn(184,72,1,0,6,"E"),Qn(70,144,0,1,6,"S"),Qn(-62,144,0,1,6,"S"),Qn(-184,72,-1,0,6,"W"),Qn(-184,-70,-1,0,6,"W")].map((i,t)=>({id:t+1,...i})),Py=[[-62,-70],[0,-70],[70,-70],[70,0],[70,72],[0,72],[-62,72],[-62,0]],Ep=[[-140,-196,0],[142,-196,0],[-196,-145,1],[196,-145,1],[-196,0,1]],Tp=(i,t,e)=>{let n=[],s=t;for(let[r,o]of i)n.push([s,r-o]),s=r+o;return n.push([s,e]),n},mo=Tp(rr,-hs,hs),go=[...Tp(_o,-hs,hs).slice(0,4),[78,116]],Nh=[1,1],Uh=[4,3],Fh=(i,t)=>(i===2||i===3)&&(t===2||t===3),Vi=[],xo=[];for(let i=0;i<5;i++)for(let t=0;t<6;t++){if(Fh(t,i)){t===2&&i===2&&Vi.push({id:Vi.length,block:[2,2],ring:2,rect:[mo[2][0],go[2][0],mo[3][1],go[3][1]],relay:[20,14]}),xo[i*6+t]=Fh(t,i)&&!(t===2&&i===2)?xo[14]:Vi.length-1;continue}let[e,n]=mo[t],[s,r]=go[i],o=t===0||t===5||i===0||i===4?0:1,a=[t<=2?n-1.7:e+1.7,i<=2?r-1.7:s+1.7];xo[i*6+t]=Vi.length,Vi.push({id:Vi.length,block:[t,i],ring:o,rect:[e,s,n,r],relay:a})}var Iy=Vi.findIndex(i=>i.ring===2),bp=(i,t)=>{let e=0;for(;e<t.length&&i>=t[e][0];)e++;return e};function yo(i,t){return Math.abs(i)>hs||t<-hs||t>144?255:xo[bp(t,_o)*6+bp(i,rr)]}function Ap(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Mp=i=>Math.ceil(i/3)*3,kl=i=>Math.floor(i/3)*3,Rp=3.2,bo=[],Cp=[],Hl=null,Gi=null;{let i=Ap(909),t=(e,n,s,r,o,a,l="house")=>bo.push({id:bo.length,x0:e,x1:n,z0:s,z1:r,floors:o,h:o*Rp,zone:yo((e+n)/2,(s+r)/2),block:a,kind:l});mo.forEach(([e,n],s)=>go.forEach(([r,o],a)=>{let l=Mp(e+3.5),c=kl(n-3.5),h=Mp(r+3.5),p=kl(o-3.5),d=c-l,m=p-h,x=Fh(s,a),g=[s,a];if(s===Uh[0]&&a===Uh[1]){Gi={x0:e,x1:n,z0:r,z1:o,zone:xo[a*6+s]};return}if(s===Nh[0]&&a===Nh[1]){t(l,c,h,h+21,6,g,"hospital"),t(l,l+21,h+21,p,4,g,"hospital"),Hl={x:c-14,z:p-13,r:10};return}let f=d>36?2:1,u=m>36?2:1,y=kl((d-(f-1)*6)/f),M=kl((m-(u-1)*6)/u);for(let v=0;v<f;v++)for(let T=0;T<u;T++){let E=v?c-y:l,_=T?p-M:h,b=E+y/2,I=_+M/2,A=[i(),i(),i(),i(),i()];if(x&&Math.hypot(b-hn.x,I-hn.z)<47)continue;if(!x&&A[0]<.07){Cp.push({x0:E,x1:E+y,z0:_,z1:_+M,zone:yo(b,I)});continue}let R=Math.hypot(b,I)<110;t(E,E+y-(A[1]<.4?3:0),_,_+M-(A[2]<.4?3:0),R?4+Math.floor(A[3]*5):A[4]<.1?9:3+Math.floor(A[3]*3),g)}}))}var cs=(i,t,e,n={})=>({id:i,x:t,z:e,r:8,zone:yo(t,e),air:!1,always:!1,...n}),Dy=[cs(0,28,24,{always:!0}),cs(1,-10.7,-92),cs(2,92,10.7),cs(3,10.7,91),cs(4,-104,-10.7),cs(5,-24,-26,{air:!0,always:!0,r:10}),cs(6,Hl.x,Hl.z,{air:!0,r:10})],Oh=[];{let i=Ap(417),t=(n,s,r)=>!s.some(([o,a])=>Math.abs(n-o)<a+r),e=(n,s,r,o,a)=>Oh.push({id:Oh.length,type:n,x:s,z:r,ry:o,s:a,r:n==="lamp"?.4:.6*a,solid:!1});for(let[n,s]of rr)for(let r=-178,o=0;r<112;r+=27,o++)if(t(r,_o,3)){let a=o%2?1:-1;e("lamp",n+a*(s+.8),r,-a*Math.PI/2,1)}for(let[n,s]of _o)for(let r=-178,o=0;r<182;r+=27,o++)if(t(r,rr,3)){let a=o%2?1:-1;e("lamp",r,n+a*(s+.8),a>0?Math.PI:0,1)}for(let n=-178;n<182;n+=22)t(n,rr,2)&&e("lamp",n,115,Math.PI,1);for(let n=0;n<18;n++){let s=n/18*6.283;Math.abs(Math.cos(s))<=.94&&Math.abs(Math.sin(s))<=.94&&e("tree",hn.x+Math.cos(s)*27,hn.z+Math.sin(s)*27,0,1)}for(let n=0;n<30;n++)e("tree",Gi.x0+5+i()*(Gi.x1-Gi.x0-10),Gi.z0+5+i()*(Gi.z1-Gi.z0-10),0,1+i()*.6)}var Pp={n:160,cell:4,x0:-320,z0:-320},Se=Pp.n,Wi=(i,t)=>t*Se+i,Ip=(i,t)=>{let e=Math.floor((i+320)/4),n=Math.floor((t+320)/4);return e<0||n<0||e>=Se||n>=Se?-1:Wi(e,n)},Dp=i=>i%Se*4-318,Lp=i=>Math.floor(i/Se)*4-318,Np=(i,t,e)=>{for(let n of bo)if(i>n.x0-e&&i<n.x1+e&&t>n.z0-e&&t<n.z1+e)return!0;return!1},Ly=4;function zh(i,t){for(let e=0;e<vo.length;e++){let n=vo[e],s=(i-n.x)*n.d[0]+(t-n.z)*n.d[1],r=Math.abs((i-n.x)*n.d[1])+Math.abs((t-n.z)*n.d[0]);if(s>0&&r<=n.half+Ly)return e}return-1}function Up(i,t,e){if(Math.abs(i)<=An-e&&t>=-An+e&&t<=Sp[0]-e)return!0;for(let n of wp)if(Math.abs(i-n.x)<=n.half+.5-e&&t>=n.z0-2*e-1&&t<=n.z1-e)return!0;for(let[n,s,r]of Ep){let o=r?i:t,a=r?t-s:i-n,l=Math.sign(r?n:s),c=o*l;if(Math.abs(a)<=8-e&&c>=An-2*e-1&&c<=192-e)return!0}return!1}function Fp(i,t){return zh(i,t)<0&&!Up(i,t,0)?!1:Math.hypot(i-hn.x,t-hn.z)>=hn.r&&!Np(i,t,0)}var Rn={...Pp,walk:new Uint8Array(Se*Se),zone:new Uint8Array(Se*Se).fill(255),solid:new Uint8Array(Se*Se),outside:new Uint8Array(Se*Se),gate:new Uint8Array(Se*Se).fill(255),nav:new Uint8Array(Se*Se)},Op=Array.from({length:Se*Se},()=>null);for(let i of bo)for(let t=Math.floor((i.z0+316)/4);t<=Math.floor((i.z1+324)/4);t++)for(let e=Math.floor((i.x0+316)/4);e<=Math.floor((i.x1+324)/4);e++)(Op[Wi(e,t)]??=[]).push(i);function Bp(i,t,e){if(!Up(i,t,e)||Math.hypot(i-hn.x,t-hn.z)<hn.r+e)return!1;let n=Op[Ip(i,t)];if(n){for(let s of n)if(i>s.x0-e&&i<s.x1+e&&t>s.z0-e&&t<s.z1+e)return!1}return!0}var zp=vo.map(()=>({wall:[],front:[],approach:[],spawn:[]})),Bh=[84,136];for(let i=0;i<Se*Se;i++){let t=Dp(i),e=Lp(i),n=zh(t,e);if(Rn.walk[i]=Fp(t,e)?1:0,Rn.zone[i]=yo(t,e),Rn.solid[i]=Np(t,e,0)||Math.hypot(t-hn.x,e-hn.z)<hn.r?1:0,Rn.nav[i]=Bp(t,e,2.5)?1:0,n>=0&&Rn.walk[i]){let s=vo[n],r=(t-s.x)*s.d[0]+(e-s.z)*s.d[1],o=zp[n];if(r>Bh[1]){Rn.walk[i]=0;continue}Rn.outside[i]=1,o.approach.push(i),r<4?(o.wall.push(i),Rn.gate[i]=n):r<8&&o.front.push(i),r>=Bh[0]&&o.spawn.push(i)}}var kp=[];{let i=(n,s,r)=>{let o=null;for(let a=0;a<=Se;a++){let l=a<Se&&Rn.walk[n(a)]&&!Rn.walk[s(a)]&&!Rn.solid[s(a)];l&&o===null&&(o=a),!l&&o!==null&&(kp.push(r(o*4-320,a*4-320)),o=null)}},t=(-An+320)/4,e=(An+320)/4-1;i(n=>Wi(n,t),n=>Wi(n,t-1),(n,s)=>[n,-An,s,-An]),i(n=>Wi(t,n),n=>Wi(t-1,n),(n,s)=>[-An,n,-An,s]),i(n=>Wi(e,n),n=>Wi(e+1,n),(n,s)=>[An,n,An,s])}var Hp={RV:rr,RH:_o,EDGE:hs,LINE:An,CANAL:Sp,BRIDGES:wp,TOWER:hn,GATES:vo,MID:Py,BLOCKED:Ep,BX:mo,BZ:go,HOSPITAL:Nh,PARK:Uh,FLOOR_H:Rp,CORE_ZONE:Iy,SPAWN_DEPTH:Bh,zones:Vi,buildings:bo,lots:Cp,helipad:Hl,park:Gi,depots:Dy,props:Oh,fences:kp,grid:Rn,gateCells:zp,walkable:Fp,unitFree:Bp,zoneAt:yo,approachAt:zh,cellOf:Ip,cellX:Dp,cellZ:Lp};var Mo=[-1,1],Vl=Math.PI;function kh(i,{team:t}){let e=new xe;e.shadow(0,0,3.1,4.3,.8),e.throwLight(i.lamp,i.lampThrow,-1.55,3.3,2.6,9),e.throwLight(i.lamp,i.lampThrow,1.55,3.3,2.6,9),e.pool(i.tail,i.tailPool,0,-4.1,2.6,1.3);for(let o of Mo){e.side("rubber",it.rubber,[[-3.15,.5],[-2.8,.08],[2.45,.08],[3.25,.62],[3.3,.95],[2.95,1.2],[-3.05,1.2],[-3.3,.9]],Math.min(o*1.3,o*2.06),Math.max(o*1.3,o*2.06),.05);for(let a of[2.7,-2.68]){e.bone("link"+(a>0?"F":"R")+(o<0?"L":"R"),"root",o*1.68,.7,a);for(let l=0;l<7;l++)e.push(o*1.68,.7,a,0,l/7*Vl*2).cbox("dark",i.steel,0,.53,0,.8,.13,.2,0).pop()}e.on("root")}e.bone("hull","root",0,.55,0);for(let o of Mo)[[-2.42,1.5],[-.86,1.5],[.7,1.5],[2.22,1.42]].forEach(([a,l],c)=>{let h=o<0&&c===2;e.push(o*2.2,h?.5:.42,a,0,h?.05:0,o*(h?.2:.07)).plan("paint",c%2?i.hullDark:i.hull,De(-.05,.05,-l/2,l/2),[[0,0],[.8*i.skirt,0],[.86*i.skirt,.02]]).pop()}),e.plan("paint",i.hullDark,[[o*1.25,-2.95],[o*2.2,-2.95],[o*2.2,2.4],[o*1.98,2.86],[o*1.25,2.86]],[[1.18,0],[1.27,0],[1.3,.04]]),e.cbox("dark",i.metal,o*1.68,1.28,2.62,.46,.3,.4,.06),e.cbox("glow",i.lamp,o*1.68,1.36,2.83,.3,.15,.04,0),e.halo(i.lamp,i.lampHalo,o*1.68,1.43,2.94,.5,.003),e.cbox("glow",i.tail,o*1.85,1.3,-2.94,.26,.1,.05,0),e.cbox("paint",i.hullDark,o*1.8,1.28,-2.1,.62,.3,1.35,.05);e.side("paint",[i.deep,i.hull,i.deep],[[-3.05,.45],[2.5,.45],[3.42,.98],[3.3,1.16],[1.75,1.62],[-2.7,1.62],[-3.25,1.35]],-1.32,1.32,.1),e.cbox("paint",i.hull,1.86,1.28,.55,.5,.22,1.5,.04);for(let o=-2;o<=2;o++)e.push(o*.37,1.42,2.42,0,.285).cbox("dark",i.metal,0,0,0,.3,.12,.42,.03).pop();for(let o of Mo)e.push(o*.92,1.06,3.38,0,1.2).cbox("dark",i.steel,0,-.05,0,.14,.16,.22,0).pop();e.push(-.72,1.62,1.28).lathe("paint",[i.deep,i.hullDark],[[.34,0],[.34,.08],[0,.1]],9).pop(),e.cbox("dark",it.pitch,.62,1.6,1.25,.95,.03,.62,0);for(let o=0;o<4;o++)e.push(.62,1.63,1.02+o*.155,0,-.5).cbox("dark",i.steel,0,0,0,.9,.02,.09,0).pop();e.tube("dark",i.metal,[-1.5,1.34,2.5],[-1.62,1.34,-1.4],.045,.045,4),e.cbox("dark",it.pitch,0,1.45,-3.02,1.9,.16,.3,0);let n=-.85;e.bone("turret","hull",0,1.62,n),e.push(0,1.62-1.62*i.turret,n,0,0,0,i.turret),e.push(0,1.58,0).lathe("dark",it.pitch,[[1.35,0],[1.35,.16]],14).pop();let s=[[-.72,1.72],[-1.52,.62],[-1.6,-1.15],[-1.12,-1.85],[1.12,-1.85],[1.6,-1.15],[1.52,.62],[.72,1.72]];e.plan("paint",[i.hullDark,i.hull,i.hull],s,[[1.7,.3],[1.98,0],[2.38,.22],[2.44,.3]],{cap:i.hull});let r=[[-.98,.82],[-1.2,.4],[-1.22,-1],[-.82,-1.5],[.82,-1.5],[1.22,-1],[1.2,.4],[.98,.82]].map(ls(i.teamArea,0,-.34));e.plan("paint",t,r,[[2.43,0],[2.49,.03]]),e.plan("paint",i.hullDark,[[-.8,.72],[.8,.72],[.5,1.3],[-.5,1.3]],[[2.42,0],[2.56,.05]]),e.push(-.5,2.44,-1).lathe("dark",[i.metal,i.hullDark,i.deep],[[.36,0],[.34,.18],[.25,.24],[0,.24]],9).pop(),e.cbox("paint",i.hullDark,0,2.46,-.12,2.1,.05,.1,0),e.cbox("dark",i.metal,1.16,2.2,.42,.36,.42,.5,.05),e.push(1.16,2.6,.5,0,Vl/2+.1).lathe("dark",[i.metal,i.steel],[[.13,-.2],[.17,.1],[.14,.13]],7).pop(),e.push(1.16,2.6,.5,0,Vl/2+.1).lathe("glow",i.lamp,[[.14,.11],[0,.12]],7).pop();for(let o of Mo)e.push(o*1.55,2,.35,-o*.55,0,0).cbox("dark",i.metal,0,0,0,.2,.26,.5,.04).pop();e.cbox("dark",i.deep,0,1.92,-2.12,2,.34,.5,.04),e.tube("cloth",i.cloth,[-.92,2.36,-2.1],[.5,2.36,-2.1],.2,.2,7),e.cbox("cloth",i.hullDark,.8,2.24,-2.12,.4,.26,.42,.06),e.tube("dark",i.metal,[-1.2,2.35,-1.55],[-1.36,4.3,-2.1],.022,.01,3),e.bone("gun","turret",0,2.04,1.1),e.cbox("dark",i.metal,0,1.76,1.55,1.66,.56,.62,.1);for(let o of Mo)e.bone(o<0?"barrelL":"barrelR","gun",o*.45,2.05,1.7),e.push(o*.45,2.05,1.75,0,Vl/2).lathe("metal",[i.hull,i.hull,i.steel,i.steel,i.steel,i.metal,i.steel,it.pitch],[[.25,0],[.23,1.45],[.15,1.5],[.13,4.1],[.23,4.14],[.23,4.75],[.17,4.8],[0,4.7]].map(([a,l])=>[a*i.gunThick,l*i.gunLength]),7).pop();return e.pop(),e.occlude(.2).done("hard",{at:{muzzle:[0,0,4.9*i.gunLength*i.turret]}})}var vi=[-1,1],Gl=Math.PI;function Hh(i,{team:t}){let e=new xe;e.shadow(0,0,1.9,5,.8),e.throwLight(i.lamp,i.lampThrow,-.8,4.2,2.1,9),e.throwLight(i.lamp,i.lampThrow,.8,4.2,2.1,9),e.pool(i.warn,i.warnPool,0,-4.6,2.6,1.7),e.bone("hull","root",0,.75,0),e.cbox("dark",i.metal,0,.8,-.2,.95,.3,8,.04),e.side("paint",[i.deep,i.hull,i.deep],[[2.25,.82],[4.2,.82],[4.4,1.2],[4.32,1.72],[3.62,2.5],[2.5,2.58],[2.25,2.4]],-1.16,1.16,.1),e.loft("glass",it.glassDark,[[[-.98,1.8,4.28],[.98,1.8,4.28],[.86,2.43,3.71],[-.86,2.43,3.71]],[[-.98,1.84,4.32],[.98,1.84,4.32],[.86,2.47,3.75],[-.86,2.47,3.75]]]);for(let l of vi)e.plan("glass",it.glassDark,[[l*1.1,2.75],[l*1.18,2.75],[l*1.18,3.65],[l*1.1,3.65]],[[1.75,0],[2.3,0]]),e.cbox("dark",i.metal,l*1.34,1.85,3.75,.16,.42,.1,0),e.cbox("glow",i.lamp,l*.82,1.08,4.4,.26,.16,.08,0),e.halo(i.lamp,i.lampHalo,l*.82,1.16,4.52,.5,.003),e.cbox("dark",i.metal,l*1,.62,4.3,.42,.28,.42,.05);e.cbox("dark",i.metal,0,.7,4.42,2.2,.3,.2,.05),e.plan("paint",t,De(-.8,.8,2.62,3.42,.1).map(ls(i.teamArea,0,3.02)),[[2.52,0],[2.6,.03]]),e.cbox("dark",i.deep,0,2.5,2.44,1.5,.14,.16,.03),e.cbox("dark",i.deep,0,1.08,.55,1.9,.14,3.1,.03),e.push(-.32,1.22,.95).lathe("rubber",[it.rubber,it.rubber,i.steel],[[.6,0],[.6,.24],[.4,.33],[0,.24]],11).pop();for(let l of vi)e.tube("dark",i.metal,[l*.98,1.1,1.95],[l*.98,2.75,1.9],.1,.09,6,!0,it.pitch);e.push(-1,.72,.15,0,Gl/2).lathe("metal",[i.hullDark,i.metal],[[.32,0],[.32,1.7],[0,1.72]],9).pop(),e.push(-1,.72,.15,0,Gl/2).lathe("metal",i.metal,[[0,0],[.32,0]],9).pop(),e.cbox("paint",i.hullDark,1,.72,1,.52,.62,1.6,.05),e.cbox("cloth",i.cloth,.72,1.22,-.3,.55,.34,.8,.07),e.cbox("paint",i.hull,.78,1.22,1.25,.55,.3,.6,.05);for(let l of vi)e.plan("paint",i.hullDark,[[l*.72,-3.75],[l*1.36,-3.55],[l*1.36,-.85],[l*.72,-.65]],[[1.3,0],[1.38,0],[1.42,.04]]),e.cbox("glow",i.tail,l*1.08,1.12,-4.12,.2,.1,.05,0),e.push(l*1.05,.3,-4,0,0,l*.12).cbox("dark",i.steel,0,0,0,.16,1,.18,0).pop(),e.cbox("dark",i.metal,l*1.12,.2,-4,.4,.1,.4,.03);e.push(0,1.05,-2.3).lathe("dark",[it.pitch,i.metal],[[.95,0],[.95,.22],[.7,.3]],12).pop(),[3.05,-1.45,-2.95].forEach((l,c)=>vi.forEach(h=>{e.bone("wheel"+c+(h<0?"L":"R"),"root",h*1,.63,l);let p=h*(c?.82:.95);e.push(p,.63,l,0,0,-h*Gl/2).lathe("rubber",[it.rubber,it.rubber,i.metal],[[.63,0],[.63,.34],[.46,.42],[0,.34]],10).cbox("dark",i.steel,0,.34,0,.16,.07,.8,0).pop()})),e.bone("launcher","hull",0,1.35,-2.3),e.cbox("dark",i.deep,0,1.32,-2.75,1.5,.5,1.5,.08);for(let l of vi)e.side("dark",i.metal,[[-3.75,1.4],[-2.2,1.4],[-2.9,2.3],[-3.6,2.3]],Math.min(l*.8,l*.98),Math.max(l*.8,l*.98));for(let l of vi)e.tube("metal",i.steel,[l*.55,1.75,-2.25],[l*.55,3,-1.35],.09,.07,5);e.bone("box","launcher",0,1.8,-3.3),e.push(0,1.8-1.8*i.box,-3.3+3.3*i.box,0,0,0,i.box);let n=-4.05,s=-.35,r=1.32,o=1.55;e.side("paint",i.hullDark,[[n,o],[s-.1,o],[s-.1,o+1.42],[n,o+1.42]],-r,r,.07);for(let l of vi)e.cbox("paint",i.hull,l*(r+.02),o+.5,-2.6,.1,.4,2.2,.03);e.plan("paint",t,De(-1.08,1.08,-3.75,-1.95,.16).map(ls(i.teamArea,0,-2.85)),[[o+1.39,0],[o+1.45,.03]]);for(let l of vi)e.cbox("dark",i.metal,l*.98,o+1.4,-1.2,.12,.09,1.1,.02);e.cbox("dark",it.pitch,0,o+.1,s-.16,2.42,1.22,.1,0),e.cbox("dark",i.metal,0,o-.06,s-.62,2.78,1.56,.2,.05);let a=[];[5,4,5].forEach((l,c)=>{for(let h=0;h<l;h++)a.push([(h-(l-1)/2)*.49,o+.29+c*.42])});for(let[l,c]of a)e.push(l,c,s-.1,0,Gl/2).lathe("dark",[i.steel,it.pitch],[[.235*i.tube,.1],[.175*i.tube,.13],[0,-.02]],6,{off:.5}).pop();e.cbox("dark",it.pitch,0,o+.12,n-.06,2.2,1.15,.1,0);for(let l of vi)e.cbox("dark",i.metal,l*1.05,o+1.4,n+.16,.26,.07,.26,0),e.push(l*1.05,o+1.46,n+.16).lathe("glow",i.warn,[[.1,0],[.09,.13],[0,.17]],6).pop(),e.halo(i.warn,i.warnHalo,l*1.05,o+1.55,n+.16,.45,.003);return e.pop(),e.occlude(.2).done("hard",{rest:{box:[-.5,0,0]},at:{muzzle:[0,.45*i.box,3.1*i.box],breech:[0,.45*i.box,-1.1*i.box]}})}var Wl={id:"unit.drone",note:"\u706F\u82AF\u5C0F\u961F\u7684\u65E0\u4EBA\u673A\uFF1A\u6D45\u8272\u5341\u5B57\u673A\u8EAB\u3001\u56DB\u4E2A\u5706\u5F62\u6868\u5F71\u3001\u80CC\u4E0A\u4E00\u6761\u961F\u4F0D\u8272\u3001\u673A\u8179\u4E00\u76CF\u6696\u767D\u706F\u3002\u5B83\u548C\u5C0F\u961F\u662F\u540C\u4E00\u4E2A\u6A21\u578B\uFF0C\u4E0D\u591A\u5360\u4E00\u6B21\u7ED8\u5236\uFF1B\u6539\u5B8C\u8981\u8FDE unit.wick \u4E00\u8D77\u91CD\u65B0\u70D8\u7119\u3002",params:{hull:{name:"\u673A\u8EAB",color:"gunPale"},arm:{name:"\u673A\u81C2",color:"gunGrey"},dark:{name:"\u7535\u673A\u3001\u955C\u5934\u3001\u67AA",color:"gunmetal"},blur:{name:"\u6868\u5F71",color:"rotorBlur"},lamp:{name:"\u673A\u8179\u706F",color:"droneLamp"},span:{name:"\u673A\u8EAB\u5BF9\u89D2\u5BBD\uFF08\u7C73\uFF09",v:1.9,min:1.2,max:3,step:.05},body:{name:"\u673A\u8EAB\u5927\u5C0F",v:1.15,min:.7,max:1.8,step:.05},rotor:{name:"\u6868\u5F71\u534A\u5F84\uFF08\u7C73\uFF09",v:.5,min:.3,max:.9,step:.01},blurK:{name:"\u6868\u5F71\u6D53\u6DE1",v:.32,min:0,max:1,step:.01},lampHalo:{name:"\u706F\u7684\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.05},lampSize:{name:"\u706F\u7684\u5149\u6655\u5927\u5C0F\uFF08\u7C73\uFF09",v:.34,min:.1,max:1,step:.01}}};function Vh(i,t,e,n,s,r,o){let a=t.span/2,l=a*.72,c=t.body;i.push(n,s,r),i.plan("paint",[t.hull,t.hull],[[-.2,.42],[.2,.42],[.27,.1],[.2,-.46],[-.2,-.46],[-.27,.1]].map(([h,p])=>[h*c,p*c]),o?[[-.1*c,0],[.14*c,.05]]:[[-.12*c,.04],[.04*c,0],[.16*c,.07]]),i.cbox("paint",e,0,.15*c,-.1*c,.16*c,.04,.5*c,0);for(let[h,p]of[[-1,1],[1,1],[-1,-1],[1,-1]])i.tube("metal",t.arm,[h*.16*c,.05,p*.2*c],[h*l,.08,p*l],.055,.04,3),o||i.push(h*l,.02,p*l).lathe("dark",[t.dark,t.dark],[[.09,0],[.08,.16],[0,.18]],4).pop(),i.decal(4,t.blur,t.blurK,h*l,.2,p*l,t.rotor,t.rotor);return i.cbox("dark",t.dark,0,-.26*c,.2*c,.2*c,.16*c,.22*c,0),o||i.tube("metal",t.dark,[.1,-.16*c,.2*c],[.1,-.16*c,.82*c],.035,.03,3),i.cbox("glowS",t.lamp,0,-.2*c,.33*c,.15,.11,.06,0),i.halo(t.lamp,t.lampHalo,0,-.14*c,.4*c,t.lampSize,.0016),i.pop()}var Gh=Ol(Wl);function Wh(i,{team:t,lite:e}){let n=new xe;return n.bone("drone","root",0,0,0),Vh(n,i,t,0,0,0,e),n.occlude(.13,.6).done("hard",{at:{}})}var Uy=[-1,1],So=Math.PI,us=[[.5,2.5,0],[-2.75,-.1,1],[2.8,-.45,1],[-.65,-2.8,0]],Gp=["gunner","rocketeer","operator","medic"],Xh=[2.2,4.1,-1.3];function Fy(i,t,e,n,s,r){let o=new ct(t),a=(c,h)=>[Math.cos(h/r*2*So)*c,.07,Math.sin(h/r*2*So)*c],l=[[e,0],[e,0],[e,0]];for(let c=0;c<r;c++)i.fxTri([a(n,c),a(s,c+1),a(s,c)],l,7,o),i.fxTri([a(n,c),a(n,c+1),a(s,c+1)],l,7,o)}function Vp(i,t,e,n,s,r,o){let a=(c,h)=>new L(...e).addScaledVector(n,c).addScaledVector(s,h),l=(c,h,p,d)=>[[a(c,p),a(h,p),a(h,d),t],[a(c,p),a(h,d),a(c,d),t]];i.emit("cloth",[...l(-o,o,-r,r),...l(-r,-o,-o,o),...l(o,r,-o,o)])}function qh(i,{team:t,lite:e}){let n=new xe,s=[],r=null,o=null,a=null,l=null,c=(...m)=>new L(...m),h=e?3:4,p=(m,x,g,f,u)=>(n.cbox("metal",i.gunBody,m,x-.08,g+.3*f,.14,.17,.78*f,0),u!==null&&!e&&n.cbox("dark",i.metal,m,x-.26,g+.3*f,.08,.2,.12,0),u&&!e&&n.cbox("dark",i.metal,m,x+.09,g+.3*f,.08,.08,.26,0),n.tube("metal",i.barrel,[m,x+.02,g+.68*f],[m,x+.02,g+1.28*f],.058,.05,3),[m,x+.02-1.36,g+1.3*f-.05]);us.forEach(([m,x],g)=>{let f=g===0,u=g===1,y=g===2,M=g===3,v="m"+g,T=f?i.gunnerWide:u?i.rocketSlim:1,E=i.helmet,_=i.gun,b=R=>R*T;n.push(m,0,x,0,0,0,i.size),n.bone(v,"root",0,0,0),n.shadow(0,0,.95,.95,.7),n.pool(i.lantern,i.lanternPool,0,-.25,1.6,1.6),Fy(n,t,i.ring,.74,.86,e?8:12),n.bone(v+"body",v,0,0,0);for(let R of Uy){let D=R<0?"L":"R",O=b(.15);n.bone(v+"thigh"+D,v+"body",R*.13,.9,0),n.loft("cloth",i.deep,[De(R*O-.12,R*O+.12,-.13,.13),De(R*O-.09,R*O+.09,-.1,.11)].map((P,k)=>P.map(([H,V])=>[H,k?.44:.98,V])),{cap:!1}),n.bone(v+"shin"+D,v+"thigh"+D,R*.14,.48,0),n.loft("cloth",i.deep,[De(R*O-.1,R*O+.1,-.1,.1),De(R*O-.075,R*O+.075,-.08,.08)].map((P,k)=>P.map(([H,V])=>[H,k?.1:.5,V])),{cap:!1}),e||n.cbox("rubber",it.pitch,R*O,0,.05,.18,.15,.37,0)}n.bone(v+"torso",v+"body",0,.92,0),n.loft("cloth",i.jacket,[De(-b(.23),b(.23),-.16,.17),De(-b(.27),b(.27),-.17,.18)].map((R,D)=>R.map(([O,P])=>[O,D?1.26:.84,P])),{cap:!1}),n.plan("cloth",[i.jacket,t],De(-b(.49),b(.49),-.36,.3,.13),[[1.12,-.03],[1.46-.2*i.teamBand,.02],[1.54,.15]],{cap:i.jacket});let I=M?i.medicDark:i.helmetCol;if(n.push(0,0,.04).lathe("paint",[it.humanSkin,it.pitch,I,I],[[.12,1.48],[.17*E,1.62],[.29*E,1.66],[.23*E,1.66+.17*E],[0,1.66+.28*E]],e?5:6).pop(),M&&Vp(n,i.cross,[0,1.7+.28*E,.04],c(1,0,0),c(0,0,-1),.26*E,.085*E),f)n.push(0,1.17,-.3,0,-So/2).lathe("metal",[i.drum,i.drum,i.drumLid],[[.36*i.drumSize,0],[.4*i.drumSize,.1],[.36*i.drumSize,.26],[0,.28]],6,{flat:!0}).pop(),n.bone("belt",v+"torso",b(.34),1.08,-.36),n.tube("metal",i.brass,[b(.34),1.08,-.36],[b(.52),.98,.06],.065,.06,3),n.tube("metal",i.brass,[b(.52),.98,.06],[.32,1.14,.5],.06,.055,3),n.on(v+"torso");else if(y){n.cbox("paint",i.pack,0,1,-.38,.5,.5,.24,e?0:.05),n.tube("metal",i.steel,[-.18,1.45,-.4],[-.24,2.2,-.46],.026,.02,3),e||n.tube("metal",i.steel,[-.24,2.2,-.46],[-.42,1.5+i.aerial,-.8],.02,.014,3);let R=[[-.33,1.5+.66*i.aerial,-.63],[-.42,1.5+i.aerial,-.8],[-.5,1.5+.8*i.aerial,-1.5]].map(D=>c(...D));n.emit("cloth",[[R[0],R[1],R[2],t],[R[0],R[2],R[1],t]])}else if(M){let R=i.medicPack,D=.33*R,O=1.42-.74*R,P=1.5,k=-.2,H=k-.38*R;n.loft("cloth",i.medicDark,[[[-D,O,k],[D,O,k],[D,O,H-.06],[-D,O,H-.06]],[[-D,P,k],[D,P,k],[D,P,H+.08],[-D,P,H+.08]]],{cap:i.cross});let V=c(0,P-O,.14).normalize();Vp(n,i.cross,[0,(O+P)/2,H+.01-.015],c(-1,0,0),V,D*.92,D*.3)}else n.cbox("cloth",i.pack,0,.92,-.32,.34,.5,.18,0);{let R=f?-b(.34):.24,D=f?-.34:-.5,O=f?1.6:1.34;M||(n.cbox("glowS",i.lantern,R,O,D,.12,.16,.12,0),e||n.cbox("dark",it.pitch,R,O+.16,D,.16,.05,.16,0),n.halo(i.lantern,i.lanternHalo,R,O+.08,D,i.lanternSize,.0024))}n.bone(v+"arms",v+"torso",0,1.36,.05);let A=(R,D,O)=>{n.tube("cloth",i.jacket,[R*b(.34),1.4,.02],D,.105,.085,h),n.tube("cloth",i.jacket,D,O,.085,.06,h)};if(f){A(-1,[-b(.44),1.14,.22],[-.02,1.2,.74]),A(1,[b(.46),1.08,.1],[.18,1.12,.34]),n.bone("rifle",v+"torso",.1,1.22,.3+.3),s[g]=p(.1,1.22,.3,_*.92,null);let R=.14,D=1.12,O=_,P=.42;n.bone("gat",v+"torso",R,D,P+.12),n.cbox("paint",i.gunBody,R,D-.17*O,P+.12,.3*O,.34*O,.62,e?0:.05),e||n.cbox("dark",i.metal,R,D+.17*O,P+.02,.08,.1,.34,0);let k=1.12*O,H=P+.43,V=.105*O;n.bone("barrels","gat",R,D,H);let et=e?3:6;for(let $=0;$<et;$++){let nt=$/et*So*2,Mt=Math.cos(nt)*V,Dt=Math.sin(nt)*V,U=e?1.6:1;n.tube("metal",$%2?i.barrel:i.metal,[R+Mt,D+Dt,H],[R+Mt,D+Dt,H+k],.05*O*U,.048*O*U,3,!e,it.pitch)}for(let $ of e?[.93]:[.34,.93])n.tube("metal",i.steel,[R,D,H+k*$],[R,D,H+k*$+.07],V*1.5,V*1.5,e?5:6,$>.5,i.steel);o=[R,D-1.36,H+k],r=[R-.2*O,D-1.4,P+.1],n.bone("stand",v,R,0,1);let Y=[R,.78,1];for(let[$,nt]of[[-.5,.42],[.5,.42],[0,-.55]])n.tube("metal",i.metal,Y,[R+$,0,1+nt],.045,.03,3);e||n.cbox("dark",i.metal,R,.72,1,.16,.14,.2,0)}else if(u){A(1,[b(.46),1.1,.14],[.16,1.18,.36]),A(-1,[-b(.42),1.1,.2],[-.02,1.2,.3+.36*_]),n.bone("rifle1",v+"torso",.1,1.22,.3+.3),s[g]=p(.1,1.22,.3,_,null);let P=.34,k=1.62,H=-.95*i.tube,V=.82*i.tube,et=i.bore,Y=e?5:6;n.bone("tube",v+"torso",P,k,.1),n.tube("paint",i.tubeCol,[P,k,H],[P,k,V],et,et,Y),n.tube("dark",i.metal,[P,k,H],[P,k,H-.26],et,et*1.75,Y,!0,it.pitch),e||(n.tube("paint",i.brass,[P,k,V*.28],[P,k,V*.28+.16],et*1.16,et*1.16,Y),n.cbox("dark",i.metal,P-.14,k+.08,.3,.07,.2,.16,0)),n.cbox("dark",i.metal,.2,1.16,.34,.09,k-1.18,.11,0),e||n.cbox("dark",i.metal,.14,1.18,.76,.09,k-1.2,.1,0),n.bone("round","tube",P,k,V),n.push(P,k,V,0,So/2).lathe("metal",[i.brass,i.brass,i.metal],[[et*.8,-.02],[et*1.75,.2],[et*1.5,.34],[0,.74]],Y).pop(),a=[P,k-1.36,V+.6],l=[P,k-1.36,H-.3]}else{let R=_*(y?.8:.86),D=.1,O=1.22,P=.3;A(1,[b(.42),1.1,.14],[.14,1.16,.36]),y&&n.bone("sign",v+"arms",-.34,1.38,.04),A(-1,[-b(.4),1.1,.2],[-.02,1.2,.3+.36*R]),M?n.bone("rifle3",v+"torso",D,O,P+.3):n.on(v+"arms"),s[g]=p(D,O,P,R,M?null:!1)}{let R=[.1,1.12,.3+.85*_];n.on(v+"arms"),n.halo(Gh.lamp,i.torchGlow,...R,.16)}n.pop()});{let m=n.f,x=m.p.length/3,g=[0,1,3,0,3,2],f=new ct(t);for(let u=0;u<6;u+=3)n.fxTri(g.slice(u,u+3).map(y=>[us[y][0],.055,us[y][1]]),[0,1,2].map(()=>[i.field,0]),8,f);g.forEach((u,y)=>{m.i[(x+y)*4]=n.idx("m"+u)})}n.bone("drone","root",...Xh),Vh(n,Gh,t,...Xh,e);let d=m=>m.map(x=>x*i.size);return n.occlude(.13,.75).done("hard",{at:{size:i.size,muzzle:s.map(d),big:d(o),eject:d(r),tube:d(a),breech:d(l),perch:Xh}})}var Wp=[-1,1],fs=Math.PI;function Yh(i,{team:t}){let e=i.ductOut,n=i.duct,s=new xe;s.bone("ground","root",0,0,0),s.shadow(0,0,4.4,2.6,.5),s.pool(i.beam,i.beamPool,0,2.2,4.4,4.4),s.bone("body","root",0,0,0);let r=(o,a,l,c,h=.32)=>{let p=c-l,d=l+p*.5;return[[-a*.55,l,o],[a*.55,l,o],[a,d-p*h*.5,o],[a,d+p*h*.35,o],[a*.5,c,o],[-a*.5,c,o],[-a,d+p*h*.35,o],[-a,d-p*h*.5,o]]};s.loft("paint",[i.hullDark,i.hull,i.hull,i.hullDark,i.hullDark,i.metal],[r(3.15,.16,-.42,-.12),r(2.7,.42,-.62,.12),r(1.5,.66,-.75,.66),r(-.3,.74,-.7,.78),r(-1.7,.5,-.42,.6),r(-2.5,.2,0,.42),r(-6.4,.09,.22,.4)]),s.loft("glass",it.glassDark,[[[-.24,.12,2.72],[.24,.12,2.72],[.45,.24,2.3],[.33,.72,1.5],[-.33,.72,1.5],[-.45,.24,2.3]],[[-.18,.22,2.6],[.18,.22,2.6],[.36,.36,2.2],[.25,.84,1.42],[-.25,.84,1.42],[-.36,.36,2.2]]]),s.plan("paint",t,[[-.3,.95],[.3,.95],[.36,-.9],[.12,-1.9],[-.12,-1.9],[-.36,-.9]].map(ls(i.teamArea,0,-.4)),[[.74,0],[.84,.05]]),s.cbox("dark",it.pitch,0,.83,.55,.36,.1,.5,.02);for(let o of Wp){let a=o*e;s.loft("paint",i.hullDark,[[-.55,.1,-.25,.1],[.55,.1,.55,.1]].map((l,c)=>{let h=c?o*.95:o*.5;return[[h,.05,.8-c*.25],[h,.38,.6-c*.2],[h,.38,-.75+c*.2],[h,.05,-.9+c*.25]]}),{cap:!1}),s.push(a,0,0),s.bone(o<0?"ductL":"ductR","body",0,0,0),s.lathe("paint",[i.hullDark,i.hull,t,i.deep,it.pitch],[[n-.14,-.34],[n,.02],[n-.05,.36],[n-.27,.46],[n-.36,.3],[n-.3,-.34]],22);for(let l=0;l<3;l++){let c=l*2*fs/3+(o>0?.5:-.5)+fs/2;s.tube("dark",i.metal,[0,-.12,0],[Math.cos(c)*(n-.3),-.12,Math.sin(c)*(n-.3)],.06,.05,4)}s.lathe("dark",[i.metal,i.metal],[[.26,-.3],[.3,.1]],8),s.cbox("glow",o<0?it.navRed:it.navWhite,o*(n+.02),.02,0,.1,.14,.24,0),s.halo(o<0?it.navRed:it.navWhite,i.navHalo,o*(n+.1),.09,0,.4,.003),s.pop(),s.bone(o<0?"rotorL":"rotorR",o<0?"ductL":"ductR",a,.16,0),s.push(a,.16,0);for(let l=0;l<4;l++){let c=l*fs/2;s.push(0,0,0,c),s.loft("dark",i.metal,[[[.2,.09,-.1],[.2,.13,-.1],[.2,0,.14],[.2,-.04,.14]],[[n-.4,.05,-.17],[n-.4,.08,-.17],[n-.4,0,.16],[n-.4,-.03,.16]]]),s.pop()}s.lathe("dark",[i.steel,t],[[.3,-.02],[.24,.2],[0,.3]],8),s.decal(4,it.rotorBlur,.1,0,.1,0,n-.32,n-.32),s.pop(),s.on("body"),s.push(o*.1,.3,-6.05,0,0,-o*.75).loft("paint",i.hull,[[[-.03,0,.45],[.03,0,.45],[.03,0,-.4],[-.03,0,-.4]],[[-.03,1.25,-.25],[.03,1.25,-.25],[.03,1.25,-.75],[-.03,1.25,-.75]]]).pop(),s.cbox("paint",i.hullDark,o*.82,-.52,.1,.62,.12,.7,.03),s.push(o*1.12,-.8,-.85,0,fs/2).lathe("paint",[i.hullDark,i.hull,i.hull,t,i.metal],[[0,0],[.24,.08],[.36,.3],[.36,1.55],[.36,1.75],[.33,1.8]],10).lathe("dark",it.pitch,[[.33,1.8],[0,1.77]],10).pop();for(let l=0;l<7;l++){let c=l*fs/3,h=l?.21:0;s.push(o*1.12+Math.cos(c)*h,-.8+Math.sin(c)*h,.93,0,fs/2).lathe("metal",i.steel,[[.085,0],[.07,.05]],6).pop()}}s.cbox("dark",it.pitch,0,-.86,1.15,.4,.16,.4,0),s.push(0,-.84,1.15,0,fs).lathe("glow",i.beam,[[.17,0],[.15,.08],[0,.1]],8).pop(),s.bone("gun","body",0,-.62,2.1),s.push(0,-.95,2.1).lathe("dark",[it.pitch,i.metal,i.metal],[[0,0],[.2,.04],[.26,.2],[.2,.36]],8).pop();for(let o of Wp)s.tube("metal",i.steel,[o*.09,-.8,2.2],[o*.09,-.8,3.9],.055,.045,5,!0,it.pitch);return s.bone("beam","root",0,-.8,1.15),s.shaft(i.beam,i.beamShaft,[0,-.8,1.15],[0,-1.8,1.15],.14,1,18),s.occlude(.2).done("hard",{at:{muzzle:[0,-.18,1.9],podL:[-1.12,-.8,1.1],podR:[1.12,-.8,1.1]}})}var Zh=[-1,1];function Kh(){let i=new xe,t=it.bruteSkin,e=it.bruteCloth;i.shadow(0,.15,1.7,1.35,.78),i.bone("hips","root",0,1.02,-.2).bone("spine","hips",0,1.2,-.15).bone("head","spine",0,1.95,.5);for(let s of Zh){let r=s<0?"L":"R",o=s<0?1:1.12;i.bone("arm"+r,"spine",s*.8,1.98,.15).bone("fore"+r,"arm"+r,s*1.12*o,1.2,.38).bone("thigh"+r,"hips",s*.3,1,-.2).bone("shin"+r,"thigh"+r,s*.4,.55,-.02)}let n=[["hips",[-.18,1.02,-.24],[.18,1.02,-.24],.3,.3],["spine",[0,1.2,-.1],[0,1.5,.05],.4,.42,{sq:[1.15,1,1]}],["spine",[-.36,2,-.16],[.36,2.02,-.16],.47,.47],["spine",[0,2.3,-.3],[0,1.75,-.42],.3,.28],["head",[0,1.92,.5],[0,1.88,.8],.26,.21],["head",[0,1.88,.92],[0,1.72,1.04],.2,.15,{k:.07}]];for(let s of Zh){let r=s<0?"L":"R",o=s<0?1:1.12;n.push(["spine",[s*.3,1.74,.3],[s*.5,1.8,.24],.26,.26],["spine",[s*.25,2.28,.14],[s*.7,2.18,.08],.22,.26],["arm"+r,[s*.84,2.05,.1],[s*.86,2.02,.12],.37,.37],["arm"+r,[s*.92,1.75,.22],[s*1.04,1.4,.34],.26,.22],["fore"+r,[s*1.08*o,1.24,.38],[s*1.14*o,.92,.5],.2,.33*o],["fore"+r,[s*1.14*o,.92,.5],[s*1.14*o,.55,.62],.33*o,.25*o],["fore"+r,[s*1.12*o,.38,.72],[s*1.08*o,.34,.82],.28*o,.26*o]);for(let a=0;a<3;a++)n.push(["fore"+r,[s*(.9+a*.2)*o,.32,.98],[s*(.9+a*.2)*o,.16,.92],.13,.12,{k:.05}]);n.push(["thigh"+r,[s*.28,1,-.22],[s*.42,.58,.02],.27,.19],["shin"+r,[s*.42,.52,0],[s*.44,.16,-.16],.18,.13],["shin"+r,[s*.44,.1,-.14],[s*.5,.08,.22],.13,.11])}i.sculpt(n,{cell:.115,tris:540,k:.1,soft:.06,paint:(s,r,o)=>{let a=/hips|thigh|shin/.test(o)&&s.y>.26&&s.y<1.25,l=o.startsWith("fore")&&s.y<.5;return[a?e:l?it.bruteFist:s.z<-.3&&Math.abs(s.x)<.28?it.bruteBack:t,a?[.8,0,.04,0]:[.42,0,.09,0]]}}),i.on("head");for(let s of Zh)i.cbox("eye",it.bruteEye,s*.085,1.915,1.1,.04,.03,.04,0),i.push(s*.07,1.7,1.17).lathe("bone",it.bruteTooth,[[.03,0],[0,.1]],4).pop();return i.cbox("hide",it.maw,0,1.68,1.1,.24,.07,.1,0),i.done("brute")}var Xp=[-1,1],Oy=(i,t,e)=>i+(t-i)*Math.max(0,e);function $h(){let i=new xe,t=it.spitSkin,e=[[.03,1.4,.2,.3],[-.13,1.18,.24,.27],[.16,1.1,.2,.22],[-.02,1,.3,.17],[0,2.02,.27,.2],[.06,1.9,.3,.17],[-.17,1.86,-.2,.17],[.16,1.64,-.24,.14]];i.shadow(0,0,.95,.85,.6),i.pool(it.acid,.07,0,.4,2.3,2.3),i.bone("hips","root",0,1.04,0).bone("spine","hips",0,1.1,-.05).bone("head","spine",0,1.95,-.02);let n=[["hips",[-.1,1.02,-.05],[.1,1.02,-.05],.13,.13],["spine",[0,1.1,-.08],[0,1.85,-.12],.13,.15],["spine",[-.3,1.84,-.08],[.3,1.84,-.08],.1,.1],["head",[0,1.95,-.05],[0,2.3,.06],.09,.1,{k:.06}],["head",[0,2.36,.06],[0,2.4,.26],.13,.09,{k:.05}],["head",[0,2.26,.12],[0,2.24,.3],.07,.055,{k:.03}]];e.forEach(([r,o,a,l],c)=>n.push([c===4||c===5?"head":"spine",[r,o,a],[r,o-l*.25,a],l,l*1.05,{k:.07}])),i.sculpt(n,{cell:.075,tris:350,k:.09,soft:.06,paint:(r,o)=>{let a=0;for(let[l,c,h,p]of e){let d=Math.hypot(r.x-l,r.y-c+p*.12,r.z-h)/p;a=Math.max(a,1-Math.abs(d-1)*3.2)}return a=Math.max(0,a)*Oy(.95,.5,o.y),[a>.35?it.spitSac:t,[a>.35?.2:.48,0,.06,Math.min(.72,a)]]}});let s=(r,o,a,l,c)=>{i.on(r),i.tube("hide",t,o,a,l,c,5)};for(let r of Xp){let o=r<0?"L":"R";i.bone("arm"+o,"spine",r*.34,1.84,-.08),i.bone("fore"+o,"arm"+o,r*.56,1.34,0),s("arm"+o,[r*.32,1.86,-.08],[r*.57,1.32,0],.085,.055),s("fore"+o,[r*.56,1.38,-.02],[r*.64,.78,.3],.062,.042),i.tube("hide",it.spitClaw,[r*.64,.82,.28],[r*.66,.5,.46],.07,.01,4),i.bone("thigh"+o,"hips",r*.12,1.04,-.04),i.bone("shin"+o,"thigh"+o,r*.22,.56,.12),s("thigh"+o,[r*.11,1.06,-.05],[r*.22,.52,.13],.1,.065),s("shin"+o,[r*.22,.58,.12],[r*.22,.06,-.08],.068,.045),i.cbox("hide",it.spitClaw,r*.2,0,.04,.12,.08,.3,0)}i.on("head");for(let r of Xp)i.cbox("eye",it.spitEye,r*.06,2.42,.33,.035,.03,.03,0);return i.on("spine"),i.halo(it.acid,.13,0,1.5,.3,1,.006),i.done("spitter",{at:{muzzle:[0,.5,.3]}})}var ds=[-1,1],Jh=Math.PI;function jh(i){let t=new xe,e=zn(11),n=new ct(i.hide),s=new ct(i.hideTop),r=new ct(i.fire).lerp(new ct(i.fireCore),.45);t.push(0,0,0,0,0,0,i.size),t.shadow(0,-2.5,9.5,13,.9),t.bone("floor","root",0,0,8.5),t.pool(i.fire,i.firePool,0,8.5,10.5,9.5),t.pool(i.fireCore,i.firePool*.55,0,8.6,6,5,.075),t.bone("hips","root",0,7,-8).bone("spine","hips",0,8.2,-5.5).bone("chest","spine",0,9.2,-1.5).bone("head","chest",0,12.5,3.2).bone("jaw","head",0,11.3,4.1);for(let g of ds){let f=g<0?"L":"R";t.bone("arm"+f,"chest",g*5,11.2,1.6).bone("fore"+f,"arm"+f,g*6.6,6.2,1.6).bone("hand"+f,"fore"+f,g*5.7,1.5,4.4).bone("thigh"+f,"hips",g*2.7,7,-8.2).bone("shin"+f,"thigh"+f,g*4,4.1,-6.2).bone("foot"+f,"shin"+f,g*3.7,1,-8.8)}let o=[["chest",[0,9.1,-1.2],[0,7.7,4],4.2,3.5,{sq:[1.1,1,1]}],["chest",[-2.4,11.3,-.9],[2.3,11.9,-.8],2.9,2.75],["spine",[0,9.9,-2.6],[0,8.4,-7],3.5,2.7],["hips",[-1.4,7.4,-8.4],[1.4,7.4,-8.4],2.5,2.5],["hips",[0,6.9,-10],[0,5.2,-12.6],2.1,1.1],["hips",[0,5.1,-12.6],[0,1.9,-16.8],1,.3,{k:.4}],["head",[0,12.7,2.8],[0,12.4,4.9],1.6,1.2],["head",[0,12.2,5.2],[0,11.7,7.2],.95,.6,{k:.4}],["head",[-1,13.1,4.6],[-.55,12.9,6],.5,.3,{k:.3}],["head",[1,13.1,4.6],[.55,12.9,6],.5,.3,{k:.3}],["jaw",[0,10.8,4.6],[0,10.4,6.6],.8,.45,{k:.3}]];for(let g of ds){let f=g<0?"L":"R",u=g<0?1.1:1;o.push(["arm"+f,[g*4.6,11.2,.9],[g*5.4,10.4,1.6],2.75*u,2.5*u],["arm"+f,[g*5.6,9.6,1.6],[g*6.5,6.6,1.6],2.05*u,1.35*u],["fore"+f,[g*6.6,6.2,1.6],[g*5.8,2.3,4.1],1.3*u,1.75*u],["hand"+f,[g*5.7,1.35,4.3],[g*5.6,.95,6.6],1.55*u,1*u],["thigh"+f,[g*2.7,7,-8.2],[g*4,4.3,-6.4],2.35,1.6],["shin"+f,[g*4,4.1,-6.2],[g*3.7,1.6,-8.5],1.4,1.1],["foot"+f,[g*3.7,1,-9],[g*3.9,.85,-6.6],1.15,.95])}let a=i.wound,l=[[[0,10.4,6.2],[0,8.6,7.6],.95*a,2.05*a],[[0,8.6,7.6],[0,5.1,7],2.05*a,.8*a]];for(let g of ds)for(let[f,u]of[[-2.4,.1],[-4.3,-.7]])l.push([[g*3.3,11.5+u,f],[g*4.45+g*u*.45,9.9+u,f+.1],.16*a,.42*a],[[g*4.45+g*u*.45,9.9+u,f+.1],[g*4.35+g*u*.45,8.2+u,f+.5],.42*a,.14*a]);let c=new L(0,7.2,9.6),h=new L;t.sculpt(o,{cell:.46,tris:i.tris,k:.9,ck:.35,cut:l,lump:i.lump,lumpF:.78,soft:.5,paint:(g,f,u,y)=>{let M=/chest|spine|head|jaw/.test(u),v=Math.max(0,1-Math.max(0,y)/1.9),T=(f.y>.45?s:n).clone();h.subVectors(c,g);let E=h.length(),_=g.z<.5,b=Math.max(0,f.dot(h)/E)/(1+(E/5)**2)**1.5*1.5*i.fireLit;return[T.lerp(r,Math.min(.34,b*.5)),[.88,0,i.edge+b*.55,M?v>(_?.9:.82)?1:v*(_?.4:.55):0]]}}),t.on("chest");for(let g of ds)for(let f=0;f<5;f++){let u=9.7-f*1.05,y=[1.5,2.5,2.9,2.6,1.9][f],M=[6.6,7,7.1,6.9,6.5][f],v=.3-f*.012,T=[g*y*.72,u-.05,M+1.25],E=[g*(.28+(f*7+(g>0?3:0))%4*.16),u-.5,M+1.55];t.tube("bone",i.rib,[g*y,u+.35,M-.2],T,v*1.2,v,4),t.tube("bone",i.rib,T,E,v,.07,4)}t.on("head");for(let g of ds)for(let f=0;f<3;f++)t.push(g*(.34+f*.16),11.5,7.1-f*.8,0,Jh).lathe("bone",i.tooth,[[.17,0],[0,.75-f*.1]],4).pop();t.on("jaw");for(let g of ds)for(let f=0;f<2;f++)t.push(g*(.3+f*.14),10.75,6.5-f*.8).lathe("bone",i.tooth,[[.15,0],[0,.65]],4).pop();for(let g of ds){let f=g<0?"L":"R";t.on("hand"+f);for(let u of[-.95,0,.95])t.tube("bone",i.tooth,[g*5.6+u,.8,7-Math.abs(u)*.4],[g*5.6+u*1.35,.08,8.5-Math.abs(u)*.5],.36,.05,4)}[["chest",-1.4,13.6,-.9,-.15,.25,3.6,2.6],["chest",1.9,13.5,-.2,.2,-.35,2.8,3],["armL",-5.2,13.6,.9,.1,.5,3,2.6],["armR",5.5,13,1.1,.15,-.55,2.7,2.4],["armL",-7,11.2,1.2,.1,1.1,2.4,2.3],["armR",7,10.6,1.7,.2,-1.15,2.2,2],["spine",-.9,12.6,-3.9,-.35,.2,2.8,2.6],["spine",1.3,11.5,-5.9,-.35,-.3,2.6,2.3],["hips",-.7,9.8,-8.4,-.3,.25,2.7,2.2],["hips",.9,8.7,-10.4,-.6,-.2,2,1.9],["head",0,14.1,3.2,.15,.06,1.8,1.7],["foreL",-7.4,5,2.2,.3,1.35,1.9,1.7],["foreR",7,4.6,2.5,.3,-1.3,1.7,1.6]].forEach(([g,f,u,y,M,v,T,E],_)=>{t.on(g).push(f,u,y,e()*.8-.4,M,v);let b=.25+e()*.3;t.plan("conc",_%3?i.slab:i.slabPale,[[-T/2+b,-E/2],[T/2,-E/2+b*.6],[T/2-b*.7,E/2],[-T/2,E/2-b]],[[-.75,-.1],[.34,0],[.5,.16]]),(_===1||_===6)&&t.cbox("conc",i.lane,.1,.5,0,.34,.05,E*.78,0),t.pop()});let d=[["chest",-.9,13.2,-1.6,-.18,-.42,8,2],["chest",1.1,13.4,-1.2,.22,-.3,8.8,0],["chest",.1,13.4,.4,.02,.06,6.6,1],["chest",2.8,13,.3,.5,-.05,7.2,2],["chest",-2.8,13.2,.2,-.52,.02,7.8,0],["chest",2.4,12.6,-2.6,.42,-.8,7.2,1],["chest",-2.4,12.8,-2.4,-.5,-.72,7.4,1],["armL",-5.4,12.8,.2,-.5,-.3,6.4,2],["armR",5.6,12.4,.4,.48,-.25,6.6,0],["armR",6,11.8,2.2,.5,.5,4.8,1],["armL",-5.6,12.2,2.4,-.5,.55,5,0],["spine",.5,11.9,-4.8,.16,-.85,6.4,0],["spine",-1.4,11.2,-5.6,-.42,-.95,5.8,2],["hips",.9,9.6,-8.4,.3,-1.05,5,1],["hips",-.6,8.6,-10.2,-.2,-1.2,4.2,2]],m=i.lampThick;d.slice(0,i.lamps).forEach(([g,f,u,y,M,v,T,E],_)=>{let b=`lamps${E}${g}`;if(!t.bones.some($=>$.name===b)){let $=t.bones[t.idx(g)].at;t.bones.push({name:b,parent:t.idx(g),at:$.clone()})}t.on(b);let I=T*i.lampLength,A=Math.hypot(M,1,v),R=[M/A,1/A,v/A],D=($,nt=0)=>R.map((Mt,Dt)=>[f,u,y][Dt]+Mt*$+(Dt===1?0:[M,0,v][Dt]*nt)),O=1.9+e()*.8,P=D(I*.62),k=D(I,.1),H=Math.atan2(v+(e()-.5)*1.6,M+(e()-.5)*1.6),V=Math.abs(k[0])>6.5?(v>.2?1:-1)*(Jh/2-Math.sign(k[0])*.25):H,et=[k[0]+Math.cos(V)*O,k[1]+(_%3?.5:-.9),k[2]+Math.sin(V)*O],Y=_%4?i.pole:i.poleRust;t.tube("metal",Y,D(-1.6),P,.24*m,.18*m,4),t.tube("metal",Y,P,k,.18*m,.15*m,4),t.tube("metal",Y,k,et,.14*m,.11*m,4),t.push(...et,-V+Jh/2,_%3?0:.5,0).cbox("metal",i.lampHead,0,-.18,.6,.75,.34,1.8,0).pop()}),t.on("chest");for(let[g,f,u]of[[[-5.6,17,.2],[-3.6,13.8,-1.2],[-.8,18.6,-3.2]],[[1.6,19.4,-2.6],[3,14.8,-2],[6.2,17.2,.2]]]){let y=M=>g.map((v,T)=>v*(1-M)**2+2*f[T]*M*(1-M)+u[T]*M*M);for(let M=0;M<4;M++)t.tube("dark",i.cable,y(M/4),y((M+1)/4),.09,.09,3)}let x=g=>g.map(f=>f*i.size);return t.done("boss",{at:{size:i.size,muzzle:x([0,-1,3.8]),furnace:x([0,-1.6,9.2]),fire:i.fire}})}var Xl=[-1,1],wo=Math.PI,ql=it.flood;function Qh(i,{w:t,st:e}){let n=new xe,s=zn(71),r=t/2,o=e===2?t*.24:e===1?1.5:0,a=e===1?-t*.1:0,l=(x,g=.5)=>o&&Math.abs(x-a)<o+g-.5,c=[it.sandA,it.sandB,it.sandC],h=(x,g,f,u=0,y=0)=>n.scaled(x,g,f,.92,.95,.56,M=>M.lathe("cloth",s.pick(c),[[.44,0],[.5,.12],[.38,.27],[0,.31]],6),u+s.range(-.1,.1),y),p=(x,g,f,u,y,M=0)=>{n.push(x,M,g,f,u,y).side("conc",it.jersey,[[-.36,0],[.36,0],[.34,.22],[.15,.42],[.11,1],[-.11,1],[-.15,.42],[-.34,.22]],-1.15,1.15,.03),n.cbox("paint",it.hazard,0,.62,.13,.5,.16,.05,0),n.cbox("paint",it.hazardPale,.5,.62,.13,.5,.16,.05,0),n.cbox("paint",it.hazardPale,-.5,.62,.13,.5,.16,.05,0),n.pop()},d=Math.floor(t/2.55);for(let x=0;x<d;x++){let g=(x-(d-1)/2)*2.55,f=l(g,1.2);if(e===2&&f){x%2&&p(g*1.1,-1.6-s()*1.5,s.range(-1,1),wo/2*.98,0,.35);continue}if(e===1&&f){p(g+.2,.1,.75,.25,0);continue}p(g,1.25,e?s.range(-.16,.16):s.range(-.03,.03),0,0)}for(let x=0;x<4;x++)for(let g=-r+.6+x%2*.42;g<r-.4;g+=.86){let f=Math.abs(g)>r*.52?4:Math.abs(g)>r*.2?3:2;if(!(x>=f||g>r*.22&&g<r*.22+4.6)){if(l(g,x*.5)){(e===1?s()<.5:s()<.35)&&h(g+s.range(-1,1),0,s.range(-2.6,2.4),s()*3);continue}e===1&&x===f-1&&s()<.45||(h(g,x*.27,.1+s.range(-.05,.05)),x===0&&h(g+.3,0,-.5))}}let m=r*.22+2.35+(e===2?1.6:0);n.push(m,0,e===2?-1.3:-.1,wo/2+(e?.3:.06)+(e===2?.6:0),e===1?.06:0,e?-.12:0),n.side("paint",[it.wreckDark,it.wreck,it.wreckDark],[[-2.15,.38],[2.1,.38],[2.2,.7],[2.05,.95],[.95,1.06],[-1.75,1.08],[-2.2,.95]],-.92,.92,.08),n.plan("glass",it.glassDark,De(-.8,.8,-1.6,.85),[[1.05,0],[1.42,.2]]),n.plan("paint",it.wreck,De(-.62,.62,-1.42,.5,.1),[[1.4,0],[1.5,.04]]),n.cbox("dark",it.wreckRust,0,1,1.45,1.3,.06,.9,0);for(let x of Xl)for(let g of[-1.35,1.35])n.push(x*.7,.33,g,0,0,-x*wo/2).lathe("rubber",[it.rubber,it.steel],[[.34,0],[.34,.22],[0,.2]],8).pop();for(let x of Xl)n.cbox("dark",it.steel,x*.68,.62,2.12,.34,.16,.08,0),n.cbox("dark",it.wreckTail,x*.72,.68,-2.14,.3,.14,.08,0);n.pop();for(let x of[-r*.62,-r*.02,r*.6]){if(e===2&&Math.abs(x)<r*.3)continue;let g=e?s.range(-.8,.8):0;n.push(x+g,.62,3.1+g*.4,s.range(0,1.5),e?s.range(-.5,.5):0);for(let[f,u]of[[[-.7,-.6,-.4],[.7,.6,.4]],[[.7,-.6,-.4],[-.7,.6,.4]],[[0,-.5,.8],[0,.6,-.8]]])n.tube("metal",it.crossRust,f,u,.09,.09,4,!0);n.pop()}for(let x=-r+.4;x<r-.5;x+=.28*.5){if(l(x,.9))continue;let g=T=>{let E=T/.75*wo*2,_=e?.15*Math.sin(T*2):0;return[T+.1*Math.sin(E*2),1.34+_+Math.cos(E)*.36,1.3+Math.sin(E)*.36]},f=g(x),u=g(x+.14),y=.016,M=f.map((T,E)=>new L(...f)),v=[new L(...f),new L(...u),new L(u[0],u[1]+y,u[2]+y),new L(f[0],f[1]+y,f[2]+y)];n.emit("metal",[[v[0],v[1],v[2],it.wire],[v[0],v[2],v[3],it.wire],[v[0],v[2],v[1],it.wire],[v[0],v[3],v[2],it.wire]])}if(e<2)for(let[x,g]of[[-r*.36,-1.35],[-r*.36+.75,-1.5]])n.push(x,e?.3:0,g,.4,e&&x<-r*.33?wo/2:0).lathe("metal",[it.drumRust,it.drumRustLight,it.drumRust,it.drumLid],[[.3,0],[.3,.42],[.32,.45],[.3,.88],[0,.86]],9).pop();for(let x of Xl){let g=e===2||e===1&&x<0,f=e===2?x<0?1.35:.5:e===1&&x<0?.22:0;n.push(x*(r-.1),0,-.55,0,e===2&&x<0?-f:0,e===2&&x<0?0:x*f),n.cbox("conc",it.mastFoot,0,0,0,.7,.3,.7,.05),n.tube("dark",it.gunmetal,[0,.3,0],[0,5.5,0],.1,.075,6),n.cbox("dark",it.gunmetal,0,5.4,0,1.5,.1,.1,0);for(let u of Xl)n.push(u*.45,5.45,.06,0,.5).cbox("dark",it.gunmetal,0,0,0,.66,.46,.24,.05),n.cbox(g?"glass":"glow",g?it.glassDark:ql,0,.05,.13,.54,.34,.03,0),n.pop();g||(n.halo(ql,.8,0,5.65,.35,1.3,.007),n.shaft(ql,.07,[0,5.6,.3],[-x*t*.16,.2,17],.5,5,16)),n.pop(),g||n.throwLight(ql,.13,x*r*.6,3,r*.75,24)}if(n.shadow(0,.4,r+.6,2.4,e===2?.3:.55),e===2)for(let x=0;x<26;x++){let g=s.range(-r*.8,r*.8);n.push(g,0,s.range(-3,3.2),s()*3,s.range(-.3,.3)).cbox(s()<.6?"conc":"dark",s.pick([it.debrisA,it.debrisB,it.debrisC]),0,0,0,s.range(.15,.55),s.range(.08,.28),s.range(.15,.5),0).pop()}return n.occlude(.25,.7).done()}var By=[-1,1],zy=Math.PI,ky=it.relayLit,Hy=it.relayOut;function tu(){let i=new xe,t=it.boxGrey,e=it.boxGreyDark;i.shadow(0,0,1.2,.9,.6),i.cbox("conc",it.boxPlinth,0,0,0,1.5,.18,.85,.03),i.cbox("paint",[t,e],0,.18,0,1.25,1.4,.58,.05),i.plan("paint",e,De(-.7,.7,-.36,.4),[[1.56,0],[1.62,0],[1.7,.12]],{cap:t});for(let n of By){i.cbox("paint",it.boxDoor,n*.3,.3,.3,.54,1.16,.03,0);for(let s=0;s<3;s++)i.cbox("dark",it.pitch,n*.3,1.12+s*.08,.32,.34,.03,.02,0)}i.cbox("metal",it.steel,.07,.8,.33,.05,.22,.05,0),i.cbox("paint",it.boxSign,-.3,.62,.32,.2,.2,.012,0),i.push(.95,0,-.05).lathe("dark",[it.gunmetal,it.gunmetal,it.gunmetal],[[.17,0],[.17,.3],[.07,.38],[.055,4.7]],7).pop(),i.tube("dark",it.gunmetal,[.95,.5,-.05],[.6,.5,-.05],.05,.05,5),i.push(.95,4.7,-.05).lathe("dark",it.gunmetal,[[.05,0],[.2,.06],[.2,.1]],8).pop(),i.push(.95,5.2,-.05).lathe("dark",[it.gunmetal,it.hullDeep],[[.27,0],[.08,.16],[0,.18]],8).pop();for(let n=0;n<4;n++){let s=n*zy/2+.4;i.tube("dark",it.gunmetal,[.95+Math.cos(s)*.2,4.78,-.05+Math.sin(s)*.2],[.95+Math.cos(s)*.2,5.22,-.05+Math.sin(s)*.2],.015,.015,3)}for(let[n,s]of[["lit",ky],["dark",Hy]])i.bone(n,"root",.95,5,-.05),i.push(.95,4.8,-.05).lathe("glow",s,[[.13,0],[.16,.2],[.11,.4],[0,.42]],7).pop(),i.cbox("glow",s,.3,1.36,.325,.12,.05,.02,0),i.halo(s,n==="lit"?.9:.75,.95,5,-.05,1.2,.011),i.pool(s,.17,.7,.2,4,4,.2);return i.occlude(.14).done()}var qp=Math.PI;function eu(i,{r:t,y:e}){let n=new xe,s=(a,l)=>[Math.sin(a)*l,e+.03,Math.cos(a)*l],r=a=>new ct(it.markAmber).multiplyScalar(a),o=(a,l,c,h,p,d=1)=>{for(let m=0;m<d;m++){let x=a+(l-a)*m/d,g=a+(l-a)*(m+1)/d;n.fxTri([s(x,c),s(g,c),s(g,h)],[[0,0],[0,0],[0,0]],6,p),n.fxTri([s(x,c),s(g,h),s(x,h)],[[0,0],[0,0],[0,0]],6,p)}};for(let a=0;a<30;a++){let l=a/30*qp*2,c=qp/30,h=.74;o(l-c,l+c,t,t+.16,r(.55),2);let p=c*h;o(l-p,l-p+.012,t+.5,t+2.6,r(.34)),o(l+p-.012,l+p,t+.5,t+2.6,r(.34)),o(l-p,l+p,t+2.6,t+2.72,r(.34)),n.fxTri([s(l-p*.4,t+1.3),s(l+p*.4,t+1.3),s(l,t+1.95)],[[0,0],[0,0],[0,0]],6,r(.22)),n.push(...s(l,t-.3),l).cbox("dark",it.gunmetal,0,-.03,0,.34,.1,.2,0).cbox("glowS",it.markAmber,0,.07,0,.2,.02,.09,0).pop()}return n.done()}var Yp={id:"unit.anvil",note:"\u94C1\u7827\uFF1A\u5C65\u5E26\u70AE\u8F66\uFF0C\u5835\u8DEF\u53E3\u3002\u53C8\u5BBD\u53C8\u65B9\uFF0C\u957F\u70AE\u4F38\u51FA\u8F66\u5934\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},cloth:{name:"\u5E06\u5E03",color:"canvas"},lamp:{name:"\u8F66\u706F",color:"headlight"},tail:{name:"\u5C3E\u706F",color:"tailRed"},turret:{name:"\u70AE\u5854\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},gunLength:{name:"\u70AE\u7BA1\u957F\u5EA6",v:1,min:.6,max:1.5,step:.01},gunThick:{name:"\u70AE\u7BA1\u7C97\u7EC6",v:1,min:.6,max:1.8,step:.01},skirt:{name:"\u4FA7\u88D9\u677F\u9AD8\u5EA6",v:1,min:.5,max:1.3,step:.01},teamArea:{name:"\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:1.6,step:.01},lampHalo:{name:"\u8F66\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},lampThrow:{name:"\u8F66\u706F\u7167\u5730\u4EAE\u5EA6",v:.34,min:0,max:1,step:.01},tailPool:{name:"\u5C3E\u706F\u7167\u5730\u4EAE\u5EA6",v:.07,min:0,max:.5,step:.01}}};var Zp={id:"unit.rain",note:"\u8FDE\u67B7\uFF1A\u516D\u8F6E\u706B\u7BAD\u8F66\u3002\u7EC6\u957F\u5361\u8F66\uFF0C\u540E\u9762\u4E00\u4E2A\u62AC\u8D77\u4E00\u89D2\u7684\u65B9\u5F62\u53D1\u5C04\u7BB1\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},cloth:{name:"\u5E06\u5E03",color:"canvas"},lamp:{name:"\u8F66\u706F",color:"headlight"},tail:{name:"\u5C3E\u706F",color:"tailRed"},warn:{name:"\u8B66\u793A\u706F",color:"warnAmber"},box:{name:"\u53D1\u5C04\u7BB1\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},tube:{name:"\u53D1\u5C04\u7BA1\u7C97\u7EC6",v:1,min:.6,max:1.15,step:.01},teamArea:{name:"\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:1.4,step:.01},lampHalo:{name:"\u8F66\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},lampThrow:{name:"\u8F66\u706F\u7167\u5730\u4EAE\u5EA6",v:.32,min:0,max:1,step:.01},warnHalo:{name:"\u8B66\u793A\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},warnPool:{name:"\u8B66\u793A\u706F\u7167\u5730\u4EAE\u5EA6",v:.13,min:0,max:.6,step:.01}}};var Kp={id:"unit.wick",note:"\u706F\u82AF\uFF1A\u56DB\u4E2A\u4EBA\u3002\u673A\u67AA\u624B\u80CC\u52A0\u7279\u6797\u548C\u5706\u5F39\u9F13\uFF1B\u706B\u7BAD\u624B\u80CC\u4E00\u6839\u6BD4\u4EBA\u8FD8\u957F\u7684\u53D1\u5C04\u7B52\uFF1B\u65E0\u4EBA\u673A\u64CD\u4F5C\u5458\u80CC\u7535\u53F0\uFF0C\u5929\u7EBF\u4E0A\u6709\u4E00\u5C0F\u9762\u961F\u4F0D\u8272\u7684\u65D7\uFF1B\u533B\u7597\u5175\u6DF1\u8272\u5934\u76D4\u3001\u6DF1\u8272\u65B9\u80CC\u5305\uFF0C\u4E0A\u9762\u90FD\u662F\u767D\u5341\u5B57\u3002",params:{jacket:{name:"\u519B\u670D",color:"hullOlive"},deep:{name:"\u88E4\u5B50",color:"hullOliveDark"},helmetCol:{name:"\u5934\u76D4",color:"helmetPale"},pack:{name:"\u80CC\u5305\u3001\u7535\u53F0",color:"canvas"},metal:{name:"\u67AA\u7684\u6697\u90E8",color:"gunmetal"},gunBody:{name:"\u67AA\u8EAB",color:"gunGrey"},barrel:{name:"\u67AA\u7BA1",color:"gunPale"},steel:{name:"\u5929\u7EBF\u3001\u7B8D",color:"steel"},drum:{name:"\u673A\u67AA\u624B\u80CC\u4E0A\u7684\u5F39\u9F13",color:"steel"},drumLid:{name:"\u5F39\u9F13\u76D6",color:"gunmetal"},brass:{name:"\u5F39\u94FE\u3001\u706B\u7BAD\u5F39\u5934",color:"brass"},lantern:{name:"\u63D0\u706F",color:"lantern"},tubeCol:{name:"\u706B\u7BAD\u7B52",color:"gunGrey"},medicDark:{name:"\u533B\u7597\u5175\u7684\u5934\u76D4\u548C\u80CC\u5305",color:"hullDeep"},cross:{name:"\u767D\u5341\u5B57",color:"medicWhite"},size:{name:"\u4EBA\u7684\u5927\u5C0F\uFF081 = \u771F\u4EBA\uFF09",v:1.25,min:1,max:1.6,step:.01},helmet:{name:"\u5934\u76D4\u5927\u5C0F",v:1.06,min:.8,max:1.6,step:.01},gun:{name:"\u67AA\u7684\u5927\u5C0F",v:1.3,min:.8,max:1.6,step:.01},gunnerWide:{name:"\u673A\u67AA\u624B\u7684\u5BBD\u5EA6",v:1.22,min:1,max:1.6,step:.01},rocketSlim:{name:"\u706B\u7BAD\u624B\u7684\u5BBD\u5EA6",v:.86,min:.7,max:1.2,step:.01},drumSize:{name:"\u5F39\u9F13\u5927\u5C0F",v:1.05,min:.7,max:1.5,step:.01},tube:{name:"\u706B\u7BAD\u7B52\u957F\u5EA6",v:1,min:.7,max:1.5,step:.01},bore:{name:"\u706B\u7BAD\u7B52\u7C97\u7EC6\uFF08\u7C73\uFF09",v:.115,min:.06,max:.2,step:.005},medicPack:{name:"\u533B\u7597\u80CC\u5305\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},torchGlow:{name:"\u624B\u7535\u706F\u5934\u5149\u6655",v:.5,min:0,max:2,step:.05},aerial:{name:"\u64CD\u4F5C\u5458\u5929\u7EBF\u957F\u5EA6\uFF08\u7C73\uFF09",v:1.5,min:.6,max:2.4,step:.01},teamBand:{name:"\u80A9\u4E0A\u961F\u4F0D\u8272\u7684\u9AD8\u5EA6",v:1,min:.4,max:1.9,step:.01},lanternHalo:{name:"\u63D0\u706F\u5149\u6655\u4EAE\u5EA6",v:.8,min:0,max:3,step:.01},lanternSize:{name:"\u63D0\u706F\u5149\u6655\u5927\u5C0F\uFF08\u7C73\uFF09",v:.3,min:.1,max:1,step:.01},lanternPool:{name:"\u63D0\u706F\u7167\u5730\u4EAE\u5EA6",v:.05,min:0,max:.6,step:.01},ring:{name:"\u811A\u4E0B\u961F\u4F0D\u8272\u5706\u73AF\u7684\u6D53\u6DE1",v:.08,min:0,max:1,step:.01},field:{name:"\u56DB\u4EBA\u4E4B\u95F4\u961F\u4F0D\u8272\u7684\u6D53\u6DE1",v:.015,min:0,max:.3,step:.005}}};var $p={id:"unit.owl",note:"\u6E38\u96BC\uFF1A\u53CC\u6DB5\u9053\u65CB\u7FFC\u673A\u3002\u4E24\u4E2A\u5927\u6DB5\u9053\u52A0\u4E00\u6839\u7EC6\u5C3E\u6881\uFF0C\u673A\u5934\u63A2\u7167\u706F\u659C\u7740\u7167\u5411\u524D\u65B9\u7784\u51C6\u7684\u5730\u65B9\uFF0C\u4E0D\u5782\u76F4\u5411\u4E0B\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},beam:{name:"\u63A2\u7167\u706F",color:"searchlight"},duct:{name:"\u6DB5\u9053\u534A\u5F84\uFF08\u7C73\uFF09",v:2.2,min:1.6,max:2.6,step:.01},ductOut:{name:"\u6DB5\u9053\u79BB\u673A\u8EAB\u7684\u8DDD\u79BB\uFF08\u7C73\uFF09",v:2.6,min:2.2,max:3.4,step:.01},teamArea:{name:"\u673A\u80CC\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:2,step:.01},navHalo:{name:"\u822A\u706F\u5149\u6655\u4EAE\u5EA6",v:.6,min:0,max:2,step:.01},beamPool:{name:"\u63A2\u7167\u706F\u7167\u5730\u4EAE\u5EA6",v:.34,min:0,max:1,step:.01},beamShaft:{name:"\u5149\u67F1\u4EAE\u5EA6",v:.17,min:0,max:.3,step:.005}}};var Jp={id:"foe.boss",note:"\u566C\u706F\u8005\uFF1A\u56DB\u80A2\u7740\u5730\u7684\u9ED1\u5C71\uFF0C\u80A9\u9AD8 14 \u7C73\u3001\u957F 26 \u7C73\u3002\u80CC\u4E0A\u63D2\u7740\u62D4\u4E0B\u6765\u7684\u8DEF\u706F\uFF0C\u957F\u7740\u788E\u8DEF\u9762\uFF1B\u5589\u5499\u5230\u809A\u5B50\u88C2\u5F00\uFF0C\u91CC\u9762\u662F\u7089\u706B\u3002",params:{hide:{name:"\u76AE",color:"bossHide"},hideTop:{name:"\u671D\u4E0A\u7684\u76AE",color:"bossHideTop"},rib:{name:"\u808B\u6761",color:"bossRib"},tooth:{name:"\u7259\u548C\u722A",color:"bossTooth"},slab:{name:"\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u9762",color:"bossSlab"},slabPale:{name:"\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u7F18\u77F3",color:"bossSlabPale"},lane:{name:"\u8DEF\u9762\u4E0A\u7684\u8F66\u9053\u7EBF",color:"bossLane"},pole:{name:"\u706F\u6746",color:"bossPole"},poleRust:{name:"\u9508\u706F\u6746",color:"bossPoleRust"},lampHead:{name:"\u706D\u4E86\u7684\u706F\u5934",color:"bossLampHead"},cable:{name:"\u65AD\u7535\u7EBF",color:"bossCable"},fire:{name:"\u7089\u706B",color:"furnace"},fireCore:{name:"\u7089\u706B\u7167\u5728\u5730\u4E0A\u7684\u4E2D\u5FC3",color:"lantern"},size:{name:"\u6574\u4F53\u5927\u5C0F\uFF081 = \u80A9\u9AD8 14 \u7C73\uFF09",v:1,min:.7,max:1.3,step:.01},lamps:{name:"\u80CC\u4E0A\u706F\u6746\u6570\u91CF",v:15,min:0,max:15,step:1},lampLength:{name:"\u706F\u6746\u957F\u5EA6",v:1,min:.5,max:1.6,step:.01},lampThick:{name:"\u706F\u6746\u7C97\u7EC6",v:1,min:.5,max:2,step:.01},wound:{name:"\u80F8\u53E3\u88C2\u53E3\u5BBD\u5EA6",v:1,min:.6,max:1.5,step:.01},firePool:{name:"\u7089\u706B\u7167\u5730\u4EAE\u5EA6",v:.42,min:0,max:1.5,step:.01},fireLit:{name:"\u7089\u706B\u7167\u5728\u56DB\u80A2\u5185\u4FA7\u7684\u4EAE\u5EA6",v:.4,min:0,max:2,step:.01},edge:{name:"\u6697\u5904\u7684\u8F6E\u5ED3\u4EAE\u5EA6",v:.14,min:0,max:.6,step:.01},lump:{name:"\u76AE\u80A4\u8D77\u4F0F",v:.3,min:0,max:.6,step:.01},tris:{name:"\u8EAB\u4F53\u7684\u4E09\u89D2\u5F62\u4E0A\u9650",v:4850,min:800,max:5400,step:10}}};var jp={"unit.anvil":[kh,Yp],"unit.rain":[Hh,Zp],"unit.wick":[qh,Kp],"unit.owl":[Yh,$p],"unit.drone":[Wh,Wl],"foe.brute":[Kh],"foe.spitter":[$h],"foe.boss":[jh,Jp],"prop.barricade":[Qh],"prop.relay":[tu],"landmark.respawn":[eu]};function Qp(i,t={},e){let[n,s]=jp[i];return n(Ol(s,e),t)}var Yy=4095,Zy=5e3,Ky=4e3,$y=5e3;var tm=i=>i>>>1^-(i&1);var Jy=i=>{let{team:t,...e}=i;return JSON.stringify(e)};function em(i,t,e,n){let{n:s,at:r}=i,o=(c,h,p=s)=>t[c+h]|t[c+p+h]<<8,a=(c,h,p,d,m)=>{let x=r[c+d],g=0;for(let f=0;f<s;f++)g=g+tm(o(x,f))<<16>>16,h[f*p+d]=m(g)},l=n.get(i);if(!l){let c=new ge,h=(M,v,T,E=!1)=>c.setAttribute(M,new Ge(v,T,E)),p=new Float32Array(s*3),d=e?3:4,m=new Float32Array(s*d),x=new Uint8Array(s*4),g=new Uint8Array(s*4);for(let M=0;M<3;M++)a("p",p,3,M,v=>v*i.step);if(h("position",p,3),e){let M=new Float32Array(s*3);for(let v=0;v<3;v++)a("n",M,3,v,T=>T/$y);h("normal",M,3)}else{let M=new Int8Array(s*4);for(let v=0;v<3;v++)for(let T=0;T<s;T++)M[T*4+v]=t[r["n"+v]+T]<<24>>24;h("normal",M,4,!0)}for(let M=0;M<d;M++)a("e",m,d,M,v=>v/(e?Ky:Zy));h(e?"aF":"aS",m,d);for(let M=0;M<4;M++)for(let v=0;v<s;v++)x[v*4+M]=t[r["i"+M]+v],g[v*4+M]=t[r["w"+M]+v];h("skinIndex",x,4),h("skinWeight",g,4,!0);let f=new Uint16Array(i.i),u=0;for(let M=0;M<i.i;M++){let v=u-o(r.index,M,i.i)&65535;f[M]=v,v===u&&u++}c.setIndex(new Ge(f,1));let y=new Float32Array(s*3);{let M=new Int32Array(s);for(let v=0;v<3;v++){let T=0,E=r["c"+v];for(let _=0;_<s;_++){T=T+tm(o(E,_))<<16>>16,M[_]+=T;let b=M[_]/Yy;y[_*3+v]=b*b*i.gain}}}c.boundingSphere=new Un(new L(i.ball[0],i.ball[1],i.ball[2]),i.ball[3]),n.set(i,l={g:c,col:y})}return l}var nm=({g:i,col:t},e,n,s)=>{let r=new ge;for(let[a,l]of Object.entries(i.attributes))r.setAttribute(a,l);r.setIndex(i.index),r.boundingSphere=i.boundingSphere;let o=t;if(e.at.team!==void 0&&s){let a=new ct(s),l=[a.r,a.g,a.b],c=e.at.team;o=t.slice();for(let h=0;h<e.n;h++)if(n[c+h])for(let p=0;p<3;p++)o[h*3+p]=t[h*3+p]*l[p]}return r.setAttribute("color",new Ge(o,3)),r},im=new Map;function sm(i,t,e){let n=i.dir[t]?.[Jy(e)];if(!n)return null;let s=i.bytes,r=l=>new L(l[2],l[3],l[4]),o=nm(em(n.body,s,!1,im),n.body,s,e.team),a=n.fx?nm(em(n.fx,s,!0,im),n.fx,s,e.team):null;return{g:o,fg:a,mat:n.mat,rest:n.rest,at:n.at,par:n.par,bones:n.bones.map(l=>({name:l[0],parent:l[1],at:r(l)})),inv:n.bones.map(l=>new Ft().makeTranslation(-l[2],-l[3],-l[4])),tris:n.tris,fxTris:n.fxTris}}var rm=new Map,om=new Map,jy=(i,t)=>i+JSON.stringify(t),am=null,nu={baked:0,live:0,missing:[]};function _n(i,t={}){let e=jy(i,t),n=rm.get(e);return n||(am&&!om.has(i)&&(n=sm(am,i,t)),n?nu.baked++:(nu.live++,nu.missing.push(e),n=Qp(i,t,om.get(i))),rm.set(e,n),n)}var su=i=>{zl.value=i},Qy=[-1,1],ti=Math.PI,tn=i=>{let t=Math.min(1,Math.max(0,i));return t*t*(3-2*t)},vn=(i,t,e,n)=>tn((i-t)/(e-t))*(1-tn((i-e)/(n-e))),ru=i=>{for(let t of Object.values(i))t.position.copy(t.userData.p0),t.rotation.copy(t.userData.r0)};function ou(i=jn.me){let t=Tn(_n("unit.anvil",{team:i})),e=t.userData,n=e.parts;return e.muzzles=Qy.map(s=>{let r=new ue;return r.position.set(...e.at.muzzle),(s<0?n.barrelL:n.barrelR).add(r),r}),e.fire=(s,r)=>{let o=s?n.barrelR:n.barrelL;o.position.z=o.userData.p0.z-.65*vn(r,0,.05,.5),n.turret.position.z=n.turret.userData.p0.z-.05*vn(r,0,.05,.3)},e.links=["linkFL","linkRL","linkFR","linkRR"].map(s=>n[s]),t}function au(i=jn.me){let t=Tn(_n("unit.rain",{team:i})),e=t.userData,n=e.parts;return e.wheels=Object.keys(n).filter(s=>s.startsWith("wheel")).map(s=>n[s]),e.roll=(s,r=0)=>e.wheels.forEach((o,a)=>o.rotation.set(s/.63,a<2?r:0,0,"YXZ")),e.fire=s=>{n.box.rotation.x=-.5-.05*vn(s,0,.06,.4)},e.muzzle=new ue,e.muzzle.position.set(...e.at.muzzle),n.box.add(e.muzzle),e.breech=new ue,e.breech.position.set(...e.at.breech),n.box.add(e.breech),t}var tb=new L(1,1,1),or=i=>(i.matrixAutoUpdate=!1,i.updateMatrix(),i.bent=1e9,i),iu=i=>{i.updateMatrix()};function ps(i,t){if(Math.abs(t-i.bent)<2e-4)return;i.bent=t;let e=i.matrix.elements,n=Math.sin(t),s=Math.cos(t);e[5]=e[10]=s,e[6]=n,e[9]=-n,i.matrixWorldNeedsUpdate=!0}function lu(i=jn.me){let t=Tn(_n("unit.wick",{team:i})),e=t.userData,n=e.parts;for(let b of t.children)b.isBone&&(b.visible=!1);let s=(b,I)=>{let A=new ue;return A.position.set(...b),A.parent=I,A};e.soldiers=us.map((b,I)=>({role:Gp[I],root:n["m"+I],body:n[`m${I}body`],torso:n[`m${I}torso`],arms:n[`m${I}arms`],legs:["L","R"].map(A=>[or(n[`m${I}thigh${A}`]),or(n[`m${I}shin${A}`])]),kneels:!!us[I][2],muzzle:s(e.at.muzzle[I],n[`m${I}arms`])}));let r=e.at.size,o=(b,I,A,R,D)=>{let O=new L(R,D,0).normalize(),P=new L(0,0,-1);return{p:new L(b,I-.92,A).multiplyScalar(r),q:new me().setFromRotationMatrix(new Ft().makeBasis(new L().crossVectors(P,O),P,O))}},a=(b,I,A,R)=>({b:or(n[b]),arms:n[`m${I}arms`],hop:A,s:R,k:-1}),l=new L,c=new me,h=b=>Math.max(.001,tn(b)),p=a("gat",0,.35,o(-.6,1,-.8,.8,.6)),d=a("rifle",0,-.35,o(.42,.95,-.74,-.62,.78)),m=a("tube",1,.2,o(.1,1.2,-.6,-.8,.6)),x=a("rifle1",1,-.35,o(.36,.96,-.52,-.5,.86)),g=a("rifle3",3,-.4,o(.44,1,-.44,-.2,.98)),f=(b,I)=>{let{b:A,arms:R,hop:D,s:O}=b;if(!(I>=1&&b.k>=1)){if(b.k=I,l.copy(A.userData.p0).sub(R.userData.p0).applyQuaternion(R.quaternion).add(R.position),c.copy(R.quaternion),I>0){let P=Math.sin(I*ti)*r;l.lerp(O.p,I),l.y+=.75*P,l.x+=D*P,c.slerp(O.q,I)}A.matrix.compose(l,c,tb),A.matrixWorldNeedsUpdate=!0}},u=b=>{let I=-1;return or(b),A=>{A!==I&&(I=A,b.scale.setScalar(h(A)),iu(b))}},y=u(n.belt),M=u(n.stand),v=u(n.round);or(n.barrels),or(n.sign),e.gatling={muzzle:s(e.at.big,n.m0arms),eject:s(e.at.eject,n.m0arms),spin:b=>{n.barrels.rotation.z!==b*38&&(n.barrels.rotation.z=b*38,iu(n.barrels))},deploy:b=>{f(d,tn(b*2)),f(p,1-tn((b-.25)/.75));let I=Math.max(0,(b-.7)/.3);y(I),M(I)}},e.launcher={muzzle:s(e.at.tube,n.m1arms),breech:s(e.at.breech,n.m1arms),deploy:b=>{f(x,tn(b*2)),f(m,1-tn((b-.2)/.8))},load:v},e.stow=b=>f(g,tn(b));let T=0;e.gesture=b=>{b!==T&&(T=b,n.sign.rotation.set(-1.5*b,0,-.5*b),iu(n.sign))},e.drone=n.drone;let E=e.body.geometry,_=_n("unit.wick",{team:i,lite:1}).g;e.lite=b=>{e.body.geometry=b?_:E};for(let b of[e.body,e.fx])b.boundingSphere.set(l.set(0,5,0),24);return e.pose=(b,I="aim",A=-1)=>e.soldiers.forEach((R,D)=>{if(A>=0&&A!==D)return;let O=I==="gatling",P=O||I==="aim"&&R.kneels,k=I==="walk",H=b*7.5+D*1.9,V=Math.sin(H);R.body.position.y=P?-.42*e.at.size:k?.04*Math.abs(V):0,R.legs.forEach(([et,Y],$)=>{let nt=$?-1:1;P?(ps(et,$?.15:-1.45),ps(Y,$?1.35:1.45)):k?(ps(et,-.62*V*nt),ps(Y,.75*Math.max(0,Math.cos(H)*nt))):(ps(et,$?.2:-.22),ps(Y,.1))}),R.torso.rotation.set(k?.2:P?.1:.13,k?.12*V:0,0),R.arms.rotation.x=k?.22:I==="stand"?.28:P?-.07:-.1,O&&!D&&(R.torso.rotation.x=.06),D?D===1?(e.launcher.deploy(O?1:0),e.launcher.load(1)):D===3&&e.stow(0):(e.gatling.deploy(O?1:0),e.gatling.spin(O?b:0))}),e.gesture(0),e.pose(0,"aim"),t}function eb(i=jn.me){return Tn(_n("unit.drone",{team:i}))}function cu(i=jn.me){let t=Tn(_n("unit.owl",{team:i})),e=t.userData,n=e.parts;for(let s of["podL","podR"])e[s]=new ue,e[s].position.set(...e.at[s]),n.body.add(e[s]);return e.rotors=[n.rotorL,n.rotorR],e.spin=s=>{n.rotorL.rotation.y=s*24,n.rotorR.rotation.y=-s*24},e.setLight=(s,r,o)=>{n.ground.scale.setScalar(.001);let a=s-1.15,l=Math.max(.5,r-.8);n.beam.rotation.x=-Math.atan2(a,l),n.beam.scale.set(o,Math.hypot(a,l),o)},e.setAltitude=s=>{n.ground.position.y=-s,n.beam.scale.set(3.4,s-.8,3.4)},e.setAltitude(12),e.fx.frustumCulled=!1,e.lean=(s,r)=>{n.body.rotation.set(s,0,r)},e.muzzle=new ue,e.muzzle.position.set(...e.at.muzzle),n.gun.add(e.muzzle),t}function cm(i){let t=i.userData,e=t.parts;return{P:e,leg:(r,o,a)=>{e["thigh"+r].rotation.x+=o,e["shin"+r].rotation.x+=a},arm:(r,o,a,l=0)=>{e["arm"+r].rotation.x+=o,e["fore"+r].rotation.x+=a,e["arm"+r].rotation.z+=(r==="L"?-1:1)*l}}}function nb(){let i=Tn(_n("foe.brute")),t=i.userData,{P:e,leg:n,arm:s}=cm(i);return t.pose=(r,o="walk")=>{if(ru(e),o==="walk"){let a=r*4.2,l=Math.sin(a),c=Math.cos(a);n("L",-.5*l,.55*Math.max(0,c)),n("R",.5*l,.55*Math.max(0,-c)),s("L",.42*l,-.12-.15*c),s("R",-.42*l,-.12+.15*c),e.hips.position.y+=.05*Math.abs(c)-.03,e.spine.rotation.set(.06+.04*Math.cos(2*a),.14*l,.07*l),e.head.rotation.set(-.08,-.12*l,0)}if(o==="attack"){let a=r%1.3,l=vn(a,0,.5,.68),c=vn(a,.6,.7,1.25);e.spine.rotation.x=-.45*l+.4*c,s("L",-2.5*l-.55*c,-.5*l,.15*l),s("R",-2.5*l-.55*c,-.5*l,.15*l),e.head.rotation.x=-.3*c,n("L",-.25,.3),n("R",.3,.15)}if(o==="die"){let a=tn(r/.9);e.hips.position.y-=.58*a,e.hips.rotation.x=1.25*a,e.hips.position.z+=.4*a,n("L",.2*a,.5*a),n("R",-.1*a,.2*a),s("L",-1.1*a,-.2*a,.5*a),s("R",-.4*a,.2*a,.7*a),e.head.rotation.set(-.4*a,.5*a,0)}},t.pose(0),i}function ib(){let i=Tn(_n("foe.spitter")),t=i.userData,{P:e,leg:n,arm:s}=cm(i);return t.muzzle=new ue,t.muzzle.position.set(...t.at.muzzle),e.head.add(t.muzzle),t.pose=(r,o="walk")=>{if(ru(e),o==="walk"){let a=r*5,l=Math.sin(a),c=Math.cos(a);n("L",-.6*l,.8*Math.max(0,c)),n("R",.6*l,.8*Math.max(0,-c)),s("L",.35*l-.2,-.3),s("R",-.35*l-.2,-.3),e.hips.position.y+=.04*Math.abs(c),e.spine.rotation.set(-.12,.16*l,.08*c),e.head.rotation.set(.1,0,.1*l)}if(o==="attack"){let a=r%1.5,l=vn(a,0,.7,.85),c=vn(a,.78,.88,1.4);e.spine.rotation.x=-.45*l+.5*c,e.head.rotation.x=-.5*l+.35*c,e.spine.scale.setScalar(1+.12*l),s("L",.5*l-.9*c,-.4,.7*l),s("R",.5*l-.9*c,-.4,.7*l),n("L",-.35,.4),n("R",.3,.2)}else e.spine.scale.setScalar(1);if(o==="die"){let a=tn(r/.8);e.hips.position.y-=.78*a,e.hips.rotation.x=-1.4*a,n("L",-.3*a,.8*a),n("R",.15*a,.2*a),s("L",-.6*a,0,.9*a),s("R",.1*a,0,.7*a),e.head.rotation.x=-.3*a,e.spine.scale.setScalar(1-.22*a)}},t.pose(0),i}function sb(i,t,e,n){let s=i,r=t;for(let o=0;o<14;o++){let a=0,l=0;for(let c of Hp.buildings){let h=Math.max(c.x0-s,0,s-c.x1),p=Math.max(c.z0-r,0,r-c.z1);if(h>=e||p>=e)continue;let d=Math.hypot(h,p);if(!(d>=e))if(d<.01){let m=s-c.x0,x=c.x1-s,g=r-c.z0,f=c.z1-r,u=Math.min(m,x,g,f);u===m?a-=u+1:u===x?a+=u+1:u===g?l-=u+1:l+=u+1}else a+=(s<c.x0?-h:h)/d*(e-d),l+=(r<c.z0?-p:p)/d*(e-d)}if(Math.hypot(a,l)<.05)break;s+=a*.6,r+=l*.6}n.x=s-i,n.z=r-t}var lm=fp.time==="day"?.5:1;function rb(){let i=Tn(_n("foe.boss")),t=i.userData,e=t.parts,n=t.at.size,s=Lh.boss.userData.glow,r=new ct(t.at.fire),o=Math.sin,a=Math.cos,l=Math.max,c=Math.min,h=(U,rt)=>{let B=new ue;return B.position.set(...U),rt.add(B),B},p=()=>new L,d=()=>new me,m=()=>new Ft,x=0,g=Object.keys(e).filter(U=>U.startsWith("lamps")).map(U=>[+U[5],e[U]]);t.heat=U=>{U*=1+.22*x,s.copy(r).multiplyScalar(U);let rt=l(.001,c(1.35,U));e.floor.scale.set(rt*lm,1,rt*lm)},t.setStage=U=>{x=U;for(let[rt,B]of g)B.scale.setScalar(rt<U?1e-4:1)},t.muzzle=h(t.at.muzzle,e.head),t.furnace=h(t.at.furnace,e.chest);let f=(U,rt,B,K)=>{let q=e[rt].userData.p0.clone(),ot=e[B].userData.p0.clone(),Rt=e[K].userData.p0.clone(),_t=p().crossVectors(ot,Rt).normalize(),Ot=Math.acos(c(1,l(-1,ot.dot(Rt)/ot.length()/Rt.length())));return{hang:e[U],up:e[rt],low:e[B],end:e[K],S:q,a:ot,b:Rt,h:_t,la:ot.length(),lb:Rt.length(),rest:Ot,at:p(),home:p()}},u=[f("chest","armL","foreL","handL"),f("chest","armR","foreR","handR")],y=[f("hips","thighL","shinL","footL"),f("hips","thighR","shinR","footR")],M=[...u,...y];t.hands=[0,1].map(U=>h([0,-1.5*n,1.5*n],u[U].end)),t.feet=[0,1].map(U=>h([0,-.95*n,.9*n],y[U].end));let v=p(),T=p(),E=p(),_=d(),b=d(),I=d(),A=m(),R=new L(0,1,0),D=U=>{A.identity();let rt=[];for(let B=U;B&&B!==e.root;B=B.parent)rt.push(B);for(let B=rt.length-1;B>=0;B--)rt[B].updateMatrix(),A.multiply(rt[B].matrix);return A};i.updateMatrixWorld(!0);for(let U of M)D(U.end),U.home.setFromMatrixPosition(A);function O(U,rt=0,B=0){D(U.hang),I.setFromRotationMatrix(A),A.invert(),v.copy(U.at).applyMatrix4(A).sub(U.S);let K=c(U.la+U.lb-.05,l(Math.abs(U.la-U.lb)+.3,v.length())),q=Math.acos(c(1,l(-1,(K*K-U.la*U.la-U.lb*U.lb)/(2*U.la*U.lb))))-U.rest;b.setFromAxisAngle(U.h,q),T.copy(U.b).applyQuaternion(b).add(U.a),U.up.quaternion.setFromUnitVectors(T.normalize(),E.copy(v).normalize()),U.low.quaternion.copy(b),I.multiply(U.up.quaternion).multiply(b).invert(),U.end.quaternion.copy(I).multiply(_.setFromAxisAngle(R,rt)),B&&U.end.quaternion.multiply(b.setFromAxisAngle(T.set(1,0,0),B))}t.drawn={x:0,z:0};let P={x:0,z:0},k={x:0,z:0},H=0,V=1e9,et=0;function Y(){let U=i.rotation.y,rt=Math.hypot(i.position.x-V,i.position.z-et),B=Ht=>Ht-2*ti*Math.floor(Ht/(2*ti)+.5);V=i.position.x,et=i.position.z,sb(V,et,9*n,P);let K=Math.hypot(P.x,P.z),q=K>3?3/K:1;P.x*=q,P.z*=q;let ot=rt>8?1:1-Math.exp(-rt/3),Rt=a(U),_t=o(U);k.x+=(P.x-k.x)*ot,k.z+=(P.z-k.z)*ot,t.drawn.x=V+k.x,t.drawn.z=et+k.z,e.root.position.set(k.x*Rt-k.z*_t,0,k.x*_t+k.z*Rt),rt>8?H=U:H+=B(U-H)*(1-Math.exp(-rt/7));let Ot=B(U-H);return Math.abs(Ot)>1.1&&(H=U-Math.sign(Ot)*1.1),Math.sign(Ot)*c(Math.abs(Ot),1.1)}let $=2*ti/1.9,nt=.62,Mt=2.35*$*nt,Dt=U=>{if(U-=Math.floor(U),U<nt)return[Mt*(.5-U/nt),0];let rt=(U-nt)/(1-nt);return[Mt*(tn(rt)-.5),o(ti*Math.pow(rt,.8))]};return t.pose=(U,rt="walk")=>{ru(e);let B=1,K=.14+.08*o(U*2.3),q=Y(),ot=e.hips.position,Rt=e.spine.rotation,_t=e.chest.rotation,Ot=e.head.rotation,Ht=[0,0,0,0];for(let Tt of M)Tt.at.copy(Tt.home);if(rt==="attack"&&(rt="strike"),rt==="walk"){let Tt=U*1.9,Zt=(Tt-ti/2)/(2*ti),Gt=Math.exp(-((Tt-ti/2)/ti%1+1)%1*5),Xt=o(Tt),Et=a(Tt);[[u[0],Zt,2.1],[u[1],Zt+.5,2.1],[y[1],Zt-.06,1],[y[0],Zt+.44,1]].forEach(([Yt,Kt,Ae],Le)=>{let[Re,z]=Dt(Kt);Yt.at.z+=Re*n,Yt.at.y+=z*Ae*n,Ht[Le]=z}),ot.y+=(.22*a(2*Tt-.6)-.38*Gt)*n,ot.x+=.4*Xt*n,Rt.set(.035*o(2*Tt),.07*Et,.05*Xt),_t.set(.03*Gt,.07*Et,.09*Xt),Ot.set(.12*Gt-.05,-.13*Et+.05*o(U*.7),-.06*Xt),e.armL.position.y+=.55*Ht[0]*n,e.armR.position.y+=.55*Ht[1]*n}else{let Tt=rt==="rear"?tn(U/1.6):0,Zt=rt==="strike"?U%3.2:0,Gt=rt==="strike"?vn(Zt,0,1.3,1.78):Tt,Xt=rt==="strike"?vn(Zt,1.62,1.78,3.1):0;if(Gt||Xt){let Et=o(U*1.4)*.03*Gt;ot.y+=(.9*Gt-.9*Xt)*n,ot.z+=(4.2*Gt+.8*Xt)*n,e.hips.rotation.x=-.5*Gt+.04*Xt,Rt.set(-.5*Gt+.06*Xt,0,Et),_t.set(-.42*Gt+.16*Xt,0,Et),Ot.x=.85*Gt-.25*Xt,K=.3+.5*l(Gt,Xt),B=1+.55*l(Gt,Xt);let Yt=rt==="rear"?.1*o(U*2.1):0;u.forEach((Kt,Ae)=>{let Le=Ae?1:-1;Kt.at.lerp(E.set(Le*(4.6+Yt),23+(Ae?Yt:-Yt)*6,5).multiplyScalar(n),Gt),Kt.at.z+=2.2*Xt*n}),y.forEach(Kt=>{Kt.at.z+=4*Gt*n})}if(rt==="hurl"){let Et=vn(U,0,.45,.85),Yt=vn(U,.5,.88,1.05),Kt=vn(U,.9,1.06,1.9);Rt.set(-.1*Yt+.08*Kt,-.22*Yt+.3*Kt,0),_t.set(-.2*Yt+.14*Kt,-.3*Yt+.34*Kt,0),Ot.set(.1-.2*Kt,.3*Yt,0),ot.y+=.5*Yt*n,B=1+.7*l(Et,Yt),K=.5*Kt,u[1].at.lerp(E.set(1.6,6.8,9).multiplyScalar(n),Et).lerp(E.set(6.5,18,.5).multiplyScalar(n),Yt).lerp(E.set(2.6,11,12).multiplyScalar(n),Kt)}if(rt==="die"){let Et=vn(U,0,.5,1.3),Yt=tn((U-.7)/1.1),Kt=tn((U-1.5)/1.5),Ae=U>1.75?Math.exp(-(U-1.75)*4)*o((U-1.75)*13)*.25:0;ot.y+=(.6*Et-4.2*Yt+Ae)*n,ot.z+=.8*Yt*n,e.hips.rotation.set(0,0,.1*Kt),Rt.set(-.16*Et+.06*Yt,.1*Kt,.08*Kt),_t.set(-.2*Et+.1*Yt,.16*Kt,.12*Kt),Ot.set(-.5*Et+.5*Yt,.3*Kt,.25*Kt),K=.6*Yt;let Le=[[-3.4,1.2,3.4],[2.8,0,4.6]];u.forEach((Re,z)=>{Re.at.x+=Le[z][0]*Yt*n,Re.at.z+=Le[z][2]*Yt*n}),y.forEach((Re,z)=>{Re.at.x+=(z?2.2:-2.2)*Yt*n,Re.at.z-=2*Yt*n}),B=(1+.5*Et)*(1-tn((U-.9)/2.8))}}if(e.jaw.rotation.x=K,t.heat(B),q){let Tt=a(-q),Zt=o(-q),Gt=Xt=>{let Et=Xt.x*Tt+Xt.z*Zt;Xt.z=Xt.z*Tt-Xt.x*Zt,Xt.x=Et};Gt(ot);for(let Xt of y)Gt(Xt.at);e.hips.rotation.y-=q,Rt.y+=q*.5,_t.y+=q*.5}u.forEach((Tt,Zt)=>O(Tt,0,.5*(Ht[Zt]??0))),y.forEach((Tt,Zt)=>O(Tt,-q,.35*(Ht[3-Zt]??0)))},t.setStage(0),t.pose(0),i}var ob={ok:0,hurt:1,broken:2};function hu(i=18){let t=new mn,e={},n=t.userData;return n.parts={},n.setState=s=>{let r=ob[s];e[s]??=(()=>{let o=Tn(_n("prop.barricade",{w:i,st:r}));return t.add(o),o})();for(let o in e)e[o].visible=o===s;n.state=s,n.body=e[s].userData.body,n.tris=e[s].userData.tris,n.fxTris=e[s].userData.fxTris},n.setState("ok"),t}function uu(){let i=Tn(_n("prop.relay")),t=i.userData,e=t.parts,n=!0;return t.setLit=s=>{n=s,e.lit.scale.setScalar(s?1:1e-4),e.dark.scale.setScalar(s?1e-4:1)},t.tick=s=>{n||e.dark.scale.setScalar(Math.max(1e-4,tn((Math.sin(s*ti*1.25)+.55)*2)))},t.setLit(!0),i}function fu(i=15.5,t=.2){return Tn(_n("landmark.respawn",{r:i,y:t}))}var ni=new URLSearchParams(location.search),Vn=Cl.A.pal,ei=(i,t)=>ni.has(i)?+ni.get(i):t,Ee=ni.get("m")??"anvil",Cn=ni.get("view")??"close",mu=ni.get("sil")==="1",ab=ei("t",.6),lb=jn[ni.get("team")??"me"],To=ei("ry",Cn==="close"?145:30)*Math.PI/180,gu=ei("w",18),gs=ni.get("s"),cb={anvil:ou,rain:au,wick:lu,owl:cu},hb=Ee==="owl"||Ee==="units"?12:0,pm={anvil:8,rain:9,wick:6.5,owl:10,units:40,brute:4,spitter:4,boss:34,barricade:21,relay:6.5,respawn:34}[Ee]??9,ub={boss:9,relay:2.6,wick:.9,brute:1.4,spitter:1.3,respawn:0}[Ee]??1.2,Eo=Cn==="close"?ei("ry",25)*Math.PI/180:Math.PI+To;Object.assign(kn,{min:[-48,0,-48],size:[96,16,96],cell:1});var fb=Cn==="top"?89.9:Cn==="game"?55:ei("el",27),Yl=fb*Math.PI/180,mm=Cn==="close"?30:38,hm=Cn==="game"?ei("d",150):pm/(2*Math.tan(mm*Math.PI/360))*ei("zoom",1.12),um=Cn==="game"&&Ee!=="owl"?0:hb+ub,gm={pos:[0,um+Math.sin(Yl)*hm,Math.cos(Yl)*hm],look:[0,um,0],up:Cn==="top"?[0,0,-1]:null,fov:mm,exposure:1.4,vignette:Cn==="game"?.85:.5},{renderer:ms,scene:yi,camera:db,composer:xu}=tp(gm),Zl=new Rl(db,ms.domElement);Zl.target.set(...gm.look);Cn==="top"?Zl.enabled=!1:Zl.update();if(mu)yi.background=new ct("#8a8f94");else{let i=new Qs,t=zn(8),e=[];i.box("ground",Vn.asphalt,0,-.5,0,240,.5,300);for(let a of[-1,1])i.box("ground",Vn.curb,a*(Ee==="units"||Ee==="crowd"?70:21),0,0,24,.17,300),i.box("ground",Vn.side,a*(Ee==="units"||Ee==="crowd"?70:21.2),.02,0,23.9,.17,300);for(let a=-120;a<120;a+=6){i.box("ground",Vn.lane,0,0,a,.18,.02,2.6);for(let l of[-1,1])i.box("ground",Vn.lane,l*4.5,0,a+3,.14,.02,2.6)}if(Ee!=="units"&&Ee!=="respawn"&&Ee!=="crowd")for(let a of[-1,1])for(let l=-3;l<4;l++){let c=(4+Math.floor(t()*3))*3.2;i.box(t()<.7?"facade":"facadeDark",t.pick(Vn.walls),a*24,0,l*30,18,c,27),i.box("wall",Vn.roof,a*24,c,l*30,18.4,.5,27.4)}Ee==="units"?(oo(i,Vn,-11,-8,0,!0,e),oo(i,Vn,11,-8,0,!0,e)):(oo(i,Vn,-9.8,-5,Math.PI/2,!0,e),oo(i,Vn,9.8,7,-Math.PI/2,!0,e)),jd(yi,i,!1);let n=Math.max(1,pm/12),s=e.map(a=>({p:a,c:"#ff9d45",k:290,r:34,to:[a[0],0,a[2]],ang:1.2,pen:.7}));if(Ee==="barricade")for(let a of gs==="broken"?[]:gs==="hurt"?[1]:[-1,1]){let l=(m,x)=>[m*Math.cos(Eo)+x*Math.sin(Eo),x*Math.cos(Eo)-m*Math.sin(Eo)],[c,h]=l(a*gu/2,.5),[p,d]=l(a*gu*.3,22);s.push({p:[c,5.5,h],c:"#dfeaff",k:520,r:50,to:[p,0,d],ang:.75,pen:.6})}if(Ee==="boss"&&s.push({p:[Math.sin(Math.PI+To)*6,3,Math.cos(Math.PI+To)*6],c:"#ff6a1e",k:90,r:20}),Ee==="relay"&&gs!=="dark"&&s.push({p:[0,4.6,.5],c:"#ffa63a",k:90,r:20}),Ee==="respawn")for(let[a,l]of[[0,14],[0,-14],[14,0],[-14,0]])s.push({p:[a,12,l],c:"#ffd9a0",k:420,r:45});Object.assign(lo,Gd(s)),yi.background=new ct("#0a1018"),yi.fog=new wr("#101a26",Cn==="game"?.0028:.006),yi.add(new Vr("#6f8fb5","#1b1a1c",.95));let r=new Wr("#8fb2e0",.95);r.position.set(60,90,-45),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:10,far:220}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-4e-4,r.shadow.normalBias=.05,yi.add(r);let o=new mn;yi.add(o);for(let a of e)Qd(o,a,[a[0],0,a[2]],"#ff9d45",5,.12);Cn==="game"?wh(o,[-60,60,40,-60,60],5e3,1,.1):wh(o,[-14,14,14,-14,14],Math.round(700*n),.5,.22),yi.add(Xd(e.map(a=>({p:a,c:"#ff9d45",k:.55,w:.9,l:3.6})),Hi,"if(abs(w.x)>9.)discard;"))}var $l=[];function pu(i,t=0,e=0,n=lb){let s=i==="barricade"?hu(gu):i==="relay"?uu():i==="respawn"?fu():(cb[i]??du[i])(n),r=s.userData;return s.position.set(t,i==="owl"?12:0,e),s.rotation.y=i==="barricade"?Eo:Math.PI+To,i==="relay"&&(s.rotation.y=To,r.setLit(gs!=="dark")),i==="barricade"&&r.setState(gs??"ok"),i==="anvil"&&(r.parts.turret.rotation.y=ei("aim",0)*Math.PI/180,ni.has("fire")&&r.fire(0,ei("fire",.05))),i==="rain"&&(r.parts.launcher.rotation.y=ei("aim",0)*Math.PI/180),i==="owl"&&r.setAltitude(12),s.traverse(o=>{mu&&o.isMesh&&(o===r.body||o.userData.solid?o.material=new je({color:"#000"}):o.visible=!1),mu&&(o.isPoints||o.isSprite)&&(o.visible=!1)}),yi.add(s),$l.push([i,s]),s}var pb=performance.now();if(Ee==="units")["anvil","rain","wick","owl"].forEach((i,t)=>pu(i,(t-1.5)*11,i==="owl"?12*Math.cos(Yl)/Math.sin(Yl):0));else if(Ee==="crowd")for(let i=0;i<81;i++)pu(i<30?["anvil","rain","wick","owl"][i%4]:i<60?"brute":i<80?"spitter":"boss",(i%9-4)*10,(Math.floor(i/9)-4)*10,Object.values(jn)[i%3]);else pu(Ee);var mb=Math.round(performance.now()-pb);function _u(i){su(i);for(let[t,e]of $l){let n=e.userData;t==="owl"?n.spin(i):t==="wick"?n.pose(i,gs??"aim"):t==="relay"?n.tick(i):n.pose?.(i,gs??"walk")}}_u(ab);var Kl=0,fm=ni.get("live")==="1",gb=performance.now();(function i(){requestAnimationFrame(i),fm&&_u((performance.now()-gb)/1e3),(fm||Kl<8)&&xu.render(),++Kl===6&&(ms.info.reset(),window.__ready={m:Ee,buildMs:mb,tris:Object.fromEntries($l.map(([t,e])=>[t,{tris:e.userData.tris,fx:e.userData.fxTris}]))})})();Zl.addEventListener("change",()=>{Kl=Math.min(Kl,7)});window.__bench=i=>{let t=ms.getContext(),e=new Uint8Array(4),n=()=>(t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,e),performance.now()),s=c=>{for(let h=0;h<c;h++)_u(h/60),xu.render()};s(10),ms.info.autoReset=!1,ms.info.reset(),xu.render();let r=ms.info.render.calls;ms.info.autoReset=!0;let o=n();s(i);let a=(n()-o)/i;for(let[,c]of $l)c.visible=!1;s(5);let l=n();return s(i),{calls:r,withModels:a,empty:(n()-l)/i}};addEventListener("resize",()=>location.reload());var dm=document.getElementById("bar");dm&&ni.get("ui")!=="0"&&(dm.innerHTML=[["anvil","\u94C1\u7827"],["rain","\u8FDE\u67B7"],["wick","\u706F\u82AF"],["owl","\u6E38\u96BC"],["units","\u56DB\u79CD\u5E76\u6392"],["brute","\u5DE8\u6C49"],["spitter","\u55B7\u5410\u8005"],["boss","\u566C\u706F\u8005"],["barricade","\u8DEF\u969C"],["relay","\u914D\u7535\u7BB1"],["respawn","\u91CD\u751F\u70B9"]].map(([i,t])=>`<a class="${i===Ee?"on":""}" href="?m=${i}&live=1&view=${i==="units"?"game":"close"}">${t}</a>`).join(""));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
