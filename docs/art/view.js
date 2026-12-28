(()=>{var E0=Object.defineProperty;var T0=(i,e)=>{for(var t in e)E0(i,t,{get:e[t],enumerable:!0})};var ud=0,Uh=1,fd=2;var ns=1,dd=2,gr=3,is=0,Mn=1,Lt=2,Pi=0,ss=1,Sn=2,Fh=3,Oh=4,Ii=5;var ws=100,pd=101,md=102,gd=103,xd=104,vd=200,hi=201,_d=202,yd=203,Bh=204,Di=205,bd=206,Md=207,Sd=208,wd=209,Ed=210,Td=211,Ad=212,Cd=213,Rd=214,Go=0,Vo=1,Wo=2,er=3,Xo=4,qo=5,Yo=6,Zo=7,bl=0,Pd=1,Id=2,ui=0,zh=1,kh=2,Hh=3,Gh=4,Vh=5,Wh=6,Xh=7,wh="attached",Dd="detached",qh=300,Es=301,xr=302,Ml=303,Sl=304,tr=1e3,ri=1001,Ko=1002,en=1003,Ld=1004;var Ma=1005;var wt=1006,wl=1007;var Fn=1008;var ln=1009,Yh=1010,Zh=1011,vr=1012,El=1013,On=1014,Bn=1015,It=1016,Tl=1017,Al=1018,Ts=1020,Kh=35902,Jh=35899,$h=1021,jh=1022,wn=1023,Ei=1026,Li=1027,Ni=1028,Cl=1029,fi=1030,Rl=1031;var Pl=1033,Sa=33776,wa=33777,Ea=33778,Ta=33779,Il=35840,Dl=35841,Ll=35842,Nl=35843,Ul=36196,Fl=37492,Ol=37496,Bl=37488,zl=37489,Aa=37490,kl=37491,Hl=37808,Gl=37809,Vl=37810,Wl=37811,Xl=37812,ql=37813,Yl=37814,Zl=37815,Kl=37816,Jl=37817,$l=37818,jl=37819,Ql=37820,ec=37821,tc=36492,nc=36494,ic=36495,sc=36283,rc=36284,Ca=36285,ac=36286;var Zr=2300,Jo=2301,ko=2302,Eh=2303,Th=2400,Ah=2401,Ch=2402;var Nd=3200;var Ra=0,Ud=1,Ui="",Dn="srgb",Kr="srgb-linear",Jr="linear",bt="srgb";var Ho=7680;var Fd=519,Od=512,Bd=513,zd=514,Pa=515,kd=516,Hd=517,Qh=518,eu=519,tu=35044,nu=35048;var Ia="300 es",Vn=2e3,nr=2001;function A0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function C0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gd(){let i=$r("canvas");return i.style.display="block",i}var Af={},ir=null;function jr(...i){let e="THREE."+i.shift();ir?ir("log",e,...i):console.log(e,...i)}function Vd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Vd(i);let e="THREE."+i.shift();if(ir)ir("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=Vd(i);let e="THREE."+i.shift();if(ir)ir("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yr(...i){let e=i.join(" ");e in Af||(Af[e]=!0,qe(...i))}function Wd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xd={[Go]:Go,[Wo]:Yo,[Xo]:Xo,[er]:qo,[Vo]:Vo,[Yo]:Wo,[Zo]:Zo,[qo]:er},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qc=Math.PI/180,$o=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function R0(i,e){return(i%e+e)%e}function eh(i,e,t){return(1-t)*i+t*e}function qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yd(i,e){if(e.constructor===Float32Array)return i;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zd(i,e){if(e.constructor===Float32Array)return i;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(u!==g||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*g;p<0&&(f=-f,d=-d,m=-m,g=-g,p=-p);let x=1-o;if(p<.9995){let y=Math.acos(p),b=Math.sin(y);x=Math.sin(x*y)/b,o=Math.sin(o*y)/b,l=l*x+f*o,c=c*x+d*o,h=h*x+m*o,u=u*x+g*o}else{l=l*x+f*o,c=c*x+d*o,h=h*x+m*o,u=u*x+g*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-o*d,e[t+2]=c*m+h*d+o*f-l*u,e[t+3]=h*m-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return th.copy(this).projectOnVector(e),this.sub(th)}reflect(e){return this.sub(th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new F,Cf=new tn,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=s[0],p=s[3],x=s[6],y=s[1],b=s[4],_=s[7],w=s[2],E=s[5],v=s[8];return r[0]=a*g+o*y+l*w,r[3]=a*p+o*b+l*E,r[6]=a*x+o*_+l*v,r[1]=c*g+h*y+u*w,r[4]=c*p+h*b+u*E,r[7]=c*x+h*_+u*v,r[2]=f*g+d*y+m*w,r[5]=f*p+d*b+m*E,r[8]=f*x+d*_+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(s*c-h*n)*g,e[2]=(o*n-s*a)*g,e[3]=f*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(e,t)),this}rotate(e){return Yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-e)),this}translate(e,t){return Yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nh=new Ke,Rf=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P0(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:e,whitePoint:n,transfer:Jr,toXYZ:Rf,fromXYZ:Pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Rf,fromXYZ:Pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}var ft=P0();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=$r("canvas")),zs.width=e.width,zs.height=e.height;let s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},I0=0,sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ih(s[a].image)):r.push(ih(s[a]))}else r=ih(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var D0=0,sh=new F,bn=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,r=wt,a=Fn,o=wn,l=ln,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=rs(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=qh;bn.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],p=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(d+1)/2,w=(x+1)/2,E=(h+f)/4,v=(u+g)/4,S=(m+p)/4;return b>_&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=v/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-g)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qo=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rt=class extends Qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qr=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $i=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,m,g,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,m,g,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=m,x[11]=g,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),a=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-g*c,t[9]=-o*l,t[2]=g-f*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,g=c*u;t[0]=f+g*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=g+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,g=c*u;t[0]=f-g*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=g-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=g-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-g*u}else if(e.order==="XZY"){let f=a*l,d=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(L0,e,N0)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Xi.crossVectors(n,Pn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Xi.crossVectors(n,Pn)),Xi.normalize(),po.crossVectors(Pn,Xi),s[0]=Xi.x,s[4]=po.x,s[8]=Pn.x,s[1]=Xi.y,s[5]=po.y,s[9]=Pn.y,s[2]=Xi.z,s[6]=po.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],p=n[10],x=n[14],y=n[3],b=n[7],_=n[11],w=n[15],E=s[0],v=s[4],S=s[8],P=s[12],R=s[1],N=s[5],I=s[9],H=s[13],D=s[2],G=s[6],X=s[10],V=s[14],ce=s[3],C=s[7],L=s[11],O=s[15];return r[0]=a*E+o*R+l*D+c*ce,r[4]=a*v+o*N+l*G+c*C,r[8]=a*S+o*I+l*X+c*L,r[12]=a*P+o*H+l*V+c*O,r[1]=h*E+u*R+f*D+d*ce,r[5]=h*v+u*N+f*G+d*C,r[9]=h*S+u*I+f*X+d*L,r[13]=h*P+u*H+f*V+d*O,r[2]=m*E+g*R+p*D+x*ce,r[6]=m*v+g*N+p*G+x*C,r[10]=m*S+g*I+p*X+x*L,r[14]=m*P+g*H+p*V+x*O,r[3]=y*E+b*R+_*D+w*ce,r[7]=y*v+b*N+_*G+w*C,r[11]=y*S+b*I+_*X+w*L,r[15]=y*P+b*H+_*V+w*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],g=e[7],p=e[11],x=e[15],y=l*d-c*f,b=o*d-c*u,_=o*f-l*u,w=a*d-c*h,E=a*f-l*h,v=a*u-o*h;return t*(g*y-p*b+x*_)-n*(m*y-p*w+x*E)+s*(m*b-g*w+x*v)-r*(m*_-g*E+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],g=e[13],p=e[14],x=e[15],y=t*o-n*a,b=t*l-s*a,_=t*c-r*a,w=n*l-s*o,E=n*c-r*o,v=s*c-r*l,S=h*g-u*m,P=h*p-f*m,R=h*x-d*m,N=u*p-f*g,I=u*x-d*g,H=f*x-d*p,D=y*H-b*I+_*N+w*R-E*P+v*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return e[0]=(o*H-l*I+c*N)*G,e[1]=(s*I-n*H-r*N)*G,e[2]=(g*v-p*E+x*w)*G,e[3]=(f*E-u*v-d*w)*G,e[4]=(l*R-a*H-c*P)*G,e[5]=(t*H-s*R+r*P)*G,e[6]=(p*_-m*v-x*b)*G,e[7]=(h*v-f*_+d*b)*G,e[8]=(a*I-o*R+c*S)*G,e[9]=(n*R-t*I-r*S)*G,e[10]=(m*E-g*_+x*y)*G,e[11]=(u*_-h*E-d*y)*G,e[12]=(o*P-a*N-l*S)*G,e[13]=(t*N-n*P+s*S)*G,e[14]=(g*b-m*w-p*y)*G,e[15]=(h*w-u*b+f*y)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,g=a*h,p=a*u,x=o*u,y=l*c,b=l*h,_=l*u,w=n.x,E=n.y,v=n.z;return s[0]=(1-(g+x))*w,s[1]=(d+_)*w,s[2]=(m-b)*w,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+x))*E,s[6]=(p+y)*E,s[7]=0,s[8]=(m+b)*v,s[9]=(p-y)*v,s[10]=(1-(f+g))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let c=1/a,h=1/o,u=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Vn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===Vn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===nr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Vn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===Vn)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===nr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ks=new F,Zn=new Xe,L0=new F(0,0,0),N0=new F(1,1,1),Xi=new F,po=new F,Pn=new F,If=new Xe,Df=new tn,mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return If.makeRotationFromQuaternion(e),this.setFromRotationMatrix(If,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Df.setFromEuler(this),this.setFromQuaternion(Df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},U0=0,Lf=new F,Hs=new tn,vi=new Xe,mo=new F,Br=new F,F0=new F,O0=new tn,Nf=new F(1,0,0),Uf=new F(0,1,0),Ff=new F(0,0,1),Of={type:"added"},B0={type:"removed"},Gs={type:"childadded",child:null},rh={type:"childremoved",child:null},vt=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new mn,n=new tn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ke}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Nf,e)}rotateY(e){return this.rotateOnAxis(Uf,e)}rotateZ(e){return this.rotateOnAxis(Ff,e)}translateOnAxis(e,t){return Lf.copy(e).applyQuaternion(this.quaternion),this.position.add(Lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nf,e)}translateY(e){return this.translateOnAxis(Uf,e)}translateZ(e){return this.translateOnAxis(Ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Br,mo,this.up):vi.lookAt(mo,Br,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(vi),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Of),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(B0),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Of),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,F0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,O0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vt.DEFAULT_UP=new F(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},z0={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),x=this._getHandJoint(c,g);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(z0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},go={h:0,s:0,l:0};function ah(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=R0(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ah(a,r,e+1/3),this.g=ah(a,r,e),this.b=ah(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Dn){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){let n=Kd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return ft.workingToColorSpace(pn.copy(this),e),Math.round(dt(pn.r*255,0,255))*65536+Math.round(dt(pn.g*255,0,255))*256+Math.round(dt(pn.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Dn){ft.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==Dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(go);let n=eh(qi.h,go.h,t),s=eh(qi.s,go.s,t),r=eh(qi.l,go.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new ve;ve.NAMES=Kd;var ta=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var oi=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new F,_i=new F,oh=new F,yi=new F,Vs=new F,Ws=new F,Bf=new F,lh=new F,ch=new F,hh=new F,uh=new pt,fh=new pt,dh=new pt,Ji=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),_i.subVectors(n,t),oh.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(_i),l=Kn.dot(oh),c=_i.dot(_i),h=_i.dot(oh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return uh.setScalar(0),fh.setScalar(0),dh.setScalar(0),uh.fromBufferAttribute(e,t),fh.fromBufferAttribute(e,n),dh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(uh,r.x),a.addScaledVector(fh,r.y),a.addScaledVector(dh,r.z),a}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),_i.subVectors(e,t),Kn.cross(_i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Kn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,n),Ws.subVectors(r,n),lh.subVectors(e,n);let l=Vs.dot(lh),c=Ws.dot(lh);if(l<=0&&c<=0)return t.copy(n);ch.subVectors(e,s);let h=Vs.dot(ch),u=Ws.dot(ch);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Vs,a);hh.subVectors(e,r);let d=Vs.dot(hh),m=Ws.dot(hh);if(m>=0&&d<=m)return t.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ws,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Bf.subVectors(r,s),o=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Bf,o);let x=1/(p+g+f);return a=g*x,o=f*x,t.copy(n).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),vo.subVectors(this.max,zr),Xs.subVectors(e.a,zr),qs.subVectors(e.b,zr),Ys.subVectors(e.c,zr),Yi.subVectors(qs,Xs),Zi.subVectors(Ys,qs),vs.subVectors(Xs,Ys);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-vs.z,vs.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,vs.z,0,-vs.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-vs.y,vs.x,0];return!ph(t,Xs,qs,Ys,vo)||(t=[1,0,0,0,1,0,0,0,1],!ph(t,Xs,qs,Ys,vo))?!1:(_o.crossVectors(Yi,Zi),t=[_o.x,_o.y,_o.z],ph(t,Xs,qs,Ys,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new F,new F,new F,new F,new F,new F,new F,new F],Jn=new F,xo=new Ln,Xs=new F,qs=new F,Ys=new F,Yi=new F,Zi=new F,vs=new F,zr=new F,vo=new F,_o=new F,_s=new F;function ph(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Si=k0();function k0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function H0(i){Math.abs(i)>65504&&qe("DataUtils.toHalfFloat(): Value out of range."),i=dt(i,-65504,65504),Si.floatView[0]=i;let e=Si.uint32View[0],t=e>>23&511;return Si.baseTable[t]+((e&8388607)>>Si.shiftTable[t])}function G0(i){let e=i>>10;return Si.uint32View[0]=Si.mantissaTable[Si.offsetTable[e]+(i&1023)]+Si.exponentTable[e],Si.floatView[0]}var ar=class{static toHalfFloat(e){return H0(e)}static fromHalfFloat(e){return G0(e)}},Gt=new F,yo=new Ve,V0=0,St=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zd(e,this.array)}};var or=class extends St{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var na=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},W0=new Ln,kr=new F,mh=new F,on=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):W0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(mh)),this.expandByPoint(kr.copy(e.center).sub(mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},X0=0,Gn=new Xe,gh=new vt,Zs=new F,In=new Ln,Hr=new Ln,$t=new F,Et=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(A0(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return gh.lookAt(e),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(In.min,Hr.min),In.expandByPoint($t),$t.addVectors(In.max,Hr.max),In.expandByPoint($t)):(In.expandByPoint(Hr.min),In.expandByPoint(Hr.max))}In.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$t.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(e,c),$t.add(Zs)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new F,l[P]=new F;let h=new F,u=new F,f=new F,d=new Ve,m=new Ve,g=new Ve,p=new F,x=new F;function y(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),g.fromBufferAttribute(r,N),u.sub(h),f.sub(h),m.sub(d),g.sub(d);let I=1/(m.x*g.y-g.x*m.y);isFinite(I)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(I),x.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(I),o[P].add(p),o[R].add(p),o[N].add(p),l[P].add(x),l[R].add(x),l[N].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,R=b.length;P<R;++P){let N=b[P],I=N.start,H=N.count;for(let D=I,G=I+H;D<G;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new F,w=new F,E=new F,v=new F;function S(P){E.fromBufferAttribute(s,P),v.copy(E);let R=o[P];_.copy(R),_.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(v,R);let I=w.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,I)}for(let P=0,R=n.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let x=0;x<h;x++)f[m++]=c[d++]}return new St(f,h,u)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},el=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var yn=new F,sa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?oc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zd(e,this.data.array)}},xh=new F,q0=new F,Y0=new Ke,$n=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xh.subVectors(n,t).cross(q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Y0.getNormalMatrix(e),s=this.coplanarPoint(xh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Z0=0,li=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=ss,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=Di,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mi=new F,vh=new F,bo=new F,Mo=new F,lr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vh.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),Mo.copy(this.origin).sub(vh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=Mo.dot(this.direction),l=-Mo.dot(bo),c=Mo.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let g=1/h;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vh).addScaledVector(bo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,m=t.x-a.x,g=t.y-a.y,p=t.z-a.z,x=n.x-a.x,y=n.y-a.y,b=n.z-a.z,_=Math.abs(l),w=Math.abs(c),E=Math.abs(h),v,S,P,R,N,I,H,D,G,X,V,ce;if(_>=w&&_>=E?(P=l,I=u,G=m,ce=x,l>=0?(v=c,S=h,R=f,N=d,H=g,D=p,X=y,V=b):(v=h,S=c,R=d,N=f,H=p,D=g,X=b,V=y)):w>=E?(P=c,I=f,G=g,ce=y,c>=0?(v=h,S=l,R=d,N=u,H=p,D=m,X=b,V=x):(v=l,S=h,R=u,N=d,H=m,D=p,X=x,V=b)):(P=h,I=d,G=p,ce=b,h>=0?(v=l,S=c,R=u,N=f,H=m,D=g,X=x,V=y):(v=c,S=l,R=f,N=u,H=g,D=m,X=y,V=x)),P===0)return null;let C=v/P,L=S/P,O=1/P,J=R-C*I,le=N-L*I,q=H-C*G,ue=D-L*G,z=X-C*ce,j=V-L*ce,Q=z*ue-j*q,xe=J*j-le*z,Ne=q*le-ue*J;if(s){if(Q<0||xe<0||Ne<0)return null}else if((Q<0||xe<0||Ne<0)&&(Q>0||xe>0||Ne>0))return null;let $=Q+xe+Ne;if($===0)return null;let pe=O*(Q*I+xe*G+Ne*ce);return($>0?pe<0:pe>0)?null:this.at(pe/$,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kf=new Xe,ys=new lr,So=new on,Hf=new F,wo=new F,Eo=new F,To=new F,_h=new F,Ao=new F,Gf=new F,Co=new F,_t=class extends vt{constructor(e=new Et,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(_h.fromBufferAttribute(u,e),a?Ao.addScaledVector(_h,h):Ao.addScaledVector(_h.sub(t),h))}t.add(Ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(So.containsPoint(ys.origin)===!1&&(ys.intersectSphere(So,Hf)===null||ys.origin.distanceToSquared(Hf)>(e.far-e.near)**2))&&(kf.copy(r).invert(),ys.copy(e.ray).applyMatrix4(kf),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let p=f[m],x=a[p.materialIndex],y=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,w=b;_<w;_+=3){let E=o.getX(_),v=o.getX(_+1),S=o.getX(_+2);s=Ro(this,x,e,n,c,h,u,E,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=m,x=g;p<x;p+=3){let y=o.getX(p),b=o.getX(p+1),_=o.getX(p+2);s=Ro(this,a,e,n,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){let p=f[m],x=a[p.materialIndex],y=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=y,w=b;_<w;_+=3){let E=_,v=_+1,S=_+2;s=Ro(this,x,e,n,c,h,u,E,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=m,x=g;p<x;p+=3){let y=p,b=p+1,_=p+2;s=Ro(this,a,e,n,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function K0(i,e,t,n,s,r,a,o){let l;if(e.side===Mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===is,o),l===null)return null;Co.copy(o),Co.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Co);return c<t.near||c>t.far?null:{distance:c,point:Co.clone(),object:i}}function Ro(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,wo),i.getVertexPosition(l,Eo),i.getVertexPosition(c,To);let h=K0(i,e,t,n,wo,Eo,To,Gf);if(h){let u=new F;Ji.getBarycoord(Gf,wo,Eo,To,u),s&&(h.uv=Ji.getInterpolatedAttribute(s,o,l,c,u,new Ve)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,o,l,c,u,new Ve)),a&&(h.normal=Ji.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};Ji.getNormal(wo,Eo,To,f.normal),h.face=f,h.barycoord=u}return h}var Gr=new pt,Vf=new pt,Wf=new pt,J0=new pt,Xf=new Xe,Po=new F,yh=new on,qf=new Xe,bh=new lr,ra=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wh,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Po),this.boundingBox.expandByPoint(Po)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new on),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Po),this.boundingSphere.expandByPoint(Po)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yh.copy(this.boundingSphere),yh.applyMatrix4(s),e.ray.intersectsSphere(yh)!==!1&&(qf.copy(s).invert(),bh.copy(e.ray).applyMatrix4(qf),!(this.boundingBox!==null&&bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dd?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Vf.fromBufferAttribute(s.attributes.skinIndex,e),Wf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Gr.copy(t),t.set(0,0,0,0)):(Gr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Gr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Wf.getComponent(r);if(a!==0){let o=Vf.getComponent(r);Xf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(J0.copy(Gr).applyMatrix4(Xf),a)}}return t.isVector4&&(t.w=Gr.w),t.applyMatrix4(this.bindMatrixInverse)}},cr=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wt=class extends bn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=en,h=en,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yf=new Xe,$0=new Xe,hr=class i{constructor(e=[],t=[]){this.uuid=rs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:$0;Yf.multiplyMatrices(o,t[r]),Yf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Wt(t,e,e,wn,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(qe("Skeleton: No bone found with UUID:",r),a=new cr),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Nn=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new Xe,Zf=new Xe,Io=[],Kf=new Ln,j0=new Xe,Vr=new _t,Wr=new on,Ti=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,j0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Kf.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new on),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Wr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),Zf.multiplyMatrices(n,Ks),Vr.matrixWorld=Zf,Vr.raycast(e,Io);for(let a=0,o=Io.length;a<o;a++){let l=Io[a];l.instanceId=r,l.object=this,t.push(l)}Io.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wt(new Float32Array(s*this.count),s,this.count,Ni,Bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bs=new on,Q0=new Ve(.5,.5),Do=new F,ci=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],g=r[9],p=r[10],x=r[11],y=r[12],b=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,x-m,w-y).normalize(),s[1].setComponents(c+a,d+h,x+m,w+y).normalize(),s[2].setComponents(c+o,d+u,x+g,w+b).normalize(),s[3].setComponents(c-o,d-u,x-g,w-b).normalize(),n)s[4].setComponents(l,f,p,_).normalize(),s[5].setComponents(c-l,d-f,x-p,w-_).normalize();else if(s[4].setComponents(c-l,d-f,x-p,w-_).normalize(),t===Vn)s[5].setComponents(c+l,d+f,x+p,w+_).normalize();else if(t===nr)s[5].setComponents(l,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=Q0.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Do.x=s.normal.x>0?e.max.x:e.min.x,Do.y=s.normal.y>0?e.max.y:e.min.y,Do.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jf=new Xe,tl=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ci),n[s].setFromProjectionMatrix(Jf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ci),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var aa=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nl=new F,il=new F,$f=new Xe,Xr=new lr,Lo=new on,Mh=new F,jf=new F,sl=class extends vt{constructor(e=new Et,t=new aa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)nl.fromBufferAttribute(t,s-1),il.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=nl.distanceTo(il);e.setAttribute("lineDistance",new rt(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;$f.copy(s).invert(),Xr.copy(e.ray).applyMatrix4($f);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=d,p=m-1;g<p;g+=c){let x=h.getX(g),y=h.getX(g+1),b=No(this,e,Xr,l,x,y,g);b&&t.push(b)}if(this.isLineLoop){let g=h.getX(m-1),p=h.getX(d),x=No(this,e,Xr,l,g,p,m-1);x&&t.push(x)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=d,p=m-1;g<p;g+=c){let x=No(this,e,Xr,l,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=No(this,e,Xr,l,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function No(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(nl.fromBufferAttribute(o,s),il.fromBufferAttribute(o,r),t.distanceSqToSegment(nl,il,Mh,jf)>n)return;Mh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mh);if(!(c<e.near||c>e.far))return{distance:c,point:jf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Qf=new F,ed=new F,ur=class extends sl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Qf.fromBufferAttribute(t,s),ed.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qf.distanceTo(ed);e.setAttribute("lineDistance",new rt(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oa=class extends bn{constructor(e=[],t=Es,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ms=class extends bn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends bn{constructor(e,t,n=On,s,r,a,o=en,l=en,c,h=Ei,u=1){if(h!==Ei&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},la=class extends jn{constructor(e,t=On,n=Es,s,r,a=en,o=en,l,c=Ei){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ai=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function m(g,p,x,y,b,_,w,E,v,S,P){let R=_/v,N=w/S,I=_/2,H=w/2,D=E/2,G=v+1,X=S+1,V=0,ce=0,C=new F;for(let L=0;L<X;L++){let O=L*N-H;for(let J=0;J<G;J++){let le=J*R-I;C[g]=le*y,C[p]=O*b,C[x]=D,c.push(C.x,C.y,C.z),C[g]=0,C[p]=0,C[x]=E>0?1:-1,h.push(C.x,C.y,C.z),u.push(J/v),u.push(1-L/S),V+=1}}for(let L=0;L<S;L++)for(let O=0;O<v;O++){let J=f+O+G*L,le=f+O+G*(L+1),q=f+(O+1)+G*(L+1),ue=f+(O+1)+G*L;l.push(J,le,ue),l.push(le,q,ue),ce+=6}o.addGroup(d,ce,P),d+=ce,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Tn=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,g=[],p=n/2,x=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function y(){let _=new F,w=new F,E=0,v=(t-e)/n;for(let S=0;S<=r;S++){let P=[],R=S/r,N=R*(t-e)+e;for(let I=0;I<=s;I++){let H=I/s,D=H*l+o,G=Math.sin(D),X=Math.cos(D);w.x=N*G,w.y=-R*n+p,w.z=N*X,u.push(w.x,w.y,w.z),_.set(G,v,X).normalize(),f.push(_.x,_.y,_.z),d.push(H,1-R),P.push(m++)}g.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let R=g[P][S],N=g[P+1][S],I=g[P+1][S+1],H=g[P][S+1];(e>0||P!==0)&&(h.push(R,N,H),E+=3),(t>0||P!==r-1)&&(h.push(N,I,H),E+=3)}c.addGroup(x,E,0),x+=E}function b(_){let w=m,E=new Ve,v=new F,S=0,P=_===!0?e:t,R=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),m++;let N=m;for(let I=0;I<=s;I++){let D=I/s*l+o,G=Math.cos(D),X=Math.sin(D);v.x=P*X,v.y=p*R,v.z=P*G,u.push(v.x,v.y,v.z),f.push(0,R,0),E.x=G*.5+.5,E.y=X*.5*R+.5,d.push(E.x,E.y),m++}for(let I=0;I<s;I++){let H=w+I,D=N+I;_===!0?h.push(D,D+1,H):h.push(D+1,D,H),S+=3}c.addGroup(x,S,_===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ha=class i extends Tn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rl=class i extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new F,_=new F,w=new F;for(let E=0;E<t.length;E+=3)d(t[E+0],b),d(t[E+1],_),d(t[E+2],w),l(b,_,w,y)}function l(y,b,_,w){let E=w+1,v=[];for(let S=0;S<=E;S++){v[S]=[];let P=y.clone().lerp(_,S/E),R=b.clone().lerp(_,S/E),N=E-S;for(let I=0;I<=N;I++)I===0&&S===E?v[S][I]=P:v[S][I]=P.clone().lerp(R,I/N)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){let R=Math.floor(P/2);P%2===0?(f(v[S][R+1]),f(v[S+1][R]),f(v[S][R])):(f(v[S][R+1]),f(v[S+1][R+1]),f(v[S+1][R]))}}function c(y){let b=new F;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let y=new F;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=p(y)/2/Math.PI+.5,w=x(y)/Math.PI+.5;a.push(_,1-w)}m(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],_=a[y+2],w=a[y+4],E=Math.max(b,_,w),v=Math.min(b,_,w);E>.9&&v<.1&&(b<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){let _=y*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function m(){let y=new F,b=new F,_=new F,w=new F,E=new Ve,v=new Ve,S=new Ve;for(let P=0,R=0;P<r.length;P+=9,R+=6){y.set(r[P+0],r[P+1],r[P+2]),b.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),E.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),w.copy(y).add(b).add(_).divideScalar(3);let N=p(w);g(E,R+0,y,N),g(v,R+2,b,N),g(S,R+4,_,N)}}function g(y,b,_,w){w<0&&y.x===1&&(a[b]=y.x-1),_.x===0&&_.z===0&&(a[b]=w/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};function eg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Jd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=rg(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ua(r,a,t,o,l,c,0),a}function Jd(i,e,t,n,s){let r;if(s===gg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=td(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=td(a/n|0,i[a],i[a+1],r);return r&&fr(r,r.next)&&(da(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fr(t,t.next)||Ut(t.prev,t,t.next)===0)){if(da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ua(i,e,t,n,s,r,a){if(!i)return;!a&&r&&hg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ng(i,n,s,r):tg(i)){e.push(l.i,i.i,c.i),da(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ig(Ss(i),e),ua(i,e,t,n,s,r,2)):a===2&&sg(i,e,t,n,s,r):ua(Ss(i),e,t,n,s,r,1);break}}}function tg(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&qr(s,o,r,l,a,c,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ng(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ut(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),g=Math.max(o,l,c),p=Math.max(h,u,f),x=Rh(d,m,e,t,n),y=Rh(g,p,e,t,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=x&&_&&_.z<=y;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&qr(o,h,l,u,c,f,b.x,b.y)&&Ut(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=g&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&qr(o,h,l,u,c,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=x;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&qr(o,h,l,u,c,f,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&qr(o,h,l,u,c,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ig(i,e){let t=i;do{let n=t.prev,s=t.next.next;!fr(n,s)&&jd(n,t,t.next,s)&&fa(n,s)&&fa(s,n)&&(e.push(n.i,t.i,s.i),da(t),da(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function sg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&dg(a,o)){let l=Qd(a,o);a=Ss(a,a.next),l=Ss(l,l.next),ua(a,e,t,n,s,r,0),ua(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function rg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Jd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fg(c))}s.sort(ag);for(let r=0;r<s.length;r++)t=og(s[r],t);return t}function ag(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function og(i,e){let t=lg(i,e);if(!t)return e;let n=Qd(t,i);return Ss(n,n.next),Ss(t,t.next)}function lg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(fr(i,t))return t;do{if(fr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&$d(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);fa(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&cg(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function cg(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function hg(i,e,t,n){let s=i;do s.z===0&&(s.z=Rh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ug(s)}function ug(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Rh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function fg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function $d(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function qr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&$d(i,e,t,n,s,r,a,o)}function dg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!pg(i,e)&&(fa(i,e)&&fa(e,i)&&mg(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||fr(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fr(i,e){return i.x===e.x&&i.y===e.y}function jd(i,e,t,n){let s=Fo(Ut(i,e,t)),r=Fo(Ut(i,e,n)),a=Fo(Ut(t,n,i)),o=Fo(Ut(t,n,e));return!!(s!==r&&a!==o||s===0&&Uo(i,t,e)||r===0&&Uo(i,n,e)||a===0&&Uo(t,i,n)||o===0&&Uo(t,e,n))}function Uo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fo(i){return i>0?1:i<0?-1:0}function pg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fa(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function mg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qd(i,e){let t=Ph(i.i,i.x,i.y),n=Ph(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function td(i,e,t,n){let s=Ph(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ph(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ih=class{static triangulate(e,t,n=2){return eg(e,t,n)}},pa=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];nd(e),id(n,e);let a=e.length;t.forEach(nd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,id(n,t[l]);let o=Ih.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function nd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function id(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ci=class i extends rl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ma=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],m=[],g=[],p=[];for(let x=0;x<h;x++){let y=x*f-a;for(let b=0;b<c;b++){let _=b*u-r;m.push(_,-y,0),g.push(0,0,1),p.push(b/o),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let b=y+c*x,_=y+c*(x+1),w=y+1+c*(x+1),E=y+1+c*x;d.push(b,_,E),d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(g,3)),this.setAttribute("uv",new rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var dr=class i extends Et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new F,d=new F,m=new F;for(let g=0;g<=n;g++){let p=a+g/n*o;for(let x=0;x<=s;x++){let y=x/s*r;d.x=(e+t*Math.cos(p))*Math.cos(y),d.y=(e+t*Math.cos(p))*Math.sin(y),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=s;p++){let x=(s+1)*g+p-1,y=(s+1)*(g-1)+p-1,b=(s+1)*(g-1)+p,_=(s+1)*g+p;l.push(x,y,_),l.push(y,b,_)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function As(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(sd(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(sd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=As(i[t]);for(let s in n)e[s]=n[s]}return e}function sd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function iu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Cs={clone:As,merge:gn},vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vg,this.fragmentShader=_g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=xg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},al=class extends mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ri=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ji=class extends li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ol=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Js(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends Qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ah:r=e,o=2*t-n;break;case Ch:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:a=e,l=2*n-t;break;case Ch:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),g=m*m,p=g*m,x=-f*p+2*f*g-f*m,y=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*m+1,b=(-1-d)*p+(1.5+d)*g+.5*m,_=d*p-d*g;for(let w=0;w!==o;++w)r[w]=x*a[h+w]+y*a[c+w]+b*a[l+w]+_*a[u+w];return r}},hl=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},ul=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fl=class extends Qi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),g=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*m;return r}let f=o*2,d=e-1;for(let m=0;m!==o;++m){let g=a[c+m],p=a[l+m],x=d*f+m*2,y=u[x],b=u[x+1],_=e*f+m*2,w=h[_],E=h[_+1],v=bg(n,t,y,w,s);r[m]=ep(v,g,b,E,p)}return r}};function ep(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function yg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ep(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=yg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oo(e.settings)&&(n.settings={inTangents:Js(e.settings.inTangents,Array),outTangents:Js(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case Jo:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case Eh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oo(this.settings)&&(rd(this.settings.inTangents,e),rd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oo(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&C0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let g=t[u+m];if(g!==t[f+m]||g!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Jo;var es=class extends Un{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Zr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};dl.prototype.ValueTypeName="color";var pl=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};pl.prototype.ValueTypeName="number";var ml=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ga=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Un{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Zr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};gl.prototype.ValueTypeName="vector";var xl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tp=new xl,vl=class{constructor(e){this.manager=e!==void 0?e:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var xa=class extends vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},va=class extends xa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sh=new Xe,od=new F,ld=new F,_l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ci,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;od.setFromMatrixPosition(e.matrixWorld),t.position.copy(od),ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ld),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bo=new F,zo=new tn,si=new F,_a=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bo,zo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Bo,zo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ki=new F,cd=new Ve,hd=new Ve,jt=class extends _a{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,cd,hd),t.subVectors(hd,cd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qn=class extends _a{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dh=class extends _l{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ei=class extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var $s=-90,js=1,mr=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt($s,js,e,t);s.layers=this.layers,this.add(s);let r=new jt($s,js,e,t);r.layers=this.layers,this.add(r);let a=new jt($s,js,e,t);a.layers=this.layers,this.add(a);let o=new jt($s,js,e,t);o.layers=this.layers,this.add(o);let l=new jt($s,js,e,t);l.layers=this.layers,this.add(l);let c=new jt($s,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},yl=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ya=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Mg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Mg(){this._document.hidden===!1&&this.reset()}var su="\\[\\]\\.:\\/",Sg=new RegExp("["+su+"]","g"),ru="[^"+su+"]",wg="[^"+su.replace("\\.","")+"]",Eg=/((?:WC+[\/:])*)/.source.replace("WC",ru),Tg=/(WCOD+)?/.source.replace("WCOD",wg),Ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),Cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),Rg=new RegExp("^"+Eg+Tg+Ag+Cg+"$"),Pg=["material","materials","bones","map"],Lh=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(e){let t=Rg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Lh;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eM=new Float32Array(1);var ba=class extends el{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Nh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function au(i,e,t,n){let s=Ig(n);switch(t){case $h:return i*e;case Ni:return i*e/s.components*s.byteLength;case Cl:return i*e/s.components*s.byteLength;case fi:return i*e*2/s.components*s.byteLength;case Rl:return i*e*2/s.components*s.byteLength;case jh:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case Pl:return i*e*4/s.components*s.byteLength;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Nl:return Math.max(i,16)*Math.max(e,8)/4;case Il:case Ll:return Math.max(i,8)*Math.max(e,8)/2;case Ul:case Fl:case Bl:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ol:case Aa:case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tc:case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sc:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ig(i){switch(i){case ln:case Yh:return{byteLength:1,components:1};case vr:case Zh:case It:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case On:case El:case Bn:return{byteLength:4,components:1};case Kh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ug(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Og=`#ifdef USE_ALPHAHASH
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
#endif`,Bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gg=`#ifdef USE_AOMAP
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
#endif`,Vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wg=`#ifdef USE_BATCHING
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
#endif`,Xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Jg=`#ifdef USE_BUMPMAP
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rx=`#define PI 3.141592653589793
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
} // validated`,ax=`vec3 transformedNormal = objectNormal;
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
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mx=`#ifdef USE_GRADIENTMAP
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
}`,Sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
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
#endif`,Lx=`uniform sampler2D dfgLUT;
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
}`,Nx=`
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ox=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xx=`#if defined( USE_POINTS_UV )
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
#endif`,qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,r1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y1=`float getShadowMask() {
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,S1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F1=`uniform sampler2D t2D;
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`uniform float backgroundBlurriness;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,G1=`#if DEPTH_PACKING == 3200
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
}`,V1=`#define DISTANCE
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
}`,W1=`#define DISTANCE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,J1=`uniform vec3 diffuse;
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
}`,$1=`#define LAMBERT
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
}`,j1=`#define LAMBERT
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
}`,Q1=`#define MATCAP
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
}`,ev=`#define MATCAP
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
}`,tv=`#define NORMAL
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
}`,nv=`#define NORMAL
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
}`,iv=`#define PHONG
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
}`,sv=`#define PHONG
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
}`,rv=`#define STANDARD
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
}`,av=`#define STANDARD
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
}`,ov=`#define TOON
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
}`,lv=`#define TOON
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
}`,cv=`uniform float size;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,fv=`uniform vec3 color;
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
}`,dv=`uniform float rotation;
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
}`,pv=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Fg,alphahash_pars_fragment:Og,alphamap_fragment:Bg,alphamap_pars_fragment:zg,alphatest_fragment:kg,alphatest_pars_fragment:Hg,aomap_fragment:Gg,aomap_pars_fragment:Vg,batching_pars_vertex:Wg,batching_vertex:Xg,begin_vertex:qg,beginnormal_vertex:Yg,bsdfs:Zg,iridescence_fragment:Kg,bumpmap_pars_fragment:Jg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:jg,clipping_planes_pars_vertex:Qg,clipping_planes_vertex:ex,color_fragment:tx,color_pars_fragment:nx,color_pars_vertex:ix,color_vertex:sx,common:rx,defaultnormal_vertex:ax,displacementmap_pars_vertex:ox,displacementmap_vertex:lx,emissivemap_fragment:cx,emissivemap_pars_fragment:hx,colorspace_fragment:ux,colorspace_pars_fragment:fx,envmap_fragment:dx,envmap_common_pars_fragment:px,envmap_pars_fragment:mx,envmap_pars_vertex:gx,envmap_physical_pars_fragment:Ax,envmap_vertex:xx,fog_vertex:vx,fog_pars_vertex:_x,fog_fragment:yx,fog_pars_fragment:bx,gradientmap_pars_fragment:Mx,lightmap_pars_fragment:Sx,lights_lambert_fragment:wx,lights_lambert_pars_fragment:Ex,lights_pars_begin:Tx,lights_toon_fragment:Cx,lights_toon_pars_fragment:Rx,lights_phong_fragment:Px,lights_phong_pars_fragment:Ix,lights_physical_fragment:Dx,lights_physical_pars_fragment:Lx,lights_fragment_begin:Nx,lights_fragment_maps:Ux,lights_fragment_end:Fx,lightprobes_pars_fragment:Ox,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:kx,logdepthbuf_vertex:Hx,map_fragment:Gx,map_pars_fragment:Vx,map_particle_fragment:Wx,map_particle_pars_fragment:Xx,metalnessmap_fragment:qx,metalnessmap_pars_fragment:Yx,morphinstance_vertex:Zx,morphcolor_vertex:Kx,morphnormal_vertex:Jx,morphtarget_pars_vertex:$x,morphtarget_vertex:jx,normal_fragment_begin:Qx,normal_fragment_maps:e1,normal_pars_fragment:t1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:r1,clearcoat_normal_fragment_maps:a1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:h1,premultiplied_alpha_fragment:u1,project_vertex:f1,dithering_fragment:d1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:v1,shadowmap_vertex:_1,shadowmask_pars_fragment:y1,skinbase_vertex:b1,skinning_pars_vertex:M1,skinning_vertex:S1,skinnormal_vertex:w1,specularmap_fragment:E1,specularmap_pars_fragment:T1,tonemapping_fragment:A1,tonemapping_pars_fragment:C1,transmission_fragment:R1,transmission_pars_fragment:P1,uv_pars_fragment:I1,uv_pars_vertex:D1,uv_vertex:L1,worldpos_vertex:N1,background_vert:U1,background_frag:F1,backgroundCube_vert:O1,backgroundCube_frag:B1,cube_vert:z1,cube_frag:k1,depth_vert:H1,depth_frag:G1,distance_vert:V1,distance_frag:W1,equirect_vert:X1,equirect_frag:q1,linedashed_vert:Y1,linedashed_frag:Z1,meshbasic_vert:K1,meshbasic_frag:J1,meshlambert_vert:$1,meshlambert_frag:j1,meshmatcap_vert:Q1,meshmatcap_frag:ev,meshnormal_vert:tv,meshnormal_frag:nv,meshphong_vert:iv,meshphong_frag:sv,meshphysical_vert:rv,meshphysical_frag:av,meshtoon_vert:ov,meshtoon_frag:lv,points_vert:cv,points_frag:hv,shadow_vert:uv,shadow_frag:fv,sprite_vert:dv,sprite_frag:pv},Ie={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},pi={basic:{uniforms:gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:gn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:gn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:gn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ve(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:gn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:gn([Ie.points,Ie.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:gn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:gn([Ie.common,Ie.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:gn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:gn([Ie.sprite,Ie.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:gn([Ie.common,Ie.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:gn([Ie.lights,Ie.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};pi.physical={uniforms:gn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var lc={r:0,b:0,g:0},mv=new Xe,wp=new Ke;wp.set(-1,0,0,0,1,0,0,0,1);function gv(i,e,t,n,s,r){let a=new ve(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let _=y.backgroundBlurriness>0;b=e.get(b,_)}return b}function m(y){let b=!1,_=d(y);_===null?p(a,o):_&&_.isColor&&(p(_,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,b){let _=d(b);_&&_.isCubeTexture?(c===void 0&&(c=new _t(new Ai(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:As(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mv.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wp),c.material.toneMapped=ft.getTransfer(_.colorSpace)!==bt,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new _t(new ma(2,2),new mt({name:"BackgroundMaterial",uniforms:As(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ft.getTransfer(_.colorSpace)!==bt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(lc,iu(i)),t.buffers.color.setClear(lc.r,lc.g,lc.b,b,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:m,addToRenderList:g,dispose:x}}function xv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(N,I,H,D,G){let X=!1,V=u(N,D,H,I);r!==V&&(r=V,c(r.object)),X=d(N,D,H,G),X&&m(N,D,H,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(N,I,H,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,I,H,D){let G=D.wireframe===!0,X=n[I.id];X===void 0&&(X={},n[I.id]=X);let V=N.isInstancedMesh===!0?N.id:0,ce=X[V];ce===void 0&&(ce={},X[V]=ce);let C=ce[H.id];C===void 0&&(C={},ce[H.id]=C);let L=C[G];return L===void 0&&(L=f(l()),C[G]=L),L}function f(N){let I=[],H=[],D=[];for(let G=0;G<t;G++)I[G]=0,H[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:D,object:N,attributes:{},index:null}}function d(N,I,H,D){let G=r.attributes,X=I.attributes,V=0,ce=H.getAttributes();for(let C in ce)if(ce[C].location>=0){let O=G[C],J=X[C];if(J===void 0&&(C==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),C==="instanceColor"&&N.instanceColor&&(J=N.instanceColor)),O===void 0||O.attribute!==J||J&&O.data!==J.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function m(N,I,H,D){let G={},X=I.attributes,V=0,ce=H.getAttributes();for(let C in ce)if(ce[C].location>=0){let O=X[C];O===void 0&&(C==="instanceMatrix"&&N.instanceMatrix&&(O=N.instanceMatrix),C==="instanceColor"&&N.instanceColor&&(O=N.instanceColor));let J={};J.attribute=O,O&&O.data&&(J.data=O.data),G[C]=J,V++}r.attributes=G,r.attributesNum=V,r.index=D}function g(){let N=r.newAttributes;for(let I=0,H=N.length;I<H;I++)N[I]=0}function p(N){x(N,0)}function x(N,I){let H=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;H[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),G[N]!==I&&(i.vertexAttribDivisor(N,I),G[N]=I)}function y(){let N=r.newAttributes,I=r.enabledAttributes;for(let H=0,D=I.length;H<D;H++)I[H]!==N[H]&&(i.disableVertexAttribArray(H),I[H]=0)}function b(N,I,H,D,G,X,V){V===!0?i.vertexAttribIPointer(N,I,H,G,X):i.vertexAttribPointer(N,I,H,D,G,X)}function _(N,I,H,D){g();let G=D.attributes,X=H.getAttributes(),V=I.defaultAttributeValues;for(let ce in X){let C=X[ce];if(C.location>=0){let L=G[ce];if(L===void 0&&(ce==="instanceMatrix"&&N.instanceMatrix&&(L=N.instanceMatrix),ce==="instanceColor"&&N.instanceColor&&(L=N.instanceColor)),L!==void 0){let O=L.normalized,J=L.itemSize,le=e.get(L);if(le===void 0)continue;let q=le.buffer,ue=le.type,z=le.bytesPerElement,j=ue===i.INT||ue===i.UNSIGNED_INT||L.gpuType===El;if(L.isInterleavedBufferAttribute){let Q=L.data,xe=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Ne=L.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let $=0;$<C.locationSize;$++)x(C.location+$,Q.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let $=0;$<C.locationSize;$++)p(C.location+$);i.bindBuffer(i.ARRAY_BUFFER,q);for(let $=0;$<C.locationSize;$++)b(C.location+$,J/C.locationSize,ue,O,xe*z,(Ne+J/C.locationSize*$)*z,j)}else{if(L.isInstancedBufferAttribute){for(let Q=0;Q<C.locationSize;Q++)x(C.location+Q,L.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let Q=0;Q<C.locationSize;Q++)p(C.location+Q);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Q=0;Q<C.locationSize;Q++)b(C.location+Q,J/C.locationSize,ue,O,J*z,J/C.locationSize*Q*z,j)}}else if(V!==void 0){let O=V[ce];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(C.location,O);break;case 3:i.vertexAttrib3fv(C.location,O);break;case 4:i.vertexAttrib4fv(C.location,O);break;default:i.vertexAttrib1fv(C.location,O)}}}}y()}function w(){P();for(let N in n){let I=n[N];for(let H in I){let D=I[H];for(let G in D){let X=D[G];for(let V in X)h(X[V].object),delete X[V];delete D[G]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let I=n[N.id];for(let H in I){let D=I[H];for(let G in D){let X=D[G];for(let V in X)h(X[V].object),delete X[V];delete D[G]}}delete n[N.id]}function v(N){for(let I in n){let H=n[I];for(let D in H){let G=H[D];if(G[N.id]===void 0)continue;let X=G[N.id];for(let V in X)h(X[V].object),delete X[V];delete G[N.id]}}}function S(N){for(let I in n){let H=n[I],D=N.isInstancedMesh===!0?N.id:0,G=H[D];if(G!==void 0){for(let X in G){let V=G[X];for(let ce in V)h(V[ce].object),delete V[ce];delete G[X]}delete H[D],Object.keys(H).length===0&&delete n[I]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function vv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _v(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==wn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===It&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ln&&v!==Bn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:w,samples:E}}function yv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new $n,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,b=y*4,_=x.clippingState||null;l.value=_,_=h(m,f,b,d);for(let w=0;w!==b;++w)_[w]=t[w];x.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,m!==!0||p===null){let x=d+g*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<x)&&(p=new Float32Array(x));for(let b=0,_=d;b!==g;++b,_+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}var Na=class extends Rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new mt({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Pi});r.uniforms.tEquirect.value=t;let a=new _t(s,r),o=t.minFilter;return t.minFilter===Fn&&(t.minFilter=wt),new mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},np=256,bv=3,Mv=20,Ep=256,Tp=16,Sv=3,wv=new F,Ev=new ve,hc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mr(1,10,null),this._boxMesh=new _t(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=wv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(Ev));let p=new mr(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(np,qd(e))}_fromTexture(e,t){e.mapping===Es||e.mapping===xr?this._setSize(e.image.length===0?np:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ip(e,!1,!1),n=Math.log2(e)-bv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ip(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Es||e.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Tv(),this._integrationMaterial=Av());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Sv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ep*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function ip(i,e,t){return new Na(i,{minFilter:Fn,generateMipmaps:e,type:It,colorSpace:Kr,depthBuffer:t})}function Fa(i,e,t){return new mt({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:Mn,blending:Pi,depthTest:!1,depthWrite:!1})}function Tv(){return Fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ep}u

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
	`)}function Av(){return Fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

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
	`)}function Cv(){return Fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mv}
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
	`)}function sp(){return Fa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rp(){return Fa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Rv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ml||d===Sl)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let g=new Na(m.height);return g.fromEquirectangularTexture(i,f),e.set(f,g),f.addEventListener("dispose",c),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Ml||d===Sl,g=d===Es||d===xr;if(m||g){let p=t.get(f),x=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new hc(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return m&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new hc(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Ml?f.mapping=Es:d===Sl&&(f.mapping=xr),f}function l(f){let d=0,m=6;for(let g=0;g<m;g++)f[g]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Pv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Yr("WebGLRenderer: "+n+" extension not supported."),s}}}function Iv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let g=r.get(m);g&&(e.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function h(m){let g=m.attributes;for(let p in g)e.update(g[p],i.ARRAY_BUFFER)}function u(m){let g=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let y=g!==null?g.array.length:p.array.length/3-1,b=p.count>=65535?ia:na,_=new b(Math.ceil(y/3)*6,1),w=_.array;if(g!==null){let v=g.array;x=g.version;for(let S=0,P=0;S<y;S+=3){let R=v[S+0],N=v[S+1],I=v[S+2];w[P++]=R,w[P++]=N,w[P++]=N,w[P++]=I,w[P++]=I,w[P++]=R}}else{x=p.version;for(let v=0,S=0;v<y;v+=3){let P=v+0,R=v+1,N=v+2;w[S++]=P,w[S++]=R,w[S++]=R,w[S++]=N,w[S++]=N,w[S++]=P}}_.version=x;let E=r.get(m);E&&e.remove(E),r.set(m,_)}function f(m){let g=r.get(m);if(g){let p=m.index;p!==null&&g.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let g=s[m].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Dv(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let g=0;for(let p=0;p<d;p++)g+=f[p];t.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Nv(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),g===!0&&(b=3);let _=o.attributes.position.count*b,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*w*4*u),v=new Qr(E,_,w,u);v.type=Bn,v.needsUpdate=!0;let S=b*4;for(let R=0;R<u;R++){let N=p[R],I=x[R],H=y[R],D=_*w*4*R;for(let G=0;G<N.count;G++){let X=G*S;d===!0&&(s.fromBufferAttribute(N,G),E[D+X+0]=s.x,E[D+X+1]=s.y,E[D+X+2]=s.z,E[D+X+3]=0),m===!0&&(s.fromBufferAttribute(I,G),E[D+X+4]=s.x,E[D+X+5]=s.y,E[D+X+6]=s.z,E[D+X+7]=0),g===!0&&(s.fromBufferAttribute(H,G),E[D+X+8]=s.x,E[D+X+9]=s.y,E[D+X+10]=s.z,E[D+X+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Ve(_,w)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Uv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Fv={[zh]:"LINEAR_TONE_MAPPING",[kh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Gh]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function Ov(i,e,t,n,s,r){let a=new Rt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Et;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let u=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _t(h,u),d=new Qn(-1,1,1,-1,0,1),m=null,g=null,p=!1,x,y=null,b=[],_=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let v=0;v<b.length;v++){let S=b[v];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){b=w,_=b.length>0&&b[0].isRenderPass===!0;let E=a.width,v=a.height;b.length>0&&o===null&&(o=new Rt(E,v,{type:It,depthBuffer:!1,stencilBuffer:!1}),l=new Rt(E,v,{type:It,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new jn(E,v),r===!0&&(c.format=Li,c.type=Ts)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<b.length;P++){let R=b[P];R.setSize&&R.setSize(E,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,E){if(p||w.toneMapping===ui&&b.length===0)return!1;if(y=E,E!==null){let v=E.width,S=E.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return _===!1&&w.setRenderTarget(a),x=w.toneMapping,w.toneMapping=ui,!0},this.hasRenderPass=function(){return _},this.end=function(w,E){w.toneMapping=x,p=!0;let v=a,S=o;for(let P=0;P<b.length;P++){let R=b[P];R.enabled!==!1&&(R.render(w,S,v,E),R.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(m!==w.outputColorSpace||g!==w.toneMapping){m=w.outputColorSpace,g=w.toneMapping,u.defines={},ft.getTransfer(m)===bt&&(u.defines.SRGB_TRANSFER="");let P=Fv[g];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(y),w.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ap=new bn,Cp=new jn(1,1),Rp=new la(1),Pp=new Qr,Ip=new $i,Dp=new oa,ap=[],op=[],lp=new Float32Array(16),cp=new Float32Array(9),hp=new Float32Array(4);function yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ap[s];if(r===void 0&&(r=new Float32Array(s),ap[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uc(i,e){let t=op[e];t===void 0&&(t=new Int32Array(e),op[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function Gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),qt(t,n)}}function Vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;cp.set(n),i.uniformMatrix3fv(this.addr,!1,cp),qt(t,n)}}function Wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;lp.set(n),i.uniformMatrix4fv(this.addr,!1,lp),qt(t,n)}}function Xv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function Kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function fc(i){return i.version===0&&(i.compareFunction=eu,i.needsUpdate=!0),i}function Qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fc(Cp):r=Ap,t.setTexture2D(e||r,s)}function e_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ip,s)}function t_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fc(Rp):r=Dp,t.setTextureCube(e||r,s)}function n_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Pp,s)}function i_(i){switch(i){case 5126:return Bv;case 35664:return zv;case 35665:return kv;case 35666:return Hv;case 35674:return Gv;case 35675:return Vv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return Zv;case 5125:return Kv;case 36294:return Jv;case 36295:return $v;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}function s_(i,e){i.uniform1fv(this.addr,e)}function r_(i,e){let t=yr(e,this.size,2);i.uniform2fv(this.addr,t)}function a_(i,e){let t=yr(e,this.size,3);i.uniform3fv(this.addr,t)}function o_(i,e){let t=yr(e,this.size,4);i.uniform4fv(this.addr,t)}function l_(i,e){let t=yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function c_(i,e){let t=yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function h_(i,e){let t=yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function u_(i,e){i.uniform1iv(this.addr,e)}function f_(i,e){i.uniform2iv(this.addr,e)}function d_(i,e){i.uniform3iv(this.addr,e)}function p_(i,e){i.uniform4iv(this.addr,e)}function m_(i,e){i.uniform1uiv(this.addr,e)}function g_(i,e){i.uniform2uiv(this.addr,e)}function x_(i,e){i.uniform3uiv(this.addr,e)}function v_(i,e){i.uniform4uiv(this.addr,e)}function __(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fc(Cp):a=Ap;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function y_(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ip,r[a])}function b_(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fc(Rp):a=Dp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function M_(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Pp,r[a])}function S_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return M_}}var cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=i_(t.type)}},hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S_(t.type)}},uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function up(i,e){i.seq.push(e),i.map[e.id]=e}function w_(i,e,t){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),a=ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){up(t,c===void 0?new cu(o,i,e):new hu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new uu(o),up(t,u)),t=u}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);w_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function fp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var E_=37297,T_=0;function A_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var dp=new Ke;function C_(i){ft._getMatrix(dp,ft.workingColorSpace,i);let e=`mat3( ${dp.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Jr:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+A_(i.getShaderSource(e),o)}else return r}function R_(i,e){let t=C_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var P_={[zh]:"Linear",[kh]:"Reinhard",[Hh]:"Cineon",[Gh]:"ACESFilmic",[Wh]:"AgX",[Xh]:"Neutral",[Vh]:"Custom"};function I_(i,e){let t=P_[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cc=new F;function D_(){ft.getLuminanceCoefficients(cc);let i=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function N_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function La(i){return i!==""}function mp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(F_,O_)}function O_(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fu(t)}var B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(i){return i.replace(B_,z_)}function z_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var k_={[ns]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function H_(i){return k_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G_={[xr]:"ENVMAP_MODE_REFRACTION"};function V_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":G_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W_={[bl]:"ENVMAP_BLENDING_MULTIPLY",[Pd]:"ENVMAP_BLENDING_MIX",[Id]:"ENVMAP_BLENDING_ADD"};function X_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W_[i.combine]||"ENVMAP_BLENDING_NONE"}function q_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=H_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=V_(t),u=X_(t),f=L_(t),d=N_(r),m=s.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(La).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(La).join(`
`),p.length>0&&(p+=`
`)):(g=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),p=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?at.tonemapping_pars_fragment:"",t.toneMapping!==ui?I_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,R_("linearToOutputTexel",t.outputColorSpace),D_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),a=fu(a),a=mp(a,t),a=gp(a,t),o=fu(o),o=mp(o,t),o=gp(o,t),a=xp(a),o=xp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ia?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ia?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+g+a,b=x+p+o,_=fp(s,s.VERTEX_SHADER,y),w=fp(s,s.FRAGMENT_SHADER,b);s.attachShader(m,_),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(_)||"",H=s.getShaderInfoLog(w)||"",D=N.trim(),G=I.trim(),X=H.trim(),V=!0,ce=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,w);else{let C=pp(s,_,"vertex"),L=pp(s,w,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+C+`
`+L)}else D!==""?qe("WebGLProgram: Program Info Log:",D):(G===""||X==="")&&(ce=!1);ce&&(R.diagnostics={runnable:V,programLog:D,vertexShader:{log:G,prefix:g},fragmentShader:{log:X,prefix:p}})}s.deleteShader(_),s.deleteShader(w),v=new _r(s,m),S=U_(s,m)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,E_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=w,this}var Y_=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pu(e),t.set(e,n)),n}},pu=class{constructor(e){this.id=Y_++,this.code=e,this.usedTimes=0}};function Z_(i){return i===fi||i===Aa||i===Ca}function K_(i,e,t,n,s,r){let a=new ea,o=new du,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,P,R,N,I){let H=R.fog,D=N.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=e.get(v.envMap||G,X),ce=f[v.type],C=n.precision;v.precision!==null&&(C=n.getMaxPrecision(v.precision),C!==v.precision&&qe("WebGLProgram.getParameters:",v.precision,"not supported, using",C,"instead."));let L=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,O=L!==void 0?L.length:0,J=0;D.morphAttributes.position!==void 0&&(J=1),D.morphAttributes.normal!==void 0&&(J=2),D.morphAttributes.color!==void 0&&(J=3);let le,q,ue,z;if(ce){let Pe=pi[ce];le=Pe.vertexShader,q=Pe.fragmentShader}else{le=v.vertexShader,q=v.fragmentShader;let Pe=o.getVertexShaderStage(v),Mt=o.getFragmentShaderStage(v);o.update(v,Pe,Mt),ue=Pe.id,z=Mt.id}let j=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),xe=N.isInstancedMesh===!0,Ne=N.isBatchedMesh===!0,$=!!v.map,pe=!!v.matcap,be=!!V,fe=be&&V.isPMREMTexture===!0,Ue=!!v.aoMap,Se=!!v.lightMap,Oe=!!v.bumpMap&&v.wireframe===!1,Le=!!v.normalMap,Ye=!!v.displacementMap,Fe=!!v.emissiveMap,Je=!!v.metalnessMap,ct=!!v.roughnessMap,ot=v.anisotropy>0,B=v.clearcoat>0,Dt=v.diffuseRoughness>0,gt=v.dispersion>0,ae=v.retroreflectivity>0,K=v.iridescence>0,Re=v.sheen>0,_e=v.transmission>0,de=ot&&!!v.anisotropyMap,A=B&&!!v.clearcoatMap,M=B&&!!v.clearcoatNormalMap,W=B&&!!v.clearcoatRoughnessMap,ie=Dt&&!!v.diffuseRoughnessMap,te=K&&!!v.iridescenceMap,ge=K&&!!v.iridescenceThicknessMap,me=Re&&!!v.sheenColorMap,se=Re&&!!v.sheenRoughnessMap,oe=!!v.specularMap,Me=!!v.specularColorMap,U=!!v.specularIntensityMap,he=_e&&!!v.transmissionMap,re=_e&&!!v.thicknessMap,Te=!!v.gradientMap,we=!!v.alphaMap,Ee=v.alphaTest>0,We=!!v.alphaHash,st=!!v.extensions,ye=ui;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Ze=fe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,it={shaderID:ce,shaderType:v.type,shaderName:v.name,vertexShader:le,fragmentShader:q,defines:v.defines,customVertexShaderID:ue,customFragmentShaderID:z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:C,batching:Ne,batchingColor:Ne&&N._colorsTexture!==null,instancing:xe,instancingColor:xe&&N.instanceColor!==null,instancingMorph:xe&&N.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:$,matcap:pe,envMap:be,envMapMode:be&&V.mapping,envMapPMREM:fe,envMapMaxLod:fe?Ze.length-1:null,envMapSize:fe?Ze[0].width:null,aoMap:Ue,lightMap:Se,bumpMap:Oe,normalMap:Le,displacementMap:Ye,emissiveMap:Fe,normalMapObjectSpace:Le&&v.normalMapType===Ud,normalMapTangentSpace:Le&&v.normalMapType===Ra,packedNormalMap:Le&&v.normalMapType===Ra&&Z_(v.normalMap.format),metalnessMap:Je,roughnessMap:ct,anisotropy:ot,anisotropyMap:de,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:Dt,diffuseRoughnessMap:ie,dispersion:gt,retroreflection:ae,iridescence:K,iridescenceMap:te,iridescenceThicknessMap:ge,sheen:Re,sheenColorMap:me,sheenRoughnessMap:se,specularMap:oe,specularColorMap:Me,specularIntensityMap:U,transmission:_e,transmissionMap:he,thicknessMap:re,gradientMap:Te,opaque:v.transparent===!1&&v.blending===ss&&v.alphaToCoverage===!1,alphaMap:we,alphaTest:Ee,alphaHash:We,combine:v.combine,mapUv:$&&d(v.map.channel),aoMapUv:Ue&&d(v.aoMap.channel),lightMapUv:Se&&d(v.lightMap.channel),bumpMapUv:Oe&&d(v.bumpMap.channel),normalMapUv:Le&&d(v.normalMap.channel),displacementMapUv:Ye&&d(v.displacementMap.channel),emissiveMapUv:Fe&&d(v.emissiveMap.channel),metalnessMapUv:Je&&d(v.metalnessMap.channel),roughnessMapUv:ct&&d(v.roughnessMap.channel),anisotropyMapUv:de&&d(v.anisotropyMap.channel),clearcoatMapUv:A&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(v.sheenRoughnessMap.channel),specularMapUv:oe&&d(v.specularMap.channel),specularColorMapUv:Me&&d(v.specularColorMap.channel),specularIntensityMapUv:U&&d(v.specularIntensityMap.channel),transmissionMapUv:he&&d(v.transmissionMap.channel),thicknessMapUv:re&&d(v.thicknessMap.channel),alphaMapUv:we&&d(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Le||ot),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&($||we),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Le===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:J,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:I.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:$&&v.map.isVideoTexture===!0&&ft.getTransfer(v.map.colorSpace)===bt,decodeVideoTextureEmissive:Fe&&v.emissiveMap.isVideoTexture===!0&&ft.getTransfer(v.emissiveMap.colorSpace)===bt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Lt,flipSided:v.side===Mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:st&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&v.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function g(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(p(S,v),x(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function x(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let S=f[v.type],P;if(S){let R=pi[S];P=Cs.clone(R.uniforms)}else P=v.uniforms;return P}function b(v,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new q_(i,S,v,s),c.push(P),h.set(S,P)),P}function _(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:E}}function J_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _p(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,g,p,x){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:x},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=a(f),y.groupOrder=g,y.renderOrder=f.renderOrder,y.z=p,y.group=x),e++,y}function l(f,d,m,g,p,x,y){y.reversedDepth===!0&&(p=-p);let b=o(f,d,m,g,p,x);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(f,d,m,g,p,x){let y=o(f,d,m,g,p,x);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||$_),n.length>1&&n.sort(d||_p),s.length>1&&s.sort(d||_p)}function u(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function j_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new yp,i.set(n,[a])):s>=r.length?(a=new yp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new ve};break;case"SpotLight":t={position:new F,direction:new F,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function ey(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ty=0;function ny(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iy(i){let e=new Q_,t=ey(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Xe,a=new Xe;function o(c){let h=0,u=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,m=0,g=0,p=0,x=0,y=0,b=0,_=0,w=0,E=0,v=0,S=0,P=0,R=0;c.sort(ny);for(let I=0,H=c.length;I<H;I++){let D=c[I],G=D.color,X=D.intensity,V=D.distance,ce=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===fi?ce=D.shadow.map.texture:ce=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*X,u+=G.g*X,f+=G.b*X;else if(D.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(D.sh.coefficients[C],X);R++}else if(D.isSunLight){let C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let L=D.shadow,O=t.get(D);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[m]=O,n.sunShadowMap[m]=ce;let J=L.getViewportCount();for(let le=0;le<J;le++)n.sunShadowMatrix[g+le]=L.getMatrix(le),n.sunShadowCascade[g+le]=L._cascadeData[le];g+=J,m++}n.sun[d]=C,d++}else if(D.isDirectionalLight){let C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let L=D.shadow,O=t.get(D);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=ce,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=C,p++}else if(D.isSpotLight){let C=e.get(D);C.position.setFromMatrixPosition(D.matrixWorld),C.color.copy(G).multiplyScalar(X),C.distance=V,C.coneCos=Math.cos(D.angle),C.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),C.decay=D.decay,n.spot[y]=C;let L=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,L.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[y]=L.matrix,D.castShadow){let O=t.get(D);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=ce,v++}y++}else if(D.isRectAreaLight){let C=e.get(D);C.color.copy(G).multiplyScalar(X),C.halfWidth.set(D.width*.5,0,0),C.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=C,b++}else if(D.isPointLight){let C=e.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),C.distance=D.distance,C.decay=D.decay,D.castShadow){let L=D.shadow,O=t.get(D);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,O.shadowCameraNear=L.camera.near,O.shadowCameraFar=L.camera.far,n.pointShadow[x]=O,n.pointShadowMap[x]=ce,n.pointShadowMatrix[x]=D.shadow.matrix,E++}n.point[x]=C,x++}else if(D.isHemisphereLight){let C=e.get(D);C.skyColor.copy(D.color).multiplyScalar(X),C.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[_]=C,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.sunLength!==d||N.directionalLength!==p||N.pointLength!==x||N.spotLength!==y||N.rectAreaLength!==b||N.hemiLength!==_||N.numSunShadows!==m||N.numDirectionalShadows!==w||N.numPointShadows!==E||N.numSpotShadows!==v||N.numSpotMaps!==S||N.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=b,n.point.length=x,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,N.sunLength=d,N.directionalLength=p,N.pointLength=x,N.spotLength=y,N.rectAreaLength=b,N.hemiLength=_,N.numSunShadows=m,N.numDirectionalShadows=w,N.numPointShadows=E,N.numSpotShadows=v,N.numSpotMaps=S,N.numLightProbes=R,n.version=ty++)}function l(c,h){let u=0,f=0,d=0,m=0,g=0,p=0,x=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let _=c[y];if(_.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(x),u++}else if(_.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),f++}else if(_.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),a.identity(),r.copy(_.matrixWorld),r.premultiply(x),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(x),p++}}}return{setup:o,setupView:l,state:n}}function bp(i){let e=new iy(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bp(i),e.set(s,[o])):r>=a.length?(o=new bp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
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
}`,oy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],ly=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Mp=new Xe,Da=new F,lu=new F;function cy(i,e,t){let n=new ci,s=new Ve,r=new Ve,a=new pt,o=new ol,l=new ll,c={},h=t.maxTextureSize,u={[is]:Mn,[Mn]:is,[Lt]:Lt},f=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:ry,fragmentShader:ay}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Et;m.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new _t(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ns;let x=this.type;this.render=function(E,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===dd&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ns);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Pi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let H=x!==this.type;H&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=E.length;D<G;D++){let X=E[D],V=X.shadow;if(V===void 0){qe("WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ce=V.getFrameExtents();s.multiply(ce),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,V.mapSize.y=r.y));let C=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=C,V.map===null||H===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===gr){if(X.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Rt(s.x,s.y,{format:fi,type:It,minFilter:wt,magFilter:wt,generateMipmaps:!1}),V.map.texture.name=X.name+".shadowMap",V.map.depthTexture=new jn(s.x,s.y,Bn),V.map.depthTexture.name=X.name+".shadowMapDepth",V.map.depthTexture.format=Ei,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=en,V.map.depthTexture.magFilter=en}else X.isPointLight?(V.map=new Na(s.x),V.map.depthTexture=new la(s.x,On)):(V.map=new Rt(s.x,s.y),V.map.depthTexture=new jn(s.x,s.y,On)),V.map.depthTexture.name=X.name+".shadowMap",V.map.depthTexture.format=Ei,this.type===ns?(V.map.depthTexture.compareFunction=C?Qh:Pa,V.map.depthTexture.minFilter=wt,V.map.depthTexture.magFilter=wt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=en,V.map.depthTexture.magFilter=en);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let L=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();X.isPointLight!==!0&&V.updateMatrices(X,S);let O=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let J=0;J<L;J++){let le=V.getCamera(J);if(X.isPointLight){let q=V.camera,ue=V.matrix,z=X.distance||q.far;z!==q.far&&(q.far=z,q.updateProjectionMatrix()),Da.setFromMatrixPosition(X.matrixWorld),q.position.copy(Da),lu.copy(q.position),lu.add(oy[J]),q.up.copy(ly[J]),q.lookAt(lu),q.updateMatrixWorld(),ue.makeTranslation(-Da.x,-Da.y,-Da.z),Mp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Mp,q.coordinateSystem,q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,J),i.clear();else{J===0&&(i.setRenderTarget(V.map),i.clear());let q=V.getViewport(J);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),I.viewport(a)}n=V.getFrustum(J),_(v,S,le,X,O,this.type)}V.isPointLightShadow!==!0&&this.type===gr&&y(V,S),V.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(P,R,N)};function y(E,v){let S=e.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Rt(s.x,s.y,{format:fi,type:It}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,S,f,g,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,S,d,g,null)}function b(E,v,S,P){let R=null,N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=R.uuid,H=v.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let G=D[H];G===void 0&&(G=R.clone(),D[H]=G,v.addEventListener("dispose",w)),R=G}if(R.visible=v.visible,R.wireframe=v.wireframe,P===gr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=i.properties.get(R);I.light=S}return R}function _(E,v,S,P,R,N){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===gr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let D=e.update(E),G=E.material;if(Array.isArray(G)){let X=D.groups;for(let V=0,ce=X.length;V<ce;V++){let C=X[V],L=G[C.materialIndex];if(L&&L.visible){let O=b(E,L,P,N);E.onBeforeShadow(i,E,v,S,D,O,C),i.renderBufferDirect(S,null,D,O,E,C),E.onAfterShadow(i,E,v,S,D,O,C)}}}else if(G.visible){let X=b(E,G,P,N);E.onBeforeShadow(i,E,v,S,D,X,null),i.renderBufferDirect(S,null,D,X,E,null),E.onAfterShadow(i,E,v,S,D,X,null)}}let H=E.children;for(let D=0,G=H.length;D<G;D++)_(H[D],v,S,P,R,N)}function w(E){E.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],R=E.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function hy(i,e){function t(){let U=!1,he=new pt,re=null,Te=new pt(0,0,0,0);return{setMask:function(we){re!==we&&!U&&(i.colorMask(we,we,we,we),re=we)},setLocked:function(we){U=we},setClear:function(we,Ee,We,st,ye){ye===!0&&(we*=st,Ee*=st,We*=st),he.set(we,Ee,We,st),Te.equals(he)===!1&&(i.clearColor(we,Ee,We,st),Te.copy(he))},reset:function(){U=!1,re=null,Te.set(-1,0,0,0)}}}function n(){let U=!1,he=!1,re=null,Te=null,we=null;return{setReversed:function(Ee){if(he!==Ee){let We=e.get("EXT_clip_control");Ee?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),he=Ee;let st=we;we=null,this.setClear(st)}},getReversed:function(){return he},setTest:function(Ee){Ee?Q(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(Ee){re!==Ee&&!U&&(i.depthMask(Ee),re=Ee)},setFunc:function(Ee){if(he&&(Ee=Xd[Ee]),Te!==Ee){switch(Ee){case Go:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=Ee}},setLocked:function(Ee){U=Ee},setClear:function(Ee){we!==Ee&&(we=Ee,he&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){U=!1,re=null,Te=null,we=null,he=!1}}}function s(){let U=!1,he=null,re=null,Te=null,we=null,Ee=null,We=null,st=null,ye=null;return{setTest:function(Ze){U||(Ze?Q(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(Ze){he!==Ze&&!U&&(i.stencilMask(Ze),he=Ze)},setFunc:function(Ze,it,Pe){(re!==Ze||Te!==it||we!==Pe)&&(i.stencilFunc(Ze,it,Pe),re=Ze,Te=it,we=Pe)},setOp:function(Ze,it,Pe){(Ee!==Ze||We!==it||st!==Pe)&&(i.stencilOp(Ze,it,Pe),Ee=Ze,We=it,st=Pe)},setLocked:function(Ze){U=Ze},setClear:function(Ze){ye!==Ze&&(i.clearStencil(Ze),ye=Ze)},reset:function(){U=!1,he=null,re=null,Te=null,we=null,Ee=null,We=null,st=null,ye=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],g=null,p=!1,x=null,y=null,b=null,_=null,w=null,E=null,v=null,S=new ve(0,0,0),P=0,R=!1,N=null,I=null,H=null,D=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ce=0,C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(C)[1]),V=ce>=1):C.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),V=ce>=2);let L=null,O={},J=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),q=new pt().fromArray(J),ue=new pt().fromArray(le);function z(U,he,re,Te){let we=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(U,Ee),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<re;We++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(he+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Ee}let j={};j[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(er),Oe(!1),Le(Uh),Q(i.CULL_FACE),Ue(Pi);function Q(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function xe(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ne(U,he){return f[U]!==he?(i.bindFramebuffer(U,he),f[U]=he,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=he),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=he),!0):!1}function $(U,he){let re=m,Te=!1;if(U){re=d.get(he),re===void 0&&(re=[],d.set(he,re));let we=U.textures;if(re.length!==we.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,We=we.length;Ee<We;Ee++)re[Ee]=i.COLOR_ATTACHMENT0+Ee;re.length=we.length,Te=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,Te=!0);Te&&i.drawBuffers(re)}function pe(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let be={[ws]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};be[gd]=i.MIN,be[xd]=i.MAX;let fe={[vd]:i.ZERO,[hi]:i.ONE,[_d]:i.SRC_COLOR,[Bh]:i.SRC_ALPHA,[Ed]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[bd]:i.DST_ALPHA,[yd]:i.ONE_MINUS_SRC_COLOR,[Di]:i.ONE_MINUS_SRC_ALPHA,[wd]:i.ONE_MINUS_DST_COLOR,[Md]:i.ONE_MINUS_DST_ALPHA,[Td]:i.CONSTANT_COLOR,[Ad]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Rd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(U,he,re,Te,we,Ee,We,st,ye,Ze){if(U===Pi){p===!0&&(xe(i.BLEND),p=!1);return}if(p===!1&&(Q(i.BLEND),p=!0),U!==Ii){if(U!==x||Ze!==R){if((y!==ws||w!==ws)&&(i.blendEquation(i.FUNC_ADD),y=ws,w=ws),Ze)switch(U){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",U);break}else switch(U){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",U);break}b=null,_=null,E=null,v=null,S.set(0,0,0),P=0,x=U,R=Ze}return}we=we||he,Ee=Ee||re,We=We||Te,(he!==y||we!==w)&&(i.blendEquationSeparate(be[he],be[we]),y=he,w=we),(re!==b||Te!==_||Ee!==E||We!==v)&&(i.blendFuncSeparate(fe[re],fe[Te],fe[Ee],fe[We]),b=re,_=Te,E=Ee,v=We),(st.equals(S)===!1||ye!==P)&&(i.blendColor(st.r,st.g,st.b,ye),S.copy(st),P=ye),x=U,R=!1}function Se(U,he){U.side===Lt?xe(i.CULL_FACE):Q(i.CULL_FACE);let re=U.side===Mn;he&&(re=!re),Oe(re),U.blending===ss&&U.transparent===!1?Ue(Pi):Ue(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Te=U.stencilWrite;o.setTest(Te),Te&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Fe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(U){N!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),N=U)}function Le(U){U!==ud?(Q(i.CULL_FACE),U!==I&&(U===Uh?i.cullFace(i.BACK):U===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),I=U}function Ye(U){U!==H&&(V&&i.lineWidth(U),H=U)}function Fe(U,he,re){U?(Q(i.POLYGON_OFFSET_FILL),(D!==he||G!==re)&&(D=he,G=re,a.getReversed()&&(he=-he,re=-re),i.polygonOffset(he,re))):xe(i.POLYGON_OFFSET_FILL)}function Je(U){U?Q(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function ct(U){U===void 0&&(U=i.TEXTURE0+X-1),L!==U&&(i.activeTexture(U),L=U)}function ot(U,he,re){re===void 0&&(L===null?re=i.TEXTURE0+X-1:re=L);let Te=O[re];Te===void 0&&(Te={type:void 0,texture:void 0},O[re]=Te),(Te.type!==U||Te.texture!==he)&&(L!==re&&(i.activeTexture(re),L=re),i.bindTexture(U,he||j[U]),Te.type=U,Te.texture=he)}function B(){let U=O[L];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Dt(){try{i.compressedTexImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function ae(){try{i.texSubImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function K(){try{i.texSubImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function de(){try{i.texStorage2D(...arguments)}catch(U){je("WebGLState:",U)}}function A(){try{i.texStorage3D(...arguments)}catch(U){je("WebGLState:",U)}}function M(){try{i.texImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function W(){try{i.texImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function ie(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function te(U,he){u[U]!==he&&(i.pixelStorei(U,he),u[U]=he)}function ge(U){q.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),q.copy(U))}function me(U){ue.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ue.copy(U))}function se(U,he){let re=c.get(he);re===void 0&&(re=new WeakMap,c.set(he,re));let Te=re.get(U);Te===void 0&&(Te=i.getUniformBlockIndex(he,U.name),i.uniformBlockBinding(he,Te,Te),re.set(U,Te))}function oe(U,he,re){let we=c.get(he).get(U);l[we]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,re),l[we]=re)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},L=null,O={},f={},l={},d=new WeakMap,m=[],g=null,p=!1,x=null,y=null,b=null,_=null,w=null,E=null,v=null,S=new ve(0,0,0),P=0,R=!1,N=null,I=null,H=null,D=null,G=null,q.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:xe,bindFramebuffer:Ne,drawBuffers:$,useProgram:pe,setBlending:Ue,setMaterial:Se,setFlipSided:Oe,setCullFace:Le,setLineWidth:Ye,setPolygonOffset:Fe,setScissorTest:Je,activeTexture:ct,bindTexture:ot,unbindTexture:B,compressedTexImage2D:Dt,compressedTexImage3D:gt,texImage2D:M,texImage3D:W,pixelStorei:te,getParameter:ie,updateUBOMapping:se,uniformBlockBinding:oe,texStorage2D:de,texStorage3D:A,texSubImage2D:ae,texSubImage3D:K,compressedTexSubImage2D:Re,compressedTexSubImage3D:_e,scissor:ge,viewport:me,reset:Me}}function uy(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,g=new FinalizationRegistry(A=>m.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,M){return p?new OffscreenCanvas(A,M):$r("canvas")}function y(A,M,W){let ie=1,te=de(A);if((te.width>W||te.height>W)&&(ie=W/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ge=Math.floor(ie*te.width),me=Math.floor(ie*te.height);f===void 0&&(f=x(ge,me));let se=M?x(ge,me):f;return se.width=ge,se.height=me,se.getContext("2d").drawImage(A,0,0,ge,me),qe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ge+"x"+me+")."),se}else return"data"in A&&qe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function b(A){return A.generateMipmaps}function _(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,M,W,ie,te,ge=!1){if(A!==null){if(i[A]!==void 0)return i[A];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me;ie&&(me=e.get("EXT_texture_norm16"),me||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=M;if(M===i.RED&&(W===i.FLOAT&&(se=i.R32F),W===i.HALF_FLOAT&&(se=i.R16F),W===i.UNSIGNED_BYTE&&(se=i.R8),W===i.UNSIGNED_SHORT&&me&&(se=me.R16_EXT),W===i.SHORT&&me&&(se=me.R16_SNORM_EXT)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(se=i.R8UI),W===i.UNSIGNED_SHORT&&(se=i.R16UI),W===i.UNSIGNED_INT&&(se=i.R32UI),W===i.BYTE&&(se=i.R8I),W===i.SHORT&&(se=i.R16I),W===i.INT&&(se=i.R32I)),M===i.RG&&(W===i.FLOAT&&(se=i.RG32F),W===i.HALF_FLOAT&&(se=i.RG16F),W===i.UNSIGNED_BYTE&&(se=i.RG8),W===i.UNSIGNED_SHORT&&me&&(se=me.RG16_EXT),W===i.SHORT&&me&&(se=me.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(se=i.RG8UI),W===i.UNSIGNED_SHORT&&(se=i.RG16UI),W===i.UNSIGNED_INT&&(se=i.RG32UI),W===i.BYTE&&(se=i.RG8I),W===i.SHORT&&(se=i.RG16I),W===i.INT&&(se=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(se=i.RGB8UI),W===i.UNSIGNED_SHORT&&(se=i.RGB16UI),W===i.UNSIGNED_INT&&(se=i.RGB32UI),W===i.BYTE&&(se=i.RGB8I),W===i.SHORT&&(se=i.RGB16I),W===i.INT&&(se=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),W===i.UNSIGNED_INT&&(se=i.RGBA32UI),W===i.BYTE&&(se=i.RGBA8I),W===i.SHORT&&(se=i.RGBA16I),W===i.INT&&(se=i.RGBA32I)),M===i.RGB&&(W===i.UNSIGNED_SHORT&&me&&(se=me.RGB16_EXT),W===i.SHORT&&me&&(se=me.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),M===i.RGBA){let oe=ge?Jr:ft.getTransfer(te);W===i.FLOAT&&(se=i.RGBA32F),W===i.HALF_FLOAT&&(se=i.RGBA16F),W===i.UNSIGNED_BYTE&&(se=oe===bt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&me&&(se=me.RGBA16_EXT),W===i.SHORT&&me&&(se=me.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(A,M){let W;return A?M===null||M===On||M===Ts?W=i.DEPTH24_STENCIL8:M===Bn?W=i.DEPTH32F_STENCIL8:M===vr&&(W=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===On||M===Ts?W=i.DEPTH_COMPONENT24:M===Bn?W=i.DEPTH_COMPONENT32F:M===vr&&(W=i.DEPTH_COMPONENT16),W}function S(A,M){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==en&&A.minFilter!==wt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function P(A){let M=new WeakRef(A);n.get(A).__ref=M,m.add(M),g.register(A,M,M)}function R(A){let M=n.get(A).__ref;M!==void 0&&(m.delete(M),g.unregister(M))}function N(A){H(A.target)}function I(A){D(A.target)}function H(A){A.removeEventListener("dispose",N),R(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function D(A){A.removeEventListener("dispose",I),R(A),ce(A)}function G(){for(let A of m){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):H(M))}m.clear(),u.clear()}function X(A){let M=n.get(A);if(M.__webglInit===void 0)return;let W=A.source,ie=d.get(W);if(ie){let te=ie[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&V(A),Object.keys(ie).length===0&&d.delete(W)}n.remove(A)}function V(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let W=A.source,ie=d.get(W);delete ie[M.__cacheKey],a.memory.textures--}function ce(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A&&H(W),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let ge=0;ge<M.__webglFramebuffer[te].length;ge++)i.deleteFramebuffer(M.__webglFramebuffer[te][ge]);else i.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)i.deleteFramebuffer(M.__webglFramebuffer[te]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ie=A.textures;for(let te=0,ge=ie.length;te<ge;te++){let me=n.get(ie[te]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ie[te])}n.remove(A)}let C=0;function L(){C=0}function O(){return C}function J(A){C=A}function le(){let A=C;return A>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function q(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function ue(A,M){let W=n.get(A);if(A.isVideoTexture&&Re(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let ie=A.image;if(ie===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(W,A,M);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function z(A,M){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Se(W,A,M);return}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function j(A,M){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){Se(W,A,M);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function Q(A,M){let W=n.get(A);if(A.version>0&&W.__version!==A.version){Oe(W,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let xe={[tr]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},Ne={[en]:i.NEAREST,[Ld]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[wt]:i.LINEAR,[wl]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},$={[Od]:i.NEVER,[eu]:i.ALWAYS,[Bd]:i.LESS,[Pa]:i.LEQUAL,[zd]:i.EQUAL,[Qh]:i.GEQUAL,[kd]:i.GREATER,[Hd]:i.NOTEQUAL};function pe(A,M){if(M.type===Bn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===wt||M.magFilter===wl||M.magFilter===Ma||M.magFilter===Fn||M.minFilter===wt||M.minFilter===wl||M.minFilter===Ma||M.minFilter===Fn)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,xe[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,xe[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,xe[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ne[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ne[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,$[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==Ma&&M.minFilter!==Fn||M.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function be(A,M){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",N),P(M));let ie=M.source,te=d.get(ie);te===void 0&&(te={},d.set(ie,te));let ge=q(M);if(ge!==A.__cacheKey){te[ge]===void 0&&(te[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),te[ge].usedTimes++;let me=te[A.__cacheKey];me!==void 0&&(te[A.__cacheKey].usedTimes--,me.usedTimes===0&&V(M)),A.__cacheKey=ge,A.__webglTexture=te[ge].texture}return W}function fe(A,M,W){return Math.floor(Math.floor(A/W)/M)}function Ue(A,M,W,ie){let ge=A.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,W,ie,M.data);else{ge.sort((U,he)=>U.start-he.start);let me=0;for(let U=1;U<ge.length;U++){let he=ge[me],re=ge[U],Te=he.start+he.count,we=fe(re.start,M.width,4),Ee=fe(he.start,M.width,4);re.start<=Te+1&&we===Ee&&fe(re.start+re.count-1,M.width,4)===we?he.count=Math.max(he.count,re.start+re.count-he.start):(++me,ge[me]=re)}ge.length=me+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let U=0,he=ge.length;U<he;U++){let re=ge[U],Te=Math.floor(re.start/4),we=Math.ceil(re.count/4),Ee=Te%M.width,We=Math.floor(Te/M.width),st=we,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Ee,We,st,ye,W,ie,M.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function Se(A,M,W){let ie=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=i.TEXTURE_3D);let te=be(A,M),ge=M.source;t.bindTexture(ie,A.__webglTexture,i.TEXTURE0+W);let me=n.get(ge);if(ge.version!==me.__version||te===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ye=ft.getPrimaries(ft.workingColorSpace),Ze=M.colorSpace===Ui?null:ft.getPrimaries(M.colorSpace),it=M.colorSpace===Ui||ye===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let oe=y(M.image,!1,s.maxTextureSize);oe=_e(M,oe);let Me=r.convert(M.format,M.colorSpace),U=r.convert(M.type),he=E(M.internalFormat,Me,U,M.normalized,M.colorSpace,M.isVideoTexture);pe(ie,M);let re,Te=M.mipmaps,we=M.isVideoTexture!==!0,Ee=me.__version===void 0||te===!0,We=ge.dataReady,st=S(M,oe);if(M.isDepthTexture)he=v(M.format===Li,M.type),Ee&&(we?t.texStorage2D(i.TEXTURE_2D,1,he,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,he,oe.width,oe.height,0,Me,U,null));else if(M.isDataTexture)if(Te.length>0){we&&Ee&&t.texStorage2D(i.TEXTURE_2D,st,he,Te[0].width,Te[0].height);for(let ye=0,Ze=Te.length;ye<Ze;ye++)re=Te[ye],we?We&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,re.width,re.height,Me,U,re.data):t.texImage2D(i.TEXTURE_2D,ye,he,re.width,re.height,0,Me,U,re.data);M.generateMipmaps=!1}else we?(Ee&&t.texStorage2D(i.TEXTURE_2D,st,he,oe.width,oe.height),We&&Ue(M,oe,Me,U)):t.texImage2D(i.TEXTURE_2D,0,he,oe.width,oe.height,0,Me,U,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){we&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,he,Te[0].width,Te[0].height,oe.depth);for(let ye=0,Ze=Te.length;ye<Ze;ye++)if(re=Te[ye],M.format!==wn)if(Me!==null)if(we){if(We)if(M.layerUpdates.size>0){let it=au(re.width,re.height,M.format,M.type);for(let Pe of M.layerUpdates){let Mt=re.data.subarray(Pe*it/re.data.BYTES_PER_ELEMENT,(Pe+1)*it/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Pe,re.width,re.height,1,Me,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,re.width,re.height,oe.depth,Me,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,he,re.width,re.height,oe.depth,0,re.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,re.width,re.height,oe.depth,Me,U,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,he,re.width,re.height,oe.depth,0,Me,U,re.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{we&&Ee&&t.texStorage2D(i.TEXTURE_2D,st,he,Te[0].width,Te[0].height);for(let ye=0,Ze=Te.length;ye<Ze;ye++)re=Te[ye],M.format!==wn?Me!==null?we?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,re.width,re.height,Me,re.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,he,re.width,re.height,0,re.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?We&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,re.width,re.height,Me,U,re.data):t.texImage2D(i.TEXTURE_2D,ye,he,re.width,re.height,0,Me,U,re.data)}else if(M.isDataArrayTexture)if(we){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,he,oe.width,oe.height,oe.depth),We)if(M.layerUpdates.size>0){let ye=au(oe.width,oe.height,M.format,M.type);for(let Ze of M.layerUpdates){let it=oe.data.subarray(Ze*ye/oe.data.BYTES_PER_ELEMENT,(Ze+1)*ye/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,oe.width,oe.height,1,Me,U,it)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,U,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,oe.width,oe.height,oe.depth,0,Me,U,oe.data);else if(M.isData3DTexture)we?(Ee&&t.texStorage3D(i.TEXTURE_3D,st,he,oe.width,oe.height,oe.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,U,oe.data)):t.texImage3D(i.TEXTURE_3D,0,he,oe.width,oe.height,oe.depth,0,Me,U,oe.data);else if(M.isFramebufferTexture){if(Ee)if(we)t.texStorage2D(i.TEXTURE_2D,st,he,oe.width,oe.height);else{let ye=oe.width,Ze=oe.height;for(let it=0;it<st;it++)t.texImage2D(i.TEXTURE_2D,it,he,ye,Ze,0,Me,U,null),ye>>=1,Ze>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),oe.parentNode!==ye){ye.appendChild(oe),u.add(M),ye.onpaint=Ze=>{let it=Ze.changedElements;for(let Pe of u)it.includes(Pe.image)&&(Pe.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let it=i.RGBA,Pe=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,Pe,Mt,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Te.length>0){if(we&&Ee){let ye=de(Te[0]);t.texStorage2D(i.TEXTURE_2D,st,he,ye.width,ye.height)}for(let ye=0,Ze=Te.length;ye<Ze;ye++)re=Te[ye],we?We&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Me,U,re):t.texImage2D(i.TEXTURE_2D,ye,he,Me,U,re);M.generateMipmaps=!1}else if(we){if(Ee){let ye=de(oe);t.texStorage2D(i.TEXTURE_2D,st,he,ye.width,ye.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,U,oe)}else t.texImage2D(i.TEXTURE_2D,0,he,Me,U,oe);b(M)&&M.mipmapsAutoUpdate===!0&&_(ie),me.__version=ge.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Oe(A,M,W){if(M.image.length!==6)return;let ie=be(A,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let ge=n.get(te);if(te.version!==ge.__version||ie===!0){t.activeTexture(i.TEXTURE0+W);let me=ft.getPrimaries(ft.workingColorSpace),se=M.colorSpace===Ui?null:ft.getPrimaries(M.colorSpace),oe=M.colorSpace===Ui||me===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Me=M.isCompressedTexture||M.image[0].isCompressedTexture,U=M.image[0]&&M.image[0].isDataTexture,he=[];for(let Pe=0;Pe<6;Pe++)!Me&&!U?he[Pe]=y(M.image[Pe],!0,s.maxCubemapSize):he[Pe]=U?M.image[Pe].image:M.image[Pe],he[Pe]=_e(M,he[Pe]);let re=he[0],Te=r.convert(M.format,M.colorSpace),we=r.convert(M.type),Ee=E(M.internalFormat,Te,we,M.normalized,M.colorSpace),We=M.isVideoTexture!==!0,st=ge.__version===void 0||ie===!0,ye=te.dataReady,Ze=S(M,re);pe(i.TEXTURE_CUBE_MAP,M);let it;if(M.isDepthTexture){if(Ee=v(M.format===Li,M.type),st)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,re.width,re.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ee,re.width,re.height,0,Te,we,null)}else if(Me){We&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Ee,re.width,re.height);for(let Pe=0;Pe<6;Pe++){it=he[Pe].mipmaps;for(let Mt=0;Mt<it.length;Mt++){let Kt=it[Mt];M.format!==wn?Te!==null?We?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt,0,0,Kt.width,Kt.height,Te,Kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt,Ee,Kt.width,Kt.height,0,Kt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt,0,0,Kt.width,Kt.height,Te,we,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt,Ee,Kt.width,Kt.height,0,Te,we,Kt.data)}}}else{if(it=M.mipmaps,We&&st){it.length>0&&Ze++;let Pe=de(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Ee,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(U){We?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,he[Pe].width,he[Pe].height,Te,we,he[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ee,he[Pe].width,he[Pe].height,0,Te,we,he[Pe].data);for(let Mt=0;Mt<it.length;Mt++){let Vi=it[Mt].image[Pe].image;We?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt+1,0,0,Vi.width,Vi.height,Te,we,Vi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt+1,Ee,Vi.width,Vi.height,0,Te,we,Vi.data)}}else{We?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Te,we,he[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ee,Te,we,he[Pe]);for(let Mt=0;Mt<it.length;Mt++){let Kt=it[Mt];We?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt+1,0,0,Te,we,Kt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Mt+1,Ee,Te,we,Kt.image[Pe])}}}b(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ge.__version=te.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Le(A,M,W,ie,te,ge){let me=r.convert(W.format,W.colorSpace),se=r.convert(W.type),oe=E(W.internalFormat,me,se,W.normalized,W.colorSpace),Me=n.get(M),U=n.get(W);if(U.__renderTarget=M,!Me.__hasExternalTextures){let he=Math.max(1,M.width>>ge),re=Math.max(1,M.height>>ge);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ge,oe,he,re,M.depth,0,me,se,null):t.texImage2D(te,ge,oe,he,re,0,me,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),K(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,te,U.__webglTexture,0,ae(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,te,U.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(A,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let ie=M.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,ge=v(M.stencilBuffer,te),me=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;K(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(M),ge,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(M),ge,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ge,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,A)}else{let ie=M.textures;for(let te=0;te<ie.length;te++){let ge=ie[te],me=r.convert(ge.format,ge.colorSpace),se=r.convert(ge.type),oe=E(ge.internalFormat,me,se,ge.normalized,ge.colorSpace);K(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(M),oe,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(M),oe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,oe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(A,M,W){let ie=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(M.depthTexture);te.__renderTarget=M;let ge=ie?M.depthTexture.image[0]:M.depthTexture.image;(!te.__webglTexture||ge.width!==M.width||ge.height!==M.height)&&(ge.width=M.width,ge.height=M.height,M.depthTexture.needsUpdate=!0),ie?Q(M.depthTexture,0):ue(M.depthTexture,0);let me=te.__webglTexture,se=ae(M),oe=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Me=M.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ei)K(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,oe,me,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Me,oe,me,0);else if(M.depthTexture.format===Li)K(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,oe,me,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Me,oe,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(A){let M=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ie=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=ie}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let ie=0;ie<6;ie++)Fe(M.__webglFramebuffer[ie],A,ie);else A.texture.mipmaps.length>0?Fe(M.__webglFramebuffer[0],A,0):Fe(M.__webglFramebuffer,A,0);else if(W){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=i.createRenderbuffer(),Ye(M.__webglDepthbuffer[ie],A,!1);else{let te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ye(M.__webglDepthbuffer,A,!1);else{let te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(A,M,W){let ie=n.get(A);M!==void 0&&Le(ie.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Je(A)}function ot(A){let M=A.texture,W=n.get(A),ie=n.get(M);A.addEventListener("dispose",I),P(A);let te=A.textures,ge=A.isWebGLCubeRenderTarget===!0,me=te.length>1;if(me||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=M.version,a.memory.textures++),ge){W.__webglFramebuffer=[];for(let se=0;se<6;se++)if(M.mipmaps.length>0){W.__webglFramebuffer[se]=[];for(let oe=0;oe<M.mipmaps.length;oe++)W.__webglFramebuffer[se][oe]=i.createFramebuffer()}else W.__webglFramebuffer[se]=i.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let se=0;se<M.mipmaps.length;se++)W.__webglFramebuffer[se]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(me)for(let se=0,oe=te.length;se<oe;se++){let Me=n.get(te[se]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&K(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let se=0;se<te.length;se++){let oe=te[se];W.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[se]);let Me=r.convert(oe.format,oe.colorSpace),U=r.convert(oe.type),he=E(oe.internalFormat,Me,U,oe.normalized,oe.colorSpace,A.isXRRenderTarget===!0),re=ae(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,he,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,W.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(W.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),pe(i.TEXTURE_CUBE_MAP,M);for(let se=0;se<6;se++)if(M.mipmaps.length>0)for(let oe=0;oe<M.mipmaps.length;oe++)Le(W.__webglFramebuffer[se][oe],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else Le(W.__webglFramebuffer[se],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);b(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(me){for(let se=0,oe=te.length;se<oe;se++){let Me=te[se],U=n.get(Me),he=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(he=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,U.__webglTexture),pe(he,Me),Le(W.__webglFramebuffer,A,Me,i.COLOR_ATTACHMENT0+se,he,0),b(Me)&&_(he)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(se=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,ie.__webglTexture),pe(se,M),M.mipmaps.length>0)for(let oe=0;oe<M.mipmaps.length;oe++)Le(W.__webglFramebuffer[oe],A,M,i.COLOR_ATTACHMENT0,se,oe);else Le(W.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,se,0);b(M)?_(se):M.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Je(A)}function B(A){let M=A.textures;for(let W=0,ie=M.length;W<ie;W++){let te=M[W];if(b(te)&&te.mipmapsAutoUpdate===!0){let ge=w(A),me=n.get(te).__webglTexture;t.bindTexture(ge,me),_(ge),t.unbindTexture()}}}let Dt=[];function gt(A){if(A.samples>0){if(K(A)===!1){let M=A.textures,W=A.width,ie=A.height,te=i.COLOR_BUFFER_BIT,ge=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(A),se=M.length>1;if(se)for(let Me=0;Me<M.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Me=0;Me<M.length;Me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[Me]);let U=n.get(M[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,W,ie,0,0,W,ie,te,i.NEAREST),l===!0&&(Dt.length=0,Dt.push(i.COLOR_ATTACHMENT0+Me),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Dt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Me=0;Me<M.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,me.__webglColorRenderbuffer[Me]);let U=n.get(M[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ae(A){return Math.min(s.maxSamples,A.samples)}function K(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Re(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function _e(A,M){let W=A.colorSpace,ie=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==Kr&&W!==Ui&&(ft.getTransfer(W)===bt?(ie!==wn||te!==ln)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",W)),M}function de(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=L,this.getTextureUnits=O,this.setTextureUnits=J,this.setTexture2D=ue,this.setTexture2DArray=z,this.setTexture3D=j,this.setTextureCube=Q,this.rebindTextures=ct,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=K,this.dispose=G}function fy(i,e){function t(n,s=Ui){let r,a=ft.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yh)return i.BYTE;if(n===Zh)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===El)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===It)return i.HALF_FLOAT;if(n===$h)return i.ALPHA;if(n===jh)return i.RGB;if(n===wn)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===Ni)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===fi)return i.RG;if(n===Rl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===Sa||n===wa||n===Ea||n===Ta)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Dl||n===Ll||n===Nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Aa||n===kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ul||n===Fl)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bl)return r.COMPRESSED_R11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return r.COMPRESSED_RG11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===Jl||n===$l||n===jl||n===Ql||n===ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===nc||n===ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===rc||n===Ca||n===ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mt({vertexShader:dy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new ma(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,g=typeof XRWebGLBinding<"u",p=new mu,x={},y=t.getContextAttributes(),b=null,_=null,w=[],E=[],v=new Ve,S=null,P=null,R=new jt;R.viewport=new pt;let N=new jt;N.viewport=new pt;let I=[R,N],H=new yl,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ue=w[q];return ue===void 0&&(ue=new rr,w[q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(q){let ue=w[q];return ue===void 0&&(ue=new rr,w[q]=ue),ue.getGripSpace()},this.getHand=function(q){let ue=w[q];return ue===void 0&&(ue=new rr,w[q]=ue),ue.getHandSpace()};function X(q){let ue=E.indexOf(q.inputSource);if(ue===-1)return;let z=w[ue];z!==void 0&&(z.update(q.inputSource,q.frame,c||a),z.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ce);for(let q=0;q<w.length;q++){let ue=E[q];ue!==null&&(E[q]=null,w[q].disconnect(ue))}D=null,G=null,p.reset();for(let q in x)delete x[q];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,_=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),P!==null){let q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,j=null,Q=null;y.depth&&(Q=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=y.stencil?Li:Ei,j=y.stencil?Ts:On);let xe={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Rt(f.textureWidth,f.textureHeight,{format:wn,type:ln,depthTexture:new jn(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Rt(d.framebufferWidth,d.framebufferHeight,{format:wn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ce(q){for(let ue=0;ue<q.removed.length;ue++){let z=q.removed[ue],j=E.indexOf(z);j>=0&&(E[j]=null,w[j].disconnect(z))}for(let ue=0;ue<q.added.length;ue++){let z=q.added[ue],j=E.indexOf(z);if(j===-1){for(let xe=0;xe<w.length;xe++)if(xe>=E.length){E.push(z),j=xe;break}else if(E[xe]===null){E[xe]=z,j=xe;break}if(j===-1)break}let Q=w[j];Q&&Q.connect(z)}}function C(q,ue){ue===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ue.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ue=q.near,z=q.far;p.texture!==null&&(p.depthNear>0&&(ue=p.depthNear),p.depthFar>0&&(z=p.depthFar)),H.near=N.near=R.near=ue,H.far=N.far=R.far=z,(D!==H.near||G!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,G=H.far),H.layers.mask=q.layers.mask|6,R.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let j=q.parent,Q=H.cameras;C(H,j);for(let xe=0;xe<Q.length;xe++)C(Q[xe],j);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),L(q,H,j)};function L(q,ue,z){z===null?q.matrix.copy(ue.matrixWorld):(q.matrix.copy(z.matrixWorld),q.matrix.invert(),q.matrix.multiply(ue.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=$o*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(q){return x[q]};let O=null;function J(q,ue){if(h=ue.getViewerPose(c||a),m=ue,h!==null){let z=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let j=!1;z.length!==H.cameras.length&&(H.cameras.length=0,j=!0);for(let $=0;$<z.length;$++){let pe=z[$],be=null;if(d!==null)be=d.getViewport(pe);else{let Ue=u.getViewSubImage(f,pe);be=Ue.viewport,$===0&&(e.setRenderTargetTextures(_,Ue.colorTexture,Ue.depthStencilTexture),e.setRenderTarget(_))}let fe=I[$];fe===void 0&&(fe=new jt,fe.layers.enable($),fe.viewport=new pt,I[$]=fe),fe.matrix.fromArray(pe.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(pe.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(be.x,be.y,be.width,be.height),$===0&&(H.matrix.copy(fe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),j===!0&&H.cameras.push(fe)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let $=u.getDepthInformation(z[0]);$&&$.isValid&&$.texture&&p.init($,s.renderState)}if(Q&&Q.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let $=0;$<z.length;$++){let pe=z[$].camera;if(pe){let be=x[pe];be||(be=new ca,x[pe]=be);let fe=u.getCameraImage(pe);be.sourceTexture=fe}}}}for(let z=0;z<w.length;z++){let j=E[z],Q=w[z];j!==null&&Q!==void 0&&Q.update(j,ue,c||a)}O&&O(q,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),m=null}let le=new Sp;le.setAnimationLoop(J),this.setAnimationLoop=function(q){O=q},this.dispose=function(){}}},my=new Xe,Lp=new Ke;Lp.set(-1,0,0,0,1,0,0,0,1);function gy(i,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,iu(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,y,b,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),f(p,x),x.isMeshPhysicalMaterial&&d(p,x,_)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),g(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?l(p,x,y,b):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===Mn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===Mn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let y=e.get(x),b=y.envMap,_=y.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Lp),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,y,b){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*y,p.scale.value=b*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function f(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function d(p,x,y){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Mn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function g(p,x){let y=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xy(i,e,t,n){let s={},r={};function a(y,b){let _=b.program;n.uniformBlockBinding(y,_,s[y.id])}function o(y,b){let _=s[y.id];_===void 0&&(m(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",p));let w=b.program;n.updateUBOMapping(y,w);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let b=i.createBuffer(),_=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],_=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,v=_.length;E<v;E++){let S=_[E];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],E,P,w);else h(S,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,_,w){if(f(y,b,_,w)===!0){let E=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){let R=v[P],N=g(R,!0);u(R,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function u(y,b,_){typeof y=="number"||typeof y=="boolean"?b[_]=y:y.isMatrix3?(b[_]=y.elements[0],b[_+1]=y.elements[1],b[_+2]=y.elements[2],b[_+3]=0,b[_+4]=y.elements[3],b[_+5]=y.elements[4],b[_+6]=y.elements[5],b[_+7]=0,b[_+8]=y.elements[6],b[_+9]=y.elements[7],b[_+10]=y.elements[8],b[_+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-_),_):y.toArray(b,_)}function f(y,b,_,w){let E=y.value,v=b+"_"+_;if(Array.isArray(E)){w[v]===void 0&&(w[v]=[]);let S=w[v],P=!1;for(let R=0;R<E.length;R++)d(E[R],S,R)===!0&&(P=!0);return P}return d(E,w,v)}function d(y,b,_){if(b[_]===void 0)return typeof y=="number"||typeof y=="boolean"?b[_]=y:ArrayBuffer.isView(y)?b[_]=y.slice():b[_]=y.clone(),!0;{let w=b[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return b[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function m(y){let b=y.uniforms,_=0,w=16;for(let v=0,S=b.length;v<S;v++){let P=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,N=P.length;R<N;R++){let I=P[R],H=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(b[v])||Array.isArray(I.value),G=_;for(let V=0,ce=H.length;V<ce;V++){let C=H[V],L=g(C,D),O=_%w,J=O%L.boundary,le=O+J;_+=J,le!==0&&w-le<L.storage&&(_+=w-le),V===0&&(G=_),_+=L.storage}let X=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new X((_-G)/Float32Array.BYTES_PER_ELEMENT),I.__offset=G}}let E=_%w;return E>0&&(_+=w-E),y.__size=_,y.__cache={},this}function g(y,b){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(y){let b=y.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:x}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function _y(){return di===null&&(di=new Wt(vy,16,16,fi,It),di.name="DFG_LUT",di.minFilter=wt,di.magFilter=wt,di.wrapS=ri,di.wrapT=ri,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Ua=class{constructor(e={}){let{canvas:t=Gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ln}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=d,p=new Set([Pl,Rl,Cl]),x=new Set([ln,On,vr,Ts,Tl,Al]),y=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,E=null,v=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,I=null,H=null,D=null,G=null;this._outputColorSpace=Dn;let X=0,V=0,ce=null,C=-1,L=null,O=new pt,J=new pt,le=null,q=new ve(0),ue=0,z=t.width,j=t.height,Q=1,xe=null,Ne=null,$=new pt(0,0,z,j),pe=new pt(0,0,z,j),be=!1,fe=new ci,Ue=new tl,Se=!1,Oe=!1,Le=new Xe,Ye=new F,Fe=new pt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function ot(){return ce===null?Q:1}let B=n;function Dt(T,k){return t.getContext(T,k)}let gt,ae,K,Re,_e,de,A,M,W,ie,te,ge,me,se,oe,Me,U,he,re,Te,we,Ee,We;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),B===null){let k="webgl2";if(B=Dt(k,T),B===null)throw Dt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(T){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),je("WebGLRenderer: "+T.message),T}function st(){gt=new Pv(B),gt.init(),we=new fy(B,gt),ae=new _v(B,gt,e,we),K=new hy(B,gt),ae.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),H=B.createFramebuffer(),D=B.createFramebuffer(),G=B.createFramebuffer(),Re=new Lv(B),_e=new J_,de=new uy(B,gt,K,_e,ae,we,Re),A=new Rv(R),M=new Ug(B),Ee=new xv(B,M),W=new Iv(B,M,Re,Ee),ie=new Uv(B,W,M,Ee,Re),he=new Nv(B,ae,de),oe=new yv(_e),te=new K_(R,A,gt,ae,Ee,oe),ge=new gy(R,_e),me=new j_,se=new sy(gt),U=new gv(R,A,K,ie,m,l),Me=new cy(R,ie,ae),We=new xy(B,Re,ae,K),re=new vv(B,gt,Re),Te=new Dv(B,gt,Re),Re.programs=te.programs,R.capabilities=ae,R.extensions=gt,R.properties=_e,R.renderLists=me,R.shadowMap=Me,R.state=K,R.info=Re}g!==ln&&(P=new Ov(g,t.width,t.height,o,s,r));let ye=new gu(R,B);this.xr=ye,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T!==void 0&&(Q=T,this.setSize(z,j,!1))},this.getSize=function(T){return T.set(z,j)},this.setSize=function(T,k,ee=!0){if(ye.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,j=k,t.width=Math.floor(T*Q),t.height=Math.floor(k*Q),ee===!0&&(t.style.width=T+"px",t.style.height=k+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(z*Q,j*Q).floor()},this.setDrawingBufferSize=function(T,k,ee){z=T,j=k,Q=ee,t.width=Math.floor(T*ee),t.height=Math.floor(k*ee),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(g===ln){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(O)},this.getViewport=function(T){return T.copy($)},this.setViewport=function(T,k,ee,Y){T.isVector4?$.set(T.x,T.y,T.z,T.w):$.set(T,k,ee,Y),K.viewport(O.copy($).multiplyScalar(ot()).round())},this.getScissor=function(T){return T.copy(pe)},this.setScissor=function(T,k,ee,Y){T.isVector4?pe.set(T.x,T.y,T.z,T.w):pe.set(T,k,ee,Y),K.scissor(J.copy(pe).multiplyScalar(ot()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(T){K.setScissorTest(be=T)},this.setOpaqueSort=function(T){xe=T},this.setTransparentSort=function(T){Ne=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,ee=!0){let Y=0;if(T){let Z=!1;if(ce!==null){let Ce=ce.texture.format;Z=p.has(Ce)}if(Z){let Ce=ce.texture.type,Be=x.has(Ce),Ae=U.getClearColor(),De=U.getClearAlpha(),He=Ae.r,tt=Ae.g,ht=Ae.b;Be?(y[0]=He,y[1]=tt,y[2]=ht,y[3]=De,B.clearBufferuiv(B.COLOR,0,y)):(b[0]=He,b[1]=tt,b[2]=ht,b[3]=De,B.clearBufferiv(B.COLOR,0,b))}else Y|=B.COLOR_BUFFER_BIT}k&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),U.dispose(),me.dispose(),se.dispose(),de.dispose(),_e.dispose(),A.dispose(),ie.dispose(),W.dispose(),Ee.dispose(),We.dispose(),te.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",xf),ye.removeEventListener("sessionend",vf),ms.stop()};function Ze(T){T.preventDefault(),jr("WebGLRenderer: Context Lost."),N=!0}function it(){jr("WebGLRenderer: Context Restored."),N=!1;let T=Re.autoReset,k=Me.enabled,ee=Me.autoUpdate,Y=Me.needsUpdate,Z=Me.type;st(),Re.autoReset=T,Me.enabled=k,Me.autoUpdate=ee,Me.needsUpdate=Y,Me.type=Z}function Pe(T){je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Mt(T){let k=T.target;k.removeEventListener("dispose",Mt),Kt(k)}function Kt(T){Vi(T),_e.remove(T)}function Vi(T){let k=_e.get(T).programs;k!==void 0&&(k.forEach(function(ee){te.releaseProgram(ee)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,ee,Y,Z,Ce){k===null&&(k=Je);let Be=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ae=M0(T,k,ee,Y,Z);K.setMaterial(Y,Be);let De=ee.index,He=1;if(Y.wireframe===!0){if(De=W.getWireframeAttribute(ee),De===void 0)return;He=2}let tt=ee.drawRange,ht=ee.attributes.position,ze=tt.start*He,ut=(tt.start+tt.count)*He;Ce!==null&&(ze=Math.max(ze,Ce.start*He),ut=Math.min(ut,(Ce.start+Ce.count)*He)),De!==null?(ze=Math.max(ze,0),ut=Math.min(ut,De.count)):ht!=null&&(ze=Math.max(ze,0),ut=Math.min(ut,ht.count));let Ht=ut-ze;if(Ht<0||Ht===1/0)return;Ee.setup(Z,Y,Ae,ee,De);let Ct,At=re;if(De!==null&&(Ct=M.get(De),At=Te,At.setIndex(Ct)),Z.isMesh)Y.wireframe===!0?(K.setLineWidth(Y.wireframeLinewidth*ot()),At.setMode(B.LINES)):At.setMode(B.TRIANGLES);else if(Z.isLine){let un=Y.linewidth;un===void 0&&(un=1),K.setLineWidth(un*ot()),Z.isLineSegments?At.setMode(B.LINES):Z.isLineLoop?At.setMode(B.LINE_LOOP):At.setMode(B.LINE_STRIP)}else Z.isPoints?At.setMode(B.POINTS):Z.isSprite&&At.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))At.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let un=Z._multiDrawStarts,ke=Z._multiDrawCounts,_n=Z._multiDrawCount,yt=De?M.get(De).bytesPerElement:1,gs=_e.get(Y).currentProgram.getUniforms();for(let fn=0;fn<_n;fn++)gs.setValue(B,"_gl_DrawID",fn),At.render(un[fn]/yt,ke[fn])}else if(Z.isInstancedMesh)At.renderInstances(ze,Ht,Z.count);else if(ee.isInstancedBufferGeometry){let un=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ke=Math.min(ee.instanceCount,un);At.renderInstances(ze,Ht,ke)}else At.render(ze,Ht)};function gf(T,k,ee,Y){I!==null&&T.isNodeMaterial&&I.setObject(Y,T),Se===!0&&oe.setState(T,ee,!1),T.transparent===!0&&T.side===Lt&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,Or(T,k,Y),T.side=is,T.needsUpdate=!0,Or(T,k,Y),T.side=Lt):Or(T,k,Y)}this.compile=function(T,k,ee=null){ee===null&&(ee=T),I!==null&&I.renderStart(T,k,ee),E=se.get(ee),E.init(k),S.push(E),ee.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),T!==ee&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),Oe=this.localClippingEnabled,Se=oe.init(this.clippingPlanes,Oe),Se===!0&&oe.setGlobalState(this.clippingPlanes,k),I!==null&&Me.render(E.state.shadowsArray,ee,k);let Y=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ce=Z.material;if(Ce)if(Array.isArray(Ce))for(let Be=0;Be<Ce.length;Be++){let Ae=Ce[Be];gf(Ae,ee,k,Z),Y.add(Ae)}else gf(Ce,ee,k,Z),Y.add(Ce)}),E=S.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(T,k,ee=null){let Y=this.compile(T,k,ee);return new Promise(Z=>{function Ce(){if(Y.forEach(function(Be){let De=_e.get(Be).currentProgram;(De===void 0||De.isReady())&&Y.delete(Be)}),Y.size===0){Z(T);return}setTimeout(Ce,10)}gt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let $c=null;function y0(T){$c&&$c(T)}function xf(){ms.stop()}function vf(){ms.start()}let ms=new Sp;ms.setAnimationLoop(y0),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(T){$c=T,ye.setAnimationLoop(T),T===null?ms.stop():ms.start()},ye.addEventListener("sessionstart",xf),ye.addEventListener("sessionend",vf),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;I!==null&&I.renderStart(T,k);let ee=ye.enabled===!0&&ye.isPresenting===!0,Y=P!==null&&(ce===null||ee)&&P.begin(R,ce);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(k),k=ye.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,k,ce),E=se.get(T,S.length),E.init(k),E.state.textureUnits=de.getTextureUnits(),S.push(E),Le.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ue.setFromArrayCamera(k):fe.setFromProjectionMatrix(Le,Vn,k.reversedDepth),Oe=this.localClippingEnabled,Se=oe.init(this.clippingPlanes,Oe),w=me.get(T,v.length),w.init(),v.push(w),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let Be=R.xr.getDepthSensingMesh();Be!==null&&jc(Be,k,-1/0,R.sortObjects)}jc(T,k,0,R.sortObjects),w.finish(),I!==null&&I.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(xe,Ne),ct=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,ct&&U.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),Se===!0&&oe.beginShadows();let Z=E.state.shadowsArray;if(Me.render(Z,T,k),Se===!0&&oe.endShadows(),(Y&&P.hasRenderPass())===!1){let Be=w.opaque,Ae=w.transmissive;if(E.setupLights(),k.isArrayCamera){let De=k.cameras;if(Ae.length>0)for(let He=0,tt=De.length;He<tt;He++){let ht=De[He];yf(Be,Ae,T,ht)}ct&&U.render(T);for(let He=0,tt=De.length;He<tt;He++){let ht=De[He];_f(w,T,ht,ht.viewport)}}else Ae.length>0&&yf(Be,Ae,T,k),ct&&U.render(T),_f(w,T,k)}ce!==null&&V===0&&(de.updateMultisampleRenderTarget(ce),de.updateRenderTargetMipmap(ce)),Y&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,k),Ee.resetDefaultState(),C=-1,L=null,S.pop(),S.length>0?(E=S[S.length-1],de.setTextureUnits(E.state.textureUnits),Se===!0&&oe.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,I!==null&&I.renderEnd()};function jc(T,k,ee,Y){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)ee=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let Be=k.isArrayCamera?Ue:fe;if(!T.frustumCulled||T.intersectsFrustum(Be)){Y&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Le);let Ae=ie.update(T),De=T.material;De.visible&&w.push(T,Ae,De,ee,Fe.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Be=k.isArrayCamera?Ue:fe;if(!T.frustumCulled||T.intersectsFrustum(Be)){let Ae=ie.update(T),De=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Fe.copy(Ae.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(Le)),Array.isArray(De)){let He=Ae.groups;for(let tt=0,ht=He.length;tt<ht;tt++){let ze=He[tt],ut=De[ze.materialIndex];ut&&ut.visible&&w.push(T,Ae,ut,ee,Fe.z,ze,k)}}else De.visible&&w.push(T,Ae,De,ee,Fe.z,null,k)}}}let Ce=T.children;for(let Be=0,Ae=Ce.length;Be<Ae;Be++)jc(Ce[Be],k,ee,Y)}function _f(T,k,ee,Y){let{opaque:Z,transmissive:Ce,transparent:Be}=T;E.setupLightsView(ee),Se===!0&&oe.setGlobalState(R.clippingPlanes,ee),Y&&K.viewport(O.copy(Y)),Z.length>0&&uo(Z,k,ee),Ce.length>0&&uo(Ce,k,ee),Be.length>0&&uo(Be,k,ee),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function yf(T,k,ee,Y){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){let ze=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new Rt(1,1,{generateMipmaps:!0,type:ze?It:ln,minFilter:Fn,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Ce=E.state.transmissionRenderTarget[Y.id],Be=Y.viewport||O;Ce.setSize(Be.z*R.transmissionResolutionScale,Be.w*R.transmissionResolutionScale);let Ae=R.getRenderTarget(),De=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Ce),R.getClearColor(q),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),ct&&U.render(ee);let tt=R.toneMapping;R.toneMapping=ui;let ht=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),Se===!0&&oe.setGlobalState(R.clippingPlanes,Y),uo(T,ee,Y),de.updateMultisampleRenderTarget(Ce),de.updateRenderTargetMipmap(Ce),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ut=0,Ht=k.length;ut<Ht;ut++){let Ct=k[ut],{object:At,geometry:un,material:ke,group:_n}=Ct;if(ke.side===Lt&&At.layers.test(Y.layers)){let yt=ke.side;ke.side=Mn,ke.needsUpdate=!0,bf(At,ee,Y,un,ke,_n),ke.side=yt,ke.needsUpdate=!0,ze=!0}}ze===!0&&(de.updateMultisampleRenderTarget(Ce),de.updateRenderTargetMipmap(Ce))}R.setRenderTarget(Ae,De,He),R.setClearColor(q,ue),ht!==void 0&&(Y.viewport=ht),R.toneMapping=tt}function uo(T,k,ee){let Y=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,Ce=T.length;Z<Ce;Z++){let Be=T[Z],{object:Ae,geometry:De,group:He}=Be,tt=Be.material;tt.allowOverride===!0&&Y!==null&&(tt=Y),Ae.layers.test(ee.layers)&&bf(Ae,k,ee,De,tt,He)}}function bf(T,k,ee,Y,Z,Ce){I!==null&&Z.isNodeMaterial&&I.setObject(T,Z),T.onBeforeRender(R,k,ee,Y,Z,Ce),T.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(R,k,ee,Y,T,Ce),Z.transparent===!0&&Z.side===Lt&&Z.forceSinglePass===!1?(Z.side=Mn,Z.needsUpdate=!0,R.renderBufferDirect(ee,k,Y,Z,T,Ce),Z.side=is,Z.needsUpdate=!0,R.renderBufferDirect(ee,k,Y,Z,T,Ce),Z.side=Lt):R.renderBufferDirect(ee,k,Y,Z,T,Ce),T.onAfterRender(R,k,ee,Y,Z,Ce)}function Mf(T){let k=0;for(let ee of T)ee.texture!==null&&k++;return k}function Or(T,k,ee){k.isScene!==!0&&(k=Je);let Y=_e.get(T),Z=E.state.lights,Ce=E.state.shadowsArray,Be=Z.state.version,Ae=te.getParameters(T,Z.state,Ce,k,ee,E.state.lightProbeGridArray),De=te.getProgramCacheKey(Ae),He=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let tt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=A.get(T.envMap||Y.environment,tt),Y.envMapRotation=Y.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",Mt),He=new Map,Y.programs=He,Y.programVariants=new Map);let ht=He.get(De);if(ht!==void 0){if(Y.currentProgram===ht&&Y.lightsStateVersion===Be)return wf(T,Ae),ht}else Ae.uniforms=te.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,ee,Ae),T.onBeforeCompile(Ae,R),ht=te.acquireProgram(Ae,De),He.set(De,ht),Y.uniforms=Ae.uniforms;let ze=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=oe.uniform),wf(T,Ae),Y.needsLights=w0(T),Y.lightsStateVersion=Be,Y.needsLights&&(ze.ambientLightColor.value=Z.state.ambient,ze.lightProbe.value=Z.state.probe,ze.sunLights.value=Z.state.sun,ze.sunLightShadows.value=Z.state.sunShadow,ze.directionalLights.value=Z.state.directional,ze.directionalLightShadows.value=Z.state.directionalShadow,ze.spotLights.value=Z.state.spot,ze.spotLightShadows.value=Z.state.spotShadow,ze.rectAreaLights.value=Z.state.rectArea,ze.ltc_1.value=Z.state.rectAreaLTC1,ze.ltc_2.value=Z.state.rectAreaLTC2,ze.pointLights.value=Z.state.point,ze.pointLightShadows.value=Z.state.pointShadow,ze.hemisphereLights.value=Z.state.hemi,ze.sunShadowMatrix.value=Z.state.sunShadowMatrix,ze.sunShadowCascade.value=Z.state.sunShadowCascade,ze.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ze.spotLightMatrix.value=Z.state.spotLightMatrix,ze.spotLightMap.value=Z.state.spotLightMap,ze.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Mf(E.state.lightProbeGridArray),Y.currentProgram=ht,Y.uniformsList=null,ht}function b0(T,k,ee,Y,Z){let Ce=_e.get(T),Be=Ce.currentProgram.id+","+Y+","+Z,Ae=Ce.programVariants.get(Be);return Ae===void 0?(Ae=Or(T,k,ee),Ce.programVariants.set(Be,Ae)):(Ce.currentProgram=Ae,Ce.uniformsList=null,Ce.outputColorSpace=Y,Ce.toneMapping=Z),Ae}function Sf(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=_r.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function wf(T,k){let ee=_e.get(T);ee.outputColorSpace=k.outputColorSpace,ee.batching=k.batching,ee.batchingColor=k.batchingColor,ee.instancing=k.instancing,ee.instancingColor=k.instancingColor,ee.instancingMorph=k.instancingMorph,ee.skinning=k.skinning,ee.morphTargets=k.morphTargets,ee.morphNormals=k.morphNormals,ee.morphColors=k.morphColors,ee.morphTargetsCount=k.morphTargetsCount,ee.numClippingPlanes=k.numClippingPlanes,ee.numIntersection=k.numClipIntersection,ee.vertexAlphas=k.vertexAlphas,ee.vertexTangents=k.vertexTangents,ee.toneMapping=k.toneMapping}function M0(T,k,ee,Y,Z){k.isScene!==!0&&(k=Je),de.resetTextureUnits();let Ce=k.fog,Be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,Ae=ce===null?R.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ft.workingColorSpace,De=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,He=A.get(Y.envMap||Be,De),tt=Y.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ht=!!ee.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),ze=!!ee.morphAttributes.position,ut=!!ee.morphAttributes.normal,Ht=!!ee.morphAttributes.color,Ct=ui;Y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ct=R.toneMapping);let At=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,un=At!==void 0?At.length:0,ke=_e.get(Y),_n=E.state.lights;if(Se===!0&&(Oe===!0||T!==L)){let Nt=T===L&&Y.id===C;oe.setState(Y,T,Nt)}let yt=!1,gs=!1;Y.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==_n.state.version||Z.isBatchedMesh&&ke.batching===!1||!Z.isBatchedMesh&&ke.batching===!0||Z.isBatchedMesh&&ke.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&ke.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&ke.instancing===!1||!Z.isInstancedMesh&&ke.instancing===!0||Z.isSkinnedMesh&&ke.skinning===!1||!Z.isSkinnedMesh&&ke.skinning===!0||Z.isInstancedMesh&&ke.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ke.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ke.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ke.instancingMorph===!1&&Z.morphTexture!==null||ke.envMap!==He||Y.fog===!0&&ke.fog!==Ce||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==oe.numPlanes||ke.numIntersection!==oe.numIntersection)||ke.vertexAlphas!==tt||ke.vertexTangents!==ht||ke.morphTargets!==ze||ke.morphNormals!==ut||ke.morphColors!==Ht||ke.morphTargetsCount!==un||ke.numLightProbeGrids!==Mf(E.state.lightProbeGridArray)?yt=!0:(ke.outputColorSpace!==Ae||ke.toneMapping!==Ct)&&(gs=!0):(yt=!0,ke.__version=Y.version);let fn=ke.currentProgram;(yt===!0||gs===!0)&&(fn=gs===!0?b0(Y,k,Z,Ae,Ct):Or(Y,k,Z),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,fn,ke));let fo=!1,Wi=!1,xs=!1,xt=fn.getUniforms(),an=ke.uniforms;if(K.useProgram(fn.program)&&(fo=!0,Wi=!0,xs=!0),Y.id!==C&&(C=Y.id,Wi=!0),fo||L!==T){K.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xt.setValue(B,"projectionMatrix",T.projectionMatrix),xt.setValue(B,"viewMatrix",T.matrixWorldInverse);let Jt=xt.map.cameraPosition;Jt!==void 0&&Jt.setValue(B,Ye.setFromMatrixPosition(T.matrixWorld)),ae.logarithmicDepthBuffer&&xt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&xt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),L!==T&&(L=T,Wi=!0,xs=!0)}if(ke.needsLights&&(_n.state.sunShadowMap.length>0&&xt.setValue(B,"sunShadowMap",_n.state.sunShadowMap,de),_n.state.directionalShadowMap.length>0&&xt.setValue(B,"directionalShadowMap",_n.state.directionalShadowMap,de),_n.state.spotShadowMap.length>0&&xt.setValue(B,"spotShadowMap",_n.state.spotShadowMap,de),_n.state.pointShadowMap.length>0&&xt.setValue(B,"pointShadowMap",_n.state.pointShadowMap,de)),Z.isSkinnedMesh){xt.setOptional(B,Z,"bindMatrix"),xt.setOptional(B,Z,"bindMatrixInverse");let Nt=Z.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),xt.setValue(B,"boneTexture",Nt.boneTexture,de))}Z.isBatchedMesh&&(xt.setOptional(B,Z,"batchingTexture"),xt.setValue(B,"batchingTexture",Z._matricesTexture,de),xt.setOptional(B,Z,"batchingIdTexture"),xt.setValue(B,"batchingIdTexture",Z._indirectTexture,de),xt.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xt.setValue(B,"batchingColorTexture",Z._colorsTexture,de));let Yn=ee.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&he.update(Z,ee,fn),(Wi||ke.receiveShadow!==Z.receiveShadow)&&(ke.receiveShadow=Z.receiveShadow,xt.setValue(B,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(an.envMapIntensity.value=k.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=_y()),Wi){if(xt.setValue(B,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&S0(an,xs),Ce&&Y.fog===!0&&ge.refreshFogUniforms(an,Ce),ge.refreshMaterialUniforms(an,Y,Q,j,E.state.transmissionRenderTarget[T.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Nt=_,Jt=0;for(let xi of E.state.lightProbeGridArray)xi.texture!==null&&(Nt.textures[Jt]=xi.texture,Nt.min[Jt]=xi.boundingBox.min,Nt.max[Jt]=xi.boundingBox.max,Nt.resolution[Jt]=xi.resolution,Jt++);for(let xi in Nt)Nt[xi].length=Jt;an.probesSH.value=Nt.textures,an.probesMin.value=Nt.min,an.probesMax.value=Nt.max,an.probesResolution.value=Nt.resolution}_r.upload(B,Sf(ke),an,de)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(_r.upload(B,Sf(ke),an,de),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&xt.setValue(B,"center",Z.center),xt.setValue(B,"modelViewMatrix",Z.modelViewMatrix),xt.setValue(B,"normalMatrix",Z.normalMatrix),xt.setValue(B,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Nt=Y.uniformsGroups;for(let Jt=0,xi=Nt.length;Jt<xi;Jt++){let Tf=Nt[Jt];We.update(Tf,fn),We.bind(Tf,fn)}}return fn}function S0(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function w0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(T,k,ee){let Y=_e.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),_e.get(T.texture).__webglTexture=k,_e.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ee,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let ee=_e.get(T);ee.__webglFramebuffer=k,ee.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,ee=0){ce=T,X=k,V=ee;let Y=null,Z=!1,Ce=!1;if(T){let Ae=_e.get(T);if(Ae.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(B.FRAMEBUFFER,Ae.__webglFramebuffer),O.copy(T.viewport),J.copy(T.scissor),le=T.scissorTest,K.viewport(O),K.scissor(J),K.setScissorTest(le),C=-1;return}else if(Ae.__webglFramebuffer===void 0)de.setupRenderTarget(T);else if(Ae.__hasExternalTextures)de.rebindTextures(T,_e.get(T.texture).__webglTexture,_e.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let tt=T.depthTexture;if(Ae.__boundDepthTexture!==tt){if(tt!==null&&_e.has(tt)&&(T.width!==tt.image.width||T.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(T)}}let De=T.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ce=!0);let He=_e.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[k])?Y=He[k][ee]:Y=He[k],Z=!0):T.samples>0&&de.useMultisampledRTT(T)===!1?Y=_e.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?Y=He[ee]:Y=He,O.copy(T.viewport),J.copy(T.scissor),le=T.scissorTest}else O.copy($).multiplyScalar(Q).floor(),J.copy(pe).multiplyScalar(Q).floor(),le=be;if(ee!==0&&(Y=H),K.bindFramebuffer(B.FRAMEBUFFER,Y)&&K.drawBuffers(T,Y),K.viewport(O),K.scissor(J),K.setScissorTest(le),Z){let Ae=_e.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ae.__webglTexture,ee)}else if(Ce){let Ae=k;for(let De=0;De<T.textures.length;De++){let He=_e.get(T.textures[De]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+De,He.__webglTexture,ee,Ae)}}else if(T!==null&&ee!==0){let Ae=_e.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ae.__webglTexture,ee)}C=-1};function Ef(T){let k=_e.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=ae.textureFormatReadable(T.format),k.__typeReadable=ae.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,ee,Y,Z,Ce,Be,Ae=0){if(!(T&&T.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be],Array.isArray(De)&&(De=De[0])),De){K.bindFramebuffer(B.FRAMEBUFFER,De);try{let He=T.textures[Ae],tt=He.format,ht=He.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let ze=Ef(He);if(ze.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Y&&ee>=0&&ee<=T.height-Z&&B.readPixels(k,ee,Y,Z,we.convert(tt),we.convert(ht),Ce)}finally{let He=ce!==null?_e.get(ce).__webglFramebuffer:null;K.bindFramebuffer(B.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,k,ee,Y,Z,Ce,Be,Ae=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be],Array.isArray(De)&&(De=De[0])),De)if(k>=0&&k<=T.width-Y&&ee>=0&&ee<=T.height-Z){K.bindFramebuffer(B.FRAMEBUFFER,De);let He=T.textures[Ae],tt=He.format,ht=He.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let ze=Ef(He);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.bufferData(B.PIXEL_PACK_BUFFER,Ce.byteLength,B.STREAM_READ),B.readPixels(k,ee,Y,Z,we.convert(tt),we.convert(ht),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ht=ce!==null?_e.get(ce).__webglFramebuffer:null;K.bindFramebuffer(B.FRAMEBUFFER,Ht);let Ct=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Wd(B,Ct,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ce),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ut),B.deleteSync(Ct),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,ee=0){let Y=Math.pow(2,-ee),Z=Math.floor(T.image.width*Y),Ce=Math.floor(T.image.height*Y),Be=k!==null?k.x:0,Ae=k!==null?k.y:0;de.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,ee,0,0,Be,Ae,Z,Ce),K.unbindTexture()},this.copyTextureToTexture=function(T,k,ee=null,Y=null,Z=0,Ce=0){let Be,Ae,De,He,tt,ht,ze,ut,Ht,Ct=T.isCompressedTexture?T.mipmaps[Ce]:T.image;if(ee!==null)Be=ee.max.x-ee.min.x,Ae=ee.max.y-ee.min.y,De=ee.isBox3?ee.max.z-ee.min.z:1,He=ee.min.x,tt=ee.min.y,ht=ee.isBox3?ee.min.z:0;else{let xt=Math.pow(2,-Z);Be=Math.floor(Ct.width*xt),Ae=Math.floor(Ct.height*xt),T.isDataArrayTexture?De=Ct.depth:T.isData3DTexture?De=Math.floor(Ct.depth*xt):De=1,He=0,tt=0,ht=0}Y!==null?(ze=Y.x,ut=Y.y,Ht=Y.z):(ze=0,ut=0,Ht=0);let At=we.convert(k.format),un=we.convert(k.type),ke;k.isData3DTexture?(de.setTexture3D(k,0),ke=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(de.setTexture2DArray(k,0),ke=B.TEXTURE_2D_ARRAY):(de.setTexture2D(k,0),ke=B.TEXTURE_2D),K.activeTexture(B.TEXTURE0),K.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),K.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),K.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let _n=K.getParameter(B.UNPACK_ROW_LENGTH),yt=K.getParameter(B.UNPACK_IMAGE_HEIGHT),gs=K.getParameter(B.UNPACK_SKIP_PIXELS),fn=K.getParameter(B.UNPACK_SKIP_ROWS),fo=K.getParameter(B.UNPACK_SKIP_IMAGES);K.pixelStorei(B.UNPACK_ROW_LENGTH,Ct.width),K.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ct.height),K.pixelStorei(B.UNPACK_SKIP_PIXELS,He),K.pixelStorei(B.UNPACK_SKIP_ROWS,tt),K.pixelStorei(B.UNPACK_SKIP_IMAGES,ht);let Wi=T.isDataArrayTexture||T.isData3DTexture,xs=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let xt=_e.get(T),an=_e.get(k),Yn=_e.get(xt.__renderTarget),Nt=_e.get(an.__renderTarget);K.bindFramebuffer(B.READ_FRAMEBUFFER,Yn.__webglFramebuffer),K.bindFramebuffer(B.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Jt=0;Jt<De;Jt++)Wi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_e.get(T).__webglTexture,Z,ht+Jt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_e.get(k).__webglTexture,Ce,Ht+Jt)),B.blitFramebuffer(He,tt,He+Be,tt+Ae,ze,ut,ze+Be,ut+Ae,B.DEPTH_BUFFER_BIT,B.NEAREST);K.bindFramebuffer(B.READ_FRAMEBUFFER,null),K.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||_e.has(T)){let xt=_e.get(T),an=_e.get(k);K.bindFramebuffer(B.READ_FRAMEBUFFER,D),K.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let Yn=0;Yn<De;Yn++)Wi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xt.__webglTexture,Z,ht+Yn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xt.__webglTexture,Z),xs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,an.__webglTexture,Ce,Ht+Yn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,an.__webglTexture,Ce),Z!==0?B.blitFramebuffer(He,tt,He+Be,tt+Ae,ze,ut,ze+Be,ut+Ae,B.COLOR_BUFFER_BIT,B.NEAREST):xs?B.copyTexSubImage3D(ke,Ce,ze,ut,Ht+Yn,He,tt,Be,Ae):B.copyTexSubImage2D(ke,Ce,ze,ut,He,tt,Be,Ae);K.bindFramebuffer(B.READ_FRAMEBUFFER,null),K.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else xs?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(ke,Ce,ze,ut,Ht,Be,Ae,De,At,un,Ct.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(ke,Ce,ze,ut,Ht,Be,Ae,De,At,Ct.data):B.texSubImage3D(ke,Ce,ze,ut,Ht,Be,Ae,De,At,un,Ct):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ce,ze,ut,Be,Ae,At,un,Ct.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ce,ze,ut,Ct.width,Ct.height,At,Ct.data):B.texSubImage2D(B.TEXTURE_2D,Ce,ze,ut,Be,Ae,At,un,Ct);K.pixelStorei(B.UNPACK_ROW_LENGTH,_n),K.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt),K.pixelStorei(B.UNPACK_SKIP_PIXELS,gs),K.pixelStorei(B.UNPACK_SKIP_ROWS,fn),K.pixelStorei(B.UNPACK_SKIP_IMAGES,fo),Ce===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(ke),K.unbindTexture()},this.initRenderTarget=function(T){_e.get(T).__webglFramebuffer===void 0&&de.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?de.setTextureCube(T,0):T.isData3DTexture?de.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?de.setTexture2DArray(T,0):de.setTexture2D(T,0),K.unbindTexture()},this.resetState=function(){X=0,V=0,ce=null,K.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var br=[[-140,5],[-62,6],[0,9],[70,6],[142,5]],ka=[[-145,5],[-70,6],[0,9],[72,6]],Ps=204,Wn=184,Fp=[117,141],Op=[{x:-62,z0:117,z1:144,half:6},{x:70,z0:117,z1:144,half:6}],An={x:2,z:0,r:13},mi=(i,e,t,n,s,r)=>({x:i,z:e,d:[t,n],half:s,side:r}),Ha=[mi(-62,-184,0,-1,6,"N"),mi(0,-184,0,-1,9,"N"),mi(70,-184,0,-1,6,"N"),mi(184,-70,1,0,6,"E"),mi(184,0,1,0,9,"E"),mi(184,72,1,0,6,"E"),mi(70,144,0,1,6,"S"),mi(-62,144,0,1,6,"S"),mi(-184,72,-1,0,6,"W"),mi(-184,-70,-1,0,6,"W")].map((i,e)=>({id:e+1,...i})),yy=[[-62,-70],[0,-70],[70,-70],[70,0],[70,72],[0,72],[-62,72],[-62,0]],Bp=[[-140,-196,0],[142,-196,0],[-196,-145,1],[196,-145,1],[-196,0,1]],zp=(i,e,t)=>{let n=[],s=e;for(let[r,a]of i)n.push([s,r-a]),s=r+a;return n.push([s,t]),n},Oa=zp(br,-Ps,Ps),Ba=[...zp(ka,-Ps,Ps).slice(0,4),[78,116]],xu=[1,1],vu=[4,3],_u=(i,e)=>(i===2||i===3)&&(e===2||e===3),as=[],za=[];for(let i=0;i<5;i++)for(let e=0;e<6;e++){if(_u(e,i)){e===2&&i===2&&as.push({id:as.length,block:[2,2],ring:2,rect:[Oa[2][0],Ba[2][0],Oa[3][1],Ba[3][1]],relay:[20,14]}),za[i*6+e]=_u(e,i)&&!(e===2&&i===2)?za[14]:as.length-1;continue}let[t,n]=Oa[e],[s,r]=Ba[i],a=e===0||e===5||i===0||i===4?0:1,o=[e<=2?n-1.7:t+1.7,i<=2?r-1.7:s+1.7];za[i*6+e]=as.length,as.push({id:as.length,block:[e,i],ring:a,rect:[t,s,n,r],relay:o})}var by=as.findIndex(i=>i.ring===2),Np=(i,e)=>{let t=0;for(;t<e.length&&i>=e[t][0];)t++;return t};function Ga(i,e){return Math.abs(i)>Ps||e<-Ps||e>144?255:za[Np(e,ka)*6+Np(i,br)]}function kp(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Up=i=>Math.ceil(i/3)*3,dc=i=>Math.floor(i/3)*3,Hp=3.2,Va=[],Gp=[],pc=null,os=null;{let i=kp(909),e=(t,n,s,r,a,o,l="house")=>Va.push({id:Va.length,x0:t,x1:n,z0:s,z1:r,floors:a,h:a*Hp,zone:Ga((t+n)/2,(s+r)/2),block:o,kind:l});Oa.forEach(([t,n],s)=>Ba.forEach(([r,a],o)=>{let l=Up(t+3.5),c=dc(n-3.5),h=Up(r+3.5),u=dc(a-3.5),f=c-l,d=u-h,m=_u(s,o),g=[s,o];if(s===vu[0]&&o===vu[1]){os={x0:t,x1:n,z0:r,z1:a,zone:za[o*6+s]};return}if(s===xu[0]&&o===xu[1]){e(l,c,h,h+21,6,g,"hospital"),e(l,l+21,h+21,u,4,g,"hospital"),pc={x:c-14,z:u-13,r:10};return}let p=f>36?2:1,x=d>36?2:1,y=dc((f-(p-1)*6)/p),b=dc((d-(x-1)*6)/x);for(let _=0;_<p;_++)for(let w=0;w<x;w++){let E=_?c-y:l,v=w?u-b:h,S=E+y/2,P=v+b/2,R=[i(),i(),i(),i(),i()];if(m&&Math.hypot(S-An.x,P-An.z)<47)continue;if(!m&&R[0]<.07){Gp.push({x0:E,x1:E+y,z0:v,z1:v+b,zone:Ga(S,P)});continue}let N=Math.hypot(S,P)<110;e(E,E+y-(R[1]<.4?3:0),v,v+b-(R[2]<.4?3:0),N?4+Math.floor(R[3]*5):R[4]<.1?9:3+Math.floor(R[3]*3),g)}}))}var Rs=(i,e,t,n={})=>({id:i,x:e,z:t,r:8,zone:Ga(e,t),air:!1,always:!1,...n}),My=[Rs(0,28,24,{always:!0}),Rs(1,-10.7,-92),Rs(2,92,10.7),Rs(3,10.7,91),Rs(4,-104,-10.7),Rs(5,-24,-26,{air:!0,always:!0,r:10}),Rs(6,pc.x,pc.z,{air:!0,r:10})],yu=[];{let i=kp(417),e=(n,s,r)=>!s.some(([a,o])=>Math.abs(n-a)<o+r),t=(n,s,r,a,o)=>yu.push({id:yu.length,type:n,x:s,z:r,ry:a,s:o,r:n==="lamp"?.4:.6*o,solid:!1});for(let[n,s]of br)for(let r=-178,a=0;r<112;r+=27,a++)if(e(r,ka,3)){let o=a%2?1:-1;t("lamp",n+o*(s+.8),r,-o*Math.PI/2,1)}for(let[n,s]of ka)for(let r=-178,a=0;r<182;r+=27,a++)if(e(r,br,3)){let o=a%2?1:-1;t("lamp",r,n+o*(s+.8),o>0?Math.PI:0,1)}for(let n=-178;n<182;n+=22)e(n,br,2)&&t("lamp",n,115,Math.PI,1);for(let n=0;n<18;n++){let s=n/18*6.283;Math.abs(Math.cos(s))<=.94&&Math.abs(Math.sin(s))<=.94&&t("tree",An.x+Math.cos(s)*27,An.z+Math.sin(s)*27,0,1)}for(let n=0;n<30;n++)t("tree",os.x0+5+i()*(os.x1-os.x0-10),os.z0+5+i()*(os.z1-os.z0-10),0,1+i()*.6)}var Vp={n:160,cell:4,x0:-320,z0:-320},Ft=Vp.n,ls=(i,e)=>e*Ft+i,Wp=(i,e)=>{let t=Math.floor((i+320)/4),n=Math.floor((e+320)/4);return t<0||n<0||t>=Ft||n>=Ft?-1:ls(t,n)},Xp=i=>i%Ft*4-318,qp=i=>Math.floor(i/Ft)*4-318,Yp=(i,e,t)=>{for(let n of Va)if(i>n.x0-t&&i<n.x1+t&&e>n.z0-t&&e<n.z1+t)return!0;return!1},Sy=4;function Mu(i,e){for(let t=0;t<Ha.length;t++){let n=Ha[t],s=(i-n.x)*n.d[0]+(e-n.z)*n.d[1],r=Math.abs((i-n.x)*n.d[1])+Math.abs((e-n.z)*n.d[0]);if(s>0&&r<=n.half+Sy)return t}return-1}function Zp(i,e,t){if(Math.abs(i)<=Wn-t&&e>=-Wn+t&&e<=Fp[0]-t)return!0;for(let n of Op)if(Math.abs(i-n.x)<=n.half+.5-t&&e>=n.z0-2*t-1&&e<=n.z1-t)return!0;for(let[n,s,r]of Bp){let a=r?i:e,o=r?e-s:i-n,l=Math.sign(r?n:s),c=a*l;if(Math.abs(o)<=8-t&&c>=Wn-2*t-1&&c<=192-t)return!0}return!1}function Kp(i,e){return Mu(i,e)<0&&!Zp(i,e,0)?!1:Math.hypot(i-An.x,e-An.z)>=An.r&&!Yp(i,e,0)}var Xn={...Vp,walk:new Uint8Array(Ft*Ft),zone:new Uint8Array(Ft*Ft).fill(255),solid:new Uint8Array(Ft*Ft),outside:new Uint8Array(Ft*Ft),gate:new Uint8Array(Ft*Ft).fill(255),nav:new Uint8Array(Ft*Ft)},Jp=Array.from({length:Ft*Ft},()=>null);for(let i of Va)for(let e=Math.floor((i.z0+316)/4);e<=Math.floor((i.z1+324)/4);e++)for(let t=Math.floor((i.x0+316)/4);t<=Math.floor((i.x1+324)/4);t++)(Jp[ls(t,e)]??=[]).push(i);function $p(i,e,t){if(!Zp(i,e,t)||Math.hypot(i-An.x,e-An.z)<An.r+t)return!1;let n=Jp[Wp(i,e)];if(n){for(let s of n)if(i>s.x0-t&&i<s.x1+t&&e>s.z0-t&&e<s.z1+t)return!1}return!0}var jp=Ha.map(()=>({wall:[],front:[],approach:[],spawn:[]})),bu=[84,136];for(let i=0;i<Ft*Ft;i++){let e=Xp(i),t=qp(i),n=Mu(e,t);if(Xn.walk[i]=Kp(e,t)?1:0,Xn.zone[i]=Ga(e,t),Xn.solid[i]=Yp(e,t,0)||Math.hypot(e-An.x,t-An.z)<An.r?1:0,Xn.nav[i]=$p(e,t,2.5)?1:0,n>=0&&Xn.walk[i]){let s=Ha[n],r=(e-s.x)*s.d[0]+(t-s.z)*s.d[1],a=jp[n];if(r>bu[1]){Xn.walk[i]=0;continue}Xn.outside[i]=1,a.approach.push(i),r<4?(a.wall.push(i),Xn.gate[i]=n):r<8&&a.front.push(i),r>=bu[0]&&a.spawn.push(i)}}var Qp=[];{let i=(n,s,r)=>{let a=null;for(let o=0;o<=Ft;o++){let l=o<Ft&&Xn.walk[n(o)]&&!Xn.walk[s(o)]&&!Xn.solid[s(o)];l&&a===null&&(a=o),!l&&a!==null&&(Qp.push(r(a*4-320,o*4-320)),a=null)}},e=(-Wn+320)/4,t=(Wn+320)/4-1;i(n=>ls(n,e),n=>ls(n,e-1),(n,s)=>[n,-Wn,s,-Wn]),i(n=>ls(e,n),n=>ls(e-1,n),(n,s)=>[-Wn,n,-Wn,s]),i(n=>ls(t,n),n=>ls(t+1,n),(n,s)=>[Wn,n,Wn,s])}var Ge={RV:br,RH:ka,EDGE:Ps,LINE:Wn,CANAL:Fp,BRIDGES:Op,TOWER:An,GATES:Ha,MID:yy,BLOCKED:Bp,BX:Oa,BZ:Ba,HOSPITAL:xu,PARK:vu,FLOOR_H:Hp,CORE_ZONE:by,SPAWN_DEPTH:bu,zones:as,buildings:Va,lots:Gp,helipad:pc,park:os,depots:My,props:yu,fences:Qp,grid:Xn,gateCells:jp,walkable:Kp,unitFree:$p,zoneAt:Ga,approachAt:Mu,cellOf:Wp,cellX:Xp,cellZ:qp};var Mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},wy=new Qn(-1,1,1,-1,0,1),Su=class extends Et{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}},Ey=new Su,Sr=class{constructor(e){this._mesh=new _t(Ey,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,wy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var wr=class extends ti{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Cs.clone(e.uniforms),this.material=new mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Sr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wa=class extends ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},mc=class extends ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var gc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ve);this._width=n.width,this._height=n.height,t=new Rt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:It}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wr(Mr),this.copyPass.material.blending=Pi,this.timer=new ya}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Wa!==void 0&&(a instanceof Wa?n=!0:a instanceof mc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xc=class extends ti{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ve}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var em={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Er=class i extends ti{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ve(e.x,e.y):new Ve(256,256),this.clearColor=new ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Rt(r,a,{type:It,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Rt(r,a,{type:It,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Rt(r,a,{type:It,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=em;this.highPassUniforms=Cs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ve(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Cs.clone(Mr.uniforms),this.blendMaterial=new mt({uniforms:this.copyUniforms,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader,premultipliedAlpha:!0,blending:Sn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ve,this._oldClearAlpha=1,this._basic=new nn,this._fsQuad=new Sr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ve(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new mt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ve(.5,.5)},direction:{value:new Ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Er.BlurDirectionX=new Ve(1,0);Er.BlurDirectionY=new Ve(0,1);function tm(){let t=new Uint8Array(1769472),n=o=>{let l=new Float32Array(o*o*o),c=1234+o;for(let h=0;h<l.length;h++)c=Math.imul(c,1664525)+1013904223>>>0,l[h]=c/4294967296;return l},s=[16,32,64].map(o=>{let l=n(o),c=new Int32Array(96),h=new Int32Array(96),u=new Float32Array(96);for(let f=0;f<96;f++){let d=f/96*o,m=Math.floor(d),g=d-m;c[f]=m%o,h[f]=(m+1)%o,u[f]=g*g*(3-2*g)}return(f,d,m)=>{let g=c[f],p=h[f],x=c[d]*o,y=h[d]*o,b=c[m]*o*o,_=h[m]*o*o,w=u[f],E=u[d],v=u[m],S=(P,R,N)=>P+(R-P)*N;return S(S(S(l[g+x+b],l[p+x+b],w),S(l[g+y+b],l[p+y+b],w),E),S(S(l[g+x+_],l[p+x+_],w),S(l[g+y+_],l[p+y+_],w),E),v)}}),r=0;for(let o=0;o<96;o++)for(let l=0;l<96;l++)for(let c=0;c<96;c++){let h=s[0](c,l,o);t[r++]=255*(h*.5+s[1](c,l,o)*.28+s[2](c,l,o)*.18+.02),t[r++]=255*h}let a=new $i(t,96,96,96);return a.format=fi,a.wrapS=a.wrapT=a.wrapR=tr,a.magFilter=wt,a.minFilter=Fn,a.generateMipmaps=!0,a.unpackAlignment=1,a.needsUpdate=!0,a}var cs=`
uniform sampler3D tN3;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float fbm(vec3 p){return texture(tN3,p/16.).r;}
float vn(vec3 p){return texture(tN3,p/16.).g;}`,cn={min:[-60,0,-60],size:[160,14,120],cell:1};var vc="uniform sampler3D tVC,tVD;",nm=i=>`{
  vec3 vq=(vWP+normalize(vWN)*.4-vec3(${cn.min.map(e=>e.toFixed(1)).join()}))/vec3(${cn.size.map(e=>e.toFixed(1)).join()});
  if(all(greaterThan(vq.xz,vec2(0.)))&&all(lessThan(vq.xz,vec2(1.)))){
    vec3 vc=texture(tVC,vq).rgb*(1.-smoothstep(.85,1.1,vq.y)),vd=texture(tVD,vq).xyz*2.-1.,wn=normalize(vWN);
    reflectedLight.directDiffuse+=diffuseColor.rgb*vc*RECIPROCAL_PI*max(dot(wn,vd)*.85+.15,0.);
    ${i?"vec3 hv=normalize(normalize(cameraPosition-vWP)+normalize(vd+.0001));float gl=1.-roughnessFactor;reflectedLight.directSpecular+=vc*pow(max(dot(wn,hv),0.),mix(6.,90.,gl))*gl*gl*.22;":""}
  }}`;var Ty=new Xe,Ay=new Ke,Cy=new F,Ry=new F,Py=new F,Iy=new tn,Dy=new mn,im=new Map,Ly=i=>{if(typeof i!="string")return new ve(i);let e=im.get(i);return e||im.set(i,e=new ve(i)),e},sm=i=>{let e=i.index?i.toNonIndexed():i;return e.computeVertexNormals(),e},qn=i=>i.index?i.toNonIndexed():i,Ny={box:qn(new Ai(1,1,1).translate(0,.5,0)),cyl:qn(new Tn(.5,.5,1,14).translate(0,.5,0)),cyl6:qn(new Tn(.5,.5,1,6).translate(0,.5,0)),taper:qn(new Tn(.36,.5,1,6).translate(0,.5,0)),cone:qn(new ha(.5,1,7).translate(0,.5,0)),ball:qn(new Ci(.5,2)),ball1:qn(new Ci(.5,1)),ball0:qn(new Ci(.54,0)),taper4:qn(new Tn(.4,.54,1,4,1,!0).translate(0,.5,0)),rock:sm(new Ci(.5,1)),ring:qn(new dr(.5,.07,8,28).rotateX(Math.PI/2)),ringthin:qn(new dr(.5,.014,6,64).rotateX(Math.PI/2)),puff:(()=>{let i=new Ci(.5,4),e=i.attributes.position,t=new F;for(let a=0;a<e.count;a++){t.fromBufferAttribute(e,a);let o=t.clone().normalize(),l=Math.sin(o.x*7+1)*Math.sin(o.y*6+2)*Math.sin(o.z*7)+.5*Math.sin(o.x*13)*Math.sin(o.y*14+1)*Math.sin(o.z*12+2);t.multiplyScalar(1+l*.2),e.setXYZ(a,t.x,t.y,t.z)}i.computeVertexNormals();let n=i.attributes.normal,s=new Map,r=a=>[e.getX(a),e.getY(a),e.getZ(a)].map(o=>o.toFixed(4)).join();for(let a=0;a<e.count;a++){let o=s.get(r(a))??new F;o.x+=n.getX(a),o.y+=n.getY(a),o.z+=n.getZ(a),s.set(r(a),o)}for(let a=0;a<e.count;a++){let o=s.get(r(a)).clone().normalize();n.setXYZ(a,o.x,o.y,o.z)}return qn(i)})(),hull:(()=>{let i=new Ai(1,1,1).translate(0,.5,0),e=i.attributes.position;for(let t=0;t<e.count;t++)e.getY(t)>.5&&(e.setX(t,e.getX(t)*.78),e.setZ(t,e.getZ(t)*.8));return sm(i)})()},zn=class{constructor(e={}){this.swap=e,this.parts={},this.stack=[new Xe]}get top(){return this.stack[this.stack.length-1]}push(e=0,t=0,n=0,s=0,r=0,a=0,o=1){let l=new Xe().compose(new F(e,t,n),new tn().setFromEuler(new mn(r,s,a,"YXZ")),new F(o,o,o));return this.stack.push(this.top.clone().multiply(l)),this}pop(){return this.stack.pop(),this}add(e,t,n,s,r,a,o,l,c,h=0,u=0,f=0){let d=this.parts[e]??={p:[],n:[],c:[]},m=Ty.compose(Cy.set(s,r,a),Iy.setFromEuler(Dy.set(u,h,f,"YXZ")),Ry.set(o,l,c)).premultiply(this.top),g=Ny[this.swap[t]??t],p=Ay.getNormalMatrix(m),x=g.attributes.position.array,y=g.attributes.normal.array,b=Py,{r:_,g:w,b:E}=Ly(n),{p:v,n:S,c:P}=d;for(let R=0;R<x.length;R+=3)b.set(x[R],x[R+1],x[R+2]).applyMatrix4(m),v.push(b.x,b.y,b.z),b.set(y[R],y[R+1],y[R+2]).applyMatrix3(p).normalize(),S.push(b.x,b.y,b.z),P.push(_,w,E);return this}box(e,t,n,s,r,a,o,l,c,h,u){return this.add(e,"box",t,n,s,r,a,o,l,c,h,u)}bar(e,t,n,s,r,a="cyl6"){let o=new F(...n),l=new F(...s).sub(o),c=l.length(),h=new mn().setFromQuaternion(new tn().setFromUnitVectors(new F(0,1,0),l.normalize()),"YXZ");return this.add(e,a,t,...n,r*2,c,r*2,h.y,h.x,h.z)}geometry(e){let t=this.parts[e];if(!t)return null;let n=new Et;return n.setAttribute("position",new rt(t.p,3)),n.setAttribute("normal",new rt(t.n,3)),n.setAttribute("color",new rt(t.c,3)),n}};function Ot(i){let e=i>>>0,t=()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+t()*(s-n),t.pick=n=>n[Math.floor(t()*n.length)],t}var Is=tm(),_c={};function lm(i,{color:e="",rough:t="",emit:n=""}){return i.onBeforeCompile=s=>{s.uniforms.tN3={value:Is},Object.assign(s.uniforms,_c),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+vc+cs).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+nm(i.isMeshStandardMaterial))},i.customProgramCacheKey=()=>e+t+n,i}var Cn=(i,e)=>lm(new Ri({vertexColors:!0,...i}),e),cm=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,rm=i=>cm+`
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
  }`,am=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,om="roughnessFactor*=.55+.6*fbm(vWP*1.3);",Bw={wall:Cn({roughness:.92},{color:cm}),facade:Cn({roughness:.9},{color:rm(.15),emit:"totalEmissiveRadiance+=fEm;"}),facadeDark:Cn({roughness:.9},{color:rm(0),emit:"totalEmissiveRadiance+=fEm;"}),ground:Cn({roughness:.62},{color:"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));",rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));"}),metal:Cn({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:om}),soft:Cn({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:om}),leaf:Cn({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"}),tower:Cn({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"}),cloth:Cn({roughness:.7,side:Lt},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"}),glass:Cn({roughness:.12,metalness:.3},{}),flesh:Cn({roughness:.38},{color:"float n=fbm(vWP*1.6);diffuseColor.rgb*=mix(.35,1.45,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.03,.03),smoothstep(.55,.7,fbm(vWP*2.7+9.))*.6);"}),water:Cn({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)));"}),uMetal:Cn({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:am(".26")}),uSoft:Cn({roughness:.75},{color:"diffuseColor.rgb*=mix(.7,1.15,fbm(vWP*3.));",emit:am(".13")}),horde:lm(new ji({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"}),glow:new nn({vertexColors:!0,color:new ve(1.7,1.7,1.7)}),ring:new nn({vertexColors:!0,color:new ve(.9,.9,.9)}),eyes:new nn({color:new ve(3,3,3)})};var zw=Ot(42),Uy=i=>{let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=Ot(i);for(let s=0;s<46;s++){let r=n()*6.28,a=Math.pow(n(),.7)*34,o=64+Math.cos(r)*a,l=64+Math.sin(r)*a,c=n.range(9,27),h=t.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,"rgba(255,255,255,.16)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(0,0,128,128)}return new Ms(e)},kw=[1,2,3,4].map(Uy),Hw=["#fff0c0","#ffc05a","#ff7a22","#c23a10"].map(i=>new ve(i).multiplyScalar(1.6));var hm={orange:"#ff7a1a",cyan:"#19c3e6",lime:"#a6e22e",pink:"#ff4f9a"},Tr={A:{name:"\u96E8\u591C\u5199\u5B9E",outer:!0,team:hm,pal:{walls:["#8d8375","#7a5546","#6f7674","#8a7a62","#5f666b","#75695f"],trim:"#a39a8b",shutter:"#3f5650",roof:"#4b4a49",concrete:"#77756f",asphalt:"#2c2e31",patch:"#1f2124",lane:"#b9b4a4",side:"#5d5d5b",curb:"#7c7a74",paving:"#6a655e",joint:"#3b3936",glass:"#10161c",lit:["#ffb765","#ffd092","#ff9a4a"],neon:["#ff5a3c","#39d5ff","#ffcf6b"],sign:["#ff5a3c","#ff5a3c","#ffd9a8","#ff5a3c","#ff5a3c"],lamp:"#ffb060",litRate:.13,metal:"#6d7274",dark:"#1d1f21",tank:"#5a4a3c",solar:"#1a2740",rust:"#6b3a22",awning:["#7d2f28","#2f5a5c","#8a6a2c"],white:"#b8b2a6",tyre:"#141416",tail:"#7a1510",cars:["#7b2a22","#8b8c8a","#2d4a5c","#a08a4c","#3b3d3f"],bus:"#a8792c",wood:"#5a4431",trunk:"#3a2d22",leaf:["#2f3d27","#3a4a2c","#28351f"],sand:["#8d7f63","#7c7058","#978a70"],crate:"#6d5a3a",barrier:["#8b8982","#b5562a"],rubble:["#8d8375","#6f6a62","#7a5546","#55524d"],water:"#1b2a30",vehicle:"#6b705f",vehicleDark:"#26292a",head:"#fff2d8",sensor:"#7dffb0",uniform:"#59604f",uniformDark:"#3a3f37",skinHuman:"#a87f63",skinDead:["#8f9a86","#a3a392","#7d8a7c","#98907f"],hair:"#5a5450",shirts:["#6b3d38","#48586a","#8b8574","#4b5a45","#7a6a4a","#38383e","#9a9488","#5d4660"],trousers:["#2b3140","#3a352f","#24262a","#4b463c"],eyes:"#ffd27a",boss:["#6d4a48","#7c5650","#5a3f42"],bossDark:"#1c1012",bone:"#b9ab8e",sac:"#ffb03a"}},B:{name:"\u684C\u9762\u6C99\u76D8",outer:!1,team:hm,pal:{walls:["#ead9b5","#d98a66","#a9c0a4","#efc77e","#8fb3bd","#e3b2a0"],trim:"#f6efdf",shutter:"#3f8a80",roof:"#b9a48a",concrete:"#c9c0b0",asphalt:"#6b6a6c",patch:"#5e5d60",lane:"#f3e6b8",side:"#cfc3ae",curb:"#e6dcc9",paving:"#dcc6a0",joint:"#bda680",glass:"#4f7f93",lit:["#ffdf8f","#ffe9b0"],neon:["#e8503a","#2f9fb8","#f2b632"],sign:["#e8503a","#fff3da","#e8503a","#fff3da","#e8503a"],lamp:"#fff1c4",litRate:.05,metal:"#b7bdbd",dark:"#3d3a3b",tank:"#c0683c",solar:"#34507a",rust:"#a4552d",awning:["#d9432f","#2d8f8a","#e8a22c"],white:"#fbf6ea",tyre:"#38363a",tail:"#d23a2a",cars:["#d2412f","#f1ead9","#3c8fb0","#f0b93a","#6da86a"],bus:"#f2b22e",wood:"#a87646",trunk:"#8a5f3b",leaf:["#7fa64a","#94b956","#6a9440"],sand:["#dcc592","#cdb582","#e6d2a4"],crate:"#c79a58",barrier:["#ece6d8","#e8643a"],rubble:["#ead9b5","#c9c0b0","#d98a66","#b9a48a"],water:"#5fb7c4",vehicle:"#8a9a6a",vehicleDark:"#4a5040",head:"#fff6d6",sensor:"#7dffb0",uniform:"#7f8f5c",uniformDark:"#5d6b45",skinHuman:"#e0a883",skinDead:["#a3b795","#b5c3a3","#93a988","#c0c6a8"],hair:"#7a6f66",shirts:["#c4554a","#5a7fa6","#e3d6b8","#7a9a62","#d9a24a","#5a5762","#b98aa8","#6fa8a4"],trousers:["#4a5a7a","#6a5a48","#4a484e","#8a7a5c"],eyes:"#fff7d0",boss:["#a65a5c","#b96d68","#8f4c55"],bossDark:"#4a2028",bone:"#f3e4bd",sac:"#ffc23c"}},C:{name:"\u58A8\u7EBF\u6F2B\u753B",outer:!0,team:{orange:"#ff8a00",cyan:"#00c2e0",lime:"#b4e600",pink:"#ff3f8e"},pal:{walls:["#efe0c2","#d9694a","#6fa39c","#e9b44c","#3f6f78","#c9b79a"],trim:"#fbf1da",shutter:"#2f5a5c",roof:"#d6c4a0",concrete:"#d8cab0",asphalt:"#b7a78c",patch:"#a59579",lane:"#fff6df",side:"#e2d3b4",curb:"#fbf1da",paving:"#e9d9b8",joint:"#b9a582",glass:"#22304a",lit:["#ffd34d","#ffd34d"],neon:["#ff3b2f","#ffd34d","#ff3b2f"],sign:["#ff3b2f","#fff6df","#ff3b2f","#fff6df","#ff3b2f"],lamp:"#ffd34d",litRate:.1,metal:"#cfd2c4",dark:"#232338",tank:"#d9694a",solar:"#2c3f66",rust:"#d9694a",awning:["#ff3b2f","#2f7f86","#e9b44c"],white:"#fff6df",tyre:"#1b1b2c",tail:"#ff3b2f",cars:["#ff5a3c","#fff6df","#3f8f9c","#e9b44c","#8a8a9c"],bus:"#ffc233",wood:"#b07a4a",trunk:"#6a4632",leaf:["#5f8a5a","#76a066","#4a7450"],sand:["#e9d9a8","#dcc88f","#f3e6bd"],crate:"#d29a4a",barrier:["#fff6df","#ff5a3c"],rubble:["#efe0c2","#d8cab0","#d9694a","#c9b79a"],water:"#5fb3b8",vehicle:"#7f9a78",vehicleDark:"#2b3344",head:"#fff6df",sensor:"#00ffc8",uniform:"#8aa57c",uniformDark:"#4c6656",skinHuman:"#f0b48c",skinDead:["#c6e3a8","#d3e8b4","#b4d79a"],hair:"#4a4a66",shirts:["#8f7fc0","#6f8fc4","#b86f9a","#7f86b8","#c98a7a","#6c6a9c","#8fb0c4"],trousers:["#4a4a78","#565690","#3f4a70"],eyes:"#fffbe0",boss:["#a8325a","#c03f62","#8a2a52"],bossDark:"#2a0f26",bone:"#fff0c4",sac:"#ffd000"}}};var Fy=i=>{try{return localStorage.getItem(i)}catch{return null}},nt=(()=>{if(typeof document>"u"||!document.getElementById("start"))return!1;let i=new URLSearchParams(location.search).get("time");return(i==="day"||i==="night"?i:Fy("ls.time"))==="day"})(),Fi=new F(-.7,.574,.424).normalize(),Xw=[-Fi.x/Fi.y,-Fi.z/Fi.y],Rn={bg:"#a99474",haze:"#a99474",sky:"#a4b6da",soil:"#94775a",hemi:1.42,sun:"#ffdcb0",sunK:5.3,ex:.9,fogK:.0015,sat:.9,won:{haze:"#dcb67c",sun:"#ffc582",sunK:6.6,ex:1,fogK:.001,sat:1.06},lost:{haze:"#85694a",sunK:1,hemi:.95,ex:.97,fogK:.0028}},et={...Tr.A.pal,walls:["#d3bf9c","#c2a072","#b98a55","#a8694a","#cbb89a","#bf9c7c"],plaster:["#d9cdb6","#cbb48e","#bd9a68","#a8694a","#c7a58b","#d6c8ac","#9fa08c","#b4845c","#b9836a","#cfc0a2"],trim:"#cbbb9d",roof:"#b7a381",roofs:["#b5a384","#c6b698","#9c9284","#a87f5f","#8c867d","#b89a72","#a5967f","#7f766c"],concrete:"#a39782",shutter:"#2f7268",asphalt:"#6f675d",lane:"#efe6cf",side:"#b7a585",curb:"#c9bb9e",paving:"#c0ab88",metal:"#9a9b92",dark:"#3a352f",tank:"#46606c",tanks:["#d9d2c0","#2b2d2d","#3f6679","#c9c0aa","#8a4b33"],solar:"#22314a",rust:"#7a4426",neon:["#a8402c","#2f6f78","#c08a34"],sign:["#a8402c"],lamp:"#cfc6b0",awning:["#b23b2c","#2f648c","#3f7a4c"],white:"#e8dec8",cars:["#d6cbb4","#8e3527","#4d7078","#b08a45","#77766c","#c9bda4"],trunk:"#7d6244",leaf:["#4f6b34","#5d773a","#456030"],wood:"#8a6840",crate:"#a27a48",sand:["#c0a677","#b39a6d","#cbb287"],barrier:["#b8ab94","#b5562a"],water:"#7f9d90",cloth:["#b23b2c","#2f648c","#c9963a","#e8dec8","#3f7a4c","#8d4f6a","#d08a5a"]};var wu=(i,e,t)=>{let n=new Wt(new Uint8Array([i,e,t,255]),1,1);return n.needsUpdate=!0,n},hn={tDust:{value:wu(0,0,0)},tGround:{value:wu(0,0,0)},tStain:{value:wu(0,0,0)},tSh:{value:null},uShM:{value:new Xe},uShK:{value:0},uHaze:{value:new ve(Rn.haze)},uPall:{value:new ve(.128,.081,.044)},uDBox:{value:new pt(-264,-264,1/528,1/528)}},Eu=800,um=`
uniform sampler2D tDyn,tDynD,tDust;uniform vec4 uDB,uBeam,uDBox;uniform vec2 uTw;uniform float uClk,uShK;uniform mat4 uShM;uniform sampler2DShadow tSh;uniform vec3 uHaze,uPall;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,fm=`
  vec2 dzW=texture(tN3,vec3(vWP.xz*.0047+uClk*vec2(.0016,-.001),uClk*.003)).rg-.5;
  float dz=texture(tDust,(vWP.xz+dzW*vec2(34.,22.)-uDBox.xy)*uDBox.zw).r,dh=dz*exp(-max(vWP.y-16.,0.)*.045); // dh: tall things (the lighthouse) rise out of it into the sun
`,dm="diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15)))*vec3(1.05,.9,.72),dh*.72);",pm=i=>`{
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
  if(uBeam.z>.001){
    vec2 bq=vWP.xz-uTw;float al=abs(dot(bq,uBeam.xy)),ac=abs(bq.x*uBeam.y-bq.y*uBeam.x),bw=4.+al*.05,bk=uBeam.z*(1.-smoothstep(bw*.55,bw,ac))*smoothstep(9.,24.,al)*(1.-smoothstep(190.,265.,al));
    if(bk>.001)reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.93,.74)*bk*mix(.30,.62,dz)*max(dot(wn,normalize(vec3(-bq.x,38.-vWP.y,-bq.y)))*.8+.2,0.);
  }}`,mm=i=>`{
  float b=texture(tN3,vec3(vWP.xz*.0031+uClk*vec2(.0042,-.0026),uClk*.004)).r;
  float k=dz*${[".66",".40",".27"][+i]}*(.45+.95*smoothstep(.36,.62,b))*exp(-max(vWP.y-3.,0.)*.018);
  outgoingLight=mix(outgoingLight,uPall*(.55+.95*b),min(k,.86));
  outgoingLight=mix(outgoingLight,uHaze,smoothstep(14.,190.,outside(vWP.xz))*.86);}`,Oy=`vec3 tl(vec2 p,float s,float o){return vec3(p.x*s,dot(p,vec2(.371,.233))*s+o,p.y*s);}
`,By="{float s=texture(tStain,vWP.xz/640.+.5).r;if(s>.01){float q=fbm(tl(vWP.xz,.9,3.));s=smoothstep(.30,.85,s*1.15+(q-.5)*1.1)*min(1.,s*4.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.062,.021,.013)*(.6+q),s*.86);}}",zy=`vec2 P=vWP.xz;float n=fbm(tl(P,.5,0.)),m=fbm(tl(P,.085,7.)),big=vn(tl(P,.021,3.)),fine=vn(tl(P,5.5,1.));vec4 gm=texture(tGround,P/${Eu.toFixed(1)}+.5);float ao=smoothstep(.02,.55,gm.r);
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
  diffuseColor.rgb*=1.-.52*ao;${By}`,gm=`float side=step(.5,1.-abs(normalize(vWN).y));float n=fbm(vWP*.83),m=fbm(vWP*.17+3.);
  if(side>.5){
    float st=fbm(vec3(vWP.x*2.3,vWP.y*.13,vWP.z*2.3));diffuseColor.rgb*=mix(.80,1.14,n)*mix(.86,1.12,m)*(smoothstep(.22,.55,st)*.30+.72);
    float ft=1.-smoothstep(0.,2.6,vWP.y+(n-.5)*2.4);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.60,.50,.40),ft*.8);
    float pf=fbm(vWP*.41+11.)+.05*fbm(vWP*2.7);float pl=smoothstep(.695,.705,pf),rim=smoothstep(.675,.695,pf)*(1.-pl);
    vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.4,vWP.y*5.5);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);float br=step(bf.x,.45)*step(bf.y,.40);
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.25*rim),vec3(.30,.185,.120)*(.65+.6*h31(vec3(floor(bu),1.)))*(.55+.45*br),pl);
  }`,ky=gm+`else{
    vec2 P=vWP.xz;float a=fbm(tl(P,.36,2.)),b=fbm(tl(P,.11,9.)),c=vn(tl(P,3.6,4.));
    diffuseColor.rgb*=mix(.66,1.20,a)*(.86+.24*c);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.34,.23),smoothstep(.50,.66,b)*.45);
    vec2 g=P/2.45,cc=floor(g),ff=abs(fract(g)-.5),w=fwidth(g);diffuseColor.rgb*=.90+.17*h31(vec3(cc,7.));diffuseColor.rgb*=1.-.30*max(smoothstep(.478-w.x,.49,ff.x),smoothstep(.478-w.y,.49,ff.y))*smoothstep(.36,.6,a)*(1.-smoothstep(.12,.4,max(w.x,w.y)));
    diffuseColor.rgb*=1.-.42*smoothstep(.56,.70,fbm(tl(P,.27,41.)));
  }`,Hy=gm+`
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
  }`,Gy="float up=smoothstep(.35,.9,normalize(vWN).y);",xm={wall:{color:ky},facade:{color:Hy},ground:{color:zy},metal:{color:Gy+"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.72,1.18,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.085,.035),smoothstep(.60,.72,fbm(vWP*2.6+4.))*.65);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.35,.22),up*smoothstep(.40,.66,fbm(vWP*.7+9.))*.42);",rough:"roughnessFactor*=.8+.5*fbm(vWP*1.3);"},soft:{color:"diffuseColor.rgb*=mix(.70,1.22,fbm(vWP*3.));"},leaf:{color:"diffuseColor.rgb*=mix(.55,1.35,fbm(vWP*2.4));"},tower:{color:"diffuseColor.rgb*=mix(.80,1.08,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));float tp=smoothstep(.61,.63,fbm(vWP*.8+4.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),tp*.6);"},cloth:{color:"float cn=fbm(vWP*2.1);diffuseColor.rgb*=mix(.74,1.16,cn);if(dz>.3&&fbm(vWP*1.25+4.)>.86-dz*.34)discard;"},glass:{},water:{color:"diffuseColor.rgb*=.7+.6*fbm(vWP*vec3(.35,1.,1.1)+vec3(uClk*.05,0.,uClk*.02));"},uMetal:{color:"diffuseColor.rgb*=mix(.8,1.12,fbm(vWP*2.2));"},horde:{color:"diffuseColor.rgb*=mix(.62,1.2,fbm(vWP*4.))*mix(.42,1.,smoothstep(0.,1.4,vWP.y));"},glow:{emit:"totalEmissiveRadiance+=diffuseColor.rgb*(vWP.y>30.?1.2:.05);"}},vm=`
uniform sampler2D tGround,tStain;
`+Oy;var Ds=nt?{time:"day",sprayColor:[.56,.44,.29],dustColor:[.56,.44,.29],smokeColor:[.13,.11,.095]}:{time:"night",sprayColor:[.3,.36,.44],dustColor:[.1,.085,.07],smokeColor:[.03,.034,.042]},yc=(i,e,t)=>{let n=new Wt(new Uint8Array([i,e,t,255]),1,1);return n.needsUpdate=!0,n},Cr=64;var bm=27,qa=37,Mm=38,Au=39,Sm=new Uint8Array(Cr*4).fill(127),Cu=new Wt(Sm,Cr,1);Cu.needsUpdate=!0;var Yt={uClk:{value:0},tCirc:{value:Cu},tLamp:{value:yc(127,127,0)},uLB:{value:new pt(0,0,1,1)},uDay:{value:0},uBeam:{value:new pt(0,1,0,0)},uTw:{value:new Ve(2,0)},tDyn:{value:yc(0,0,0)},tDynD:{value:yc(0,0,0)},uDB:{value:new pt(0,0,1,1)},uXr:{value:new pt(0,0,50,0)},tWalk:{value:yc(0,0,0)}},Vy=`
uniform sampler2D tLamp,tDyn,tDynD;uniform vec4 uLB,uDB,uBeam;uniform vec2 uTw;uniform float uDay,uClk;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,Wy=i=>`{
  vec3 wn=normalize(vWN);vec2 pw=texture(tLamp,(vWP.xz-uLB.xy)*uLB.zw).rg*2.;float amb=mix(mix(.34,1.,min(pw.g,1.)),1.,uDay);
  amb*=1.-.68*smoothstep(0.,45.,outside(vWP.xz))*(1.-uDay);
  reflectedLight.directDiffuse*=amb;reflectedLight.indirectDiffuse*=amb;reflectedLight.directSpecular*=amb;
  vec3 eye=normalize(cameraPosition-vWP);
  vec3 vq=(vWP+wn*.4-vec3(${cn.min.map(e=>e.toFixed(1)).join()}))/vec3(${cn.size.map(e=>e.toFixed(1)).join()});
  if(all(greaterThan(vq.xz,vec2(0.)))&&all(lessThan(vq.xz,vec2(1.)))){
    vec3 vc=texture(tVC,vq).rgb*(1.-smoothstep(.85,1.1,vq.y))*pw.r,vd=texture(tVD,vq).xyz*2.-1.;
    reflectedLight.directDiffuse+=diffuseColor.rgb*vc*RECIPROCAL_PI*max(dot(wn,vd)*.85+.15,0.);
    ${i?"vec3 hv=normalize(eye+normalize(vd+.0001));float gl=1.-roughnessFactor;reflectedLight.directSpecular+=vc*pow(max(dot(wn,hv),0.),mix(6.,90.,gl))*gl*gl*.22;":""}
  }
  vec2 dq=(vWP.xz-uDB.xy)*uDB.zw;vec3 dc=texture(tDyn,dq).rgb;
  if(dc.r+dc.g>.004){
    vec4 dd=texture(tDynD,dq);dc*=exp(-max(vWP.y-5.,0.)*.09);vec3 ld=normalize(dd.xyz+vec3(0.,.0005-dd.w*max(vWP.y-2.,0.)*.06,0.));
    reflectedLight.directDiffuse+=diffuseColor.rgb*dc*RECIPROCAL_PI*max(dot(wn,ld)*.85+.15,0.);
    ${i?"float gm=1.-roughnessFactor;reflectedLight.directSpecular+=dc*pow(max(dot(wn,normalize(eye+ld)),0.),mix(6.,70.,gm))*gm*gm*.2;":""}
  }
  if(uBeam.z>.001){
    vec2 bq=vWP.xz-uTw;float al=abs(dot(bq,uBeam.xy)),ac=abs(bq.x*uBeam.y-bq.y*uBeam.x),bw=4.+al*.05,bk=uBeam.z*(1.-smoothstep(bw*.3,bw,ac))*smoothstep(9.,24.,al)*(1.-smoothstep(190.,265.,al));
    if(bk>.001)reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.9,.7)*bk*max(dot(wn,normalize(vec3(-bq.x,38.-vWP.y,-bq.y)))*.8+.2,0.);
  }}`,Ru=`
uniform vec4 uXr;uniform sampler2D tWalk;`,Tu=(i="1.6",e="uXr.z")=>`float xGhost=1.;if(uXr.w>0.&&vWP.y>${i}){vec3 xr=vWP-cameraPosition;vec2 xg=vWP.xz+xr.xz*((.8-vWP.y)/xr.y);float xm=distance(vWP.xz,uTw)<11.?15.:${e},xk=texture2D(tWalk,xg/640.+.5).r*(1.-smoothstep(xm*.72,xm,distance(xg,uXr.xy)))*uXr.w;
  float xn=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(xk>.45+xn*.12){if(fract((gl_FragCoord.x+gl_FragCoord.y)/11.)>${nt?".07":".1"})discard;xGhost=${nt?".62":".3"};}}`,Pu={true:Tu(),high:Tu("9."),near:Tu("1.6","12.")},Mc=`
attribute float aZ;uniform sampler2D tCirc;varying float vPow;`,Sc=`
vPow=texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.;`;function Iu(i,{color:e="",rough:t="",emit:n=""},{xray:s=!1,power:r=!1,dusk:a=!0,thin:o=!1}={}){return nt?qy(i,{color:e,rough:t,emit:n},{xray:s,thin:o}):(i.onBeforeCompile=l=>{l.uniforms.tN3={value:Is},Object.assign(l.uniforms,_c,Yt),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?Mc:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`+(r?Sc:"")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?"varying float vPow;":"")+vc+Vy+cs+(s?Ru:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?Pu[s]:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <opaque_fragment>",(s?`outgoingLight*=xGhost;
`:"")+(a?`outgoingLight=mix(outgoingLight,vec3(.0035,.0062,.011),smoothstep(35.,165.,outside(vWP.xz))*.96*(1.-uDay));
`:"")+"#include <opaque_fragment>").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Wy(i.isMeshStandardMaterial))},i.customProgramCacheKey=()=>"game"+e+t+n+s+r+a,i)}var Xy=/tGround|tl\(/;function qy(i,{color:e,rough:t,emit:n},{xray:s,thin:r}){return i.onBeforeCompile=a=>{a.uniforms.tN3={value:Is},Object.assign(a.uniforms,Yt,hn),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+um+cs+(Xy.test(e)?vm:"")+(s?Ru:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?Pu[s]:"")+fm).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+dm+n).replace("#include <opaque_fragment>",(s?`outgoingLight*=xGhost;
`:"")+mm(r)+`
#include <opaque_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+pm(r===2?"1.45":"1."))},i.customProgramCacheKey=()=>"day"+e+t+n+s+r,i}var Xa={xray:!0},bc={xray:"high"},Bt=(i,e,t)=>Iu(new Ri({vertexColors:!0,...i}),e,t),wm=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,Yy=i=>wm+`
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
      float on=step(1.-${i.toFixed(3)},s1);float cur=step(.5,s2)*step(0.,f.x);fEm=warm*on*gl*(1.-mu)*(1.-sh*.6)*(1.-cur*.55)*1.25;
      diffuseColor.rgb*=1.-.55*RECT(0.,.60,.95,.10);
    }else{
      float wi=RECT(0.,1.35,1.22,1.2),bar=.6+.4*step(.18,abs(fract(vWP.y*3.2)-.5));
      float open=step(1.-${(i*2.2).toFixed(3)},s1);vec3 shut=vec3(.10,.115,.12)*bar;
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(shut,vec3(.02),open),wi);fEm=warm*open*wi*1.15*(1.-.85*RECT(.35,1.35,.03,1.2));
      float sg=RECT(0.,2.86,1.35,.2);vec3 neon=s2<.33?vec3(1.,.22,.12):s2<.6?vec3(.12,.62,.9):vec3(1.,.6,.18);diffuseColor.rgb=mix(diffuseColor.rgb,neon*.12,sg);fEm+=neon*sg*open*.95;
    }
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.31,.26)*(.5+.6*n),RECT(0.,.05,3.,.12)*.8);
  }`,Zy=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,_m="roughnessFactor*=.55+.6*fbm(vWP*1.3);",Ky=(i,e)=>{let t=new nn({vertexColors:!0});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,Yt),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`+Mc).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`+Sc),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying float vPow;uniform vec2 uTw;`+Ru).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+Pu.high+"if(xGhost<1.)discard;").replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=max(vPow*${i.toFixed(2)},.03);`)},t.customProgramCacheKey=()=>"gameglow"+i,t},Jy=()=>({wall:Bt({roughness:.92},{color:wm},Xa),facade:Bt({roughness:.9},{color:Yy(.15),emit:"totalEmissiveRadiance+=fEm*vPow;"},{xray:!0,power:!0}),ground:Bt({roughness:.62},{color:"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));",rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));"}),metal:Bt({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:_m},bc),soft:Bt({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:_m}),leaf:Bt({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"},{xray:"near"}),tower:Bt({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=vPow*diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"},{xray:!0,power:!0}),cloth:Bt({roughness:.7,side:Lt},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"},Xa),glass:Bt({roughness:.12,metalness:.3},{}),water:Bt({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4)+vec3(uClk*.12,0.,uClk*.05));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)+vec3(0.,uClk*.5,uClk*.16)));"}),uMetal:Bt({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:Zy(".26")}),horde:Iu(new ji({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"},{dusk:!1}),glow:Ky(1.7),eyes:new nn({color:new ve(3,3,3)})}),ym={side:Lt},kn=xm,$y=()=>({wall:Bt({roughness:.95},kn.wall,Xa),facade:Bt({roughness:.92},kn.facade,Xa),ground:Bt({roughness:.97},kn.ground),metal:Bt({roughness:.6,metalness:.15},kn.metal,bc),soft:Bt({roughness:.88},kn.soft),leaf:Bt({roughness:.75,...ym},kn.leaf,{xray:"near"}),tower:Bt({roughness:.85},kn.tower,Xa),cloth:Bt({roughness:.85,...ym},kn.cloth,bc),glass:Bt({roughness:.18,metalness:.3},kn.glass),water:Bt({roughness:.3,metalness:.1},kn.water),uMetal:Bt({roughness:.55,metalness:.1},kn.uMetal,{thin:2}),horde:Iu(new ji({vertexColors:!0}),kn.horde,{thin:1}),glow:Bt({roughness:.6},kn.glow,bc),eyes:new nn({color:"#000000"})}),xn=nt?$y():Jy();function Em(i,e){let t=cn.cell,[n,s,r]=cn.size.map(I=>Math.round(I/t)),[a,o,l]=cn.min,c=new Uint16Array(n*s*r*4),h=new Uint8Array(n*s*r*4),u=new Float32Array(n*s*r*7),f=ar.toHalfFloat,d=(I,H,D)=>{let G=Math.min(1,Math.max(0,(D-I)/(H-I)));return G*G*(3-2*G)},m=(I,H)=>Math.max(0,Math.floor((I-H)/t)),g=(I,H,D)=>Math.min(D-1,Math.floor((I-H)/t)),p=4,x=new Uint8Array(n*r*p).fill(255),y=new Float32Array(n*r*p),b=new ve,_=new F;for(let I of i){b.set(I.c);let H=b.r*I.k,D=b.g*I.k,G=b.b*I.k,X=!!I.to,V=Math.cos(I.ang??0),ce=Math.cos((I.ang??0)*(1-(I.pen??0)));X&&_.set(...I.to).sub(new F(...I.p)).normalize();let C=Math.min(I.r,Math.sqrt(I.k/.02));for(let L=m(I.p[2]-C,l);L<=g(I.p[2]+C,l,r);L++)for(let O=m(I.p[0]-C,a);O<=g(I.p[0]+C,a,n);O++){let J=0;for(let le=m(I.p[1]-C,o);le<=g(I.p[1]+C,o,s);le++){let q=I.p[0]-(a+(O+.5)*t),ue=I.p[1]-(o+(le+.5)*t),z=I.p[2]-(l+(L+.5)*t),j=q*q+ue*ue+z*z;if(j>C*C)continue;let Q=Math.sqrt(j)||1,xe=Math.pow(1-Math.pow(Q/I.r,4),2)/Math.max(j,2)-.02/I.k;if(X&&(xe*=d(V,ce,-(q*_.x+ue*_.y+z*_.z)/Q)),xe<=0)continue;let Ne=(L*s*n+le*n+O)*7,$=xe*I.k;u[Ne]+=H*xe,u[Ne+1]+=D*xe,u[Ne+2]+=G*xe,u[Ne+3]+=q/Q*$,u[Ne+4]+=ue/Q*$,u[Ne+5]+=z/Q*$,u[Ne+6]+=$,le<3&&(J+=$)}if(J>0){let le=(L*n+O)*p,q=-1,ue=0;for(let z=0;z<p;z++){if(x[le+z]===I.circ||x[le+z]===255){q=z;break}y[le+z]<y[le+ue]&&(ue=z)}if(q<0){if(y[le+ue]>J)continue;q=ue,y[le+q]=0}x[le+q]=I.circ,y[le+q]+=J}}}for(let I=0,H=0;I<c.length;I+=4,H+=7){let D=u[H+6]||1;for(let G=0;G<3;G++)c[I+G]=f(u[H+G]),h[I+G]=127.5+127.5*u[H+3+G]/D;c[I+3]=f(1)}let w=(I,H)=>{let D=new $i(I,n,s,r);return D.type=H,D.format=wn,D.minFilter=D.magFilter=wt,D.needsUpdate=!0,D};Object.assign(_c,{tVC:{value:w(c,It)},tVD:{value:w(h,ln)}});let E=new Uint8Array(n*r*5),v=[[0,0],[3,0],[-3,0],[0,3],[0,-3]];for(let I=0;I<r;I++)for(let H=0;H<n;H++)v.forEach(([D,G],X)=>{E[(I*n+H)*5+X]=e(a+(H+.5)*t+D,l+(I+.5)*t+G)});let S=new Uint8Array(n*r*4),P=new Wt(S,n,r);P.minFilter=P.magFilter=wt,Yt.tLamp.value=P,Yt.uLB.value.set(a,l,1/cn.size[0],1/cn.size[2]);let R=new Float32Array(Cr).fill(1);R[Au]=0;let N=!0;return{power:R,set(I,H){Math.abs(R[I]-H)>.004&&(R[I]=H,N=!0)},flush(){if(N){N=!1;for(let I=0;I<Cr;I++)Sm[I*4]=Math.min(255,R[I]*127.5);Cu.needsUpdate=!0;for(let I=0,H=n*r;I<H;I++){let D=0,G=0;for(let V=I*p,ce=V+p;V<ce&&x[V]!==255;V++)D+=y[V],G+=y[V]*R[x[V]];let X=0;for(let V=I*5,ce=V+5;V<ce;V++){let C=E[V];X+=C===255?.7:R[C]<1?R[C]:1}S[I*4]=D>0?Math.min(255,G/D*127.5):127,S[I*4+1]=X*25.5}P.needsUpdate=!0}}}}var Ar=(i,e,t,n)=>i.setAttribute(e,new Nn(new Float32Array(t),n));function Tm(i){let e=new Tn(.12,5,7.3,24,1,!0).translate(0,-3.65,0),t=new ei;t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("normal",e.attributes.normal),Ar(t,"ip",i.flatMap(s=>s.p),3),Ar(t,"aZ",i.map(s=>s.circ),1),t.instanceCount=i.length;let n=new _t(t,new mt({transparent:!0,depthWrite:!1,blending:Sn,side:Lt,uniforms:{tCirc:Yt.tCirc,c:{value:new ve("#ff9d45").multiplyScalar(.13)}},vertexShader:"attribute vec3 ip;varying float t;varying vec3 n,v;"+Mc+"void main(){"+Sc+"t=-position.y/7.3;vec4 q=viewMatrix*vec4(position+ip,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*q;}",fragmentShader:"varying float t,vPow;varying vec3 n,v;uniform vec3 c;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*vPow*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.3)*smoothstep(0.,.03,t),1.);}"}));return n.frustumCulled=!1,n.layers.set(1),n}function Am(i){let e=new ei;e.setAttribute("position",new rt([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),e.setIndex([0,2,1,0,3,2]),Ar(e,"ip",i.flatMap(n=>n.p),3),Ar(e,"ic",i.flatMap(n=>new ve(n.c).multiplyScalar(n.k).toArray()),3),Ar(e,"is",i.flatMap(n=>[n.w,n.l]),2),Ar(e,"aZ",i.map(n=>n.circ),1),e.instanceCount=i.length;let t=new _t(e,new mt({transparent:!0,depthWrite:!1,side:Lt,blending:Sn,uniforms:{tN3:{value:Is},tCirc:Yt.tCirc,uT:Yt.uClk},vertexShader:"attribute vec3 ip,ic;attribute vec2 is;varying vec2 q;varying vec3 c,w;"+Mc+"void main(){"+Sc+"vec2 C=cameraPosition.xz,P=mix(C,ip.xz,cameraPosition.y/(cameraPosition.y+ip.y)),d=normalize(P-C),s=vec2(-d.y,d.x);P+=s*position.x*is.x+d*position.z*is.y;q=position.xz;c=ic*vPow;w=vec3(P.x,.035,P.y);gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec2 q;varying vec3 c,w;uniform float uT;${cs}
      void main(){float pud=1.-smoothstep(.36,.6,fbm(w*vec3(.33,1.,.33)+20.));float wob=(vn(w*4.+vec3(0.,uT*1.4,0.))-.5)*.5;float f=exp(-pow(abs(q.x+wob)*2.2,2.))*pow(max(1.-abs(q.y),0.),1.6);gl_FragColor=vec4(c*f*mix(.25,1.,pud)*(.6+.8*vn(w*6.)),1.);}`}));return t.frustumCulled=!1,t.layers.set(1),t}function Cm(i,e,t,n,s,r){i.box("wall",e.roof,0,r,0,n-.3,.1,s-.3);for(let o of[-1,1])i.box("wall",e.trim,0,r,o*(s/2-.15),n+.2,.85,.34),i.box("wall",e.trim,o*(n/2-.15),r,0,.34,.85,s+.2);let a=2+Math.floor(n*s/60);for(let o=0;o<a;o++){let l=t.range(-n/2+1.8,n/2-1.8),c=t.range(-s/2+1.8,s/2-1.8),h=t();if(h<.3){i.add("metal","cyl",t.pick([e.tank,e.metal]),l,r+.7,c,1.9,1.9,1.9),i.add("metal","cone",e.dark,l,r+2.6,c,2.1,.6,2.1);for(let[u,f]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])i.box("metal",e.dark,l+u,r,c+f,.12,.8,.12)}else if(h<.6)i.box("metal",e.metal,l,r+.1,c,1.7,1,1.2,t()*.3),i.add("metal","cyl",e.dark,l,r+1.1,c,.9,.08,.9);else if(h<.75)i.box("wall",e.walls[1],l,r,c,2.8,2.5,2.6),i.box("wall",e.trim,l,r+2.5,c,3.1,.16,2.9),i.box("metal",e.dark,l,r,c+1.32,.9,1.9,.06);else if(h<.88)i.box("metal",e.solar,l,r+.5,c,2.6,.08,1.5,0,.45);else{i.box("metal",e.dark,l,r,c,.08,3.4,.08);for(let u=0;u<4;u++)i.box("metal",e.dark,l,r+1.8+u*.4,c,1.3-u*.2,.04,.04)}}}function wc(i,e,t,n,s,r,a){i.push(t,0,n,s),i.add("metal","cyl6",e.dark,0,0,0,.5,.5,.5),i.add("metal","cyl6",e.dark,0,0,0,.17,7.2,.17),i.bar("metal",e.dark,[0,7.1,0],[0,7.5,2.1],.07),i.box("metal",e.dark,0,7.42,2.3,.42,.16,1),i.box(r?"glow":"glass",r?e.lamp:e.glass,0,7.34,2.3,.32,.09,.8),i.pop(),r&&a.push([t+Math.sin(s)*2.3,7.3,n+Math.cos(s)*2.3])}function Ya(i,e,t,n,s,r){i.add("soft","taper",e.trunk,n,0,s,.5*r,2.6*r,.5*r);for(let a=0;a<9;a++){let o=t()*6.28,l=t.range(0,1.2)*r;i.add("leaf","rock",t.pick(e.leaf),n+Math.cos(o)*l,(2.7+t()*1.9)*r,s+Math.sin(o)*l,t.range(1.3,2.1)*r,t.range(1.1,1.6)*r,t.range(1.3,2.1)*r,t()*3)}}var Uc={};T0(Uc,{SQUAD:()=>$a,TEAM:()=>hs,anvil:()=>Sb,barricade:()=>eo,boss:()=>Rb,brute:()=>Ab,owl:()=>Tb,rain:()=>wb,relay:()=>to,respawnMark:()=>no,spitter:()=>Cb,tickModels:()=>Zu,wick:()=>Eb});var jy={role:{name:"\u804C\u8D23\u8272\uFF08\u8C01\u4E5F\u4E0D\u8BB8\u632A\u7528\uFF0C\u89C1 ls-art-style\uFF09",of:{me:["#ff7a1a","\u81EA\u5DF1"],mate:["#19c3e6","\u540C\u5173\u53E3\u7684\u961F\u53CB"],other:["#d9dde0","\u5176\u4ED6\u961F\u53CB"],acid:["#6cff10","\u55B7\u5410\u8005\u7684\u5149\u3002\u5168\u6E38\u620F\u53EA\u6709\u5B83\u662F\u7EFF\u7684"],acidCore:["#78ff12","\u55B7\u5410\u8005\u56CA\u4F53\u91CC\u9762\u7684\u5149"],furnace:["#ff5a14","Boss \u80F8\u53E3\u7684\u7089\u706B"]}},light:{name:"\u706F\u548C\u706B",of:{headlight:["#ffe2b0","\u8F66\u706F\u3001\u63A2\u7167\u706F\u706F\u9762"],lantern:["#ff9836","\u706F\u82AF\u80CC\u4E0A\u7684\u63D0\u706F"],tailRed:["#ff2a16","\u5C3E\u706F"],warnAmber:["#ffa11f","\u8B66\u793A\u706F"],searchlight:["#fff0d0","\u6E38\u96BC\u673A\u8179\u63A2\u7167\u706F"],navRed:["#ff2414","\u5DE6\u7FFC\u5C16\u822A\u706F"],navWhite:["#eaf2ff","\u53F3\u7FFC\u5C16\u822A\u706F"],flood:["#e4eeff","\u8DEF\u969C\u6CDB\u5149\u706F"],relayLit:["#ff8f24","\u914D\u7535\u7BB1\uFF1A\u4EAE\u7740"],relayOut:["#ff2a14","\u914D\u7535\u7BB1\uFF1A\u65AD\u7535"],markAmber:["#ffc070","\u91CD\u751F\u70B9\u7684\u5149\u5708"],beacon:["#fff2d0","\u706F\u5854\u706F\u5BA4"],mastRed:["#ff3020","\u9AD8\u697C\u9876\u7684\u822A\u7A7A\u969C\u788D\u706F"]}},vehicle:{name:"\u8F66\u4F53\u548C\u88C5\u5907",of:{hullOlive:["#4c5446","\u8F66\u4F53\u4E3B\u8272"],hullOliveDark:["#3c433a","\u8F66\u4F53\u6697\u4E00\u6863\u7684\u9762\u3001\u519B\u670D"],hullDeep:["#262b28","\u8F66\u4F53\u6700\u6697\u5904\u3001\u88E4\u5B50"],gunmetal:["#2b3033","\u67AA\u70AE\u3001\u652F\u67B6"],steel:["#596063","\u88F8\u94A2\u3001\u5C65\u5E26"],pitch:["#0d0f10","\u5B54\u6D1E\u3001\u683C\u6805\u5E95"],rubber:["#121314","\u8F6E\u80CE\u3001\u5C65\u5E26\u80F6\u9762"],canvas:["#5b5342","\u5E06\u5E03\u3001\u80CC\u5305"],glassDark:["#0c1419","\u8F66\u7A97"],humanSkin:["#a07a60","\u58EB\u5175\u7684\u8138"],rotorBlur:["#5c6b78","\u65CB\u7FFC\u865A\u5F71"]}},foe:{name:"\u654C\u4EBA",of:{bruteSkin:["#a19e93","\u5DE8\u6C49\uFF1A\u76AE\u80A4"],bruteCloth:["#2c3038","\u5DE8\u6C49\uFF1A\u7834\u88E4\u5B50"],bruteFist:["#6f5a54","\u5DE8\u6C49\uFF1A\u62F3\u5934"],bruteBack:["#6f6964","\u5DE8\u6C49\uFF1A\u80CC\u810A"],bruteEye:["#ff9a3c","\u5DE8\u6C49\uFF1A\u773C"],bruteTooth:["#b5a88c","\u5DE8\u6C49\uFF1A\u7360\u7259"],maw:["#140b0c","\u5634\u91CC"],spitSkin:["#6e5f62","\u55B7\u5410\u8005\uFF1A\u76AE\u80A4"],spitSac:["#2f3018","\u55B7\u5410\u8005\uFF1A\u56CA\u58C1"],spitClaw:["#3a3032","\u55B7\u5410\u8005\uFF1A\u722A\u548C\u811A"],spitEye:["#ffb45a","\u55B7\u5410\u8005\uFF1A\u773C"],bossHide:["#1d1c1f","Boss\uFF1A\u76AE"],bossHideTop:["#2b2a2d","Boss\uFF1A\u671D\u4E0A\u7684\u76AE\uFF0C\u4EAE\u4E00\u6863"],bossRib:["#17100f","Boss\uFF1A\u80F8\u53E3\u7684\u808B\u6761"],bossTooth:["#6d6152","Boss\uFF1A\u7259"],bossPole:["#3b4043","Boss\uFF1A\u80CC\u4E0A\u7684\u706F\u6746"],bossPoleRust:["#4d4038","Boss\uFF1A\u9508\u4E86\u7684\u706F\u6746"],bossLampHead:["#30363a","Boss\uFF1A\u706D\u4E86\u7684\u706F\u5934"],bossCable:["#101214","Boss\uFF1A\u65AD\u7535\u7EBF"]}},prop:{name:"\u8DEF\u969C\u3001\u914D\u7535\u7BB1\u3001\u8857\u4E0A\u7269\u4EF6",of:{sandA:["#6a5f49","\u6C99\u888B\u4E00"],sandB:["#5b5140","\u6C99\u888B\u4E8C"],sandC:["#72664e","\u6C99\u888B\u4E09"],jersey:["#6e6e69","\u6C34\u6CE5\u9694\u79BB\u58A9"],hazard:["#a34a20","\u9694\u79BB\u58A9\u6A59\u6761"],hazardPale:["#8d8a80","\u9694\u79BB\u58A9\u767D\u6761"],wreckDark:["#30353a","\u5E9F\u8F66\u4E0B\u534A"],wreck:["#4d5a62","\u5E9F\u8F66\u8F66\u8EAB"],wreckRust:["#5a3322","\u5E9F\u8F66\u5F15\u64CE\u76D6\u9508"],wreckTail:["#4a1410","\u5E9F\u8F66\u706D\u4E86\u7684\u5C3E\u706F"],crossRust:["#54483f","\u94A2\u67B6\u62D2\u9A6C"],wire:["#8b9498","\u94C1\u4E1D\u7F51"],drumRust:["#5a3a2a","\u6CB9\u6876"],drumRustLight:["#6b4530","\u6CB9\u6876\u4EAE\u4E00\u6863"],drumLid:["#2a2422","\u6CB9\u6876\u76D6"],mastFoot:["#5c5b57","\u706F\u67B6\u5E95\u5EA7"],debrisA:["#5f5e5a","\u788E\u5757\u4E00"],debrisB:["#4a4844","\u788E\u5757\u4E8C"],debrisC:["#3a3431","\u788E\u5757\u4E09"],boxGrey:["#5d6260","\u914D\u7535\u7BB1\u7BB1\u4F53"],boxGreyDark:["#4a4f4e","\u914D\u7535\u7BB1\u6697\u9762"],boxPlinth:["#66645f","\u914D\u7535\u7BB1\u5E95\u5EA7"],boxDoor:["#6b706d","\u914D\u7535\u7BB1\u95E8"],boxSign:["#a5742a","\u914D\u7535\u7BB1\u8B66\u793A\u724C"],crateRed:["#7a3326","\u96C6\u88C5\u7BB1\u7EA2"],crateTeal:["#2f5a66","\u96C6\u88C5\u7BB1\u9752"],crateOchre:["#8a6a2c","\u96C6\u88C5\u7BB1\u9EC4"],crateGrey:["#54585a","\u96C6\u88C5\u7BB1\u7070"],fenceA:["#5a6468","\u94C1\u76AE\u56F4\u680F\u4E00"],fenceB:["#4b5357","\u94C1\u76AE\u56F4\u680F\u4E8C"],fenceC:["#6a5a48","\u94C1\u76AE\u56F4\u680F\u4E09"],fenceD:["#54606a","\u94C1\u76AE\u56F4\u680F\u56DB"],carGlass:["#10161c","\u505C\u7740\u7684\u8F66\uFF1A\u8F66\u7A97"],carUnder:["#1d1f21","\u505C\u7740\u7684\u8F66\uFF1A\u5E95\u76D8"],carTyre:["#141416","\u505C\u7740\u7684\u8F66\uFF1A\u8F6E\u80CE"],carLamp:["#b8b2a6","\u505C\u7740\u7684\u8F66\uFF1A\u706D\u4E86\u7684\u524D\u706F"],carTail:["#7a1510","\u505C\u7740\u7684\u8F66\uFF1A\u5C3E\u706F"],white:["#ffffff","\u7559\u7ED9\u5B9E\u4F8B\u989C\u8272\u7684\u767D"]}},landmark:{name:"\u5730\u6807",of:{towerRed:["#a34632","\u706F\u5854\u7EA2\u6761\u3001\u5854\u9876"],towerPale:["#b9b2a2","\u706F\u5854\u767D\u6761"],towerHouse:["#8a8170","\u706F\u5854\u4E0B\u7684\u77F3\u5C4B"],hospitalNight:["#9a978c","\u533B\u9662\u5916\u5899\uFF08\u591C\uFF09"],hospitalDay:["#d9d0bc","\u533B\u9662\u5916\u5899\uFF08\u663C\uFF09"]}},roof:{name:"\u8857\u533A\u5916\u7684\u5C4B\u9876\uFF08\u591C\uFF09",of:{roofFarA:["#1c2024",""],roofFarB:["#23262a",""],roofFarC:["#171b1f",""],roofFarD:["#282725",""]}},ui:{name:"\u754C\u9762\uFF08\u5199\u8FDB\u9875\u9762\u7684 CSS \u53D8\u91CF\uFF09",of:{uiAmber:["#ffb25a","\u754C\u9762\u4E3B\u8272\uFF0C\u5B88\u4F4F\u7684"],uiCyan:["#39cdea","\u961F\u53CB"],uiMe:["#ff8a2e","\u81EA\u5DF1"],uiRed:["#ff5a48","\u5371\u9669"],uiInk:["#eef2f5","\u6B63\u6587"],uiDim:["#aab6c2","\u6B21\u8981\u6587\u5B57"]}}},Qy=Object.fromEntries(Object.values(jy).flatMap(i=>Object.entries(i.of).map(([e,[t]])=>[e,t]))),ne=new Proxy(Qy,{get(i,e){if(typeof e=="string"&&!(e in i)&&e!=="then"&&e!=="toJSON")throw new Error(`\u989C\u8272\u8868\u91CC\u6CA1\u6709\u300C${e}\u300D`);return i[e]}}),hs={me:ne.me,mate:ne.mate,other:ne.other};function Rm(i,e={}){let t={};for(let[n,s]of Object.entries(i?.params??{}))t[n]="color"in s?ne[e[n]??s.color]:e[n]??s.v;return t}var $e=(i,e,t)=>new F(i,e,t),Za=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ka=(i,e,t)=>i+(e-i)*t,eb={metal:[.42,.3,.15,0],paint:[.5,.12,.17,0],dark:[.5,.3,.1,0],rubber:[.72,0,.07,0],cloth:[.8,0,.15,0],glass:[.1,.4,.05,0],conc:[.85,0,.05,0],glow:[1,0,0,1.9],glowS:[1,0,0,1],eye:[1,0,2.6,0],hide:[.5,0,.05,0],bone:[.6,0,.08,0]},tb=i=>i.reduce((e,[t,n],s)=>{let[r,a]=i[(s+1)%i.length];return e+t*a-r*n},0)/2;function Pm(i,e){if(!e)return i;let t=i.length,n=Math.sign(tb(i)),s=i.map(([r,a],o)=>{let[l,c]=i[(o+1)%t],h=Math.hypot(l-r,c-a),u=-(c-a)/h*n,f=(l-r)/h*n;return[u,f,u*r+f*a+e]});return i.map((r,a)=>{let[o,l,c]=s[(a+t-1)%t],[h,u,f]=s[a],d=o*u-l*h;return Math.abs(d)<1e-6?[i[a][0]+h*e,i[a][1]+u*e]:[(c*u-l*f)/d,(o*f-c*h)/d]})}var Ls=(i,e,t)=>{let n=Math.sqrt(i);return([s,r])=>n===1?[s,r]:[e+(s-e)*n,t+(r-t)*n]},Vt=(i,e,t,n,s=0)=>s?[[i+s,t],[e-s,t],[e,t+s],[e,n-s],[e-s,n],[i+s,n],[i,n-s],[i,t+s]]:[[i,t],[e,t],[e,n],[i,n]];function nb(i,e,t){let n=i.map(()=>new Float64Array(10)),s=i.map(()=>new Set),r=$e(),a=$e(),o=$e();e.forEach((f,d)=>{r.subVectors(i[f[1]],i[f[0]]),a.subVectors(i[f[2]],i[f[0]]),o.crossVectors(r,a);let m=o.length()||1e-9;o.divideScalar(m);let g=-o.dot(i[f[0]]),p=[o.x*o.x,o.x*o.y,o.x*o.z,o.x*g,o.y*o.y,o.y*o.z,o.y*g,o.z*o.z,o.z*g,g*g];for(let x of f){s[x].add(d);for(let y=0;y<10;y++)n[x][y]+=p[y]*m}});let l=e.length,c=(f,d)=>f[0]*d.x*d.x+2*f[1]*d.x*d.y+2*f[2]*d.x*d.z+2*f[3]*d.x+f[4]*d.y*d.y+2*f[5]*d.y*d.z+2*f[6]*d.y+f[7]*d.z*d.z+2*f[8]*d.z+f[9],h=(f,d,m)=>{for(let g of s[f]){let p=e[g];if(p.includes(d))continue;let[x,y,b]=p.map(S=>i[S]),[_,w,E]=p.map(S=>S===f?m:i[S]);o.crossVectors(r.subVectors(y,x),a.subVectors(b,x));let v=$e().crossVectors(r.subVectors(w,_),a.subVectors(E,_));if(o.dot(v)<.25*o.length()*v.length()||v.length()<1e-7)return!0}return!1},u=f=>{let d=new Set;for(let m of s[f])for(let g of e[m])g!==f&&d.add(g);return d};for(let f=0;l>t&&f<60;f++){let d=[],m=new Set,g=new Set,p=0;e.forEach(y=>{if(y)for(let b=0;b<3;b++){let _=Math.min(y[b],y[(b+1)%3]),w=Math.max(y[b],y[(b+1)%3]),E=_*1e6+w;if(m.has(E))continue;m.add(E);let v=n[_].map((R,N)=>R+n[w][N]),S=i[_].distanceToSquared(i[w]),P=null;for(let R of[i[_].clone().lerp(i[w],.5),i[_].clone(),i[w].clone()]){let N=c(v,R)+S*S*.002;(!P||N<P[0])&&(P=[N,_,w,R])}d.push(P)}}),d.sort((y,b)=>y[0]-b[0]);let x=Math.max(20,d.length*.12);for(let[,y,b,_]of d){if(l<=t||p>x)break;if(g.has(y)||g.has(b))continue;let w=u(y),E=u(b),v=0;for(let S of w)E.has(S)&&v++;if(!(v!==2||h(y,b,_)||h(b,y,_))){i[y]=_;for(let S=0;S<10;S++)n[y][S]+=n[b][S];for(let S of s[b]){let P=e[S];if(P.includes(y)){for(let R of P)s[R]?.delete(S);e[S]=null,l--}else P[P.indexOf(b)]=y,s[y].add(S)}s[b]=new Set;for(let S of w)g.add(S);for(let S of E)g.add(S);g.add(y),p++}}if(!p)break}return e.filter(Boolean)}var zt=class extends zn{constructor(){super(),this.bones=[{name:"root",parent:-1,at:$e(0,0,0)}],this.cur=0,this.a={p:[],n:[],c:[],s:[],i:[],w:[]},this.f={p:[],n:[],c:[],k:[],i:[],w:[]}}bone(e,t,n,s,r){return this.bones.push({name:e,parent:this.idx(t),at:$e(n,s,r).applyMatrix4(this.top)}),this.cur=this.bones.length-1,this}idx(e){let t=this.bones.findIndex(n=>n.name===e);if(t<0)throw new Error("no part "+e);return t}on(e){return this.cur=this.idx(e),this}vert(e,t,n,s,r,a){let o=this.a;o.p.push(e.x,e.y,e.z),o.n.push(t.x,t.y,t.z),o.c.push(n.r,n.g,n.b),o.s.push(...s),o.i.push(...r??[this.cur,0,0,0]),o.w.push(...a??[1,0,0,0])}emit(e,t){let n=this.top,s=new Ke().getNormalMatrix(n),r=eb[e],a=new ve,o=$e();for(let[l,c,h,u,f]of t){let d=[l,c,h].map(m=>m.clone().applyMatrix4(n));o.subVectors(d[1],d[0]).cross($e().subVectors(d[2],d[0])),!(o.lengthSq()<1e-12)&&(o.normalize(),a.set(u),d.forEach((m,g)=>this.vert(m,f?f[g].clone().applyMatrix3(s).normalize():o,a,r)))}return this}loft(e,t,n,s={}){let r=n.map(g=>g.map(p=>$e(...p))),a=r[0].length,o=[],l=r.map(g=>g.reduce((p,x)=>p.add(x),$e()).divideScalar(a)),c=g=>Array.isArray(t)?t[Math.min(g,t.length-1)]:t;for(let g=0;g+1<r.length;g++)for(let p=0;p<a;p++){let x=(p+1)%a,y=[r[g][p],r[g][x],r[g+1][x],r[g+1][p]],b=s.smooth?[[g,p],[g,x],[g+1,x],[g+1,p]].map(([w,E])=>r[w][E].clone().sub(l[w]).normalize()):null,_=c(g);o.push([y[0],y[1],y[2],_,b&&[b[0],b[1],b[2]]],[y[0],y[2],y[3],_,b&&[b[0],b[2],b[3]]])}let h=(g,p,x)=>{let y=r[g],b=$e().subVectors(y[1],y[0]).normalize(),_=$e();for(let v=0;v<a;v++)_.add($e().crossVectors($e().subVectors(y[v],l[g]),$e().subVectors(y[(v+1)%a],l[g])));_.normalize();let w=$e().crossVectors(_,b),E=y.map(v=>new Ve(v.clone().sub(l[g]).dot(b),v.clone().sub(l[g]).dot(w)));for(let[v,S,P]of pa.triangulateShape(E,[]))o.push(x?[y[v],y[P],y[S],p]:[y[v],y[S],y[P],p])},u=o.length;h(r.length-1,s.cap||"#000",!1);let f=o.length;h(0,s.base||"#000",!0);let d=0;for(let[g,p,x]of o)d+=g.dot($e().crossVectors(p,x));if(d<0)for(let g of o)[g[1],g[2]]=[g[2],g[1]],g[4]&&([g[4][1],g[4][2]]=[g[4][2],g[4][1]]);let m=o.filter((g,p)=>p<u||(p<f?s.cap!==!1:!!s.base));for(let g=u;g<o.length;g++)g<f&&!s.cap&&(o[g][3]=c(99));return this.emit(e,m)}plan(e,t,n,s,r){return this.loft(e,t,s.map(([a,o,l=0])=>Pm(n,o).map(([c,h])=>[c,a,h+l])),r)}side(e,t,n,s,r,a=0,o={}){let l=a?[[s,a],[s+a,0],[r-a,0],[r,a]]:[[s,0],[r,0]];return this.loft(e,t,l.map(([c,h])=>Pm(n,h).map(([u,f])=>[c,f,u])),{base:Array.isArray(t)?t[0]:t,...o})}cbox(e,t,n,s,r,a,o,l,c=.05,h={}){return this.plan(e,t,Vt(n-a/2,n+a/2,r-l/2,r+l/2,h.cut),c?[[s,0],[s+o-c,0],[s+o,c]]:[[s,0],[s+o,0]],h)}lathe(e,t,n,s,r={}){let a=(l,c,h)=>{let u=(h+(r.off??0))/s*Math.PI*2;return $e(Math.cos(u)*l,c,Math.sin(u)*l)},o=[];for(let l=0;l+1<n.length;l++){let[c,h]=n[l],[u,f]=n[l+1],d=Array.isArray(t)?t[Math.min(l,t.length-1)]:t,m=c-u,g=f-h;for(let p=0;p<s;p++){let x=a(c,h,p),y=a(c,h,p+1),b=a(u,f,p+1),_=a(u,f,p),w=a(g,m,p),E=a(g,m,p+1),v=r.flat?null:1;u>1e-4?o.push([x,b,y,d,v&&[w,E,E]],[x,_,b,d,v&&[w,w,E]]):o.push([x,_,y,d,v&&[w,w,E]]),c<1e-4&&o.splice(-2,2,[x,_,b,d,v&&[w,w,E]])}}return this.emit(e,o)}tube(e,t,n,s,r,a=r,o=6,l=!1,c){let h=$e(...n),u=$e(...s).sub(h),f=u.length(),d=new tn().setFromUnitVectors($e(0,1,0),u.normalize());return this.stack.push(this.top.clone().multiply(new Xe().compose(h,d,$e(1,1,1)))),this.lathe(e,c?[t,c]:t,l?[[r,0],[a,f],[0,f]]:[[r,0],[a,f]],o),this.pop()}sculpt(e,{cell:t,tris:n=1e9,k:s=.15,cut:r=[],ck:a=.1,lump:o=0,lumpF:l=3,paint:c,soft:h=.12}){let u=e.map(([z,j,Q,xe,Ne,$={}])=>({bone:this.idx(z),a:$e(...j),d:$e(...Q).sub($e(...j)),ra:xe,rb:Ne,k:$.k??s,sq:$.sq})),f=r.map(([z,j,Q,xe])=>({a:$e(...z),d:$e(...j).sub($e(...z)),ra:Q,rb:xe})),d=$e(),m=(z,j)=>{d.copy(j).sub(z.a),z.sq&&(d.x/=z.sq[0],d.y/=z.sq[1],d.z/=z.sq[2]);let Q=z.d.lengthSq(),xe=Q?Za(d.dot(z.d)/Q):0,Ne=d.x-z.d.x*xe,$=d.y-z.d.y*xe,pe=d.z-z.d.z*xe;return(Math.sqrt(Ne*Ne+$*$+pe*pe)-Ka(z.ra,z.rb,xe))*(z.sq?Math.min(...z.sq):1)},g=(z,j,Q)=>{let xe=Math.max(Q-Math.abs(z-j),0)/Q;return Math.min(z,j)-xe*xe*Q*.25},p=z=>{let j=1e9;for(let Q of f)j=g(j,m(Q,z),a);return j},x=z=>{let j=1e9;for(let Q of u)j=g(j,m(Q,z),Q.k);return o&&(j+=o*Math.sin(z.x*l+1)*Math.sin(z.y*l*1.1+2)*Math.sin(z.z*l*.9)),f.length&&(j=-g(-j,p(z),a)),j},y=$e(1e9,1e9,1e9),b=$e(-1e9,-1e9,-1e9);for(let z of u)for(let[j,Q]of[[z.a,z.ra],[z.a.clone().add(z.sq?z.d.clone().multiply($e(...z.sq)):z.d),z.rb]]){let xe=Q*Math.max(1,...z.sq??[1])+t*1.5;y.min(j.clone().addScalar(-xe)),b.max(j.clone().addScalar(xe))}let _=$e().subVectors(b,y).divideScalar(t).ceil(),[w,E,v]=[_.x+1,_.y+1,_.z+1],S=new Float32Array(w*E*v),P=(z,j,Q)=>(Q*E+j)*w+z,R=$e();for(let z=0;z<v;z++)for(let j=0;j<E;j++)for(let Q=0;Q<w;Q++)S[P(Q,j,z)]=x(R.set(y.x+Q*t,y.y+j*t,y.z+z*t));let N=z=>{let j=t*.3,Q=$e();for(let xe of["x","y","z"]){let Ne=z[xe];z[xe]=Ne+j;let $=x(z);z[xe]=Ne-j,Q[xe]=$-x(z),z[xe]=Ne}return Q.normalize()},I=new Map,H=[],D=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],G=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],X=(z,j,Q)=>{let xe=P(z,j,Q);if(I.has(xe))return I.get(xe);let Ne=$e(),$=0;for(let[pe,be]of G){let fe=D[pe],Ue=D[be],Se=S[P(z+fe[0],j+fe[1],Q+fe[2])],Oe=S[P(z+Ue[0],j+Ue[1],Q+Ue[2])];if(Se<0==Oe<0)continue;let Le=Se/(Se-Oe);Ne.x+=Ka(fe[0],Ue[0],Le),Ne.y+=Ka(fe[1],Ue[1],Le),Ne.z+=Ka(fe[2],Ue[2],Le),$++}return Ne.divideScalar($),H.push($e(y.x+(z+Ne.x)*t,y.y+(j+Ne.y)*t,y.z+(Q+Ne.z)*t)),I.set(xe,H.length-1),H.length-1},V=z=>{let j=N(z);z.addScaledVector(j,-Za(x(z),-t*.5,t*.5)),j=N(z);let Q=0;for(let Le of[1,2.2,4])Q+=Za(1-x(R.copy(z).addScaledVector(j,Le*t))/(Le*t))/Le;let xe=Za(1-Q*.62,.12)*Ka(.45,1,Za(j.y*.5+.62)),Ne=new Map,$=1e9,pe=u.map(Le=>[Le.bone,m(Le,z)]);for(let[,Le]of pe)$=Math.min($,Le);for(let[Le,Ye]of pe)Ne.set(Le,Math.max(Ne.get(Le)??0,Math.exp(-(Ye-$)/h)));let be=[...Ne].sort((Le,Ye)=>Ye[1]-Le[1]).slice(0,4),fe=be.reduce((Le,Ye)=>Le+Ye[1],0);for(;be.length<4;)be.push([0,0]);let[Ue,Se]=c(z,j,this.bones[be[0][0]].name,f.length?p(z):1e9),Oe=new ve(Ue).multiplyScalar(Se[3]>.5?1:xe);return{P:z,N:j,C:Oe,s:Se,bi:be.map(Le=>Le[0]),bw:be.map(Le=>Le[1]/fe)}},ce=this.top,C=new Ke().getNormalMatrix(ce),L=z=>{this.vert(z.P.clone().applyMatrix4(ce),z.N.clone().applyMatrix3(C).normalize(),z.C,z.s,z.bi,z.bw)},O=[],J=(z,j,Q)=>O.push([z,j,Q]),le=(z,j,Q,xe,Ne)=>{z&&([Q,Ne]=[Ne,Q]);let $=(pe,be)=>H[pe].distanceToSquared(H[be]);$(j,xe)<$(Q,Ne)?(J(j,Q,xe),J(j,xe,Ne)):(J(j,Q,Ne),J(Q,xe,Ne))};for(let z=1;z<v-1;z++)for(let j=1;j<E-1;j++)for(let Q=1;Q<w-1;Q++){let xe=S[P(Q,j,z)]<0;S[P(Q+1,j,z)]<0!==xe&&le(!xe,X(Q,j-1,z-1),X(Q,j,z-1),X(Q,j,z),X(Q,j-1,z)),S[P(Q,j+1,z)]<0!==xe&&le(xe,X(Q-1,j,z-1),X(Q,j,z-1),X(Q,j,z),X(Q-1,j,z)),S[P(Q,j,z+1)]<0!==xe&&le(!xe,X(Q-1,j-1,z),X(Q,j-1,z),X(Q,j,z),X(Q-1,j,z))}O=nb(H,O,n);let q=new Map,ue=z=>(q.has(z)||q.set(z,V(H[z].clone())),q.get(z));for(let z of O)for(let j of z)L(ue(j));return this.sculpted=this.a.p.length/3,this}fxTri(e,t,n,s,r){let a=this.top,o=Array.isArray(s)?{r:s[0],g:s[0],b:s[0]}:s;e.forEach((l,c)=>{let h=$e(...l).applyMatrix4(a),u=this.f;u.p.push(h.x,h.y,h.z);let f=r?r[c]:[0,1,0];u.n.push(...f),u.c.push(o.r,o.g,o.b),u.k.push(...t[c],n),u.i.push(this.cur,0,0,0),u.w.push(1,0,0,0)})}decal(e,t,n,s,r,a,o,l){let c=e===0?[n]:new ve(t).multiplyScalar(n),h=[[-1,-1],[-1,1],[1,1],[1,-1]],u=f=>[s+h[f][0]*o,r,a+h[f][1]*l];for(let f of[[0,1,2],[0,2,3]])this.fxTri(f.map(u),f.map(d=>h[d]),e,c);return this}halo(e,t,n,s,r,a,o=0){let l=new ve(e).multiplyScalar(t),c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(()=>[n,s,r]),h.map(u=>c[u]),5+o*20,l,h.map(()=>[a,0,0]));return this}shadow(e,t,n,s,r=.62,a=.045){return this.decal(0,null,r,e,a,t,n,s)}pool(e,t,n,s,r,a,o=.06){return this.decal(1,e,t,n,o,s,r,a)}throwLight(e,t,n,s,r,a,o=.065){let l=new ve(e).multiplyScalar(t),c=[[-1,0],[-1,1],[1,1],[1,0]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(u=>[n+c[u][0]*r,o,s+c[u][1]*a]),h.map(u=>c[u]),3,l);return this}shaft(e,t,n,s,r,a,o=14){let l=$e(...n),c=$e(...s).sub(l),h=c.length(),u=new tn().setFromUnitVectors($e(0,0,1),c.normalize()),f=new ve(e).multiplyScalar(t),d=(g,p)=>{let x=g/o*Math.PI*2,y=p?a:r;return $e(Math.cos(x)*y,Math.sin(x)*y,p*h).applyQuaternion(u).add(l).toArray()},m=g=>{let p=g/o*Math.PI*2;return $e(Math.cos(p),Math.sin(p),0).applyQuaternion(u).toArray()};for(let g=0;g<o;g++)this.fxTri([d(g,0),d(g+1,0),d(g+1,1)],[[0,0],[0,0],[0,1]],2,f,[m(g),m(g+1),m(g+1)]),this.fxTri([d(g,0),d(g+1,1),d(g,1)],[[0,0],[0,1],[0,1]],2,f,[m(g),m(g+1),m(g)]);return this}scaled(e,t,n,s,r,a,o,l=0,c=0,h=0){return this.stack.push(this.top.clone().multiply(new Xe().compose($e(e,t,n),new tn().setFromEuler(new mn(c,l,h,"YXZ")),$e(s,r,a)))),o(this),this.pop()}occlude(e=.2,t=.75){let n=this.a.p,s=this.a.n,r=this.a.c,a=new Set,o=(m,g,p)=>Math.floor(m/e)*73856093^Math.floor(g/e)*19349663^Math.floor(p/e)*83492791,l=$e(),c=$e(),h=$e();for(let m=0;m<n.length;m+=9){l.fromArray(n,m),c.fromArray(n,m+3).sub(l),h.fromArray(n,m+6).sub(l);let g=Math.min(60,Math.ceil(Math.max(c.length(),h.length(),c.distanceTo(h))/e*1.3)+1);for(let p=0;p<=g;p++)for(let x=0;x<=g-p;x++){let y=p/g,b=x/g;a.add(o(l.x+c.x*y+h.x*b,l.y+c.y*y+h.y*b,l.z+c.z*y+h.z*b))}}let u=Array.from({length:22},(m,g)=>{let p=1-(g+.5)/11,x=Math.sqrt(1-p*p),y=g*2.39996;return $e(Math.cos(y)*x,p,Math.sin(y)*x)}),f=new Map,d=$e();for(let m=this.sculpted?this.sculpted*3:0;m<n.length;m+=3){let g=[n[m],n[m+1],n[m+2],s[m],s[m+1],s[m+2]].map(x=>Math.round(x*50)).join(),p=f.get(g);if(p===void 0){d.fromArray(s,m),l.fromArray(n,m).addScaledVector(d,e*1.45);let x=0,y=0;for(let b of u){let _=b.dot(d);if(!(_<.1)){y+=_;for(let w=0;w<5;w++){let E=e*1.2*w,v=l.y+b.y*E;if(v<0){x+=_*.5;break}if(a.has(o(l.x+b.x*E,v,l.z+b.z*E))){x+=_*(1-w*.16);break}}}}p=1-t*x/y,f.set(g,p)}this.a.s[m/3*4+3]<.01&&(r[m]*=p,r[m+1]*=p,r[m+2]*=p)}return this}done(e="hard",{rest:t={},at:n={}}={}){let s=new Et,r=(c,h,u)=>s.setAttribute(c,new rt(h,u)),a=this.a;r("position",a.p,3),r("normal",a.n,3),r("color",a.c,3),r("aS",a.s,4),s.setAttribute("skinIndex",new or(a.i,4)),r("skinWeight",a.w,4),s.computeBoundingSphere();let o=e==="hard"?this.bones.length:0;if(o){let c=s.attributes.skinIndex.array;for(let h=3;h<c.length;h+=4)c[h]=o;for(let h=3;h<this.f.i.length;h+=4)this.f.i[h]=o}let l=null;if(this.f.p.length){l=new Et;let c=this.f;for(let[h,u,f]of[["position",c.p,3],["normal",c.n,3],["color",c.c,3],["aF",c.k,3],["skinWeight",c.w,4]])l.setAttribute(h,new rt(u,f));l.setAttribute("skinIndex",new or(c.i,4)),l.computeBoundingSphere()}return{g:s,fg:l,mat:e,rest:t,at:n,par:o,bones:this.bones,inv:this.bones.map(c=>new Xe().makeTranslation(-c.at.x,-c.at.y,-c.at.z)),tris:a.p.length/9,fxTris:this.f.p.length/9}}};var Tc={value:0},Im="vec4 par=vec4(0.,0.,1.,0.);if(skinIndex.w>.5){int pj=int(skinIndex.w+.5)*4,pw=textureSize(boneTexture,0).x;par=texelFetch(boneTexture,ivec2(pj%pw,pj/pw),0);}";function Ec(i,e,t,n){let s=new Ri({vertexColors:!0,roughness:1,metalness:1}),r={value:new ve(t)};return s.onBeforeCompile=(a,o)=>{i.onBeforeCompile(a,o),a.uniforms.uT=Tc,a.uniforms.uGlow=r,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS;varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;`).replace("vWP=(modelMatrix*wq).xyz;vWN=wn;","").replace("#include <skinning_vertex>",`#include <skinning_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*objectNormal;vOP=position;vS=aS;{`+Im+"vPar=par;}");let l=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;uniform float uT;uniform vec3 uGlow;`);for(let[c,h]of Object.entries(e))l=l.replace(new RegExp(`#include <${c}>[^#]*`),`#include <${c}>
${h}
`);a.fragmentShader=l},s.customProgramCacheKey=()=>n,s.userData.glow=r.value,s}var Dm="float rimF=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);",ib={color_fragment:"float gA=vS.w*vPar.z;float nA=fbm(vOP*2.2+3.),nB=fbm(vOP*.7+7.);diffuseColor.rgb*=mix(1.,mix(.62,1.22,nA)*mix(.8,1.15,nB),step(gA,.01));float rainS=smoothstep(.45,.62,fbm(vec3(vOP.x*3.4,vOP.y*.35,vOP.z*3.4)))*(1.-abs(normalize(vWN).y));diffuseColor.rgb*=1.-.35*rainS;float chA=smoothstep(.1,.5,vPar.x*1.3-nA*.9+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.012,.011)*(.4+1.4*nA),chA);",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.6+.75*fbm(vOP*1.3)),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:Dm+"if(gA>.01){totalEmissiveRadiance+=diffuseColor.rgb*gA;diffuseColor.rgb*=.1;}else totalEmissiveRadiance+=diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z*.8*(1.-.7*chA);if(vPar.y>.01)totalEmissiveRadiance+=vec3(1.1,.23,.03)*vPar.y*vPar.y*chA*(1.-smoothstep(0.,.013,abs(fbm(vOP*1.9+5.)-.5)))*smoothstep(.42,.62,fbm(vOP*1.1+vec3(0.,uT*.3,uT*.2)));if(vPar.w>.01)totalEmissiveRadiance+=vPar.w*(diffuseColor.rgb*2.2+vec3(1.,.82,.55)*(.12+.8*rimF));"},sb={color_fragment:"float nA=fbm(vOP*1.7),nB=fbm(vOP*5.);diffuseColor.rgb*=mix(.55,1.3,nA)*mix(.75,1.2,nB);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.045,.04),smoothstep(.54,.68,fbm(vOP*1.5+9.))*BLO);float gA=smoothstep(.42,.58,vS.w+(nB-.5)*.55);float vein=(1.-smoothstep(.0,.035,abs(fbm(vOP*2.1+5.)-.5)))*smoothstep(.06,.4,vS.w);",normal_fragment_maps:"if(vS.y<.01){vec3 q=vOP*BF,e=vec3(.12,0.,0.);float h0=fbm(q);vec3 gB=vec3(fbm(q+e.xyy),fbm(q+e.yxy),fbm(q+e.yyx))-h0;gB=(viewMatrix*vec4(gB,0.)).xyz;normal=normalize(normal-(gB-normal*dot(gB,normal))*BA*smoothstep(1.,.4,vS.w));}",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.55+.8*nB),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:Dm+"float heat=fbm(vOP*HF+vec3(0.,-uT*.9,uT*.2));vec3 gl=mix(uGlow*.35,uGlow*1.15+vec3(.25)*uGlow.g,smoothstep(.3,.62,heat+(vS.w-.86)*COOL));float face=mix(1.,pow(clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.6)*1.1+.08,MEM);face*=mix(1.,.3+.7*smoothstep(.015,.09,abs(fbm(vOP*4.5+2.)-.5)),MEM);totalEmissiveRadiance+=gl*GAIN*face*max(gA,vein*.7)+(diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z)*(1.-gA);diffuseColor.rgb*=1.-.85*gA;"},Du=(i,e,t,n="0.",s="1.3",r="0.",a=".45")=>Object.fromEntries(Object.entries(sb).map(([o,l])=>[o,l.replaceAll("GAIN",i).replaceAll("BF",e).replaceAll("BA",t).replaceAll("MEM",n).replaceAll("HF",s).replaceAll("BLO",r).replaceAll("COOL",a)])),Lu={hard:Ec(xn.uMetal,ib,"#ffffff","kit-hard"),brute:Ec(xn.uMetal,Du("0.","3.","3.","0.","1.3",".55"),"#000000","kit-flesh0"),spitter:Ec(xn.uMetal,Du(".8","5.","2.","1.","4."),ne.acidCore,"kit-flesh1"),boss:Ec(xn.uMetal,Du("1.75","1.1","4.","0.",".8","0.","1.5"),ne.furnace,"kit-flesh2")},Ac=new mt({transparent:!0,depthWrite:!1,side:Lt,blending:Ii,blendSrc:hi,blendDst:Di,uniforms:{tN3:{value:Is},uT:Tc},vertexShader:`attribute vec3 aF;varying vec3 vF,vC,vN,vV,vWP;
    #include <common>
    #include <skinning_pars_vertex>
    void main(){vec3 transformed=position,objectNormal=normal;
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    vWP=(modelMatrix*vec4(transformed,1.)).xyz;vec4 q=viewMatrix*vec4(vWP,1.);vF=aF;${Im}if(aF.z<1.5||(aF.z>2.5&&aF.z<3.5)||aF.z>5.6)q.xyz*=1.-.4/max(length(q.xyz),1.);
    if(aF.z>4.99&&aF.z<5.5){float sz=length(objectNormal);if(sz>.001)sz=max(sz,-q.z*(aF.z-5.)*.1/projectionMatrix[1][1]);q.xyz*=1.-.6/max(length(q.xyz),1.);q.xy+=aF.xy*sz;}vC=color;if(aF.z>.5)vC*=par.z;vN=normalMatrix*objectNormal;vV=-q.xyz;gl_Position=par.z<.04&&aF.z>.5?vec4(2.,2.,2.,1.):projectionMatrix*q;}`,vertexColors:!0,fragmentShader:`varying vec3 vF,vC,vN,vV,vWP;uniform float uT;${cs}
    void main(){vec2 q=vF.xy;float k=vF.z;
      if(k<.5){vec2 a=max(abs(q)-.45,0.)/.55;float s=max(1.-dot(a,a),0.);gl_FragColor=vec4(0.,0.,0.,s*s*vC.r);return;}
      float wetN=mix(.55,1.25,1.-smoothstep(.36,.6,fbm(vWP*vec3(.33,1.,.33)+20.)))*(.75+.5*vn(vWP*5.));
      if(k<1.5){float r=max(1.-dot(q,q),0.);gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;}
      if(k<2.5){float e=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;}
      if(k<3.5){float w=mix(.16,1.,q.y),r=q.x/w;float f=max(1.-r*r,0.);gl_FragColor=vec4(vC*f*f*smoothstep(0.,.14,q.y)*pow(max(1.-q.y,0.),1.5)*wetN,0.);return;}
      if(k<4.5){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x);float s=.5+.5*sin(a*5.+uT*21.);gl_FragColor=vec4(vC*(.5+.5*s)*smoothstep(.12,.7,r),(.10+.16*s)*smoothstep(.1,.3,r));return;}
      if(k<5.5){float r=length(q);if(r>1.)discard;gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;}
      gl_FragColor=vec4(vC*wetN,0.);}`});function ni(i){let e=new Qt,t={},n=i.bones.map(l=>{let c=new cr;return c.name=l.name,c.position.copy(l.at),l.parent>=0&&c.position.sub(i.bones[l.parent].at),t[l.name]=c,c});i.bones.forEach((l,c)=>(l.parent>=0?n[l.parent]:e).add(n[c]));for(let[l,c]of Object.entries(i.rest))t[l].rotation.set(...c,"YXZ");let s=new hr(i.par?[...n,null]:n,i.par?[...i.inv,new Xe]:i.inv),r=new Xe,a=(l,c)=>{let h=new ra(l,c);return h.bind(s,r),h.boundingSphere=l.boundingSphere.clone(),h.boundingSphere.radius*=1.35,e.add(h),h};if(i.par){let l=e.userData.par=new Float32Array([0,0,1,0]);s.update=function(){hr.prototype.update.call(this),this.boneMatrices.set(l,i.par*16)}}let o=a(i.g,Lu[i.mat]);if(o.castShadow=o.receiveShadow=!0,i.fg){let l=a(i.fg,Ac);l.layers.set(1),l.renderOrder=2,e.userData.fx=l}return n.forEach(l=>{l.userData.p0=l.position.clone(),l.userData.r0=l.rotation.clone()}),Object.assign(e.userData,{parts:t,body:o,at:i.at,tris:i.tris,fxTris:i.fxTris}),e}var Ja=[-1,1],Cc=Math.PI;function Nu(i,{team:e}){let t=new zt;t.shadow(0,0,3.1,4.3,.8),t.throwLight(i.lamp,i.lampThrow,-1.55,3.3,2.6,9),t.throwLight(i.lamp,i.lampThrow,1.55,3.3,2.6,9),t.pool(i.tail,i.tailPool,0,-4.1,2.6,1.3);for(let a of Ja){t.side("rubber",ne.rubber,[[-3.15,.5],[-2.8,.08],[2.45,.08],[3.25,.62],[3.3,.95],[2.95,1.2],[-3.05,1.2],[-3.3,.9]],Math.min(a*1.3,a*2.06),Math.max(a*1.3,a*2.06),.05);for(let o of[2.7,-2.68]){t.bone("link"+(o>0?"F":"R")+(a<0?"L":"R"),"root",a*1.68,.7,o);for(let l=0;l<7;l++)t.push(a*1.68,.7,o,0,l/7*Cc*2).cbox("dark",i.steel,0,.53,0,.8,.13,.2,0).pop()}t.on("root")}t.bone("hull","root",0,.55,0);for(let a of Ja)[[-2.42,1.5],[-.86,1.5],[.7,1.5],[2.22,1.42]].forEach(([o,l],c)=>{let h=a<0&&c===2;t.push(a*2.2,h?.5:.42,o,0,h?.05:0,a*(h?.2:.07)).plan("paint",c%2?i.hullDark:i.hull,Vt(-.05,.05,-l/2,l/2),[[0,0],[.8*i.skirt,0],[.86*i.skirt,.02]]).pop()}),t.plan("paint",i.hullDark,[[a*1.25,-2.95],[a*2.2,-2.95],[a*2.2,2.4],[a*1.98,2.86],[a*1.25,2.86]],[[1.18,0],[1.27,0],[1.3,.04]]),t.cbox("dark",i.metal,a*1.68,1.28,2.62,.46,.3,.4,.06),t.cbox("glow",i.lamp,a*1.68,1.36,2.83,.3,.15,.04,0),t.halo(i.lamp,i.lampHalo,a*1.68,1.43,2.94,.5,.003),t.cbox("glow",i.tail,a*1.85,1.3,-2.94,.26,.1,.05,0),t.cbox("paint",i.hullDark,a*1.8,1.28,-2.1,.62,.3,1.35,.05);t.side("paint",[i.deep,i.hull,i.deep],[[-3.05,.45],[2.5,.45],[3.42,.98],[3.3,1.16],[1.75,1.62],[-2.7,1.62],[-3.25,1.35]],-1.32,1.32,.1),t.cbox("paint",i.hull,1.86,1.28,.55,.5,.22,1.5,.04);for(let a=-2;a<=2;a++)t.push(a*.37,1.42,2.42,0,.285).cbox("dark",i.metal,0,0,0,.3,.12,.42,.03).pop();for(let a of Ja)t.push(a*.92,1.06,3.38,0,1.2).cbox("dark",i.steel,0,-.05,0,.14,.16,.22,0).pop();t.push(-.72,1.62,1.28).lathe("paint",[i.deep,i.hullDark],[[.34,0],[.34,.08],[0,.1]],9).pop(),t.cbox("dark",ne.pitch,.62,1.6,1.25,.95,.03,.62,0);for(let a=0;a<4;a++)t.push(.62,1.63,1.02+a*.155,0,-.5).cbox("dark",i.steel,0,0,0,.9,.02,.09,0).pop();t.tube("dark",i.metal,[-1.5,1.34,2.5],[-1.62,1.34,-1.4],.045,.045,4),t.cbox("dark",ne.pitch,0,1.45,-3.02,1.9,.16,.3,0);let n=-.85;t.bone("turret","hull",0,1.62,n),t.push(0,1.62-1.62*i.turret,n,0,0,0,i.turret),t.push(0,1.58,0).lathe("dark",ne.pitch,[[1.35,0],[1.35,.16]],14).pop();let s=[[-.72,1.72],[-1.52,.62],[-1.6,-1.15],[-1.12,-1.85],[1.12,-1.85],[1.6,-1.15],[1.52,.62],[.72,1.72]];t.plan("paint",[i.hullDark,i.hull,i.hull],s,[[1.7,.3],[1.98,0],[2.38,.22],[2.44,.3]],{cap:i.hull});let r=[[-.98,.82],[-1.2,.4],[-1.22,-1],[-.82,-1.5],[.82,-1.5],[1.22,-1],[1.2,.4],[.98,.82]].map(Ls(i.teamArea,0,-.34));t.plan("paint",e,r,[[2.43,0],[2.49,.03]]),t.plan("paint",i.hullDark,[[-.8,.72],[.8,.72],[.5,1.3],[-.5,1.3]],[[2.42,0],[2.56,.05]]),t.push(-.5,2.44,-1).lathe("dark",[i.metal,i.hullDark,i.deep],[[.36,0],[.34,.18],[.25,.24],[0,.24]],9).pop(),t.cbox("paint",i.hullDark,0,2.46,-.12,2.1,.05,.1,0),t.cbox("dark",i.metal,1.16,2.2,.42,.36,.42,.5,.05),t.push(1.16,2.6,.5,0,Cc/2+.1).lathe("dark",[i.metal,i.steel],[[.13,-.2],[.17,.1],[.14,.13]],7).pop(),t.push(1.16,2.6,.5,0,Cc/2+.1).lathe("glow",i.lamp,[[.14,.11],[0,.12]],7).pop();for(let a of Ja)t.push(a*1.55,2,.35,-a*.55,0,0).cbox("dark",i.metal,0,0,0,.2,.26,.5,.04).pop();t.cbox("dark",i.deep,0,1.92,-2.12,2,.34,.5,.04),t.tube("cloth",i.cloth,[-.92,2.36,-2.1],[.5,2.36,-2.1],.2,.2,7),t.cbox("cloth",i.hullDark,.8,2.24,-2.12,.4,.26,.42,.06),t.tube("dark",i.metal,[-1.2,2.35,-1.55],[-1.36,4.3,-2.1],.022,.01,3),t.bone("gun","turret",0,2.04,1.1),t.cbox("dark",i.metal,0,1.76,1.55,1.66,.56,.62,.1);for(let a of Ja)t.bone(a<0?"barrelL":"barrelR","gun",a*.45,2.05,1.7),t.push(a*.45,2.05,1.75,0,Cc/2).lathe("metal",[i.hull,i.hull,i.steel,i.steel,i.steel,i.metal,i.steel,ne.pitch],[[.25,0],[.23,1.45],[.15,1.5],[.13,4.1],[.23,4.14],[.23,4.75],[.17,4.8],[0,4.7]].map(([o,l])=>[o*i.gunThick,l*i.gunLength]),7).pop();return t.pop(),t.occlude(.2).done("hard",{at:{muzzle:[0,0,4.9*i.gunLength*i.turret]}})}var Oi=[-1,1],Rc=Math.PI;function Uu(i,{team:e}){let t=new zt;t.shadow(0,0,1.9,5,.8),t.throwLight(i.lamp,i.lampThrow,-.8,4.2,2.1,9),t.throwLight(i.lamp,i.lampThrow,.8,4.2,2.1,9),t.pool(i.warn,i.warnPool,0,-4.6,2.6,1.7),t.bone("hull","root",0,.75,0),t.cbox("dark",i.metal,0,.8,-.2,.95,.3,8,.04),t.side("paint",[i.deep,i.hull,i.deep],[[2.25,.82],[4.2,.82],[4.4,1.2],[4.32,1.72],[3.62,2.5],[2.5,2.58],[2.25,2.4]],-1.16,1.16,.1),t.loft("glass",ne.glassDark,[[[-.98,1.8,4.28],[.98,1.8,4.28],[.86,2.43,3.71],[-.86,2.43,3.71]],[[-.98,1.84,4.32],[.98,1.84,4.32],[.86,2.47,3.75],[-.86,2.47,3.75]]]);for(let l of Oi)t.plan("glass",ne.glassDark,[[l*1.1,2.75],[l*1.18,2.75],[l*1.18,3.65],[l*1.1,3.65]],[[1.75,0],[2.3,0]]),t.cbox("dark",i.metal,l*1.34,1.85,3.75,.16,.42,.1,0),t.cbox("glow",i.lamp,l*.82,1.08,4.4,.26,.16,.08,0),t.halo(i.lamp,i.lampHalo,l*.82,1.16,4.52,.5,.003),t.cbox("dark",i.metal,l*1,.62,4.3,.42,.28,.42,.05);t.cbox("dark",i.metal,0,.7,4.42,2.2,.3,.2,.05),t.plan("paint",e,Vt(-.8,.8,2.62,3.42,.1).map(Ls(i.teamArea,0,3.02)),[[2.52,0],[2.6,.03]]),t.cbox("dark",i.deep,0,2.5,2.44,1.5,.14,.16,.03),t.cbox("dark",i.deep,0,1.08,.55,1.9,.14,3.1,.03),t.push(-.32,1.22,.95).lathe("rubber",[ne.rubber,ne.rubber,i.steel],[[.6,0],[.6,.24],[.4,.33],[0,.24]],11).pop();for(let l of Oi)t.tube("dark",i.metal,[l*.98,1.1,1.95],[l*.98,2.75,1.9],.1,.09,6,!0,ne.pitch);t.push(-1,.72,.15,0,Rc/2).lathe("metal",[i.hullDark,i.metal],[[.32,0],[.32,1.7],[0,1.72]],9).pop(),t.push(-1,.72,.15,0,Rc/2).lathe("metal",i.metal,[[0,0],[.32,0]],9).pop(),t.cbox("paint",i.hullDark,1,.72,1,.52,.62,1.6,.05),t.cbox("cloth",i.cloth,.72,1.22,-.3,.55,.34,.8,.07),t.cbox("paint",i.hull,.78,1.22,1.25,.55,.3,.6,.05);for(let l of Oi)t.plan("paint",i.hullDark,[[l*.72,-3.75],[l*1.36,-3.55],[l*1.36,-.85],[l*.72,-.65]],[[1.3,0],[1.38,0],[1.42,.04]]),t.cbox("glow",i.tail,l*1.08,1.12,-4.12,.2,.1,.05,0),t.push(l*1.05,.3,-4,0,0,l*.12).cbox("dark",i.steel,0,0,0,.16,1,.18,0).pop(),t.cbox("dark",i.metal,l*1.12,.2,-4,.4,.1,.4,.03);t.push(0,1.05,-2.3).lathe("dark",[ne.pitch,i.metal],[[.95,0],[.95,.22],[.7,.3]],12).pop(),[3.05,-1.45,-2.95].forEach((l,c)=>Oi.forEach(h=>{t.bone("wheel"+c+(h<0?"L":"R"),"root",h*1,.63,l);let u=h*(c?.82:.95);t.push(u,.63,l,0,0,-h*Rc/2).lathe("rubber",[ne.rubber,ne.rubber,i.metal],[[.63,0],[.63,.34],[.46,.42],[0,.34]],10).cbox("dark",i.steel,0,.34,0,.16,.07,.8,0).pop()})),t.bone("launcher","hull",0,1.35,-2.3),t.cbox("dark",i.deep,0,1.32,-2.75,1.5,.5,1.5,.08);for(let l of Oi)t.side("dark",i.metal,[[-3.75,1.4],[-2.2,1.4],[-2.9,2.3],[-3.6,2.3]],Math.min(l*.8,l*.98),Math.max(l*.8,l*.98));for(let l of Oi)t.tube("metal",i.steel,[l*.55,1.75,-2.25],[l*.55,3,-1.35],.09,.07,5);t.bone("box","launcher",0,1.8,-3.3),t.push(0,1.8-1.8*i.box,-3.3+3.3*i.box,0,0,0,i.box);let n=-4.05,s=-.35,r=1.32,a=1.55;t.side("paint",i.hullDark,[[n,a],[s-.1,a],[s-.1,a+1.42],[n,a+1.42]],-r,r,.07);for(let l of Oi)t.cbox("paint",i.hull,l*(r+.02),a+.5,-2.6,.1,.4,2.2,.03);t.plan("paint",e,Vt(-1.08,1.08,-3.75,-1.95,.16).map(Ls(i.teamArea,0,-2.85)),[[a+1.39,0],[a+1.45,.03]]);for(let l of Oi)t.cbox("dark",i.metal,l*.98,a+1.4,-1.2,.12,.09,1.1,.02);t.cbox("dark",ne.pitch,0,a+.1,s-.16,2.42,1.22,.1,0),t.cbox("dark",i.metal,0,a-.06,s-.62,2.78,1.56,.2,.05);let o=[];[5,4,5].forEach((l,c)=>{for(let h=0;h<l;h++)o.push([(h-(l-1)/2)*.49,a+.29+c*.42])});for(let[l,c]of o)t.push(l,c,s-.1,0,Rc/2).lathe("dark",[i.steel,ne.pitch],[[.235*i.tube,.1],[.175*i.tube,.13],[0,-.02]],6,{off:.5}).pop();t.cbox("dark",ne.pitch,0,a+.12,n-.06,2.2,1.15,.1,0);for(let l of Oi)t.cbox("dark",i.metal,l*1.05,a+1.4,n+.16,.26,.07,.26,0),t.push(l*1.05,a+1.46,n+.16).lathe("glow",i.warn,[[.1,0],[.09,.13],[0,.17]],6).pop(),t.halo(i.warn,i.warnHalo,l*1.05,a+1.55,n+.16,.45,.003);return t.pop(),t.occlude(.2).done("hard",{rest:{box:[-.5,0,0]},at:{muzzle:[0,.45*i.box,3.1*i.box],breech:[0,.45*i.box,-1.1*i.box]}})}var Lm=[-1,1];var $a=[[-1.05,1.5,1],[1.15,1.35,1],[-2.2,.1,0],[2.3,-.1,0],[-.75,-1.25,0],[1,-1.5,0]];function Fu(i,{team:e}){let t=new zt;return $a.forEach(([n,s],r)=>{let a=r===4,o="m"+r;t.push(n,0,s,0,0,0,i.size),t.bone(o,"root",0,0,0),t.shadow(0,0,.85,.85,.6),t.pool(i.lantern,i.lanternPool,0,-.3,1.7,1.7),t.bone(o+"body",o,0,0,0);for(let l of Lm){let c=l<0?"L":"R";t.bone(o+"thigh"+c,o+"body",l*.13,.9,0),t.loft("cloth",i.deep,[Vt(l*.13-.1,l*.13+.1,-.12,.12),Vt(l*.14-.08,l*.14+.08,-.09,.1)].map((h,u)=>h.map(([f,d])=>[f,u?.46:.96,d])),{cap:!1}),t.bone(o+"shin"+c,o+"thigh"+c,l*.14,.48,0),t.loft("cloth",i.deep,[Vt(l*.14-.08,l*.14+.08,-.09,.09),Vt(l*.15-.06,l*.15+.06,-.07,.07)].map((h,u)=>h.map(([f,d])=>[f,u?.1:.5,d])),{cap:!1}),t.cbox("rubber",ne.pitch,l*.15,0,.05,.15,.13,.32,0)}t.bone(o+"torso",o+"body",0,.92,0),t.loft("cloth",i.hullDark,[Vt(-.19,.19,-.13,.13),Vt(-.24,.24,-.15,.16)].map((l,c)=>l.map(([h,u])=>[h,c?1.2:.86,u])),{cap:!1}),t.plan("cloth",[i.hullDark,e],Vt(-.42*i.cape,.42*i.cape,-.33,.25,.15),[[.98,-.04],[1.53-.25*i.teamBand,.05],[1.53,.21]],{cap:i.hullDark}),t.cbox("cloth",i.cloth,0,.98,-.36,.42,.44,.24,.06),t.push(0,0,.02).lathe("dark",[ne.humanSkin,i.metal,i.hullDark],[[.11,1.5],[.21,1.67],[.19,1.82],[0,1.91]],6).pop(),t.tube("dark",i.metal,[0,1.36,-.4],[0,1.78,-.5],.02,.02,3),t.cbox("glowS",i.lantern,0,1.58,-.56,.13,.17,.13,0),t.cbox("dark",ne.pitch,0,1.75,-.56,.16,.04,.16,0),t.halo(i.lantern,i.lanternHalo,0,1.66,-.56,i.lanternSize,.0045),a&&t.tube("dark",i.steel,[-.18,1.4,-.42],[-.3,3,-.6],.016,.01,3),t.bone(o+"arms",o+"torso",0,1.36,.05);for(let l of Lm){let c=l<0?[-.02,1.22,.62]:[.14,1.18,.3],h=[l*.36,1.1,.2];t.tube("cloth",i.hullDark,[l*.3,1.4,.02],h,.09,.075,4),t.tube("cloth",i.hullDark,h,c,.075,.055,4)}t.cbox("dark",i.metal,.1,1.2,.42,.075,.13,.85,0),t.tube("dark",ne.pitch,[.1,1.28,.8],[.1,1.28,1.3],.03,.025,3),t.pop()}),t.occlude(.13,.8).done("hard",{at:{size:i.size}})}var Nm=[-1,1],ja=Math.PI;function Ou(i,{team:e}){let t=i.ductOut,n=i.duct,s=new zt;s.bone("ground","root",0,0,0),s.shadow(0,0,4.4,2.6,.5),s.pool(i.beam,i.beamPool,0,2.2,4.4,4.4),s.bone("body","root",0,0,0);let r=(a,o,l,c,h=.32)=>{let u=c-l,f=l+u*.5;return[[-o*.55,l,a],[o*.55,l,a],[o,f-u*h*.5,a],[o,f+u*h*.35,a],[o*.5,c,a],[-o*.5,c,a],[-o,f+u*h*.35,a],[-o,f-u*h*.5,a]]};s.loft("paint",[i.hullDark,i.hull,i.hull,i.hullDark,i.hullDark,i.metal],[r(3.15,.16,-.42,-.12),r(2.7,.42,-.62,.12),r(1.5,.66,-.75,.66),r(-.3,.74,-.7,.78),r(-1.7,.5,-.42,.6),r(-2.5,.2,0,.42),r(-6.4,.09,.22,.4)]),s.loft("glass",ne.glassDark,[[[-.24,.12,2.72],[.24,.12,2.72],[.45,.24,2.3],[.33,.72,1.5],[-.33,.72,1.5],[-.45,.24,2.3]],[[-.18,.22,2.6],[.18,.22,2.6],[.36,.36,2.2],[.25,.84,1.42],[-.25,.84,1.42],[-.36,.36,2.2]]]),s.plan("paint",e,[[-.3,.95],[.3,.95],[.36,-.9],[.12,-1.9],[-.12,-1.9],[-.36,-.9]].map(Ls(i.teamArea,0,-.4)),[[.74,0],[.84,.05]]),s.cbox("dark",ne.pitch,0,.83,.55,.36,.1,.5,.02);for(let a of Nm){let o=a*t;s.loft("paint",i.hullDark,[[-.55,.1,-.25,.1],[.55,.1,.55,.1]].map((l,c)=>{let h=c?a*.95:a*.5;return[[h,.05,.8-c*.25],[h,.38,.6-c*.2],[h,.38,-.75+c*.2],[h,.05,-.9+c*.25]]}),{cap:!1}),s.push(o,0,0),s.bone(a<0?"ductL":"ductR","body",0,0,0),s.lathe("paint",[i.hullDark,i.hull,e,i.deep,ne.pitch],[[n-.14,-.34],[n,.02],[n-.05,.36],[n-.27,.46],[n-.36,.3],[n-.3,-.34]],22);for(let l=0;l<3;l++){let c=l*2*ja/3+(a>0?.5:-.5)+ja/2;s.tube("dark",i.metal,[0,-.12,0],[Math.cos(c)*(n-.3),-.12,Math.sin(c)*(n-.3)],.06,.05,4)}s.lathe("dark",[i.metal,i.metal],[[.26,-.3],[.3,.1]],8),s.cbox("glow",a<0?ne.navRed:ne.navWhite,a*(n+.02),.02,0,.1,.14,.24,0),s.halo(a<0?ne.navRed:ne.navWhite,i.navHalo,a*(n+.1),.09,0,.4,.003),s.pop(),s.bone(a<0?"rotorL":"rotorR",a<0?"ductL":"ductR",o,.16,0),s.push(o,.16,0);for(let l=0;l<4;l++){let c=l*ja/2;s.push(0,0,0,c),s.loft("dark",i.metal,[[[.2,.09,-.1],[.2,.13,-.1],[.2,0,.14],[.2,-.04,.14]],[[n-.4,.05,-.17],[n-.4,.08,-.17],[n-.4,0,.16],[n-.4,-.03,.16]]]),s.pop()}s.lathe("dark",[i.steel,e],[[.3,-.02],[.24,.2],[0,.3]],8),s.decal(4,ne.rotorBlur,.1,0,.1,0,n-.32,n-.32),s.pop(),s.on("body"),s.push(a*.1,.3,-6.05,0,0,-a*.75).loft("paint",i.hull,[[[-.03,0,.45],[.03,0,.45],[.03,0,-.4],[-.03,0,-.4]],[[-.03,1.25,-.25],[.03,1.25,-.25],[.03,1.25,-.75],[-.03,1.25,-.75]]]).pop(),s.push(a*.82,-.62,-.55,0,ja/2).lathe("dark",[i.metal,i.hullDark,ne.pitch],[[0,0],[.2,.1],[.22,1.5],[0,1.45]],7).pop()}s.cbox("dark",ne.pitch,0,-.86,1.15,.4,.16,.4,0),s.push(0,-.84,1.15,0,ja).lathe("glow",i.beam,[[.17,0],[.15,.08],[0,.1]],8).pop(),s.bone("gun","body",0,-.62,2.1),s.push(0,-.95,2.1).lathe("dark",[ne.pitch,i.metal,i.metal],[[0,0],[.2,.04],[.26,.2],[.2,.36]],8).pop();for(let a of Nm)s.tube("metal",i.steel,[a*.09,-.8,2.2],[a*.09,-.8,3.9],.055,.045,5,!0,ne.pitch);return s.bone("beam","root",0,-.8,1.15),s.shaft(i.beam,i.beamShaft,[0,-.8,1.15],[0,-1.8,1.15],.14,1,18),s.occlude(.2).done("hard",{at:{muzzle:[0,-.18,1.9]}})}var Bu=[-1,1];function zu(){let i=new zt,e=ne.bruteSkin,t=ne.bruteCloth;i.shadow(0,.15,1.7,1.35,.78),i.bone("hips","root",0,1.02,-.2).bone("spine","hips",0,1.2,-.15).bone("head","spine",0,1.95,.5);for(let s of Bu){let r=s<0?"L":"R",a=s<0?1:1.12;i.bone("arm"+r,"spine",s*.8,1.98,.15).bone("fore"+r,"arm"+r,s*1.12*a,1.2,.38).bone("thigh"+r,"hips",s*.3,1,-.2).bone("shin"+r,"thigh"+r,s*.4,.55,-.02)}let n=[["hips",[-.18,1.02,-.24],[.18,1.02,-.24],.3,.3],["spine",[0,1.2,-.1],[0,1.5,.05],.4,.42,{sq:[1.15,1,1]}],["spine",[-.36,2,-.16],[.36,2.02,-.16],.47,.47],["spine",[0,2.3,-.3],[0,1.75,-.42],.3,.28],["head",[0,1.92,.5],[0,1.88,.8],.26,.21],["head",[0,1.88,.92],[0,1.72,1.04],.2,.15,{k:.07}]];for(let s of Bu){let r=s<0?"L":"R",a=s<0?1:1.12;n.push(["spine",[s*.3,1.74,.3],[s*.5,1.8,.24],.26,.26],["spine",[s*.25,2.28,.14],[s*.7,2.18,.08],.22,.26],["arm"+r,[s*.84,2.05,.1],[s*.86,2.02,.12],.37,.37],["arm"+r,[s*.92,1.75,.22],[s*1.04,1.4,.34],.26,.22],["fore"+r,[s*1.08*a,1.24,.38],[s*1.14*a,.92,.5],.2,.33*a],["fore"+r,[s*1.14*a,.92,.5],[s*1.14*a,.55,.62],.33*a,.25*a],["fore"+r,[s*1.12*a,.38,.72],[s*1.08*a,.34,.82],.28*a,.26*a]);for(let o=0;o<3;o++)n.push(["fore"+r,[s*(.9+o*.2)*a,.32,.98],[s*(.9+o*.2)*a,.16,.92],.13,.12,{k:.05}]);n.push(["thigh"+r,[s*.28,1,-.22],[s*.42,.58,.02],.27,.19],["shin"+r,[s*.42,.52,0],[s*.44,.16,-.16],.18,.13],["shin"+r,[s*.44,.1,-.14],[s*.5,.08,.22],.13,.11])}i.sculpt(n,{cell:.115,tris:540,k:.1,soft:.06,paint:(s,r,a)=>{let o=/hips|thigh|shin/.test(a)&&s.y>.26&&s.y<1.25,l=a.startsWith("fore")&&s.y<.5;return[o?t:l?ne.bruteFist:s.z<-.3&&Math.abs(s.x)<.28?ne.bruteBack:e,o?[.8,0,.04,0]:[.42,0,.09,0]]}}),i.on("head");for(let s of Bu)i.cbox("eye",ne.bruteEye,s*.085,1.915,1.1,.04,.03,.04,0),i.push(s*.07,1.7,1.17).lathe("bone",ne.bruteTooth,[[.03,0],[0,.1]],4).pop();return i.cbox("hide",ne.maw,0,1.68,1.1,.24,.07,.1,0),i.done("brute")}var Um=[-1,1],rb=(i,e,t)=>i+(e-i)*Math.max(0,t);function ku(){let i=new zt,e=ne.spitSkin,t=[[.03,1.4,.2,.3],[-.13,1.18,.24,.27],[.16,1.1,.2,.22],[-.02,1,.3,.17],[0,2.02,.27,.2],[.06,1.9,.3,.17],[-.17,1.86,-.2,.17],[.16,1.64,-.24,.14]];i.shadow(0,0,.95,.85,.6),i.pool(ne.acid,.07,0,.4,2.3,2.3),i.bone("hips","root",0,1.04,0).bone("spine","hips",0,1.1,-.05).bone("head","spine",0,1.95,-.02);let n=[["hips",[-.1,1.02,-.05],[.1,1.02,-.05],.13,.13],["spine",[0,1.1,-.08],[0,1.85,-.12],.13,.15],["spine",[-.3,1.84,-.08],[.3,1.84,-.08],.1,.1],["head",[0,1.95,-.05],[0,2.3,.06],.09,.1,{k:.06}],["head",[0,2.36,.06],[0,2.4,.26],.13,.09,{k:.05}],["head",[0,2.26,.12],[0,2.24,.3],.07,.055,{k:.03}]];t.forEach(([r,a,o,l],c)=>n.push([c===4||c===5?"head":"spine",[r,a,o],[r,a-l*.25,o],l,l*1.05,{k:.07}])),i.sculpt(n,{cell:.075,tris:350,k:.09,soft:.06,paint:(r,a)=>{let o=0;for(let[l,c,h,u]of t){let f=Math.hypot(r.x-l,r.y-c+u*.12,r.z-h)/u;o=Math.max(o,1-Math.abs(f-1)*3.2)}return o=Math.max(0,o)*rb(.95,.5,a.y),[o>.35?ne.spitSac:e,[o>.35?.2:.48,0,.06,Math.min(.72,o)]]}});let s=(r,a,o,l,c)=>{i.on(r),i.tube("hide",e,a,o,l,c,5)};for(let r of Um){let a=r<0?"L":"R";i.bone("arm"+a,"spine",r*.34,1.84,-.08),i.bone("fore"+a,"arm"+a,r*.56,1.34,0),s("arm"+a,[r*.32,1.86,-.08],[r*.57,1.32,0],.085,.055),s("fore"+a,[r*.56,1.38,-.02],[r*.64,.78,.3],.062,.042),i.tube("hide",ne.spitClaw,[r*.64,.82,.28],[r*.66,.5,.46],.07,.01,4),i.bone("thigh"+a,"hips",r*.12,1.04,-.04),i.bone("shin"+a,"thigh"+a,r*.22,.56,.12),s("thigh"+a,[r*.11,1.06,-.05],[r*.22,.52,.13],.1,.065),s("shin"+a,[r*.22,.58,.12],[r*.22,.06,-.08],.068,.045),i.cbox("hide",ne.spitClaw,r*.2,0,.04,.12,.08,.3,0)}i.on("head");for(let r of Um)i.cbox("eye",ne.spitEye,r*.06,2.42,.33,.035,.03,.03,0);return i.on("spine"),i.halo(ne.acid,.13,0,1.5,.3,1,.006),i.done("spitter",{at:{muzzle:[0,.5,.3]}})}var Pc=[-1,1],Fm=Math.PI;function Hu(i){let e=new zt,t=Ot(11),n=i.hide,s=i.hideTop;e.push(0,0,0,0,0,0,i.size),e.shadow(0,-.3,5.4,6,.85),e.bone("floor","root",0,0,6),e.pool(i.fire,i.firePool,0,6,5.4,5.4),e.bone("hips","root",0,3.2,-3).bone("spine","hips",0,3.4,-2.6).bone("chest","spine",0,4.4,-.8).bone("head","chest",0,6.4,1.3).bone("jaw","head",0,6.05,2.1);for(let c of Pc){let h=c<0?"L":"R";e.bone("arm"+h,"chest",c*2.5,5.6,1).bone("fore"+h,"arm"+h,c*3.6,3.1,2).bone("hand"+h,"fore"+h,c*3.8,1,3).bone("thigh"+h,"hips",c*1.6,3.1,-3).bone("shin"+h,"thigh"+h,c*2.4,1.6,-2.2)}let r=[["hips",[-.9,3.3,-3.3],[.9,3.3,-3.3],1.45,1.45],["spine",[0,3.9,-2.6],[0,4.9,-1.2],1.7,2.1,{sq:[1.3,1,1]}],["chest",[0,4.9,-.4],[0,4.5,1.9],2.1,1.75,{sq:[1.25,1,1]}],["chest",[-1.1,6.2,-1.1],[1.2,6.5,-.5],1.85,1.7],["head",[0,6.5,.8],[0,6.75,1.9],1.1,.8],["head",[0,6.75,2.1],[0,6.35,3.2],.76,.42,{k:.3}],["jaw",[0,5.95,2.3],[0,5.55,3.15],.42,.26,{k:.15}]];for(let c of Pc){let h=c<0?"L":"R",u=c<0?1.08:1;r.push(["arm"+h,[c*2.5,5.85,.6],[c*3.5,3.3,1.9],1.4*u,.95*u],["fore"+h,[c*3.6,3.1,2],[c*3.8,1.3,2.9],.92*u,1.12*u],["hand"+h,[c*3.8,.8,3],[c*3.7,.6,4.1],.95*u,.62*u],["thigh"+h,[c*1.6,3.1,-3],[c*2.4,1.7,-2.2],1.2,.8],["shin"+h,[c*2.4,1.6,-2.2],[c*2.3,.55,-3],.75,.55],["shin"+h,[c*2.3,.45,-3],[c*2.45,.38,-1.9],.5,.42])}let a=i.wound,o=[[[0,6.05,2.5],[0,5,3.35],.5*a,.85*a],[[0,5,3.35],[0,3.1,3.7],.85*a,.4*a]];e.sculpt(r,{cell:.27,tris:i.tris,k:.5,ck:.3,cut:o,lump:i.lump,lumpF:1.35,soft:.3,paint:(c,h,u,f)=>{let d=/arm|fore|hand|hips|thigh|shin/.test(u),m=Math.max(0,1-Math.max(0,f)/(u==="chest"?1.5:.8));return d?[h.y>.5?s:n,[.46,0,.16,0]]:[h.y>.5&&f>1?s:n,[.34,0,.16,m>.85?1:m*.5]]}}),e.on("chest"),[-.78,-.27,.24,.74].forEach((c,h)=>{let u=[c*.8,5.85,3],f=[c*1.12,4.75,3.86-Math.abs(c)*.3],d=[c*.95,3.25,3.5-Math.abs(c)*.2];e.tube("bone",i.rib,u,f,.15,.12,4),h===2?e.tube("bone",i.rib,d,[c*1.5,3.95,4.05],.13,.03,4):e.tube("bone",i.rib,f,d,.12,.15,4)}),e.on("head");for(let c of Pc)for(let h=0;h<2;h++)e.push(c*(.16+h*.08),6.1,3.35-h*.4,0,Fm).lathe("bone",i.tooth,[[.08,0],[0,.34]],4).pop();e.on("jaw");for(let c of Pc)for(let h=0;h<2;h++)e.push(c*(.14+h*.08),5.72,3.2-h*.4).lathe("bone",i.tooth,[[.07,0],[0,.34]],4).pop();[["chest",-.9,7,-.9,-.35,-.5,4.6],["chest",.8,7.1,-.7,.3,-.35,5.2],["chest",0,7.2,-.1,-.05,.1,4.2],["chest",1.6,6.8,.1,.6,.05,3.9],["chest",-1.7,6.8,.2,-.62,.1,4.4],["chest",-.2,6.5,-1.9,-.1,-.9,4.3],["chest",1.2,6.3,-1.7,.45,-.85,3.8],["chest",-1.4,6.2,-1.6,-.6,-.75,3.6],["armL",-2.8,6.8,.7,-.95,.1,3.7],["armR",2.8,6.8,.6,.9,.2,4.1],["armR",3.2,6.4,1.2,1.15,.55,2.9],["spine",.4,5.4,-3,.2,-1.05,3.4],["spine",-.7,5.2,-3,-.35,-1.2,3]].slice(0,i.lamps).forEach(([c,h,u,f,d,m,g],p)=>{e.on(c);let x=g*i.lampLength,y=[h+d*x*.62,u+x*.86,f+m*x*.62],b=[h-d*.9,u-1.1,f-m*.9],_=t()*6.28,w=1.15+t()*.5,E=[y[0]+Math.cos(_)*w,y[1]+(p%3?.15:-.7),y[2]+Math.sin(_)*w];e.tube("dark",p%4?i.pole:i.poleRust,b,y,.15*i.lampThick,.1*i.lampThick,4),e.tube("dark",i.pole,y,E,.09*i.lampThick,.07*i.lampThick,4),e.push(...E,-_+Fm/2,0,0).cbox("dark",i.lampHead,0,-.12,.35,.5,.22,1.15,0).pop()});for(let[c,h,u]of[[[-2.6,9.3,.4],[-1.6,7.6,-.2],[-.2,10.4,0]],[[1.6,10.6,-1.6],[2.2,8,-1],[4.6,9.4,1]]]){e.on("chest");let f=d=>c.map((m,g)=>m*(1-d)**2+2*h[g]*d*(1-d)+u[g]*d*d);for(let d=0;d<4;d++)e.tube("dark",i.cable,f(d/4),f((d+1)/4),.05,.05,3)}return e.done("boss",{at:{muzzle:[0,-.5*i.size,2.1*i.size],fire:i.fire}})}var Ic=[-1,1],Qa=Math.PI,Dc=ne.flood;function Gu(i,{w:e,st:t}){let n=new zt,s=Ot(71),r=e/2,a=t===2?e*.24:t===1?1.5:0,o=t===1?-e*.1:0,l=(m,g=.5)=>a&&Math.abs(m-o)<a+g-.5,c=[ne.sandA,ne.sandB,ne.sandC],h=(m,g,p,x=0,y=0)=>n.scaled(m,g,p,.92,.95,.56,b=>b.lathe("cloth",s.pick(c),[[.44,0],[.5,.12],[.38,.27],[0,.31]],6),x+s.range(-.1,.1),y),u=(m,g,p,x,y,b=0)=>{n.push(m,b,g,p,x,y).side("conc",ne.jersey,[[-.36,0],[.36,0],[.34,.22],[.15,.42],[.11,1],[-.11,1],[-.15,.42],[-.34,.22]],-1.15,1.15,.03),n.cbox("paint",ne.hazard,0,.62,.13,.5,.16,.05,0),n.cbox("paint",ne.hazardPale,.5,.62,.13,.5,.16,.05,0),n.cbox("paint",ne.hazardPale,-.5,.62,.13,.5,.16,.05,0),n.pop()},f=Math.floor(e/2.55);for(let m=0;m<f;m++){let g=(m-(f-1)/2)*2.55,p=l(g,1.2);if(t===2&&p){m%2&&u(g*1.1,-1.6-s()*1.5,s.range(-1,1),Qa/2*.98,0,.35);continue}if(t===1&&p){u(g+.2,.1,.75,.25,0);continue}u(g,1.25,t?s.range(-.16,.16):s.range(-.03,.03),0,0)}for(let m=0;m<4;m++)for(let g=-r+.6+m%2*.42;g<r-.4;g+=.86){let p=Math.abs(g)>r*.52?4:Math.abs(g)>r*.2?3:2;if(!(m>=p||g>r*.22&&g<r*.22+4.6)){if(l(g,m*.5)){(t===1?s()<.5:s()<.35)&&h(g+s.range(-1,1),0,s.range(-2.6,2.4),s()*3);continue}t===1&&m===p-1&&s()<.45||(h(g,m*.27,.1+s.range(-.05,.05)),m===0&&h(g+.3,0,-.5))}}let d=r*.22+2.35+(t===2?1.6:0);n.push(d,0,t===2?-1.3:-.1,Qa/2+(t?.3:.06)+(t===2?.6:0),t===1?.06:0,t?-.12:0),n.side("paint",[ne.wreckDark,ne.wreck,ne.wreckDark],[[-2.15,.38],[2.1,.38],[2.2,.7],[2.05,.95],[.95,1.06],[-1.75,1.08],[-2.2,.95]],-.92,.92,.08),n.plan("glass",ne.glassDark,Vt(-.8,.8,-1.6,.85),[[1.05,0],[1.42,.2]]),n.plan("paint",ne.wreck,Vt(-.62,.62,-1.42,.5,.1),[[1.4,0],[1.5,.04]]),n.cbox("dark",ne.wreckRust,0,1,1.45,1.3,.06,.9,0);for(let m of Ic)for(let g of[-1.35,1.35])n.push(m*.7,.33,g,0,0,-m*Qa/2).lathe("rubber",[ne.rubber,ne.steel],[[.34,0],[.34,.22],[0,.2]],8).pop();for(let m of Ic)n.cbox("dark",ne.steel,m*.68,.62,2.12,.34,.16,.08,0),n.cbox("dark",ne.wreckTail,m*.72,.68,-2.14,.3,.14,.08,0);n.pop();for(let m of[-r*.62,-r*.02,r*.6]){if(t===2&&Math.abs(m)<r*.3)continue;let g=t?s.range(-.8,.8):0;n.push(m+g,.62,3.1+g*.4,s.range(0,1.5),t?s.range(-.5,.5):0);for(let[p,x]of[[[-.7,-.6,-.4],[.7,.6,.4]],[[.7,-.6,-.4],[-.7,.6,.4]],[[0,-.5,.8],[0,.6,-.8]]])n.tube("metal",ne.crossRust,p,x,.09,.09,4,!0);n.pop()}for(let m=-r+.4;m<r-.5;m+=.28*.5){if(l(m,.9))continue;let g=w=>{let E=w/.75*Qa*2,v=t?.15*Math.sin(w*2):0;return[w+.1*Math.sin(E*2),1.34+v+Math.cos(E)*.36,1.3+Math.sin(E)*.36]},p=g(m),x=g(m+.14),y=.016,b=p.map((w,E)=>new F(...p)),_=[new F(...p),new F(...x),new F(x[0],x[1]+y,x[2]+y),new F(p[0],p[1]+y,p[2]+y)];n.emit("metal",[[_[0],_[1],_[2],ne.wire],[_[0],_[2],_[3],ne.wire],[_[0],_[2],_[1],ne.wire],[_[0],_[3],_[2],ne.wire]])}if(t<2)for(let[m,g]of[[-r*.36,-1.35],[-r*.36+.75,-1.5]])n.push(m,t?.3:0,g,.4,t&&m<-r*.33?Qa/2:0).lathe("metal",[ne.drumRust,ne.drumRustLight,ne.drumRust,ne.drumLid],[[.3,0],[.3,.42],[.32,.45],[.3,.88],[0,.86]],9).pop();for(let m of Ic){let g=t===2||t===1&&m<0,p=t===2?m<0?1.35:.5:t===1&&m<0?.22:0;n.push(m*(r-.1),0,-.55,0,t===2&&m<0?-p:0,t===2&&m<0?0:m*p),n.cbox("conc",ne.mastFoot,0,0,0,.7,.3,.7,.05),n.tube("dark",ne.gunmetal,[0,.3,0],[0,5.5,0],.1,.075,6),n.cbox("dark",ne.gunmetal,0,5.4,0,1.5,.1,.1,0);for(let x of Ic)n.push(x*.45,5.45,.06,0,.5).cbox("dark",ne.gunmetal,0,0,0,.66,.46,.24,.05),n.cbox(g?"glass":"glow",g?ne.glassDark:Dc,0,.05,.13,.54,.34,.03,0),n.pop();g||(n.halo(Dc,.8,0,5.65,.35,1.3,.007),n.shaft(Dc,.07,[0,5.6,.3],[-m*e*.16,.2,17],.5,5,16)),n.pop(),g||n.throwLight(Dc,.13,m*r*.6,3,r*.75,24)}if(n.shadow(0,.4,r+.6,2.4,t===2?.3:.55),t===2)for(let m=0;m<26;m++){let g=s.range(-r*.8,r*.8);n.push(g,0,s.range(-3,3.2),s()*3,s.range(-.3,.3)).cbox(s()<.6?"conc":"dark",s.pick([ne.debrisA,ne.debrisB,ne.debrisC]),0,0,0,s.range(.15,.55),s.range(.08,.28),s.range(.15,.5),0).pop()}return n.occlude(.25,.7).done()}var ab=[-1,1],ob=Math.PI,lb=ne.relayLit,cb=ne.relayOut;function Vu(){let i=new zt,e=ne.boxGrey,t=ne.boxGreyDark;i.shadow(0,0,1.2,.9,.6),i.cbox("conc",ne.boxPlinth,0,0,0,1.5,.18,.85,.03),i.cbox("paint",[e,t],0,.18,0,1.25,1.4,.58,.05),i.plan("paint",t,Vt(-.7,.7,-.36,.4),[[1.56,0],[1.62,0],[1.7,.12]],{cap:e});for(let n of ab){i.cbox("paint",ne.boxDoor,n*.3,.3,.3,.54,1.16,.03,0);for(let s=0;s<3;s++)i.cbox("dark",ne.pitch,n*.3,1.12+s*.08,.32,.34,.03,.02,0)}i.cbox("metal",ne.steel,.07,.8,.33,.05,.22,.05,0),i.cbox("paint",ne.boxSign,-.3,.62,.32,.2,.2,.012,0),i.push(.95,0,-.05).lathe("dark",[ne.gunmetal,ne.gunmetal,ne.gunmetal],[[.17,0],[.17,.3],[.07,.38],[.055,4.7]],7).pop(),i.tube("dark",ne.gunmetal,[.95,.5,-.05],[.6,.5,-.05],.05,.05,5),i.push(.95,4.7,-.05).lathe("dark",ne.gunmetal,[[.05,0],[.2,.06],[.2,.1]],8).pop(),i.push(.95,5.2,-.05).lathe("dark",[ne.gunmetal,ne.hullDeep],[[.27,0],[.08,.16],[0,.18]],8).pop();for(let n=0;n<4;n++){let s=n*ob/2+.4;i.tube("dark",ne.gunmetal,[.95+Math.cos(s)*.2,4.78,-.05+Math.sin(s)*.2],[.95+Math.cos(s)*.2,5.22,-.05+Math.sin(s)*.2],.015,.015,3)}for(let[n,s]of[["lit",lb],["dark",cb]])i.bone(n,"root",.95,5,-.05),i.push(.95,4.8,-.05).lathe("glow",s,[[.13,0],[.16,.2],[.11,.4],[0,.42]],7).pop(),i.cbox("glow",s,.3,1.36,.325,.12,.05,.02,0),i.halo(s,n==="lit"?.9:.75,.95,5,-.05,1.2,.011),i.pool(s,.17,.7,.2,4,4,.2);return i.occlude(.14).done()}var Om=Math.PI;function Wu(i,{r:e,y:t}){let n=new zt,s=(o,l)=>[Math.sin(o)*l,t+.03,Math.cos(o)*l],r=o=>new ve(ne.markAmber).multiplyScalar(o),a=(o,l,c,h,u,f=1)=>{for(let d=0;d<f;d++){let m=o+(l-o)*d/f,g=o+(l-o)*(d+1)/f;n.fxTri([s(m,c),s(g,c),s(g,h)],[[0,0],[0,0],[0,0]],6,u),n.fxTri([s(m,c),s(g,h),s(m,h)],[[0,0],[0,0],[0,0]],6,u)}};for(let o=0;o<30;o++){let l=o/30*Om*2,c=Om/30,h=.74;a(l-c,l+c,e,e+.16,r(.55),2);let u=c*h;a(l-u,l-u+.012,e+.5,e+2.6,r(.34)),a(l+u-.012,l+u,e+.5,e+2.6,r(.34)),a(l-u,l+u,e+2.6,e+2.72,r(.34)),n.fxTri([s(l-u*.4,e+1.3),s(l+u*.4,e+1.3),s(l,e+1.95)],[[0,0],[0,0],[0,0]],6,r(.22)),n.push(...s(l,e-.3),l).cbox("dark",ne.gunmetal,0,-.03,0,.34,.1,.2,0).cbox("glowS",ne.markAmber,0,.07,0,.2,.02,.09,0).pop()}return n.done()}var Bm={id:"unit.anvil",note:"\u94C1\u7827\uFF1A\u5C65\u5E26\u70AE\u8F66\uFF0C\u5835\u8DEF\u53E3\u3002\u53C8\u5BBD\u53C8\u65B9\uFF0C\u957F\u70AE\u4F38\u51FA\u8F66\u5934\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},cloth:{name:"\u5E06\u5E03",color:"canvas"},lamp:{name:"\u8F66\u706F",color:"headlight"},tail:{name:"\u5C3E\u706F",color:"tailRed"},turret:{name:"\u70AE\u5854\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},gunLength:{name:"\u70AE\u7BA1\u957F\u5EA6",v:1,min:.6,max:1.5,step:.01},gunThick:{name:"\u70AE\u7BA1\u7C97\u7EC6",v:1,min:.6,max:1.8,step:.01},skirt:{name:"\u4FA7\u88D9\u677F\u9AD8\u5EA6",v:1,min:.5,max:1.3,step:.01},teamArea:{name:"\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:1.6,step:.01},lampHalo:{name:"\u8F66\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},lampThrow:{name:"\u8F66\u706F\u7167\u5730\u4EAE\u5EA6",v:.34,min:0,max:1,step:.01},tailPool:{name:"\u5C3E\u706F\u7167\u5730\u4EAE\u5EA6",v:.07,min:0,max:.5,step:.01}}};var zm={id:"unit.rain",note:"\u8FDE\u67B7\uFF1A\u516D\u8F6E\u706B\u7BAD\u8F66\u3002\u7EC6\u957F\u5361\u8F66\uFF0C\u540E\u9762\u4E00\u4E2A\u62AC\u8D77\u4E00\u89D2\u7684\u65B9\u5F62\u53D1\u5C04\u7BB1\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},cloth:{name:"\u5E06\u5E03",color:"canvas"},lamp:{name:"\u8F66\u706F",color:"headlight"},tail:{name:"\u5C3E\u706F",color:"tailRed"},warn:{name:"\u8B66\u793A\u706F",color:"warnAmber"},box:{name:"\u53D1\u5C04\u7BB1\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},tube:{name:"\u53D1\u5C04\u7BA1\u7C97\u7EC6",v:1,min:.6,max:1.15,step:.01},teamArea:{name:"\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:1.4,step:.01},lampHalo:{name:"\u8F66\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},lampThrow:{name:"\u8F66\u706F\u7167\u5730\u4EAE\u5EA6",v:.32,min:0,max:1,step:.01},warnHalo:{name:"\u8B66\u793A\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},warnPool:{name:"\u8B66\u793A\u706F\u7167\u5730\u4EAE\u5EA6",v:.13,min:0,max:.6,step:.01}}};var km={id:"unit.wick",note:"\u706F\u82AF\uFF1A\u6B65\u5175\u5C0F\u961F\uFF0C\u6BCF\u4EBA\u80CC\u4E00\u76CF\u63D0\u706F\u3002",params:{hullDark:{name:"\u96E8\u62AB\u548C\u519B\u670D",color:"hullOliveDark"},deep:{name:"\u88E4\u5B50",color:"hullDeep"},metal:{name:"\u67AA\u548C\u5934\u76D4",color:"gunmetal"},steel:{name:"\u5929\u7EBF",color:"steel"},cloth:{name:"\u80CC\u5305",color:"canvas"},lantern:{name:"\u63D0\u706F",color:"lantern"},size:{name:"\u4EBA\u7684\u5927\u5C0F\uFF081 = \u771F\u4EBA\uFF09",v:1.22,min:1,max:1.6,step:.01},cape:{name:"\u96E8\u62AB\u5BBD\u5EA6",v:1,min:.8,max:1.5,step:.01},teamBand:{name:"\u80A9\u4E0A\u961F\u4F0D\u8272\u7684\u9AD8\u5EA6",v:1,min:.4,max:1.9,step:.01},lanternHalo:{name:"\u63D0\u706F\u5149\u6655\u4EAE\u5EA6",v:1.1,min:0,max:3,step:.01},lanternSize:{name:"\u63D0\u706F\u5149\u6655\u5927\u5C0F\uFF08\u7C73\uFF09",v:.36,min:.1,max:1,step:.01},lanternPool:{name:"\u63D0\u706F\u7167\u5730\u4EAE\u5EA6",v:.13,min:0,max:.6,step:.01}}};var Hm={id:"unit.owl",note:"\u6E38\u96BC\uFF1A\u53CC\u6DB5\u9053\u65CB\u7FFC\u673A\u3002\u4E24\u4E2A\u5927\u6DB5\u9053\u52A0\u4E00\u6839\u7EC6\u5C3E\u6881\uFF0C\u673A\u8179\u63A2\u7167\u706F\u5411\u4E0B\u6253\u5149\u5708\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},beam:{name:"\u63A2\u7167\u706F",color:"searchlight"},duct:{name:"\u6DB5\u9053\u534A\u5F84\uFF08\u7C73\uFF09",v:2.2,min:1.6,max:2.6,step:.01},ductOut:{name:"\u6DB5\u9053\u79BB\u673A\u8EAB\u7684\u8DDD\u79BB\uFF08\u7C73\uFF09",v:2.6,min:2.2,max:3.4,step:.01},teamArea:{name:"\u673A\u80CC\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:2,step:.01},navHalo:{name:"\u822A\u706F\u5149\u6655\u4EAE\u5EA6",v:.6,min:0,max:2,step:.01},beamPool:{name:"\u63A2\u7167\u706F\u7167\u5730\u4EAE\u5EA6",v:.34,min:0,max:1,step:.01},beamShaft:{name:"\u5149\u67F1\u4EAE\u5EA6",v:.085,min:0,max:.3,step:.005}}};var Gm={id:"foe.boss",note:"\u566C\u706F\u8005\uFF1A\u56DB\u80A2\u7740\u5730\u7684\u9ED1\u5C71\uFF0C\u80CC\u4E0A\u63D2\u7740\u62D4\u4E0B\u6765\u7684\u8DEF\u706F\uFF0C\u80F8\u53E3\u662F\u7089\u706B\u3002",params:{hide:{name:"\u76AE",color:"bossHide"},hideTop:{name:"\u671D\u4E0A\u7684\u76AE",color:"bossHideTop"},rib:{name:"\u808B\u6761",color:"bossRib"},tooth:{name:"\u7259",color:"bossTooth"},pole:{name:"\u706F\u6746",color:"bossPole"},poleRust:{name:"\u9508\u706F\u6746",color:"bossPoleRust"},lampHead:{name:"\u706D\u4E86\u7684\u706F\u5934",color:"bossLampHead"},cable:{name:"\u65AD\u7535\u7EBF",color:"bossCable"},fire:{name:"\u7089\u706B",color:"furnace"},size:{name:"\u6574\u4F53\u5927\u5C0F",v:1,min:.8,max:2.6,step:.01},lamps:{name:"\u80CC\u4E0A\u706F\u6746\u6570\u91CF",v:13,min:0,max:13,step:1},lampLength:{name:"\u706F\u6746\u957F\u5EA6",v:1,min:.5,max:1.6,step:.01},lampThick:{name:"\u706F\u6746\u7C97\u7EC6",v:1,min:.5,max:2,step:.01},wound:{name:"\u80F8\u53E3\u88C2\u53E3\u5BBD\u5EA6",v:1,min:.6,max:1.5,step:.01},firePool:{name:"\u7089\u706B\u7167\u5730\u4EAE\u5EA6",v:.55,min:0,max:1.5,step:.01},lump:{name:"\u76AE\u80A4\u8D77\u4F0F",v:.16,min:0,max:.4,step:.01},tris:{name:"\u8EAB\u4F53\u4E09\u89D2\u5F62\u6570",v:2050,min:1200,max:4500,step:50}}};var Vm={"unit.anvil":[Nu,Bm],"unit.rain":[Uu,zm],"unit.wick":[Fu,km],"unit.owl":[Ou,Hm],"foe.brute":[zu],"foe.spitter":[ku],"foe.boss":[Hu,Gm],"prop.barricade":[Gu],"prop.relay":[Vu],"landmark.respawn":[Wu]};function Wm(i,e={},t){let[n,s]=Vm[i];return n(Rm(s,t),e)}var Km=1,mb=4095,gb=5e3,xb=4e3,vb=5e3;var Xm=i=>i>>>1^-(i&1);var _b=i=>{let{team:e,...t}=i;return JSON.stringify(t)};function qm(i,e,t,n){let{n:s,at:r}=i,a=(c,h,u=s)=>e[c+h]|e[c+u+h]<<8,o=(c,h,u,f,d)=>{let m=r[c+f],g=0;for(let p=0;p<s;p++)g=g+Xm(a(m,p))<<16>>16,h[p*u+f]=d(g)},l=n.get(i);if(!l){let c=new Et,h=(b,_,w,E=!1)=>c.setAttribute(b,new St(_,w,E)),u=new Float32Array(s*3),f=t?3:4,d=new Float32Array(s*f),m=new Uint8Array(s*4),g=new Uint8Array(s*4);for(let b=0;b<3;b++)o("p",u,3,b,_=>_*i.step);if(h("position",u,3),t){let b=new Float32Array(s*3);for(let _=0;_<3;_++)o("n",b,3,_,w=>w/vb);h("normal",b,3)}else{let b=new Int8Array(s*4);for(let _=0;_<3;_++)for(let w=0;w<s;w++)b[w*4+_]=e[r["n"+_]+w]<<24>>24;h("normal",b,4,!0)}for(let b=0;b<f;b++)o("e",d,f,b,_=>_/(t?xb:gb));h(t?"aF":"aS",d,f);for(let b=0;b<4;b++)for(let _=0;_<s;_++)m[_*4+b]=e[r["i"+b]+_],g[_*4+b]=e[r["w"+b]+_];h("skinIndex",m,4),h("skinWeight",g,4,!0);let p=new Uint16Array(i.i),x=0;for(let b=0;b<i.i;b++){let _=x-a(r.index,b,i.i)&65535;p[b]=_,_===x&&x++}c.setIndex(new St(p,1));let y=new Float32Array(s*3);{let b=new Int32Array(s);for(let _=0;_<3;_++){let w=0,E=r["c"+_];for(let v=0;v<s;v++){w=w+Xm(a(E,v))<<16>>16,b[v]+=w;let S=b[v]/mb;y[v*3+_]=S*S*i.gain}}}c.boundingSphere=new on(new F(i.ball[0],i.ball[1],i.ball[2]),i.ball[3]),n.set(i,l={g:c,col:y})}return l}var Ym=({g:i,col:e},t,n,s)=>{let r=new Et;for(let[o,l]of Object.entries(i.attributes))r.setAttribute(o,l);r.setIndex(i.index),r.boundingSphere=i.boundingSphere;let a=e;if(t.at.team!==void 0&&s){let o=new ve(s),l=[o.r,o.g,o.b],c=t.at.team;a=e.slice();for(let h=0;h<t.n;h++)if(n[c+h])for(let u=0;u<3;u++)a[h*3+u]=e[h*3+u]*l[u]}return r.setAttribute("color",new St(a,3)),r},Zm=new Map;function Jm(i,e,t){let n=i.dir[e]?.[_b(t)];if(!n)return null;let s=i.bytes,r=l=>new F(l[2],l[3],l[4]),a=Ym(qm(n.body,s,!1,Zm),n.body,s,t.team),o=n.fx?Ym(qm(n.fx,s,!0,Zm),n.fx,s,t.team):null;return{g:a,fg:o,mat:n.mat,rest:n.rest,at:n.at,par:n.par,bones:n.bones.map(l=>({name:l[0],parent:l[1],at:r(l)})),inv:n.bones.map(l=>new Xe().makeTranslation(-l[2],-l[3],-l[4])),tris:n.tris,fxTris:n.fxTris}}var Lc=new Map,Nc=new Map,yb=(i,e)=>i+JSON.stringify(e),qu=null,Xu={baked:0,live:0,missing:[]};function ii(i,e={}){let t=yb(i,e),n=Lc.get(t);return n||(qu&&!Nc.has(i)&&(n=Jm(qu,i,e)),n?Xu.baked++:(Xu.live++,Xu.missing.push(t),n=Wm(i,e,Nc.get(i))),Lc.set(t,n),n)}function Yu(i,e){e?Nc.set(i,e):Nc.delete(i);for(let t of[...Lc.keys()])t.startsWith(i+"{")&&Lc.delete(t)}async function $m(i=8e3){if(new URLSearchParams(globalThis.location?.search??"").get("bake")==="0"||typeof DecompressionStream>"u")return!1;let e=typeof document>"u"?null:document.querySelector("script[data-pack=models]"),t=!e;e?.addEventListener("error",()=>{t=!0});for(let c=performance.now();!globalThis.LSPACK?.models;){if(t||performance.now()-c>i)return!1;await new Promise(h=>setTimeout(h,15))}let{version:n,data:s}=globalThis.LSPACK.models;if(n!==Km)return console.warn("\u70D8\u7119\u5305\u7248\u672C\u4E0D\u5BF9\uFF0C\u6539\u4E3A\u73B0\u573A\u751F\u6210"),!1;let r=atob(s),a=new Uint8Array(r.length);for(let c=0;c<a.length;c++)a[c]=r.charCodeAt(c);globalThis.LSPACK.models=null;let o=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()),l=new DataView(o.buffer).getUint32(0,!0);return qu={dir:JSON.parse(new TextDecoder().decode(o.subarray(4,4+l))),bytes:o.subarray(4+l)},!0}var Zu=i=>{Tc.value=i},bb=[-1,1],Mb=Math.PI,us=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)},Bi=(i,e,t,n)=>us((i-e)/(t-e))*(1-us((i-t)/(n-t))),Ku=i=>{for(let e of Object.values(i))e.position.copy(e.userData.p0),e.rotation.copy(e.userData.r0)};function Sb(i=hs.me){let e=ni(ii("unit.anvil",{team:i})),t=e.userData,n=t.parts;return t.muzzles=bb.map(s=>{let r=new vt;return r.position.set(...t.at.muzzle),(s<0?n.barrelL:n.barrelR).add(r),r}),t.fire=(s,r)=>{let a=s?n.barrelR:n.barrelL;a.position.z=a.userData.p0.z-.65*Bi(r,0,.05,.5),n.turret.position.z=n.turret.userData.p0.z-.05*Bi(r,0,.05,.3)},t.links=["linkFL","linkRL","linkFR","linkRR"].map(s=>n[s]),e}function wb(i=hs.me){let e=ni(ii("unit.rain",{team:i})),t=e.userData,n=t.parts;return t.wheels=Object.keys(n).filter(s=>s.startsWith("wheel")).map(s=>n[s]),t.roll=(s,r=0)=>t.wheels.forEach((a,o)=>a.rotation.set(s/.63,o<2?r:0,0,"YXZ")),t.fire=s=>{n.box.rotation.x=-.5-.05*Bi(s,0,.06,.4)},t.muzzle=new vt,t.muzzle.position.set(...t.at.muzzle),n.box.add(t.muzzle),t.breech=new vt,t.breech.position.set(...t.at.breech),n.box.add(t.breech),e}function Eb(i=hs.me){let e=ni(ii("unit.wick",{team:i})),t=e.userData,n=t.parts;return t.soldiers=$a.map((s,r)=>({root:n["m"+r],body:n[`m${r}body`],torso:n[`m${r}torso`],arms:n[`m${r}arms`],legs:["L","R"].map(a=>[n[`m${r}thigh${a}`],n[`m${r}shin${a}`]]),kneels:!!$a[r][2]})),t.pose=(s,r="aim",a=-1)=>t.soldiers.forEach((o,l)=>{if(a>=0&&a!==l)return;let c=r==="aim"&&o.kneels,h=r==="walk",u=s*7.5+l*1.9,f=Math.sin(u);o.body.position.y=c?-.42*t.at.size:h?.04*Math.abs(f):0,o.legs.forEach(([d,m],g)=>{let p=g?-1:1;c?(d.rotation.x=g?.15:-1.45,m.rotation.x=g?1.35:1.45):h?(d.rotation.x=-.62*f*p,m.rotation.x=.75*Math.max(0,Math.cos(u)*p)):(d.rotation.x=g?.2:-.22,m.rotation.x=.1)}),o.torso.rotation.set(h?.2:c?.1:.13,h?.12*f:0,0),o.arms.rotation.x=h?.45:r==="stand"?.5:-.02}),t.pose(0,"aim"),e}function Tb(i=hs.me){let e=ni(ii("unit.owl",{team:i})),t=e.userData,n=t.parts;return t.rotors=[n.rotorL,n.rotorR],t.spin=s=>{n.rotorL.rotation.y=s*24,n.rotorR.rotation.y=-s*24},t.setAltitude=s=>{n.ground.position.y=-s,n.beam.scale.set(3.4,s-.8,3.4)},t.setAltitude(12),t.fx.frustumCulled=!1,t.lean=(s,r)=>{n.body.rotation.set(s,0,r)},t.muzzle=new vt,t.muzzle.position.set(...t.at.muzzle),n.gun.add(t.muzzle),e}function Ju(i){let e=i.userData,t=e.parts;return{P:t,leg:(r,a,o)=>{t["thigh"+r].rotation.x+=a,t["shin"+r].rotation.x+=o},arm:(r,a,o,l=0)=>{t["arm"+r].rotation.x+=a,t["fore"+r].rotation.x+=o,t["arm"+r].rotation.z+=(r==="L"?-1:1)*l}}}function Ab(){let i=ni(ii("foe.brute")),e=i.userData,{P:t,leg:n,arm:s}=Ju(i);return e.pose=(r,a="walk")=>{if(Ku(t),a==="walk"){let o=r*4.2,l=Math.sin(o),c=Math.cos(o);n("L",-.5*l,.55*Math.max(0,c)),n("R",.5*l,.55*Math.max(0,-c)),s("L",.42*l,-.12-.15*c),s("R",-.42*l,-.12+.15*c),t.hips.position.y+=.05*Math.abs(c)-.03,t.spine.rotation.set(.06+.04*Math.cos(2*o),.14*l,.07*l),t.head.rotation.set(-.08,-.12*l,0)}if(a==="attack"){let o=r%1.3,l=Bi(o,0,.5,.68),c=Bi(o,.6,.7,1.25);t.spine.rotation.x=-.45*l+.4*c,s("L",-2.5*l-.55*c,-.5*l,.15*l),s("R",-2.5*l-.55*c,-.5*l,.15*l),t.head.rotation.x=-.3*c,n("L",-.25,.3),n("R",.3,.15)}if(a==="die"){let o=us(r/.9);t.hips.position.y-=.58*o,t.hips.rotation.x=1.25*o,t.hips.position.z+=.4*o,n("L",.2*o,.5*o),n("R",-.1*o,.2*o),s("L",-1.1*o,-.2*o,.5*o),s("R",-.4*o,.2*o,.7*o),t.head.rotation.set(-.4*o,.5*o,0)}},e.pose(0),i}function Cb(){let i=ni(ii("foe.spitter")),e=i.userData,{P:t,leg:n,arm:s}=Ju(i);return e.muzzle=new vt,e.muzzle.position.set(...e.at.muzzle),t.head.add(e.muzzle),e.pose=(r,a="walk")=>{if(Ku(t),a==="walk"){let o=r*5,l=Math.sin(o),c=Math.cos(o);n("L",-.6*l,.8*Math.max(0,c)),n("R",.6*l,.8*Math.max(0,-c)),s("L",.35*l-.2,-.3),s("R",-.35*l-.2,-.3),t.hips.position.y+=.04*Math.abs(c),t.spine.rotation.set(-.12,.16*l,.08*c),t.head.rotation.set(.1,0,.1*l)}if(a==="attack"){let o=r%1.5,l=Bi(o,0,.7,.85),c=Bi(o,.78,.88,1.4);t.spine.rotation.x=-.45*l+.5*c,t.head.rotation.x=-.5*l+.35*c,t.spine.scale.setScalar(1+.12*l),s("L",.5*l-.9*c,-.4,.7*l),s("R",.5*l-.9*c,-.4,.7*l),n("L",-.35,.4),n("R",.3,.2)}else t.spine.scale.setScalar(1);if(a==="die"){let o=us(r/.8);t.hips.position.y-=.78*o,t.hips.rotation.x=-1.4*o,n("L",-.3*o,.8*o),n("R",.15*o,.2*o),s("L",-.6*o,0,.9*o),s("R",.1*o,0,.7*o),t.head.rotation.x=-.3*o,t.spine.scale.setScalar(1-.22*o)}},e.pose(0),i}function Rb(){let i=ni(ii("foe.boss")),e=i.userData,{P:t,leg:n,arm:s}=Ju(i),r=Lu.boss.userData.glow,a=new ve(e.at.fire);return e.heat=o=>{r.copy(a).multiplyScalar(o);let l=Math.max(.001,Math.min(1.25,o));t.floor.scale.set(l,1,l)},e.muzzle=new vt,e.muzzle.position.set(...e.at.muzzle),t.head.add(e.muzzle),e.pose=(o,l="walk")=>{if(Ku(t),e.heat(l==="die"?1-us((o-.5)/2.5):1),l==="walk"){let c=o*1.9,h=Math.sin(c),u=Math.cos(c);s("L",-.3*h,-.3*Math.max(0,u)),s("R",.3*h,-.3*Math.max(0,-u)),t.handL.rotation.x=.3*h,t.handR.rotation.x=-.3*h,n("R",-.32*h,.4*Math.max(0,u)),n("L",.32*h,.4*Math.max(0,-u)),t.hips.position.y+=.12*Math.cos(2*c),t.spine.rotation.set(.02*Math.sin(2*c),.05*h,.05*u),t.chest.rotation.set(0,.05*h,-.04*u),t.head.rotation.set(.05*Math.cos(2*c),-.12*h,0),t.jaw.rotation.x=.12+.08*Math.sin(o*2.3)}if(l==="attack"){let c=o%3.2,h=Bi(c,0,1.3,1.75),u=Bi(c,1.6,1.8,3);t.spine.rotation.x=-.5*h+.12*u,t.chest.rotation.x=-.14*h+.1*u,t.hips.position.y+=.7*h-.3*u,t.hips.position.z+=1*h,t.head.rotation.x=.35*h,t.jaw.rotation.x=.5*h+.25*u,s("L",-1.6*h+.1*u,-.6*h,.3*h),s("R",-1.6*h+.1*u,-.6*h,.3*h),n("L",-.25*h,.3*h),n("R",-.1*h,.15*h),e.heat(1+.8*h)}if(l==="die"){let c=us(o/1.6),h=us((o-.7)/1.6);t.hips.position.y-=1.9*h,t.spine.rotation.x=.3*c,t.chest.rotation.set(.22*c,0,.16*h),s("L",-.75*c,.7*c,.45*h),s("R",.55*c,-.9*c,.3*h),t.head.rotation.set(.35*c,.3*h,0),t.jaw.rotation.x=.5*c,n("L",-.9*h,1.3*h),n("R",-.7*h,1.1*h)}},e.pose(0),i}var Pb={ok:0,hurt:1,broken:2};function eo(i=18){let e=new Qt,t={},n=e.userData;return n.parts={},n.setState=s=>{let r=Pb[s];t[s]??=(()=>{let a=ni(ii("prop.barricade",{w:i,st:r}));return e.add(a),a})();for(let a in t)t[a].visible=a===s;n.state=s,n.body=t[s].userData.body,n.tris=t[s].userData.tris,n.fxTris=t[s].userData.fxTris},n.setState("ok"),e}function to(){let i=ni(ii("prop.relay")),e=i.userData,t=e.parts,n=!0;return e.setLit=s=>{n=s,t.lit.scale.setScalar(s?1:1e-4),t.dark.scale.setScalar(s?1e-4:1)},e.tick=s=>{n||t.dark.scale.setScalar(Math.max(1e-4,us((Math.sin(s*Mb*1.25)+.55)*2)))},e.setLit(!0),i}function no(i=15.5,e=.2){return ni(ii("landmark.respawn",{r:i,y:e}))}var io={tank(i,e,t,n,s){let r=e.pick(et.tanks),a=e()<.4?2:1;i.push(t,n,s,e()*3),i.box("metal",et.dark,0,0,0,a*1.7,.5,1.5);for(let o=0;o<a;o++){let l=(o-(a-1)/2)*1.7;i.add("soft","cyl",r,l,.5,0,1.45,1.55,1.45),i.add("soft","cone",r,l,2.05,0,1.45,.3,1.45),i.add("soft","cyl6",et.dark,l,2.25,0,.45,.14,.45)}i.pop()},ac(i,e,t,n,s){i.push(t,n,s,e.pick([0,0,1.57]));for(let r=0,a=1+Math.floor(e()*2.4);r<a;r++)i.box("metal","#c2bca9",(r-(a-1)/2)*1.35,.12,0,1.15,.85,.8),i.add("metal","cyl",et.dark,(r-(a-1)/2)*1.35,.97,0,.62,.03,.62);i.pop()},hut(i,e,t,n,s,r){i.box("wall",r,t,n,s,2.7,2.4,2.6),i.box("wall",et.trim,t,n+2.4,s,3,.14,2.9),i.box("metal",e.pick([et.shutter,"#6d3f28","#4a5f66"]),t,n,s+1.32,.9,1.9,.06),e()<.5&&io.dish(i,e,t+.6,n+2.5,s)},solar(i,e,t,n,s){for(let r=0,a=1+Math.floor(e()*2.5);r<a;r++)i.box("metal",et.solar,t,n+.45,s+(r-(a-1)/2)*1.5,2.3,.07,1.15,0,.42),i.box("metal",et.metal,t,n+.42,s+(r-(a-1)/2)*1.5,2.4,.05,1.22,0,.42)},dish(i,e,t,n,s){i.box("metal",et.dark,t,n,s,.08,.7,.08),i.push(t,n+.85,s,2.2+e()*.8,.9),i.add("metal","cyl","#cfc8b6",0,0,0,1.15,.07,1.15),i.box("metal",et.dark,0,.05,0,.05,.5,.05),i.pop()},wash(i,e,t,n,s){let a=e.pick([0,1.57,.3]);i.push(t,n,s,a);for(let l of[-1,1])i.box("metal",et.dark,l*3.6/2,0,0,.08,1.9,.08);i.box("metal",et.dark,0,1.82,0,3.6,.03,.03);let o=-3.6/2+.35;for(;o<3.6/2-.5;){let l=e.range(.45,.95);i.box("cloth",e.pick(et.cloth),o+l/2,1.8-e.range(.8,1.3),0,l,e.range(.8,1.2),.03,0,e.range(-.12,.12)),o+=l+.12}i.pop()},shade(i,e,t,n,s){let r=e.pick(et.awning),a=3.4,o=2.6,l=8,c=e.pick([0,0,1.57]),h=e.range(-.08,.08),u=e()<.4;i.push(t,n,s,c);for(let f of[-1,1])for(let d of[-1,1])i.box("soft",et.wood,f*a/2*.94,0,d*o/2*.94,.09,2.05,.09);for(let f=0;f<l;f++)i.box("cloth",u||f%2?r:et.white,(f-l/2+.5)*a/l,2.05,0,a/l,.05,o,0,h);i.box("soft",e.pick(et.cloth),0,0,0,2,.06,1.5),i.pop()},junk(i,e,t,n,s){for(let r=0,a=2+Math.floor(e()*4);r<a;r++){let o=e.range(.4,.85);i.box("soft",e.pick([et.crate,et.wood,"#7d7565","#5f6f70","#8b5a3a"]),t+e.range(-.9,.9),n,s+e.range(-.9,.9),o*1.2,o*e.range(.6,1.1),o,e()*3)}},mat(i,e,t,n,s){i.box("soft",e.pick(et.cloth),t,n,s,e.range(1.6,2.6),.04,e.range(1,1.7),e()*.5)},mast(i,e,t,n,s){i.box("metal",et.dark,t,n,s,.07,3.6,.07);for(let r=0;r<4;r++)i.box("metal",et.dark,t,n+2+r*.4,s,1.4-r*.2,.04,.04)}},Ib=["tank","tank","tank","ac","ac","ac","ac","hut","solar","dish","dish","wash","shade","junk","junk","mat","mast"];function $u(i,e,t,n,s,r,a=1){if(e()<(a?.1:.24)){let d=Math.max(3,Math.round(t/1.05)),m=e.pick(["#7f8f94","#8d8a80","#94694c","#6f8288"]);for(let g=0;g<d;g++)i.box("metal",e()<.16?e.pick(["#a05a38","#b0a995","#5f7a84"]):m,(g-(d-1)/2)*t/d,s+.1+g%2*.05,0,t/d*.96,.07,n+.5,0,.012*(g%3-1));a&&io.tank(i,e,t*.25,s+.2,n*.2);return}i.box("wall",e.pick(et.roofs),0,s,0,t-.3,.1,n-.3);let o=e()<.6?et.trim:r,l=e.range(.55,1);for(let d of[-1,1])i.box("wall",o,0,s,d*(n/2-.15),t+.12,l,.32),i.box("wall",o,d*(t/2-.15),s,0,.32,l,n+.12);let c=Math.max(1,Math.floor((t-2.4)/3.7)),h=Math.max(1,Math.floor((n-2.4)/3.7)),u=[];for(let d=0;d<c;d++)for(let m=0;m<h;m++)u.push([(d-(c-1)/2)*(t-2.4)/c,(m-(h-1)/2)*(n-2.4)/h]);for(let d=u.length-1;d>0;d--){let m=Math.floor(e()*(d+1));[u[d],u[m]]=[u[m],u[d]]}let f=Math.max(1,Math.round(u.length*(a?e.range(.38,.6):.2)));for(let d=0;d<f;d++)io[d===0&&a&&t>9&&n>9?"hut":e.pick(Ib)](i,e,u[d][0]+e.range(-.35,.35),s+.1,u[d][1]+e.range(-.35,.35),r)}function ju(i,e,t,n,s,r){for(let[a,o,l]of[[t,n/2,0],[n,t/2,Math.PI/2],[n,t/2,-Math.PI/2]]){i.push(0,0,0,l);let c=Math.round(a/3);for(let h=1;h<s;h++)for(let u=0;u<c;u++){let f=(u+.5)*3-a/2,d=e(),m=h*3.2;if(d<.13){i.box("wall",et.trim,f,m+.35,o+.5,2.5,.14,1.05);let g=e()<.45;if(g)i.box("wall",r,f,m+.49,o+.98,2.5,.72,.1);else{i.box("metal",et.dark,f,m+1.24,o+.98,2.5,.06,.06);for(let p=0;p<=8;p++)i.box("metal",et.dark,f-1.22+p*.305,m+.49,o+.98,.035,.78,.035)}for(let p of[-1,1])i.box(g?"wall":"metal",g?r:et.dark,f+p*1.22,m+.49,o+.5,.07,g?.72:.8,1);e()<.55&&i.box("cloth",e.pick(et.cloth),f+e.range(-.6,.6),m+.45,o+1.06,e.range(.7,1.1),.85,.04)}else d<.22?i.box("metal","#c6c0ad",f+(e()<.5?-.55:.5),m+.12,o+.22,.85,.55,.42):d<.26&&i.box("cloth",e.pick(et.cloth),f,m+.2,o+.07,1.1,.9,.04)}i.pop()}}function Ns(i,e,t,n,s=1){let r=e.range(6.2,8.6)*s,a=e.range(0,.9),o=e()*6.283,l=.1,c=t,h=n;for(let b=0;b<5;b++){let _=(b+1)/5,w=t+Math.cos(o)*a*_*_,E=n+Math.sin(o)*a*_*_;i.add("soft","cyl6",b%2?"#8a6f50":"#735a3f",(c+w)/2,l+r*b/5,(h+E)/2,.42-_*.14,r/5+.05,.42-_*.14,b),c=w,h=E}let u=i.parts.leaf??={p:[],n:[],c:[]},f=new ve,d=new F,m=new F,g=new F,p=(...b)=>{m.set(b[3]-b[0],b[4]-b[1],b[5]-b[2]),g.set(b[6]-b[0],b[7]-b[1],b[8]-b[2]),d.crossVectors(m,g).normalize(),d.y<0&&d.negate(),u.p.push(...b);for(let _=0;_<3;_++)u.n.push(d.x,d.y,d.z),u.c.push(f.r,f.g,f.b)},x=l+r,y=11;for(let b=0;b<y;b++){let _=b/y*6.283+e.range(-.2,.2),w=e.range(2.5,3.4)*s,E=b>8&&e()<.6,v=E?-.2:e.range(.35,.95),S=Math.cos(_),P=Math.sin(_),R=I=>[c+S*w*I,x+v*w*.55*I-(E?1.6:1.15)*w*.42*I*I,h+P*w*I];f.set(E?"#8d7440":e.pick(et.leaf)).multiplyScalar(e.range(.85,1.25));let N=7;for(let I=0;I<N;I++){let H=.08+I/N*.92,D=R(H),G=R(Math.min(1,H+.16)),X=.78*s*Math.sin(Math.min(1,H*1.15+.16)*2.7)+.06;for(let V of[-1,1])p(...D,...G,D[0]+(G[0]-D[0])*1.5-P*X*V,D[1]-.24*s,D[2]+(G[2]-D[2])*1.5+S*X*V)}}}function so(i,e,t,n,s){for(let r=0;r<4;r++)i.add("leaf","rock",e.pick(["#6a7040","#77753f","#59633a"]),t+e.range(-.6,.6)*s,.4*s,n+e.range(-.6,.6)*s,e.range(.9,1.5)*s,e.range(.7,1.1)*s,e.range(.9,1.5)*s,e()*3)}var Fc={crates(i,e){for(let t=0,n=2+Math.floor(e()*4);t<n;t++)i.box("soft",e.pick([et.crate,"#8f6a42","#b08a58"]),t<3?(t-1)*.95:-.4,t<3?0:.7,e.range(-.15,.15),.85,.7,.75,e.range(-.2,.2))},drums(i,e){for(let t=0;t<3;t++)i.add("metal","cyl",e.pick(["#3f6679","#7a4426","#8a8a7c","#a8402c"]),(t-1)*.72,0,t%2*.3,.62,.92,.62)},bags(i,e){for(let t=0;t<6;t++)i.add("soft","ball1",e.pick(et.sand),e.range(-.9,.9),.18+(t>3?.3:0),e.range(-.4,.4),.9,.42,.55,e()*3)},rubble(i,e){for(let t=0;t<4;t++)i.box("wall",e.pick(["#a99a80","#96866c","#a8694a"]),e.range(-1,1),0,e.range(-.6,.6),e.range(.3,.8),e.range(.15,.4),e.range(.3,.6),e()*3,e.range(-.3,.3))}};function Oc(i,e,t=0){for(let n=0;n<3;n++)for(let s=0;s<5-(n===2);s++)i.add("soft","ball1",e.pick(et.sand),(s-2+(n%2?.45:0))*.78,.2+n*.32,e.range(-.05,.05),.92,.44,.56,e.range(-.12,.12));i.box("soft",et.crate,.2,0,-t*1.3||1.2,1.1,.6,.7,.2)}function Bc(i,e,t){i.box("soft",et.dark,e-1,.19,t-.5,.09,7.4,.09);for(let n=0;n<4;n++)i.box("cloth","#e0862c",e-.72+n*.5,6.05-n*.05,t-.5+Math.sin(n*1.4)*.12,.52,1.35-n*.12,.03,Math.cos(n*1.4)*.35)}function zc(i,e){i.box("soft","#171412",0,.3,0,1.9,.6,4.3),i.add("soft","hull","#1d1815",0,.9,-.2,1.7,.6,2.4);for(let t=0;t<7;t++)i.box("soft",e.pick(["#231d18","#3a2f26"]),e.range(-2.6,2.6),0,e.range(-3,3),e.range(.4,1.2),e.range(.1,.5),e.range(.4,1),e()*3)}function kc(i,e){let t="#ffffff";for(let o of[-1,1])for(let l of[-1,1])i.box("soft",et.wood,o*(2.7/2-.08),0,l*(2.1/2-.12),.08,l>0?2.1:2.55,.08);for(let o=0;o<8;o++){let l=(o-4+.5)*.3375;i.box(o%2?"dye":"cloth",o%2?t:et.white,l,2.3,.05,.3375,.05,2.1+.35,0,.19),i.box(o%2?"dye":"cloth",o%2?t:et.white,l,1.88,2.1/2+.21,.3375,.27,.04)}i.box("soft",et.wood,0,0,.15,2.7-.3,.75,1.25);for(let o=0;o<4;o++)for(let l=0;l<2;l++){let c=(o-1.5)*.6,h=-.12+l*.6;i.box("soft","#9a7348",c,.75+(1-l)*.14,h,.56,.16,.54,0,.12),i.box("soft",e.pick(["#a8321f","#c06a1f","#5d7a2c","#c9a03a","#7d2f3f","#6f8a3a"]),c,.86+(1-l)*.14,h,.47,.1,.45,0,.12)}i.box("soft",et.crate,2.7/2+.35,0,.5,.6,.5,.6,.3)}var jm=i=>Math.floor(i/3)*3;function Hc(i,e,t,n,s,r,a={}){let o=r*3.2,{R2:l}=a;if(a.day){let c=a.col??l.pick(e.plaster);if(i.box("facade",c,0,0,0,n,o,s),l()<.6&&i.box("wall",e.trim,0,3.12,0,n+.24,.16,s+.24),$u(i,l,n,s,o,c,!a.plain),a.plain||ju(i,l,n,s,r,c),a.plain)return}if(a.day||(i.box("facade",a.col??t.pick(e.walls),0,0,0,n,o,s),i.box("wall",e.trim,0,3.15,0,n+.5,.2,s+.5)),a.plain)i.box("wall",a.roof??e.roof,0,o,0,n,.4,s);else{a.day||Cm(i,e,t,n,s,o),r>7&&(i.box("facade",e.walls[4],0,o,0,jm(n*.5),6.4,jm(s*.5)),i.box("metal",e.dark,0,o+6.4,0,.2,9,.2),i.add("glow","ball",ne.mastRed,0,o+15.4,0,.7,.7,.7));for(let c=0;c<4;c++)if(t()<.6){let h=c%2?1:-1,u=c<2?n:s,f=(Math.floor(t()*(u/3-2))+1.5)*3-u/2,d=t.pick(e.awning),m=8;i.push(c<2?f:h*n/2,0,c<2?h*s/2:f,c<2?h>0?0:Math.PI:h*Math.PI/2);for(let g=0;g<m;g++)i.box("cloth",g%2?d:e.white,(g-m/2+.5)*.66,2.7,.8,.66,.09,1.7,0,.32);i.pop()}if(t()<.3){let c=t()<.5?-1:1;i.box("metal",e.dark,c*n/2,4.5,s/2+.7,.4,Math.min(o-5,9),1.4),i.box("glow",t.pick(e.neon),c*n/2,4.8,s/2+.7,.52,Math.min(o-5.6,8.4),1)}}}function Gc(i,e,t){i.push(t.x,.18,t.z),i.add("wall","cyl",e.concrete,0,0,0,t.r*2,.6,t.r*2),i.add("wall","cyl",e.trim,0,.6,0,20,.6,20),i.box("facade",ne.towerHouse,0,0,0,12,9.6,12),i.pop(),i.push(t.x,9.8,t.z),i.box("wall",e.trim,0,0,0,13,.6,13);for(let n=0;n<7;n++){let s=7.6-n*.55;i.add("tower","cyl",n%2?ne.towerRed:ne.towerPale,0,.6+n*4,0,s,4,s)}i.add("metal","cyl",e.dark,0,28.6,0,7,.4,7),i.add("metal","ring",e.dark,0,29.9,0,6.8,1,6.8),i.add("glow","cyl",ne.beacon,0,29,0,3,3.4,3);for(let n=0;n<8;n++){let s=n*Math.PI/4;i.box("metal",e.dark,Math.cos(s)*1.8,29,Math.sin(s)*1.8,.16,3.4,.16)}i.add("tower","cone",ne.towerRed,0,32.4,0,5,2.6,5),i.pop()}function Vc(i,e,t,n,s){for(let r=-3;r<=3;r++)for(let a=0;a<(Math.abs(r)<2?2:1);a++)i.box("metal",e.pick([ne.crateRed,ne.crateTeal,ne.crateOchre,ne.crateGrey]),t+(s?0:r*2.7),a*2.6,n+(s?r*2.7:0),s?6.1:2.6,2.5,s?2.6:6.1,e.range(-.06,.06))}function Wc(i,e,t,n,s,r,a){let o=s===a,l=Math.hypot(r-n,a-s),c=Math.max(1,Math.round(l/2.6));for(let h=0;h<c;h++){let u=(h+.5)/c,f=n+(r-n)*u,d=s+(a-s)*u,m=t.range(-.04,.04),g=t.range(2.2,2.6);i.box("metal",t.pick([ne.fenceA,ne.fenceB,ne.fenceC,ne.fenceD]),f,0,d,o?l/c-.08:.1,g,o?.1:l/c-.08,m,m),i.box("metal",e.dark,f+(o?l/c/2:0),0,d+(o?0:l/c/2),.14,2.9,.14)}i.box("metal",e.dark,(n+r)/2,2,(s+a)/2,o?l:.08,.08,o?.08:l),i.box("wall",e.barrier[0],(n+r)/2,0,(s+a)/2,o?l:.7,.5,o?.7:l)}function Xc(i){let e=ne.white;i.box("metal",e,0,.42,0,1.85,.62,4.3),i.add("metal","hull",e,0,1.02,-.25,1.72,.66,2.6),i.add("glass","hull",ne.carGlass,0,1.08,-.25,1.76,.5,2.5),i.box("soft",ne.carUnder,0,.36,0,1.9,.2,4.4);for(let t of[-1,1])for(let n of[-1,1])i.add("soft","cyl",ne.carTyre,t*.72,.36,n*1.35,.72,.26,.72,0,0,-t*Math.PI/2);for(let t of[-1,1])i.box("glass",ne.carLamp,t*.65,.66,2.13,.36,.18,.08),i.box("glass",ne.carTail,t*.65,.68,-2.13,.36,.16,.08)}function e0(i,e){let t=Ot(7171),n=[],{BX:s,BZ:r,GATES:a,TOWER:o}=Ge,l=[],c=(u,f,d)=>!l.some(m=>Math.hypot(m[0]-u,m[1]-f)<m[2]+d);for(let u of e)l.push([u.foot?.[0]??u.p[0],u.foot?.[1]??u.p[2],1.3]);for(let u of Ge.zones)l.push([...u.relay,4.5]);let h=(u,f,d)=>{c(u,f,1)&&(Ns(i,t,u,f,d),l.push([u,f,1.1]))};s.forEach(([u,f],d)=>r.forEach(([m,g],p)=>{let x=d===Ge.PARK[0]&&p===Ge.PARK[1],y=Ge.zoneAt((u+f)/2,(m+g)/2)===Ge.CORE_ZONE;for(let[b,_,w,E,v]of[[1,u,f,g,0],[1,u,f,m,Math.PI],[0,m,g,f,Math.PI/2],[0,m,g,u,-Math.PI/2]]){let S=v===0||v===Math.PI/2?-1:1;if(!(Math.abs(E)>196)){for(let P=_+9+t()*8;P<w-7;P+=t.range(19,30))h(b?P:E+S*1.1,b?E+S*1.1:P,.92);if(t()<(y?.9:x?.3:.52)){let P=3+Math.floor(t()*5),R=_+6+t()*Math.max(0,w-_-12-P*3.1);for(let N=0;N<P;N++){let I=R+N*3.1,H=b?I:E+S*1.75,D=b?E+S*1.75:I;I>w-6||!c(H,D,1.5)||a.some(G=>Math.hypot(H-G.x,D-G.z)<24)||Math.hypot(H-o.x,D-o.z)<32||Math.abs(H)>181||D<-181||(n.push({x:H,z:D,ry:v+t.range(-.06,.06),c:Math.floor(t()*5)}),l.push([H,D,1.7]))}}for(let P=_+4;P<w-4;P+=t.range(9,22)){let R=b?P:E+S*t.range(.8,2.6),N=b?E+S*t.range(.8,2.6):P;if(!c(R,N,1))continue;l.push([R,N,1]);let I=t();i.push(R,.19,N,t()*3),Fc[I<.4?"crates":I<.62?"drums":I<.8?"bags":"rubble"](i,t),i.pop()}}}if(y)for(let b=u+9;b<f-8;b+=5.2)for(let _=m+9;_<g-8;_+=6.4)Math.hypot(b-o.x,_-o.z)<46||(d+p)%2||!c(b,_,1.8)||t()<.12||(n.push({x:b,z:_,ry:t.range(-.05,.05),c:Math.floor(t()*5)}),l.push([b,_,1.8]))}));for(let u of a)for(let f of[-1,1]){let d=u.half+2.4,m=u.x-u.d[0]*9+Math.abs(u.d[1])*f*d,g=u.z-u.d[1]*9+Math.abs(u.d[0])*f*d;!Ge.walkable(m,g)||u.side==="S"||(i.push(m,.19,g,u.d[0]?Math.PI/2:0),Oc(i,t,u.d[1]),i.pop())}for(let u of Ge.zones)Bc(i,...u.relay);return n}var Qu=[[-34,-238,1],[31,-266,1.25],[101,-236,.9],[236,-38,1.1],[246,36,.9],[232,100,.8],[-238,40,1.1],[-252,-108,1.2],[-104,176,1],[22,196,1.2],[112,182,.85]];function t0(i){let e=Ot(5);for(let[t,n,s]of Qu)i.push(t,0,n,e()*3,0,0,s),zc(i,e),i.pop()}var Qm=["#b8382a","#2c6598","#3b7d4a","#c8912f","#c9c0a8"];function n0(i,e){let t=new zn;kc(t,Ot(99));let n=e.length,s=Object.keys(t.parts).map(l=>{let c=new Ti(t.geometry(l),xn[l==="dye"?"cloth":l],n);return c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,i.add(c),[l,c]}),r=new vt,a=new ve,o=l=>{let c=e[l];r.position.set(c.x,.19,c.z),r.rotation.set(c.flat?.05:0,c.ry+(c.flat?.35:0),c.flat?-.06:0),r.scale.set(c.flat?1.18:1,c.flat?.1:1,c.flat?1.15:1),r.updateMatrix();for(let[,h]of s)h.setMatrixAt(l,r.matrix),h.instanceMatrix.needsUpdate=!0};return e.forEach((l,c)=>{s.find(h=>h[0]==="dye")[1].setColorAt(c,a.set(Qm[l.c%Qm.length])),o(c)}),{list:e,crush(l,c,h){let u=null;for(let f=0;f<n;f++){let d=e[f];if(d.flat)continue;let m=d.x-l,g=d.z-c,p=h+1;m*m+g*g<p*p&&(d.flat=!0,o(f),u=d)}return u},reset(){e.forEach((l,c)=>{l.flat&&(l.flat=!1,o(c))})}}}function i0(i){let e=Eu,t=e/2,n=new Float32Array(e*e),s=new Float32Array(e*e),r=new Uint8Array(e*e*4),a=f=>Math.max(0,Math.min(e,Math.round(f+t)));for(let[f,d,m,g]of i)for(let p=a(m);p<a(g);p++)n.fill(1,p*e+a(f),p*e+a(d));let o=(f,d,m,g)=>{let p=1/(2*g+1);for(let x=0;x<e;x++){let y=0,b=_=>f[m===1?x*e+_:_*e+x];for(let _=0;_<g;_++)y+=b(_);for(let _=0;_<e;_++)_+g<e&&(y+=b(_+g)),_-g-1>=0&&(y-=b(_-g-1)),d[m===1?x*e+_:_*e+x]=y*p}};o(n,s,1,2),o(s,n,e,2),o(n,s,1,1),o(s,n,e,1);let l=(f,d)=>{let m=9;for(let[g,p]of d)m=Math.min(m,Math.abs(f-g)/p);return m},c=[],h=[];for(let f=0;f<e;f++)c.push(l(f+.5-t,Ge.RV)),h.push(l(f+.5-t,Ge.RH));for(let f=0;f<e;f++)for(let d=0;d<e;d++){let m=(f*e+d)*4,g=Math.min(c[d],h[f]),p=f-t;r[m]=Math.min(255,n[f*e+d]*255),r[m+1]=g<1.04&&(p<116||c[d]<1.04)?255:0,r[m+2]=Math.min(1,g)**2*255,r[m+3]=255}let u=new Wt(r,e,e);u.minFilter=Fn,u.magFilter=wt,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,hn.tGround.value=u}var Tt=nt?et:Tr.A.pal,qc=i=>Math.ceil(i/3)*3,ef=i=>Math.floor(i/3)*3;Object.assign(cn,{min:[-264,0,-264],size:[528,20,528],cell:2});var tf=(i,e)=>{let t=Ge.zoneAt(i,e);return t===255?Mm:t},Rr=(i,e,t)=>e.some(([n,s])=>Math.abs(i-n)<s+t),ro=(i,e)=>{let t=!1;for(let[n,s]of Ge.BX)if(i>n&&i<s){t=!0;break}if(!t)return 0;for(let[n,s]of Ge.BZ)if(e>n&&e<s)return .19;return 0};var s0=134;function Db(i,e,t){let n=0;for(let s of Object.keys(e.parts)){let{p:r,n:a,c:o}=e.parts[s],l=new Map,c=xn[s]??xn.soft,h=s==="glow"||s==="facade"||s==="tower";for(let u=0;u<r.length;u+=9){let f=(r[u]+r[u+3]+r[u+6])/3,d=(r[u+2]+r[u+5]+r[u+8])/3,m=Math.floor((f+402)/s0)*100+Math.floor((d+402)/s0),g=l.get(m);g||l.set(m,g=[]),g.push(u)}for(let u of l.values()){let f=u.length*3,d=new Float32Array(f*3),m=new Int8Array(f*4),g=new Uint16Array(f*4),p=h?new Uint8Array(f):null,x=0;for(let _ of u){let w=h?t(s,(r[_]+r[_+3]+r[_+6])/3,(r[_+1]+r[_+4]+r[_+7])/3,(r[_+2]+r[_+5]+r[_+8])/3):0;for(let E=0;E<3;E++,x++){let v=_+E*3;for(let S=0;S<3;S++)d[x*3+S]=r[v+S],m[x*4+S]=Math.round(a[v+S]*127),g[x*4+S]=Math.min(1,o[v+S])*65535;g[x*4+3]=65535,p&&(p[x]=w)}}let y=new Et;y.setAttribute("position",new St(d,3)),y.setAttribute("normal",new St(m,4,!0)),y.setAttribute("color",new St(g,4,!0)),p&&y.setAttribute("aZ",new St(p,1));let b=new _t(y,c);b.castShadow=s!=="glow"&&s!=="ground"&&s!=="water",b.receiveShadow=!0,b.matrixAutoUpdate=!1,b.updateMatrix(),i.add(b),n+=u.length;for(let _ of Object.values(y.attributes))_.onUpload(function(){this.array=null});y.computeBoundingSphere()}}return n}function r0(i,e){let t=Lb(i,e);for(;;){let n=t.next();if(n.done)return n.value}}function*Lb(i,e){let t=new zn,n=Ot(30303),s=[],r=[],{RV:a,RH:o,BX:l,BZ:c,CANAL:h,EDGE:u,GATES:f,TOWER:d}=Ge,m={sky:[]},g=Ot(4242),p=[];t.box("ground",Tt.asphalt,0,-.5,(h[0]-400)/2,800,.5,h[0]+400),t.box("ground",Tt.asphalt,0,-.5,(h[1]+400)/2,800,.5,400-h[1]),t.box("water",nt?Tt.water:"#1c2c34",0,-3.2,(h[0]+h[1])/2,800,.4,h[1]-h[0]);let x=[];{let C=-400;for(let L of Ge.BRIDGES)x.push([C,L.x-L.half]),C=L.x+L.half;x.push([C,400])}for(let C of h){t.box("wall",Tt.concrete,0,-3.2,C,800,3.4,.8);for(let[L,O]of x)t.box("wall",Tt.trim,(L+O)/2,.2,C,O-L,.75,.5)}for(let[C,L]of l)for(let[O,J]of c){let le=L-C,q=J-O,ue=(C+L)/2,z=(O+J)/2,j=Ge.zoneAt(ue,z)===Ge.CORE_ZONE;t.box("ground",Tt.curb,ue,0,z,le,.17,q),t.box("ground",j?Tt.paving:Tt.side,ue,.02,z,le-.5,.17,q-.5)}for(let[C,L]of a)for(let O=-u-96;O<112;O+=6)if(!Rr(O,o,5)&&(t.box("ground",Tt.lane,C,0,O,.18,.02,2.6),L>8))for(let J of[-1,1])t.box("ground",Tt.lane,C+J*4.5,0,O,.14,.02,2.6);for(let[C,L]of o)for(let O=-u-96;O<u+96;O+=6)if(!Rr(O,a,5)&&(t.box("ground",Tt.lane,O,0,C,2.6,.02,.18),L>8))for(let J of[-1,1])t.box("ground",Tt.lane,O,0,C+J*4.5,2.6,.02,.14);for(let[C,L]of a)for(let[O,J]of o)for(let le of[-1,1]){for(let q=-L+1;q<L;q+=1.1)t.box("ground",Tt.lane,C+q,0,O+le*(J+2),.5,.022,2.4);for(let q=-J+1;q<J;q+=1.1)t.box("ground",Tt.lane,C+le*(L+2),0,O+q,2.4,.022,.5)}for(let{x:C,half:L}of Ge.BRIDGES){let O=(h[0]+h[1])/2,J=h[1]-h[0];t.box("ground",Tt.asphalt,C,-.6,O,L*2+1,.65,J+2);for(let le=-9;le<=9;le+=6)t.box("ground",Tt.lane,C,.05,O+le,.18,.02,2.6);for(let le of[-1,1]){t.box("wall",Tt.trim,C+le*(L+.3),0,O,.6,1.1,J+3),t.box("wall",Tt.concrete,C,-3,O+le*5,L*2,2.5,1.6);for(let q of h)t.box("wall",Tt.trim,C+le*(L+.3),0,q,1.3,2.6,1.3),t.add("glow","ball",Tt.lamp,C+le*(L+.3),3,q,.8,.8,.8),s.push({p:[C+le*(L+.3),3,q],circ:tf(C+le*3,q)})}}yield;function y(C,L,O,J,le,q={}){let ue=le*3.2,z=L-C,j=J-O;z<6||j<6||(nt&&p.push([C,L,O,J]),t.push((C+L)/2,0,(O+J)/2),Hc(t,Tt,n,z,j,le,{...q,day:nt,R2:g}),t.pop())}for(let C of Ge.buildings)y(C.x0,C.x1,C.z0,C.z1,C.floors,C.kind==="hospital"?{col:nt?"#d9d0bc":"#9a978c"}:{});yield;{let{x:C,z:L,r:O}=Ge.helipad;t.add("ground","cyl","#55585a",C,.2,L,O*2,.06,O*2);for(let[J,le,q]of[[-3,1,8],[3,1,8],[0,6,1]])t.box("ground",Tt.lane,C+J,.27,L,le,.02,q)}{let C=Ge.park;for(let L=0;L<30;L++){let O=n.range(C.x0+5,C.x1-5),J=n.range(C.z0+5,C.z1-5);nt?L%3?Ns(t,n,O,J,n.range(.9,1.2)):so(t,n,O,J,n.range(1,1.7)):Ya(t,Tt,n,O,J,n.range(1,1.6))}}for(let C of Ge.lots)for(let L=0;L*3+3<C.x1-C.x0;L++)n()<.8&&r.push({x:C.x0+2+L*3,z:(C.z0+C.z1)/2+(L%2?5:-5),ry:L%2?0:Math.PI});let b=[[-400,-330],[-320,-270],[-260,-211],...l.map(([C,L])=>[C+5,L-5]),[211,260],[270,320],[330,400]],_=[[-400,-340],[-330,-275],[-265,-211],...c.slice(0,4).map(([C,L])=>[C+5,L-5]),[84,111],[152,205],[215,270],[280,340]];for(let[C,L]of b)for(let[O,J]of _){if(C>-u-1&&L<u+1&&O>-u-1&&J<116)continue;let le=Math.abs((C+L)/2)>u&&O>-200&&O<116;for(let q=qc(C);q<L-9;){let ue=12+Math.floor(n()*6)*3;L-q-ue<12&&(ue=ef(L)-q);let z=J-O>42&&n()<.7?qc(O+(J-O)*n.range(.35,.65)):0;for(let[j,Q]of z?[[qc(O),z-3],[z+3,ef(J)]]:[[qc(O),ef(J)]])if(n()<.9){let xe=Math.floor(n()*3)*3,Ne=nt?1+(n()<.3):O>140?1+Math.floor(n()*2):le?1+Math.floor(n()*3):2+Math.floor(n()*n()*7);y(q,q+ue,j+(n()<.5?xe:0),Q,Ne,{plain:!0,roof:n.pick(["#1c2024","#23262a","#171b1f","#282725"])})}q+=ue+(n()<.35?6:3)}}yield,Gc(t,Tt,d);let w=[d.x,40.6,d.z];for(let C=0;C<18;C++){let L=C/18*6.283;Math.abs(Math.cos(L))>.94||Math.abs(Math.sin(L))>.94||(nt?Ns(t,n,d.x+Math.cos(L)*27,d.z+Math.sin(L)*27,1.1):Ya(t,Tt,n,d.x+Math.cos(L)*27,d.z+Math.sin(L)*27,1))}let E=(C,L,O)=>{let J=[];wc(t,Tt,C,L,O,!0,J),s.push({p:J[0],circ:tf(C,L),foot:[C,L]})};for(let[C,L]of a)for(let O=-178,J=0;O<112;O+=27,J++)if(!Rr(O,o,3)){let le=J%2?1:-1;E(C+le*(L+.8),O,-le*Math.PI/2)}for(let[C,L]of o)for(let O=-178,J=0;O<182;O+=27,J++)if(!Rr(O,a,3)){let le=J%2?1:-1;E(O,C+le*(L+.8),le>0?Math.PI:0)}for(let C=-178;C<182;C+=22)Rr(C,a,2)||E(C,115,Math.PI);for(let C=0;C<150&&r.length<100;C++){let L=n()<.5,[O,J]=n.pick(L?a:o),le=n.range(-176,L?106:176),q=n.pick([-1,1])*(J-1.2);if(Rr(le,L?o:a,7)||f.some(j=>Math.hypot((L?O:le)-j.x,(L?le:O)-j.z)<34))continue;let ue=L?O+q:le,z=L?le:O+q;Math.hypot(ue-d.x,z-d.z)<30||r.some(j=>Math.hypot(j.x-ue,j.z-z)<6)||r.push({x:ue,z,ry:(L?0:Math.PI/2)+n.range(-.1,.1)})}for(let[C,L,O]of Ge.BLOCKED)Vc(t,n,C,L,O);for(let[C,L,O,J]of Ge.fences)Wc(t,Tt,n,C,L,O,J);let v=(C,L)=>Math.abs(C)<u+1&&L>-u-1&&L<146;yield;let S=nt?e0(t,s):null;nt&&(t0(t),i0(p)),yield;let P=Db(i,t,(C,L,O,J)=>C==="tower"?qa:Math.hypot(L-d.x,J-d.z)<8&&O>30?qa:v(L,J)?tf(L,J):Au),R=s.map(({p:C,circ:L})=>({p:C,circ:L,c:"#ff9d45",k:C[1]>5?290:90,r:34,...C[1]>5?{to:[C[0],0,C[2]],ang:1.2,pen:.7}:{}}));f.forEach((C,L)=>{let[O,J]=C.d;for(let le of[-1,1]){let q=C.half+3.5,ue=C.x-J*le*q+O*1.5,z=C.z+O*le*q+J*1.5;R.push({p:[ue,6,z],circ:bm+L,c:"#dfeaff",k:900,r:62,to:[ue+O*20+J*le*6,0,z+J*20-O*le*6],ang:.8,pen:.65})}});for(let[C,L]of[[0,13],[0,-13],[14,0],[-14,0]])R.push({p:[d.x+C,14,d.z+L],circ:qa,c:"#ffd9a0",k:420,r:60});yield;let N=nt?{power:new Float32Array(Cr).fill(1),set(C,L){this.power[C]=L},flush(){}}:Em(R,Ge.zoneAt),I=Tm(s.filter(C=>C.p[1]>5));nt||i.add(I);let H=Am([...s.map(({p:C,circ:L})=>({p:C,circ:L,c:"#ff9d45",k:.55,w:.9,l:3.6})),...s.filter(C=>C.p[2]>112).map(({p:C,circ:L})=>({p:[C[0],C[1]+3,C[2]],circ:L,c:"#ff9d45",k:.9,w:1.2,l:7})),{p:w,circ:qa,c:"#fff0c8",k:1.1,w:3,l:12}]);nt||i.add(H),yield;{let L=new Uint8Array(409600).fill(0);for(let J=0;J<640;J++)for(let le=0;le<640;le++){let q=Ge.cellOf(le-320,J-320);L[J*640+le]=Ge.grid.walk[q]||Math.hypot(le-320-d.x,J-320-d.z)<d.r+2?255:0}for(let J of Ge.buildings)for(let le=Math.max(0,Math.floor(J.z0+320));le<J.z1+320;le++)L.fill(0,le*640+Math.floor(J.x0+320),le*640+Math.floor(J.x1+320));let O=new Wt(L,640,640,Ni);O.magFilter=O.minFilter=wt,O.unpackAlignment=1,O.needsUpdate=!0,Yt.tWalk.value=O}let D=f.map(C=>{let L=eo(C.half*2+8),O=L.userData;for(let J of["broken","hurt","ok"])O.setState(J);return L.position.set(C.x+C.d[0]*.7,0,C.z+C.d[1]*.7),L.rotation.y=Math.atan2(C.d[0],C.d[1]),i.add(L),L.traverse(J=>{J.castShadow=nt&&!!J.isMesh&&!J.material.transparent}),L}),G=Ge.zones.map(C=>{let L=to();return L.position.set(C.relay[0],ro(...C.relay),C.relay[1]),i.add(L),L.traverse(O=>{O.castShadow=nt&&!!O.isMesh&&!O.material.transparent}),L}),X=no(15.5,.2);X.position.set(d.x,0,d.z),X.traverse(C=>{C.castShadow=!1}),i.add(X);let V=Nb(i,r,n);return{market:nt?n0(i,S):null,power:N,gates:D,relays:G,mark:X,beacon:w,cones:I,wetLights:H,fleet:V,tris:P,lamps:s}}function Nb(i,e,t){let n=new zn({cyl:"cyl6"});Xc(n);let s=e.length,r=Object.keys(n.parts).map(u=>{let f=new Ti(n.geometry(u),xn[u],s);return f.receiveShadow=!0,f.castShadow=nt,f.frustumCulled=!1,i.add(f),[u,f]}),a=new ve,o=new vt,l=u=>{let f=e[u];o.position.set(f.x,f.y,f.z),o.rotation.set(0,f.ry,f.tilt),o.scale.set(1,f.flat,1),o.updateMatrix();for(let[,d]of r)d.setMatrixAt(u,o.matrix),d.instanceMatrix.needsUpdate=!0};e.forEach((u,f)=>{u.y=ro(u.x,u.z),u.tilt=0,u.flat=1,r.find(d=>d[0]==="metal")[1].setColorAt(f,a.set(t.pick(Tt.cars))),l(f)});let c=null,h=()=>{if(c)return c;c=new Map;for(let u of e)for(let f=Math.floor((u.x-3)/8);f<=Math.floor((u.x+3)/8);f++)for(let d=Math.floor((u.z-3)/8);d<=Math.floor((u.z+3)/8);d++){let m=f*1e3+d;c.has(m)?c.get(m).push(u):c.set(m,[u])}return c};return{list:e,shove(u,f,d){let m=!1;for(let g=0;g<s;g++){let p=e[g],x=p.x-u,y=p.z-f,b=d+1.5,_=x*x+y*y;if(_>b*b||p.flat<1)continue;let w=Math.sqrt(_)||.01,E=b-w,v=p.x+x/w*E,S=p.z+y/w*E;Ge.unitFree(v,S,1.2)&&!p.stuck?(p.x=v,p.z=S,p.ry+=(x*Math.cos(p.ry)-y*Math.sin(p.ry)>0?1:-1)*E*.18,p.y=ro(v,S)):(p.stuck=!0,p.flat=.42,p.tilt=.07,m=!0),c=null,l(g)}return m},solid(u,f){let d=h().get(Math.floor(u/8)*1e3+Math.floor(f/8));if(d)for(let m of d){let g=u-m.x,p=f-m.z,x=Math.sin(m.ry),y=Math.cos(m.ry);if(Math.abs(g*y-p*x)<1.1&&Math.abs(g*x+p*y)<2.4)return!0}return!1}}}var nf={high:{px:37e5,aa:4,bloom:!0,dust:1,shadow:4096,cast:!0,moon:!0,sunGap:.3},mid:{px:21e5,aa:2,bloom:!0,dust:.6,shadow:4096,cast:!0,moon:!0,sunGap:.3},pad:{px:15e5,aa:2,bloom:!1,dust:.3,shadow:1024,cast:!1,moon:!1,sunGap:2},low:{px:1e6,aa:0,bloom:!1,dust:.3,shadow:1024,cast:!1,moon:!1,sunGap:2}},a0=30,ao=Math.tan(a0*Math.PI/360),sf=55*Math.PI/180,Ub=64*Math.PI/180;function o0(i){let e=nf[i],t=1,n=1,s=1,r=new Ua({antialias:!1,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=ns,r.domElement.id="view",document.body.prepend(r.domElement),r.info.autoReset=!1;let a=new oi,o=new jt(a0,1,20,900);o.layers.enable(1);let l=new gc(r,new Rt(4,4,{type:It,samples:e.aa}));l.addPass(new xc(a,o));let c=new Er(new Ve(4,4),.2,.6,1.15),h=c.setSize.bind(c);c.setSize=(P,R)=>h(P/2,R/2),c.enabled=e.bloom,l.addPass(c);let u={ex:{value:1.5},vg:{value:.85},hurt:{value:0},day:{value:0},sat:{value:.92},tDiffuse:{value:null}},f=new wr(new mt({uniforms:u,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float ex,vg,hurt,day,sat;varying vec2 vUv;float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 q=vUv-.5;vec3 c=texture2D(tDiffuse,vUv).rgb*ex;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c+=vec3(-.004,.002,.012)*(1.-l)*(1.-day);c*=1.-dot(q,q)*vg;c=mix(c,vec3(.42,.02,.01)*(l+.12),hurt*smoothstep(.12,.55,dot(q,q)*1.6));c=clamp(c,0.,1.);
      c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(hash(vUv*991.)-.5)*.022;gl_FragColor=vec4(c,1.);}`}));f.uniforms=f.material.uniforms=u,l.addPass(f);function d(){n=innerWidth,s=innerHeight;let P=Math.min(devicePixelRatio,Math.sqrt(e.px/(n*s)))*t;r.setPixelRatio(P),r.setSize(n,s),l.setPixelRatio(P),l.setSize(n,s),o.aspect=n/s,o.updateProjectionMatrix(),m.fit()}let m={x:0,z:0,d:200,zoom:1,map:0,wantMap:!1,base:190,shake:0,pitch:sf,focus:new F,radius:60,fit(){let P=10.4*Math.pow(s/1080,.4)*(e.dprHint??1);this.base=s/(2*ao*P),this.whole=Math.max(430/(2*ao),470/(2*ao*(n/s)))*.99},update(P,R,N,I){let H=I?1:1-Math.exp(-P*5.5);this.x+=(R-this.x)*H,this.z+=(N-this.z)*H;let D=I?1:1-Math.exp(-P*5);this.map+=((this.wantMap?1:0)-this.map)*D,this.map<.002&&(this.map=0);let G=this.map*this.map*(3-2*this.map),X=this.base*this.zoom,V=X*Math.pow(this.whole/X,G),ce=sf+(Ub-sf)*G,C=this.x*(1-G),L=this.z*(1-G)+-24*G;this.d+=(V-this.d)*(I?1:1-Math.exp(-P*10)),this.map>0&&(this.d=V),this.shake=Math.max(0,this.shake-P*2.2);let O=this.shake*this.shake*.9,J=performance.now()*.05;this.focus.set(C,0,L),o.position.set(C+Math.sin(J*1.3)*O,Math.sin(ce)*this.d+Math.cos(J)*O,L+Math.cos(ce)*this.d),o.lookAt(C,0,L),o.near=Math.max(8,this.d-170-200*G),o.far=this.d+420+500*G,o.updateProjectionMatrix(),o.updateMatrixWorld(),o.userData.px=2*ao/r.domElement.height,this.radius=this.d*ao*1.3}},g=[],p=new vt,x=[],y=new ci,b=new Xe,_=new on;p.matrixAutoUpdate=!1,p.name="still",a.add(p),p.updateMatrixWorld=()=>{for(let P of p.children)P.isGroup&&w.has(P)&&P.updateMatrixWorld()};let w=new Set;function E(P,R=0,N=!1){P.updateWorldMatrix(!0,!0),!R&&!P.geometry.boundingSphere&&P.geometry.computeBoundingSphere();let I=R?new F().setFromMatrixPosition(P.matrixWorld):P.geometry.boundingSphere.center.clone().applyMatrix4(P.matrixWorld);g.push({o:P,x:I.x,y:I.y,z:I.z,r:R||P.geometry.boundingSphere.radius*P.matrixWorld.getMaxScaleOnAxis()}),a.remove(P),P.parent=p,N?w.add(P):P.traverse(H=>{H.isSkinnedMesh&&!H.skeleton.fixed&&(H.skeleton.update(),H.skeleton.fixed=!0,H.skeleton.update=()=>{})})}function v(){let P=r.shadowMap.needsUpdate,R=l.passes[0].camera;y.setFromProjectionMatrix(b.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse));let N=0;for(let I of g)_.center.set(I.x,I.y,I.z),_.radius=I.r,(P||y.intersectsSphere(_))&&(x[N++]=I.o);x.length=N,p.children=x}let S=new F;return{renderer:r,scene:a,camera:o,composer:l,look:u,rig:m,resize:d,tiers:nf,get W(){return n},get H(){return s},get tier(){return e},bloom:c,setScale(P){t=P,d()},get scale(){return t},setTier(P){e=nf[P],c.enabled=e.bloom,this.setSamples(e.aa),d()},setSamples(P){for(let R of[l.renderTarget1,l.renderTarget2])R.samples!==P&&(R.samples=P,R.dispose())},get samples(){return l.renderTarget1.samples},ground(P,R,N){S.set(P/n*2-1,1-R/s*2,.5).unproject(o).sub(o.position);let I=(.3-o.position.y)/Math.min(-.05,S.y);return N.x=o.position.x+S.x*I,N.z=o.position.z+S.z*I,N},keep:E,render(){r.info.reset(),v(),l.render(),r.shadowMap.needsUpdate=!1},census(){let P={},R={},N=G=>{for(let X=G;X;X=X.parent)if(X.name)return X.name;return""},I=r.renderBufferDirect;r.renderBufferDirect=function(G,X,V,ce,C,L){let O=r.info.render,J=O.calls,le=O.triangles;I.call(r,G,X,V,ce,C,L);let q=[G===o?"scene":G.isOrthographicCamera?"pass":"other",N(C),C.isInstancedMesh?"Instanced"+C.count:C.type,ce.name||ce.type+ce.id,V.type==="InstancedBufferGeometry"?"inst":""].join(" "),ue=P[q]??={calls:0,tris:0,objs:new Set};ue.calls+=O.calls-J,ue.tris+=O.triangles-le,ue.objs.add(C.id)},this.render(),r.renderBufferDirect=I;let H=0,D=0;for(let G of a.children){let X=0,V=0;G.traverse(()=>X++),G.traverseVisible(()=>V++),H+=X,D+=V;let ce=`${G.name||G.type}${G.children.length?"+"+G.children.length:""}`,C=R[ce]??={of:0,nodes:0,visited:0};C.of++,C.nodes+=X,C.visited+=V}return{calls:Object.entries(P).map(([G,X])=>({k:G,calls:X.calls,tris:X.tris,objs:X.objs.size})).sort((G,X)=>X.calls-G.calls),nodes:H,visited:D,graph:Object.entries(R).sort((G,X)=>X[1].nodes-G[1].nodes).slice(0,14),programs:r.info.programs.length,textures:r.info.memory.textures,geometries:r.info.memory.geometries}}}}var l0=256,lt=Ot(77),Pr=class{constructor(e,t){this.max=e,this.n=t,this.a=new Float32Array(e*t),this.a.fill(-1e6),this.b=new ba(this.a,t),this.b.setUsage(nu),this.at=0,this.from=0,this.count=0}next(){let e=this.at*this.n;return this.at=(this.at+1)%this.max,this.count=Math.min(this.max,this.count+1),e}attr(e,t,n,s){e.setAttribute(t,new sa(this.b,n,s))}flush(){if(!this.count)return;let{b:e,n:t}=this;e.clearUpdateRanges(),this.count>=this.max?e.addUpdateRange(0,this.max*t):this.from+this.count<=this.max?e.addUpdateRange(this.from*t,this.count*t):(e.addUpdateRange(this.from*t,(this.max-this.from)*t),e.addUpdateRange(0,(this.from+this.count-this.max)*t)),e.needsUpdate=!0,this.from=this.at,this.count=0}};function af(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=e.createImageData(256,256),n=(o,l)=>{let c=Math.sin(o*127.1+l*311.7)*43758.5453;return c-Math.floor(c)},s=(o,l)=>{let c=Math.floor(o),h=Math.floor(l),u=o-c,f=l-h,d=u*u*(3-2*u),m=f*f*(3-2*f);return(n(c,h)*(1-d)+n(c+1,h)*d)*(1-m)+(n(c,h+1)*(1-d)+n(c+1,h+1)*d)*m},r=(o,l)=>s(o,l)*.5+s(o*2.1,l*2.1)*.27+s(o*4.3,l*4.3)*.15+s(o*8.7,l*8.7)*.08;for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=(l>>7)+(o>>7)*2,h=((l&127)-63.5)/63.5,u=((o&127)-63.5)/63.5,f=r(h*2+c*9,u*2),d=r(h*2+5,u*2+c*7),m=Math.hypot(h,u)+(f-.5)*.75,g=Math.min(1,Math.max(0,(.86-m)/.7)),p=(l+o*256)*4;t.data[p]=t.data[p+1]=t.data[p+2]=255,t.data[p+3]=255*g*g*(3-2*g)*Math.min(1,.45+1.1*r(h*3.4+d*2.4+c*5,u*3.4+f*2.4))*Math.min(1,Math.max(0,(1-Math.hypot(h,u))*6))}e.putImageData(t,0,0);let a=new Ms(i);return a.premultiplyAlpha=!1,a}var c0=0,oo=1,rf=2,h0=3,Fb=4,u0=5,Ob=6,Bb=7;var Us=9,f0="float hi=max(max(c.r,c.g),max(c.b,.001)),pa=clamp(hi*2.6,.3,1.);",zb=nt?"vec3 sm=mix(c,vec3(.115,.098,.082),smoothstep(0.,.30,u))*(.62+.62*smoothstep(-.7,.8,q.y-q.x*.4)+.35*(d-.5));gl_FragColor=vec4(sm*a,a*.92);return;":"gl_FragColor=vec4(mix(c,vec3(.030,.034,.042),smoothstep(0.,.45,u))*a,a*.85);return;",kb=[-1,-1,0,1,-1,0,1,1,0,-1,1,0],Hb={transparent:!0,depthWrite:!1,blending:Ii,blendSrc:hi,blendDst:Di},Yc=()=>{let i=new ei;return i.setAttribute("position",new rt(kb,3)),i.setIndex([0,1,2,0,2,3]),i};function d0(i,{dust:e=1}={}){let t={value:0},n={value:.001},s=new Pr(6e3,16),r=Yc();s.attr(r,"a0",4,0),s.attr(r,"a1",4,4),s.attr(r,"a2",4,8),s.attr(r,"a3",4,12),r.instanceCount=s.max;let a=new _t(r,new mt({...Hb,uniforms:{uT:t,uPx:n,map:{value:af()}},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q,uv2;varying vec3 c;varying float u,T;
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){float t=uT-a0.w,life=a1.w;T=a2.z;if(t<0.||t>life||a0.w<0.){gl_Position=vec4(2.,2.,2.,1.);return;}
      u=t/life;c=a3.rgb;q=position.xy;float drag=a3.w;vec3 v=a1.xyz,p=a0.xyz+v*(drag>0.?(1.-exp(-drag*t))/drag:t);p.y+=.5*a2.w*t*t;
      float s=mix(a2.x,a2.y,1.-(1.-u)*(1.-u)),sd=h(a0.x+a0.z*1.7+a0.w);
      if(T>3.5&&T<5.5||T>6.5&&T<7.5){vec2 k=position.xy*(T<4.5||T>6.5?a2.x:s);gl_Position=projectionMatrix*viewMatrix*vec4(p.x+k.x,p.y,p.z+k.y,1.);return;}
      vec4 m=viewMatrix*vec4(p,1.);
      if(T>2.5&&T<3.5){vec3 w=v*exp(-drag*t);w.y+=a2.w*t;vec2 d=(viewMatrix*vec4(w,0.)).xy;float l=length(d);d=l>.001?d/l:vec2(0.,1.);float W=max(a2.x,-m.z*uPx*.9);m.xy+=d*position.y*(W+l*.022)+vec2(-d.y,d.x)*position.x*W;}
      else{float a=sd*6.28+(sd-.5)*u*1.5,k=cos(a),n=sin(a);s=max(s,T>5.5?-m.z*uPx*2.:0.);m.xyz+=normalize(-m.xyz)*min(s*.6,3.);m.xy+=mat2(k,n,-n,k)*position.xy*s;}
      uv2=(position.xy*.5+.5)*.5+vec2(floor(sd*2.),floor(h(sd)*2.))*.5;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q,uv2;varying vec3 c;varying float u,T;uniform sampler2D map;
      void main(){float r=dot(q,q),f=1.-u;
      if(T<.5){float d=texture2D(map,uv2).a;float ht=clamp(d*1.5+f*.8-.62,0.,1.);vec3 k=mix(vec3(.42,.045,.008),vec3(1.5,.42,.07),smoothstep(0.,.5,ht));k=mix(k,vec3(2.6,1.7,.8),smoothstep(.5,1.,ht));float a=smoothstep(u*.62,u*.62+.34,d)*smoothstep(0.,.3,f)*min(1.,u*14.);gl_FragColor=vec4(k*c*a,a*.35);return;}
      if(T<1.5){float d=texture2D(map,uv2).a;float a=d*smoothstep(0.,.12,u)*f*sqrt(f);${zb}}
      if(T<2.5){float k=max(1.-r,0.);k*=k;gl_FragColor=vec4(c*k*k*f*f,0.);return;}
      if(T<3.5){gl_FragColor=vec4(c*max(1.-q.x*q.x,0.)*f,0.);return;}
      if(T<4.5){float k=max(1.-r,0.);float n=texture2D(map,q*.23+.25).a;gl_FragColor=vec4(0.,0.,0.,k*(.35+n*.7)*min(1.,f*4.)*c.r);return;}
      if(T<5.5){float s=sqrt(r);float k=smoothstep(.72,.96,s)*(1.-smoothstep(.96,1.,s));${nt?f0+"k*=f*f*pa*.8;gl_FragColor=vec4(c/hi*k,k*.8);return;":"gl_FragColor=vec4(c*k*f*f,0.);return;"}}
      if(T<6.5){float s=sqrt(r);if(s>1.)discard;gl_FragColor=vec4(c*(pow(1.-s,2.)+1.6*exp(-r*18.)),0.);return;}
      if(T<7.5){float s=sqrt(r),w=fwidth(s)*1.6,k=smoothstep(1.-w*2.,1.-w,s)*(1.-smoothstep(1.-w,1.,s)),in2=step(s,1.)*.10*step(s,u);${nt?f0+"k=(k+in2*2.)*pa;gl_FragColor=vec4(c/hi*.9*k,k);return;":"gl_FragColor=vec4(c*(k+in2),0.);return;"}}${nt?"if(T>8.5){float d=texture2D(map,uv2).a,a=d*smoothstep(0.,.18,u)*f*.62;gl_FragColor=vec4(c*(.66+.5*smoothstep(-.7,.8,q.y-q.x*.4))*a,a);return;}":""}
      float k=max(1.-r,0.);gl_FragColor=vec4(c*k*k*k*sin(min(u*8.,1.)*1.57)*f,0.);}`}));a.frustumCulled=!1,a.layers.set(1),a.renderOrder=6,i.add(a);let o=0;function l($,pe,be,fe,Ue,Se,Oe,Le,Ye,Fe,Je,ct,ot,B=0,Dt=0,gt=0){let ae=s.next(),K=s.a;K[ae]=pe,K[ae+1]=be,K[ae+2]=fe,K[ae+3]=o+gt,K[ae+4]=Ue,K[ae+5]=Se,K[ae+6]=Oe,K[ae+7]=Le,K[ae+8]=Ye,K[ae+9]=Fe,K[ae+10]=$,K[ae+11]=B,K[ae+12]=Je,K[ae+13]=ct,K[ae+14]=ot,K[ae+15]=Dt}let c=new Pr(700,12),h=Yc();c.attr(h,"a0",4,0),c.attr(h,"a1",4,4),c.attr(h,"a2",4,8),h.instanceCount=c.max;let u=new _t(h,new mt({transparent:!0,depthWrite:!1,blending:Sn,uniforms:{uT:t,uPx:n},vertexShader:`attribute vec4 a0,a1,a2;uniform float uT,uPx;varying vec2 q;varying vec3 c;
      void main(){float t=uT-a0.w,D=distance(a0.xyz,a1.xyz),h=t*a1.w,L=min(a1.w*.035,D*.5);if(t<0.||h-L>D||a0.w<0.){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 d=(a1.xyz-a0.xyz)/D;vec4 A=viewMatrix*vec4(a0.xyz+d*max(h-L,0.),1.),B=viewMatrix*vec4(a0.xyz+d*min(h,D),1.);vec2 e=B.xy-A.xy;e=length(e)>1e-4?normalize(e):vec2(0.,1.);vec4 m=mix(A,B,position.y*.5+.5);float w=max(a2.w,-m.z*uPx);m.xy+=vec2(-e.y,e.x)*position.x*w;q=position.xy;c=a2.rgb;gl_Position=projectionMatrix*m;}`,fragmentShader:"varying vec2 q;varying vec3 c;void main(){gl_FragColor=vec4(c*(1.-q.x*q.x)*(.35+.65*(q.y*.5+.5)),1.);}"}));u.frustumCulled=!1,u.layers.set(1),u.renderOrder=7,i.add(u);function f($,pe,be,fe,Ue,Se,Oe,Le,Ye,Fe,Je,ct=0){let ot=c.next(),B=c.a;B[ot]=$,B[ot+1]=pe,B[ot+2]=be,B[ot+3]=o+ct,B[ot+4]=fe,B[ot+5]=Ue,B[ot+6]=Se,B[ot+7]=Oe,B[ot+8]=Ye,B[ot+9]=Fe,B[ot+10]=Je,B[ot+11]=Le}let d=new oi,m=new Qn(-1,1,1,-1,0,1),g=new Rt(l0,l0,{count:2,type:It,depthBuffer:!1});for(let $ of g.textures)$.generateMipmaps=!1;let p=16,x=new Pr(96,12),y=new Pr(p,12),b=[x,y].map($=>{let pe=Yc();$.attr(pe,"a0",4,0),$.attr(pe,"a1",4,4),$.attr(pe,"a2",4,8),pe.instanceCount=$.max;let be=new _t(pe,_());return be.frustumCulled=!1,d.add(be),pe});function _(){return new mt({glslVersion:Ia,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ii,blendSrc:hi,blendDst:hi,uniforms:{uT:t,box:Yt.uDB},vertexShader:"in vec4 a0,a1,a2;uniform float uT;uniform vec4 box;out vec2 q;out vec3 c;out float h,r;void main(){float t=uT-a2.x,u=t/a2.y;if(a2.x<0.||u<0.||u>1.||a0.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}r=a0.w;h=a0.y;float k=(1.-u);c=a1.rgb*mix(k*k*k,1.,a2.z)*min(1.,t*60.+.3);q=position.xy*r;gl_Position=vec4(((a0.xz+q-box.xy)*box.zw)*2.-1.,0.,1.);}",fragmentShader:"in vec2 q;in vec3 c;in float h,r;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){float d2=dot(q,q)+h*h,s=sqrt(d2)/length(vec2(r,h));float e=max(1.-dot(q,q)/(r*r),0.);float k=e*e/max(d2,3.);vec3 l=c*k;float w=dot(l,vec3(.4,.5,.1));o0=vec4(l,1.);o1=vec4(vec3(-q.x,h,-q.y)/sqrt(d2)*w,w);}"})}Yt.tDyn.value=g.textures[0],Yt.tDynD.value=g.textures[1],Yt.uDB.value.set(cn.min[0],cn.min[2],1/cn.size[0],1/cn.size[2]);let w=1;function E($,pe,be,fe,Ue,Se,Oe,Le,Ye){let Fe=x.next(),Je=x.a;Je[Fe]=$,Je[Fe+1]=pe,Je[Fe+2]=be,Je[Fe+3]=fe,Je[Fe+4]=Se*Ue,Je[Fe+5]=Oe*Ue,Je[Fe+6]=Le*Ue,Je[Fe+7]=0,Je[Fe+8]=o,Je[Fe+9]=Ye,Je[Fe+10]=0,Je[Fe+11]=0,w=Math.max(w,o+Ye+.1)}let v=0;function S($,pe,be,fe,Ue,Se,Oe,Le){if(v>=p)return;let Ye=v++*12,Fe=y.a;Fe[Ye]=$,Fe[Ye+1]=pe,Fe[Ye+2]=be,Fe[Ye+3]=fe,Fe[Ye+4]=Se*Ue,Fe[Ye+5]=Oe*Ue,Fe[Ye+6]=Le*Ue,Fe[Ye+8]=o-1,Fe[Ye+9]=1e9,Fe[Ye+10]=1}let P={uT:t,c:{value:new F},box:{value:new F(120,60,90)},k:{value:.2},len:{value:1.6},uPx:n},R=Math.round(7e3*e),N=new Float32Array(R*8);for(let $=0;$<R;$++){let pe=lt(),be=lt(),fe=lt(),Ue=lt();N.set([pe,be,fe,Ue,pe,be,fe,Ue+2],$*8)}let I=new Et;I.setAttribute("position",new St(new Float32Array(R*6),3)),I.setAttribute("a",new St(N,4));let H=new ur(I,new mt({transparent:!0,depthWrite:!1,blending:Sn,uniforms:P,vertexShader:"attribute vec4 a;uniform vec3 c,box;uniform float uT,len;varying float o;void main(){float e=step(1.5,a.w),s=a.w-2.*e;float y=fract(a.y-uT*(.75+.35*s)*26./box.y);vec3 p=vec3(fract(a.x-c.x/(2.*box.x)-uT*.02)-.5,y,fract(a.z-c.z/(2.*box.z))-.5);p=vec3(c.x+p.x*2.*box.x,p.y*box.y,c.z+p.z*2.*box.z);p+=vec3(.16,1.,0.)*e*len*(.5+.8*s);o=mix(.35,1.,e)*(.5+.5*s);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float k;varying float o;void main(){gl_FragColor=vec4(vec3(.50,.62,.78)*k*o,1.);}"}));H.frustumCulled=!1,H.layers.set(1),H.renderOrder=8,nt||i.add(H);let D=Math.round(1600*e),G=Yc(),X=new Float32Array(D*4);for(let $=0;$<D*4;$++)X[$]=lt();G.setAttribute("a",new Nn(X,4)),G.instanceCount=D;let V=new _t(G,new mt({transparent:!0,depthWrite:!1,blending:Sn,uniforms:P,vertexShader:"attribute vec4 a;uniform vec3 c,box;uniform float uT;varying vec2 q;varying float u;void main(){float t=uT*2.6+a.w,n=floor(t);u=fract(t);vec2 r=fract(a.xy+n*vec2(.754,.569));vec3 p=vec3(c.x+(fract(r.x-c.x/(2.*box.x))-.5)*2.*box.x,.06,c.z+(fract(r.y-c.z/(2.*box.z))-.5)*2.*box.z);q=position.xy;p.xz+=q*(.08+.34*u);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 q;varying float u;uniform float k;void main(){float s=length(q);gl_FragColor=vec4(vec3(.5,.62,.78)*k*2.2*(1.-u)*smoothstep(.45,.8,s)*(1.-smoothstep(.8,1.,s)),1.);}"}));V.frustumCulled=!1,V.layers.set(1),V.renderOrder=1,nt||i.add(V);let ce=new Qt,C=250,L=new Tn(.5,13,C,48,1,!0).translate(0,-C/2,0),O={k:{value:1},c:{value:new ve("#ffeec4").multiplyScalar(.3)}},J=new mt({transparent:!0,depthWrite:!1,blending:Sn,side:Lt,uniforms:O,vertexShader:`varying float t;varying vec3 n,v;void main(){t=-position.y/${C}.;vec4 q=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}`,fragmentShader:"varying float t;varying vec3 n,v;uniform vec3 c;uniform float k;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*k*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.5)*smoothstep(0.,.03,t),1.);}"});nt&&(O.tDust=hn.tDust,O.uDBox=hn.uDBox,O.c.value.set("#ffe9bd").multiplyScalar(.62),J.vertexShader=`varying float t;varying vec3 n,v,w;void main(){t=-position.y/${C}.;vec4 o=modelMatrix*vec4(position,1.),q=viewMatrix*o;w=o.xyz;n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}`,J.fragmentShader="varying float t;varying vec3 n,v,w;uniform vec3 c;uniform float k;uniform sampler2D tDust;uniform vec4 uDBox;void main(){float e=abs(dot(normalize(n),normalize(v))),d=texture2D(tDust,(w.xz-uDBox.xy)*uDBox.zw).r;gl_FragColor=vec4(c*k*mix(.34,1.,d)*pow(clamp(e,0.,1.),2.)*pow(clamp(1.-t,0.,1.),1.2)*smoothstep(0.,.03,t),1.);}");for(let $ of[1,-1]){let pe=new _t(L,J);pe.quaternion.setFromUnitVectors(new F(0,-1,0),new F(0,-.13,$).normalize()),pe.layers.set(1),pe.frustumCulled=!1,pe.renderOrder=5,ce.add(pe)}i.add(ce);let le={d:200},q=($,pe,be,fe,Ue,Se=1)=>{let Oe=le.d>420,Le=Math.max(3,Math.round(Ue*e*(Oe?.35:1))),Ye=Oe?1.9:1;l(rf,$,pe+fe,be,0,0,0,.16,3.2*fe*Ye,5.5*fe*Ye,3*Se,2*Se,1*Se);for(let Fe=0;Fe<Le;Fe++){let Je=lt()*6.283,ct=Math.sqrt(lt()),ot=(3+lt()*5)*fe;l(c0,$+Math.cos(Je)*ct*fe,pe+.5+lt()*fe,be+Math.sin(Je)*ct*fe,Math.cos(Je)*ot*ct,(2+lt()*6)*fe,Math.sin(Je)*ot*ct,.35+lt()*.4,.9*fe*Ye,(1.9+lt()*1.3)*fe*Ye,1,1,1,0,3.5)}for(let Fe=0;Fe<Le*.7;Fe++){let Je=lt()*6.283,ct=lt()*fe*1.4;l(oo,$+Math.cos(Je)*ct,pe+1+lt()*fe*1.5,be+Math.sin(Je)*ct,Math.cos(Je)*1.4+.8,(2+lt()*3.4)*fe,Math.sin(Je)*1.4,1.1+lt()*1.4,1.5*fe*Ye,(3+lt()*2)*fe*Ye,.3,.11,.035,0,1.3,.05+lt()*.1)}if(!Oe)for(let Fe=0;Fe<Le*.8;Fe++){let Je=lt()*6.283,ct=(6+lt()*16)*Math.sqrt(fe);l(h0,$,pe+.6,be,Math.cos(Je)*ct,5+lt()*12,Math.sin(Je)*ct,.4+lt()*.5,.05,.05,2.6,1.2,.35,-22,.6)}if(E($,pe+3*fe,be,30+14*fe,1900*fe*Se,1,.5,.16,.42),nt&&pe<3){let[Fe,Je,ct]=Ds.dustColor;for(let ot=0;ot<Le*.8;ot++){let B=lt()*6.283,Dt=(5+lt()*9)*fe;l(Us,$+Math.cos(B)*fe,.4+lt(),be+Math.sin(B)*fe,Math.cos(B)*Dt,.6+lt()*1.6,Math.sin(B)*Dt,1.3+lt()*1.5,1.1*fe*Ye,(3+lt()*2.4)*fe*Ye,Fe,Je,ct,0,2.4)}}},ue=($,pe,be)=>l(Fb,$,.05+lt()*.02,pe,0,0,0,26,be,be,.75,0,0),z={uT:t,put:l,tracer:f,light:E,hold:S,far:le,beams:ce,beamK:O.k,rain:P,boom:q,blast($,pe,be,fe){if(fe==="acid"){l(rf,$,1,pe,0,0,0,.25,3,4,.7,1.7,.1);for(let Se=0;Se<14*e;Se++){let Oe=lt()*6.283,Le=2+lt()*7;l(h0,$,.6,pe,Math.cos(Oe)*Le,3+lt()*6,Math.sin(Oe)*Le,.6,.09,.09,.6,1.5,.08,-18)}for(let Se=0;Se<6*e;Se++){let Oe=lt()*6.283;l(oo,$+Math.cos(Oe)*2,.6,pe+Math.sin(Oe)*2,0,1+lt(),0,1.6,1.4,3,.1,.2,.02,0,1)}E($,2,pe,18,260,.45,1,.08,.6);return}if(fe==="stomp"){l(u0,$,.3,pe,0,0,0,.7,2,be*1.5,1.4,.6,.2);for(let Se=0;Se<18*e;Se++){let Oe=Se/18*6.283;l(oo,$+Math.cos(Oe)*4,.6,pe+Math.sin(Oe)*4,Math.cos(Oe)*12,1.5,Math.sin(Oe)*12,1.4,2,5,.09,.075,.06,0,2.2)}E($,4,pe,34,1300,1,.45,.14,.5);return}if(fe==="salvo"){for(let Se=0;Se<9;Se++){let Oe=Se*2.4,Le=Math.sqrt(Se/9)*be*.8,Ye=$+Math.cos(Oe)*Le,Fe=pe+Math.sin(Oe)*Le;Ne(Se*.055,()=>{q(Ye,0,Fe,1.15,13),ue(Ye,Fe,4)})}return}q($,0,pe,fe==="cannon"?.8:fe==="strike"?.95:.85,fe==="cannon"?15:16),ue($,pe,be*.7)},muzzle($,pe,be,fe,Ue,Se){if(l(rf,$+fe*Se,pe,be+Ue*Se,0,0,0,.07,1.5*Se,1.9*Se,3.4,2.3,1.1),l(c0,$+fe*Se*.7,pe,be+Ue*Se*.7,fe*9*Se,.5,Ue*9*Se,.13,.7*Se,1.2*Se,1.3,1.3,1.3),Se>1)for(let Oe=0;Oe<3;Oe++)l(oo,$+fe*Se,pe,be+Ue*Se,fe*(3+Oe*2),.8,Ue*(3+Oe*2),.8,.8,2*Se,.16,.13,.1,0,2.4);E($+fe*2,pe+1.5,be+Ue*2,16+Se*7,210*Se*Se,1,.62,.26,.11)},rocket($,pe,be,fe,Ue,Se,Oe=1){let Le=Math.hypot(fe-$,Ue-be),Ye=7+Le*.2,Fe=-8*Ye/(Se*Se),Je=(fe-$)/Se,ct=(Ue-be)/Se,ot=-pe/Se-.5*Fe*Se,B=Math.round((le.d>420?7:20)*e);l(Ob,$,pe,be,Je,ot,ct,Se,.9*Oe,.9*Oe,2.6,1.7,.8,Fe);for(let Dt=0;Dt<B;Dt++){let gt=(Dt+lt()*.6)/B*Se;l(oo,$+Je*gt,pe+ot*gt+.5*Fe*gt*gt,be+ct*gt,lt()-.5,.4,lt()-.5,.8+lt()*.5,.4*Oe,1.25*Oe,.75,.33,.12,0,1,gt)}},ring:($,pe,be,fe,Ue,Se,Oe)=>l(Bb,$,.28,pe,0,0,0,fe,be,be,Ue,Se,Oe),wave:($,pe,be,fe,Ue,Se,Oe)=>l(u0,$,.3,pe,0,0,0,fe,1,be,Ue,Se,Oe),scorch:ue,update($,pe,be){for(o=$,t.value=$,n.value=2*Math.tan(pe.fov*Math.PI/360)/be;j.length&&j[0].t<=$;)j.shift().f();if(s.flush(),c.flush(),x.flush(),v<p)for(let Ue=v;Ue<p;Ue++)y.a[Ue*12+3]=0;y.b.clearUpdateRanges(),y.b.needsUpdate=!0;let fe=v>0||w>$||xe;return xe=v>0||w>$,v=0,fe},paint($){let pe=$.getRenderTarget(),be=$.getClearAlpha();$.getClearColor(Q),$.setClearColor(0,0),$.setRenderTarget(g),$.clear(),$.render(d,m),$.setRenderTarget(pe),$.setClearColor(Q,be)}},j=[],Q=new ve,xe=!0;function Ne($,pe){j.push({t:o+$,f:pe}),j.sort((be,fe)=>be.t-fe.t)}return z.later=Ne,z}var of=(i,e,t)=>Math.min(t,Math.max(e,i)),zi=(i,e,t)=>i+(e-i)*t,lf=i=>i*i*(3-2*i),Zc=Math.PI*2;Ds.time==="day"&&(Ac.fragmentShader=Ac.fragmentShader.replace("gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;","gl_FragColor=vec4(vC*r*r*r*step(.4,vC.r)*.5,0.);return;").replace("gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;","discard;").replace(/if\(k<3\.5\)\{[^\n]*\n/,`if(k<3.5)discard;
`).replace("gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;","gl_FragColor=vec4(vC*(.10*pow(1.-r,3.)+.8*exp(-r*r*70.)),0.);return;").replace("gl_FragColor=vec4(vC*wetN,0.);}","gl_FragColor=vec4(vec3(.95,.62,.22)*.8,.75*clamp(vC.r*2.2,0.,1.));}"));function p0({scene:i,stage:e,fx:t,world:n,sun:s,hemi:r}){let{renderer:a,rig:o}=e,l=t.uT,c=Ot(17);e.bloom.strength=.1,e.bloom.threshold=1.7;let h=Fi.clone().multiplyScalar(420),u=new F(0,0,-30),f=!0,d=9;function m(){s.position.copy(u).add(h),s.target.position.copy(u),s.target.updateMatrixWorld()}i.add(s.target),m(),Object.assign(s.shadow.camera,{left:-262,right:262,top:190,bottom:-170,near:60,far:800}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.set(e.tier.shadow,e.tier.shadow*.75),s.shadow.bias=-4e-4,s.shadow.normalBias=.16,s.shadow.radius=1.4;let g=132,p=[[0,0],[5,0],[-5,0],[0,5],[0,-5]],x=new Uint8Array(g*g*5),y=new Float32Array(g*g*5),b=new Uint8Array(g*g),_=new Wt(b,g,g,Ni);_.unpackAlignment=1,_.minFilter=_.magFilter=wt,_.needsUpdate=!0,hn.tDust.value=_;let w=Ge.zones.map(ae=>Math.max(...[[0,1],[2,1],[0,3],[2,3]].map(([K,Re])=>Math.hypot(ae.rect[K]-ae.relay[0],ae.rect[Re]-ae.relay[1])))+8);for(let ae=0;ae<g;ae++)for(let K=0;K<g;K++)p.forEach(([Re,_e],de)=>{let A=-264+(K+.5)*4+Re,M=-264+(ae+.5)*4+_e,W=Ge.zoneAt(A,M),ie=(ae*g+K)*5+de;x[ie]=W,y[ie]=W===255?0:Math.hypot(A-Ge.zones[W].relay[0],M-Ge.zones[W].relay[1])/w[W]});let E=new Float32Array(27),v=new Float32Array(27),S=new Uint8Array(27).fill(1),P=!0,R=0;function N(){P=!1;for(let ae=0,K=0;ae<g*g;ae++){let Re=0;for(let _e=0;_e<5;_e++,K++){let de=x[K];if(de===255)continue;let A=E[de];Re+=S[de]?A:of((y[K]-(1-A)*1.35)/.35+1,0,1)}b[ae]=Re*51}_.needsUpdate=!0}let I=[],H=Math.round(5+9*e.tier.dust);for(let ae of Ge.zones){let[K,Re,_e,de]=ae.rect,A=Math.round(H*(_e-K)*(de-Re)/3400);for(let M=0;M<A;M++)I.push([c.range(K-3,_e+3),c.range(4,12),c.range(Re-3,de+3),c.range(13,23),0,c(),0,c()])}for(let[ae,K,Re]of Qu)for(let _e=0,de=Math.round(12+16*e.tier.dust);_e<de;_e++)I.push([ae+c.range(-1,1),1,K+c.range(-1,1),Re,1,(_e+c()*.5)/de,46*Re,c()]);let D=new ei;D.setAttribute("position",new rt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),D.setIndex([0,1,2,0,2,3]),D.setAttribute("a0",new Nn(new Float32Array(I.flatMap(ae=>ae.slice(0,4))),4)),D.setAttribute("a1",new Nn(new Float32Array(I.flatMap(ae=>ae.slice(4))),4)),D.instanceCount=I.length;let G={uT:l,map:{value:af()},tDust:hn.tDust,uDBox:hn.uDBox,uK:{value:1}},X=new _t(D,new mt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ii,blendSrc:hi,blendDst:Di,uniforms:G,vertexShader:`attribute vec4 a0,a1;uniform float uT,uK;uniform sampler2D tDust;uniform vec4 uDBox;varying vec2 q,uv2;varying vec4 c;
      void main(){vec3 p=a0.xyz;float s,a;vec3 k;
      if(a1.x<.5){float d=texture2D(tDust,(p.xz-uDBox.xy)*uDBox.zw).r;if(d<.03){gl_Position=vec4(2.,2.,2.,1.);return;}
        float t=fract(uT*(.030+.02*a1.w)+a1.y);p.xz+=vec2(.86,-.5)*(t-.5)*26.;s=a0.w*(.8+.4*t);a=d*sin(t*3.1416)*.30*uK;k=mix(vec3(.118,.074,.040),vec3(.205,.135,.078),a1.w);}
      else{float t=fract(uT*.034+a1.y);p.y+=a1.z*pow(t,.8);p.xz+=vec2(17.,-9.)*t*t*a0.w+vec2(sin(t*9.+a1.w*6.),cos(t*8.+a1.w*4.))*1.3*t;s=mix(1.6,10.5,pow(t,.75))*a0.w;a=smoothstep(0.,.05,t)*pow(1.-t,1.2)*.86;k=mix(vec3(.022,.018,.016),vec3(.115,.092,.076),smoothstep(.0,.8,t));}
      float r=a1.w*6.283+uT*(a1.w-.5)*.1,n=sin(r),o=cos(r);vec4 m=viewMatrix*vec4(p,1.);m.xy+=mat2(o,n,-n,o)*position.xy*s;q=mat2(o,n,-n,o)*position.xy;c=vec4(k,a);uv2=(position.xy*.5+.5)*.5+vec2(floor(a1.w*2.),floor(fract(a1.w*7.3)*2.))*.5;gl_Position=projectionMatrix*m;}`,fragmentShader:"varying vec2 q,uv2;varying vec4 c;uniform sampler2D map;void main(){float a=texture2D(map,uv2).a*c.a;gl_FragColor=vec4(c.rgb*(.70+.62*smoothstep(-.8,.8,q.y*.6-q.x*.8))*a,a);}"}));X.frustumCulled=!1,X.layers.set(1),X.renderOrder=2,i.add(X);let V=new Qn(-1,1,1,-1,1,420),ce=new oi,C=new nn({side:Lt}),L=e.tier.cast?2048:4,O=e.tier.cast?1536:4;ce.matrixWorldAutoUpdate=!0,V.up.set(0,1,0);let J=new Rt(L,O,{depthBuffer:!0,generateMipmaps:!1});J.depthTexture=new jn(L,O,On),J.depthTexture.compareFunction=Pa,J.depthTexture.minFilter=J.depthTexture.magFilter=wt,a.setRenderTarget(J),a.clear(),a.setRenderTarget(null),hn.tSh.value=J.depthTexture;let le=new F().crossVectors(new F(0,1,0),Fi).normalize(),q=new F().crossVectors(Fi,le),ue=new Xe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-4e-4,0,0,0,1),z=new F,j=new WeakSet,Q=!1;function xe(ae,K){let Re=e.tier.cast&&o.map<.35;if(hn.uShK.value=Re?1-lf(o.map/.35):0,!Re||e.tier===e.tiers.mid&&(Q=!Q))return;let _e=o.d*.268*e.W/e.H*1.16,de=o.d*.268*1.42,A=Math.abs(le.x)*_e+Math.abs(le.z)*de,M=Math.abs(q.x)*_e+Math.abs(q.z)*de+2;z.copy(o.focus),z.z-=o.d*.05;let W=2*A/L,ie=2*M/O,te=z.dot(le),ge=z.dot(q);z.addScaledVector(le,Math.round(te/W)*W-te).addScaledVector(q,Math.round(ge/ie)*ie-ge),V.left=-A,V.right=A,V.top=M,V.bottom=-M,V.position.copy(z).addScaledVector(Fi,230),V.lookAt(z),V.updateProjectionMatrix(),V.updateMatrixWorld(),hn.uShM.value.multiplyMatrices(ue,V.projectionMatrix).multiply(V.matrixWorldInverse);for(let U of ae)for(let he of U.children)j.has(he)||(j.add(he),he.traverse(re=>{re.isMesh&&!re.material.transparent&&re.layers.enable(3)}));let me=a.getRenderTarget(),se=a.shadowMap.autoUpdate,oe=a.shadowMap.needsUpdate;a.shadowMap.needsUpdate=!1,a.setRenderTarget(J),a.clear(),ce.children=ae,ce.overrideMaterial=C,V.layers.set(3),a.render(ce,V);let Me=a.autoClear;a.autoClear=!1,ce.children=[K.group],ce.overrideMaterial=null,V.layers.set(4),a.render(ce,V),a.autoClear=Me,ce.children=[],a.setRenderTarget(me),a.shadowMap.needsUpdate=oe,a.shadowMap.autoUpdate=se}let Ne=320,$=new Uint8Array(Ne*Ne),pe=new Wt($,Ne,Ne,Ni);pe.minFilter=pe.magFilter=wt,pe.needsUpdate=!0,hn.tStain.value=pe;let be=0;function fe(ae,K,Re,_e){let de=Math.max(1.6,Math.min(4,Re))/2,A=(ae+320)/2,M=(K+320)/2;for(let W=Math.max(0,Math.floor(M-de));W<=Math.min(Ne-1,M+de);W++)for(let ie=Math.max(0,Math.floor(A-de));ie<=Math.min(Ne-1,A+de);ie++){let te=Math.hypot(ie+.5-A,W+.5-M)/de;if(te<1){let ge=W*Ne+ie;$[ge]=Math.min(235,$[ge]+_e*3.2*(1-te))}}be=1}let Ue=84,Se=Gb(),Oe=Ge.GATES.map(()=>new Ti(Se,xn.soft,Ue)),Le=[],Ye=new vt,Fe=new ve,Je=new Uint16Array(10),ct=new Float32Array(10);for(let[ae,K]of Oe.entries())K.receiveShadow=!0,K.count=0,K.visible=!1,K.boundingSphere=new on(new F(Ge.GATES[ae].x+Ge.GATES[ae].d[0]*9,0,Ge.GATES[ae].z+Ge.GATES[ae].d[1]*9),Ge.GATES[ae].half+14),i.add(K);Ge.GATES.forEach((ae,K)=>{let Re=ae.half+2.5,_e=[];for(let de=0;de<Ue;de++){let A=c.range(-1,1)*Re,M=2.6+Math.pow(c(),1.7)*13;_e.push([ae.x+ae.d[0]*M+Math.abs(ae.d[1])*A,of(.42-M*.05,0,.4)*c(),ae.z+ae.d[1]*M+Math.abs(ae.d[0])*A,c()*Zc,c.range(-.25,.25),c.range(.9,1.12),M+c()*5])}_e.sort((de,A)=>de[6]-A[6]),Le.push(_e);for(let de=0;de<Ue;de++)Oe[K].setColorAt(de,Fe.set(["#6d4a3c","#4d4238","#5b3228","#6a5b48","#43413c","#74604c"][Math.floor(c()*6)]))});function ot(){for(let ae=0;ae<10;ae++){let K=Math.floor(Ue*(1-Math.exp(-ct[ae]/650)));K!==Je[ae]&&(Oe[ae].count=Je[ae]=K,Oe[ae].visible=K>0)}}for(let ae=0;ae<10;ae++)for(let K=0;K<Ue;K++){let Re=Le[ae][K];Ye.position.set(Re[0],Re[1]+.02,Re[2]),Ye.rotation.set(Re[4],Re[3],Re[4]*.6),Ye.scale.setScalar(Re[5]),Ye.updateMatrix(),Oe[ae].setMatrixAt(K,Ye.matrix)}let B=0,Dt=0;return{sky(ae,K,Re){let _e=lf(ae),de=lf(K),A=(ge,me,se,oe,Me)=>{ge.set(me).lerp(Fe.set(se),oe),Me&&ge.lerp(Fe.set(Me),de)},M=Rn.won,W=Rn.lost,ie=Re*(1-_e);A(i.background,Rn.bg,M.haze,_e,W.haze),A(i.fog.color,Rn.haze,M.haze,_e,W.haze),i.fog.color.multiplyScalar(1-.3*ie*(1-de)),hn.uHaze.value.copy(i.fog.color),hn.uPall.value.setRGB(.128,.081,.044).multiplyScalar(1-.32*o.map),A(s.color,Rn.sun,M.sun,_e),r.color.set(Rn.sky),r.groundColor.set(Rn.soil),s.intensity=zi(zi(Rn.sunK,M.sunK,_e),W.sunK,de)*(1-.2*ie),r.intensity=zi(Rn.hemi,W.hemi,de);let te=e.look;te.ex.value=zi(zi(Rn.ex,M.ex,_e),W.ex,de),te.day.value=1,te.sat.value=zi(Rn.sat,M.sat,_e)*(1-.25*de)*(1-.08*ie),i.fog.density=zi(zi(Rn.fogK,M.fogK,_e),W.fogK,de)*(1+.2*ie)*190/o.d},zones(ae,K,Re,_e){for(let de=0;de<27;de++){let A=Ge.zones[de],[M,W,ie,te]=A.rect,ge=Math.hypot((M+ie)/2-Ge.TOWER.x,(W+te)/2-Ge.TOWER.z),me=ae[de].dark?1:ae[de].light<.75?Math.round((.75-ae[de].light)*.55*12)/12:0;if(Re==="dawn"&&(me=_e>.6+ge/60?0:me),Re==="lost"&&(me=_e>.6+ge/90?1:me),v[de]=me,me===E[de])continue;let se=me>E[de],oe=E[de]<.5;se?S[de]=1:E[de]>.95&&(S[de]=0);let Me=K/(se?me===1?2.6:5:Re==="dawn"?3.4:2.1);E[de]=se?Math.min(me,E[de]+Me):Math.max(me,E[de]-Me),P=!0}P&&(R^=1)&&N()},level:ae=>E[ae],jump(ae){ae.forEach((K,Re)=>{E[Re]=K.dark?1:0,S[Re]=1}),N()},kick(ae,K,Re,_e,de){let[A,M,W]=Ds.dustColor;for(let ie of K)if(ie.shown&&ie.kind!=="wick"&&(ie.kind==="owl"?ie.y-(ie.floor??0)<17:ie.speed>2)&&Math.random()<ae*(ie.kind==="owl"?7:5+ie.speed))if(ie.kind==="owl"){let te=Math.random()*Zc;t.put(Us,ie.x+Math.cos(te)*3.5,(ie.floor??0)+.4,ie.z+Math.sin(te)*3.5,Math.cos(te)*6,.5,Math.sin(te)*6,1.1,1,3.2,A,M,W,0,2)}else{let te=Math.random()<.5?-1.4:1.4;t.put(Us,ie.x-Math.sin(ie.ry)*3+Math.cos(ie.ry)*te,.5,ie.z-Math.cos(ie.ry)*3-Math.sin(ie.ry)*te,Math.random()-.5,.9,Math.random()-.5,1.5,.9,3.1,A,M,W,0,1)}if(!((Dt+=ae)<.05||o.map>.4)){Dt=0;for(let ie=0;ie<9;ie++){let te=o.focus.x+(Math.random()*2-1)*o.radius*1.7,ge=o.focus.z+(Math.random()*2-1)*o.radius*1.3,me=Ge.cellOf(te,ge);if(me<0)continue;let se=Re.walkers[me]+Re.runners[me];se>4&&Math.random()<se/13&&t.put(Us,te,.6,ge,.9,.7,-.5,2.2,1.4,4.4,A*.9,M*.88,W*.84,0,.4)}}},kill(ae){fe(ae.x,ae.z,ae.r??2,ae.n);for(let K=0;K<10;K++){let Re=Ge.GATES[K],_e=(ae.x-Re.x)*Re.d[0]+(ae.z-Re.z)*Re.d[1];if(_e>0&&_e<26&&Math.abs((ae.x-Re.x)*Re.d[1])+Math.abs((ae.z-Re.z)*Re.d[0])<Re.half+6){ct[K]+=ae.n;break}}},past(ae){$.fill(0),ct.fill(ae/14);for(let K of Ge.GATES)for(let Re=0;Re<70*of(ae/9e3,0,1);Re++){let _e=2+Math.pow(Math.random(),1.6)*22,de=(Math.random()*2-1)*(K.half+2);fe(K.x+K.d[0]*_e+Math.abs(K.d[1])*de,K.z+K.d[1]*_e+Math.abs(K.d[0])*de,3+Math.random()*2,14)}ot()},cleared(ae,K){let[Re,_e,de]=Ds.dustColor;for(let A=0;A<3;A++)for(let M=0,W=26;M<W;M++){let ie=(M+Math.random())/W*Zc,te=16+A*9+Math.random()*6;t.put(Us,ae+Math.cos(ie)*3,.8+Math.random()*2,K+Math.sin(ie)*3,Math.cos(ie)*te,.8+Math.random()*1.4,Math.sin(ie)*te,1.5+Math.random()*.9,1.6,6.5,Re,_e,de,0,1,A*.12)}},crushed(ae){let[K,Re,_e]=Ds.dustColor;for(let de=0;de<9;de++){let A=Math.random()*Zc;t.put(Us,ae.x+Math.cos(A),.6,ae.z+Math.sin(A),Math.cos(A)*4,1.2,Math.sin(A)*4,1,.8,2.4,K,Re,_e,0,2)}f=!0},moved(){f=!0},frame(ae){B+=ae,d+=ae,B>.4&&(B=0,ot(),be&&(be=0,pe.needsUpdate=!0)),f&&d>e.tier.sunGap&&(f=!1,d=0,a.shadowMap.needsUpdate=!0),G.uK.value=zi(1,.8,o.map)},castShadows:xe,placeSun:m}}function Gb(){let i=new zn,e="#d6b89a",t="#ffffff",n="#8a8078";return i.box("soft",t,0,0,0,.5,.26,.72),i.box("soft",e,.05,.02,.52,.24,.24,.28,.3),i.box("soft",n,-.16,0,-.72,.19,.18,.86,.16),i.box("soft",n,.2,0,-.68,.19,.18,.84,-.3),i.box("soft",e,-.52,0,.3,.66,.12,.14,.4),i.box("soft",t,.5,0,.12,.62,.13,.15,-.7),i.geometry("soft")}var Vb=[...new Set(Ge.GATES.map(i=>i.half*2+8))],Wb=[0,1,2],En=i=>(e,t,n=5)=>{let s=new zn(i.swap);return i(s,e,Ot(n),t),s},Xb=i=>Object.assign(i,{swap:{cyl:"cyl6"}}),lo=(i,e,t,n={})=>En((s,r,a,o)=>{Hc(s,r,a,i,e,t,{...n,col:n.hospital?o?ne.hospitalDay:ne.hospitalNight:n.col,day:o,R2:Ot(41)})}),qb=i=>En((e,t,n)=>io[i](e,n,0,0,0,t.plaster[0])),Yb=i=>En((e,t,n)=>Fc[i](e,n)),m0=[{id:"unit.anvil",kind:"unit",name:"\u94C1\u7827",en:"Anvil",from:"live",file:"anvil",team:!0,params:!0,budget:{tris:1500,bytes:4e4},size:8,mid:1.2,rules:"ls-unit-design"},{id:"unit.rain",kind:"unit",name:"\u8FDE\u67B7",en:"Flail",from:"live",file:"rain",team:!0,params:!0,budget:{tris:1500,bytes:4e4},size:9,mid:1.2,rules:"ls-unit-design"},{id:"unit.wick",kind:"unit",name:"\u706F\u82AF",en:"Wick",from:"live",file:"wick",team:!0,params:!0,budget:{tris:1800,bytes:4e4},size:6.5,mid:.9,rules:"ls-unit-design",note:"\u73B0\u5728\u662F\u516D\u4E2A\u4EBA\uFF1B\u7528\u6237\u5DF2\u5B9A\u6539\u6210\u4E09\u4EBA\u4E00\u7EC4\uFF08\u6BCF\u4EBA \u2264 300\uFF09\uFF0C\u6539\u5B8C\u628A\u9884\u7B97\u964D\u5230 900"},{id:"unit.owl",kind:"unit",name:"\u6E38\u96BC",en:"Falcon",from:"live",file:"owl",team:!0,params:!0,budget:{tris:1500,bytes:4e4},size:10,mid:0,fly:12,rules:"ls-unit-design"},{id:"foe.walker",kind:"foe",name:"\u884C\u5C38\u3001\u5954\u88AD\u8005",from:"note",budget:{tris:120},rules:"ls-unit-design",note:"\u5C38\u7FA4\u7531 src/game/walker.js \u548C horde.js \u73B0\u573A\u751F\u6210\u3001\u5B9E\u4F8B\u5316\u7ED8\u5236\uFF0C\u4E0D\u70D8\u7119\uFF1B\u8FD9\u91CC\u53EA\u7559\u4E00\u884C"},{id:"foe.brute",kind:"foe",name:"\u5DE8\u6C49",en:"Brute",from:"live",file:"brute",budget:{tris:600,bytes:2e4},size:4,mid:1.4,rules:"ls-unit-design"},{id:"foe.spitter",kind:"foe",name:"\u55B7\u5410\u8005",en:"Spitter",from:"live",file:"spitter",budget:{tris:500,bytes:2e4},size:4,mid:1.3,rules:"ls-unit-design"},{id:"foe.boss",kind:"foe",name:"\u566C\u706F\u8005",en:"The Lamp Eater",from:"live",file:"boss",params:!0,budget:{tris:6e3,bytes:9e4},size:17,mid:4,rules:"ls-unit-design",note:"\u8BC4\u5BA1\u51B3\u5B9A\u653E\u5927\u91CD\u505A\uFF08\u80A9\u9AD8\u7EA6 14 \u7C73\uFF09\uFF0C\u8FD8\u6CA1\u505A"},{id:"prop.barricade",kind:"prop",name:"\u5173\u53E3\u8DEF\u969C",from:"live",file:"barricade",variants:Vb.flatMap(i=>Wb.map(e=>({w:i,st:e}))),names:i=>`${i.w} \u7C73 \xB7 ${["\u5B8C\u597D","\u53D7\u635F","\u7834\u53E3"][i.st]}`,budget:{tris:5500,bytes:9e4},size:25,mid:1.2,turn:0,rules:"ls-scene-design",note:"\u6BCF\u4E2A\u8DEF\u5BBD\u4E09\u79CD\u72B6\u6001\uFF1B\u9884\u7B97\u6309\u6700\u5927\u7684\u4E00\u4E2A\u7B97"},{id:"prop.relay",kind:"prop",name:"\u914D\u7535\u7BB1",from:"live",file:"relay",budget:{tris:500,bytes:15e3},size:6.5,mid:2.6,turn:.4,rules:"ls-scene-design"},{id:"landmark.respawn",kind:"landmark",name:"\u91CD\u751F\u70B9\u5149\u5708",from:"live",file:"respawn",variants:[{r:15.5,y:.2}],budget:{tris:700,bytes:15e3},size:38,mid:0,site:"lighthouse",rules:"ls-scene-design"},{id:"landmark.lighthouse",kind:"landmark",name:"\u706F\u5854",from:"parts",make:En((i,e)=>Gc(i,e,{x:0,z:0,r:13})),budget:{tris:1800},size:48,mid:20,site:"lighthouse",rules:"ls-scene-design"},{id:"landmark.hospital",kind:"landmark",name:"\u533B\u9662\u4E3B\u697C",from:"parts",make:lo(36,24,5,{hospital:!0}),budget:{tris:3e3},size:44,mid:7,site:"hospital",rules:"ls-scene-design",note:"\u73B0\u5728\u53EA\u662F\u4E00\u680B\u989C\u8272\u4E0D\u540C\u7684\u697C\uFF0C\u7279\u5F81\u5F85\u505A"},{id:"building.low",kind:"building",name:"\u77EE\u697C",from:"parts",make:lo(18,15,3),budget:{tris:2500},size:28,mid:5,site:"floors:3",rules:"ls-scene-design",note:"\u8857\u533A\u91CC\u7684\u697C\u90FD\u662F\u540C\u4E00\u4E2A\u751F\u6210\u51FD\u6570\uFF0C\u5DEE\u522B\u53EA\u5728\u5360\u5730\u3001\u5C42\u6570\u548C\u968F\u673A\u6570\uFF1B\u516B\u79CD\u697C\u578B\u5F85\u505A"},{id:"building.mid",kind:"building",name:"\u516D\u5C42\u697C",from:"parts",make:lo(24,18,6),budget:{tris:3500},size:40,mid:9,site:"floors:6",rules:"ls-scene-design"},{id:"building.tower",kind:"building",name:"\u9AD8\u697C\uFF08\u5E26\u8BBE\u5907\u5C42\u548C\u822A\u7A7A\u706F\uFF09",from:"parts",make:lo(21,21,10),budget:{tris:4500},size:64,mid:16,site:"floors:10",rules:"ls-scene-design"},{id:"building.far",kind:"building",name:"\u8857\u533A\u5916\u7684\u65B9\u5757",from:"parts",make:lo(21,15,4,{plain:!0,roof:ne.roofFarA}),budget:{tris:400},size:32,mid:6,site:"far",rules:"ls-scene-design",note:"\u8BC4\u5BA1\u8BA4\u4E3A\u50CF\u683C\u5B50\uFF0C\u5F85\u91CD\u505A"},{id:"prop.lamp",kind:"prop",name:"\u8DEF\u706F",from:"parts",make:En((i,e)=>wc(i,e,0,0,0,!0,[])),budget:{tris:150},size:10,mid:3.8,rules:"ls-scene-design"},{id:"prop.car",kind:"prop",name:"\u505C\u7740\u7684\u8F66",from:"parts",make:En(Xb(i=>Xc(i))),budget:{tris:300},size:6,mid:.8,rules:"ls-scene-design",note:"\u5B9E\u4F8B\u5316\u7ED8\u5236\uFF0C\u8F66\u8EAB\u989C\u8272\u7531\u6BCF\u8F86\u8F66\u7ED9"},{id:"prop.containers",kind:"prop",name:"\u5C01\u8DEF\u7684\u96C6\u88C5\u7BB1",from:"parts",make:En((i,e,t)=>Vc(i,t,0,0,0)),budget:{tris:150},size:22,mid:2.5,rules:"ls-scene-design"},{id:"prop.fence",kind:"prop",name:"\u94C1\u76AE\u56F4\u680F",from:"parts",make:En((i,e,t)=>Wc(i,e,t,-9,0,9,0)),budget:{tris:250},size:19,mid:1.3,rules:"ls-scene-design"},{id:"prop.tree",kind:"prop",name:"\u6811",look:"night",from:"parts",make:En((i,e,t)=>Ya(i,e,t,0,0,1.2)),budget:{tris:800},size:8,mid:2.6,rules:"ls-scene-design"},{id:"prop.stall",kind:"prop",name:"\u644A\u4F4D",look:"day",from:"parts",make:En((i,e)=>kc(i,Ot(99))),budget:{tris:450},size:4.5,mid:1.2,rules:"ls-scene-design",note:"\u5B9E\u4F8B\u5316\u7ED8\u5236\uFF0C\u6761\u7EB9\u989C\u8272\u7531\u6BCF\u4E2A\u644A\u4F4D\u7ED9\uFF1B\u8F66\u8F86\u80FD\u538B\u6241"},{id:"prop.palm",kind:"prop",name:"\u68D5\u6988",look:"day",from:"parts",make:En((i,e,t)=>Ns(i,t,0,0,1)),budget:{tris:450},size:13,mid:4.5,rules:"ls-scene-design"},{id:"prop.shrub",kind:"prop",name:"\u704C\u6728",look:"day",from:"parts",make:En((i,e,t)=>so(i,t,0,0,1.3)),budget:{tris:400},size:4,mid:.6,rules:"ls-scene-design"},{id:"prop.gatebags",kind:"prop",name:"\u5173\u53E3\u6C99\u888B\u5899",look:"day",from:"parts",make:En((i,e,t)=>Oc(i,t)),budget:{tris:1400},size:5.5,mid:.5,rules:"ls-scene-design"},{id:"prop.pennant",kind:"prop",name:"\u8857\u574A\u65D7",look:"day",from:"parts",make:En(i=>Bc(i,0,0)),budget:{tris:80},size:9,mid:3.8,rules:"ls-scene-design"},{id:"prop.pyre",kind:"prop",name:"\u70E7\u6BC1\u7684\u6B8B\u9AB8",look:"day",from:"parts",make:En((i,e,t)=>zc(i,t)),budget:{tris:150},size:8,mid:.6,rules:"ls-scene-design"},...[["crates","\u8857\u8FB9\u6728\u7BB1",100],["drums","\u8857\u8FB9\u6CB9\u6876",200],["bags","\u8857\u8FB9\u6C99\u888B",520],["rubble","\u8857\u8FB9\u788E\u7816",60]].map(([i,e,t])=>({id:"prop.kerb-"+i,kind:"prop",name:e,look:"day",from:"parts",make:Yb(i),budget:{tris:t},size:4.5,mid:.4,rules:"ls-scene-design"})),...[["tank","\u5C4B\u9876\u6C34\u7BB1",350],["ac","\u5C4B\u9876\u7A7A\u8C03",260],["hut","\u5C4B\u9876\u697C\u68AF\u95F4",160],["solar","\u5C4B\u9876\u592A\u9633\u80FD\u677F",80],["dish","\u5C4B\u9876\u536B\u661F\u9505",100],["wash","\u5C4B\u9876\u667E\u8863\u7EF3",150],["shade","\u5C4B\u9876\u906E\u9633\u68DA",180],["junk","\u5C4B\u9876\u6742\u7269",80],["mat","\u5C4B\u9876\u5730\u6BEF",12],["mast","\u5C4B\u9876\u5929\u7EBF",80]].map(([i,e,t])=>({id:"prop.roof-"+i,kind:"prop",name:e,look:"day",from:"parts",make:qb(i),budget:{tris:t},size:5,mid:1,rules:"ls-scene-design"}))];var Kc=i=>m0.find(e=>e.id===i);var Hi={bg:"#0a1018",fog:"#101a26",sky:"#6f8fb5",soil:"#1b1a1c",hemi:.95,sun:"#8fb2e0",sunK:.95,ex:1.5,fogK:.0018},Ir=Math.tan(15*Math.PI/180),hf=55*Math.PI/180,Jc=10.4,Dr=600,uf=i=>i*Math.PI/180,Zb=nt?et:Tr.A.pal,vn=o0("high"),{scene:Hn,renderer:ps,camera:cf,look:gi,rig:Bs,composer:g0}=vn;vn.resize();var ki=new va(Hi.sky,Hi.soil,Hi.hemi),rn=new pr(Hi.sun,Hi.sunK),fs=new pr("#ffffff",0);Hn.background=new ve(Hi.bg);Hn.fog=new ta(Hi.fog,Hi.fogK);Hn.add(ki,rn,fs,fs.target);rn.position.set(170,230,-120);rn.castShadow=!0;Object.assign(rn.shadow.camera,{left:-300,right:300,top:300,bottom:-300,near:10,far:700});rn.shadow.mapSize.setScalar(4096);rn.shadow.bias=-5e-4;rn.shadow.normalBias=.12;ps.shadowMap.autoUpdate=!1;var co=new Qt,kt=new jt(30,1,1,2e3),x0=new nn({color:"#000",fog:!1});Hn.add(co);kt.layers.enable(1);var Fs,ds,Lr=null,Qe={id:"unit.anvil",v:null,light:nt?"day":"night",size:"near",team:"me",yaw:35,pitch:27,zoom:1,live:!1,patch:null},Zt=null,ff=3,Nr=.6,df=[0,0],Gi=null;function Kb(){let i=null,e=-1e9;for(let t of ds.lamps)if(t.p[1]>5)for(let[n,s]of[[7,0],[-7,0],[0,7],[0,-7]]){let r=t.foot[0]+n,a=t.foot[1]+s;if(!Ge.unitFree(r,a,5)||Math.hypot(r,a)<45||a>60)continue;let o=Math.min(...ds.fleet.list.map(c=>Math.hypot(c.x-r,c.z-a))),l=Math.min(o,16)-Math.abs(Math.hypot(n,s)-7)-Math.abs(a+60)*.02;l>e&&(e=l,i=[r,a])}return i??[0,-60]}function Jb(i){if(i.site==="lighthouse")return{x:Ge.TOWER.x,z:Ge.TOWER.z,there:!0};let e=t=>({x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2,there:!0});if(i.site==="hospital")return e(Ge.buildings.find(t=>t.kind==="hospital"));if(i.site==="far")return{x:-236,z:-120,there:!0};if(i.site?.startsWith("floors:")){let t=+i.site.slice(7);return e([...Ge.buildings].filter(n=>n.kind!=="hospital").sort((n,s)=>Math.abs(n.floors-t)-Math.abs(s.floors-t)||Math.hypot(n.x0,n.z0)-Math.hypot(s.x0,s.z0))[0])}return{x:df[0],z:df[1],there:!1}}function v0(i,e){let t=hs[e.team],n=e.v??i.variants?.[0]??{},s;if(i.from==="live"){let r=i.id.split(".")[1];s=r==="barricade"?eo(n.w):r==="relay"?to():r==="respawn"?no(n.r,n.y):Uc[r](t),r==="barricade"&&s.userData.setState(["ok","hurt","broken"][n.st]),s.userData.move=a=>{let o=s.userData;r==="owl"?o.spin(a):r==="relay"?o.tick(a):o.pose?.(a,r==="wick"?e.state??"aim":e.state??"walk")}}else{s=new Qt;let r=i.make(Zb,nt);for(let a of Object.keys(r.parts)){let o=r.geometry(a);(a==="glow"||a==="facade"||a==="tower")&&o.setAttribute("aZ",new St(new Uint8Array(o.attributes.position.count),1)),s.add(new _t(o,xn[a]??xn.soft))}s.userData.solidAll=!0}return s.traverse(r=>{r.isMesh&&(r.frustumCulled=!1,r.castShadow=!r.material.transparent,r.receiveShadow=!0)}),s}function pf(){Zt&&(co.remove(Zt),Zt=null)}function Ur(i){let e=Qe;Qe={...Qe,...i},i.id&&i.id!==e.id&&(Yu(e.id,null),"patch"in i||(Qe.patch=null),"v"in i||(Qe.v=null),Qe.state=i.state);let t=Kc(Qe.id);if(!t||t.from==="note")return pf();("patch"in i||i.id!==void 0)&&Yu(t.id,Qe.patch),pf(),Zt=v0(t,Qe);let n=Qe.light==="studio"||Qe.light==="black"||Qe.light==="card",s=Jb(t),r=uf(Qe.yaw),a=vn.H;if(Gi={a:t,air:n,at:s},n?Zt.position.set(0,Dr+(t.fly,0),0):Zt.position.set(s.x,t.fly??ro(s.x,s.z),s.z),t.fly&&(Zt.userData.setAltitude(n?.9:t.fly),n)){let p=Zt.userData.fx;p&&(p.visible=!1)}Zt.visible=n||!s.there,Zt.rotation.y=n||!Qe.fixed?r:0,co.add(Zt),Qe.light==="black"&&Zt.traverse(p=>{(p.isMesh||p.isPoints||p.isSprite)&&(p.isMesh&&(Zt.userData.solidAll?!p.material.transparent:p===Zt.userData.body||p.userData.solid)?p.material=x0:p.visible=!1)});let o=(t.size??8)*(Qe.size==="map",1),l=Qe.size==="game"&&!n?0:t.mid??1,c,h;Qe.size==="game"?(c=a/(2*Ir*Jc)/Qe.zoom,h=hf):Qe.size==="map"?(c=Math.max(430/(2*Ir),470/(2*Ir*vn.W/a))*.99/Qe.zoom,h=64*Math.PI/180):(c=o/(2*Ir)*1.12/Math.min(1,vn.W/a/1.2)/Qe.zoom,h=uf(Qe.pitch));let u=n||Qe.size==="map"?0:s.x,f=n?0:Qe.size==="map"?-24:s.z,d=Zt.position.y*(Qe.size==="map"?0:1)-(t.fly&&!n&&Qe.size==="game"?t.fly*0:0),m=s.there&&!n&&Qe.size==="near"?r:0,g=d+(Qe.size==="map"?0:l);kt.fov=30,kt.aspect=vn.W/a,kt.near=Math.max(.5,c-170),kt.far=c+420,kt.position.set(u+Math.sin(m)*Math.cos(h)*c,g+Math.sin(h)*c,f+Math.cos(m)*Math.cos(h)*c),kt.lookAt(u,g,f),kt.updateProjectionMatrix(),kt.updateMatrixWorld(),kt.userData.px=2*Ir/ps.domElement.height,cf.position.copy(kt.position),cf.quaternion.copy(kt.quaternion),cf.updateMatrixWorld(),Bs.d=c,Bs.focus.set(u,0,f),Bs.map=Qe.size==="map"?1:0,g0.passes[0].camera=kt,_0(n),ff=3,mf()}function _0(i){let e=Hi;if(fs.intensity=0,gi.hurt.value=0,gi.sat.value=1,ds.cones&&(ds.cones.visible=!i),i){let t=Qe.light==="card";Hn.background=new ve(Qe.bg??(Qe.light==="black"?"#8a8f94":"#23272c")),Hn.fog.density=0,gi.vg.value=0,gi.day.value=0,gi.ex.value=1.5,ki.color.set("#cfd6de"),ki.groundColor.set("#3a3836"),ki.intensity=t?2.2:2.6,rn.color.set(t?"#fff0d8":"#ffffff"),rn.intensity=t?6.5:5,rn.position.set(-120,230,160),rn.target.position.set(0,0,0),rn.target.updateMatrixWorld(),t&&(fs.color.set("#9fc4ff"),fs.intensity=6,fs.position.set(90,Dr+60,-120),fs.target.position.set(0,Dr,0),fs.target.updateMatrixWorld()),Yt.uXr.value.set(0,0,1,0);return}nt?(Lr.placeSun(),ki.color.set("#ffffff"),Lr.sky(0,0,0),Hn.background?.isColor!==!0&&(Hn.background=new ve("#cbb796")),gi.vg.value=.42):(Hn.background=new ve(e.bg),Hn.fog.density=e.fogK*190/Bs.d,ki.color.set(e.sky),ki.groundColor.set(e.soil),ki.intensity=e.hemi,rn.color.set(e.sun),rn.intensity=e.sunK,rn.position.set(170,230,-120),rn.target.position.set(0,0,0),rn.target.updateMatrixWorld(),gi.ex.value=e.ex,gi.day.value=0,gi.vg.value=.85,gi.sat.value=.92),Yt.uXr.value.set(Gi.at.x,Gi.at.z,62,Qe.size==="game"&&!Gi.at.there?1:0),ps.shadowMap.needsUpdate=!0}function mf(){let i=Zt?.userData??{},e=i.tris??0;i.tris||Zt?.traverse(n=>{n.isMesh&&(e+=n.geometry.attributes.position.count/3)});let t={ready:!0,id:Qe.id,day:nt,tris:Math.round(e),light:Qe.light,size:Qe.size};return parent!==window&&parent.postMessage(t,"*"),t}function ho(i){Zu(i),Yt.uClk.value=i,Zt?.userData.move?.(i),Fs.far.d=Bs.d,!Gi?.air&&nt&&(Lr.zones($b,.016,"",0),Lr.frame(.5),Lr.castShadows([co],jb)),Fs.update(i,kt,ps.domElement.height),Fs.rain.k.value=Gi?.air||nt?0:.1*(Qe.size==="map"?.2:1),Fs.rain.c.value.copy(Bs.focus),Fs.beams.visible=!1,vn.render()}var $b=Ge.zones.map(()=>({dark:!1,light:1})),jb={group:new Qt};window.__show=i=>{Ur(i);for(let e=0;e<3;e++)ho(Nr);return mf()};window.__png=(i="image/png",e)=>(ho(Nr),ps.domElement.toDataURL(i,e));window.__cut=async(i,e,t,n="image/webp",s=.92)=>{let r=b=>{window.__show({...i,bg:b}),ho(Nr);let _=document.createElement("canvas");_.width=e,_.height=t;let w=_.getContext("2d",{willReadFrequently:!0});return w.imageSmoothingQuality="high",w.drawImage(ps.domElement,0,0,e,t),[_,w,w.getImageData(0,0,e,t)]},a=vn.bloom.enabled;vn.bloom.enabled=!i.sharp;let[o,l,c]=r("#000000"),h=r("#ffffff")[2],u=c.data,f=h.data,d=[u[0],u[1],u[2]],m=[f[0],f[1],f[2]];vn.bloom.enabled=a;let g=e,p=0,x=t,y=0;for(let b=0;b<u.length;b+=4){let _=0;for(let v=0;v<3;v++)_+=(f[b+v]-u[b+v])/Math.max(1,m[v]-d[v])/3;let w=1-_;w=w<.02?0:w>.985?1:w;let E=Math.max(u[b]-d[0],u[b+1]-d[1],u[b+2]-d[2],0)/255;w=Math.max(w,E>.03?Math.min(1,E):0);for(let v=0;v<3;v++)u[b+v]=w?Math.min(255,Math.max(0,u[b+v]-d[v]*(1-w))/w):0;if(u[b+3]=w*255,w>.5){let v=b/4%e,S=b/4/e|0;g=Math.min(g,v),p=Math.max(p,v),x=Math.min(x,S),y=Math.max(y,S)}}return l.putImageData(c,0,0),{url:o.toDataURL(n,s),box:[g,x,p,y]}};window.__row=(i,e=1,t=3)=>{pf(),Qe={...Qe,light:"black",size:"game",id:i[0],patch:null},Gi={a:Kc(i[0]),air:!0,at:{x:0,z:0}};let n=new Qt,s=[],r=0;for(let o of i){let l=Kc(o),c=v0(l,{...Qe,v:null,state:void 0});c.rotation.y=uf(35),l.fly&&c.userData.setAltitude(.9),c.userData.move?.(.6),c.updateMatrixWorld(!0);let h=c.userData.body,u=new Ln().setFromObject(h,!0),f=u.max.x-u.min.x;c.position.x=r-u.min.x,c.position.z=-(u.max.z+u.min.z)/2,s.push([o,r+f/2,f]),r+=f+t,c.traverse(d=>{d.isMesh&&(d===h||d.userData.solid?d.material=x0:d.visible=!1)}),n.add(c)}n.position.set(-(r-t)/2,Dr,0),co.add(n),Zt=n;let a=vn.H/(2*Ir*Jc*e);kt.aspect=vn.W/vn.H,kt.near=Math.max(.5,a-170),kt.far=a+420,kt.position.set(0,Dr+Math.sin(hf)*a,Math.cos(hf)*a),kt.lookAt(0,Dr,0),kt.updateProjectionMatrix(),kt.updateMatrixWorld(),g0.passes[0].camera=kt,Bs.d=a,_0(!0);for(let o=0;o<3;o++)ho(Nr);return s.map(([o,l,c])=>({id:o,x:vn.W/2+(l-(r-t)/2)*Jc*e,w:c*Jc*e}))};var Fr=ps.domElement,Os=null;Fr.style.touchAction="none";Fr.addEventListener("pointerdown",i=>{Os=[i.clientX,i.clientY,Qe.yaw,Qe.pitch],Fr.setPointerCapture(i.pointerId)});Fr.addEventListener("pointerup",()=>{Os=null});Fr.addEventListener("pointermove",i=>{if(!Os)return;let e=Gi?.at.there&&!Gi.air?-1:1;Ur({yaw:Os[2]+(i.clientX-Os[0])*.5*e,pitch:Math.min(88,Math.max(2,Os[3]+(i.clientY-Os[1])*.3))})});Fr.addEventListener("wheel",i=>{i.preventDefault(),Ur({zoom:Math.min(8,Math.max(.3,Qe.zoom*Math.exp(-i.deltaY*.0012)))})},{passive:!1});addEventListener("message",i=>{i.data?.show&&Ur(i.data.show),i.data?.row&&window.__row(i.data.row,i.data.k)});(async()=>{if(await $m(),Fs=d0(Hn),ds=r0(Hn,ps),nt)Lr=p0({scene:Hn,stage:vn,fx:Fs,world:ds,sun:rn,hemi:ki});else{for(let t=0;t<38;t++)ds.power.set(t,1);ds.power.flush()}df=Kb(),addEventListener("resize",()=>{vn.resize(),Ur({})});let i=new URLSearchParams(location.search);i.has("id")&&(Qe.id=i.get("id")),Ur({}),window.__ready=mf();let e=performance.now();requestAnimationFrame(function t(){requestAnimationFrame(t),!window.__still&&(Qe.live&&(Nr=(performance.now()-e)/1e3),(Qe.live||ff>0)&&(ff--,ho(Nr)))})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
