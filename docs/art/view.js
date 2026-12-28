(()=>{var ug=Object.defineProperty;var fg=(i,e)=>{for(var t in e)ug(i,t,{get:e[t],enumerable:!0})};var Fd=0,eu=1,Od=2;var fs=1,Bd=2,Ir=3,ds=0,wn=1,Tt=2,Bi=0,ps=1,Rn=2,tu=3,nu=4,gi=5;var Ns=100,zd=101,kd=102,Hd=103,Vd=104,Gd=200,ai=201,Wd=202,qd=203,iu=204,zi=205,Xd=206,Yd=207,Zd=208,$d=209,Kd=210,Jd=211,jd=212,Qd=213,ep=214,ol=0,ll=1,cl=2,mr=3,hl=4,ul=5,fl=6,dl=7,kl=0,tp=1,np=2,xi=0,su=1,ru=2,au=3,ou=4,lu=5,cu=6,hu=7,Gh="attached",ip="detached",uu=300,Us=301,Dr=302,Hl=303,Vl=304,gr=1e3,ui=1001,pl=1002,nn=1003,sp=1004;var ka=1005;var Ct=1006,Gl=1007;var On=1008;var hn=1009,fu=1010,du=1011,Lr=1012,Wl=1013,Bn=1014,zn=1015,Nt=1016,ql=1017,Xl=1018,Fs=1020,pu=35902,mu=35899,gu=1021,xu=1022,En=1023,Li=1026,ki=1027,ms=1028,Yl=1029,vi=1030,Zl=1031;var $l=1033,Ha=33776,Va=33777,Ga=33778,Wa=33779,Kl=35840,Jl=35841,jl=35842,Ql=35843,ec=36196,tc=37492,nc=37496,ic=37488,sc=37489,qa=37490,rc=37491,ac=37808,oc=37809,lc=37810,cc=37811,hc=37812,uc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,xc=37819,vc=37820,_c=37821,yc=36492,bc=36494,Mc=36495,Sc=36283,wc=36284,Xa=36285,Ec=36286;var pa=2300,ml=2301,rl=2302,Wh=2303,qh=2400,Xh=2401,Yh=2402;var rp=3200;var Ya=0,ap=1,Hi="",Nn="srgb",ma="srgb-linear",ga="linear",St="srgb";var al=7680;var op=519,lp=512,cp=513,hp=514,Za=515,up=516,fp=517,vu=518,_u=519,yu=35044,Vi=35048;var $a="300 es",Xn=2e3,xr=2001;function dg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dp(){let i=xa("canvas");return i.style.display="block",i}var jf={},vr=null;function va(...i){let e="THREE."+i.shift();vr?vr("log",e,...i):console.log(e,...i)}function pp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=pp(i);let e="THREE."+i.shift();if(vr)vr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=pp(i);let e="THREE."+i.shift();if(vr)vr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function da(...i){let e=i.join(" ");e in jf||(jf[e]=!0,Je(...i))}function mp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gp={[ol]:ol,[cl]:fl,[hl]:hl,[mr]:ul,[ll]:ll,[fl]:cl,[dl]:dl,[ul]:mr},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vh=Math.PI/180,gl=180/Math.PI;function gs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function mg(i,e){return(i%e+e)%e}function _h(i,e,t){return(1-t)*i+t*e}function xp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vp(i,e){if(e.constructor===Float32Array)return i;let t=Tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _p(i,e){if(e.constructor===Float32Array)return i;let t=Tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],m=r[a+3];if(f!==m||l!==u||c!==p||h!==g){let d=l*u+c*p+h*g+f*m;d<0&&(u=-u,p=-p,g=-g,m=-m,d=-d);let x=1-o;if(d<.9995){let y=Math.acos(d),_=Math.sin(y);x=Math.sin(x*y)/_,o=Math.sin(o*y)/_,l=l*x+u*o,c=c*x+p*o,h=h*x+g*o,f=f*x+m*o}else{l=l*x+u*o,c=c*x+p*o,h=h*x+g*o,f=f*x+m*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*p-c*u,e[t+1]=l*g+h*u+c*f-o*p,e[t+2]=c*g+h*p+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yh.copy(this).projectOnVector(e),this.sub(yh)}reflect(e){return this.sub(yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new H,Qf=new qt,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],m=s[0],d=s[3],x=s[6],y=s[1],_=s[4],v=s[7],S=s[2],w=s[5],b=s[8];return r[0]=a*m+o*y+l*S,r[3]=a*d+o*_+l*w,r[6]=a*x+o*v+l*b,r[1]=c*m+h*y+f*S,r[4]=c*d+h*_+f*w,r[7]=c*x+h*v+f*b,r[2]=u*m+p*y+g*S,r[5]=u*d+p*_+g*w,r[8]=u*x+p*v+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=t*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=f*m,e[1]=(s*c-h*n)*m,e[2]=(o*n-s*a)*m,e[3]=u*m,e[4]=(h*t-s*l)*m,e[5]=(s*r-o*t)*m,e[6]=p*m,e[7]=(n*l-c*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return da("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(e,t)),this}rotate(e){return da("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-e)),this}translate(e,t){return da("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bh=new Qe,ed=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gg(){let i={enabled:!0,workingColorSpace:ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ma]:{primaries:e,whitePoint:n,transfer:ga,toXYZ:ed,fromXYZ:td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:n,transfer:St,toXYZ:ed,fromXYZ:td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var gt=gg();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=xa("canvas")),er.width=e.width,er.height=e.height;let s=er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xg=0,_r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mh(s[a].image)):r.push(Mh(s[a]))}else r=Mh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var vg=0,Sh=new H,Sn=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,r=Ct,a=On,o=En,l=hn,c=i.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=gs(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=uu;Sn.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],m=l[2],d=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-m)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+m)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(p+1)/2,S=(x+1)/2,w=(h+u)/4,b=(f+m)/4,M=(g+d)/4;return _>v&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=b/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=M/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=b/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((d-g)*(d-g)+(f-m)*(f-m)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(d-g)/y,this.y=(f-m)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},It=class extends vl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var os=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,p,g,m,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,p,g,m,d)}set(e,t,n,s,r,a,o,l,c,h,f,u,p,g,m,d){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=p,x[7]=g,x[11]=m,x[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),a=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*f,g=o*h,m=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=u-m*c,t[9]=-o*l,t[2]=m-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,g=c*h,m=c*f;t[0]=u+m*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=m+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,g=c*h,m=c*f;t[0]=u-m*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=m-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*f,g=o*h,m=o*f;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+m,t[1]=l*f,t[5]=m*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,m=o*c;t[0]=l*h,t[4]=m-u*f,t[8]=g*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+g,t[10]=u-m*f}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,m=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+m,t[5]=a*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*h,t[10]=m*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_g,e,yg)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ts.crossVectors(n,Dn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ts.crossVectors(n,Dn)),ts.normalize(),Lo.crossVectors(Dn,ts),s[0]=ts.x,s[4]=Lo.x,s[8]=Dn.x,s[1]=ts.y,s[5]=Lo.y,s[9]=Dn.y,s[2]=ts.z,s[6]=Lo.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],m=n[6],d=n[10],x=n[14],y=n[3],_=n[7],v=n[11],S=n[15],w=s[0],b=s[4],M=s[8],A=s[12],R=s[1],N=s[5],C=s[9],G=s[13],D=s[2],B=s[6],Y=s[10],q=s[14],ce=s[3],P=s[7],F=s[11],V=s[15];return r[0]=a*w+o*R+l*D+c*ce,r[4]=a*b+o*N+l*B+c*P,r[8]=a*M+o*C+l*Y+c*F,r[12]=a*A+o*G+l*q+c*V,r[1]=h*w+f*R+u*D+p*ce,r[5]=h*b+f*N+u*B+p*P,r[9]=h*M+f*C+u*Y+p*F,r[13]=h*A+f*G+u*q+p*V,r[2]=g*w+m*R+d*D+x*ce,r[6]=g*b+m*N+d*B+x*P,r[10]=g*M+m*C+d*Y+x*F,r[14]=g*A+m*G+d*q+x*V,r[3]=y*w+_*R+v*D+S*ce,r[7]=y*b+_*N+v*B+S*P,r[11]=y*M+_*C+v*Y+S*F,r[15]=y*A+_*G+v*q+S*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],g=e[3],m=e[7],d=e[11],x=e[15],y=l*p-c*u,_=o*p-c*f,v=o*u-l*f,S=a*p-c*h,w=a*u-l*h,b=a*f-o*h;return t*(m*y-d*_+x*v)-n*(g*y-d*S+x*w)+s*(g*_-m*S+x*b)-r*(g*v-m*w+d*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],g=e[12],m=e[13],d=e[14],x=e[15],y=t*o-n*a,_=t*l-s*a,v=t*c-r*a,S=n*l-s*o,w=n*c-r*o,b=s*c-r*l,M=h*m-f*g,A=h*d-u*g,R=h*x-p*g,N=f*d-u*m,C=f*x-p*m,G=u*x-p*d,D=y*G-_*C+v*N+S*R-w*A+b*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return e[0]=(o*G-l*C+c*N)*B,e[1]=(s*C-n*G-r*N)*B,e[2]=(m*b-d*w+x*S)*B,e[3]=(u*w-f*b-p*S)*B,e[4]=(l*R-a*G-c*A)*B,e[5]=(t*G-s*R+r*A)*B,e[6]=(d*v-g*b-x*_)*B,e[7]=(h*b-u*v+p*_)*B,e[8]=(a*C-o*R+c*M)*B,e[9]=(n*R-t*C-r*M)*B,e[10]=(g*w-m*v+x*y)*B,e[11]=(f*v-h*w-p*y)*B,e[12]=(o*A-a*N-l*M)*B,e[13]=(t*N-n*A+s*M)*B,e[14]=(m*_-g*S-d*y)*B,e[15]=(h*S-f*_+u*y)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,g=r*f,m=a*h,d=a*f,x=o*f,y=l*c,_=l*h,v=l*f,S=n.x,w=n.y,b=n.z;return s[0]=(1-(m+x))*S,s[1]=(p+v)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(u+x))*w,s[6]=(d+y)*w,s[7]=0,s[8]=(g+_)*b,s[9]=(d-y)*b,s[10]=(1-(u+m))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=tr.set(s[0],s[1],s[2]).length(),o=tr.set(s[4],s[5],s[6]).length(),l=tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/o,f=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,t.setFromRotationMatrix(Jn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),g,m;if(l)g=r/(a-r),m=a*r/(a-r);else if(o===Xn)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===xr)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),g,m;if(l)g=1/(a-r),m=a/(a-r);else if(o===Xn)g=-2/(a-r),m=-(a+r)/(a-r);else if(o===xr)g=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new H,Jn=new qe,_g=new H(0,0,0),yg=new H(1,1,1),ts=new H,Lo=new H,Dn=new H,nd=new qe,id=new qt,gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return id.setFromEuler(this),this.setFromQuaternion(id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bg=0,sd=new H,nr=new qt,Ti=new qe,No=new H,sa=new H,Mg=new H,Sg=new qt,rd=new H(1,0,0),ad=new H(0,1,0),od=new H(0,0,1),ld={type:"added"},wg={type:"removed"},ir={type:"childadded",child:null},wh={type:"childremoved",child:null},_t=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new gn,n=new qt,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Qe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return sd.copy(e).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?No.copy(e):No.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(sa,No,this.up):Ti.lookAt(No,sa,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Ti),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ld),ir.child=e,this.dispatchEvent(ir),ir.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wg),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ld),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,Mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Sg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_t.DEFAULT_UP=new H(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eg={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let m of e.hand.values()){let d=t.getJointPose(m,n),x=this._getHandJoint(c,m);d!==null&&(x.matrix.fromArray(d.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=d.radius),x.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Eg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Eh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=mg(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Eh(a,r,e+1/3),this.g=Eh(a,r,e),this.b=Eh(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let n=yp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return gt.workingToColorSpace(pn.copy(this),e),Math.round(xt(pn.r*255,0,255))*65536+Math.round(xt(pn.g*255,0,255))*256+Math.round(xt(pn.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Nn){gt.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(Uo);let n=_h(ns.h,Uo.h,t),s=_h(ns.s,Uo.s,t),r=_h(ns.l,Uo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new ge;ge.NAMES=yp;var ba=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var di=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new H,Ai=new H,Th=new H,Ri=new H,sr=new H,rr=new H,cd=new H,Ah=new H,Rh=new H,Ch=new H,Ph=new vt,Ih=new vt,Dh=new vt,as=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jn.subVectors(s,t),Ai.subVectors(n,t),Th.subVectors(e,t);let a=jn.dot(jn),o=jn.dot(Ai),l=jn.dot(Th),c=Ai.dot(Ai),h=Ai.dot(Th),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ph.setScalar(0),Ih.setScalar(0),Dh.setScalar(0),Ph.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,n),Dh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ph,r.x),a.addScaledVector(Ih,r.y),a.addScaledVector(Dh,r.z),a}static isFrontFacing(e,t,n,s){return jn.subVectors(n,t),Ai.subVectors(e,t),jn.cross(Ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),jn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;sr.subVectors(s,n),rr.subVectors(r,n),Ah.subVectors(e,n);let l=sr.dot(Ah),c=rr.dot(Ah);if(l<=0&&c<=0)return t.copy(n);Rh.subVectors(e,s);let h=sr.dot(Rh),f=rr.dot(Rh);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(sr,a);Ch.subVectors(e,r);let p=sr.dot(Ch),g=rr.dot(Ch);if(g>=0&&p<=g)return t.copy(r);let m=p*c-l*g;if(m<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(rr,o);let d=h*g-p*f;if(d<=0&&f-h>=0&&p-g>=0)return cd.subVectors(r,s),o=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(cd,o);let x=1/(d+m+u);return a=m*x,o=u*x,t.copy(n).addScaledVector(sr,a).addScaledVector(rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(e.matrixWorld),this.union(Fo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),Oo.subVectors(this.max,ra),ar.subVectors(e.a,ra),or.subVectors(e.b,ra),lr.subVectors(e.c,ra),is.subVectors(or,ar),ss.subVectors(lr,or),Cs.subVectors(ar,lr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Cs.z,Cs.y,is.z,0,-is.x,ss.z,0,-ss.x,Cs.z,0,-Cs.x,-is.y,is.x,0,-ss.y,ss.x,0,-Cs.y,Cs.x,0];return!Lh(t,ar,or,lr,Oo)||(t=[1,0,0,0,1,0,0,0,1],!Lh(t,ar,or,lr,Oo))?!1:(Bo.crossVectors(is,ss),t=[Bo.x,Bo.y,Bo.z],Lh(t,ar,or,lr,Oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new H,new H,new H,new H,new H,new H,new H,new H],Qn=new H,Fo=new Un,ar=new H,or=new H,lr=new H,is=new H,ss=new H,Cs=new H,ra=new H,Oo=new H,Bo=new H,Ps=new H;function Lh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ps.fromArray(i,r);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=e.dot(Ps),c=t.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ii=Tg();function Tg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ag(i){Math.abs(i)>65504&&Je("DataUtils.toHalfFloat(): Value out of range."),i=xt(i,-65504,65504),Ii.floatView[0]=i;let e=Ii.uint32View[0],t=e>>23&511;return Ii.baseTable[t]+((e&8388607)>>Ii.shiftTable[t])}function Rg(i){let e=i>>10;return Ii.uint32View[0]=Ii.mantissaTable[Ii.offsetTable[e]+(i&1023)]+Ii.exponentTable[e],Ii.floatView[0]}var br=class{static toHalfFloat(e){return Ag(e)}static fromHalfFloat(e){return Rg(e)}},Yt=new H,zo=new We,Cg=0,wt=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yu,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?Tc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_p(e,this.array)}};var Mr=class extends wt{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var Ma=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sa=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pg=new Un,aa=new H,Nh=new H,cn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(Nh)),this.expandByPoint(aa.copy(e.center).sub(Nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ig=0,qn=new qe,Uh=new _t,cr=new H,Ln=new Un,oa=new Un,en=new H,Et=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dg(e)?Sa:Ma)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Uh.lookAt(e),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Ln.min,oa.min),Ln.expandByPoint(en),en.addVectors(Ln.max,oa.max),Ln.expandByPoint(en)):(Ln.expandByPoint(oa.min),Ln.expandByPoint(oa.max))}Ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(e,c),en.add(cr)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new H,l[A]=new H;let h=new H,f=new H,u=new H,p=new We,g=new We,m=new We,d=new H,x=new H;function y(A,R,N){c[A]=c[R]=c[N]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,R),m.fromBufferAttribute(r,N),f.sub(h),u.sub(h),g.sub(p),m.sub(p);let C=1/(g.x*m.y-m.x*g.y);isFinite(C)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(u,-g.y).multiplyScalar(C),x.copy(u).multiplyScalar(g.x).addScaledVector(f,-m.x).multiplyScalar(C),o[A].add(d),o[R].add(d),o[N].add(d),l[A].add(x),l[R].add(x),l[N].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,R=_.length;A<R;++A){let N=_[A],C=N.start,G=N.count;for(let D=C,B=C+G;D<B;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new H,S=new H,w=new H,b=new H;function M(A){w.fromBufferAttribute(s,A),b.copy(w);let R=o[A];v.copy(R),v.sub(w.multiplyScalar(w.dot(R))).normalize(),S.crossVectors(b,R);let C=S.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,R=n.count;A<R;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,f=new H;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),m=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let m=0,d=l.length;m<d;m++){o.isInterleavedBufferAttribute?p=l[m]*o.data.stride+o.offset:p=l[m]*h;for(let x=0;x<h;x++)u[g++]=c[p++]}return new wt(u,h,f)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_l=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yu,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=gs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new H,ti=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Tc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_p(e,this.data.array)}},Fh=new H,Dg=new H,Lg=new Qe,ei=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fh.subVectors(n,t).cross(Dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lg.getNormalMatrix(e),s=this.coplanarPoint(Fh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ng=0,pi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=ps,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=zi,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Pi=new H,Oh=new H,ko=new H,Ho=new H,Sr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oh.copy(e).add(t).multiplyScalar(.5),ko.copy(t).sub(e).normalize(),Ho.copy(this.origin).sub(Oh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ko),o=Ho.dot(this.direction),l=-Ho.dot(ko),c=Ho.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let m=1/h;f*=m,u*=m,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Oh).addScaledVector(ko,u),p}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,m=t.y-a.y,d=t.z-a.z,x=n.x-a.x,y=n.y-a.y,_=n.z-a.z,v=Math.abs(l),S=Math.abs(c),w=Math.abs(h),b,M,A,R,N,C,G,D,B,Y,q,ce;if(v>=S&&v>=w?(A=l,C=f,B=g,ce=x,l>=0?(b=c,M=h,R=u,N=p,G=m,D=d,Y=y,q=_):(b=h,M=c,R=p,N=u,G=d,D=m,Y=_,q=y)):S>=w?(A=c,C=u,B=m,ce=y,c>=0?(b=h,M=l,R=p,N=f,G=d,D=g,Y=_,q=x):(b=l,M=h,R=f,N=p,G=g,D=d,Y=x,q=_)):(A=h,C=p,B=d,ce=_,h>=0?(b=l,M=c,R=f,N=u,G=g,D=m,Y=x,q=y):(b=c,M=l,R=u,N=f,G=m,D=g,Y=y,q=x)),A===0)return null;let P=b/A,F=M/A,V=1/A,se=R-P*C,he=N-F*C,U=G-P*B,ae=D-F*B,z=Y-P*ce,ie=q-F*ce,ee=z*ae-ie*U,de=se*ie-he*z,Se=U*he-ae*se;if(s){if(ee<0||de<0||Se<0)return null}else if((ee<0||de<0||Se<0)&&(ee>0||de>0||Se>0))return null;let Me=ee+de+Se;if(Me===0)return null;let Ue=V*(ee*C+de*B+Se*ce);return(Me>0?Ue<0:Ue>0)?null:this.at(Ue/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ud=new qe,Is=new Sr,Vo=new cn,fd=new H,Go=new H,Wo=new H,qo=new H,Bh=new H,Xo=new H,dd=new H,Yo=new H,ft=class extends _t{constructor(e=new Et,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Bh.fromBufferAttribute(f,e),a?Xo.addScaledVector(Bh,h):Xo.addScaledVector(Bh.sub(t),h))}t.add(Xo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(Vo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Vo,fd)===null||Is.origin.distanceToSquared(fd)>(e.far-e.near)**2))&&(ud.copy(r).invert(),Is.copy(e.ray).applyMatrix4(ud),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=u.length;g<m;g++){let d=u[g],x=a[d.materialIndex],y=Math.max(d.start,p.start),_=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let v=y,S=_;v<S;v+=3){let w=o.getX(v),b=o.getX(v+1),M=o.getX(v+2);s=Zo(this,x,e,n,c,h,f,w,b,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let d=g,x=m;d<x;d+=3){let y=o.getX(d),_=o.getX(d+1),v=o.getX(d+2);s=Zo(this,a,e,n,c,h,f,y,_,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,m=u.length;g<m;g++){let d=u[g],x=a[d.materialIndex],y=Math.max(d.start,p.start),_=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let v=y,S=_;v<S;v+=3){let w=v,b=v+1,M=v+2;s=Zo(this,x,e,n,c,h,f,w,b,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);for(let d=g,x=m;d<x;d+=3){let y=d,_=d+1,v=d+2;s=Zo(this,a,e,n,c,h,f,y,_,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Ug(i,e,t,n,s,r,a,o){let l;if(e.side===wn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ds,o),l===null)return null;Yo.copy(o),Yo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yo);return c<t.near||c>t.far?null:{distance:c,point:Yo.clone(),object:i}}function Zo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Go),i.getVertexPosition(l,Wo),i.getVertexPosition(c,qo);let h=Ug(i,e,t,n,Go,Wo,qo,dd);if(h){let f=new H;as.getBarycoord(dd,Go,Wo,qo,f),s&&(h.uv=as.getInterpolatedAttribute(s,o,l,c,f,new We)),r&&(h.uv1=as.getInterpolatedAttribute(r,o,l,c,f,new We)),a&&(h.normal=as.getInterpolatedAttribute(a,o,l,c,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};as.getNormal(Go,Wo,qo,u.normal),h.face=u,h.barycoord=f}return h}var la=new vt,pd=new vt,md=new vt,Fg=new vt,gd=new qe,$o=new H,zh=new cn,xd=new qe,kh=new Sr,wa=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gh,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$o),this.boundingBox.expandByPoint($o)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$o),this.boundingSphere.expandByPoint($o)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zh.copy(this.boundingSphere),zh.applyMatrix4(s),e.ray.intersectsSphere(zh)!==!1&&(xd.copy(s).invert(),kh.copy(e.ray).applyMatrix4(xd),!(this.boundingBox!==null&&kh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;pd.fromBufferAttribute(s.attributes.skinIndex,e),md.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(la.copy(t),t.set(0,0,0,0)):(la.set(t.x,t.y,t.z,1),t.set(0,0,0)),la.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=md.getComponent(r);if(a!==0){let o=pd.getComponent(r);gd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Fg.copy(la).applyMatrix4(gd),a)}}return t.isVector4&&(t.w=la.w),t.applyMatrix4(this.bindMatrixInverse)}},wr=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},rn=class extends Sn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=nn,h=nn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vd=new qe,Og=new qe,Er=class i{constructor(e=[],t=[]){this.uuid=gs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Og;vd.multiplyMatrices(o,t[r]),vd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new rn(t,e,e,En,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Je("Skeleton: No bone found with UUID:",r),a=new wr),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},xn=class extends wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hr=new qe,_d=new qe,Ko=[],yd=new Un,Bg=new qe,ca=new ft,ha=new cn,Ni=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),yd.copy(e.boundingBox).applyMatrix4(hr),this.boundingBox.union(yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hr),ha.copy(e.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),_d.multiplyMatrices(n,hr),ca.matrixWorld=_d,ca.raycast(e,Ko);for(let a=0,o=Ko.length;a<o;a++){let l=Ko[a];l.instanceId=r,l.object=this,t.push(l)}Ko.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rn(new Float32Array(s*this.count),s,this.count,ms,zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new cn,zg=new We(.5,.5),Jo=new H,mi=class{constructor(e=new ei,t=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],m=r[9],d=r[10],x=r[11],y=r[12],_=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-a,p-h,x-g,S-y).normalize(),s[1].setComponents(c+a,p+h,x+g,S+y).normalize(),s[2].setComponents(c+o,p+f,x+m,S+_).normalize(),s[3].setComponents(c-o,p-f,x-m,S-_).normalize(),n)s[4].setComponents(l,u,d,v).normalize(),s[5].setComponents(c-l,p-u,x-d,S-v).normalize();else if(s[4].setComponents(c-l,p-u,x-d,S-v).normalize(),t===Xn)s[5].setComponents(c+l,p+u,x+d,S+v).normalize();else if(t===xr)s[5].setComponents(l,u,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=zg.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Jo.x=s.normal.x>0?e.max.x:e.min.x,Jo.y=s.normal.y>0?e.max.y:e.min.y,Jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bd=new qe,yl=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new mi),n[s].setFromProjectionMatrix(bd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new mi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ea=class extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bl=new H,Ml=new H,Md=new qe,ua=new Sr,jo=new cn,Hh=new H,Sd=new H,Sl=class extends _t{constructor(e=new Et,t=new Ea){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bl.fromBufferAttribute(t,s-1),Ml.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bl.distanceTo(Ml);e.setAttribute("lineDistance",new ct(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;Md.copy(s).invert(),ua.copy(e.ray).applyMatrix4(Md);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let m=p,d=g-1;m<d;m+=c){let x=h.getX(m),y=h.getX(m+1),_=Qo(this,e,ua,l,x,y,m);_&&t.push(_)}if(this.isLineLoop){let m=h.getX(g-1),d=h.getX(p),x=Qo(this,e,ua,l,m,d,g-1);x&&t.push(x)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let m=p,d=g-1;m<d;m+=c){let x=Qo(this,e,ua,l,m,m+1,m);x&&t.push(x)}if(this.isLineLoop){let m=Qo(this,e,ua,l,g-1,p,g-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(bl.fromBufferAttribute(o,s),Ml.fromBufferAttribute(o,r),t.distanceSqToSegment(bl,Ml,Hh,Sd)>n)return;Hh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Hh);if(!(c<e.near||c>e.far))return{distance:c,point:Sd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var wd=new H,Ed=new H,Tr=class extends Sl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)wd.fromBufferAttribute(t,s),Ed.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wd.distanceTo(Ed);e.setAttribute("lineDistance",new ct(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ta=class extends Sn{constructor(e=[],t=Us,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ui=class extends Sn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ni=class extends Sn{constructor(e,t,n=Bn,s,r,a,o=nn,l=nn,c,h=Li,f=1){if(h!==Li&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Aa=class extends ni{constructor(e,t=Bn,n=Us,s,r,a=nn,o=nn,l,c=Li){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ra=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ii=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2));function g(m,d,x,y,_,v,S,w,b,M,A){let R=v/b,N=S/M,C=v/2,G=S/2,D=w/2,B=b+1,Y=M+1,q=0,ce=0,P=new H;for(let F=0;F<Y;F++){let V=F*N-G;for(let se=0;se<B;se++){let he=se*R-C;P[m]=he*y,P[d]=V*_,P[x]=D,c.push(P.x,P.y,P.z),P[m]=0,P[d]=0,P[x]=w>0?1:-1,h.push(P.x,P.y,P.z),f.push(se/b),f.push(1-F/M),q+=1}}for(let F=0;F<M;F++)for(let V=0;V<b;V++){let se=u+V+B*F,he=u+V+B*(F+1),U=u+(V+1)+B*(F+1),ae=u+(V+1)+B*F;l.push(se,he,ae),l.push(he,U,ae),ce+=6}o.addGroup(p,ce,A),p+=ce,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var An=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,m=[],d=n/2,x=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(p,2));function y(){let v=new H,S=new H,w=0,b=(t-e)/n;for(let M=0;M<=r;M++){let A=[],R=M/r,N=R*(t-e)+e;for(let C=0;C<=s;C++){let G=C/s,D=G*l+o,B=Math.sin(D),Y=Math.cos(D);S.x=N*B,S.y=-R*n+d,S.z=N*Y,f.push(S.x,S.y,S.z),v.set(B,b,Y).normalize(),u.push(v.x,v.y,v.z),p.push(G,1-R),A.push(g++)}m.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){let R=m[A][M],N=m[A+1][M],C=m[A+1][M+1],G=m[A][M+1];(e>0||A!==0)&&(h.push(R,N,G),w+=3),(t>0||A!==r-1)&&(h.push(N,C,G),w+=3)}c.addGroup(x,w,0),x+=w}function _(v){let S=g,w=new We,b=new H,M=0,A=v===!0?e:t,R=v===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,d*R,0),u.push(0,R,0),p.push(.5,.5),g++;let N=g;for(let C=0;C<=s;C++){let D=C/s*l+o,B=Math.cos(D),Y=Math.sin(D);b.x=A*Y,b.y=d*R,b.z=A*B,f.push(b.x,b.y,b.z),u.push(0,R,0),w.x=B*.5+.5,w.y=Y*.5*R+.5,p.push(w.x,w.y),g++}for(let C=0;C<s;C++){let G=S+C,D=N+C;v===!0?h.push(D,D+1,G):h.push(D+1,D,G),M+=3}c.addGroup(x,M,v===!0?1:2),x+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ca=class i extends An{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wl=class i extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new H,v=new H,S=new H;for(let w=0;w<t.length;w+=3)p(t[w+0],_),p(t[w+1],v),p(t[w+2],S),l(_,v,S,y)}function l(y,_,v,S){let w=S+1,b=[];for(let M=0;M<=w;M++){b[M]=[];let A=y.clone().lerp(v,M/w),R=_.clone().lerp(v,M/w),N=w-M;for(let C=0;C<=N;C++)C===0&&M===w?b[M][C]=A:b[M][C]=A.clone().lerp(R,C/N)}for(let M=0;M<w;M++)for(let A=0;A<2*(w-M)-1;A++){let R=Math.floor(A/2);A%2===0?(u(b[M][R+1]),u(b[M+1][R]),u(b[M][R])):(u(b[M][R+1]),u(b[M+1][R+1]),u(b[M+1][R]))}}function c(y){let _=new H;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new H;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=d(y)/2/Math.PI+.5,S=x(y)/Math.PI+.5;a.push(v,1-S)}g(),f()}function f(){for(let y=0;y<a.length;y+=6){let _=a[y+0],v=a[y+2],S=a[y+4],w=Math.max(_,v,S),b=Math.min(_,v,S);w>.9&&b<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function p(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let y=new H,_=new H,v=new H,S=new H,w=new We,b=new We,M=new We;for(let A=0,R=0;A<r.length;A+=9,R+=6){y.set(r[A+0],r[A+1],r[A+2]),_.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),w.set(a[R+0],a[R+1]),b.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),S.copy(y).add(_).add(v).divideScalar(3);let N=d(S);m(w,R+0,y,N),m(b,R+2,_,N),m(M,R+4,v,N)}}function m(y,_,v,S){S<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=S/2/Math.PI+.5)}function d(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};function kg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=bp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=qg(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let p=i[u],g=i[u+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Pa(r,a,t,o,l,c,0),a}function bp(i,e,t,n,s){let r;if(s===nx(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Td(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Td(a/n|0,i[a],i[a+1],r);return r&&Ar(r,r.next)&&(Da(r),r=r.next),r}function Ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ar(t,t.next)||zt(t.prev,t,t.next)===0)){if(Da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Kg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Vg(i,n,s,r):Hg(i)){e.push(l.i,i.i,c.i),Da(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Gg(Ls(i),e),Pa(i,e,t,n,s,r,2)):a===2&&Wg(i,e,t,n,s,r):Pa(Ls(i),e,t,n,s,r,1);break}}}function Hg(i){let e=i.prev,t=i,n=i.next;if(zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&fa(s,o,r,l,a,c,g.x,g.y)&&zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(h,f,u),m=Math.max(o,l,c),d=Math.max(h,f,u),x=Zh(p,g,e,t,n),y=Zh(m,d,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=x&&v&&v.z<=y;){if(_.x>=p&&_.x<=m&&_.y>=g&&_.y<=d&&_!==s&&_!==a&&fa(o,h,l,f,c,u,_.x,_.y)&&zt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=p&&v.x<=m&&v.y>=g&&v.y<=d&&v!==s&&v!==a&&fa(o,h,l,f,c,u,v.x,v.y)&&zt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=x;){if(_.x>=p&&_.x<=m&&_.y>=g&&_.y<=d&&_!==s&&_!==a&&fa(o,h,l,f,c,u,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=m&&v.y>=g&&v.y<=d&&v!==s&&v!==a&&fa(o,h,l,f,c,u,v.x,v.y)&&zt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Gg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ar(n,s)&&Sp(n,t,t.next,s)&&Ia(n,s)&&Ia(s,n)&&(e.push(n.i,t.i,s.i),Da(t),Da(t.next),t=i=s),t=t.next}while(t!==i);return Ls(t)}function Wg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qg(a,o)){let l=wp(a,o);a=Ls(a,a.next),l=Ls(l,l.next),Pa(a,e,t,n,s,r,0),Pa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function qg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=bp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jg(c))}s.sort(Xg);for(let r=0;r<s.length;r++)t=Yg(s[r],t);return t}function Xg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yg(i,e){let t=Zg(i,e);if(!t)return e;let n=wp(t,i);return Ls(n,n.next),Ls(t,t.next)}function Zg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ar(i,t))return t;do{if(Ar(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Mp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Ia(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&$g(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function $g(i,e){return zt(i.prev,i,e.prev)<0&&zt(e.next,i,i.next)<0}function Kg(i,e,t,n){let s=i;do s.z===0&&(s.z=Zh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jg(s)}function Jg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Zh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Mp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function fa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Mp(i,e,t,n,s,r,a,o)}function Qg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ex(i,e)&&(Ia(i,e)&&Ia(e,i)&&tx(i,e)&&(zt(i.prev,i,e.prev)||zt(i,e.prev,e))||Ar(i,e)&&zt(i.prev,i,i.next)>0&&zt(e.prev,e,e.next)>0)}function zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ar(i,e){return i.x===e.x&&i.y===e.y}function Sp(i,e,t,n){let s=tl(zt(i,e,t)),r=tl(zt(i,e,n)),a=tl(zt(t,n,i)),o=tl(zt(t,n,e));return!!(s!==r&&a!==o||s===0&&el(i,t,e)||r===0&&el(i,n,e)||a===0&&el(t,i,n)||o===0&&el(t,e,n))}function el(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function tl(i){return i>0?1:i<0?-1:0}function ex(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Sp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ia(i,e){return zt(i.prev,i,i.next)<0?zt(i,e,i.next)>=0&&zt(i,i.prev,e)>=0:zt(i,e,i.prev)<0||zt(i,i.next,e)<0}function tx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wp(i,e){let t=$h(i.i,i.x,i.y),n=$h(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Td(i,e,t,n){let s=$h(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $h(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Kh=class{static triangulate(e,t,n=2){return kg(e,t,n)}},La=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ad(e),Rd(n,e);let a=e.length;t.forEach(Ad);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Rd(n,t[l]);let o=Kh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ad(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Fi=class i extends wl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Na=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,p=[],g=[],m=[],d=[];for(let x=0;x<h;x++){let y=x*u-a;for(let _=0;_<c;_++){let v=_*f-r;g.push(v,-y,0),m.push(0,0,1),d.push(_/o),d.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let _=y+c*x,v=y+c*(x+1),S=y+1+c*(x+1),w=y+1+c*x;p.push(_,v,w),p.push(v,S,w)}this.setIndex(p),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(m,3)),this.setAttribute("uv",new ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rr=class i extends Et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new H,p=new H,g=new H;for(let m=0;m<=n;m++){let d=a+m/n*o;for(let x=0;x<=s;x++){let y=x/s*r;p.x=(e+t*Math.cos(d))*Math.cos(y),p.y=(e+t*Math.cos(d))*Math.sin(y),p.z=t*Math.sin(d),c.push(p.x,p.y,p.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),f.push(x/s),f.push(m/n)}}for(let m=1;m<=n;m++)for(let d=1;d<=s;d++){let x=(s+1)*m+d-1,y=(s+1)*(m-1)+d-1,_=(s+1)*(m-1)+d,v=(s+1)*m+d;l.push(x,y,v),l.push(y,_,v)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Cd(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Cd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function Cd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ix(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Bs={clone:Os,merge:vn},sx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ht=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sx,this.fragmentShader=rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=ix(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},El=class extends ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oi=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ls=class extends pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tl=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Al=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ur(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var cs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends cs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xh:r=e,o=2*t-n;break;case Yh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:a=e,l=2*n-t;break;case Yh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),m=g*g,d=m*g,x=-u*d+2*u*m-u*g,y=(1+u)*d+(-1.5-2*u)*m+(-.5+u)*g+1,_=(-1-p)*d+(1.5+p)*m+.5*g,v=p*d-p*m;for(let S=0;S!==o;++S)r[S]=x*a[h+S]+y*a[c+S]+_*a[l+S]+v*a[f+S];return r}},Cl=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Pl=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Il=class extends cs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),m=1-g;for(let d=0;d!==o;++d)r[d]=a[c+d]*m+a[l+d]*g;return r}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let m=a[c+g],d=a[l+g],x=p*u+g*2,y=f[x],_=f[x+1],v=e*u+g*2,S=h[v],w=h[v+1],b=ox(n,t,y,S,s);r[g]=Ep(b,m,_,w,d)}return r}};function Ep(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ax(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ox(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ep(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ax(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ur(t,this.TimeBufferType),this.values=ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ur(e.times,Array),values:ur(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),nl(e.settings)&&(n.settings={inTangents:ur(e.settings.inTangents,Array),outTangents:ur(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Il(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pa:t=this.InterpolantFactoryMethodDiscrete;break;case ml:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break;case Wh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;nl(this.settings)&&(Pd(this.settings.inTangents,e),Pd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;nl(this.settings)&&(Id(this.settings.inTangents,e),Id(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){at("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&pg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let m=t[f+g];if(m!==t[u+g]||m!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Id(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=ml;var hs=class extends Fn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=pa;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Dl.prototype.ValueTypeName="color";var Ll=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Ll.prototype.ValueTypeName="number";var Nl=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)qt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ua=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Fn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=pa;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Ul.prototype.ValueTypeName="vector";var Fl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new Fl,Ol=class{constructor(e){this.manager=e!==void 0?e:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends _t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Oa=class extends Fa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vh=new qe,Dd=new H,Ld=new H,Bl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mi,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ld),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===xr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},il=new H,sl=new qt,hi=new H,Ba=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(il,sl,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(il,sl,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new H,Nd=new We,Ud=new We,tn=class extends Ba{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gl*2*Math.atan(Math.tan(vh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Nd,Ud),t.subVectors(Ud,Nd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var si=class extends Ba{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jh=class extends Bl{constructor(){super(new si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends Fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Jh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var an=class extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var fr=-90,dr=1,Pr=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(fr,dr,e,t);s.layers=this.layers,this.add(s);let r=new tn(fr,dr,e,t);r.layers=this.layers,this.add(r);let a=new tn(fr,dr,e,t);a.layers=this.layers,this.add(a);let o=new tn(fr,dr,e,t);o.layers=this.layers,this.add(o);let l=new tn(fr,dr,e,t);l.layers=this.layers,this.add(l);let c=new tn(fr,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zl=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},za=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=lx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function lx(){this._document.hidden===!1&&this.reset()}var Mu="\\[\\]\\.:\\/",cx=new RegExp("["+Mu+"]","g"),Su="[^"+Mu+"]",hx="[^"+Mu.replace("\\.","")+"]",ux=/((?:WC+[\/:])*)/.source.replace("WC",Su),fx=/(WCOD+)?/.source.replace("WCOD",hx),dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Su),px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Su),mx=new RegExp("^"+ux+fx+dx+px+"$"),gx=["material","materials","bones","map"],jh=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cx,"")}static parseTrackName(e){let t=mx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=jh;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qb=new Float32Array(1);var ri=class extends _l{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Qh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function wu(i,e,t,n){let s=xx(n);switch(t){case gu:return i*e;case ms:return i*e/s.components*s.byteLength;case Yl:return i*e/s.components*s.byteLength;case vi:return i*e*2/s.components*s.byteLength;case Zl:return i*e*2/s.components*s.byteLength;case xu:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case $l:return i*e*4/s.components*s.byteLength;case Ha:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:case Ql:return Math.max(i,16)*Math.max(e,8)/4;case Kl:case jl:return Math.max(i,8)*Math.max(e,8)/2;case ec:case tc:case ic:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:case qa:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yc:case bc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xa:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xx(i){switch(i){case hn:case fu:return{byteLength:1,components:1};case Lr:case du:case Nt:return{byteLength:2,components:1};case ql:case Xl:return{byteLength:2,components:4};case Bn:case Wl:case zn:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Zp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bx(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],m=f[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++u,f[u]=m)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let m=f[p];i.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sx=`#ifdef USE_ALPHAHASH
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
#endif`,wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rx=`#ifdef USE_AOMAP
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
#endif`,Cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Px=`#ifdef USE_BATCHING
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
#endif`,Ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ux=`#ifdef USE_IRIDESCENCE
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
#endif`,Fx=`#ifdef USE_BUMPMAP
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qx=`#define PI 3.141592653589793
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
} // validated`,Xx=`vec3 transformedNormal = objectNormal;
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
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jx="gl_FragColor = linearToOutputTexel( gl_FragColor );",jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qx=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,_1=`uniform sampler2D dfgLUT;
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
}`,y1=`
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I1=`#if defined( USE_POINTS_UV )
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
#endif`,D1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U1=`#if defined( USE_MORPHCOLORS )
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
#endif`,F1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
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
#endif`,B1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W1=`#ifdef USE_NORMALMAP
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
#endif`,q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,av=`float getShadowMask() {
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
}`,ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lv=`#ifdef USE_SKINNING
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
#endif`,cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mv=`#ifdef USE_TRANSMISSION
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
#endif`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mv=`uniform sampler2D t2D;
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform float backgroundBlurriness;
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
}`,Rv=`#if DEPTH_PACKING == 3200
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
}`,Cv=`#define DISTANCE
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
}`,Pv=`#define DISTANCE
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`uniform float scale;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#define LAMBERT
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
}`,Bv=`#define LAMBERT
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
}`,zv=`#define MATCAP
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
}`,kv=`#define MATCAP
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
}`,Hv=`#define NORMAL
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
}`,Vv=`#define NORMAL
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
}`,Gv=`#define PHONG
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
}`,Wv=`#define PHONG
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
}`,qv=`#define STANDARD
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
}`,Xv=`#define STANDARD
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
}`,Yv=`#define TOON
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
}`,Zv=`#define TOON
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
}`,$v=`uniform float size;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Qv=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Mx,alphahash_pars_fragment:Sx,alphamap_fragment:wx,alphamap_pars_fragment:Ex,alphatest_fragment:Tx,alphatest_pars_fragment:Ax,aomap_fragment:Rx,aomap_pars_fragment:Cx,batching_pars_vertex:Px,batching_vertex:Ix,begin_vertex:Dx,beginnormal_vertex:Lx,bsdfs:Nx,iridescence_fragment:Ux,bumpmap_pars_fragment:Fx,clipping_planes_fragment:Ox,clipping_planes_pars_fragment:Bx,clipping_planes_pars_vertex:zx,clipping_planes_vertex:kx,color_fragment:Hx,color_pars_fragment:Vx,color_pars_vertex:Gx,color_vertex:Wx,common:qx,defaultnormal_vertex:Xx,displacementmap_pars_vertex:Yx,displacementmap_vertex:Zx,emissivemap_fragment:$x,emissivemap_pars_fragment:Kx,colorspace_fragment:Jx,colorspace_pars_fragment:jx,envmap_fragment:Qx,envmap_common_pars_fragment:e1,envmap_pars_fragment:t1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:d1,envmap_vertex:i1,fog_vertex:s1,fog_pars_vertex:r1,fog_fragment:a1,fog_pars_fragment:o1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:c1,lights_lambert_fragment:h1,lights_lambert_pars_fragment:u1,lights_pars_begin:f1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:x1,lights_physical_fragment:v1,lights_physical_pars_fragment:_1,lights_fragment_begin:y1,lights_fragment_maps:b1,lights_fragment_end:M1,lightprobes_pars_fragment:S1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:E1,logdepthbuf_pars_vertex:T1,logdepthbuf_vertex:A1,map_fragment:R1,map_pars_fragment:C1,map_particle_fragment:P1,map_particle_pars_fragment:I1,metalnessmap_fragment:D1,metalnessmap_pars_fragment:L1,morphinstance_vertex:N1,morphcolor_vertex:U1,morphnormal_vertex:F1,morphtarget_pars_vertex:O1,morphtarget_vertex:B1,normal_fragment_begin:z1,normal_fragment_maps:k1,normal_pars_fragment:H1,normal_pars_vertex:V1,normal_vertex:G1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:q1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:Z1,opaque_fragment:$1,packing:K1,premultiplied_alpha_fragment:J1,project_vertex:j1,dithering_fragment:Q1,dithering_pars_fragment:ev,roughnessmap_fragment:tv,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:sv,shadowmap_vertex:rv,shadowmask_pars_fragment:av,skinbase_vertex:ov,skinning_pars_vertex:lv,skinning_vertex:cv,skinnormal_vertex:hv,specularmap_fragment:uv,specularmap_pars_fragment:fv,tonemapping_fragment:dv,tonemapping_pars_fragment:pv,transmission_fragment:mv,transmission_pars_fragment:gv,uv_pars_fragment:xv,uv_pars_vertex:vv,uv_vertex:_v,worldpos_vertex:yv,background_vert:bv,background_frag:Mv,backgroundCube_vert:Sv,backgroundCube_frag:wv,cube_vert:Ev,cube_frag:Tv,depth_vert:Av,depth_frag:Rv,distance_vert:Cv,distance_frag:Pv,equirect_vert:Iv,equirect_frag:Dv,linedashed_vert:Lv,linedashed_frag:Nv,meshbasic_vert:Uv,meshbasic_frag:Fv,meshlambert_vert:Ov,meshlambert_frag:Bv,meshmatcap_vert:zv,meshmatcap_frag:kv,meshnormal_vert:Hv,meshnormal_frag:Vv,meshphong_vert:Gv,meshphong_frag:Wv,meshphysical_vert:qv,meshphysical_frag:Xv,meshtoon_vert:Yv,meshtoon_frag:Zv,points_vert:$v,points_frag:Kv,shadow_vert:Jv,shadow_frag:jv,sprite_vert:Qv,sprite_frag:e_},Re={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},yi={basic:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:vn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:vn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ge(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:vn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:vn([Re.points,Re.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:vn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:vn([Re.common,Re.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:vn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:vn([Re.sprite,Re.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:vn([Re.common,Re.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:vn([Re.lights,Re.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};yi.physical={uniforms:vn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Ac={r:0,b:0,g:0},t_=new qe,$p=new Qe;$p.set(-1,0,0,0,1,0,0,0,1);function n_(i,e,t,n,s,r){let a=new ge(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function p(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let v=y.backgroundBlurriness>0;_=e.get(_,v)}return _}function g(y){let _=!1,v=p(y);v===null?d(a,o):v&&v.isColor&&(d(v,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let v=p(_);v&&v.isCubeTexture?(c===void 0&&(c=new ft(new ii(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:Os(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($p),c.material.toneMapped=gt.getTransfer(v.colorSpace)!==St,(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ft(new Na(2,2),new ht({name:"BackgroundMaterial",uniforms:Os(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=gt.getTransfer(v.colorSpace)!==St,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,_){y.getRGB(Ac,bu(i)),t.buffers.color.setClear(Ac.r,Ac.g,Ac.b,_,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),o=_,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,d(a,o)},render:g,addToRenderList:m,dispose:x}}function i_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,C,G,D,B){let Y=!1,q=f(N,D,G,C);r!==q&&(r=q,c(r.object)),Y=p(N,D,G,B),Y&&g(N,D,G,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(N,C,G,D),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,C,G,D){let B=D.wireframe===!0,Y=n[C.id];Y===void 0&&(Y={},n[C.id]=Y);let q=N.isInstancedMesh===!0?N.id:0,ce=Y[q];ce===void 0&&(ce={},Y[q]=ce);let P=ce[G.id];P===void 0&&(P={},ce[G.id]=P);let F=P[B];return F===void 0&&(F=u(l()),P[B]=F),F}function u(N){let C=[],G=[],D=[];for(let B=0;B<t;B++)C[B]=0,G[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:G,attributeDivisors:D,object:N,attributes:{},index:null}}function p(N,C,G,D){let B=r.attributes,Y=C.attributes,q=0,ce=G.getAttributes();for(let P in ce)if(ce[P].location>=0){let V=B[P],se=Y[P];if(se===void 0&&(P==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),P==="instanceColor"&&N.instanceColor&&(se=N.instanceColor)),V===void 0||V.attribute!==se||se&&V.data!==se.data)return!0;q++}return r.attributesNum!==q||r.index!==D}function g(N,C,G,D){let B={},Y=C.attributes,q=0,ce=G.getAttributes();for(let P in ce)if(ce[P].location>=0){let V=Y[P];V===void 0&&(P==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),P==="instanceColor"&&N.instanceColor&&(V=N.instanceColor));let se={};se.attribute=V,V&&V.data&&(se.data=V.data),B[P]=se,q++}r.attributes=B,r.attributesNum=q,r.index=D}function m(){let N=r.newAttributes;for(let C=0,G=N.length;C<G;C++)N[C]=0}function d(N){x(N,0)}function x(N,C){let G=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;G[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),B[N]!==C&&(i.vertexAttribDivisor(N,C),B[N]=C)}function y(){let N=r.newAttributes,C=r.enabledAttributes;for(let G=0,D=C.length;G<D;G++)C[G]!==N[G]&&(i.disableVertexAttribArray(G),C[G]=0)}function _(N,C,G,D,B,Y,q){q===!0?i.vertexAttribIPointer(N,C,G,B,Y):i.vertexAttribPointer(N,C,G,D,B,Y)}function v(N,C,G,D){m();let B=D.attributes,Y=G.getAttributes(),q=C.defaultAttributeValues;for(let ce in Y){let P=Y[ce];if(P.location>=0){let F=B[ce];if(F===void 0&&(ce==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),ce==="instanceColor"&&N.instanceColor&&(F=N.instanceColor)),F!==void 0){let V=F.normalized,se=F.itemSize,he=e.get(F);if(he===void 0)continue;let U=he.buffer,ae=he.type,z=he.bytesPerElement,ie=ae===i.INT||ae===i.UNSIGNED_INT||F.gpuType===Wl;if(F.isInterleavedBufferAttribute){let ee=F.data,de=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Se=F.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let Me=0;Me<P.locationSize;Me++)x(P.location+Me,ee.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Me=0;Me<P.locationSize;Me++)d(P.location+Me);i.bindBuffer(i.ARRAY_BUFFER,U);for(let Me=0;Me<P.locationSize;Me++)_(P.location+Me,se/P.locationSize,ae,V,de*z,(Se+se/P.locationSize*Me)*z,ie)}else{if(F.isInstancedBufferAttribute){for(let ee=0;ee<P.locationSize;ee++)x(P.location+ee,F.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ee=0;ee<P.locationSize;ee++)d(P.location+ee);i.bindBuffer(i.ARRAY_BUFFER,U);for(let ee=0;ee<P.locationSize;ee++)_(P.location+ee,se/P.locationSize,ae,V,se*z,se/P.locationSize*ee*z,ie)}}else if(q!==void 0){let V=q[ce];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(P.location,V);break;case 3:i.vertexAttrib3fv(P.location,V);break;case 4:i.vertexAttrib4fv(P.location,V);break;default:i.vertexAttrib1fv(P.location,V)}}}}y()}function S(){A();for(let N in n){let C=n[N];for(let G in C){let D=C[G];for(let B in D){let Y=D[B];for(let q in Y)h(Y[q].object),delete Y[q];delete D[B]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let C=n[N.id];for(let G in C){let D=C[G];for(let B in D){let Y=D[B];for(let q in Y)h(Y[q].object),delete Y[q];delete D[B]}}delete n[N.id]}function b(N){for(let C in n){let G=n[C];for(let D in G){let B=G[D];if(B[N.id]===void 0)continue;let Y=B[N.id];for(let q in Y)h(Y[q].object),delete Y[q];delete B[N.id]}}}function M(N){for(let C in n){let G=n[C],D=N.isInstancedMesh===!0?N.id:0,B=G[D];if(B!==void 0){for(let Y in B){let q=B[Y];for(let ce in q)h(q[ce].object),delete q[ce];delete B[Y]}delete G[D],Object.keys(G).length===0&&delete n[C]}}}function A(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:b,initAttributes:m,enableAttribute:d,disableUnusedAttributes:y}}function s_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function r_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==En&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let M=b===Nt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==hn&&b!==zn&&!M&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:d,maxAttributes:x,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,maxSamples:S,samples:w}}function a_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ei,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,m=f.clipIntersection,d=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let y=r?0:n,_=y*4,v=x.clippingState||null;l.value=v,v=h(g,u,_,p);for(let S=0;S!==_;++S)v[S]=t[S];x.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,g){let m=f!==null?f.length:0,d=null;if(m!==0){if(d=l.value,g!==!0||d===null){let x=p+m*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(d===null||d.length<x)&&(d=new Float32Array(x));for(let _=0,v=p;_!==m;++_,v+=4)a.copy(f[_]).applyMatrix4(y,o),a.normal.toArray(d,v),d[v+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,d}}var ja=class extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Bi});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===On&&(t.minFilter=Ct),new Pr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ap=256,o_=3,l_=20,Kp=256,Jp=16,c_=3,h_=new H,u_=new ge,Cc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new ft(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=h_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,m=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(e.background=l.getClearColor(u_));let d=new Pr(n,s,h);return d.position.copy(o),d.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=m,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ap,xp(e))}_fromTexture(e,t){e.mapping===Us||e.mapping===Dr?this._setSize(e.image.length===0?Ap:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rp(e,!1,!1),n=Math.log2(e)-o_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Us||e.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=f_(),this._integrationMaterial=d_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-c_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Kp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=p_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Rp(i,e,t){return new ja(i,{minFilter:On,generateMipmaps:e,type:Nt,colorSpace:ma,depthBuffer:t})}function eo(i,e,t){return new ht({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:wn,blending:Bi,depthTest:!1,depthWrite:!1})}function f_(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kp}u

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
	`)}function d_(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jp}},`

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
	`)}function p_(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l_}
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
	`)}function Cp(){return eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pp(){return eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function m_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Hl||p===Vl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let m=new ja(g.height);return m.fromEquirectangularTexture(i,u),e.set(u,m),u.addEventListener("dispose",c),o(m.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Hl||p===Vl,m=p===Us||p===Dr;if(g||m){let d=t.get(u),x=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Cc(i)),d=g?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let y=u.image;return g&&y&&y.height>0||m&&y&&l(y)?(n===null&&(n=new Cc(i)),d=g?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,p){return p===Hl?u.mapping=Us:p===Vl&&(u.mapping=Dr),u}function l(u){let p=0,g=6;for(let m=0;m<g;m++)u[m]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function g_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&da("WebGLRenderer: "+n+" extension not supported."),s}}}function x_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let m=r.get(g);m&&(e.remove(m),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function h(g){let m=g.attributes;for(let d in m)e.update(m[d],i.ARRAY_BUFFER)}function f(g){let m=g.index,d=g.attributes.position,x=0;if(d===void 0)return;let y=m!==null?m.array.length:d.array.length/3-1,_=d.count>=65535?Sa:Ma,v=new _(Math.ceil(y/3)*6,1),S=v.array;if(m!==null){let b=m.array;x=m.version;for(let M=0,A=0;M<y;M+=3){let R=b[M+0],N=b[M+1],C=b[M+2];S[A++]=R,S[A++]=N,S[A++]=N,S[A++]=C,S[A++]=C,S[A++]=R}}else{x=d.version;for(let b=0,M=0;b<y;b+=3){let A=b+0,R=b+1,N=b+2;S[M++]=A,S[M++]=R,S[M++]=R,S[M++]=N,S[M++]=N,S[M++]=A}}v.version=x;let w=r.get(g);w&&e.remove(w),r.set(g,v)}function u(g){let m=r.get(g);if(m){let d=g.index;d!==null&&m.version<d.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let m=s[g].deref();m!==void 0&&l(m)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function v_(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let m=0;for(let d=0;d<p;d++)m+=u[d];t.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function __(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function y_(i,e,t){let n=new WeakMap,s=new vt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let A=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let v=o.attributes.position.count*_,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*S*4*f),b=new _a(w,v,S,f);b.type=zn,b.needsUpdate=!0;let M=_*4;for(let R=0;R<f;R++){let N=d[R],C=x[R],G=y[R],D=v*S*4*R;for(let B=0;B<N.count;B++){let Y=B*M;p===!0&&(s.fromBufferAttribute(N,B),w[D+Y+0]=s.x,w[D+Y+1]=s.y,w[D+Y+2]=s.z,w[D+Y+3]=0),g===!0&&(s.fromBufferAttribute(C,B),w[D+Y+4]=s.x,w[D+Y+5]=s.y,w[D+Y+6]=s.z,w[D+Y+7]=0),m===!0&&(s.fromBufferAttribute(G,B),w[D+Y+8]=s.x,w[D+Y+9]=s.y,w[D+Y+10]=s.z,w[D+Y+11]=G.itemSize===4?s.w:1)}}u={count:f,texture:b,size:new We(v,S)},n.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function b_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var M_={[su]:"LINEAR_TONE_MAPPING",[ru]:"REINHARD_TONE_MAPPING",[au]:"CINEON_TONE_MAPPING",[ou]:"ACES_FILMIC_TONE_MAPPING",[cu]:"AGX_TONE_MAPPING",[hu]:"NEUTRAL_TONE_MAPPING",[lu]:"CUSTOM_TONE_MAPPING"};function S_(i,e,t,n,s,r){let a=new It(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Et;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let f=new El({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ft(h,f),p=new si(-1,1,1,-1,0,1),g=null,m=null,d=!1,x,y=null,_=[],v=!1;this.setSize=function(S,w){a.setSize(S,w),o!==null&&o.setSize(S,w),l!==null&&l.setSize(S,w);for(let b=0;b<_.length;b++){let M=_[b];M.setSize&&M.setSize(S,w)}},this.setEffects=function(S){_=S,v=_.length>0&&_[0].isRenderPass===!0;let w=a.width,b=a.height;_.length>0&&o===null&&(o=new It(w,b,{type:Nt,depthBuffer:!1,stencilBuffer:!1}),l=new It(w,b,{type:Nt,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&_.some(A=>A.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new ni(w,b),r===!0&&(c.format=ki,c.type=Fs)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let A=0;A<_.length;A++){let R=_[A];R.setSize&&R.setSize(w,b),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,w){if(d||S.toneMapping===xi&&_.length===0)return!1;if(y=w,w!==null){let b=w.width,M=w.height;(a.width!==b||a.height!==M)&&this.setSize(b,M)}return v===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=xi,!0},this.hasRenderPass=function(){return v},this.end=function(S,w){S.toneMapping=x,d=!0;let b=a,M=o;for(let A=0;A<_.length;A++){let R=_[A];R.enabled!==!1&&(R.render(S,M,b,w),R.needsSwap!==!1&&(b=M,M=M===o?l:o))}if(g!==S.outputColorSpace||m!==S.toneMapping){g=S.outputColorSpace,m=S.toneMapping,f.defines={},gt.getTransfer(g)===St&&(f.defines.SRGB_TRANSFER="");let A=M_[m];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(y),S.render(u,p),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var jp=new Sn,Qp=new ni(1,1),em=new Aa(1),tm=new _a,nm=new os,im=new Ta,Ip=[],Dp=[],Lp=new Float32Array(16),Np=new Float32Array(9),Up=new Float32Array(4);function Ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ip[s];if(r===void 0&&(r=new Float32Array(s),Ip[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pc(i,e){let t=Dp[e];t===void 0&&(t=new Int32Array(e),Dp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function w_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function R_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;Up.set(n),i.uniformMatrix2fv(this.addr,!1,Up),Kt(t,n)}}function C_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;Np.set(n),i.uniformMatrix3fv(this.addr,!1,Np),Kt(t,n)}}function P_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;Lp.set(n),i.uniformMatrix4fv(this.addr,!1,Lp),Kt(t,n)}}function I_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function U_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function Ic(i){return i.version===0&&(i.compareFunction=_u,i.needsUpdate=!0),i}function z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ic(Qp):r=jp,t.setTexture2D(e||r,s)}function k_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nm,s)}function H_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ic(em):r=im,t.setTextureCube(e||r,s)}function V_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tm,s)}function G_(i){switch(i){case 5126:return w_;case 35664:return E_;case 35665:return T_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return D_;case 35668:case 35672:return L_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return F_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return V_}}function W_(i,e){i.uniform1fv(this.addr,e)}function q_(i,e){let t=Ur(e,this.size,2);i.uniform2fv(this.addr,t)}function X_(i,e){let t=Ur(e,this.size,3);i.uniform3fv(this.addr,t)}function Y_(i,e){let t=Ur(e,this.size,4);i.uniform4fv(this.addr,t)}function Z_(i,e){let t=Ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $_(i,e){let t=Ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function K_(i,e){let t=Ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function J_(i,e){i.uniform1iv(this.addr,e)}function j_(i,e){i.uniform2iv(this.addr,e)}function Q_(i,e){i.uniform3iv(this.addr,e)}function ey(i,e){i.uniform4iv(this.addr,e)}function ty(i,e){i.uniform1uiv(this.addr,e)}function ny(i,e){i.uniform2uiv(this.addr,e)}function iy(i,e){i.uniform3uiv(this.addr,e)}function sy(i,e){i.uniform4uiv(this.addr,e)}function ry(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ic(Qp):a=jp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ay(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||nm,r[a])}function oy(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ic(em):a=im;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ly(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||tm,r[a])}function cy(i){switch(i){case 5126:return W_;case 35664:return q_;case 35665:return X_;case 35666:return Y_;case 35674:return Z_;case 35675:return $_;case 35676:return K_;case 5124:case 35670:return J_;case 35667:case 35671:return j_;case 35668:case 35672:return Q_;case 35669:case 35673:return ey;case 5125:return ty;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ly}}var Au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=G_(t.type)}},Ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cy(t.type)}},Cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function Fp(i,e){i.seq.push(e),i.map[e.id]=e}function hy(i,e,t){let n=i.name,s=n.length;for(Eu.lastIndex=0;;){let r=Eu.exec(n),a=Eu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Fp(t,c===void 0?new Au(o,i,e):new Ru(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Cu(o),Fp(t,f)),t=f}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);hy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var uy=37297,fy=0;function dy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Bp=new Qe;function py(i){gt._getMatrix(Bp,gt.workingColorSpace,i);let e=`mat3( ${Bp.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case ga:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dy(i.getShaderSource(e),o)}else return r}function my(i,e){let t=py(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gy={[su]:"Linear",[ru]:"Reinhard",[au]:"Cineon",[ou]:"ACESFilmic",[cu]:"AgX",[hu]:"Neutral",[lu]:"Custom"};function xy(i,e){let t=gy[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rc=new H;function vy(){gt.getLuminanceCoefficients(Rc);let i=Rc.x.toFixed(4),e=Rc.y.toFixed(4),t=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _y(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function yy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function by(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ja(i){return i!==""}function kp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var My=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(i){return i.replace(My,Sy)}function Sy(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pu(t)}var wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(i){return i.replace(wy,Ey)}function Ey(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ty={[fs]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function Ay(i){return Ty[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ry={[Dr]:"ENVMAP_MODE_REFRACTION"};function Cy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ry[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Py={[kl]:"ENVMAP_BLENDING_MULTIPLY",[tp]:"ENVMAP_BLENDING_MIX",[np]:"ENVMAP_BLENDING_ADD"};function Iy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Py[i.combine]||"ENVMAP_BLENDING_NONE"}function Dy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ay(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cy(t),f=Iy(t),u=_y(t),p=yy(r),g=s.createProgram(),m,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ja).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ja).join(`
`),d.length>0&&(d+=`
`)):(m=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),d=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?ut.tonemapping_pars_fragment:"",t.toneMapping!==xi?xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,my("linearToOutputTexel",t.outputColorSpace),vy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),a=Pu(a),a=kp(a,t),a=Hp(a,t),o=Pu(o),o=kp(o,t),o=Hp(o,t),a=Vp(a),o=Vp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===$a?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$a?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=x+m+a,_=x+d+o,v=Op(s,s.VERTEX_SHADER,y),S=Op(s,s.FRAGMENT_SHADER,_);s.attachShader(g,v),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",C=s.getShaderInfoLog(v)||"",G=s.getShaderInfoLog(S)||"",D=N.trim(),B=C.trim(),Y=G.trim(),q=!0,ce=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,S);else{let P=zp(s,v,"vertex"),F=zp(s,S,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+P+`
`+F)}else D!==""?Je("WebGLProgram: Program Info Log:",D):(B===""||Y==="")&&(ce=!1);ce&&(R.diagnostics={runnable:q,programLog:D,vertexShader:{log:B,prefix:m},fragmentShader:{log:Y,prefix:d}})}s.deleteShader(v),s.deleteShader(S),b=new Nr(s,g),M=by(s,g)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,uy)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=S,this}var Ly=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Du(e),t.set(e,n)),n}},Du=class{constructor(e){this.id=Ly++,this.code=e,this.usedTimes=0}};function Ny(i){return i===vi||i===qa||i===Xa}function Uy(i,e,t,n,s,r){let a=new ya,o=new Iu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,M,A,R,N,C){let G=R.fog,D=N.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,Y=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,q=e.get(b.envMap||B,Y),ce=u[b.type],P=n.precision;b.precision!==null&&(P=n.getMaxPrecision(b.precision),P!==b.precision&&Je("WebGLProgram.getParameters:",b.precision,"not supported, using",P,"instead."));let F=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,V=F!==void 0?F.length:0,se=0;D.morphAttributes.position!==void 0&&(se=1),D.morphAttributes.normal!==void 0&&(se=2),D.morphAttributes.color!==void 0&&(se=3);let he,U,ae,z;if(ce){let me=yi[ce];he=me.vertexShader,U=me.fragmentShader}else{he=b.vertexShader,U=b.fragmentShader;let me=o.getVertexShaderStage(b),ze=o.getFragmentShaderStage(b);o.update(b,me,ze),ae=me.id,z=ze.id}let ie=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),de=N.isInstancedMesh===!0,Se=N.isBatchedMesh===!0,Me=!!b.map,Ue=!!b.matcap,Xe=!!q,Ie=Xe&&q.isPMREMTexture===!0,rt=!!b.aoMap,je=!!b.lightMap,Ke=!!b.bumpMap&&b.wireframe===!1,Le=!!b.normalMap,Ye=!!b.displacementMap,nt=!!b.emissiveMap,Dt=!!b.metalnessMap,xe=!!b.roughnessMap,Ae=b.anisotropy>0,O=b.clearcoat>0,Ze=b.diffuseRoughness>0,we=b.dispersion>0,Fe=b.retroreflectivity>0,pe=b.iridescence>0,it=b.sheen>0,be=b.transmission>0,Ce=Ae&&!!b.anisotropyMap,I=O&&!!b.clearcoatMap,E=O&&!!b.clearcoatNormalMap,j=O&&!!b.clearcoatRoughnessMap,ve=Ze&&!!b.diffuseRoughnessMap,k=pe&&!!b.iridescenceMap,K=pe&&!!b.iridescenceThicknessMap,J=it&&!!b.sheenColorMap,W=it&&!!b.sheenRoughnessMap,$=!!b.specularMap,te=!!b.specularColorMap,L=!!b.specularIntensityMap,Q=be&&!!b.transmissionMap,Z=be&&!!b.thicknessMap,ue=!!b.gradientMap,fe=!!b.alphaMap,_e=b.alphaTest>0,Ne=!!b.alphaHash,st=!!b.extensions,ye=xi;b.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Pe=Ie?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ve={shaderID:ce,shaderType:b.type,shaderName:b.name,vertexShader:he,fragmentShader:U,defines:b.defines,customVertexShaderID:ae,customFragmentShaderID:z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:P,batching:Se,batchingColor:Se&&N._colorsTexture!==null,instancing:de,instancingColor:de&&N.instanceColor!==null,instancingMorph:de&&N.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Me,matcap:Ue,envMap:Xe,envMapMode:Xe&&q.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?Pe.length-1:null,envMapSize:Ie?Pe[0].width:null,aoMap:rt,lightMap:je,bumpMap:Ke,normalMap:Le,displacementMap:Ye,emissiveMap:nt,normalMapObjectSpace:Le&&b.normalMapType===ap,normalMapTangentSpace:Le&&b.normalMapType===Ya,packedNormalMap:Le&&b.normalMapType===Ya&&Ny(b.normalMap.format),metalnessMap:Dt,roughnessMap:xe,anisotropy:Ae,anisotropyMap:Ce,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:j,diffuseRoughness:Ze,diffuseRoughnessMap:ve,dispersion:we,retroreflection:Fe,iridescence:pe,iridescenceMap:k,iridescenceThicknessMap:K,sheen:it,sheenColorMap:J,sheenRoughnessMap:W,specularMap:$,specularColorMap:te,specularIntensityMap:L,transmission:be,transmissionMap:Q,thicknessMap:Z,gradientMap:ue,opaque:b.transparent===!1&&b.blending===ps&&b.alphaToCoverage===!1,alphaMap:fe,alphaTest:_e,alphaHash:Ne,combine:b.combine,mapUv:Me&&p(b.map.channel),aoMapUv:rt&&p(b.aoMap.channel),lightMapUv:je&&p(b.lightMap.channel),bumpMapUv:Ke&&p(b.bumpMap.channel),normalMapUv:Le&&p(b.normalMap.channel),displacementMapUv:Ye&&p(b.displacementMap.channel),emissiveMapUv:nt&&p(b.emissiveMap.channel),metalnessMapUv:Dt&&p(b.metalnessMap.channel),roughnessMapUv:xe&&p(b.roughnessMap.channel),anisotropyMapUv:Ce&&p(b.anisotropyMap.channel),clearcoatMapUv:I&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:k&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:K&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:J&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:W&&p(b.sheenRoughnessMap.channel),specularMapUv:$&&p(b.specularMap.channel),specularColorMapUv:te&&p(b.specularColorMap.channel),specularIntensityMapUv:L&&p(b.specularIntensityMap.channel),transmissionMapUv:Q&&p(b.transmissionMap.channel),thicknessMapUv:Z&&p(b.thicknessMap.channel),alphaMapUv:fe&&p(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Le||Ae),vertexNormals:!!D.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Me||fe),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||D.attributes.normal===void 0&&Le===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ee,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:se,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:C.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:Me&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===St,decodeVideoTextureEmissive:nt&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===St,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Tt,flipSided:b.side===wn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:st&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&b.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)M.push(A),M.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(d(M,b),x(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function d(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapPMREM),b.push(M.envMapMaxLod),b.push(M.envMapSize),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.diffuseRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.numSunLights),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numSunLightShadows),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.numLightProbeGrids),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function y(b){let M=u[b.type],A;if(M){let R=yi[M];A=Bs.clone(R.uniforms)}else A=b.uniforms;return A}function _(b,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new Dy(i,M,b,s),c.push(A),h.set(M,A)),A}function v(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function S(b){o.remove(b)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:_,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:w}}function Fy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Oy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Wp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,m,d,x){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:m,renderOrder:u.renderOrder,z:d,group:x},i[e]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=g,y.materialVariant=a(u),y.groupOrder=m,y.renderOrder=u.renderOrder,y.z=d,y.group=x),e++,y}function l(u,p,g,m,d,x,y){y.reversedDepth===!0&&(d=-d);let _=o(u,p,g,m,d,x);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function c(u,p,g,m,d,x){let y=o(u,p,g,m,d,x);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,p){t.length>1&&t.sort(u||Oy),n.length>1&&n.sort(p||Wp),s.length>1&&s.sort(p||Wp)}function f(){for(let u=e,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function By(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new qp,i.set(n,[a])):s>=r.length?(a=new qp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function zy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new ge};break;case"SpotLight":t={position:new H,direction:new H,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function ky(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hy=0;function Vy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gy(i){let e=new zy,t=ky(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new qe,a=new qe;function o(c){let h=0,f=0,u=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let p=0,g=0,m=0,d=0,x=0,y=0,_=0,v=0,S=0,w=0,b=0,M=0,A=0,R=0;c.sort(Vy);for(let C=0,G=c.length;C<G;C++){let D=c[C],B=D.color,Y=D.intensity,q=D.distance,ce=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===vi?ce=D.shadow.map.texture:ce=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*Y,f+=B.g*Y,u+=B.b*Y;else if(D.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(D.sh.coefficients[P],Y);R++}else if(D.isSunLight){let P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,V=t.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[g]=V,n.sunShadowMap[g]=ce;let se=F.getViewportCount();for(let he=0;he<se;he++)n.sunShadowMatrix[m+he]=F.getMatrix(he),n.sunShadowCascade[m+he]=F._cascadeData[he];m+=se,g++}n.sun[p]=P,p++}else if(D.isDirectionalLight){let P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,V=t.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=ce,n.directionalShadowMatrix[d]=D.shadow.matrix,S++}n.directional[d]=P,d++}else if(D.isSpotLight){let P=e.get(D);P.position.setFromMatrixPosition(D.matrixWorld),P.color.copy(B).multiplyScalar(Y),P.distance=q,P.coneCos=Math.cos(D.angle),P.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),P.decay=D.decay,n.spot[y]=P;let F=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,F.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[y]=F.matrix,D.castShadow){let V=t.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=ce,b++}y++}else if(D.isRectAreaLight){let P=e.get(D);P.color.copy(B).multiplyScalar(Y),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),n.rectArea[_]=P,_++}else if(D.isPointLight){let P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),P.distance=D.distance,P.decay=D.decay,D.castShadow){let F=D.shadow,V=t.get(D);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,V.shadowCameraNear=F.camera.near,V.shadowCameraFar=F.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=ce,n.pointShadowMatrix[x]=D.shadow.matrix,w++}n.point[x]=P,x++}else if(D.isHemisphereLight){let P=e.get(D);P.skyColor.copy(D.color).multiplyScalar(Y),P.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[v]=P,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let N=n.hash;(N.sunLength!==p||N.directionalLength!==d||N.pointLength!==x||N.spotLength!==y||N.rectAreaLength!==_||N.hemiLength!==v||N.numSunShadows!==g||N.numDirectionalShadows!==S||N.numPointShadows!==w||N.numSpotShadows!==b||N.numSpotMaps!==M||N.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=d,n.spot.length=y,n.rectArea.length=_,n.point.length=x,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,N.sunLength=p,N.directionalLength=d,N.pointLength=x,N.spotLength=y,N.rectAreaLength=_,N.hemiLength=v,N.numSunShadows=g,N.numDirectionalShadows=S,N.numPointShadows=w,N.numSpotShadows=b,N.numSpotMaps=M,N.numLightProbes=R,n.version=Hy++)}function l(c,h){let f=0,u=0,p=0,g=0,m=0,d=0,x=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let v=c[y];if(v.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(x),f++}else if(v.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),u++}else if(v.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),g++}else if(v.isRectAreaLight){let S=n.rectArea[m];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),p++}else if(v.isHemisphereLight){let S=n.hemi[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(x),d++}}}return{setup:o,setupView:l,state:n}}function Xp(i){let e=new Gy(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Xp(i),e.set(s,[o])):r>=a.length?(o=new Xp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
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
}`,Yy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Zy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Yp=new qe,Ka=new H,Tu=new H;function $y(i,e,t){let n=new mi,s=new We,r=new We,a=new vt,o=new Tl,l=new Al,c={},h=t.maxTextureSize,f={[ds]:wn,[wn]:ds,[Tt]:Tt},u=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:qy,fragmentShader:Xy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ft(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let x=this.type;this.render=function(w,b,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===Bd&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Bi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let G=x!==this.type;G&&b.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(B=>B.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,B=w.length;D<B;D++){let Y=w[D],q=Y.shadow;if(q===void 0){Je("WebGLShadowMap:",Y,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ce=q.getFrameExtents();s.multiply(ce),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,q.mapSize.y=r.y));let P=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=P,q.map===null||G===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ir){if(Y.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new It(s.x,s.y,{format:vi,type:Nt,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),q.map.texture.name=Y.name+".shadowMap",q.map.depthTexture=new ni(s.x,s.y,zn),q.map.depthTexture.name=Y.name+".shadowMapDepth",q.map.depthTexture.format=Li,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=nn,q.map.depthTexture.magFilter=nn}else Y.isPointLight?(q.map=new ja(s.x),q.map.depthTexture=new Aa(s.x,Bn)):(q.map=new It(s.x,s.y),q.map.depthTexture=new ni(s.x,s.y,Bn)),q.map.depthTexture.name=Y.name+".shadowMap",q.map.depthTexture.format=Li,this.type===fs?(q.map.depthTexture.compareFunction=P?vu:Za,q.map.depthTexture.minFilter=Ct,q.map.depthTexture.magFilter=Ct):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=nn,q.map.depthTexture.magFilter=nn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let F=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Y.isPointLight!==!0&&q.updateMatrices(Y,M);let V=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:M.layers;for(let se=0;se<F;se++){let he=q.getCamera(se);if(Y.isPointLight){let U=q.camera,ae=q.matrix,z=Y.distance||U.far;z!==U.far&&(U.far=z,U.updateProjectionMatrix()),Ka.setFromMatrixPosition(Y.matrixWorld),U.position.copy(Ka),Tu.copy(U.position),Tu.add(Yy[se]),U.up.copy(Zy[se]),U.lookAt(Tu),U.updateMatrixWorld(),ae.makeTranslation(-Ka.x,-Ka.y,-Ka.z),Yp.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Yp,U.coordinateSystem,U.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,se),i.clear();else{se===0&&(i.setRenderTarget(q.map),i.clear());let U=q.getViewport(se);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),C.viewport(a)}n=q.getFrustum(se),v(b,M,he,Y,V,this.type)}q.isPointLightShadow!==!0&&this.type===Ir&&y(q,M),q.needsUpdate=!1}x=this.type,d.needsUpdate=!1,i.setRenderTarget(A,R,N)};function y(w,b){let M=e.update(m);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new It(s.x,s.y,{format:vi,type:Nt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,M,u,m,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,M,p,m,null)}function _(w,b,M,A){let R=null,N=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let C=R.uuid,G=b.uuid,D=c[C];D===void 0&&(D={},c[C]=D);let B=D[G];B===void 0&&(B=R.clone(),D[G]=B,b.addEventListener("dispose",S)),R=B}if(R.visible=b.visible,R.wireframe=b.wireframe,A===Ir?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:f[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let C=i.properties.get(R);C.light=M}return R}function v(w,b,M,A,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Ir)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let D=e.update(w),B=w.material;if(Array.isArray(B)){let Y=D.groups;for(let q=0,ce=Y.length;q<ce;q++){let P=Y[q],F=B[P.materialIndex];if(F&&F.visible){let V=_(w,F,A,N);w.onBeforeShadow(i,w,b,M,D,V,P),i.renderBufferDirect(M,null,D,V,w,P),w.onAfterShadow(i,w,b,M,D,V,P)}}}else if(B.visible){let Y=_(w,B,A,N);w.onBeforeShadow(i,w,b,M,D,Y,null),i.renderBufferDirect(M,null,D,Y,w,null),w.onAfterShadow(i,w,b,M,D,Y,null)}}let G=w.children;for(let D=0,B=G.length;D<B;D++)v(G[D],b,M,A,R,N)}function S(w){w.target.removeEventListener("dispose",S);for(let M in c){let A=c[M],R=w.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function Ky(i,e){function t(){let L=!1,Q=new vt,Z=null,ue=new vt(0,0,0,0);return{setMask:function(fe){Z!==fe&&!L&&(i.colorMask(fe,fe,fe,fe),Z=fe)},setLocked:function(fe){L=fe},setClear:function(fe,_e,Ne,st,ye){ye===!0&&(fe*=st,_e*=st,Ne*=st),Q.set(fe,_e,Ne,st),ue.equals(Q)===!1&&(i.clearColor(fe,_e,Ne,st),ue.copy(Q))},reset:function(){L=!1,Z=null,ue.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,Z=null,ue=null,fe=null;return{setReversed:function(_e){if(Q!==_e){let Ne=e.get("EXT_clip_control");_e?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),Q=_e;let st=fe;fe=null,this.setClear(st)}},getReversed:function(){return Q},setTest:function(_e){_e?ee(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(_e){Z!==_e&&!L&&(i.depthMask(_e),Z=_e)},setFunc:function(_e){if(Q&&(_e=gp[_e]),ue!==_e){switch(_e){case ol:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=_e}},setLocked:function(_e){L=_e},setClear:function(_e){fe!==_e&&(fe=_e,Q&&(_e=1-_e),i.clearDepth(_e))},reset:function(){L=!1,Z=null,ue=null,fe=null,Q=!1}}}function s(){let L=!1,Q=null,Z=null,ue=null,fe=null,_e=null,Ne=null,st=null,ye=null;return{setTest:function(Pe){L||(Pe?ee(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(Pe){Q!==Pe&&!L&&(i.stencilMask(Pe),Q=Pe)},setFunc:function(Pe,Ve,me){(Z!==Pe||ue!==Ve||fe!==me)&&(i.stencilFunc(Pe,Ve,me),Z=Pe,ue=Ve,fe=me)},setOp:function(Pe,Ve,me){(_e!==Pe||Ne!==Ve||st!==me)&&(i.stencilOp(Pe,Ve,me),_e=Pe,Ne=Ve,st=me)},setLocked:function(Pe){L=Pe},setClear:function(Pe){ye!==Pe&&(i.clearStencil(Pe),ye=Pe)},reset:function(){L=!1,Q=null,Z=null,ue=null,fe=null,_e=null,Ne=null,st=null,ye=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],m=null,d=!1,x=null,y=null,_=null,v=null,S=null,w=null,b=null,M=new ge(0,0,0),A=0,R=!1,N=null,C=null,G=null,D=null,B=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ce=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(P)[1]),q=ce>=1):P.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),q=ce>=2);let F=null,V={},se=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),U=new vt().fromArray(se),ae=new vt().fromArray(he);function z(L,Q,Z,ue){let fe=new Uint8Array(4),_e=i.createTexture();i.bindTexture(L,_e),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<Z;Ne++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(Q+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return _e}let ie={};ie[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(mr),Ke(!1),Le(eu),ee(i.CULL_FACE),rt(Bi);function ee(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function de(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Se(L,Q){return u[L]!==Q?(i.bindFramebuffer(L,Q),u[L]=Q,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Q),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Me(L,Q){let Z=g,ue=!1;if(L){Z=p.get(Q),Z===void 0&&(Z=[],p.set(Q,Z));let fe=L.textures;if(Z.length!==fe.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ne=fe.length;_e<Ne;_e++)Z[_e]=i.COLOR_ATTACHMENT0+_e;Z.length=fe.length,ue=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ue=!0);ue&&i.drawBuffers(Z)}function Ue(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let Xe={[Ns]:i.FUNC_ADD,[zd]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};Xe[Hd]=i.MIN,Xe[Vd]=i.MAX;let Ie={[Gd]:i.ZERO,[ai]:i.ONE,[Wd]:i.SRC_COLOR,[iu]:i.SRC_ALPHA,[Kd]:i.SRC_ALPHA_SATURATE,[Zd]:i.DST_COLOR,[Xd]:i.DST_ALPHA,[qd]:i.ONE_MINUS_SRC_COLOR,[zi]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[Yd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[ep]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(L,Q,Z,ue,fe,_e,Ne,st,ye,Pe){if(L===Bi){d===!0&&(de(i.BLEND),d=!1);return}if(d===!1&&(ee(i.BLEND),d=!0),L!==gi){if(L!==x||Pe!==R){if((y!==Ns||S!==Ns)&&(i.blendEquation(i.FUNC_ADD),y=Ns,S=Ns),Pe)switch(L){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFunc(i.ONE,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",L);break}else switch(L){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tu:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",L);break}_=null,v=null,w=null,b=null,M.set(0,0,0),A=0,x=L,R=Pe}return}fe=fe||Q,_e=_e||Z,Ne=Ne||ue,(Q!==y||fe!==S)&&(i.blendEquationSeparate(Xe[Q],Xe[fe]),y=Q,S=fe),(Z!==_||ue!==v||_e!==w||Ne!==b)&&(i.blendFuncSeparate(Ie[Z],Ie[ue],Ie[_e],Ie[Ne]),_=Z,v=ue,w=_e,b=Ne),(st.equals(M)===!1||ye!==A)&&(i.blendColor(st.r,st.g,st.b,ye),M.copy(st),A=ye),x=L,R=!1}function je(L,Q){L.side===Tt?de(i.CULL_FACE):ee(i.CULL_FACE);let Z=L.side===wn;Q&&(Z=!Z),Ke(Z),L.blending===ps&&L.transparent===!1?rt(Bi):rt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ue=L.stencilWrite;o.setTest(ue),ue&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),nt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(L){N!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),N=L)}function Le(L){L!==Fd?(ee(i.CULL_FACE),L!==C&&(L===eu?i.cullFace(i.BACK):L===Od?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),C=L}function Ye(L){L!==G&&(q&&i.lineWidth(L),G=L)}function nt(L,Q,Z){L?(ee(i.POLYGON_OFFSET_FILL),(D!==Q||B!==Z)&&(D=Q,B=Z,a.getReversed()&&(Q=-Q,Z=-Z),i.polygonOffset(Q,Z))):de(i.POLYGON_OFFSET_FILL)}function Dt(L){L?ee(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function xe(L){L===void 0&&(L=i.TEXTURE0+Y-1),F!==L&&(i.activeTexture(L),F=L)}function Ae(L,Q,Z){Z===void 0&&(F===null?Z=i.TEXTURE0+Y-1:Z=F);let ue=V[Z];ue===void 0&&(ue={type:void 0,texture:void 0},V[Z]=ue),(ue.type!==L||ue.texture!==Q)&&(F!==Z&&(i.activeTexture(Z),F=Z),i.bindTexture(L,Q||ie[L]),ue.type=L,ue.texture=Q)}function O(){let L=V[F];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(L){at("WebGLState:",L)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(L){at("WebGLState:",L)}}function Fe(){try{i.texSubImage2D(...arguments)}catch(L){at("WebGLState:",L)}}function pe(){try{i.texSubImage3D(...arguments)}catch(L){at("WebGLState:",L)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(L){at("WebGLState:",L)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(L){at("WebGLState:",L)}}function Ce(){try{i.texStorage2D(...arguments)}catch(L){at("WebGLState:",L)}}function I(){try{i.texStorage3D(...arguments)}catch(L){at("WebGLState:",L)}}function E(){try{i.texImage2D(...arguments)}catch(L){at("WebGLState:",L)}}function j(){try{i.texImage3D(...arguments)}catch(L){at("WebGLState:",L)}}function ve(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function k(L,Q){f[L]!==Q&&(i.pixelStorei(L,Q),f[L]=Q)}function K(L){U.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),U.copy(L))}function J(L){ae.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ae.copy(L))}function W(L,Q){let Z=c.get(Q);Z===void 0&&(Z=new WeakMap,c.set(Q,Z));let ue=Z.get(L);ue===void 0&&(ue=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,ue,ue),Z.set(L,ue))}function $(L,Q,Z){let fe=c.get(Q).get(L);l[fe]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,Z),l[fe]=Z)}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},F=null,V={},u={},l={},p=new WeakMap,g=[],m=null,d=!1,x=null,y=null,_=null,v=null,S=null,w=null,b=null,M=new ge(0,0,0),A=0,R=!1,N=null,C=null,G=null,D=null,B=null,U.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:de,bindFramebuffer:Se,drawBuffers:Me,useProgram:Ue,setBlending:rt,setMaterial:je,setFlipSided:Ke,setCullFace:Le,setLineWidth:Ye,setPolygonOffset:nt,setScissorTest:Dt,activeTexture:xe,bindTexture:Ae,unbindTexture:O,compressedTexImage2D:Ze,compressedTexImage3D:we,texImage2D:E,texImage3D:j,pixelStorei:k,getParameter:ve,updateUBOMapping:W,uniformBlockBinding:$,texStorage2D:Ce,texStorage3D:I,texSubImage2D:Fe,texSubImage3D:pe,compressedTexSubImage2D:it,compressedTexSubImage3D:be,scissor:K,viewport:J,reset:te}}function Jy(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,m=new FinalizationRegistry(I=>g.delete(I)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,E){return d?new OffscreenCanvas(I,E):xa("canvas")}function y(I,E,j){let ve=1,k=Ce(I);if((k.width>j||k.height>j)&&(ve=j/Math.max(k.width,k.height)),ve<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(ve*k.width),J=Math.floor(ve*k.height);u===void 0&&(u=x(K,J));let W=E?x(K,J):u;return W.width=K,W.height=J,W.getContext("2d").drawImage(I,0,0,K,J),Je("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+K+"x"+J+")."),W}else return"data"in I&&Je("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),I;return I}function _(I){return I.generateMipmaps}function v(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,E,j,ve,k,K=!1){if(I!==null){if(i[I]!==void 0)return i[I];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J;ve&&(J=e.get("EXT_texture_norm16"),J||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=E;if(E===i.RED&&(j===i.FLOAT&&(W=i.R32F),j===i.HALF_FLOAT&&(W=i.R16F),j===i.UNSIGNED_BYTE&&(W=i.R8),j===i.UNSIGNED_SHORT&&J&&(W=J.R16_EXT),j===i.SHORT&&J&&(W=J.R16_SNORM_EXT)),E===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(W=i.R8UI),j===i.UNSIGNED_SHORT&&(W=i.R16UI),j===i.UNSIGNED_INT&&(W=i.R32UI),j===i.BYTE&&(W=i.R8I),j===i.SHORT&&(W=i.R16I),j===i.INT&&(W=i.R32I)),E===i.RG&&(j===i.FLOAT&&(W=i.RG32F),j===i.HALF_FLOAT&&(W=i.RG16F),j===i.UNSIGNED_BYTE&&(W=i.RG8),j===i.UNSIGNED_SHORT&&J&&(W=J.RG16_EXT),j===i.SHORT&&J&&(W=J.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(W=i.RG8UI),j===i.UNSIGNED_SHORT&&(W=i.RG16UI),j===i.UNSIGNED_INT&&(W=i.RG32UI),j===i.BYTE&&(W=i.RG8I),j===i.SHORT&&(W=i.RG16I),j===i.INT&&(W=i.RG32I)),E===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(W=i.RGB8UI),j===i.UNSIGNED_SHORT&&(W=i.RGB16UI),j===i.UNSIGNED_INT&&(W=i.RGB32UI),j===i.BYTE&&(W=i.RGB8I),j===i.SHORT&&(W=i.RGB16I),j===i.INT&&(W=i.RGB32I)),E===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),j===i.UNSIGNED_INT&&(W=i.RGBA32UI),j===i.BYTE&&(W=i.RGBA8I),j===i.SHORT&&(W=i.RGBA16I),j===i.INT&&(W=i.RGBA32I)),E===i.RGB&&(j===i.UNSIGNED_SHORT&&J&&(W=J.RGB16_EXT),j===i.SHORT&&J&&(W=J.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),E===i.RGBA){let $=K?ga:gt.getTransfer(k);j===i.FLOAT&&(W=i.RGBA32F),j===i.HALF_FLOAT&&(W=i.RGBA16F),j===i.UNSIGNED_BYTE&&(W=$===St?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&J&&(W=J.RGBA16_EXT),j===i.SHORT&&J&&(W=J.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function b(I,E){let j;return I?E===null||E===Bn||E===Fs?j=i.DEPTH24_STENCIL8:E===zn?j=i.DEPTH32F_STENCIL8:E===Lr&&(j=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Bn||E===Fs?j=i.DEPTH_COMPONENT24:E===zn?j=i.DEPTH_COMPONENT32F:E===Lr&&(j=i.DEPTH_COMPONENT16),j}function M(I,E){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==nn&&I.minFilter!==Ct?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function A(I){let E=new WeakRef(I);n.get(I).__ref=E,g.add(E),m.register(I,E,E)}function R(I){let E=n.get(I).__ref;E!==void 0&&(g.delete(E),m.unregister(E))}function N(I){G(I.target)}function C(I){D(I.target)}function G(I){I.removeEventListener("dispose",N),R(I),Y(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function D(I){I.removeEventListener("dispose",C),R(I),ce(I)}function B(){for(let I of g){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):G(E))}g.clear(),f.clear()}function Y(I){let E=n.get(I);if(E.__webglInit===void 0)return;let j=I.source,ve=p.get(j);if(ve){let k=ve[E.__cacheKey];k.usedTimes--,k.usedTimes===0&&q(I),Object.keys(ve).length===0&&p.delete(j)}n.remove(I)}function q(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let j=I.source,ve=p.get(j);delete ve[E.__cacheKey],a.memory.textures--}function ce(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let j=I.depthTexture;if(j&&j.renderTarget===I&&G(j),I.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(E.__webglFramebuffer[k]))for(let K=0;K<E.__webglFramebuffer[k].length;K++)i.deleteFramebuffer(E.__webglFramebuffer[k][K]);else i.deleteFramebuffer(E.__webglFramebuffer[k]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[k])}else{if(Array.isArray(E.__webglFramebuffer))for(let k=0;k<E.__webglFramebuffer.length;k++)i.deleteFramebuffer(E.__webglFramebuffer[k]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let k=0;k<E.__webglColorRenderbuffer.length;k++)E.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[k]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ve=I.textures;for(let k=0,K=ve.length;k<K;k++){let J=n.get(ve[k]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(ve[k])}n.remove(I)}let P=0;function F(){P=0}function V(){return P}function se(I){P=I}function he(){let I=P;return I>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function U(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ae(I,E){let j=n.get(I);if(I.isVideoTexture&&it(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&j.__version!==I.version){let ve=I.image;if(ve===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{je(j,I,E);return}}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+E)}function z(I,E){let j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){je(j,I,E);return}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+E)}function ie(I,E){let j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){je(j,I,E);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+E)}function ee(I,E){let j=n.get(I);if(I.version>0&&j.__version!==I.version){Ke(j,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+E)}let de={[gr]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[pl]:i.MIRRORED_REPEAT},Se={[nn]:i.NEAREST,[sp]:i.NEAREST_MIPMAP_NEAREST,[ka]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[Gl]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},Me={[lp]:i.NEVER,[_u]:i.ALWAYS,[cp]:i.LESS,[Za]:i.LEQUAL,[hp]:i.EQUAL,[vu]:i.GEQUAL,[up]:i.GREATER,[fp]:i.NOTEQUAL};function Ue(I,E){if(E.type===zn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Ct||E.magFilter===Gl||E.magFilter===ka||E.magFilter===On||E.minFilter===Ct||E.minFilter===Gl||E.minFilter===ka||E.minFilter===On)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,de[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,de[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,de[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Se[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Se[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===nn||E.minFilter!==ka&&E.minFilter!==On||E.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Xe(I,E){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",N),A(E));let ve=E.source,k=p.get(ve);k===void 0&&(k={},p.set(ve,k));let K=U(E);if(K!==I.__cacheKey){k[K]===void 0&&(k[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),k[K].usedTimes++;let J=k[I.__cacheKey];J!==void 0&&(k[I.__cacheKey].usedTimes--,J.usedTimes===0&&q(E)),I.__cacheKey=K,I.__webglTexture=k[K].texture}return j}function Ie(I,E,j){return Math.floor(Math.floor(I/j)/E)}function rt(I,E,j,ve){let K=I.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,j,ve,E.data);else{K.sort((L,Q)=>L.start-Q.start);let J=0;for(let L=1;L<K.length;L++){let Q=K[J],Z=K[L],ue=Q.start+Q.count,fe=Ie(Z.start,E.width,4),_e=Ie(Q.start,E.width,4);Z.start<=ue+1&&fe===_e&&Ie(Z.start+Z.count-1,E.width,4)===fe?Q.count=Math.max(Q.count,Z.start+Z.count-Q.start):(++J,K[J]=Z)}K.length=J+1;let W=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let L=0,Q=K.length;L<Q;L++){let Z=K[L],ue=Math.floor(Z.start/4),fe=Math.ceil(Z.count/4),_e=ue%E.width,Ne=Math.floor(ue/E.width),st=fe,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,_e,Ne,st,ye,j,ve,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,W),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,te)}}function je(I,E,j){let ve=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ve=i.TEXTURE_3D);let k=Xe(I,E),K=E.source;t.bindTexture(ve,I.__webglTexture,i.TEXTURE0+j);let J=n.get(K);if(K.version!==J.__version||k===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ye=gt.getPrimaries(gt.workingColorSpace),Pe=E.colorSpace===Hi?null:gt.getPrimaries(E.colorSpace),Ve=E.colorSpace===Hi||ye===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let $=y(E.image,!1,s.maxTextureSize);$=be(E,$);let te=r.convert(E.format,E.colorSpace),L=r.convert(E.type),Q=w(E.internalFormat,te,L,E.normalized,E.colorSpace,E.isVideoTexture);Ue(ve,E);let Z,ue=E.mipmaps,fe=E.isVideoTexture!==!0,_e=J.__version===void 0||k===!0,Ne=K.dataReady,st=M(E,$);if(E.isDepthTexture)Q=b(E.format===ki,E.type),_e&&(fe?t.texStorage2D(i.TEXTURE_2D,1,Q,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,Q,$.width,$.height,0,te,L,null));else if(E.isDataTexture)if(ue.length>0){fe&&_e&&t.texStorage2D(i.TEXTURE_2D,st,Q,ue[0].width,ue[0].height);for(let ye=0,Pe=ue.length;ye<Pe;ye++)Z=ue[ye],fe?Ne&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Z.width,Z.height,te,L,Z.data):t.texImage2D(i.TEXTURE_2D,ye,Q,Z.width,Z.height,0,te,L,Z.data);E.generateMipmaps=!1}else fe?(_e&&t.texStorage2D(i.TEXTURE_2D,st,Q,$.width,$.height),Ne&&rt(E,$,te,L)):t.texImage2D(i.TEXTURE_2D,0,Q,$.width,$.height,0,te,L,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){fe&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,Q,ue[0].width,ue[0].height,$.depth);for(let ye=0,Pe=ue.length;ye<Pe;ye++)if(Z=ue[ye],E.format!==En)if(te!==null)if(fe){if(Ne)if(E.layerUpdates.size>0){let Ve=wu(Z.width,Z.height,E.format,E.type);for(let me of E.layerUpdates){let ze=Z.data.subarray(me*Ve/Z.data.BYTES_PER_ELEMENT,(me+1)*Ve/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,me,Z.width,Z.height,1,te,ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Z.width,Z.height,$.depth,te,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,Q,Z.width,Z.height,$.depth,0,Z.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Z.width,Z.height,$.depth,te,L,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,Q,Z.width,Z.height,$.depth,0,te,L,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{fe&&_e&&t.texStorage2D(i.TEXTURE_2D,st,Q,ue[0].width,ue[0].height);for(let ye=0,Pe=ue.length;ye<Pe;ye++)Z=ue[ye],E.format!==En?te!==null?fe?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,Z.width,Z.height,te,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,Q,Z.width,Z.height,0,Z.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ne&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Z.width,Z.height,te,L,Z.data):t.texImage2D(i.TEXTURE_2D,ye,Q,Z.width,Z.height,0,te,L,Z.data)}else if(E.isDataArrayTexture)if(fe){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,Q,$.width,$.height,$.depth),Ne)if(E.layerUpdates.size>0){let ye=wu($.width,$.height,E.format,E.type);for(let Pe of E.layerUpdates){let Ve=$.data.subarray(Pe*ye/$.data.BYTES_PER_ELEMENT,(Pe+1)*ye/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,$.width,$.height,1,te,L,Ve)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,te,L,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,$.width,$.height,$.depth,0,te,L,$.data);else if(E.isData3DTexture)fe?(_e&&t.texStorage3D(i.TEXTURE_3D,st,Q,$.width,$.height,$.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,te,L,$.data)):t.texImage3D(i.TEXTURE_3D,0,Q,$.width,$.height,$.depth,0,te,L,$.data);else if(E.isFramebufferTexture){if(_e)if(fe)t.texStorage2D(i.TEXTURE_2D,st,Q,$.width,$.height);else{let ye=$.width,Pe=$.height;for(let Ve=0;Ve<st;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,Q,ye,Pe,0,te,L,null),ye>>=1,Pe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),$.parentNode!==ye){ye.appendChild($),f.add(E),ye.onpaint=Pe=>{let Ve=Pe.changedElements;for(let me of f)Ve.includes(me.image)&&(me.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let Ve=i.RGBA,me=i.RGBA,ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ve,me,ze,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(fe&&_e){let ye=Ce(ue[0]);t.texStorage2D(i.TEXTURE_2D,st,Q,ye.width,ye.height)}for(let ye=0,Pe=ue.length;ye<Pe;ye++)Z=ue[ye],fe?Ne&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,te,L,Z):t.texImage2D(i.TEXTURE_2D,ye,Q,te,L,Z);E.generateMipmaps=!1}else if(fe){if(_e){let ye=Ce($);t.texStorage2D(i.TEXTURE_2D,st,Q,ye.width,ye.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te,L,$)}else t.texImage2D(i.TEXTURE_2D,0,Q,te,L,$);_(E)&&E.mipmapsAutoUpdate===!0&&v(ve),J.__version=K.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Ke(I,E,j){if(E.image.length!==6)return;let ve=Xe(I,E),k=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+j);let K=n.get(k);if(k.version!==K.__version||ve===!0){t.activeTexture(i.TEXTURE0+j);let J=gt.getPrimaries(gt.workingColorSpace),W=E.colorSpace===Hi?null:gt.getPrimaries(E.colorSpace),$=E.colorSpace===Hi||J===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let te=E.isCompressedTexture||E.image[0].isCompressedTexture,L=E.image[0]&&E.image[0].isDataTexture,Q=[];for(let me=0;me<6;me++)!te&&!L?Q[me]=y(E.image[me],!0,s.maxCubemapSize):Q[me]=L?E.image[me].image:E.image[me],Q[me]=be(E,Q[me]);let Z=Q[0],ue=r.convert(E.format,E.colorSpace),fe=r.convert(E.type),_e=w(E.internalFormat,ue,fe,E.normalized,E.colorSpace),Ne=E.isVideoTexture!==!0,st=K.__version===void 0||ve===!0,ye=k.dataReady,Pe=M(E,Z);Ue(i.TEXTURE_CUBE_MAP,E);let Ve;if(E.isDepthTexture){if(_e=b(E.format===ki,E.type),st)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,Z.width,Z.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,_e,Z.width,Z.height,0,ue,fe,null)}else if(te){Ne&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,_e,Z.width,Z.height);for(let me=0;me<6;me++){Ve=Q[me].mipmaps;for(let ze=0;ze<Ve.length;ze++){let jt=Ve[ze];E.format!==En?ue!==null?Ne?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ze,0,0,jt.width,jt.height,ue,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ze,_e,jt.width,jt.height,0,jt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ze,0,0,jt.width,jt.height,ue,fe,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ze,_e,jt.width,jt.height,0,ue,fe,jt.data)}}}else{if(Ve=E.mipmaps,Ne&&st){Ve.length>0&&Pe++;let me=Ce(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,_e,me.width,me.height)}for(let me=0;me<6;me++)if(L){Ne?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Q[me].width,Q[me].height,ue,fe,Q[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,_e,Q[me].width,Q[me].height,0,ue,fe,Q[me].data);for(let ze=0;ze<Ve.length;ze++){let Qi=Ve[ze].image[me].image;Ne?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ze+1,0,0,Qi.width,Qi.height,ue,fe,Qi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ze+1,_e,Qi.width,Qi.height,0,ue,fe,Qi.data)}}else{Ne?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ue,fe,Q[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,_e,ue,fe,Q[me]);for(let ze=0;ze<Ve.length;ze++){let jt=Ve[ze];Ne?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ze+1,0,0,ue,fe,jt.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ze+1,_e,ue,fe,jt.image[me])}}}_(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),K.__version=k.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Le(I,E,j,ve,k,K){let J=r.convert(j.format,j.colorSpace),W=r.convert(j.type),$=w(j.internalFormat,J,W,j.normalized,j.colorSpace),te=n.get(E),L=n.get(j);if(L.__renderTarget=E,!te.__hasExternalTextures){let Q=Math.max(1,E.width>>K),Z=Math.max(1,E.height>>K);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,K,$,Q,Z,E.depth,0,J,W,null):t.texImage2D(k,K,$,Q,Z,0,J,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),pe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,k,L.__webglTexture,0,Fe(E)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,k,L.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(I,E,j){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let ve=E.depthTexture,k=ve&&ve.isDepthTexture?ve.type:null,K=b(E.stencilBuffer,k),J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(E),K,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,I)}else{let ve=E.textures;for(let k=0;k<ve.length;k++){let K=ve[k],J=r.convert(K.format,K.colorSpace),W=r.convert(K.type),$=w(K.internalFormat,J,W,K.normalized,K.colorSpace);pe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(E),$,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(E),$,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,$,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(I,E,j){let ve=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(E.depthTexture);k.__renderTarget=E;let K=ve?E.depthTexture.image[0]:E.depthTexture.image;(!k.__webglTexture||K.width!==E.width||K.height!==E.height)&&(K.width=E.width,K.height=E.height,E.depthTexture.needsUpdate=!0),ve?ee(E.depthTexture,0):ae(E.depthTexture,0);let J=k.__webglTexture,W=Fe(E),$=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,te=E.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Li)pe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,$,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,te,$,J,0);else if(E.depthTexture.format===ki)pe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,$,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,te,$,J,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(I){let E=n.get(I),j=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ve=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ve){let k=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ve.removeEventListener("dispose",k)};ve.addEventListener("dispose",k),E.__depthDisposeCallback=k}E.__boundDepthTexture=ve}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(j)for(let ve=0;ve<6;ve++)nt(E.__webglFramebuffer[ve],I,ve);else I.texture.mipmaps.length>0?nt(E.__webglFramebuffer[0],I,0):nt(E.__webglFramebuffer,I,0);else if(j){E.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ve]),E.__webglDepthbuffer[ve]===void 0)E.__webglDepthbuffer[ve]=i.createRenderbuffer(),Ye(E.__webglDepthbuffer[ve],I,!1);else{let k=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,K)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ye(E.__webglDepthbuffer,I,!1);else{let k=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(I,E,j){let ve=n.get(I);E!==void 0&&Le(ve.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Dt(I)}function Ae(I){let E=I.texture,j=n.get(I),ve=n.get(E);I.addEventListener("dispose",C),A(I);let k=I.textures,K=I.isWebGLCubeRenderTarget===!0,J=k.length>1;if(J||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=E.version,a.memory.textures++),K){j.__webglFramebuffer=[];for(let W=0;W<6;W++)if(E.mipmaps.length>0){j.__webglFramebuffer[W]=[];for(let $=0;$<E.mipmaps.length;$++)j.__webglFramebuffer[W][$]=i.createFramebuffer()}else j.__webglFramebuffer[W]=i.createFramebuffer()}else{if(E.mipmaps.length>0){j.__webglFramebuffer=[];for(let W=0;W<E.mipmaps.length;W++)j.__webglFramebuffer[W]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(J)for(let W=0,$=k.length;W<$;W++){let te=n.get(k[W]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&pe(I)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let W=0;W<k.length;W++){let $=k[W];j.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[W]);let te=r.convert($.format,$.colorSpace),L=r.convert($.type),Q=w($.internalFormat,te,L,$.normalized,$.colorSpace,I.isXRRenderTarget===!0),Z=Fe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,Q,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,j.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(j.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,E);for(let W=0;W<6;W++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)Le(j.__webglFramebuffer[W][$],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,$);else Le(j.__webglFramebuffer[W],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);_(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(J){for(let W=0,$=k.length;W<$;W++){let te=k[W],L=n.get(te),Q=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,L.__webglTexture),Ue(Q,te),Le(j.__webglFramebuffer,I,te,i.COLOR_ATTACHMENT0+W,Q,0),_(te)&&v(Q)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(W=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,ve.__webglTexture),Ue(W,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)Le(j.__webglFramebuffer[$],I,E,i.COLOR_ATTACHMENT0,W,$);else Le(j.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,W,0);_(E)?v(W):E.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Dt(I)}function O(I){let E=I.textures;for(let j=0,ve=E.length;j<ve;j++){let k=E[j];if(_(k)&&k.mipmapsAutoUpdate===!0){let K=S(I),J=n.get(k).__webglTexture;t.bindTexture(K,J),v(K),t.unbindTexture()}}}let Ze=[];function we(I){if(I.samples>0){if(pe(I)===!1){let E=I.textures,j=I.width,ve=I.height,k=i.COLOR_BUFFER_BIT,K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(I),W=E.length>1;if(W)for(let te=0;te<E.length;te++)t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let te=0;te<E.length;te++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[te]);let L=n.get(E[te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,j,ve,0,0,j,ve,k,i.NEAREST),l===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+te),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ze.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let te=0;te<E.length;te++){t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,J.__webglColorRenderbuffer[te]);let L=n.get(E[te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Fe(I){return Math.min(s.maxSamples,I.samples)}function pe(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function it(I){let E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function be(I,E){let j=I.colorSpace,ve=I.format,k=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==ma&&j!==Hi&&(gt.getTransfer(j)===St?(ve!==En||k!==hn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",j)),E}function Ce(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=F,this.getTextureUnits=V,this.setTextureUnits=se,this.setTexture2D=ae,this.setTexture2DArray=z,this.setTexture3D=ie,this.setTextureCube=ee,this.rebindTextures=xe,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=pe,this.dispose=B}function jy(i,e){function t(n,s=Hi){let r,a=gt.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fu)return i.BYTE;if(n===du)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Nt)return i.HALF_FLOAT;if(n===gu)return i.ALPHA;if(n===xu)return i.RGB;if(n===En)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===ms)return i.RED;if(n===Yl)return i.RED_INTEGER;if(n===vi)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===$l)return i.RGBA_INTEGER;if(n===Ha||n===Va||n===Ga||n===Wa)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Jl||n===jl||n===Ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===qa||n===rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===tc)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ic)return r.COMPRESSED_R11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qa)return r.COMPRESSED_RG11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yc||n===bc||n===Mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yc)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sc||n===wc||n===Xa||n===Ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ht({vertexShader:Qy,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,m=typeof XRWebGLBinding<"u",d=new Lu,x={},y=t.getContextAttributes(),_=null,v=null,S=[],w=[],b=new We,M=null,A=null,R=new tn;R.viewport=new vt;let N=new tn;N.viewport=new vt;let C=[R,N],G=new zl,D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let ae=S[U];return ae===void 0&&(ae=new yr,S[U]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(U){let ae=S[U];return ae===void 0&&(ae=new yr,S[U]=ae),ae.getGripSpace()},this.getHand=function(U){let ae=S[U];return ae===void 0&&(ae=new yr,S[U]=ae),ae.getHandSpace()};function Y(U){let ae=w.indexOf(U.inputSource);if(ae===-1)return;let z=S[ae];z!==void 0&&(z.update(U.inputSource,U.frame,c||a),z.dispatchEvent({type:U.type,data:U.inputSource}))}function q(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ce);for(let U=0;U<S.length;U++){let ae=w[U];ae!==null&&(w[U]=null,S[U].disconnect(ae))}D=null,B=null,d.reset();for(let U in x)delete x[U];if(e.setRenderTarget(_),p=null,u=null,f=null,s=null,v=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),A!==null){let U=A.camera;U.fov=A.fov,U.zoom=A.zoom,U.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,ie=null,ee=null;y.depth&&(ee=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=y.stencil?ki:Li,ie=y.stencil?Fs:Bn);let de={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(de),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new It(u.textureWidth,u.textureHeight,{format:En,type:hn,depthTexture:new ni(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,z),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new It(p.framebufferWidth,p.framebufferHeight,{format:En,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ce(U){for(let ae=0;ae<U.removed.length;ae++){let z=U.removed[ae],ie=w.indexOf(z);ie>=0&&(w[ie]=null,S[ie].disconnect(z))}for(let ae=0;ae<U.added.length;ae++){let z=U.added[ae],ie=w.indexOf(z);if(ie===-1){for(let de=0;de<S.length;de++)if(de>=w.length){w.push(z),ie=de;break}else if(w[de]===null){w[de]=z,ie=de;break}if(ie===-1)break}let ee=S[ie];ee&&ee.connect(z)}}function P(U,ae){ae===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(ae.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let ae=U.near,z=U.far;d.texture!==null&&(d.depthNear>0&&(ae=d.depthNear),d.depthFar>0&&(z=d.depthFar)),G.near=N.near=R.near=ae,G.far=N.far=R.far=z,(D!==G.near||B!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),D=G.near,B=G.far),G.layers.mask=U.layers.mask|6,R.layers.mask=G.layers.mask&-5,N.layers.mask=G.layers.mask&-3;let ie=U.parent,ee=G.cameras;P(G,ie);for(let de=0;de<ee.length;de++)P(ee[de],ie);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&U.isPerspectiveCamera&&(A={camera:U,fov:U.fov,zoom:U.zoom}),F(U,G,ie)};function F(U,ae,z){z===null?U.matrix.copy(ae.matrixWorld):(U.matrix.copy(z.matrixWorld),U.matrix.invert(),U.matrix.multiply(ae.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(ae.projectionMatrix),U.projectionMatrixInverse.copy(ae.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=gl*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(G)},this.getCameraTexture=function(U){return x[U]};let V=null;function se(U,ae){if(h=ae.getViewerPose(c||a),g=ae,h!==null){let z=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ie=!1;z.length!==G.cameras.length&&(G.cameras.length=0,ie=!0);for(let Me=0;Me<z.length;Me++){let Ue=z[Me],Xe=null;if(p!==null)Xe=p.getViewport(Ue);else{let rt=f.getViewSubImage(u,Ue);Xe=rt.viewport,Me===0&&(e.setRenderTargetTextures(v,rt.colorTexture,rt.depthStencilTexture),e.setRenderTarget(v))}let Ie=C[Me];Ie===void 0&&(Ie=new tn,Ie.layers.enable(Me),Ie.viewport=new vt,C[Me]=Ie),Ie.matrix.fromArray(Ue.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Ue.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Me===0&&(G.matrix.copy(Ie.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ie===!0&&G.cameras.push(Ie)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=n.getBinding();let Me=f.getDepthInformation(z[0]);Me&&Me.isValid&&Me.texture&&d.init(Me,s.renderState)}if(ee&&ee.includes("camera-access")&&m){e.state.unbindTexture(),f=n.getBinding();for(let Me=0;Me<z.length;Me++){let Ue=z[Me].camera;if(Ue){let Xe=x[Ue];Xe||(Xe=new Ra,x[Ue]=Xe);let Ie=f.getCameraImage(Ue);Xe.sourceTexture=Ie}}}}for(let z=0;z<S.length;z++){let ie=w[z],ee=S[z];ie!==null&&ee!==void 0&&ee.update(ie,ae,c||a)}V&&V(U,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let he=new Zp;he.setAnimationLoop(se),this.setAnimationLoop=function(U){V=U},this.dispose=function(){}}},t2=new qe,sm=new Qe;sm.set(-1,0,0,0,1,0,0,0,1);function n2(i,e){function t(d,x){d.matrixAutoUpdate===!0&&d.updateMatrix(),x.value.copy(d.matrix)}function n(d,x){x.color.getRGB(d.fogColor.value,bu(i)),x.isFog?(d.fogNear.value=x.near,d.fogFar.value=x.far):x.isFogExp2&&(d.fogDensity.value=x.density)}function s(d,x,y,_,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(d,x):x.isMeshLambertMaterial?(r(d,x),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(d,x),f(d,x)):x.isMeshPhongMaterial?(r(d,x),h(d,x),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(d,x),u(d,x),x.isMeshPhysicalMaterial&&p(d,x,v)):x.isMeshMatcapMaterial?(r(d,x),g(d,x)):x.isMeshDepthMaterial?r(d,x):x.isMeshDistanceMaterial?(r(d,x),m(d,x)):x.isMeshNormalMaterial?r(d,x):x.isLineBasicMaterial?(a(d,x),x.isLineDashedMaterial&&o(d,x)):x.isPointsMaterial?l(d,x,y,_):x.isSpriteMaterial?c(d,x):x.isShadowMaterial?(d.color.value.copy(x.color),d.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(d,x){d.opacity.value=x.opacity,x.color&&d.diffuse.value.copy(x.color),x.emissive&&d.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(d.map.value=x.map,t(x.map,d.mapTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,t(x.alphaMap,d.alphaMapTransform)),x.bumpMap&&(d.bumpMap.value=x.bumpMap,t(x.bumpMap,d.bumpMapTransform),d.bumpScale.value=x.bumpScale,x.side===wn&&(d.bumpScale.value*=-1)),x.normalMap&&(d.normalMap.value=x.normalMap,t(x.normalMap,d.normalMapTransform),d.normalScale.value.copy(x.normalScale),x.side===wn&&d.normalScale.value.negate()),x.displacementMap&&(d.displacementMap.value=x.displacementMap,t(x.displacementMap,d.displacementMapTransform),d.displacementScale.value=x.displacementScale,d.displacementBias.value=x.displacementBias),x.emissiveMap&&(d.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,d.emissiveMapTransform)),x.specularMap&&(d.specularMap.value=x.specularMap,t(x.specularMap,d.specularMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest);let y=e.get(x),_=y.envMap,v=y.envMapRotation;_&&(d.envMap.value=_,d.envMapRotation.value.setFromMatrix4(t2.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(sm),d.reflectivity.value=x.reflectivity,d.ior.value=x.ior,d.refractionRatio.value=x.refractionRatio),x.lightMap&&(d.lightMap.value=x.lightMap,d.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,d.lightMapTransform)),x.aoMap&&(d.aoMap.value=x.aoMap,d.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,d.aoMapTransform))}function a(d,x){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,x.map&&(d.map.value=x.map,t(x.map,d.mapTransform))}function o(d,x){d.dashSize.value=x.dashSize,d.totalSize.value=x.dashSize+x.gapSize,d.scale.value=x.scale}function l(d,x,y,_){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,d.size.value=x.size*y,d.scale.value=_*.5,x.map&&(d.map.value=x.map,t(x.map,d.uvTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,t(x.alphaMap,d.alphaMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest)}function c(d,x){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,d.rotation.value=x.rotation,x.map&&(d.map.value=x.map,t(x.map,d.mapTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,t(x.alphaMap,d.alphaMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest)}function h(d,x){d.specular.value.copy(x.specular),d.shininess.value=Math.max(x.shininess,1e-4)}function f(d,x){x.gradientMap&&(d.gradientMap.value=x.gradientMap)}function u(d,x){d.metalness.value=x.metalness,x.metalnessMap&&(d.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,d.metalnessMapTransform)),d.roughness.value=x.roughness,x.roughnessMap&&(d.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,d.roughnessMapTransform)),x.envMap&&(d.envMapIntensity.value=x.envMapIntensity)}function p(d,x,y){d.ior.value=x.ior,x.diffuseRoughness>0&&(d.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),x.sheen>0&&(d.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),d.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(d.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,d.sheenColorMapTransform)),x.sheenRoughnessMap&&(d.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,d.sheenRoughnessMapTransform))),x.clearcoat>0&&(d.clearcoat.value=x.clearcoat,d.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(d.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,d.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(d.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===wn&&d.clearcoatNormalScale.value.negate())),x.dispersion>0&&(d.dispersion.value=x.dispersion),x.retroreflectivity>0&&(d.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(d.iridescence.value=x.iridescence,d.iridescenceIOR.value=x.iridescenceIOR,d.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(d.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,d.iridescenceMapTransform)),x.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),x.transmission>0&&(d.transmission.value=x.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(d.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,d.transmissionMapTransform)),d.thickness.value=x.thickness,x.thicknessMap&&(d.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=x.attenuationDistance,d.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(d.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(d.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=x.specularIntensity,d.specularColor.value.copy(x.specularColor),x.specularColorMap&&(d.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,d.specularColorMapTransform)),x.specularIntensityMap&&(d.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,x){x.matcap&&(d.matcap.value=x.matcap)}function m(d,x){let y=e.get(x).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i2(i,e,t,n){let s={},r={};function a(y,_){let v=_.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,_){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",d));let S=_.program;n.updateUBOMapping(y,S);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let _=i.createBuffer(),v=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,b=v.length;w<b;w++){let M=v[w];if(Array.isArray(M))for(let A=0,R=M.length;A<R;A++)h(M[A],w,A,S);else h(M,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,_,v,S){if(u(y,_,v,S)===!0){let w=y.__offset,b=y.value;if(Array.isArray(b)){let M=0;for(let A=0;A<b.length;A++){let R=b[A],N=m(R,!0);f(R,y.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(b,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function f(y,_,v){typeof y=="number"||typeof y=="boolean"?_[v]=y:y.isMatrix3?(_[v]=y.elements[0],_[v+1]=y.elements[1],_[v+2]=y.elements[2],_[v+3]=0,_[v+4]=y.elements[3],_[v+5]=y.elements[4],_[v+6]=y.elements[5],_[v+7]=0,_[v+8]=y.elements[6],_[v+9]=y.elements[7],_[v+10]=y.elements[8],_[v+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-v),v):y.toArray(_,v)}function u(y,_,v,S){let w=y.value,b=_+"_"+v;if(Array.isArray(w)){S[b]===void 0&&(S[b]=[]);let M=S[b],A=!1;for(let R=0;R<w.length;R++)p(w[R],M,R)===!0&&(A=!0);return A}return p(w,S,b)}function p(y,_,v){if(_[v]===void 0)return typeof y=="number"||typeof y=="boolean"?_[v]=y:ArrayBuffer.isView(y)?_[v]=y.slice():_[v]=y.clone(),!0;{let S=_[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return _[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function g(y){let _=y.uniforms,v=0,S=16;for(let b=0,M=_.length;b<M;b++){let A=Array.isArray(_[b])?_[b]:[_[b]];for(let R=0,N=A.length;R<N;R++){let C=A[R],G=Array.isArray(C.value)?C.value:[C.value],D=Array.isArray(_[b])||Array.isArray(C.value),B=v;for(let q=0,ce=G.length;q<ce;q++){let P=G[q],F=m(P,D),V=v%S,se=V%F.boundary,he=V+se;v+=se,he!==0&&S-he<F.storage&&(v+=S-he),q===0&&(B=v),v+=F.storage}let Y=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new Y((v-B)/Float32Array.BYTES_PER_ELEMENT),C.__offset=B}}let w=v%S;return w>0&&(v+=S-w),y.__size=v,y.__cache={},this}function m(y,_){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function d(y){let _=y.target;_.removeEventListener("dispose",d),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:x}}var s2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function r2(){return _i===null&&(_i=new rn(s2,16,16,vi,Nt),_i.name="DFG_LUT",_i.minFilter=Ct,_i.magFilter=Ct,_i.wrapS=ui,_i.wrapT=ui,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Qa=class{constructor(e={}){let{canvas:t=dp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=hn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let m=p,d=new Set([$l,Zl,Yl]),x=new Set([hn,Bn,Lr,Fs,ql,Xl]),y=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,w=null,b=[],M=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,C=null,G=null,D=null,B=null;this._outputColorSpace=Nn;let Y=0,q=0,ce=null,P=-1,F=null,V=new vt,se=new vt,he=null,U=new ge(0),ae=0,z=t.width,ie=t.height,ee=1,de=null,Se=null,Me=new vt(0,0,z,ie),Ue=new vt(0,0,z,ie),Xe=!1,Ie=new mi,rt=new yl,je=!1,Ke=!1,Le=new qe,Ye=new H,nt=new vt,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Ae(){return ce===null?ee:1}let O=n;function Ze(T,X){return t.getContext(T,X)}let we,Fe,pe,it,be,Ce,I,E,j,ve,k,K,J,W,$,te,L,Q,Z,ue,fe,_e,Ne;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",me,!1),O===null){let X="webgl2";if(O=Ze(X,T),O===null)throw Ze(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(T){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",me,!1),at("WebGLRenderer: "+T.message),T}function st(){we=new g_(O),we.init(),fe=new jy(O,we),Fe=new r_(O,we,e,fe),pe=new Ky(O,we),Fe.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),G=O.createFramebuffer(),D=O.createFramebuffer(),B=O.createFramebuffer(),it=new __(O),be=new Fy,Ce=new Jy(O,we,pe,be,Fe,fe,it),I=new m_(R),E=new bx(O),_e=new i_(O,E),j=new x_(O,E,it,_e),ve=new b_(O,j,E,_e,it),Q=new y_(O,Fe,Ce),$=new a_(be),k=new Uy(R,I,we,Fe,_e,$),K=new n2(R,be),J=new By,W=new Wy(we),L=new n_(R,I,pe,ve,g,l),te=new $y(R,ve,Fe),Ne=new i2(O,it,Fe,pe),Z=new s_(O,we,it),ue=new v_(O,we,it),it.programs=k.programs,R.capabilities=Fe,R.extensions=we,R.properties=be,R.renderLists=J,R.shadowMap=te,R.state=pe,R.info=it}m!==hn&&(A=new S_(m,t.width,t.height,o,s,r));let ye=new Nu(R,O);this.xr=ye,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=we.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=we.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(T){T!==void 0&&(ee=T,this.setSize(z,ie,!1))},this.getSize=function(T){return T.set(z,ie)},this.setSize=function(T,X,oe=!0){if(ye.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,ie=X,t.width=Math.floor(T*ee),t.height=Math.floor(X*ee),oe===!0&&(t.style.width=T+"px",t.style.height=X+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(z*ee,ie*ee).floor()},this.setDrawingBufferSize=function(T,X,oe){z=T,ie=X,ee=oe,t.width=Math.floor(T*oe),t.height=Math.floor(X*oe),this.setViewport(0,0,T,X)},this.setEffects=function(T){if(m===hn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let X=0;X<T.length;X++)if(T[X].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(V)},this.getViewport=function(T){return T.copy(Me)},this.setViewport=function(T,X,oe,ne){T.isVector4?Me.set(T.x,T.y,T.z,T.w):Me.set(T,X,oe,ne),pe.viewport(V.copy(Me).multiplyScalar(Ae()).round())},this.getScissor=function(T){return T.copy(Ue)},this.setScissor=function(T,X,oe,ne){T.isVector4?Ue.set(T.x,T.y,T.z,T.w):Ue.set(T,X,oe,ne),pe.scissor(se.copy(Ue).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(T){pe.setScissorTest(Xe=T)},this.setOpaqueSort=function(T){de=T},this.setTransparentSort=function(T){Se=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,oe=!0){let ne=0;if(T){let re=!1;if(ce!==null){let Te=ce.texture.format;re=d.has(Te)}if(re){let Te=ce.texture.type,Oe=x.has(Te),Ee=L.getClearColor(),De=L.getClearAlpha(),Ge=Ee.r,lt=Ee.g,pt=Ee.b;Oe?(y[0]=Ge,y[1]=lt,y[2]=pt,y[3]=De,O.clearBufferuiv(O.COLOR,0,y)):(_[0]=Ge,_[1]=lt,_[2]=pt,_[3]=De,O.clearBufferiv(O.COLOR,0,_))}else ne|=O.COLOR_BUFFER_BIT}X&&(ne|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ne|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&O.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",me,!1),L.dispose(),J.dispose(),W.dispose(),Ce.dispose(),be.dispose(),I.dispose(),ve.dispose(),j.dispose(),_e.dispose(),Ne.dispose(),k.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Vf),ye.removeEventListener("sessionend",Gf),Ts.stop()};function Pe(T){T.preventDefault(),va("WebGLRenderer: Context Lost."),N=!0}function Ve(){va("WebGLRenderer: Context Restored."),N=!1;let T=it.autoReset,X=te.enabled,oe=te.autoUpdate,ne=te.needsUpdate,re=te.type;st(),it.autoReset=T,te.enabled=X,te.autoUpdate=oe,te.needsUpdate=ne,te.type=re}function me(T){at("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ze(T){let X=T.target;X.removeEventListener("dispose",ze),jt(X)}function jt(T){Qi(T),be.remove(T)}function Qi(T){let X=be.get(T).programs;X!==void 0&&(X.forEach(function(oe){k.releaseProgram(oe)}),T.isShaderMaterial&&k.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,oe,ne,re,Te){X===null&&(X=Dt);let Oe=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ee=lg(T,X,oe,ne,re);pe.setMaterial(ne,Oe);let De=oe.index,Ge=1;if(ne.wireframe===!0){if(De=j.getWireframeAttribute(oe),De===void 0)return;Ge=2}let lt=oe.drawRange,pt=oe.attributes.position,ke=lt.start*Ge,mt=(lt.start+lt.count)*Ge;Te!==null&&(ke=Math.max(ke,Te.start*Ge),mt=Math.min(mt,(Te.start+Te.count)*Ge)),De!==null?(ke=Math.max(ke,0),mt=Math.min(mt,De.count)):pt!=null&&(ke=Math.max(ke,0),mt=Math.min(mt,pt.count));let Xt=mt-ke;if(Xt<0||Xt===1/0)return;_e.setup(re,ne,Ee,oe,De);let Pt,Rt=Z;if(De!==null&&(Pt=E.get(De),Rt=ue,Rt.setIndex(Pt)),re.isMesh)ne.wireframe===!0?(pe.setLineWidth(ne.wireframeLinewidth*Ae()),Rt.setMode(O.LINES)):Rt.setMode(O.TRIANGLES);else if(re.isLine){let un=ne.linewidth;un===void 0&&(un=1),pe.setLineWidth(un*Ae()),re.isLineSegments?Rt.setMode(O.LINES):re.isLineLoop?Rt.setMode(O.LINE_LOOP):Rt.setMode(O.LINE_STRIP)}else re.isPoints?Rt.setMode(O.POINTS):re.isSprite&&Rt.setMode(O.TRIANGLES);if(re.isBatchedMesh)if(we.get("WEBGL_multi_draw"))Rt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let un=re._multiDrawStarts,He=re._multiDrawCounts,bn=re._multiDrawCount,Mt=De?E.get(De).bytesPerElement:1,As=be.get(ne).currentProgram.getUniforms();for(let fn=0;fn<bn;fn++)As.setValue(O,"_gl_DrawID",fn),Rt.render(un[fn]/Mt,He[fn])}else if(re.isInstancedMesh)Rt.renderInstances(ke,Xt,re.count);else if(oe.isInstancedBufferGeometry){let un=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,He=Math.min(oe.instanceCount,un);Rt.renderInstances(ke,Xt,He)}else Rt.render(ke,Xt)};function Hf(T,X,oe,ne){C!==null&&T.isNodeMaterial&&C.setObject(ne,T),je===!0&&$.setState(T,oe,!1),T.transparent===!0&&T.side===Tt&&T.forceSinglePass===!1?(T.side=wn,T.needsUpdate=!0,ia(T,X,ne),T.side=ds,T.needsUpdate=!0,ia(T,X,ne),T.side=Tt):ia(T,X,ne)}this.compile=function(T,X,oe=null){oe===null&&(oe=T),C!==null&&C.renderStart(T,X,oe),w=W.get(oe),w.init(X),M.push(w),oe.traverseVisible(function(re){re.isLight&&re.layers.test(X.layers)&&(w.pushLight(re),re.castShadow&&w.pushShadow(re))}),T!==oe&&T.traverseVisible(function(re){re.isLight&&re.layers.test(X.layers)&&(w.pushLight(re),re.castShadow&&w.pushShadow(re))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),Ke=this.localClippingEnabled,je=$.init(this.clippingPlanes,Ke),je===!0&&$.setGlobalState(this.clippingPlanes,X),C!==null&&te.render(w.state.shadowsArray,oe,X);let ne=new Set;return T.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Te=re.material;if(Te)if(Array.isArray(Te))for(let Oe=0;Oe<Te.length;Oe++){let Ee=Te[Oe];Hf(Ee,oe,X,re),ne.add(Ee)}else Hf(Te,oe,X,re),ne.add(Te)}),w=M.pop(),C!==null&&C.renderEnd(),ne},this.compileAsync=function(T,X,oe=null){let ne=this.compile(T,X,oe);return new Promise(re=>{function Te(){if(ne.forEach(function(Oe){let De=be.get(Oe).currentProgram;(De===void 0||De.isReady())&&ne.delete(Oe)}),ne.size===0){re(T);return}setTimeout(Te,10)}we.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let gh=null;function ag(T){gh&&gh(T)}function Vf(){Ts.stop()}function Gf(){Ts.start()}let Ts=new Zp;Ts.setAnimationLoop(ag),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(T){gh=T,ye.setAnimationLoop(T),T===null?Ts.stop():Ts.start()},ye.addEventListener("sessionstart",Vf),ye.addEventListener("sessionend",Gf),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;C!==null&&C.renderStart(T,X);let oe=ye.enabled===!0&&ye.isPresenting===!0,ne=A!==null&&(ce===null||oe)&&A.begin(R,ce);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(X),X=ye.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,X,ce),w=W.get(T,M.length),w.init(X),w.state.textureUnits=Ce.getTextureUnits(),M.push(w),Le.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?rt.setFromArrayCamera(X):Ie.setFromProjectionMatrix(Le,Xn,X.reversedDepth),Ke=this.localClippingEnabled,je=$.init(this.clippingPlanes,Ke),S=J.get(T,b.length),S.init(),b.push(S),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let Oe=R.xr.getDepthSensingMesh();Oe!==null&&xh(Oe,X,-1/0,R.sortObjects)}xh(T,X,0,R.sortObjects),S.finish(),C!==null&&C.updateLights(w.state.lightsArray),R.sortObjects===!0&&S.sort(de,Se),xe=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,xe&&L.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),je===!0&&$.beginShadows();let re=w.state.shadowsArray;if(te.render(re,T,X),je===!0&&$.endShadows(),(ne&&A.hasRenderPass())===!1){let Oe=S.opaque,Ee=S.transmissive;if(w.setupLights(),X.isArrayCamera){let De=X.cameras;if(Ee.length>0)for(let Ge=0,lt=De.length;Ge<lt;Ge++){let pt=De[Ge];qf(Oe,Ee,T,pt)}xe&&L.render(T);for(let Ge=0,lt=De.length;Ge<lt;Ge++){let pt=De[Ge];Wf(S,T,pt,pt.viewport)}}else Ee.length>0&&qf(Oe,Ee,T,X),xe&&L.render(T),Wf(S,T,X)}ce!==null&&q===0&&(Ce.updateMultisampleRenderTarget(ce),Ce.updateRenderTargetMipmap(ce)),ne&&A.end(R),T.isScene===!0&&T.onAfterRender(R,T,X),_e.resetDefaultState(),P=-1,F=null,M.pop(),M.length>0?(w=M[M.length-1],Ce.setTextureUnits(w.state.textureUnits),je===!0&&$.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,C!==null&&C.renderEnd()};function xh(T,X,oe,ne){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)oe=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Oe=X.isArrayCamera?rt:Ie;if(!T.frustumCulled||T.intersectsFrustum(Oe)){ne&&nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Le);let Ee=ve.update(T),De=T.material;De.visible&&S.push(T,Ee,De,oe,nt.z,null,X)}}else if(T.isMesh||T.isLine||T.isPoints){let Oe=X.isArrayCamera?rt:Ie;if(!T.frustumCulled||T.intersectsFrustum(Oe)){let Ee=ve.update(T),De=T.material;if(ne&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),nt.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),nt.copy(Ee.boundingSphere.center)),nt.applyMatrix4(T.matrixWorld).applyMatrix4(Le)),Array.isArray(De)){let Ge=Ee.groups;for(let lt=0,pt=Ge.length;lt<pt;lt++){let ke=Ge[lt],mt=De[ke.materialIndex];mt&&mt.visible&&S.push(T,Ee,mt,oe,nt.z,ke,X)}}else De.visible&&S.push(T,Ee,De,oe,nt.z,null,X)}}}let Te=T.children;for(let Oe=0,Ee=Te.length;Oe<Ee;Oe++)xh(Te[Oe],X,oe,ne)}function Wf(T,X,oe,ne){let{opaque:re,transmissive:Te,transparent:Oe}=T;w.setupLightsView(oe),je===!0&&$.setGlobalState(R.clippingPlanes,oe),ne&&pe.viewport(V.copy(ne)),re.length>0&&Io(re,X,oe),Te.length>0&&Io(Te,X,oe),Oe.length>0&&Io(Oe,X,oe),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function qf(T,X,oe,ne){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ne.id]===void 0){let ke=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ne.id]=new It(1,1,{generateMipmaps:!0,type:ke?Nt:hn,minFilter:On,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Te=w.state.transmissionRenderTarget[ne.id],Oe=ne.viewport||V;Te.setSize(Oe.z*R.transmissionResolutionScale,Oe.w*R.transmissionResolutionScale);let Ee=R.getRenderTarget(),De=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(Te),R.getClearColor(U),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),xe&&L.render(oe);let lt=R.toneMapping;R.toneMapping=xi;let pt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),w.setupLightsView(ne),je===!0&&$.setGlobalState(R.clippingPlanes,ne),Io(T,oe,ne),Ce.updateMultisampleRenderTarget(Te),Ce.updateRenderTargetMipmap(Te),we.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let mt=0,Xt=X.length;mt<Xt;mt++){let Pt=X[mt],{object:Rt,geometry:un,material:He,group:bn}=Pt;if(He.side===Tt&&Rt.layers.test(ne.layers)){let Mt=He.side;He.side=wn,He.needsUpdate=!0,Xf(Rt,oe,ne,un,He,bn),He.side=Mt,He.needsUpdate=!0,ke=!0}}ke===!0&&(Ce.updateMultisampleRenderTarget(Te),Ce.updateRenderTargetMipmap(Te))}R.setRenderTarget(Ee,De,Ge),R.setClearColor(U,ae),pt!==void 0&&(ne.viewport=pt),R.toneMapping=lt}function Io(T,X,oe){let ne=X.isScene===!0?X.overrideMaterial:null;for(let re=0,Te=T.length;re<Te;re++){let Oe=T[re],{object:Ee,geometry:De,group:Ge}=Oe,lt=Oe.material;lt.allowOverride===!0&&ne!==null&&(lt=ne),Ee.layers.test(oe.layers)&&Xf(Ee,X,oe,De,lt,Ge)}}function Xf(T,X,oe,ne,re,Te){C!==null&&re.isNodeMaterial&&C.setObject(T,re),T.onBeforeRender(R,X,oe,ne,re,Te),T.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),re.onBeforeRender(R,X,oe,ne,T,Te),re.transparent===!0&&re.side===Tt&&re.forceSinglePass===!1?(re.side=wn,re.needsUpdate=!0,R.renderBufferDirect(oe,X,ne,re,T,Te),re.side=ds,re.needsUpdate=!0,R.renderBufferDirect(oe,X,ne,re,T,Te),re.side=Tt):R.renderBufferDirect(oe,X,ne,re,T,Te),T.onAfterRender(R,X,oe,ne,re,Te)}function Yf(T){let X=0;for(let oe of T)oe.texture!==null&&X++;return X}function ia(T,X,oe){X.isScene!==!0&&(X=Dt);let ne=be.get(T),re=w.state.lights,Te=w.state.shadowsArray,Oe=re.state.version,Ee=k.getParameters(T,re.state,Te,X,oe,w.state.lightProbeGridArray),De=k.getProgramCacheKey(Ee),Ge=ne.programs;ne.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?X.environment:null,ne.fog=X.fog;let lt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ne.envMap=I.get(T.envMap||ne.environment,lt),ne.envMapRotation=ne.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",ze),Ge=new Map,ne.programs=Ge,ne.programVariants=new Map);let pt=Ge.get(De);if(pt!==void 0){if(ne.currentProgram===pt&&ne.lightsStateVersion===Oe)return $f(T,Ee),pt}else Ee.uniforms=k.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,oe,Ee),T.onBeforeCompile(Ee,R),pt=k.acquireProgram(Ee,De),Ge.set(De,pt),ne.uniforms=Ee.uniforms;let ke=ne.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=$.uniform),$f(T,Ee),ne.needsLights=hg(T),ne.lightsStateVersion=Oe,ne.needsLights&&(ke.ambientLightColor.value=re.state.ambient,ke.lightProbe.value=re.state.probe,ke.sunLights.value=re.state.sun,ke.sunLightShadows.value=re.state.sunShadow,ke.directionalLights.value=re.state.directional,ke.directionalLightShadows.value=re.state.directionalShadow,ke.spotLights.value=re.state.spot,ke.spotLightShadows.value=re.state.spotShadow,ke.rectAreaLights.value=re.state.rectArea,ke.ltc_1.value=re.state.rectAreaLTC1,ke.ltc_2.value=re.state.rectAreaLTC2,ke.pointLights.value=re.state.point,ke.pointLightShadows.value=re.state.pointShadow,ke.hemisphereLights.value=re.state.hemi,ke.sunShadowMatrix.value=re.state.sunShadowMatrix,ke.sunShadowCascade.value=re.state.sunShadowCascade,ke.directionalShadowMatrix.value=re.state.directionalShadowMatrix,ke.spotLightMatrix.value=re.state.spotLightMatrix,ke.spotLightMap.value=re.state.spotLightMap,ke.pointShadowMatrix.value=re.state.pointShadowMatrix),ne.numLightProbeGrids=Yf(w.state.lightProbeGridArray),ne.currentProgram=pt,ne.uniformsList=null,pt}function og(T,X,oe,ne,re){let Te=be.get(T),Oe=Te.currentProgram.id+","+ne+","+re,Ee=Te.programVariants.get(Oe);return Ee===void 0?(Ee=ia(T,X,oe),Te.programVariants.set(Oe,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=ne,Te.toneMapping=re),Ee}function Zf(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=Nr.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function $f(T,X){let oe=be.get(T);oe.outputColorSpace=X.outputColorSpace,oe.batching=X.batching,oe.batchingColor=X.batchingColor,oe.instancing=X.instancing,oe.instancingColor=X.instancingColor,oe.instancingMorph=X.instancingMorph,oe.skinning=X.skinning,oe.morphTargets=X.morphTargets,oe.morphNormals=X.morphNormals,oe.morphColors=X.morphColors,oe.morphTargetsCount=X.morphTargetsCount,oe.numClippingPlanes=X.numClippingPlanes,oe.numIntersection=X.numClipIntersection,oe.vertexAlphas=X.vertexAlphas,oe.vertexTangents=X.vertexTangents,oe.toneMapping=X.toneMapping}function lg(T,X,oe,ne,re){X.isScene!==!0&&(X=Dt),Ce.resetTextureUnits();let Te=X.fog,Oe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?X.environment:null,Ee=ce===null?R.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:gt.workingColorSpace,De=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ge=I.get(ne.envMap||Oe,De),lt=ne.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pt=!!oe.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),ke=!!oe.morphAttributes.position,mt=!!oe.morphAttributes.normal,Xt=!!oe.morphAttributes.color,Pt=xi;ne.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Pt=R.toneMapping);let Rt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,un=Rt!==void 0?Rt.length:0,He=be.get(ne),bn=w.state.lights;if(je===!0&&(Ke===!0||T!==F)){let Bt=T===F&&ne.id===P;$.setState(ne,T,Bt)}let Mt=!1,As=!1;ne.version===He.__version?He.needsLights&&He.lightsStateVersion!==bn.state.version||re.isBatchedMesh&&He.batching===!1||!re.isBatchedMesh&&He.batching===!0||re.isBatchedMesh&&He.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&He.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&He.instancing===!1||!re.isInstancedMesh&&He.instancing===!0||re.isSkinnedMesh&&He.skinning===!1||!re.isSkinnedMesh&&He.skinning===!0||re.isInstancedMesh&&He.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&He.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&He.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&He.instancingMorph===!1&&re.morphTexture!==null||He.envMap!==Ge||ne.fog===!0&&He.fog!==Te||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==$.numPlanes||He.numIntersection!==$.numIntersection)||He.vertexAlphas!==lt||He.vertexTangents!==pt||He.morphTargets!==ke||He.morphNormals!==mt||He.morphColors!==Xt||He.morphTargetsCount!==un||He.numLightProbeGrids!==Yf(w.state.lightProbeGridArray)?Mt=!0:(He.outputColorSpace!==Ee||He.toneMapping!==Pt)&&(As=!0):(Mt=!0,He.__version=ne.version);let fn=He.currentProgram;(Mt===!0||As===!0)&&(fn=As===!0?og(ne,X,re,Ee,Pt):ia(ne,X,re),C&&ne.isNodeMaterial&&C.onUpdateProgram(ne,fn,He));let Do=!1,es=!1,Rs=!1,yt=fn.getUniforms(),ln=He.uniforms;if(pe.useProgram(fn.program)&&(Do=!0,es=!0,Rs=!0),ne.id!==P&&(P=ne.id,es=!0),Do||F!==T){pe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(O,"projectionMatrix",T.projectionMatrix),yt.setValue(O,"viewMatrix",T.matrixWorldInverse);let Qt=yt.map.cameraPosition;Qt!==void 0&&Qt.setValue(O,Ye.setFromMatrixPosition(T.matrixWorld)),Fe.logarithmicDepthBuffer&&yt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&yt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),F!==T&&(F=T,es=!0,Rs=!0)}if(He.needsLights&&(bn.state.sunShadowMap.length>0&&yt.setValue(O,"sunShadowMap",bn.state.sunShadowMap,Ce),bn.state.directionalShadowMap.length>0&&yt.setValue(O,"directionalShadowMap",bn.state.directionalShadowMap,Ce),bn.state.spotShadowMap.length>0&&yt.setValue(O,"spotShadowMap",bn.state.spotShadowMap,Ce),bn.state.pointShadowMap.length>0&&yt.setValue(O,"pointShadowMap",bn.state.pointShadowMap,Ce)),re.isSkinnedMesh){yt.setOptional(O,re,"bindMatrix"),yt.setOptional(O,re,"bindMatrixInverse");let Bt=re.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),yt.setValue(O,"boneTexture",Bt.boneTexture,Ce))}re.isBatchedMesh&&(yt.setOptional(O,re,"batchingTexture"),yt.setValue(O,"batchingTexture",re._matricesTexture,Ce),yt.setOptional(O,re,"batchingIdTexture"),yt.setValue(O,"batchingIdTexture",re._indirectTexture,Ce),yt.setOptional(O,re,"batchingColorTexture"),re._colorsTexture!==null&&yt.setValue(O,"batchingColorTexture",re._colorsTexture,Ce));let Kn=oe.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&Q.update(re,oe,fn),(es||He.receiveShadow!==re.receiveShadow)&&(He.receiveShadow=re.receiveShadow,yt.setValue(O,"receiveShadow",re.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&X.environment!==null&&(ln.envMapIntensity.value=X.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=r2()),es){if(yt.setValue(O,"toneMappingExposure",R.toneMappingExposure),He.needsLights&&cg(ln,Rs),Te&&ne.fog===!0&&K.refreshFogUniforms(ln,Te),K.refreshMaterialUniforms(ln,ne,ee,ie,w.state.transmissionRenderTarget[T.id]),He.needsLights&&He.numLightProbeGrids>0){let Bt=v,Qt=0;for(let Ei of w.state.lightProbeGridArray)Ei.texture!==null&&(Bt.textures[Qt]=Ei.texture,Bt.min[Qt]=Ei.boundingBox.min,Bt.max[Qt]=Ei.boundingBox.max,Bt.resolution[Qt]=Ei.resolution,Qt++);for(let Ei in Bt)Bt[Ei].length=Qt;ln.probesSH.value=Bt.textures,ln.probesMin.value=Bt.min,ln.probesMax.value=Bt.max,ln.probesResolution.value=Bt.resolution}Nr.upload(O,Zf(He),ln,Ce)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Nr.upload(O,Zf(He),ln,Ce),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&yt.setValue(O,"center",re.center),yt.setValue(O,"modelViewMatrix",re.modelViewMatrix),yt.setValue(O,"normalMatrix",re.normalMatrix),yt.setValue(O,"modelMatrix",re.matrixWorld),ne.uniformsGroups!==void 0){let Bt=ne.uniformsGroups;for(let Qt=0,Ei=Bt.length;Qt<Ei;Qt++){let Jf=Bt[Qt];Ne.update(Jf,fn),Ne.bind(Jf,fn)}}return fn}function cg(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.sunLights.needsUpdate=X,T.sunLightShadows.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function hg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(T,X,oe){let ne=be.get(T);ne.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),be.get(T.texture).__webglTexture=X,be.get(T.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:oe,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let oe=be.get(T);oe.__webglFramebuffer=X,oe.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,oe=0){ce=T,Y=X,q=oe;let ne=null,re=!1,Te=!1;if(T){let Ee=be.get(T);if(Ee.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(O.FRAMEBUFFER,Ee.__webglFramebuffer),V.copy(T.viewport),se.copy(T.scissor),he=T.scissorTest,pe.viewport(V),pe.scissor(se),pe.setScissorTest(he),P=-1;return}else if(Ee.__webglFramebuffer===void 0)Ce.setupRenderTarget(T);else if(Ee.__hasExternalTextures)Ce.rebindTextures(T,be.get(T.texture).__webglTexture,be.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let lt=T.depthTexture;if(Ee.__boundDepthTexture!==lt){if(lt!==null&&be.has(lt)&&(T.width!==lt.image.width||T.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(T)}}let De=T.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Te=!0);let Ge=be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ge[X])?ne=Ge[X][oe]:ne=Ge[X],re=!0):T.samples>0&&Ce.useMultisampledRTT(T)===!1?ne=be.get(T).__webglMultisampledFramebuffer:Array.isArray(Ge)?ne=Ge[oe]:ne=Ge,V.copy(T.viewport),se.copy(T.scissor),he=T.scissorTest}else V.copy(Me).multiplyScalar(ee).floor(),se.copy(Ue).multiplyScalar(ee).floor(),he=Xe;if(oe!==0&&(ne=G),pe.bindFramebuffer(O.FRAMEBUFFER,ne)&&pe.drawBuffers(T,ne),pe.viewport(V),pe.scissor(se),pe.setScissorTest(he),re){let Ee=be.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ee.__webglTexture,oe)}else if(Te){let Ee=X;for(let De=0;De<T.textures.length;De++){let Ge=be.get(T.textures[De]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+De,Ge.__webglTexture,oe,Ee)}}else if(T!==null&&oe!==0){let Ee=be.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ee.__webglTexture,oe)}P=-1};function Kf(T){let X=be.get(T);return(X.__readFormat!==T.format||X.__readType!==T.type)&&(X.__readFormat=T.format,X.__readType=T.type,X.__formatReadable=Fe.textureFormatReadable(T.format),X.__typeReadable=Fe.textureTypeReadable(T.type)),X}this.readRenderTargetPixels=function(T,X,oe,ne,re,Te,Oe,Ee=0){if(!(T&&T.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De){pe.bindFramebuffer(O.FRAMEBUFFER,De);try{let Ge=T.textures[Ee],lt=Ge.format,pt=Ge.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ee);let ke=Kf(Ge);if(ke.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-ne&&oe>=0&&oe<=T.height-re&&O.readPixels(X,oe,ne,re,fe.convert(lt),fe.convert(pt),Te)}finally{let Ge=ce!==null?be.get(ce).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,X,oe,ne,re,Te,Oe,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De)if(X>=0&&X<=T.width-ne&&oe>=0&&oe<=T.height-re){pe.bindFramebuffer(O.FRAMEBUFFER,De);let Ge=T.textures[Ee],lt=Ge.format,pt=Ge.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ee);let ke=Kf(Ge);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,mt),O.bufferData(O.PIXEL_PACK_BUFFER,Te.byteLength,O.STREAM_READ),O.readPixels(X,oe,ne,re,fe.convert(lt),fe.convert(pt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Xt=ce!==null?be.get(ce).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,Xt);let Pt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await mp(O,Pt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,mt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Te),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(mt),O.deleteSync(Pt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,oe=0){let ne=Math.pow(2,-oe),re=Math.floor(T.image.width*ne),Te=Math.floor(T.image.height*ne),Oe=X!==null?X.x:0,Ee=X!==null?X.y:0;Ce.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,oe,0,0,Oe,Ee,re,Te),pe.unbindTexture()},this.copyTextureToTexture=function(T,X,oe=null,ne=null,re=0,Te=0){let Oe,Ee,De,Ge,lt,pt,ke,mt,Xt,Pt=T.isCompressedTexture?T.mipmaps[Te]:T.image;if(oe!==null)Oe=oe.max.x-oe.min.x,Ee=oe.max.y-oe.min.y,De=oe.isBox3?oe.max.z-oe.min.z:1,Ge=oe.min.x,lt=oe.min.y,pt=oe.isBox3?oe.min.z:0;else{let yt=Math.pow(2,-re);Oe=Math.floor(Pt.width*yt),Ee=Math.floor(Pt.height*yt),T.isDataArrayTexture?De=Pt.depth:T.isData3DTexture?De=Math.floor(Pt.depth*yt):De=1,Ge=0,lt=0,pt=0}ne!==null?(ke=ne.x,mt=ne.y,Xt=ne.z):(ke=0,mt=0,Xt=0);let Rt=fe.convert(X.format),un=fe.convert(X.type),He;X.isData3DTexture?(Ce.setTexture3D(X,0),He=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ce.setTexture2DArray(X,0),He=O.TEXTURE_2D_ARRAY):(Ce.setTexture2D(X,0),He=O.TEXTURE_2D),pe.activeTexture(O.TEXTURE0),pe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),pe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),pe.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);let bn=pe.getParameter(O.UNPACK_ROW_LENGTH),Mt=pe.getParameter(O.UNPACK_IMAGE_HEIGHT),As=pe.getParameter(O.UNPACK_SKIP_PIXELS),fn=pe.getParameter(O.UNPACK_SKIP_ROWS),Do=pe.getParameter(O.UNPACK_SKIP_IMAGES);pe.pixelStorei(O.UNPACK_ROW_LENGTH,Pt.width),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pt.height),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,Ge),pe.pixelStorei(O.UNPACK_SKIP_ROWS,lt),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,pt);let es=T.isDataArrayTexture||T.isData3DTexture,Rs=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let yt=be.get(T),ln=be.get(X),Kn=be.get(yt.__renderTarget),Bt=be.get(ln.__renderTarget);pe.bindFramebuffer(O.READ_FRAMEBUFFER,Kn.__webglFramebuffer),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Qt=0;Qt<De;Qt++)es&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,be.get(T).__webglTexture,re,pt+Qt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,be.get(X).__webglTexture,Te,Xt+Qt)),O.blitFramebuffer(Ge,lt,Ge+Oe,lt+Ee,ke,mt,ke+Oe,mt+Ee,O.DEPTH_BUFFER_BIT,O.NEAREST);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(re!==0||T.isRenderTargetTexture||be.has(T)){let yt=be.get(T),ln=be.get(X);pe.bindFramebuffer(O.READ_FRAMEBUFFER,D),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let Kn=0;Kn<De;Kn++)es?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,yt.__webglTexture,re,pt+Kn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,yt.__webglTexture,re),Rs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ln.__webglTexture,Te,Xt+Kn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ln.__webglTexture,Te),re!==0?O.blitFramebuffer(Ge,lt,Ge+Oe,lt+Ee,ke,mt,ke+Oe,mt+Ee,O.COLOR_BUFFER_BIT,O.NEAREST):Rs?O.copyTexSubImage3D(He,Te,ke,mt,Xt+Kn,Ge,lt,Oe,Ee):O.copyTexSubImage2D(He,Te,ke,mt,Ge,lt,Oe,Ee);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Rs?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(He,Te,ke,mt,Xt,Oe,Ee,De,Rt,un,Pt.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(He,Te,ke,mt,Xt,Oe,Ee,De,Rt,Pt.data):O.texSubImage3D(He,Te,ke,mt,Xt,Oe,Ee,De,Rt,un,Pt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Te,ke,mt,Oe,Ee,Rt,un,Pt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Te,ke,mt,Pt.width,Pt.height,Rt,Pt.data):O.texSubImage2D(O.TEXTURE_2D,Te,ke,mt,Oe,Ee,Rt,un,Pt);pe.pixelStorei(O.UNPACK_ROW_LENGTH,bn),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Mt),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,As),pe.pixelStorei(O.UNPACK_SKIP_ROWS,fn),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,Do),Te===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&O.generateMipmap(He),pe.unbindTexture()},this.initRenderTarget=function(T){be.get(T).__webglFramebuffer===void 0&&Ce.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ce.setTextureCube(T,0):T.isData3DTexture?Ce.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ce.setTexture2DArray(T,0):Ce.setTexture2D(T,0),pe.unbindTexture()},this.resetState=function(){Y=0,q=0,ce=null,pe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Fr=[[-140,5],[-62,6],[0,9],[70,6],[142,5]],so=[[-145,5],[-70,6],[0,9],[72,6]],ks=204,Yn=184,om=[117,141],lm=[{x:-62,z0:117,z1:144,half:6},{x:70,z0:117,z1:144,half:6}],Cn={x:2,z:0,r:13},bi=(i,e,t,n,s,r)=>({x:i,z:e,d:[t,n],half:s,side:r}),ro=[bi(-62,-184,0,-1,6,"N"),bi(0,-184,0,-1,9,"N"),bi(70,-184,0,-1,6,"N"),bi(184,-70,1,0,6,"E"),bi(184,0,1,0,9,"E"),bi(184,72,1,0,6,"E"),bi(70,144,0,1,6,"S"),bi(-62,144,0,1,6,"S"),bi(-184,72,-1,0,6,"W"),bi(-184,-70,-1,0,6,"W")].map((i,e)=>({id:e+1,...i})),a2=[[-62,-70],[0,-70],[70,-70],[70,0],[70,72],[0,72],[-62,72],[-62,0]],cm=[[-140,-196,0],[142,-196,0],[-196,-145,1],[196,-145,1],[-196,0,1]],hm=(i,e,t)=>{let n=[],s=e;for(let[r,a]of i)n.push([s,r-a]),s=r+a;return n.push([s,t]),n},to=hm(Fr,-ks,ks),no=[...hm(so,-ks,ks).slice(0,4),[78,116]],Uu=[1,1],Fu=[4,3],Ou=(i,e)=>(i===2||i===3)&&(e===2||e===3),xs=[],io=[];for(let i=0;i<5;i++)for(let e=0;e<6;e++){if(Ou(e,i)){e===2&&i===2&&xs.push({id:xs.length,block:[2,2],ring:2,rect:[to[2][0],no[2][0],to[3][1],no[3][1]],relay:[20,14]}),io[i*6+e]=Ou(e,i)&&!(e===2&&i===2)?io[14]:xs.length-1;continue}let[t,n]=to[e],[s,r]=no[i],a=e===0||e===5||i===0||i===4?0:1,o=[e<=2?n-1.7:t+1.7,i<=2?r-1.7:s+1.7];io[i*6+e]=xs.length,xs.push({id:xs.length,block:[e,i],ring:a,rect:[t,s,n,r],relay:o})}var o2=xs.findIndex(i=>i.ring===2),rm=(i,e)=>{let t=0;for(;t<e.length&&i>=e[t][0];)t++;return t};function ao(i,e){return Math.abs(i)>ks||e<-ks||e>144?255:io[rm(e,so)*6+rm(i,Fr)]}function um(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var am=i=>Math.ceil(i/3)*3,Dc=i=>Math.floor(i/3)*3,fm=3.2,oo=[],dm=[],Lc=null,vs=null;{let i=um(909),e=(t,n,s,r,a,o,l="house")=>oo.push({id:oo.length,x0:t,x1:n,z0:s,z1:r,floors:a,h:a*fm,zone:ao((t+n)/2,(s+r)/2),block:o,kind:l});to.forEach(([t,n],s)=>no.forEach(([r,a],o)=>{let l=am(t+3.5),c=Dc(n-3.5),h=am(r+3.5),f=Dc(a-3.5),u=c-l,p=f-h,g=Ou(s,o),m=[s,o];if(s===Fu[0]&&o===Fu[1]){vs={x0:t,x1:n,z0:r,z1:a,zone:io[o*6+s]};return}if(s===Uu[0]&&o===Uu[1]){e(l,c,h,h+21,6,m,"hospital"),e(l,l+21,h+21,f,4,m,"hospital"),Lc={x:c-14,z:f-13,r:10};return}let d=u>36?2:1,x=p>36?2:1,y=Dc((u-(d-1)*6)/d),_=Dc((p-(x-1)*6)/x);for(let v=0;v<d;v++)for(let S=0;S<x;S++){let w=v?c-y:l,b=S?f-_:h,M=w+y/2,A=b+_/2,R=[i(),i(),i(),i(),i()];if(g&&Math.hypot(M-Cn.x,A-Cn.z)<47)continue;if(!g&&R[0]<.07){dm.push({x0:w,x1:w+y,z0:b,z1:b+_,zone:ao(M,A)});continue}let N=Math.hypot(M,A)<110;e(w,w+y-(R[1]<.4?3:0),b,b+_-(R[2]<.4?3:0),N?4+Math.floor(R[3]*5):R[4]<.1?9:3+Math.floor(R[3]*3),m)}}))}var zs=(i,e,t,n={})=>({id:i,x:e,z:t,r:8,zone:ao(e,t),air:!1,always:!1,...n}),l2=[zs(0,28,24,{always:!0}),zs(1,-10.7,-92),zs(2,92,10.7),zs(3,10.7,91),zs(4,-104,-10.7),zs(5,-24,-26,{air:!0,always:!0,r:10}),zs(6,Lc.x,Lc.z,{air:!0,r:10})],Bu=[];{let i=um(417),e=(n,s,r)=>!s.some(([a,o])=>Math.abs(n-a)<o+r),t=(n,s,r,a,o)=>Bu.push({id:Bu.length,type:n,x:s,z:r,ry:a,s:o,r:n==="lamp"?.4:.6*o,solid:!1});for(let[n,s]of Fr)for(let r=-178,a=0;r<112;r+=27,a++)if(e(r,so,3)){let o=a%2?1:-1;t("lamp",n+o*(s+.8),r,-o*Math.PI/2,1)}for(let[n,s]of so)for(let r=-178,a=0;r<182;r+=27,a++)if(e(r,Fr,3)){let o=a%2?1:-1;t("lamp",r,n+o*(s+.8),o>0?Math.PI:0,1)}for(let n=-178;n<182;n+=22)e(n,Fr,2)&&t("lamp",n,115,Math.PI,1);for(let n=0;n<18;n++){let s=n/18*6.283;Math.abs(Math.cos(s))<=.94&&Math.abs(Math.sin(s))<=.94&&t("tree",Cn.x+Math.cos(s)*27,Cn.z+Math.sin(s)*27,0,1)}for(let n=0;n<30;n++)t("tree",vs.x0+5+i()*(vs.x1-vs.x0-10),vs.z0+5+i()*(vs.z1-vs.z0-10),0,1+i()*.6)}var pm={n:160,cell:4,x0:-320,z0:-320},kt=pm.n,_s=(i,e)=>e*kt+i,mm=(i,e)=>{let t=Math.floor((i+320)/4),n=Math.floor((e+320)/4);return t<0||n<0||t>=kt||n>=kt?-1:_s(t,n)},gm=i=>i%kt*4-318,xm=i=>Math.floor(i/kt)*4-318,vm=(i,e,t)=>{for(let n of oo)if(i>n.x0-t&&i<n.x1+t&&e>n.z0-t&&e<n.z1+t)return!0;return!1},c2=4;function ku(i,e){for(let t=0;t<ro.length;t++){let n=ro[t],s=(i-n.x)*n.d[0]+(e-n.z)*n.d[1],r=Math.abs((i-n.x)*n.d[1])+Math.abs((e-n.z)*n.d[0]);if(s>0&&r<=n.half+c2)return t}return-1}function _m(i,e,t){if(Math.abs(i)<=Yn-t&&e>=-Yn+t&&e<=om[0]-t)return!0;for(let n of lm)if(Math.abs(i-n.x)<=n.half+.5-t&&e>=n.z0-2*t-1&&e<=n.z1-t)return!0;for(let[n,s,r]of cm){let a=r?i:e,o=r?e-s:i-n,l=Math.sign(r?n:s),c=a*l;if(Math.abs(o)<=8-t&&c>=Yn-2*t-1&&c<=192-t)return!0}return!1}function ym(i,e){return ku(i,e)<0&&!_m(i,e,0)?!1:Math.hypot(i-Cn.x,e-Cn.z)>=Cn.r&&!vm(i,e,0)}var Zn={...pm,walk:new Uint8Array(kt*kt),zone:new Uint8Array(kt*kt).fill(255),solid:new Uint8Array(kt*kt),outside:new Uint8Array(kt*kt),gate:new Uint8Array(kt*kt).fill(255),nav:new Uint8Array(kt*kt)},bm=Array.from({length:kt*kt},()=>null);for(let i of oo)for(let e=Math.floor((i.z0+316)/4);e<=Math.floor((i.z1+324)/4);e++)for(let t=Math.floor((i.x0+316)/4);t<=Math.floor((i.x1+324)/4);t++)(bm[_s(t,e)]??=[]).push(i);function Mm(i,e,t){if(!_m(i,e,t)||Math.hypot(i-Cn.x,e-Cn.z)<Cn.r+t)return!1;let n=bm[mm(i,e)];if(n){for(let s of n)if(i>s.x0-t&&i<s.x1+t&&e>s.z0-t&&e<s.z1+t)return!1}return!0}var Sm=ro.map(()=>({wall:[],front:[],approach:[],spawn:[]})),zu=[84,136];for(let i=0;i<kt*kt;i++){let e=gm(i),t=xm(i),n=ku(e,t);if(Zn.walk[i]=ym(e,t)?1:0,Zn.zone[i]=ao(e,t),Zn.solid[i]=vm(e,t,0)||Math.hypot(e-Cn.x,t-Cn.z)<Cn.r?1:0,Zn.nav[i]=Mm(e,t,2.5)?1:0,n>=0&&Zn.walk[i]){let s=ro[n],r=(e-s.x)*s.d[0]+(t-s.z)*s.d[1],a=Sm[n];if(r>zu[1]){Zn.walk[i]=0;continue}Zn.outside[i]=1,a.approach.push(i),r<4?(a.wall.push(i),Zn.gate[i]=n):r<8&&a.front.push(i),r>=zu[0]&&a.spawn.push(i)}}var wm=[];{let i=(n,s,r)=>{let a=null;for(let o=0;o<=kt;o++){let l=o<kt&&Zn.walk[n(o)]&&!Zn.walk[s(o)]&&!Zn.solid[s(o)];l&&a===null&&(a=o),!l&&a!==null&&(wm.push(r(a*4-320,o*4-320)),a=null)}},e=(-Yn+320)/4,t=(Yn+320)/4-1;i(n=>_s(n,e),n=>_s(n,e-1),(n,s)=>[n,-Yn,s,-Yn]),i(n=>_s(e,n),n=>_s(e-1,n),(n,s)=>[-Yn,n,-Yn,s]),i(n=>_s(t,n),n=>_s(t+1,n),(n,s)=>[Yn,n,Yn,s])}var Be={RV:Fr,RH:so,EDGE:ks,LINE:Yn,CANAL:om,BRIDGES:lm,TOWER:Cn,GATES:ro,MID:a2,BLOCKED:cm,BX:to,BZ:no,HOSPITAL:Uu,PARK:Fu,FLOOR_H:fm,CORE_ZONE:o2,SPAWN_DEPTH:zu,zones:xs,buildings:oo,lots:dm,helipad:Lc,park:vs,depots:l2,props:Bu,fences:wm,grid:Zn,gateCells:Sm,walkable:ym,unitFree:Mm,zoneAt:ao,approachAt:ku,cellOf:mm,cellX:gm,cellZ:xm};var Or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var oi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},h2=new si(-1,1,1,-1,0,1),Hu=class extends Et{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},u2=new Hu,Br=class{constructor(e){this._mesh=new ft(u2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,h2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var zr=class extends oi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ht?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Bs.clone(e.uniforms),this.material=new ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Br(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var lo=class extends oi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Nc=class extends oi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Uc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new We);this._width=n.width,this._height=n.height,t=new It(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zr(Or),this.copyPass.material.blending=Bi,this.timer=new za}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}lo!==void 0&&(a instanceof lo?n=!0:a instanceof Nc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new We);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Fc=class extends oi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ge}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Em={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var kr=class i extends oi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new We(e.x,e.y):new We(256,256),this.clearColor=new ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new It(r,a,{type:Nt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new It(r,a,{type:Nt,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new It(r,a,{type:Nt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Em;this.highPassUniforms=Bs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ht({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new We(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Bs.clone(Or.uniforms),this.blendMaterial=new ht({uniforms:this.copyUniforms,vertexShader:Or.vertexShader,fragmentShader:Or.fragmentShader,premultipliedAlpha:!0,blending:Rn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ge,this._oldClearAlpha=1,this._basic=new sn,this._fsQuad=new Br(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new We(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new ht({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new We(.5,.5)},direction:{value:new We(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};kr.BlurDirectionX=new We(1,0);kr.BlurDirectionY=new We(0,1);function Tm(){let t=new Uint8Array(1769472),n=o=>{let l=new Float32Array(o*o*o),c=1234+o;for(let h=0;h<l.length;h++)c=Math.imul(c,1664525)+1013904223>>>0,l[h]=c/4294967296;return l},s=[16,32,64].map(o=>{let l=n(o),c=new Int32Array(96),h=new Int32Array(96),f=new Float32Array(96);for(let u=0;u<96;u++){let p=u/96*o,g=Math.floor(p),m=p-g;c[u]=g%o,h[u]=(g+1)%o,f[u]=m*m*(3-2*m)}return(u,p,g)=>{let m=c[u],d=h[u],x=c[p]*o,y=h[p]*o,_=c[g]*o*o,v=h[g]*o*o,S=f[u],w=f[p],b=f[g],M=(A,R,N)=>A+(R-A)*N;return M(M(M(l[m+x+_],l[d+x+_],S),M(l[m+y+_],l[d+y+_],S),w),M(M(l[m+x+v],l[d+x+v],S),M(l[m+y+v],l[d+y+v],S),w),b)}}),r=0;for(let o=0;o<96;o++)for(let l=0;l<96;l++)for(let c=0;c<96;c++){let h=s[0](c,l,o);t[r++]=255*(h*.5+s[1](c,l,o)*.28+s[2](c,l,o)*.18+.02),t[r++]=255*h}let a=new os(t,96,96,96);return a.format=vi,a.wrapS=a.wrapT=a.wrapR=gr,a.magFilter=Ct,a.minFilter=On,a.generateMipmaps=!0,a.unpackAlignment=1,a.needsUpdate=!0,a}var ys=`
uniform sampler3D tN3;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float fbm(vec3 p){return texture(tN3,p/16.).r;}
float vn(vec3 p){return texture(tN3,p/16.).g;}`,Gt={min:[-60,0,-60],size:[160,14,120],cell:1};var Oc="uniform sampler3D tVC,tVD;",Am=i=>`{
  vec3 vq=(vWP+normalize(vWN)*.4-vec3(${Gt.min.map(e=>e.toFixed(1)).join()}))/vec3(${Gt.size.map(e=>e.toFixed(1)).join()});
  if(all(greaterThan(vq.xz,vec2(0.)))&&all(lessThan(vq.xz,vec2(1.)))){
    vec3 vc=texture(tVC,vq).rgb*(1.-smoothstep(.85,1.1,vq.y)),vd=texture(tVD,vq).xyz*2.-1.,wn=normalize(vWN);
    reflectedLight.directDiffuse+=diffuseColor.rgb*vc*RECIPROCAL_PI*max(dot(wn,vd)*.85+.15,0.);
    ${i?"vec3 hv=normalize(normalize(cameraPosition-vWP)+normalize(vd+.0001));float gl=1.-roughnessFactor;reflectedLight.directSpecular+=vc*pow(max(dot(wn,hv),0.),mix(6.,90.,gl))*gl*gl*.22;":""}
  }}`;var f2=new qe,d2=new Qe,p2=new H,m2=new H,g2=new H,x2=new qt,v2=new gn,Rm=new Map,_2=i=>{if(typeof i!="string")return new ge(i);let e=Rm.get(i);return e||Rm.set(i,e=new ge(i)),e},Cm=i=>{let e=i.index?i.toNonIndexed():i;return e.computeVertexNormals(),e},$n=i=>i.index?i.toNonIndexed():i,y2={box:$n(new ii(1,1,1).translate(0,.5,0)),cyl:$n(new An(.5,.5,1,14).translate(0,.5,0)),cyl6:$n(new An(.5,.5,1,6).translate(0,.5,0)),taper:$n(new An(.36,.5,1,6).translate(0,.5,0)),cone:$n(new Ca(.5,1,7).translate(0,.5,0)),ball:$n(new Fi(.5,2)),ball1:$n(new Fi(.5,1)),ball0:$n(new Fi(.54,0)),taper4:$n(new An(.4,.54,1,4,1,!0).translate(0,.5,0)),rock:Cm(new Fi(.5,1)),ring:$n(new Rr(.5,.07,8,28).rotateX(Math.PI/2)),ringthin:$n(new Rr(.5,.014,6,64).rotateX(Math.PI/2)),puff:(()=>{let i=new Fi(.5,4),e=i.attributes.position,t=new H;for(let a=0;a<e.count;a++){t.fromBufferAttribute(e,a);let o=t.clone().normalize(),l=Math.sin(o.x*7+1)*Math.sin(o.y*6+2)*Math.sin(o.z*7)+.5*Math.sin(o.x*13)*Math.sin(o.y*14+1)*Math.sin(o.z*12+2);t.multiplyScalar(1+l*.2),e.setXYZ(a,t.x,t.y,t.z)}i.computeVertexNormals();let n=i.attributes.normal,s=new Map,r=a=>[e.getX(a),e.getY(a),e.getZ(a)].map(o=>o.toFixed(4)).join();for(let a=0;a<e.count;a++){let o=s.get(r(a))??new H;o.x+=n.getX(a),o.y+=n.getY(a),o.z+=n.getZ(a),s.set(r(a),o)}for(let a=0;a<e.count;a++){let o=s.get(r(a)).clone().normalize();n.setXYZ(a,o.x,o.y,o.z)}return $n(i)})(),hull:(()=>{let i=new ii(1,1,1).translate(0,.5,0),e=i.attributes.position;for(let t=0;t<e.count;t++)e.getY(t)>.5&&(e.setX(t,e.getX(t)*.78),e.setZ(t,e.getZ(t)*.8));return Cm(i)})()},kn=class{constructor(e={}){this.swap=e,this.parts={},this.stack=[new qe]}get top(){return this.stack[this.stack.length-1]}push(e=0,t=0,n=0,s=0,r=0,a=0,o=1){let l=new qe().compose(new H(e,t,n),new qt().setFromEuler(new gn(r,s,a,"YXZ")),new H(o,o,o));return this.stack.push(this.top.clone().multiply(l)),this}pop(){return this.stack.pop(),this}add(e,t,n,s,r,a,o,l,c,h=0,f=0,u=0){let p=this.parts[e]??={p:[],n:[],c:[]},g=f2.compose(p2.set(s,r,a),x2.setFromEuler(v2.set(f,h,u,"YXZ")),m2.set(o,l,c)).premultiply(this.top),m=y2[this.swap[t]??t],d=d2.getNormalMatrix(g),x=m.attributes.position.array,y=m.attributes.normal.array,_=g2,{r:v,g:S,b:w}=_2(n),{p:b,n:M,c:A}=p;for(let R=0;R<x.length;R+=3)_.set(x[R],x[R+1],x[R+2]).applyMatrix4(g),b.push(_.x,_.y,_.z),_.set(y[R],y[R+1],y[R+2]).applyMatrix3(d).normalize(),M.push(_.x,_.y,_.z),A.push(v,S,w);return this}box(e,t,n,s,r,a,o,l,c,h,f){return this.add(e,"box",t,n,s,r,a,o,l,c,h,f)}bar(e,t,n,s,r,a="cyl6"){let o=new H(...n),l=new H(...s).sub(o),c=l.length(),h=new gn().setFromQuaternion(new qt().setFromUnitVectors(new H(0,1,0),l.normalize()),"YXZ");return this.add(e,a,t,...n,r*2,c,r*2,h.y,h.x,h.z)}geometry(e){let t=this.parts[e];if(!t)return null;let n=new Et;return n.setAttribute("position",new ct(t.p,3)),n.setAttribute("normal",new ct(t.n,3)),n.setAttribute("color",new ct(t.c,3)),n}};function Ut(i){let e=i>>>0,t=()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+t()*(s-n),t.pick=n=>n[Math.floor(t()*n.length)],t}var Hs=Tm(),Hr={};function Lm(i,{color:e="",rough:t="",emit:n=""}){return i.onBeforeCompile=s=>{s.uniforms.tN3={value:Hs},Object.assign(s.uniforms,Hr),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+Oc+ys).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Am(i.isMeshStandardMaterial))},i.customProgramCacheKey=()=>e+t+n,i}var Pn=(i,e)=>Lm(new Oi({vertexColors:!0,...i}),e),Nm=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,Pm=i=>Nm+`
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
  }`,Im=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,Dm="roughnessFactor*=.55+.6*fbm(vWP*1.3);",O3={wall:Pn({roughness:.92},{color:Nm}),facade:Pn({roughness:.9},{color:Pm(.15),emit:"totalEmissiveRadiance+=fEm;"}),facadeDark:Pn({roughness:.9},{color:Pm(0),emit:"totalEmissiveRadiance+=fEm;"}),ground:Pn({roughness:.62},{color:"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));",rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));"}),metal:Pn({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:Dm}),soft:Pn({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:Dm}),leaf:Pn({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"}),tower:Pn({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"}),cloth:Pn({roughness:.7,side:Tt},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"}),glass:Pn({roughness:.12,metalness:.3},{}),flesh:Pn({roughness:.38},{color:"float n=fbm(vWP*1.6);diffuseColor.rgb*=mix(.35,1.45,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.03,.03),smoothstep(.55,.7,fbm(vWP*2.7+9.))*.6);"}),water:Pn({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)));"}),uMetal:Pn({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:Im(".26")}),uSoft:Pn({roughness:.75},{color:"diffuseColor.rgb*=mix(.7,1.15,fbm(vWP*3.));",emit:Im(".13")}),horde:Lm(new ls({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"}),glow:new sn({vertexColors:!0,color:new ge(1.7,1.7,1.7)}),ring:new sn({vertexColors:!0,color:new ge(.9,.9,.9)}),eyes:new sn({color:new ge(3,3,3)})};var B3=Ut(42),b2=i=>{let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=Ut(i);for(let s=0;s<46;s++){let r=n()*6.28,a=Math.pow(n(),.7)*34,o=64+Math.cos(r)*a,l=64+Math.sin(r)*a,c=n.range(9,27),h=t.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,"rgba(255,255,255,.16)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(0,0,128,128)}return new Ui(e)},z3=[1,2,3,4].map(b2),k3=["#fff0c0","#ffc05a","#ff7a22","#c23a10"].map(i=>new ge(i).multiplyScalar(1.6));var Um={orange:"#ff7a1a",cyan:"#19c3e6",lime:"#a6e22e",pink:"#ff4f9a"},Vr={A:{name:"\u96E8\u591C\u5199\u5B9E",outer:!0,team:Um,pal:{walls:["#8d8375","#7a5546","#6f7674","#8a7a62","#5f666b","#75695f"],trim:"#a39a8b",shutter:"#3f5650",roof:"#4b4a49",concrete:"#77756f",asphalt:"#2c2e31",patch:"#1f2124",lane:"#b9b4a4",side:"#5d5d5b",curb:"#7c7a74",paving:"#6a655e",joint:"#3b3936",glass:"#10161c",lit:["#ffb765","#ffd092","#ff9a4a"],neon:["#ff5a3c","#39d5ff","#ffcf6b"],sign:["#ff5a3c","#ff5a3c","#ffd9a8","#ff5a3c","#ff5a3c"],lamp:"#ffb060",litRate:.13,metal:"#6d7274",dark:"#1d1f21",tank:"#5a4a3c",solar:"#1a2740",rust:"#6b3a22",awning:["#7d2f28","#2f5a5c","#8a6a2c"],white:"#b8b2a6",tyre:"#141416",tail:"#7a1510",cars:["#7b2a22","#8b8c8a","#2d4a5c","#a08a4c","#3b3d3f"],bus:"#a8792c",wood:"#5a4431",trunk:"#3a2d22",leaf:["#2f3d27","#3a4a2c","#28351f"],sand:["#8d7f63","#7c7058","#978a70"],crate:"#6d5a3a",barrier:["#8b8982","#b5562a"],rubble:["#8d8375","#6f6a62","#7a5546","#55524d"],water:"#1b2a30",vehicle:"#6b705f",vehicleDark:"#26292a",head:"#fff2d8",sensor:"#7dffb0",uniform:"#59604f",uniformDark:"#3a3f37",skinHuman:"#a87f63",skinDead:["#8f9a86","#a3a392","#7d8a7c","#98907f"],hair:"#5a5450",shirts:["#6b3d38","#48586a","#8b8574","#4b5a45","#7a6a4a","#38383e","#9a9488","#5d4660"],trousers:["#2b3140","#3a352f","#24262a","#4b463c"],eyes:"#ffd27a",boss:["#6d4a48","#7c5650","#5a3f42"],bossDark:"#1c1012",bone:"#b9ab8e",sac:"#ffb03a"}},B:{name:"\u684C\u9762\u6C99\u76D8",outer:!1,team:Um,pal:{walls:["#ead9b5","#d98a66","#a9c0a4","#efc77e","#8fb3bd","#e3b2a0"],trim:"#f6efdf",shutter:"#3f8a80",roof:"#b9a48a",concrete:"#c9c0b0",asphalt:"#6b6a6c",patch:"#5e5d60",lane:"#f3e6b8",side:"#cfc3ae",curb:"#e6dcc9",paving:"#dcc6a0",joint:"#bda680",glass:"#4f7f93",lit:["#ffdf8f","#ffe9b0"],neon:["#e8503a","#2f9fb8","#f2b632"],sign:["#e8503a","#fff3da","#e8503a","#fff3da","#e8503a"],lamp:"#fff1c4",litRate:.05,metal:"#b7bdbd",dark:"#3d3a3b",tank:"#c0683c",solar:"#34507a",rust:"#a4552d",awning:["#d9432f","#2d8f8a","#e8a22c"],white:"#fbf6ea",tyre:"#38363a",tail:"#d23a2a",cars:["#d2412f","#f1ead9","#3c8fb0","#f0b93a","#6da86a"],bus:"#f2b22e",wood:"#a87646",trunk:"#8a5f3b",leaf:["#7fa64a","#94b956","#6a9440"],sand:["#dcc592","#cdb582","#e6d2a4"],crate:"#c79a58",barrier:["#ece6d8","#e8643a"],rubble:["#ead9b5","#c9c0b0","#d98a66","#b9a48a"],water:"#5fb7c4",vehicle:"#8a9a6a",vehicleDark:"#4a5040",head:"#fff6d6",sensor:"#7dffb0",uniform:"#7f8f5c",uniformDark:"#5d6b45",skinHuman:"#e0a883",skinDead:["#a3b795","#b5c3a3","#93a988","#c0c6a8"],hair:"#7a6f66",shirts:["#c4554a","#5a7fa6","#e3d6b8","#7a9a62","#d9a24a","#5a5762","#b98aa8","#6fa8a4"],trousers:["#4a5a7a","#6a5a48","#4a484e","#8a7a5c"],eyes:"#fff7d0",boss:["#a65a5c","#b96d68","#8f4c55"],bossDark:"#4a2028",bone:"#f3e4bd",sac:"#ffc23c"}},C:{name:"\u58A8\u7EBF\u6F2B\u753B",outer:!0,team:{orange:"#ff8a00",cyan:"#00c2e0",lime:"#b4e600",pink:"#ff3f8e"},pal:{walls:["#efe0c2","#d9694a","#6fa39c","#e9b44c","#3f6f78","#c9b79a"],trim:"#fbf1da",shutter:"#2f5a5c",roof:"#d6c4a0",concrete:"#d8cab0",asphalt:"#b7a78c",patch:"#a59579",lane:"#fff6df",side:"#e2d3b4",curb:"#fbf1da",paving:"#e9d9b8",joint:"#b9a582",glass:"#22304a",lit:["#ffd34d","#ffd34d"],neon:["#ff3b2f","#ffd34d","#ff3b2f"],sign:["#ff3b2f","#fff6df","#ff3b2f","#fff6df","#ff3b2f"],lamp:"#ffd34d",litRate:.1,metal:"#cfd2c4",dark:"#232338",tank:"#d9694a",solar:"#2c3f66",rust:"#d9694a",awning:["#ff3b2f","#2f7f86","#e9b44c"],white:"#fff6df",tyre:"#1b1b2c",tail:"#ff3b2f",cars:["#ff5a3c","#fff6df","#3f8f9c","#e9b44c","#8a8a9c"],bus:"#ffc233",wood:"#b07a4a",trunk:"#6a4632",leaf:["#5f8a5a","#76a066","#4a7450"],sand:["#e9d9a8","#dcc88f","#f3e6bd"],crate:"#d29a4a",barrier:["#fff6df","#ff5a3c"],rubble:["#efe0c2","#d8cab0","#d9694a","#c9b79a"],water:"#5fb3b8",vehicle:"#7f9a78",vehicleDark:"#2b3344",head:"#fff6df",sensor:"#00ffc8",uniform:"#8aa57c",uniformDark:"#4c6656",skinHuman:"#f0b48c",skinDead:["#c6e3a8","#d3e8b4","#b4d79a"],hair:"#4a4a66",shirts:["#8f7fc0","#6f8fc4","#b86f9a","#7f86b8","#c98a7a","#6c6a9c","#8fb0c4"],trousers:["#4a4a78","#565690","#3f4a70"],eyes:"#fffbe0",boss:["#a8325a","#c03f62","#8a2a52"],bossDark:"#2a0f26",bone:"#fff0c4",sac:"#ffd000"}}};var M2=i=>{try{return localStorage.getItem(i)}catch{return null}},$e=(()=>{if(typeof document>"u"||!document.getElementById("start"))return!1;let i=new URLSearchParams(location.search).get("time");return(i==="day"||i==="night"?i:M2("ls.time"))==="day"})(),Hn=new H(-.7,.574,.424).normalize(),W3=[-Hn.x/Hn.y,-Hn.z/Hn.y],In={bg:"#a99474",haze:"#a99474",sky:"#a4b6da",soil:"#94775a",hemi:1.42,sun:"#ffdcb0",sunK:5.3,ex:.9,fogK:.0015,sat:.9,won:{haze:"#dcb67c",sun:"#ffc582",sunK:6.6,ex:1,fogK:.001,sat:1.06},lost:{haze:"#85694a",sunK:1,hemi:.95,ex:.97,fogK:.0028}},ot={...Vr.A.pal,walls:["#d3bf9c","#c2a072","#b98a55","#a8694a","#cbb89a","#bf9c7c"],plaster:["#d9cdb6","#cbb48e","#bd9a68","#a8694a","#c7a58b","#d6c8ac","#9fa08c","#b4845c","#b9836a","#cfc0a2"],trim:"#cbbb9d",roof:"#b7a381",roofs:["#b5a384","#c6b698","#9c9284","#a87f5f","#8c867d","#b89a72","#a5967f","#7f766c"],concrete:"#a39782",shutter:"#2f7268",asphalt:"#6f675d",lane:"#efe6cf",side:"#b7a585",curb:"#c9bb9e",paving:"#c0ab88",metal:"#9a9b92",dark:"#3a352f",tank:"#46606c",tanks:["#d9d2c0","#2b2d2d","#3f6679","#c9c0aa","#8a4b33"],solar:"#22314a",rust:"#7a4426",neon:["#a8402c","#2f6f78","#c08a34"],sign:["#a8402c"],lamp:"#cfc6b0",awning:["#b23b2c","#2f648c","#3f7a4c"],white:"#e8dec8",cars:["#d6cbb4","#8e3527","#4d7078","#b08a45","#77766c","#c9bda4"],trunk:"#7d6244",leaf:["#4f6b34","#5d773a","#456030"],wood:"#8a6840",crate:"#a27a48",sand:["#c0a677","#b39a6d","#cbb287"],barrier:["#b8ab94","#b5562a"],water:"#7f9d90",cloth:["#b23b2c","#2f648c","#c9963a","#e8dec8","#3f7a4c","#8d4f6a","#d08a5a"]};var Vu=(i,e,t)=>{let n=new rn(new Uint8Array([i,e,t,255]),1,1);return n.needsUpdate=!0,n},_n={tDust:{value:Vu(0,0,0)},tGround:{value:Vu(0,0,0)},tStain:{value:Vu(0,0,0)},tSh:{value:null},uShM:{value:new qe},uShK:{value:0},uHaze:{value:new ge(In.haze)},uPall:{value:new ge(.128,.081,.044)},uDBox:{value:new vt(-264,-264,1/528,1/528)}},Gu=800,co=`uniform vec4 uBeam;uniform vec2 uBeamK,uTw;
float ray(vec2 d,vec2 q){float al=dot(d,q);if(al<=0.)return 0.;float ac=(q.x*d.y-q.y*d.x)/(4.+al*.155);return exp(-2.2*ac*ac)*smoothstep(8.,46.,al)*(1.-smoothstep(150.,262.,al));}
float beamAt(vec2 p){vec2 q=p-uTw;return uBeamK.x*ray(uBeam.xy,q)+uBeamK.y*ray(uBeam.zw,q);}`,Fm=`${co}
uniform sampler2D tDyn,tDynD,tDust;uniform vec4 uDB,uDBox;uniform float uClk,uShK;uniform mat4 uShM;uniform sampler2DShadow tSh;uniform vec3 uHaze,uPall;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,Om=`
  vec2 dzW=texture(tN3,vec3(vWP.xz*.0047+uClk*vec2(.0016,-.001),uClk*.003)).rg-.5;
  float dz=texture(tDust,(vWP.xz+dzW*vec2(34.,22.)-uDBox.xy)*uDBox.zw).r,dh=dz*exp(-max(vWP.y-16.,0.)*.045); // dh: tall things (the lighthouse) rise out of it into the sun
`,Bm="diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15)))*vec3(1.05,.9,.72),dh*.72);",zm=i=>`{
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
  }}`,km=i=>`{
  float b=texture(tN3,vec3(vWP.xz*.0031+uClk*vec2(.0042,-.0026),uClk*.004)).r;
  float k=dz*${[".66",".40",".27"][+i]}*(.45+.95*smoothstep(.36,.62,b))*exp(-max(vWP.y-3.,0.)*.018);
  outgoingLight=mix(outgoingLight,uPall*(.55+.95*b),min(k,.86));
  outgoingLight=mix(outgoingLight,uHaze,smoothstep(14.,190.,outside(vWP.xz))*.86);}`,S2=`vec3 tl(vec2 p,float s,float o){return vec3(p.x*s,dot(p,vec2(.371,.233))*s+o,p.y*s);}
`,w2=`{vec4 bl=texture(tStain,(P-uDBox.xy)*uDBox.zw);if(bl.r+bl.a>.012){float q=fbm(tl(P,1.9,3.)),e=fbm(tl(P,.52,9.)),pool=smoothstep(.36,.60,bl.a+(q-.5)*.62),old=smoothstep(.06,.62,bl.r+(e-.5)*.55)*(.42+.58*smoothstep(.36,.60,q))*smoothstep(.02,.10,bl.r);
  vec3 dry=mix(vec3(.150,.052,.032),vec3(.105,.026,.017),pool),wet=vec3(.135,.012,.010);diffuseColor.rgb=mix(diffuseColor.rgb,mix(dry,wet,bl.g*pool)*(.65+.7*q),max(pool*.90,old*.76));}}`,E2=`vec2 P=vWP.xz;float n=fbm(tl(P,.5,0.)),m=fbm(tl(P,.085,7.)),big=vn(tl(P,.021,3.)),fine=vn(tl(P,5.5,1.));vec4 gm=texture(tGround,P/${Gu.toFixed(1)}+.5);float ao=smoothstep(.02,.55,gm.r);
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
  diffuseColor.rgb*=1.-.52*ao;${w2}`,Hm=`float side=step(.5,1.-abs(normalize(vWN).y));float n=fbm(vWP*.83),m=fbm(vWP*.17+3.);
  if(side>.5){
    float st=fbm(vec3(vWP.x*2.3,vWP.y*.13,vWP.z*2.3));diffuseColor.rgb*=mix(.80,1.14,n)*mix(.86,1.12,m)*(smoothstep(.22,.55,st)*.30+.72);
    float ft=1.-smoothstep(0.,2.6,vWP.y+(n-.5)*2.4);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.60,.50,.40),ft*.8);
    float pf=fbm(vWP*.41+11.)+.05*fbm(vWP*2.7);float pl=smoothstep(.695,.705,pf),rim=smoothstep(.675,.695,pf)*(1.-pl);
    vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.4,vWP.y*5.5);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);float br=step(bf.x,.45)*step(bf.y,.40);
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.25*rim),vec3(.30,.185,.120)*(.65+.6*h31(vec3(floor(bu),1.)))*(.55+.45*br),pl);
  }`,T2=Hm+`else{
    vec2 P=vWP.xz;float a=fbm(tl(P,.36,2.)),b=fbm(tl(P,.11,9.)),c=vn(tl(P,3.6,4.));
    diffuseColor.rgb*=mix(.66,1.20,a)*(.86+.24*c);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.34,.23),smoothstep(.50,.66,b)*.45);
    vec2 g=P/2.45,cc=floor(g),ff=abs(fract(g)-.5),w=fwidth(g);diffuseColor.rgb*=.90+.17*h31(vec3(cc,7.));diffuseColor.rgb*=1.-.30*max(smoothstep(.478-w.x,.49,ff.x),smoothstep(.478-w.y,.49,ff.y))*smoothstep(.36,.6,a)*(1.-smoothstep(.12,.4,max(w.x,w.y)));
    diffuseColor.rgb*=1.-.42*smoothstep(.56,.70,fbm(tl(P,.27,41.)));
  }`,A2=Hm+`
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
  }`,R2="float up=smoothstep(.35,.9,normalize(vWN).y);",Vm={wall:{color:T2},facade:{color:A2},ground:{color:E2},metal:{color:R2+"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.72,1.18,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.085,.035),smoothstep(.60,.72,fbm(vWP*2.6+4.))*.65);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.35,.22),up*smoothstep(.40,.66,fbm(vWP*.7+9.))*.42);",rough:"roughnessFactor*=.8+.5*fbm(vWP*1.3);"},soft:{color:"diffuseColor.rgb*=mix(.70,1.22,fbm(vWP*3.));"},leaf:{color:"diffuseColor.rgb*=mix(.55,1.35,fbm(vWP*2.4));"},tower:{color:"diffuseColor.rgb*=mix(.80,1.08,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));float tp=smoothstep(.61,.63,fbm(vWP*.8+4.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),tp*.6);"},cloth:{color:"float cn=fbm(vWP*2.1);diffuseColor.rgb*=mix(.74,1.16,cn);if(dz>.3&&fbm(vWP*1.25+4.)>.86-dz*.34)discard;"},glass:{},water:{color:"diffuseColor.rgb*=.7+.6*fbm(vWP*vec3(.35,1.,1.1)+vec3(uClk*.05,0.,uClk*.02));"},uMetal:{color:"diffuseColor.rgb*=mix(.8,1.12,fbm(vWP*2.2));"},horde:{color:"diffuseColor.rgb*=mix(.62,1.2,fbm(vWP*4.))*mix(.42,1.,smoothstep(0.,1.4,vWP.y));"},glow:{emit:"totalEmissiveRadiance+=diffuseColor.rgb*(vWP.y>30.?1.2:.05);"}},Gm=`
uniform sampler2D tGround,tStain;
`+S2;var Gi=$e?{time:"day",sprayColor:[.56,.44,.29],dustColor:[.56,.44,.29],smokeColor:[.13,.11,.095]}:{time:"night",sprayColor:[.3,.36,.44],dustColor:[.1,.085,.07],smokeColor:[.03,.034,.042]},ho=(i,e,t)=>{let n=new rn(new Uint8Array([i,e,t,255]),1,1);return n.needsUpdate=!0,n},Wr=64;var qu=27,fo=37,Xm=38,Xu=39,Ym=new Uint8Array(Wr*4).fill(127),Yu=new rn(Ym,Wr,1);Yu.needsUpdate=!0;var dt={uClk:{value:0},tCirc:{value:Yu},tLamp:{value:ho(127,127,0)},uLB:{value:new vt(0,0,1,1)},uDay:{value:0},uBeam:{value:new vt(0,1,0,-1)},uBeamK:{value:new We(0,0)},uTw:{value:new We(2,0)},tDyn:{value:ho(0,0,0)},tDynD:{value:ho(0,0,0)},uDB:{value:new vt(0,0,1,1)},uXr:{value:new vt(0,0,50,0)},tWalk:{value:ho(0,0,0)},tBlood:{value:ho(0,0,0)}},C2=`${co}
uniform sampler2D tLamp,tDyn,tDynD,tBlood;uniform vec4 uLB,uDB;uniform float uDay,uClk;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,P2=(i,e)=>`{
  vec3 wn=normalize(vWN);vec2 pw=texture(tLamp,(vWP.xz-uLB.xy)*uLB.zw).rg*2.;float amb=mix(mix(${e?".34,1.":".62,1.55"},min(pw.g,1.)),1.,uDay);
  amb*=1.-.68*smoothstep(0.,45.,outside(vWP.xz))*(1.-uDay);
  reflectedLight.directDiffuse*=amb;reflectedLight.indirectDiffuse*=amb;reflectedLight.directSpecular*=amb;
  vec3 eye=normalize(cameraPosition-vWP);
  vec3 vq=(vWP+wn*.4-vec3(${Gt.min.map(t=>t.toFixed(1)).join()}))/vec3(${Gt.size.map(t=>t.toFixed(1)).join()});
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
  if(uBeamK.x+uBeamK.y>.001){
    vec2 bq=vWP.xz-uTw;float bk=beamAt(vWP.xz);if(bk>.001)reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.5,.45,.35)*bk*max(dot(wn,normalize(vec3(-bq.x,38.-vWP.y,-bq.y)))*.8+.2,0.);
  }}`,Zu=`
uniform vec4 uXr;uniform sampler2D tWalk;`,Wu=(i="1.6",e="uXr.z")=>`if(uXr.w>0.&&vWP.y>${i}){vec3 xr=vWP-cameraPosition;vec2 xg=vWP.xz+xr.xz*((.8-vWP.y)/xr.y);float xm=distance(vWP.xz,uTw)<11.?15.:${e},xk=texture2D(tWalk,xg/640.+.5).r*(1.-smoothstep(xm*.72,xm,distance(xg,uXr.xy)))*uXr.w;
  float xn=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(xk>.46+xn*.03)discard;}`,$u={true:Wu(),high:Wu("9."),near:Wu("1.6","12.")};function Zm(i){let e=new ii(1,1,1).translate(.5,.5,.5),t=new an;t.index=e.index,t.setAttribute("position",e.attributes.position),t.instanceCount=i.length,t.setAttribute("at",new xn(new Float32Array(i.flatMap(s=>[s.x0,s.z0,s.x1-s.x0,s.z1-s.z0])),4)),t.setAttribute("high",new xn(new Float32Array(i.map(s=>s.h)),1));let n=new ft(t,new ht({transparent:!0,depthWrite:!1,uniforms:{uXr:dt.uXr,tWalk:dt.tWalk},vertexShader:"attribute vec4 at;attribute float high;varying vec3 vWP;void main(){vWP=vec3(at.x+position.x*at.z,position.y*high,at.y+position.z*at.w);gl_Position=projectionMatrix*viewMatrix*vec4(vWP,1.);}",fragmentShader:`varying vec3 vWP;uniform vec4 uXr;uniform sampler2D tWalk;void main(){if(uXr.w<=0.||vWP.y<1.6)discard;vec3 xr=vWP-cameraPosition;vec2 xg=vWP.xz+xr.xz*((.8-vWP.y)/xr.y);float xk=texture2D(tWalk,xg/640.+.5).r*(1.-smoothstep(uXr.z*.72,uXr.z,distance(xg,uXr.xy)))*uXr.w;
      float a=smoothstep(.45,.51,xk)*mix(${$e?".34,.14":".46,.20"},smoothstep(.55,1.,xk));if(a<.01)discard;gl_FragColor=vec4(${$e?"vec3(.075,.056,.040)":"vec3(.0045,.0075,.013)"},a);}`}));return n.frustumCulled=!1,n.layers.set(1),n.renderOrder=2,n.name="ghosts",n}var zc=`
attribute float aZ;uniform sampler2D tCirc;varying float vPow;`,kc=`
vPow=texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.;`;function Ku(i,{color:e="",rough:t="",emit:n=""},{xray:s=!1,power:r=!1,dusk:a=!0,thin:o=!1}={}){return $e?D2(i,{color:e,rough:t,emit:n},{xray:s,thin:o}):(i.onBeforeCompile=l=>{l.uniforms.tN3={value:Hs},Object.assign(l.uniforms,Hr,dt),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?zc:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`+(r?kc:"")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?"varying float vPow;":"")+Oc+C2+ys+(s?Zu:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?$u[s]:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <opaque_fragment>",(a?`outgoingLight=mix(outgoingLight,vec3(.0035,.0062,.011),smoothstep(35.,165.,outside(vWP.xz))*.96*(1.-uDay));
`:"")+"#include <opaque_fragment>").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+P2(i.isMeshStandardMaterial,!a))},i.customProgramCacheKey=()=>"game"+e+t+n+s+r+a,i)}var I2=/tGround|tl\(/;function D2(i,{color:e,rough:t,emit:n},{xray:s,thin:r}){return i.onBeforeCompile=a=>{a.uniforms.tN3={value:Hs},Object.assign(a.uniforms,dt,_n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+Fm+ys+(I2.test(e)?Gm:"")+(s?Zu:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?$u[s]:"")+Om).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+Bm+n).replace("#include <opaque_fragment>",km(r)+`
#include <opaque_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+zm(r===2?"1.45":"1."))},i.customProgramCacheKey=()=>"day"+e+t+n+s+r,i}var uo={xray:!0},Bc={xray:"high"},Ht=(i,e,t)=>Ku(new Oi({vertexColors:!0,...i}),e,t),$m=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,L2=i=>$m+`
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
  }`,N2=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,Wm="roughnessFactor*=.55+.6*fbm(vWP*1.3);",U2=(i,e)=>{let t=new sn({vertexColors:!0});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,dt),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`+zc).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`+kc),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying float vPow;uniform vec2 uTw;`+Zu).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+$u.high).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=max(vPow*${i.toFixed(2)},.03);`)},t.customProgramCacheKey=()=>"gameglow"+i,t},F2="vec4 bl=texture(tBlood,(vWP.xz-uLB.xy)*uLB.zw);float bk=0.;",O2=`if(bl.r+bl.a>.012){vec2 bp=vWP.xz;float q=fbm(vec3(bp.x*1.9,dot(bp,vec2(.70,.44))+3.,bp.y*1.9))*.62+fbm(vec3(bp.x*6.1,dot(bp,vec2(2.26,1.42)),bp.y*6.1))*.38,e=fbm(vec3(bp.x*.52,dot(bp,vec2(.19,.12))+9.,bp.y*.52));
  float s=bl.a+(q-.5)*1.05,pool=smoothstep(.30,.62,s),deep=smoothstep(.52,1.02,s),old=smoothstep(.04,.62,bl.r+(e-.5)*.55)*(.30+.70*smoothstep(.36,.62,q))*smoothstep(.02,.10,bl.r);
  vec3 film=diffuseColor.rgb*vec3(.52,.058,.052)+vec3(.010,.0,.0);bk=max(pool,old*.82);diffuseColor.rgb=mix(diffuseColor.rgb,mix(film,vec3(.050,.0032,.0036),max(deep*.92,old*.45)),bk);}`,B2=()=>({wall:Ht({roughness:.92},{color:$m},uo),facade:Ht({roughness:.9},{color:L2(.15),emit:"totalEmissiveRadiance+=fEm*vPow;"},{xray:!0,power:!0}),ground:Ht({roughness:.62},{color:F2+"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));"+O2,rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));roughnessFactor=mix(roughnessFactor,mix(.42,.20,bl.g),bk);"}),metal:Ht({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:Wm},Bc),soft:Ht({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:Wm}),leaf:Ht({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"},{xray:"near"}),tower:Ht({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=vPow*diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"},{xray:!0,power:!0}),cloth:Ht({roughness:.7,side:Tt},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"},uo),glass:Ht({roughness:.12,metalness:.3},{}),water:Ht({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4)+vec3(uClk*.12,0.,uClk*.05));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)+vec3(0.,uClk*.5,uClk*.16)));"}),uMetal:Ht({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:N2(".26")}),horde:Ku(new ls({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"},{dusk:!1}),glow:U2(1.7),eyes:new sn({color:new ge(3,3,3)})}),qm={side:Tt},Vn=Vm,z2=()=>({wall:Ht({roughness:.95},Vn.wall,uo),facade:Ht({roughness:.92},Vn.facade,uo),ground:Ht({roughness:.97},Vn.ground),metal:Ht({roughness:.6,metalness:.15},Vn.metal,Bc),soft:Ht({roughness:.88},Vn.soft),leaf:Ht({roughness:.75,...qm},Vn.leaf,{xray:"near"}),tower:Ht({roughness:.85},Vn.tower,uo),cloth:Ht({roughness:.85,...qm},Vn.cloth,Bc),glass:Ht({roughness:.18,metalness:.3},Vn.glass),water:Ht({roughness:.3,metalness:.1},Vn.water),uMetal:Ht({roughness:.55,metalness:.1},Vn.uMetal,{thin:2}),horde:Ku(new ls({vertexColors:!0}),Vn.horde,{thin:1}),glow:Ht({roughness:.6},Vn.glow,Bc),eyes:new sn({color:"#000000"})}),yn=$e?z2():B2();function Km(i,e){let t=Gt.cell,[n,s,r]=Gt.size.map(C=>Math.round(C/t)),[a,o,l]=Gt.min,c=new Uint16Array(n*s*r*4),h=new Uint8Array(n*s*r*4),f=new Float32Array(n*s*r*7),u=br.toHalfFloat,p=(C,G,D)=>{let B=Math.min(1,Math.max(0,(D-C)/(G-C)));return B*B*(3-2*B)},g=(C,G)=>Math.max(0,Math.floor((C-G)/t)),m=(C,G,D)=>Math.min(D-1,Math.floor((C-G)/t)),d=4,x=new Uint8Array(n*r*d).fill(255),y=new Float32Array(n*r*d),_=new ge,v=new H;for(let C of i){_.set(C.c);let G=_.r*C.k,D=_.g*C.k,B=_.b*C.k,Y=!!C.to,q=Math.cos(C.ang??0),ce=Math.cos((C.ang??0)*(1-(C.pen??0)));Y&&v.set(...C.to).sub(new H(...C.p)).normalize();let P=Math.min(C.r,Math.sqrt(C.k/.02));for(let F=g(C.p[2]-P,l);F<=m(C.p[2]+P,l,r);F++)for(let V=g(C.p[0]-P,a);V<=m(C.p[0]+P,a,n);V++){let se=0;for(let he=g(C.p[1]-P,o);he<=m(C.p[1]+P,o,s);he++){let U=C.p[0]-(a+(V+.5)*t),ae=C.p[1]-(o+(he+.5)*t),z=C.p[2]-(l+(F+.5)*t),ie=U*U+ae*ae+z*z;if(ie>P*P)continue;let ee=Math.sqrt(ie)||1,de=Math.pow(1-Math.pow(ee/C.r,4),2)/Math.max(ie,2)-.02/C.k;if(Y&&(de*=p(q,ce,-(U*v.x+ae*v.y+z*v.z)/ee)),de<=0)continue;let Se=(F*s*n+he*n+V)*7,Me=de*C.k;f[Se]+=G*de,f[Se+1]+=D*de,f[Se+2]+=B*de,f[Se+3]+=U/ee*Me,f[Se+4]+=ae/ee*Me,f[Se+5]+=z/ee*Me,f[Se+6]+=Me,he<3&&(se+=Me)}if(se>0){let he=(F*n+V)*d,U=-1,ae=0;for(let z=0;z<d;z++){if(x[he+z]===C.circ||x[he+z]===255){U=z;break}y[he+z]<y[he+ae]&&(ae=z)}if(U<0){if(y[he+ae]>se)continue;U=ae,y[he+U]=0}x[he+U]=C.circ,y[he+U]+=se}}}for(let C=0,G=0;C<c.length;C+=4,G+=7){let D=f[G+6]||1;for(let B=0;B<3;B++)c[C+B]=u(f[G+B]),h[C+B]=127.5+127.5*f[G+3+B]/D;c[C+3]=u(1)}let S=(C,G)=>{let D=new os(C,n,s,r);return D.type=G,D.format=En,D.minFilter=D.magFilter=Ct,D.needsUpdate=!0,D};Object.assign(Hr,{tVC:{value:S(c,Nt)},tVD:{value:S(h,hn)}});let w=new Uint8Array(n*r*5),b=[[0,0],[3,0],[-3,0],[0,3],[0,-3]];for(let C=0;C<r;C++)for(let G=0;G<n;G++)b.forEach(([D,B],Y)=>{w[(C*n+G)*5+Y]=e(a+(G+.5)*t+D,l+(C+.5)*t+B)});let M=new Uint8Array(n*r*4),A=new rn(M,n,r);A.minFilter=A.magFilter=Ct,dt.tLamp.value=A,dt.uLB.value.set(a,l,1/Gt.size[0],1/Gt.size[2]);let R=new Float32Array(Wr).fill(1);R[Xu]=0;let N=!0;return{power:R,set(C,G){Math.abs(R[C]-G)>.004&&(R[C]=G,N=!0)},flush(){if(N){N=!1;for(let C=0;C<Wr;C++)Ym[C*4]=Math.min(255,R[C]*127.5);Yu.needsUpdate=!0;for(let C=0,G=n*r;C<G;C++){let D=0,B=0;for(let q=C*d,ce=q+d;q<ce&&x[q]!==255;q++)D+=y[q],B+=y[q]*R[x[q]];let Y=0;for(let q=C*5,ce=q+5;q<ce;q++){let P=w[q];Y+=P===255?.7:R[P]<1?R[P]:1}M[C*4]=D>0?Math.min(255,B/D*127.5):127,M[C*4+1]=Y*25.5}A.needsUpdate=!0}}}}var Gr=(i,e,t,n)=>i.setAttribute(e,new xn(new Float32Array(t),n));function Jm(i){let e=new An(.12,5,7.3,24,1,!0).translate(0,-3.65,0),t=new an;t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("normal",e.attributes.normal),Gr(t,"ip",i.flatMap(s=>s.p),3),Gr(t,"aZ",i.map(s=>s.circ),1),t.instanceCount=i.length;let n=new ft(t,new ht({transparent:!0,depthWrite:!1,blending:Rn,side:Tt,uniforms:{tCirc:dt.tCirc,c:{value:new ge("#ff9d45").multiplyScalar(.13)}},vertexShader:"attribute vec3 ip;varying float t;varying vec3 n,v;"+zc+"void main(){"+kc+"t=-position.y/7.3;vec4 q=viewMatrix*vec4(position+ip,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*q;}",fragmentShader:"varying float t,vPow;varying vec3 n,v;uniform vec3 c;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*vPow*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.3)*smoothstep(0.,.03,t),1.);}"}));return n.frustumCulled=!1,n.layers.set(1),n}function jm(i){let e=new an;e.setAttribute("position",new ct([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),e.setIndex([0,2,1,0,3,2]),Gr(e,"ip",i.flatMap(n=>n.p),3),Gr(e,"ic",i.flatMap(n=>new ge(n.c).multiplyScalar(n.k).toArray()),3),Gr(e,"is",i.flatMap(n=>[n.w,n.l]),2),Gr(e,"aZ",i.map(n=>n.circ),1),e.instanceCount=i.length;let t=new ft(e,new ht({transparent:!0,depthWrite:!1,side:Tt,blending:Rn,uniforms:{tN3:{value:Hs},tCirc:dt.tCirc,uT:dt.uClk},vertexShader:"attribute vec3 ip,ic;attribute vec2 is;varying vec2 q;varying vec3 c,w;"+zc+"void main(){"+kc+"vec2 C=cameraPosition.xz,P=mix(C,ip.xz,cameraPosition.y/(cameraPosition.y+ip.y)),d=normalize(P-C),s=vec2(-d.y,d.x);P+=s*position.x*is.x+d*position.z*is.y;q=position.xz;c=ic*vPow;w=vec3(P.x,.035,P.y);gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec2 q;varying vec3 c,w;uniform float uT;${ys}
      void main(){float pud=1.-smoothstep(.36,.6,fbm(w*vec3(.33,1.,.33)+20.));float wob=(vn(w*4.+vec3(0.,uT*1.4,0.))-.5)*.5;float f=exp(-pow(abs(q.x+wob)*2.2,2.))*pow(max(1.-abs(q.y),0.),1.6);gl_FragColor=vec4(c*f*mix(.25,1.,pud)*(.6+.8*vn(w*6.)),1.);}`}));return t.frustumCulled=!1,t.layers.set(1),t}function Qm(i,e,t,n,s,r){i.box("wall",e.roof,0,r,0,n-.3,.1,s-.3);for(let o of[-1,1])i.box("wall",e.trim,0,r,o*(s/2-.15),n+.2,.85,.34),i.box("wall",e.trim,o*(n/2-.15),r,0,.34,.85,s+.2);let a=2+Math.floor(n*s/60);for(let o=0;o<a;o++){let l=t.range(-n/2+1.8,n/2-1.8),c=t.range(-s/2+1.8,s/2-1.8),h=t();if(h<.3){i.add("metal","cyl",t.pick([e.tank,e.metal]),l,r+.7,c,1.9,1.9,1.9),i.add("metal","cone",e.dark,l,r+2.6,c,2.1,.6,2.1);for(let[f,u]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])i.box("metal",e.dark,l+f,r,c+u,.12,.8,.12)}else if(h<.6)i.box("metal",e.metal,l,r+.1,c,1.7,1,1.2,t()*.3),i.add("metal","cyl",e.dark,l,r+1.1,c,.9,.08,.9);else if(h<.75)i.box("wall",e.walls[1],l,r,c,2.8,2.5,2.6),i.box("wall",e.trim,l,r+2.5,c,3.1,.16,2.9),i.box("metal",e.dark,l,r,c+1.32,.9,1.9,.06);else if(h<.88)i.box("metal",e.solar,l,r+.5,c,2.6,.08,1.5,0,.45);else{i.box("metal",e.dark,l,r,c,.08,3.4,.08);for(let f=0;f<4;f++)i.box("metal",e.dark,l,r+1.8+f*.4,c,1.3-f*.2,.04,.04)}}}function Hc(i,e,t,n,s,r,a){i.push(t,0,n,s),i.add("metal","cyl6",e.dark,0,0,0,.5,.5,.5),i.add("metal","cyl6",e.dark,0,0,0,.17,7.2,.17),i.bar("metal",e.dark,[0,7.1,0],[0,7.5,2.1],.07),i.box("metal",e.dark,0,7.42,2.3,.42,.16,1),i.box(r?"glow":"glass",r?e.lamp:e.glass,0,7.34,2.3,.32,.09,.8),i.pop(),r&&a.push([t+Math.sin(s)*2.3,7.3,n+Math.cos(s)*2.3])}function po(i,e,t,n,s,r){i.add("soft","taper",e.trunk,n,0,s,.5*r,2.6*r,.5*r);for(let a=0;a<9;a++){let o=t()*6.28,l=t.range(0,1.2)*r;i.add("leaf","rock",t.pick(e.leaf),n+Math.cos(o)*l,(2.7+t()*1.9)*r,s+Math.sin(o)*l,t.range(1.3,2.1)*r,t.range(1.1,1.6)*r,t.range(1.3,2.1)*r,t()*3)}}var jc={};fg(jc,{SQUAD:()=>Gs,TEAM:()=>bs,anvil:()=>fb,barricade:()=>_o,boss:()=>_b,brute:()=>gb,owl:()=>mb,rain:()=>db,relay:()=>yo,respawnMark:()=>bo,spitter:()=>xb,tickModels:()=>mf,wick:()=>pb});var k2={role:{name:"\u804C\u8D23\u8272\uFF08\u8C01\u4E5F\u4E0D\u8BB8\u632A\u7528\uFF0C\u89C1 ls-art-style\uFF09",of:{me:["#ff7a1a","\u81EA\u5DF1"],mate:["#19c3e6","\u540C\u5173\u53E3\u7684\u961F\u53CB"],other:["#d9dde0","\u5176\u4ED6\u961F\u53CB"],acid:["#6cff10","\u55B7\u5410\u8005\u7684\u5149\u3002\u5168\u6E38\u620F\u53EA\u6709\u5B83\u662F\u7EFF\u7684"],acidCore:["#78ff12","\u55B7\u5410\u8005\u56CA\u4F53\u91CC\u9762\u7684\u5149"],furnace:["#ff5a14","Boss \u80F8\u53E3\u7684\u7089\u706B"]}},light:{name:"\u706F\u548C\u706B",of:{headlight:["#ffe2b0","\u8F66\u706F\u3001\u63A2\u7167\u706F\u706F\u9762"],lantern:["#ff9836","\u706F\u82AF\u80CC\u4E0A\u7684\u63D0\u706F"],tailRed:["#ff2a16","\u5C3E\u706F"],warnAmber:["#ffa11f","\u8B66\u793A\u706F"],searchlight:["#fff0d0","\u6E38\u96BC\u673A\u8179\u63A2\u7167\u706F"],navRed:["#ff2414","\u5DE6\u7FFC\u5C16\u822A\u706F"],navWhite:["#eaf2ff","\u53F3\u7FFC\u5C16\u822A\u706F"],flood:["#e4eeff","\u8DEF\u969C\u6CDB\u5149\u706F"],relayLit:["#ff8f24","\u914D\u7535\u7BB1\uFF1A\u4EAE\u7740"],relayOut:["#ff2a14","\u914D\u7535\u7BB1\uFF1A\u65AD\u7535"],markAmber:["#ffc070","\u91CD\u751F\u70B9\u7684\u5149\u5708"],beacon:["#fff2d0","\u706F\u5854\u706F\u5BA4"],mastRed:["#ff3020","\u9AD8\u697C\u9876\u7684\u822A\u7A7A\u969C\u788D\u706F"]}},vehicle:{name:"\u8F66\u4F53\u548C\u88C5\u5907",of:{hullOlive:["#4c5446","\u8F66\u4F53\u4E3B\u8272"],hullOliveDark:["#3c433a","\u8F66\u4F53\u6697\u4E00\u6863\u7684\u9762\u3001\u519B\u670D"],hullDeep:["#262b28","\u8F66\u4F53\u6700\u6697\u5904\u3001\u88E4\u5B50"],gunmetal:["#2b3033","\u67AA\u70AE\u3001\u652F\u67B6"],steel:["#596063","\u88F8\u94A2\u3001\u5C65\u5E26"],pitch:["#0d0f10","\u5B54\u6D1E\u3001\u683C\u6805\u5E95"],rubber:["#121314","\u8F6E\u80CE\u3001\u5C65\u5E26\u80F6\u9762"],canvas:["#5b5342","\u5E06\u5E03\u3001\u80CC\u5305"],glassDark:["#0c1419","\u8F66\u7A97"],humanSkin:["#a07a60","\u58EB\u5175\u7684\u8138"],rotorBlur:["#5c6b78","\u65CB\u7FFC\u865A\u5F71"],helmetPale:["#8a9180","\u6B65\u5175\u5934\u76D4\uFF1A\u6BD4\u519B\u670D\u4EAE\uFF0C\u4ECE\u4E0A\u9762\u5148\u770B\u5230\u5934"],gunPale:["#a8b0b2","\u6B65\u5175\u67AA\u7BA1\uFF1A\u591C\u91CC\u4E5F\u770B\u5F97\u51FA\u4E00\u6761\u7EBF"],gunGrey:["#737b7e","\u6B65\u5175\u67AA\u8EAB"],brass:["#8a6a34","\u5F39\u94FE"]}},foe:{name:"\u654C\u4EBA",of:{bruteSkin:["#a19e93","\u5DE8\u6C49\uFF1A\u76AE\u80A4"],bruteCloth:["#2c3038","\u5DE8\u6C49\uFF1A\u7834\u88E4\u5B50"],bruteFist:["#6f5a54","\u5DE8\u6C49\uFF1A\u62F3\u5934"],bruteBack:["#6f6964","\u5DE8\u6C49\uFF1A\u80CC\u810A"],bruteEye:["#ff9a3c","\u5DE8\u6C49\uFF1A\u773C"],bruteTooth:["#b5a88c","\u5DE8\u6C49\uFF1A\u7360\u7259"],maw:["#140b0c","\u5634\u91CC"],spitSkin:["#6e5f62","\u55B7\u5410\u8005\uFF1A\u76AE\u80A4"],spitSac:["#2f3018","\u55B7\u5410\u8005\uFF1A\u56CA\u58C1"],spitClaw:["#3a3032","\u55B7\u5410\u8005\uFF1A\u722A\u548C\u811A"],spitEye:["#ffb45a","\u55B7\u5410\u8005\uFF1A\u773C"],bossHide:["#18171a","Boss\uFF1A\u76AE"],bossHideTop:["#232225","Boss\uFF1A\u671D\u4E0A\u7684\u76AE\uFF0C\u4EAE\u4E00\u6863"],bossRib:["#17100f","Boss\uFF1A\u80F8\u53E3\u7684\u808B\u6761"],bossTooth:["#6d6152","Boss\uFF1A\u7259"],bossPole:["#5a6267","Boss\uFF1A\u80CC\u4E0A\u7684\u706F\u6746"],bossPoleRust:["#6a5040","Boss\uFF1A\u9508\u4E86\u7684\u706F\u6746"],bossLampHead:["#4b5358","Boss\uFF1A\u706D\u4E86\u7684\u706F\u5934"],bossCable:["#101214","Boss\uFF1A\u65AD\u7535\u7EBF"],bossSlab:["#34353a","Boss\uFF1A\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u9762"],bossSlabPale:["#4b4a48","Boss\uFF1A\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u7F18\u77F3"],bossLane:["#8f8c80","Boss\uFF1A\u8DEF\u9762\u788E\u5757\u4E0A\u6B8B\u7559\u7684\u8F66\u9053\u7EBF"]}},prop:{name:"\u8DEF\u969C\u3001\u914D\u7535\u7BB1\u3001\u8857\u4E0A\u7269\u4EF6",of:{sandA:["#6a5f49","\u6C99\u888B\u4E00"],sandB:["#5b5140","\u6C99\u888B\u4E8C"],sandC:["#72664e","\u6C99\u888B\u4E09"],jersey:["#6e6e69","\u6C34\u6CE5\u9694\u79BB\u58A9"],hazard:["#a34a20","\u9694\u79BB\u58A9\u6A59\u6761"],hazardPale:["#8d8a80","\u9694\u79BB\u58A9\u767D\u6761"],wreckDark:["#30353a","\u5E9F\u8F66\u4E0B\u534A"],wreck:["#4d5a62","\u5E9F\u8F66\u8F66\u8EAB"],wreckRust:["#5a3322","\u5E9F\u8F66\u5F15\u64CE\u76D6\u9508"],wreckTail:["#4a1410","\u5E9F\u8F66\u706D\u4E86\u7684\u5C3E\u706F"],crossRust:["#54483f","\u94A2\u67B6\u62D2\u9A6C"],wire:["#8b9498","\u94C1\u4E1D\u7F51"],drumRust:["#5a3a2a","\u6CB9\u6876"],drumRustLight:["#6b4530","\u6CB9\u6876\u4EAE\u4E00\u6863"],drumLid:["#2a2422","\u6CB9\u6876\u76D6"],mastFoot:["#5c5b57","\u706F\u67B6\u5E95\u5EA7"],debrisA:["#5f5e5a","\u788E\u5757\u4E00"],debrisB:["#4a4844","\u788E\u5757\u4E8C"],debrisC:["#3a3431","\u788E\u5757\u4E09"],boxGrey:["#5d6260","\u914D\u7535\u7BB1\u7BB1\u4F53"],boxGreyDark:["#4a4f4e","\u914D\u7535\u7BB1\u6697\u9762"],boxPlinth:["#66645f","\u914D\u7535\u7BB1\u5E95\u5EA7"],boxDoor:["#6b706d","\u914D\u7535\u7BB1\u95E8"],boxSign:["#a5742a","\u914D\u7535\u7BB1\u8B66\u793A\u724C"],crateRed:["#7a3326","\u96C6\u88C5\u7BB1\u7EA2"],crateTeal:["#2f5a66","\u96C6\u88C5\u7BB1\u9752"],crateOchre:["#8a6a2c","\u96C6\u88C5\u7BB1\u9EC4"],crateGrey:["#54585a","\u96C6\u88C5\u7BB1\u7070"],fenceA:["#5a6468","\u94C1\u76AE\u56F4\u680F\u4E00"],fenceB:["#4b5357","\u94C1\u76AE\u56F4\u680F\u4E8C"],fenceC:["#6a5a48","\u94C1\u76AE\u56F4\u680F\u4E09"],fenceD:["#54606a","\u94C1\u76AE\u56F4\u680F\u56DB"],carGlass:["#10161c","\u505C\u7740\u7684\u8F66\uFF1A\u8F66\u7A97"],carUnder:["#1d1f21","\u505C\u7740\u7684\u8F66\uFF1A\u5E95\u76D8"],carTyre:["#141416","\u505C\u7740\u7684\u8F66\uFF1A\u8F6E\u80CE"],carLamp:["#b8b2a6","\u505C\u7740\u7684\u8F66\uFF1A\u706D\u4E86\u7684\u524D\u706F"],carTail:["#7a1510","\u505C\u7740\u7684\u8F66\uFF1A\u5C3E\u706F"],white:["#ffffff","\u7559\u7ED9\u5B9E\u4F8B\u989C\u8272\u7684\u767D"]}},landmark:{name:"\u5730\u6807",of:{towerRed:["#a34632","\u706F\u5854\u7EA2\u6761\u3001\u5854\u9876"],towerPale:["#b9b2a2","\u706F\u5854\u767D\u6761"],towerHouse:["#8a8170","\u706F\u5854\u4E0B\u7684\u77F3\u5C4B"],hospitalNight:["#9a978c","\u533B\u9662\u5916\u5899\uFF08\u591C\uFF09"],hospitalDay:["#d9d0bc","\u533B\u9662\u5916\u5899\uFF08\u663C\uFF09"]}},roof:{name:"\u8857\u533A\u5916\u7684\u5C4B\u9876\uFF08\u591C\uFF09",of:{roofFarA:["#1c2024",""],roofFarB:["#23262a",""],roofFarC:["#171b1f",""],roofFarD:["#282725",""]}},ui:{name:"\u754C\u9762\uFF08\u5199\u8FDB\u9875\u9762\u7684 CSS \u53D8\u91CF\uFF09",of:{uiAmber:["#ffb25a","\u754C\u9762\u4E3B\u8272\uFF0C\u5B88\u4F4F\u7684"],uiCyan:["#39cdea","\u961F\u53CB"],uiMe:["#ff8a2e","\u81EA\u5DF1"],uiRed:["#ff5a48","\u5371\u9669"],uiInk:["#eef2f5","\u6B63\u6587"],uiDim:["#aab6c2","\u6B21\u8981\u6587\u5B57"]}}},H2=Object.fromEntries(Object.values(k2).flatMap(i=>Object.entries(i.of).map(([e,[t]])=>[e,t]))),le=new Proxy(H2,{get(i,e){if(typeof e=="string"&&!(e in i)&&e!=="then"&&e!=="toJSON")throw new Error(`\u989C\u8272\u8868\u91CC\u6CA1\u6709\u300C${e}\u300D`);return i[e]}}),bs={me:le.me,mate:le.mate,other:le.other};function e0(i,e={}){let t={};for(let[n,s]of Object.entries(i?.params??{}))t[n]="color"in s?le[e[n]??s.color]:e[n]??s.v;return t}var et=(i,e,t)=>new H(i,e,t),mo=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),go=(i,e,t)=>i+(e-i)*t,V2={metal:[.42,.3,.15,0],paint:[.5,.12,.17,0],dark:[.5,.3,.1,0],rubber:[.72,0,.07,0],cloth:[.8,0,.15,0],glass:[.1,.4,.05,0],conc:[.85,0,.05,0],glow:[1,0,0,1.9],glowS:[1,0,0,1],eye:[1,0,2.6,0],hide:[.5,0,.05,0],bone:[.6,0,.08,0]},G2=i=>i.reduce((e,[t,n],s)=>{let[r,a]=i[(s+1)%i.length];return e+t*a-r*n},0)/2;function t0(i,e){if(!e)return i;let t=i.length,n=Math.sign(G2(i)),s=i.map(([r,a],o)=>{let[l,c]=i[(o+1)%t],h=Math.hypot(l-r,c-a),f=-(c-a)/h*n,u=(l-r)/h*n;return[f,u,f*r+u*a+e]});return i.map((r,a)=>{let[o,l,c]=s[(a+t-1)%t],[h,f,u]=s[a],p=o*f-l*h;return Math.abs(p)<1e-6?[i[a][0]+h*e,i[a][1]+f*e]:[(c*f-l*u)/p,(o*u-c*h)/p]})}var Vs=(i,e,t)=>{let n=Math.sqrt(i);return([s,r])=>n===1?[s,r]:[e+(s-e)*n,t+(r-t)*n]},Zt=(i,e,t,n,s=0)=>s?[[i+s,t],[e-s,t],[e,t+s],[e,n-s],[e-s,n],[i+s,n],[i,n-s],[i,t+s]]:[[i,t],[e,t],[e,n],[i,n]];function W2(i,e,t){let n=i.map(()=>new Float64Array(10)),s=i.map(()=>new Set),r=et(),a=et(),o=et();e.forEach((u,p)=>{r.subVectors(i[u[1]],i[u[0]]),a.subVectors(i[u[2]],i[u[0]]),o.crossVectors(r,a);let g=o.length()||1e-9;o.divideScalar(g);let m=-o.dot(i[u[0]]),d=[o.x*o.x,o.x*o.y,o.x*o.z,o.x*m,o.y*o.y,o.y*o.z,o.y*m,o.z*o.z,o.z*m,m*m];for(let x of u){s[x].add(p);for(let y=0;y<10;y++)n[x][y]+=d[y]*g}});let l=e.length,c=(u,p)=>u[0]*p.x*p.x+2*u[1]*p.x*p.y+2*u[2]*p.x*p.z+2*u[3]*p.x+u[4]*p.y*p.y+2*u[5]*p.y*p.z+2*u[6]*p.y+u[7]*p.z*p.z+2*u[8]*p.z+u[9],h=(u,p,g)=>{for(let m of s[u]){let d=e[m];if(d.includes(p))continue;let[x,y,_]=d.map(M=>i[M]),[v,S,w]=d.map(M=>M===u?g:i[M]);o.crossVectors(r.subVectors(y,x),a.subVectors(_,x));let b=et().crossVectors(r.subVectors(S,v),a.subVectors(w,v));if(o.dot(b)<.25*o.length()*b.length()||b.length()<1e-7)return!0}return!1},f=u=>{let p=new Set;for(let g of s[u])for(let m of e[g])m!==u&&p.add(m);return p};for(let u=0;l>t&&u<60;u++){let p=[],g=new Set,m=new Set,d=0;e.forEach(y=>{if(y)for(let _=0;_<3;_++){let v=Math.min(y[_],y[(_+1)%3]),S=Math.max(y[_],y[(_+1)%3]),w=v*1e6+S;if(g.has(w))continue;g.add(w);let b=n[v].map((R,N)=>R+n[S][N]),M=i[v].distanceToSquared(i[S]),A=null;for(let R of[i[v].clone().lerp(i[S],.5),i[v].clone(),i[S].clone()]){let N=c(b,R)+M*M*.002;(!A||N<A[0])&&(A=[N,v,S,R])}p.push(A)}}),p.sort((y,_)=>y[0]-_[0]);let x=Math.max(20,p.length*.12);for(let[,y,_,v]of p){if(l<=t||d>x)break;if(m.has(y)||m.has(_))continue;let S=f(y),w=f(_),b=0;for(let M of S)w.has(M)&&b++;if(!(b!==2||h(y,_,v)||h(_,y,v))){i[y]=v;for(let M=0;M<10;M++)n[y][M]+=n[_][M];for(let M of s[_]){let A=e[M];if(A.includes(y)){for(let R of A)s[R]?.delete(M);e[M]=null,l--}else A[A.indexOf(_)]=y,s[y].add(M)}s[_]=new Set;for(let M of S)m.add(M);for(let M of w)m.add(M);m.add(y),d++}}if(!d)break}return e.filter(Boolean)}var Vt=class extends kn{constructor(){super(),this.bones=[{name:"root",parent:-1,at:et(0,0,0)}],this.cur=0,this.a={p:[],n:[],c:[],s:[],i:[],w:[]},this.f={p:[],n:[],c:[],k:[],i:[],w:[]}}bone(e,t,n,s,r){return this.bones.push({name:e,parent:this.idx(t),at:et(n,s,r).applyMatrix4(this.top)}),this.cur=this.bones.length-1,this}idx(e){let t=this.bones.findIndex(n=>n.name===e);if(t<0)throw new Error("no part "+e);return t}on(e){return this.cur=this.idx(e),this}vert(e,t,n,s,r,a){let o=this.a;o.p.push(e.x,e.y,e.z),o.n.push(t.x,t.y,t.z),o.c.push(n.r,n.g,n.b),o.s.push(...s),o.i.push(...r??[this.cur,0,0,0]),o.w.push(...a??[1,0,0,0])}emit(e,t){let n=this.top,s=new Qe().getNormalMatrix(n),r=V2[e],a=new ge,o=et();for(let[l,c,h,f,u]of t){let p=[l,c,h].map(g=>g.clone().applyMatrix4(n));o.subVectors(p[1],p[0]).cross(et().subVectors(p[2],p[0])),!(o.lengthSq()<1e-12)&&(o.normalize(),a.set(f),p.forEach((g,m)=>this.vert(g,u?u[m].clone().applyMatrix3(s).normalize():o,a,r)))}return this}loft(e,t,n,s={}){let r=n.map(m=>m.map(d=>et(...d))),a=r[0].length,o=[],l=r.map(m=>m.reduce((d,x)=>d.add(x),et()).divideScalar(a)),c=m=>Array.isArray(t)?t[Math.min(m,t.length-1)]:t;for(let m=0;m+1<r.length;m++)for(let d=0;d<a;d++){let x=(d+1)%a,y=[r[m][d],r[m][x],r[m+1][x],r[m+1][d]],_=s.smooth?[[m,d],[m,x],[m+1,x],[m+1,d]].map(([S,w])=>r[S][w].clone().sub(l[S]).normalize()):null,v=c(m);o.push([y[0],y[1],y[2],v,_&&[_[0],_[1],_[2]]],[y[0],y[2],y[3],v,_&&[_[0],_[2],_[3]]])}let h=(m,d,x)=>{let y=r[m],_=et().subVectors(y[1],y[0]).normalize(),v=et();for(let b=0;b<a;b++)v.add(et().crossVectors(et().subVectors(y[b],l[m]),et().subVectors(y[(b+1)%a],l[m])));v.normalize();let S=et().crossVectors(v,_),w=y.map(b=>new We(b.clone().sub(l[m]).dot(_),b.clone().sub(l[m]).dot(S)));for(let[b,M,A]of La.triangulateShape(w,[]))o.push(x?[y[b],y[A],y[M],d]:[y[b],y[M],y[A],d])},f=o.length;h(r.length-1,s.cap||"#000",!1);let u=o.length;h(0,s.base||"#000",!0);let p=0;for(let[m,d,x]of o)p+=m.dot(et().crossVectors(d,x));if(p<0)for(let m of o)[m[1],m[2]]=[m[2],m[1]],m[4]&&([m[4][1],m[4][2]]=[m[4][2],m[4][1]]);let g=o.filter((m,d)=>d<f||(d<u?s.cap!==!1:!!s.base));for(let m=f;m<o.length;m++)m<u&&!s.cap&&(o[m][3]=c(99));return this.emit(e,g)}plan(e,t,n,s,r){return this.loft(e,t,s.map(([a,o,l=0])=>t0(n,o).map(([c,h])=>[c,a,h+l])),r)}side(e,t,n,s,r,a=0,o={}){let l=a?[[s,a],[s+a,0],[r-a,0],[r,a]]:[[s,0],[r,0]];return this.loft(e,t,l.map(([c,h])=>t0(n,h).map(([f,u])=>[c,u,f])),{base:Array.isArray(t)?t[0]:t,...o})}cbox(e,t,n,s,r,a,o,l,c=.05,h={}){return this.plan(e,t,Zt(n-a/2,n+a/2,r-l/2,r+l/2,h.cut),c?[[s,0],[s+o-c,0],[s+o,c]]:[[s,0],[s+o,0]],h)}lathe(e,t,n,s,r={}){let a=(l,c,h)=>{let f=(h+(r.off??0))/s*Math.PI*2;return et(Math.cos(f)*l,c,Math.sin(f)*l)},o=[];for(let l=0;l+1<n.length;l++){let[c,h]=n[l],[f,u]=n[l+1],p=Array.isArray(t)?t[Math.min(l,t.length-1)]:t,g=c-f,m=u-h;for(let d=0;d<s;d++){let x=a(c,h,d),y=a(c,h,d+1),_=a(f,u,d+1),v=a(f,u,d),S=a(m,g,d),w=a(m,g,d+1),b=r.flat?null:1;f>1e-4?o.push([x,_,y,p,b&&[S,w,w]],[x,v,_,p,b&&[S,S,w]]):o.push([x,v,y,p,b&&[S,S,w]]),c<1e-4&&o.splice(-2,2,[x,v,_,p,b&&[S,S,w]])}}return this.emit(e,o)}tube(e,t,n,s,r,a=r,o=6,l=!1,c){let h=et(...n),f=et(...s).sub(h),u=f.length(),p=new qt().setFromUnitVectors(et(0,1,0),f.normalize());return this.stack.push(this.top.clone().multiply(new qe().compose(h,p,et(1,1,1)))),this.lathe(e,c?[t,c]:t,l?[[r,0],[a,u],[0,u]]:[[r,0],[a,u]],o),this.pop()}sculpt(e,{cell:t,tris:n=1e9,k:s=.15,cut:r=[],ck:a=.1,lump:o=0,lumpF:l=3,paint:c,soft:h=.12}){let f=e.map(([z,ie,ee,de,Se,Me={}])=>({bone:this.idx(z),a:et(...ie),d:et(...ee).sub(et(...ie)),ra:de,rb:Se,k:Me.k??s,sq:Me.sq})),u=r.map(([z,ie,ee,de])=>({a:et(...z),d:et(...ie).sub(et(...z)),ra:ee,rb:de})),p=et(),g=(z,ie)=>{p.copy(ie).sub(z.a),z.sq&&(p.x/=z.sq[0],p.y/=z.sq[1],p.z/=z.sq[2]);let ee=z.d.lengthSq(),de=ee?mo(p.dot(z.d)/ee):0,Se=p.x-z.d.x*de,Me=p.y-z.d.y*de,Ue=p.z-z.d.z*de;return(Math.sqrt(Se*Se+Me*Me+Ue*Ue)-go(z.ra,z.rb,de))*(z.sq?Math.min(...z.sq):1)},m=(z,ie,ee)=>{let de=Math.max(ee-Math.abs(z-ie),0)/ee;return Math.min(z,ie)-de*de*ee*.25},d=z=>{let ie=1e9;for(let ee of u)ie=m(ie,g(ee,z),a);return ie},x=z=>{let ie=1e9;for(let ee of f)ie=m(ie,g(ee,z),ee.k);return o&&(ie+=o*Math.sin(z.x*l+1)*Math.sin(z.y*l*1.1+2)*Math.sin(z.z*l*.9)),u.length&&(ie=-m(-ie,d(z),a)),ie},y=et(1e9,1e9,1e9),_=et(-1e9,-1e9,-1e9);for(let z of f)for(let[ie,ee]of[[z.a,z.ra],[z.a.clone().add(z.sq?z.d.clone().multiply(et(...z.sq)):z.d),z.rb]]){let de=ee*Math.max(1,...z.sq??[1])+t*1.5;y.min(ie.clone().addScalar(-de)),_.max(ie.clone().addScalar(de))}let v=et().subVectors(_,y).divideScalar(t).ceil(),[S,w,b]=[v.x+1,v.y+1,v.z+1],M=new Float32Array(S*w*b),A=(z,ie,ee)=>(ee*w+ie)*S+z,R=et();for(let z=0;z<b;z++)for(let ie=0;ie<w;ie++)for(let ee=0;ee<S;ee++)M[A(ee,ie,z)]=x(R.set(y.x+ee*t,y.y+ie*t,y.z+z*t));let N=z=>{let ie=t*.3,ee=et();for(let de of["x","y","z"]){let Se=z[de];z[de]=Se+ie;let Me=x(z);z[de]=Se-ie,ee[de]=Me-x(z),z[de]=Se}return ee.normalize()},C=new Map,G=[],D=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],B=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],Y=(z,ie,ee)=>{let de=A(z,ie,ee);if(C.has(de))return C.get(de);let Se=et(),Me=0;for(let[Ue,Xe]of B){let Ie=D[Ue],rt=D[Xe],je=M[A(z+Ie[0],ie+Ie[1],ee+Ie[2])],Ke=M[A(z+rt[0],ie+rt[1],ee+rt[2])];if(je<0==Ke<0)continue;let Le=je/(je-Ke);Se.x+=go(Ie[0],rt[0],Le),Se.y+=go(Ie[1],rt[1],Le),Se.z+=go(Ie[2],rt[2],Le),Me++}return Se.divideScalar(Me),G.push(et(y.x+(z+Se.x)*t,y.y+(ie+Se.y)*t,y.z+(ee+Se.z)*t)),C.set(de,G.length-1),G.length-1},q=z=>{let ie=N(z);z.addScaledVector(ie,-mo(x(z),-t*.5,t*.5)),ie=N(z);let ee=0;for(let Le of[1,2.2,4])ee+=mo(1-x(R.copy(z).addScaledVector(ie,Le*t))/(Le*t))/Le;let de=mo(1-ee*.62,.12)*go(.45,1,mo(ie.y*.5+.62)),Se=new Map,Me=1e9,Ue=f.map(Le=>[Le.bone,g(Le,z)]);for(let[,Le]of Ue)Me=Math.min(Me,Le);for(let[Le,Ye]of Ue)Se.set(Le,Math.max(Se.get(Le)??0,Math.exp(-(Ye-Me)/h)));let Xe=[...Se].sort((Le,Ye)=>Ye[1]-Le[1]).slice(0,4),Ie=Xe.reduce((Le,Ye)=>Le+Ye[1],0);for(;Xe.length<4;)Xe.push([0,0]);let[rt,je]=c(z,ie,this.bones[Xe[0][0]].name,u.length?d(z):1e9),Ke=new ge(rt).multiplyScalar(je[3]>.5?1:de);return{P:z,N:ie,C:Ke,s:je,bi:Xe.map(Le=>Le[0]),bw:Xe.map(Le=>Le[1]/Ie)}},ce=this.top,P=new Qe().getNormalMatrix(ce),F=z=>{this.vert(z.P.clone().applyMatrix4(ce),z.N.clone().applyMatrix3(P).normalize(),z.C,z.s,z.bi,z.bw)},V=[],se=(z,ie,ee)=>V.push([z,ie,ee]),he=(z,ie,ee,de,Se)=>{z&&([ee,Se]=[Se,ee]);let Me=(Ue,Xe)=>G[Ue].distanceToSquared(G[Xe]);Me(ie,de)<Me(ee,Se)?(se(ie,ee,de),se(ie,de,Se)):(se(ie,ee,Se),se(ee,de,Se))};for(let z=1;z<b-1;z++)for(let ie=1;ie<w-1;ie++)for(let ee=1;ee<S-1;ee++){let de=M[A(ee,ie,z)]<0;M[A(ee+1,ie,z)]<0!==de&&he(!de,Y(ee,ie-1,z-1),Y(ee,ie,z-1),Y(ee,ie,z),Y(ee,ie-1,z)),M[A(ee,ie+1,z)]<0!==de&&he(de,Y(ee-1,ie,z-1),Y(ee,ie,z-1),Y(ee,ie,z),Y(ee-1,ie,z)),M[A(ee,ie,z+1)]<0!==de&&he(!de,Y(ee-1,ie-1,z),Y(ee,ie-1,z),Y(ee,ie,z),Y(ee-1,ie,z))}V=W2(G,V,n);let U=new Map,ae=z=>(U.has(z)||U.set(z,q(G[z].clone())),U.get(z));for(let z of V)for(let ie of z)F(ae(ie));return this.sculpted=this.a.p.length/3,this}fxTri(e,t,n,s,r){let a=this.top,o=Array.isArray(s)?{r:s[0],g:s[0],b:s[0]}:s;e.forEach((l,c)=>{let h=et(...l).applyMatrix4(a),f=this.f;f.p.push(h.x,h.y,h.z);let u=r?r[c]:[0,1,0];f.n.push(...u),f.c.push(o.r,o.g,o.b),f.k.push(...t[c],n),f.i.push(this.cur,0,0,0),f.w.push(1,0,0,0)})}decal(e,t,n,s,r,a,o,l){let c=e===0?[n]:new ge(t).multiplyScalar(n),h=[[-1,-1],[-1,1],[1,1],[1,-1]],f=u=>[s+h[u][0]*o,r,a+h[u][1]*l];for(let u of[[0,1,2],[0,2,3]])this.fxTri(u.map(f),u.map(p=>h[p]),e,c);return this}halo(e,t,n,s,r,a,o=0){let l=new ge(e).multiplyScalar(t),c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(()=>[n,s,r]),h.map(f=>c[f]),5+o*20,l,h.map(()=>[a,0,0]));return this}shadow(e,t,n,s,r=.62,a=.045){return this.decal(0,null,r,e,a,t,n,s)}pool(e,t,n,s,r,a,o=.06){return this.decal(1,e,t,n,o,s,r,a)}throwLight(e,t,n,s,r,a,o=.065){let l=new ge(e).multiplyScalar(t),c=[[-1,0],[-1,1],[1,1],[1,0]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(f=>[n+c[f][0]*r,o,s+c[f][1]*a]),h.map(f=>c[f]),3,l);return this}shaft(e,t,n,s,r,a,o=14){let l=et(...n),c=et(...s).sub(l),h=c.length(),f=new qt().setFromUnitVectors(et(0,0,1),c.normalize()),u=new ge(e).multiplyScalar(t),p=(m,d)=>{let x=m/o*Math.PI*2,y=d?a:r;return et(Math.cos(x)*y,Math.sin(x)*y,d*h).applyQuaternion(f).add(l).toArray()},g=m=>{let d=m/o*Math.PI*2;return et(Math.cos(d),Math.sin(d),0).applyQuaternion(f).toArray()};for(let m=0;m<o;m++)this.fxTri([p(m,0),p(m+1,0),p(m+1,1)],[[0,0],[0,0],[0,1]],2,u,[g(m),g(m+1),g(m+1)]),this.fxTri([p(m,0),p(m+1,1),p(m,1)],[[0,0],[0,1],[0,1]],2,u,[g(m),g(m+1),g(m)]);return this}scaled(e,t,n,s,r,a,o,l=0,c=0,h=0){return this.stack.push(this.top.clone().multiply(new qe().compose(et(e,t,n),new qt().setFromEuler(new gn(c,l,h,"YXZ")),et(s,r,a)))),o(this),this.pop()}occlude(e=.2,t=.75){let n=this.a.p,s=this.a.n,r=this.a.c,a=new Set,o=(g,m,d)=>Math.floor(g/e)*73856093^Math.floor(m/e)*19349663^Math.floor(d/e)*83492791,l=et(),c=et(),h=et();for(let g=0;g<n.length;g+=9){l.fromArray(n,g),c.fromArray(n,g+3).sub(l),h.fromArray(n,g+6).sub(l);let m=Math.min(60,Math.ceil(Math.max(c.length(),h.length(),c.distanceTo(h))/e*1.3)+1);for(let d=0;d<=m;d++)for(let x=0;x<=m-d;x++){let y=d/m,_=x/m;a.add(o(l.x+c.x*y+h.x*_,l.y+c.y*y+h.y*_,l.z+c.z*y+h.z*_))}}let f=Array.from({length:22},(g,m)=>{let d=1-(m+.5)/11,x=Math.sqrt(1-d*d),y=m*2.39996;return et(Math.cos(y)*x,d,Math.sin(y)*x)}),u=new Map,p=et();for(let g=this.sculpted?this.sculpted*3:0;g<n.length;g+=3){let m=[n[g],n[g+1],n[g+2],s[g],s[g+1],s[g+2]].map(x=>Math.round(x*50)).join(),d=u.get(m);if(d===void 0){p.fromArray(s,g),l.fromArray(n,g).addScaledVector(p,e*1.45);let x=0,y=0;for(let _ of f){let v=_.dot(p);if(!(v<.1)){y+=v;for(let S=0;S<5;S++){let w=e*1.2*S,b=l.y+_.y*w;if(b<0){x+=v*.5;break}if(a.has(o(l.x+_.x*w,b,l.z+_.z*w))){x+=v*(1-S*.16);break}}}}d=1-t*x/y,u.set(m,d)}this.a.s[g/3*4+3]<.01&&(r[g]*=d,r[g+1]*=d,r[g+2]*=d)}return this}done(e="hard",{rest:t={},at:n={}}={}){let s=new Et,r=(c,h,f)=>s.setAttribute(c,new ct(h,f)),a=this.a;r("position",a.p,3),r("normal",a.n,3),r("color",a.c,3),r("aS",a.s,4),s.setAttribute("skinIndex",new Mr(a.i,4)),r("skinWeight",a.w,4),s.computeBoundingSphere();let o=e==="hard"?this.bones.length:0;if(o){let c=s.attributes.skinIndex.array;for(let h=3;h<c.length;h+=4)c[h]=o;for(let h=3;h<this.f.i.length;h+=4)this.f.i[h]=o}let l=null;if(this.f.p.length){l=new Et;let c=this.f;for(let[h,f,u]of[["position",c.p,3],["normal",c.n,3],["color",c.c,3],["aF",c.k,3],["skinWeight",c.w,4]])l.setAttribute(h,new ct(f,u));l.setAttribute("skinIndex",new Mr(c.i,4)),l.computeBoundingSphere()}return{g:s,fg:l,mat:e,rest:t,at:n,par:o,bones:this.bones,inv:this.bones.map(c=>new qe().makeTranslation(-c.at.x,-c.at.y,-c.at.z)),tris:a.p.length/9,fxTris:this.f.p.length/9}}};var Gc={value:0},n0="vec4 par=vec4(0.,0.,1.,0.);if(skinIndex.w>.5){int pj=int(skinIndex.w+.5)*4,pw=textureSize(boneTexture,0).x;par=texelFetch(boneTexture,ivec2(pj%pw,pj/pw),0);}";function Vc(i,e,t,n){let s=new Oi({vertexColors:!0,roughness:1,metalness:1}),r={value:new ge(t)};return s.onBeforeCompile=(a,o)=>{i.onBeforeCompile(a,o),a.uniforms.uT=Gc,a.uniforms.uGlow=r,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS;varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;`).replace("vWP=(modelMatrix*wq).xyz;vWN=wn;","").replace("#include <skinning_vertex>",`#include <skinning_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*objectNormal;vOP=position;vS=aS;{`+n0+"vPar=par;}");let l=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;uniform float uT;uniform vec3 uGlow;`);for(let[c,h]of Object.entries(e))l=l.replace(new RegExp(`#include <${c}>[^#]*`),`#include <${c}>
${h}
`);a.fragmentShader=l},s.customProgramCacheKey=()=>n,s.userData.glow=r.value,s}var i0="float rimF=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);",q2={color_fragment:"float gA=vS.w*vPar.z;float nA=fbm(vOP*2.2+3.),nB=fbm(vOP*.7+7.);diffuseColor.rgb*=mix(1.,mix(.62,1.22,nA)*mix(.8,1.15,nB),step(gA,.01));float rainS=smoothstep(.45,.62,fbm(vec3(vOP.x*3.4,vOP.y*.35,vOP.z*3.4)))*(1.-abs(normalize(vWN).y));diffuseColor.rgb*=1.-.35*rainS;float chA=smoothstep(.1,.5,vPar.x*1.3-nA*.9+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.012,.011)*(.4+1.4*nA),chA);",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.6+.75*fbm(vOP*1.3)),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:i0+"if(gA>.01){totalEmissiveRadiance+=diffuseColor.rgb*gA;diffuseColor.rgb*=.1;}else totalEmissiveRadiance+=diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z*.8*(1.-.7*chA);if(vPar.y>.01)totalEmissiveRadiance+=vec3(1.1,.23,.03)*vPar.y*vPar.y*chA*(1.-smoothstep(0.,.013,abs(fbm(vOP*1.9+5.)-.5)))*smoothstep(.42,.62,fbm(vOP*1.1+vec3(0.,uT*.3,uT*.2)));if(vPar.w>.01)totalEmissiveRadiance+=vPar.w*(diffuseColor.rgb*2.2+vec3(1.,.82,.55)*(.12+.8*rimF));"},X2={color_fragment:"float nA=fbm(vOP*1.7),nB=fbm(vOP*5.);diffuseColor.rgb*=mix(.55,1.3,nA)*mix(.75,1.2,nB);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.045,.04),smoothstep(.54,.68,fbm(vOP*1.5+9.))*BLO);float gA=smoothstep(.42,.58,vS.w+(nB-.5)*.55);float vein=(1.-smoothstep(.0,.035,abs(fbm(vOP*2.1+5.)-.5)))*smoothstep(.06,.4,vS.w);",normal_fragment_maps:"if(vS.y<.01){vec3 q=vOP*BF,e=vec3(.12,0.,0.);float h0=fbm(q);vec3 gB=vec3(fbm(q+e.xyy),fbm(q+e.yxy),fbm(q+e.yyx))-h0;gB=(viewMatrix*vec4(gB,0.)).xyz;normal=normalize(normal-(gB-normal*dot(gB,normal))*BA*smoothstep(1.,.4,vS.w));}",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.55+.8*nB),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:i0+"float heat=fbm(vOP*HF+vec3(0.,-uT*.9,uT*.2));vec3 gl=mix(uGlow*.35,uGlow*1.15+vec3(.25)*uGlow.g,smoothstep(.3,.62,heat+(vS.w-.86)*COOL));float face=mix(1.,pow(clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.6)*1.1+.08,MEM);face*=mix(1.,.3+.7*smoothstep(.015,.09,abs(fbm(vOP*4.5+2.)-.5)),MEM);totalEmissiveRadiance+=gl*GAIN*face*max(gA,vein*.7)+(diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z)*(1.-gA);diffuseColor.rgb*=1.-.85*gA;"},Ju=(i,e,t,n="0.",s="1.3",r="0.",a=".45")=>Object.fromEntries(Object.entries(X2).map(([o,l])=>[o,l.replaceAll("GAIN",i).replaceAll("BF",e).replaceAll("BA",t).replaceAll("MEM",n).replaceAll("HF",s).replaceAll("BLO",r).replaceAll("COOL",a)])),ju={hard:Vc(yn.uMetal,q2,"#ffffff","kit-hard"),brute:Vc(yn.uMetal,Ju("0.","3.","3.","0.","1.3",".55"),"#000000","kit-flesh0"),spitter:Vc(yn.uMetal,Ju(".8","5.","2.","1.","4."),le.acidCore,"kit-flesh1"),boss:Vc(yn.uMetal,Ju("1.75","1.1","4.","0.",".8","0.","1.5"),le.furnace,"kit-flesh2")},Wc=new ht({transparent:!0,depthWrite:!1,side:Tt,blending:gi,blendSrc:ai,blendDst:zi,uniforms:{tN3:{value:Hs},uT:Gc},vertexShader:`attribute vec3 aF;varying vec3 vF,vC,vN,vV,vWP;
    #include <common>
    #include <skinning_pars_vertex>
    void main(){vec3 transformed=position,objectNormal=normal;
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    vWP=(modelMatrix*vec4(transformed,1.)).xyz;vec4 q=viewMatrix*vec4(vWP,1.);vF=aF;${n0}if(aF.z<1.5||(aF.z>2.5&&aF.z<3.5)||aF.z>5.6)q.xyz*=1.-.4/max(length(q.xyz),1.);
    if(aF.z>4.99&&aF.z<5.5){float sz=length(objectNormal);if(sz>.001)sz=max(sz,-q.z*(aF.z-5.)*.1/projectionMatrix[1][1]);q.xyz*=1.-.6/max(length(q.xyz),1.);q.xy+=aF.xy*sz;}vC=color;if(aF.z>.5)vC*=par.z;vN=normalMatrix*objectNormal;vV=-q.xyz;gl_Position=par.z<.04&&aF.z>.5?vec4(2.,2.,2.,1.):projectionMatrix*q;}`,vertexColors:!0,fragmentShader:`varying vec3 vF,vC,vN,vV,vWP;uniform float uT;${ys}
    void main(){vec2 q=vF.xy;float k=vF.z;
      if(k>6.5){float a=q.x*(k>7.5?smoothstep(22.,45.,distance(cameraPosition,vWP)):1.);gl_FragColor=vec4(vC*a,a);return;}                     // paint: covers instead of adding light (q.x = opacity), so it keeps its colour in daylight; 8 = only from playing distance, not in portraits
      if(k<.5){vec2 a=max(abs(q)-.45,0.)/.55;float s=max(1.-dot(a,a),0.);gl_FragColor=vec4(0.,0.,0.,s*s*vC.r);return;}
      float wetN=mix(.55,1.25,1.-smoothstep(.36,.6,fbm(vWP*vec3(.33,1.,.33)+20.)))*(.75+.5*vn(vWP*5.));
      if(k<1.5){float r=max(1.-dot(q,q),0.);gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;}
      if(k<2.5){float e=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;}
      if(k<3.5){float w=mix(.16,1.,q.y),r=q.x/w;float f=max(1.-r*r,0.);gl_FragColor=vec4(vC*f*f*smoothstep(0.,.14,q.y)*pow(max(1.-q.y,0.),1.5)*wetN,0.);return;}
      if(k<4.5){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x);float s=.5+.5*sin(a*5.+uT*21.);gl_FragColor=vec4(vC*(.5+.5*s)*smoothstep(.12,.7,r),(.10+.16*s)*smoothstep(.1,.3,r));return;}
      if(k<5.5){float r=length(q);if(r>1.)discard;gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;}
      gl_FragColor=vec4(vC*wetN,0.);}`});function li(i){let e=new mn,t={},n=i.bones.map(l=>{let c=new wr;return c.name=l.name,c.position.copy(l.at),l.parent>=0&&c.position.sub(i.bones[l.parent].at),t[l.name]=c,c});i.bones.forEach((l,c)=>(l.parent>=0?n[l.parent]:e).add(n[c]));for(let[l,c]of Object.entries(i.rest))t[l].rotation.set(...c,"YXZ");let s=new Er(i.par?[...n,null]:n,i.par?[...i.inv,new qe]:i.inv),r=new qe,a=(l,c)=>{let h=new wa(l,c);return h.bind(s,r),h.boundingSphere=l.boundingSphere.clone(),h.boundingSphere.radius*=1.35,e.add(h),h};if(i.par){let l=e.userData.par=new Float32Array([0,0,1,0]);s.update=function(){Er.prototype.update.call(this),this.boneMatrices.set(l,i.par*16)}}let o=a(i.g,ju[i.mat]);if(o.castShadow=o.receiveShadow=!0,i.fg){let l=a(i.fg,Wc);l.layers.set(1),l.renderOrder=2,e.userData.fx=l}return n.forEach(l=>{l.userData.p0=l.position.clone(),l.userData.r0=l.rotation.clone()}),Object.assign(e.userData,{parts:t,body:o,at:i.at,tris:i.tris,fxTris:i.fxTris}),e}var xo=[-1,1],qc=Math.PI;function Qu(i,{team:e}){let t=new Vt;t.shadow(0,0,3.1,4.3,.8),t.throwLight(i.lamp,i.lampThrow,-1.55,3.3,2.6,9),t.throwLight(i.lamp,i.lampThrow,1.55,3.3,2.6,9),t.pool(i.tail,i.tailPool,0,-4.1,2.6,1.3);for(let a of xo){t.side("rubber",le.rubber,[[-3.15,.5],[-2.8,.08],[2.45,.08],[3.25,.62],[3.3,.95],[2.95,1.2],[-3.05,1.2],[-3.3,.9]],Math.min(a*1.3,a*2.06),Math.max(a*1.3,a*2.06),.05);for(let o of[2.7,-2.68]){t.bone("link"+(o>0?"F":"R")+(a<0?"L":"R"),"root",a*1.68,.7,o);for(let l=0;l<7;l++)t.push(a*1.68,.7,o,0,l/7*qc*2).cbox("dark",i.steel,0,.53,0,.8,.13,.2,0).pop()}t.on("root")}t.bone("hull","root",0,.55,0);for(let a of xo)[[-2.42,1.5],[-.86,1.5],[.7,1.5],[2.22,1.42]].forEach(([o,l],c)=>{let h=a<0&&c===2;t.push(a*2.2,h?.5:.42,o,0,h?.05:0,a*(h?.2:.07)).plan("paint",c%2?i.hullDark:i.hull,Zt(-.05,.05,-l/2,l/2),[[0,0],[.8*i.skirt,0],[.86*i.skirt,.02]]).pop()}),t.plan("paint",i.hullDark,[[a*1.25,-2.95],[a*2.2,-2.95],[a*2.2,2.4],[a*1.98,2.86],[a*1.25,2.86]],[[1.18,0],[1.27,0],[1.3,.04]]),t.cbox("dark",i.metal,a*1.68,1.28,2.62,.46,.3,.4,.06),t.cbox("glow",i.lamp,a*1.68,1.36,2.83,.3,.15,.04,0),t.halo(i.lamp,i.lampHalo,a*1.68,1.43,2.94,.5,.003),t.cbox("glow",i.tail,a*1.85,1.3,-2.94,.26,.1,.05,0),t.cbox("paint",i.hullDark,a*1.8,1.28,-2.1,.62,.3,1.35,.05);t.side("paint",[i.deep,i.hull,i.deep],[[-3.05,.45],[2.5,.45],[3.42,.98],[3.3,1.16],[1.75,1.62],[-2.7,1.62],[-3.25,1.35]],-1.32,1.32,.1),t.cbox("paint",i.hull,1.86,1.28,.55,.5,.22,1.5,.04);for(let a=-2;a<=2;a++)t.push(a*.37,1.42,2.42,0,.285).cbox("dark",i.metal,0,0,0,.3,.12,.42,.03).pop();for(let a of xo)t.push(a*.92,1.06,3.38,0,1.2).cbox("dark",i.steel,0,-.05,0,.14,.16,.22,0).pop();t.push(-.72,1.62,1.28).lathe("paint",[i.deep,i.hullDark],[[.34,0],[.34,.08],[0,.1]],9).pop(),t.cbox("dark",le.pitch,.62,1.6,1.25,.95,.03,.62,0);for(let a=0;a<4;a++)t.push(.62,1.63,1.02+a*.155,0,-.5).cbox("dark",i.steel,0,0,0,.9,.02,.09,0).pop();t.tube("dark",i.metal,[-1.5,1.34,2.5],[-1.62,1.34,-1.4],.045,.045,4),t.cbox("dark",le.pitch,0,1.45,-3.02,1.9,.16,.3,0);let n=-.85;t.bone("turret","hull",0,1.62,n),t.push(0,1.62-1.62*i.turret,n,0,0,0,i.turret),t.push(0,1.58,0).lathe("dark",le.pitch,[[1.35,0],[1.35,.16]],14).pop();let s=[[-.72,1.72],[-1.52,.62],[-1.6,-1.15],[-1.12,-1.85],[1.12,-1.85],[1.6,-1.15],[1.52,.62],[.72,1.72]];t.plan("paint",[i.hullDark,i.hull,i.hull],s,[[1.7,.3],[1.98,0],[2.38,.22],[2.44,.3]],{cap:i.hull});let r=[[-.98,.82],[-1.2,.4],[-1.22,-1],[-.82,-1.5],[.82,-1.5],[1.22,-1],[1.2,.4],[.98,.82]].map(Vs(i.teamArea,0,-.34));t.plan("paint",e,r,[[2.43,0],[2.49,.03]]),t.plan("paint",i.hullDark,[[-.8,.72],[.8,.72],[.5,1.3],[-.5,1.3]],[[2.42,0],[2.56,.05]]),t.push(-.5,2.44,-1).lathe("dark",[i.metal,i.hullDark,i.deep],[[.36,0],[.34,.18],[.25,.24],[0,.24]],9).pop(),t.cbox("paint",i.hullDark,0,2.46,-.12,2.1,.05,.1,0),t.cbox("dark",i.metal,1.16,2.2,.42,.36,.42,.5,.05),t.push(1.16,2.6,.5,0,qc/2+.1).lathe("dark",[i.metal,i.steel],[[.13,-.2],[.17,.1],[.14,.13]],7).pop(),t.push(1.16,2.6,.5,0,qc/2+.1).lathe("glow",i.lamp,[[.14,.11],[0,.12]],7).pop();for(let a of xo)t.push(a*1.55,2,.35,-a*.55,0,0).cbox("dark",i.metal,0,0,0,.2,.26,.5,.04).pop();t.cbox("dark",i.deep,0,1.92,-2.12,2,.34,.5,.04),t.tube("cloth",i.cloth,[-.92,2.36,-2.1],[.5,2.36,-2.1],.2,.2,7),t.cbox("cloth",i.hullDark,.8,2.24,-2.12,.4,.26,.42,.06),t.tube("dark",i.metal,[-1.2,2.35,-1.55],[-1.36,4.3,-2.1],.022,.01,3),t.bone("gun","turret",0,2.04,1.1),t.cbox("dark",i.metal,0,1.76,1.55,1.66,.56,.62,.1);for(let a of xo)t.bone(a<0?"barrelL":"barrelR","gun",a*.45,2.05,1.7),t.push(a*.45,2.05,1.75,0,qc/2).lathe("metal",[i.hull,i.hull,i.steel,i.steel,i.steel,i.metal,i.steel,le.pitch],[[.25,0],[.23,1.45],[.15,1.5],[.13,4.1],[.23,4.14],[.23,4.75],[.17,4.8],[0,4.7]].map(([o,l])=>[o*i.gunThick,l*i.gunLength]),7).pop();return t.pop(),t.occlude(.2).done("hard",{at:{muzzle:[0,0,4.9*i.gunLength*i.turret]}})}var Wi=[-1,1],Xc=Math.PI;function ef(i,{team:e}){let t=new Vt;t.shadow(0,0,1.9,5,.8),t.throwLight(i.lamp,i.lampThrow,-.8,4.2,2.1,9),t.throwLight(i.lamp,i.lampThrow,.8,4.2,2.1,9),t.pool(i.warn,i.warnPool,0,-4.6,2.6,1.7),t.bone("hull","root",0,.75,0),t.cbox("dark",i.metal,0,.8,-.2,.95,.3,8,.04),t.side("paint",[i.deep,i.hull,i.deep],[[2.25,.82],[4.2,.82],[4.4,1.2],[4.32,1.72],[3.62,2.5],[2.5,2.58],[2.25,2.4]],-1.16,1.16,.1),t.loft("glass",le.glassDark,[[[-.98,1.8,4.28],[.98,1.8,4.28],[.86,2.43,3.71],[-.86,2.43,3.71]],[[-.98,1.84,4.32],[.98,1.84,4.32],[.86,2.47,3.75],[-.86,2.47,3.75]]]);for(let l of Wi)t.plan("glass",le.glassDark,[[l*1.1,2.75],[l*1.18,2.75],[l*1.18,3.65],[l*1.1,3.65]],[[1.75,0],[2.3,0]]),t.cbox("dark",i.metal,l*1.34,1.85,3.75,.16,.42,.1,0),t.cbox("glow",i.lamp,l*.82,1.08,4.4,.26,.16,.08,0),t.halo(i.lamp,i.lampHalo,l*.82,1.16,4.52,.5,.003),t.cbox("dark",i.metal,l*1,.62,4.3,.42,.28,.42,.05);t.cbox("dark",i.metal,0,.7,4.42,2.2,.3,.2,.05),t.plan("paint",e,Zt(-.8,.8,2.62,3.42,.1).map(Vs(i.teamArea,0,3.02)),[[2.52,0],[2.6,.03]]),t.cbox("dark",i.deep,0,2.5,2.44,1.5,.14,.16,.03),t.cbox("dark",i.deep,0,1.08,.55,1.9,.14,3.1,.03),t.push(-.32,1.22,.95).lathe("rubber",[le.rubber,le.rubber,i.steel],[[.6,0],[.6,.24],[.4,.33],[0,.24]],11).pop();for(let l of Wi)t.tube("dark",i.metal,[l*.98,1.1,1.95],[l*.98,2.75,1.9],.1,.09,6,!0,le.pitch);t.push(-1,.72,.15,0,Xc/2).lathe("metal",[i.hullDark,i.metal],[[.32,0],[.32,1.7],[0,1.72]],9).pop(),t.push(-1,.72,.15,0,Xc/2).lathe("metal",i.metal,[[0,0],[.32,0]],9).pop(),t.cbox("paint",i.hullDark,1,.72,1,.52,.62,1.6,.05),t.cbox("cloth",i.cloth,.72,1.22,-.3,.55,.34,.8,.07),t.cbox("paint",i.hull,.78,1.22,1.25,.55,.3,.6,.05);for(let l of Wi)t.plan("paint",i.hullDark,[[l*.72,-3.75],[l*1.36,-3.55],[l*1.36,-.85],[l*.72,-.65]],[[1.3,0],[1.38,0],[1.42,.04]]),t.cbox("glow",i.tail,l*1.08,1.12,-4.12,.2,.1,.05,0),t.push(l*1.05,.3,-4,0,0,l*.12).cbox("dark",i.steel,0,0,0,.16,1,.18,0).pop(),t.cbox("dark",i.metal,l*1.12,.2,-4,.4,.1,.4,.03);t.push(0,1.05,-2.3).lathe("dark",[le.pitch,i.metal],[[.95,0],[.95,.22],[.7,.3]],12).pop(),[3.05,-1.45,-2.95].forEach((l,c)=>Wi.forEach(h=>{t.bone("wheel"+c+(h<0?"L":"R"),"root",h*1,.63,l);let f=h*(c?.82:.95);t.push(f,.63,l,0,0,-h*Xc/2).lathe("rubber",[le.rubber,le.rubber,i.metal],[[.63,0],[.63,.34],[.46,.42],[0,.34]],10).cbox("dark",i.steel,0,.34,0,.16,.07,.8,0).pop()})),t.bone("launcher","hull",0,1.35,-2.3),t.cbox("dark",i.deep,0,1.32,-2.75,1.5,.5,1.5,.08);for(let l of Wi)t.side("dark",i.metal,[[-3.75,1.4],[-2.2,1.4],[-2.9,2.3],[-3.6,2.3]],Math.min(l*.8,l*.98),Math.max(l*.8,l*.98));for(let l of Wi)t.tube("metal",i.steel,[l*.55,1.75,-2.25],[l*.55,3,-1.35],.09,.07,5);t.bone("box","launcher",0,1.8,-3.3),t.push(0,1.8-1.8*i.box,-3.3+3.3*i.box,0,0,0,i.box);let n=-4.05,s=-.35,r=1.32,a=1.55;t.side("paint",i.hullDark,[[n,a],[s-.1,a],[s-.1,a+1.42],[n,a+1.42]],-r,r,.07);for(let l of Wi)t.cbox("paint",i.hull,l*(r+.02),a+.5,-2.6,.1,.4,2.2,.03);t.plan("paint",e,Zt(-1.08,1.08,-3.75,-1.95,.16).map(Vs(i.teamArea,0,-2.85)),[[a+1.39,0],[a+1.45,.03]]);for(let l of Wi)t.cbox("dark",i.metal,l*.98,a+1.4,-1.2,.12,.09,1.1,.02);t.cbox("dark",le.pitch,0,a+.1,s-.16,2.42,1.22,.1,0),t.cbox("dark",i.metal,0,a-.06,s-.62,2.78,1.56,.2,.05);let o=[];[5,4,5].forEach((l,c)=>{for(let h=0;h<l;h++)o.push([(h-(l-1)/2)*.49,a+.29+c*.42])});for(let[l,c]of o)t.push(l,c,s-.1,0,Xc/2).lathe("dark",[i.steel,le.pitch],[[.235*i.tube,.1],[.175*i.tube,.13],[0,-.02]],6,{off:.5}).pop();t.cbox("dark",le.pitch,0,a+.12,n-.06,2.2,1.15,.1,0);for(let l of Wi)t.cbox("dark",i.metal,l*1.05,a+1.4,n+.16,.26,.07,.26,0),t.push(l*1.05,a+1.46,n+.16).lathe("glow",i.warn,[[.1,0],[.09,.13],[0,.17]],6).pop(),t.halo(i.warn,i.warnHalo,l*1.05,a+1.55,n+.16,.45,.003);return t.pop(),t.occlude(.2).done("hard",{rest:{box:[-.5,0,0]},at:{muzzle:[0,.45*i.box,3.1*i.box],breech:[0,.45*i.box,-1.1*i.box]}})}var Y2=[-1,1],Yc=Math.PI,Gs=[[.2,1.95,0],[-2.3,-.85,1],[2.3,-1.2,1]],s0=["gunner","rifleman","leader"];function Z2(i,e,t,n,s,r=12){let a=new ge(e),o=(c,h)=>[Math.cos(h/r*2*Yc)*c,.07,Math.sin(h/r*2*Yc)*c],l=[[t,0],[t,0],[t,0]];for(let c=0;c<r;c++)i.fxTri([o(n,c),o(s,c+1),o(s,c)],l,7,a),i.fxTri([o(n,c),o(n,c+1),o(s,c+1)],l,7,a)}function tf(i,{team:e}){let t=new Vt,n=[],s=null,r=null,a=(l,c,h,f,u)=>(t.cbox("metal",i.gunBody,l,c-.08,h+.3*f,.14,.17,.78*f,0),u!==null&&t.cbox("dark",i.metal,l,c-.26,h+.3*f,.08,.2,.12,0),u&&t.cbox("dark",i.metal,l,c+.09,h+.3*f,.08,.08,.26,0),t.tube("metal",i.barrel,[l,c+.02,h+.68*f],[l,c+.02,h+1.28*f],.058,.05,3),[l,c+.02-1.36,h+1.3*f-.05]);Gs.forEach(([l,c],h)=>{let f=h===0,u=h===2,p="m"+h,g=f?i.gunnerWide:h===1?i.riflemanSlim:1,m=i.helmet,d=i.gun,x=_=>_*g;t.push(l,0,c,0,0,0,i.size),t.bone(p,"root",0,0,0),t.shadow(0,0,.95,.95,.7),t.pool(i.lantern,i.lanternPool,0,-.25,1.6,1.6),Z2(t,e,i.ring,.74,.86),t.bone(p+"body",p,0,0,0);for(let _ of Y2){let v=_<0?"L":"R",S=x(.15);t.bone(p+"thigh"+v,p+"body",_*.13,.9,0),t.loft("cloth",i.deep,[Zt(_*S-.12,_*S+.12,-.13,.13),Zt(_*S-.09,_*S+.09,-.1,.11)].map((w,b)=>w.map(([M,A])=>[M,b?.44:.98,A])),{cap:!1}),t.bone(p+"shin"+v,p+"thigh"+v,_*.14,.48,0),t.loft("cloth",i.deep,[Zt(_*S-.1,_*S+.1,-.1,.1),Zt(_*S-.075,_*S+.075,-.08,.08)].map((w,b)=>w.map(([M,A])=>[M,b?.1:.5,A])),{cap:!1}),t.cbox("rubber",le.pitch,_*S,0,.05,.18,.15,.37,0)}if(t.bone(p+"torso",p+"body",0,.92,0),t.loft("cloth",i.jacket,[Zt(-x(.23),x(.23),-.16,.17),Zt(-x(.27),x(.27),-.17,.18)].map((_,v)=>_.map(([S,w])=>[S,v?1.26:.84,w])),{cap:!1}),t.plan("cloth",[i.jacket,e],Zt(-x(.49),x(.49),-.36,.3,.13),[[1.12,-.03],[1.46-.2*i.teamBand,.02],[1.54,.15]],{cap:i.jacket}),t.push(0,0,.04).lathe("paint",[le.humanSkin,le.pitch,i.helmetCol,i.helmetCol],[[.12,1.48],[.17*m,1.62],[.29*m,1.66],[.23*m,1.66+.17*m],[0,1.66+.28*m]],6).pop(),f)t.push(0,1.17,-.3,0,-Yc/2).lathe("metal",[i.drum,i.drum,i.drumLid],[[.36*i.drumSize,0],[.4*i.drumSize,.1],[.36*i.drumSize,.26],[0,.28]],6,{flat:!0}).pop(),t.bone("belt",p+"torso",x(.34),1.08,-.36),t.tube("metal",i.brass,[x(.34),1.08,-.36],[x(.52),.98,.06],.065,.06,3),t.tube("metal",i.brass,[x(.52),.98,.06],[.32,1.14,.5],.06,.055,3),t.on(p+"torso");else if(u){t.cbox("paint",i.pack,0,1,-.38,.5,.5,.24,.05),t.tube("metal",i.steel,[-.18,1.45,-.4],[-.24,2.2,-.46],.026,.02,3),t.tube("metal",i.steel,[-.24,2.2,-.46],[-.42,1.5+i.aerial,-.8],.02,.014,3);let _=[[-.33,1.5+.66*i.aerial,-.63],[-.42,1.5+i.aerial,-.8],[-.5,1.5+.8*i.aerial,-1.5]].map(v=>new H(...v));t.emit("cloth",[[_[0],_[1],_[2],e],[_[0],_[2],_[1],e]])}else t.cbox("cloth",i.pack,0,.92,-.36,.36,.6,.24,.06),t.cbox("cloth",i.jacket,0,1.5,-.36,.56,.2,.2,0);{let _=f?-x(.34):.24,v=f?-.34:-.5,S=f?1.6:1.34;t.cbox("glowS",i.lantern,_,S,v,.12,.16,.12,0),t.cbox("dark",le.pitch,_,S+.16,v,.16,.05,.16,0),t.halo(i.lantern,i.lanternHalo,_,S+.08,v,i.lanternSize,.0024)}t.bone(p+"arms",p+"torso",0,1.36,.05);let y=(_,v,S)=>{t.tube("cloth",i.jacket,[_*x(.34),1.4,.02],v,.105,.085,4),t.tube("cloth",i.jacket,v,S,.085,.06,4)};if(f){y(-1,[-x(.44),1.14,.22],[-.02,1.2,.74]),y(1,[x(.46),1.08,.1],[.18,1.12,.34]),t.bone("rifle",p+"torso",.1,1.22,.3+.3),n[h]=a(.1,1.22,.3,d*.92,null);let _=.14,v=1.12,S=d,w=.42;t.bone("gat",p+"torso",_,v,w+.12),t.cbox("paint",i.gunBody,_,v-.17*S,w+.12,.3*S,.34*S,.62,.05),t.cbox("dark",i.metal,_,v+.17*S,w+.02,.08,.1,.34,0);let b=1.12*S,M=w+.43,A=.105*S;t.bone("barrels","gat",_,v,M);for(let N=0;N<6;N++){let C=N/6*Yc*2,G=Math.cos(C)*A,D=Math.sin(C)*A;t.tube("metal",N%2?i.barrel:i.metal,[_+G,v+D,M],[_+G,v+D,M+b],.05*S,.048*S,3,!0,le.pitch)}for(let N of[.34,.93])t.tube("metal",i.steel,[_,v,M+b*N],[_,v,M+b*N+.07],A*1.5,A*1.5,6,N>.5,i.steel);r=[_,v-1.36,M+b],s=[_-.2*S,v-1.4,w+.1],t.bone("stand",p,_,0,1);let R=[_,.78,1];for(let[N,C]of[[-.5,.42],[.5,.42],[0,-.55]])t.tube("metal",i.metal,R,[_+N,0,1+C],.045,.03,3);t.cbox("dark",i.metal,_,.72,1,.16,.14,.2,0)}else{let _=d*(u?.8:1.12),v=.1,S=1.22,w=.3;y(1,[x(.42),1.1,.14],[.14,1.16,.36]),u&&t.bone("sign",p+"arms",-.34,1.38,.04),y(-1,[-x(.4),1.1,.2],[-.02,1.2,.3+.36*_]),u&&t.on(p+"arms"),n[h]=a(v,S,w,_,!u)}t.pop()});{let l=t.f,c=l.p.length/3;t.fxTri(Gs.map(([h,f])=>[h,.055,f]),Gs.map(()=>[i.field,0]),8,new ge(e));for(let h=0;h<3;h++)l.i[(c+h)*4]=t.idx("m"+h)}let o=l=>l.map(c=>c*i.size);return t.occlude(.13,.75).done("hard",{at:{size:i.size,muzzle:n.map(o),big:o(r),eject:o(s)}})}var r0=[-1,1],Ws=Math.PI;function nf(i,{team:e}){let t=i.ductOut,n=i.duct,s=new Vt;s.bone("ground","root",0,0,0),s.shadow(0,0,4.4,2.6,.5),s.pool(i.beam,i.beamPool,0,2.2,4.4,4.4),s.bone("body","root",0,0,0);let r=(a,o,l,c,h=.32)=>{let f=c-l,u=l+f*.5;return[[-o*.55,l,a],[o*.55,l,a],[o,u-f*h*.5,a],[o,u+f*h*.35,a],[o*.5,c,a],[-o*.5,c,a],[-o,u+f*h*.35,a],[-o,u-f*h*.5,a]]};s.loft("paint",[i.hullDark,i.hull,i.hull,i.hullDark,i.hullDark,i.metal],[r(3.15,.16,-.42,-.12),r(2.7,.42,-.62,.12),r(1.5,.66,-.75,.66),r(-.3,.74,-.7,.78),r(-1.7,.5,-.42,.6),r(-2.5,.2,0,.42),r(-6.4,.09,.22,.4)]),s.loft("glass",le.glassDark,[[[-.24,.12,2.72],[.24,.12,2.72],[.45,.24,2.3],[.33,.72,1.5],[-.33,.72,1.5],[-.45,.24,2.3]],[[-.18,.22,2.6],[.18,.22,2.6],[.36,.36,2.2],[.25,.84,1.42],[-.25,.84,1.42],[-.36,.36,2.2]]]),s.plan("paint",e,[[-.3,.95],[.3,.95],[.36,-.9],[.12,-1.9],[-.12,-1.9],[-.36,-.9]].map(Vs(i.teamArea,0,-.4)),[[.74,0],[.84,.05]]),s.cbox("dark",le.pitch,0,.83,.55,.36,.1,.5,.02);for(let a of r0){let o=a*t;s.loft("paint",i.hullDark,[[-.55,.1,-.25,.1],[.55,.1,.55,.1]].map((l,c)=>{let h=c?a*.95:a*.5;return[[h,.05,.8-c*.25],[h,.38,.6-c*.2],[h,.38,-.75+c*.2],[h,.05,-.9+c*.25]]}),{cap:!1}),s.push(o,0,0),s.bone(a<0?"ductL":"ductR","body",0,0,0),s.lathe("paint",[i.hullDark,i.hull,e,i.deep,le.pitch],[[n-.14,-.34],[n,.02],[n-.05,.36],[n-.27,.46],[n-.36,.3],[n-.3,-.34]],22);for(let l=0;l<3;l++){let c=l*2*Ws/3+(a>0?.5:-.5)+Ws/2;s.tube("dark",i.metal,[0,-.12,0],[Math.cos(c)*(n-.3),-.12,Math.sin(c)*(n-.3)],.06,.05,4)}s.lathe("dark",[i.metal,i.metal],[[.26,-.3],[.3,.1]],8),s.cbox("glow",a<0?le.navRed:le.navWhite,a*(n+.02),.02,0,.1,.14,.24,0),s.halo(a<0?le.navRed:le.navWhite,i.navHalo,a*(n+.1),.09,0,.4,.003),s.pop(),s.bone(a<0?"rotorL":"rotorR",a<0?"ductL":"ductR",o,.16,0),s.push(o,.16,0);for(let l=0;l<4;l++){let c=l*Ws/2;s.push(0,0,0,c),s.loft("dark",i.metal,[[[.2,.09,-.1],[.2,.13,-.1],[.2,0,.14],[.2,-.04,.14]],[[n-.4,.05,-.17],[n-.4,.08,-.17],[n-.4,0,.16],[n-.4,-.03,.16]]]),s.pop()}s.lathe("dark",[i.steel,e],[[.3,-.02],[.24,.2],[0,.3]],8),s.decal(4,le.rotorBlur,.1,0,.1,0,n-.32,n-.32),s.pop(),s.on("body"),s.push(a*.1,.3,-6.05,0,0,-a*.75).loft("paint",i.hull,[[[-.03,0,.45],[.03,0,.45],[.03,0,-.4],[-.03,0,-.4]],[[-.03,1.25,-.25],[.03,1.25,-.25],[.03,1.25,-.75],[-.03,1.25,-.75]]]).pop(),s.cbox("paint",i.hullDark,a*.82,-.52,.1,.62,.12,.7,.03),s.push(a*1.12,-.8,-.85,0,Ws/2).lathe("paint",[i.hullDark,i.hull,i.hull,e,i.metal],[[0,0],[.24,.08],[.36,.3],[.36,1.55],[.36,1.75],[.33,1.8]],10).lathe("dark",le.pitch,[[.33,1.8],[0,1.77]],10).pop();for(let l=0;l<7;l++){let c=l*Ws/3,h=l?.21:0;s.push(a*1.12+Math.cos(c)*h,-.8+Math.sin(c)*h,.93,0,Ws/2).lathe("metal",i.steel,[[.085,0],[.07,.05]],6).pop()}}s.cbox("dark",le.pitch,0,-.86,1.15,.4,.16,.4,0),s.push(0,-.84,1.15,0,Ws).lathe("glow",i.beam,[[.17,0],[.15,.08],[0,.1]],8).pop(),s.bone("gun","body",0,-.62,2.1),s.push(0,-.95,2.1).lathe("dark",[le.pitch,i.metal,i.metal],[[0,0],[.2,.04],[.26,.2],[.2,.36]],8).pop();for(let a of r0)s.tube("metal",i.steel,[a*.09,-.8,2.2],[a*.09,-.8,3.9],.055,.045,5,!0,le.pitch);return s.bone("beam","root",0,-.8,1.15),s.shaft(i.beam,i.beamShaft,[0,-.8,1.15],[0,-1.8,1.15],.14,1,18),s.occlude(.2).done("hard",{at:{muzzle:[0,-.18,1.9],podL:[-1.12,-.8,1.1],podR:[1.12,-.8,1.1]}})}var sf=[-1,1];function rf(){let i=new Vt,e=le.bruteSkin,t=le.bruteCloth;i.shadow(0,.15,1.7,1.35,.78),i.bone("hips","root",0,1.02,-.2).bone("spine","hips",0,1.2,-.15).bone("head","spine",0,1.95,.5);for(let s of sf){let r=s<0?"L":"R",a=s<0?1:1.12;i.bone("arm"+r,"spine",s*.8,1.98,.15).bone("fore"+r,"arm"+r,s*1.12*a,1.2,.38).bone("thigh"+r,"hips",s*.3,1,-.2).bone("shin"+r,"thigh"+r,s*.4,.55,-.02)}let n=[["hips",[-.18,1.02,-.24],[.18,1.02,-.24],.3,.3],["spine",[0,1.2,-.1],[0,1.5,.05],.4,.42,{sq:[1.15,1,1]}],["spine",[-.36,2,-.16],[.36,2.02,-.16],.47,.47],["spine",[0,2.3,-.3],[0,1.75,-.42],.3,.28],["head",[0,1.92,.5],[0,1.88,.8],.26,.21],["head",[0,1.88,.92],[0,1.72,1.04],.2,.15,{k:.07}]];for(let s of sf){let r=s<0?"L":"R",a=s<0?1:1.12;n.push(["spine",[s*.3,1.74,.3],[s*.5,1.8,.24],.26,.26],["spine",[s*.25,2.28,.14],[s*.7,2.18,.08],.22,.26],["arm"+r,[s*.84,2.05,.1],[s*.86,2.02,.12],.37,.37],["arm"+r,[s*.92,1.75,.22],[s*1.04,1.4,.34],.26,.22],["fore"+r,[s*1.08*a,1.24,.38],[s*1.14*a,.92,.5],.2,.33*a],["fore"+r,[s*1.14*a,.92,.5],[s*1.14*a,.55,.62],.33*a,.25*a],["fore"+r,[s*1.12*a,.38,.72],[s*1.08*a,.34,.82],.28*a,.26*a]);for(let o=0;o<3;o++)n.push(["fore"+r,[s*(.9+o*.2)*a,.32,.98],[s*(.9+o*.2)*a,.16,.92],.13,.12,{k:.05}]);n.push(["thigh"+r,[s*.28,1,-.22],[s*.42,.58,.02],.27,.19],["shin"+r,[s*.42,.52,0],[s*.44,.16,-.16],.18,.13],["shin"+r,[s*.44,.1,-.14],[s*.5,.08,.22],.13,.11])}i.sculpt(n,{cell:.115,tris:540,k:.1,soft:.06,paint:(s,r,a)=>{let o=/hips|thigh|shin/.test(a)&&s.y>.26&&s.y<1.25,l=a.startsWith("fore")&&s.y<.5;return[o?t:l?le.bruteFist:s.z<-.3&&Math.abs(s.x)<.28?le.bruteBack:e,o?[.8,0,.04,0]:[.42,0,.09,0]]}}),i.on("head");for(let s of sf)i.cbox("eye",le.bruteEye,s*.085,1.915,1.1,.04,.03,.04,0),i.push(s*.07,1.7,1.17).lathe("bone",le.bruteTooth,[[.03,0],[0,.1]],4).pop();return i.cbox("hide",le.maw,0,1.68,1.1,.24,.07,.1,0),i.done("brute")}var a0=[-1,1],$2=(i,e,t)=>i+(e-i)*Math.max(0,t);function af(){let i=new Vt,e=le.spitSkin,t=[[.03,1.4,.2,.3],[-.13,1.18,.24,.27],[.16,1.1,.2,.22],[-.02,1,.3,.17],[0,2.02,.27,.2],[.06,1.9,.3,.17],[-.17,1.86,-.2,.17],[.16,1.64,-.24,.14]];i.shadow(0,0,.95,.85,.6),i.pool(le.acid,.07,0,.4,2.3,2.3),i.bone("hips","root",0,1.04,0).bone("spine","hips",0,1.1,-.05).bone("head","spine",0,1.95,-.02);let n=[["hips",[-.1,1.02,-.05],[.1,1.02,-.05],.13,.13],["spine",[0,1.1,-.08],[0,1.85,-.12],.13,.15],["spine",[-.3,1.84,-.08],[.3,1.84,-.08],.1,.1],["head",[0,1.95,-.05],[0,2.3,.06],.09,.1,{k:.06}],["head",[0,2.36,.06],[0,2.4,.26],.13,.09,{k:.05}],["head",[0,2.26,.12],[0,2.24,.3],.07,.055,{k:.03}]];t.forEach(([r,a,o,l],c)=>n.push([c===4||c===5?"head":"spine",[r,a,o],[r,a-l*.25,o],l,l*1.05,{k:.07}])),i.sculpt(n,{cell:.075,tris:350,k:.09,soft:.06,paint:(r,a)=>{let o=0;for(let[l,c,h,f]of t){let u=Math.hypot(r.x-l,r.y-c+f*.12,r.z-h)/f;o=Math.max(o,1-Math.abs(u-1)*3.2)}return o=Math.max(0,o)*$2(.95,.5,a.y),[o>.35?le.spitSac:e,[o>.35?.2:.48,0,.06,Math.min(.72,o)]]}});let s=(r,a,o,l,c)=>{i.on(r),i.tube("hide",e,a,o,l,c,5)};for(let r of a0){let a=r<0?"L":"R";i.bone("arm"+a,"spine",r*.34,1.84,-.08),i.bone("fore"+a,"arm"+a,r*.56,1.34,0),s("arm"+a,[r*.32,1.86,-.08],[r*.57,1.32,0],.085,.055),s("fore"+a,[r*.56,1.38,-.02],[r*.64,.78,.3],.062,.042),i.tube("hide",le.spitClaw,[r*.64,.82,.28],[r*.66,.5,.46],.07,.01,4),i.bone("thigh"+a,"hips",r*.12,1.04,-.04),i.bone("shin"+a,"thigh"+a,r*.22,.56,.12),s("thigh"+a,[r*.11,1.06,-.05],[r*.22,.52,.13],.1,.065),s("shin"+a,[r*.22,.58,.12],[r*.22,.06,-.08],.068,.045),i.cbox("hide",le.spitClaw,r*.2,0,.04,.12,.08,.3,0)}i.on("head");for(let r of a0)i.cbox("eye",le.spitEye,r*.06,2.42,.33,.035,.03,.03,0);return i.on("spine"),i.halo(le.acid,.13,0,1.5,.3,1,.006),i.done("spitter",{at:{muzzle:[0,.5,.3]}})}var qs=[-1,1],of=Math.PI;function lf(i){let e=new Vt,t=Ut(11),n=new ge(i.hide),s=new ge(i.hideTop),r=new ge(i.fire).lerp(new ge(i.fireCore),.45);e.push(0,0,0,0,0,0,i.size),e.shadow(0,-2.5,9.5,13,.9),e.bone("floor","root",0,0,8.5),e.pool(i.fire,i.firePool,0,8.5,10.5,9.5),e.pool(i.fireCore,i.firePool*.55,0,8.6,6,5,.075),e.bone("hips","root",0,7,-8).bone("spine","hips",0,8.2,-5.5).bone("chest","spine",0,9.2,-1.5).bone("head","chest",0,12.5,3.2).bone("jaw","head",0,11.3,4.1);for(let m of qs){let d=m<0?"L":"R";e.bone("arm"+d,"chest",m*5,11.2,1.6).bone("fore"+d,"arm"+d,m*6.6,6.2,1.6).bone("hand"+d,"fore"+d,m*5.7,1.5,4.4).bone("thigh"+d,"hips",m*2.7,7,-8.2).bone("shin"+d,"thigh"+d,m*4,4.1,-6.2).bone("foot"+d,"shin"+d,m*3.7,1,-8.8)}let a=[["chest",[0,9.1,-1.2],[0,7.7,4],4.2,3.5,{sq:[1.1,1,1]}],["chest",[-2.4,11.3,-.9],[2.3,11.9,-.8],2.9,2.75],["spine",[0,9.9,-2.6],[0,8.4,-7],3.5,2.7],["hips",[-1.4,7.4,-8.4],[1.4,7.4,-8.4],2.5,2.5],["hips",[0,6.9,-10],[0,5.2,-12.6],2.1,1.1],["hips",[0,5.1,-12.6],[0,1.9,-16.8],1,.3,{k:.4}],["head",[0,12.7,2.8],[0,12.4,4.9],1.6,1.2],["head",[0,12.2,5.2],[0,11.7,7.2],.95,.6,{k:.4}],["head",[-1,13.1,4.6],[-.55,12.9,6],.5,.3,{k:.3}],["head",[1,13.1,4.6],[.55,12.9,6],.5,.3,{k:.3}],["jaw",[0,10.8,4.6],[0,10.4,6.6],.8,.45,{k:.3}]];for(let m of qs){let d=m<0?"L":"R",x=m<0?1.1:1;a.push(["arm"+d,[m*4.6,11.2,.9],[m*5.4,10.4,1.6],2.75*x,2.5*x],["arm"+d,[m*5.6,9.6,1.6],[m*6.5,6.6,1.6],2.05*x,1.35*x],["fore"+d,[m*6.6,6.2,1.6],[m*5.8,2.3,4.1],1.3*x,1.75*x],["hand"+d,[m*5.7,1.35,4.3],[m*5.6,.95,6.6],1.55*x,1*x],["thigh"+d,[m*2.7,7,-8.2],[m*4,4.3,-6.4],2.35,1.6],["shin"+d,[m*4,4.1,-6.2],[m*3.7,1.6,-8.5],1.4,1.1],["foot"+d,[m*3.7,1,-9],[m*3.9,.85,-6.6],1.15,.95])}let o=i.wound,l=[[[0,10.4,6.2],[0,8.6,7.6],.95*o,2.05*o],[[0,8.6,7.6],[0,5.1,7],2.05*o,.8*o]];for(let m of qs)for(let[d,x]of[[-2.4,.1],[-4.3,-.7]])l.push([[m*3.3,11.5+x,d],[m*4.45+m*x*.45,9.9+x,d+.1],.16*o,.42*o],[[m*4.45+m*x*.45,9.9+x,d+.1],[m*4.35+m*x*.45,8.2+x,d+.5],.42*o,.14*o]);let c=new H(0,7.2,9.6),h=new H;e.sculpt(a,{cell:.46,tris:i.tris,k:.9,ck:.35,cut:l,lump:i.lump,lumpF:.78,soft:.5,paint:(m,d,x,y)=>{let _=/chest|spine|head|jaw/.test(x),v=Math.max(0,1-Math.max(0,y)/1.9),S=(d.y>.45?s:n).clone();h.subVectors(c,m);let w=h.length(),b=m.z<.5,M=Math.max(0,d.dot(h)/w)/(1+(w/5)**2)**1.5*1.5*i.fireLit;return[S.lerp(r,Math.min(.34,M*.5)),[.88,0,i.edge+M*.55,_?v>(b?.9:.82)?1:v*(b?.4:.55):0]]}}),e.on("chest");for(let m of qs)for(let d=0;d<5;d++){let x=9.7-d*1.05,y=[1.5,2.5,2.9,2.6,1.9][d],_=[6.6,7,7.1,6.9,6.5][d],v=.3-d*.012,S=[m*y*.72,x-.05,_+1.25],w=[m*(.28+(d*7+(m>0?3:0))%4*.16),x-.5,_+1.55];e.tube("bone",i.rib,[m*y,x+.35,_-.2],S,v*1.2,v,4),e.tube("bone",i.rib,S,w,v,.07,4)}e.on("head");for(let m of qs)for(let d=0;d<3;d++)e.push(m*(.34+d*.16),11.5,7.1-d*.8,0,of).lathe("bone",i.tooth,[[.17,0],[0,.75-d*.1]],4).pop();e.on("jaw");for(let m of qs)for(let d=0;d<2;d++)e.push(m*(.3+d*.14),10.75,6.5-d*.8).lathe("bone",i.tooth,[[.15,0],[0,.65]],4).pop();for(let m of qs){let d=m<0?"L":"R";e.on("hand"+d);for(let x of[-.95,0,.95])e.tube("bone",i.tooth,[m*5.6+x,.8,7-Math.abs(x)*.4],[m*5.6+x*1.35,.08,8.5-Math.abs(x)*.5],.36,.05,4)}[["chest",-1.4,13.6,-.9,-.15,.25,3.6,2.6],["chest",1.9,13.5,-.2,.2,-.35,2.8,3],["armL",-5.2,13.6,.9,.1,.5,3,2.6],["armR",5.5,13,1.1,.15,-.55,2.7,2.4],["armL",-7,11.2,1.2,.1,1.1,2.4,2.3],["armR",7,10.6,1.7,.2,-1.15,2.2,2],["spine",-.9,12.6,-3.9,-.35,.2,2.8,2.6],["spine",1.3,11.5,-5.9,-.35,-.3,2.6,2.3],["hips",-.7,9.8,-8.4,-.3,.25,2.7,2.2],["hips",.9,8.7,-10.4,-.6,-.2,2,1.9],["head",0,14.1,3.2,.15,.06,1.8,1.7],["foreL",-7.4,5,2.2,.3,1.35,1.9,1.7],["foreR",7,4.6,2.5,.3,-1.3,1.7,1.6]].forEach(([m,d,x,y,_,v,S,w],b)=>{e.on(m).push(d,x,y,t()*.8-.4,_,v);let M=.25+t()*.3;e.plan("conc",b%3?i.slab:i.slabPale,[[-S/2+M,-w/2],[S/2,-w/2+M*.6],[S/2-M*.7,w/2],[-S/2,w/2-M]],[[-.75,-.1],[.34,0],[.5,.16]]),(b===1||b===6)&&e.cbox("conc",i.lane,.1,.5,0,.34,.05,w*.78,0),e.pop()});let u=[["chest",-.9,13.2,-1.6,-.18,-.42,8,2],["chest",1.1,13.4,-1.2,.22,-.3,8.8,0],["chest",.1,13.4,.4,.02,.06,6.6,1],["chest",2.8,13,.3,.5,-.05,7.2,2],["chest",-2.8,13.2,.2,-.52,.02,7.8,0],["chest",2.4,12.6,-2.6,.42,-.8,7.2,1],["chest",-2.4,12.8,-2.4,-.5,-.72,7.4,1],["armL",-5.4,12.8,.2,-.5,-.3,6.4,2],["armR",5.6,12.4,.4,.48,-.25,6.6,0],["armR",6,11.8,2.2,.5,.5,4.8,1],["armL",-5.6,12.2,2.4,-.5,.55,5,0],["spine",.5,11.9,-4.8,.16,-.85,6.4,0],["spine",-1.4,11.2,-5.6,-.42,-.95,5.8,2],["hips",.9,9.6,-8.4,.3,-1.05,5,1],["hips",-.6,8.6,-10.2,-.2,-1.2,4.2,2]],p=i.lampThick;u.slice(0,i.lamps).forEach(([m,d,x,y,_,v,S,w],b)=>{let M=`lamps${w}${m}`;if(!e.bones.some(F=>F.name===M)){let F=e.bones[e.idx(m)].at;e.bones.push({name:M,parent:e.idx(m),at:F.clone()})}e.on(M);let A=S*i.lampLength,R=Math.hypot(_,1,v),N=[_/R,1/R,v/R],C=(F,V=0)=>N.map((se,he)=>[d,x,y][he]+se*F+(he===1?0:[_,0,v][he]*V)),G=1.9+t()*.8,D=C(A*.62),B=C(A,.1),Y=Math.atan2(v+(t()-.5)*1.6,_+(t()-.5)*1.6),q=Math.abs(B[0])>6.5?(v>.2?1:-1)*(of/2-Math.sign(B[0])*.25):Y,ce=[B[0]+Math.cos(q)*G,B[1]+(b%3?.5:-.9),B[2]+Math.sin(q)*G],P=b%4?i.pole:i.poleRust;e.tube("metal",P,C(-1.6),D,.24*p,.18*p,4),e.tube("metal",P,D,B,.18*p,.15*p,4),e.tube("metal",P,B,ce,.14*p,.11*p,4),e.push(...ce,-q+of/2,b%3?0:.5,0).cbox("metal",i.lampHead,0,-.18,.6,.75,.34,1.8,0).pop()}),e.on("chest");for(let[m,d,x]of[[[-5.6,17,.2],[-3.6,13.8,-1.2],[-.8,18.6,-3.2]],[[1.6,19.4,-2.6],[3,14.8,-2],[6.2,17.2,.2]]]){let y=_=>m.map((v,S)=>v*(1-_)**2+2*d[S]*_*(1-_)+x[S]*_*_);for(let _=0;_<4;_++)e.tube("dark",i.cable,y(_/4),y((_+1)/4),.09,.09,3)}let g=m=>m.map(d=>d*i.size);return e.done("boss",{at:{size:i.size,muzzle:g([0,-1,3.8]),furnace:g([0,-1.6,9.2]),fire:i.fire}})}var Zc=[-1,1],vo=Math.PI,$c=le.flood;function cf(i,{w:e,st:t}){let n=new Vt,s=Ut(71),r=e/2,a=t===2?e*.24:t===1?1.5:0,o=t===1?-e*.1:0,l=(g,m=.5)=>a&&Math.abs(g-o)<a+m-.5,c=[le.sandA,le.sandB,le.sandC],h=(g,m,d,x=0,y=0)=>n.scaled(g,m,d,.92,.95,.56,_=>_.lathe("cloth",s.pick(c),[[.44,0],[.5,.12],[.38,.27],[0,.31]],6),x+s.range(-.1,.1),y),f=(g,m,d,x,y,_=0)=>{n.push(g,_,m,d,x,y).side("conc",le.jersey,[[-.36,0],[.36,0],[.34,.22],[.15,.42],[.11,1],[-.11,1],[-.15,.42],[-.34,.22]],-1.15,1.15,.03),n.cbox("paint",le.hazard,0,.62,.13,.5,.16,.05,0),n.cbox("paint",le.hazardPale,.5,.62,.13,.5,.16,.05,0),n.cbox("paint",le.hazardPale,-.5,.62,.13,.5,.16,.05,0),n.pop()},u=Math.floor(e/2.55);for(let g=0;g<u;g++){let m=(g-(u-1)/2)*2.55,d=l(m,1.2);if(t===2&&d){g%2&&f(m*1.1,-1.6-s()*1.5,s.range(-1,1),vo/2*.98,0,.35);continue}if(t===1&&d){f(m+.2,.1,.75,.25,0);continue}f(m,1.25,t?s.range(-.16,.16):s.range(-.03,.03),0,0)}for(let g=0;g<4;g++)for(let m=-r+.6+g%2*.42;m<r-.4;m+=.86){let d=Math.abs(m)>r*.52?4:Math.abs(m)>r*.2?3:2;if(!(g>=d||m>r*.22&&m<r*.22+4.6)){if(l(m,g*.5)){(t===1?s()<.5:s()<.35)&&h(m+s.range(-1,1),0,s.range(-2.6,2.4),s()*3);continue}t===1&&g===d-1&&s()<.45||(h(m,g*.27,.1+s.range(-.05,.05)),g===0&&h(m+.3,0,-.5))}}let p=r*.22+2.35+(t===2?1.6:0);n.push(p,0,t===2?-1.3:-.1,vo/2+(t?.3:.06)+(t===2?.6:0),t===1?.06:0,t?-.12:0),n.side("paint",[le.wreckDark,le.wreck,le.wreckDark],[[-2.15,.38],[2.1,.38],[2.2,.7],[2.05,.95],[.95,1.06],[-1.75,1.08],[-2.2,.95]],-.92,.92,.08),n.plan("glass",le.glassDark,Zt(-.8,.8,-1.6,.85),[[1.05,0],[1.42,.2]]),n.plan("paint",le.wreck,Zt(-.62,.62,-1.42,.5,.1),[[1.4,0],[1.5,.04]]),n.cbox("dark",le.wreckRust,0,1,1.45,1.3,.06,.9,0);for(let g of Zc)for(let m of[-1.35,1.35])n.push(g*.7,.33,m,0,0,-g*vo/2).lathe("rubber",[le.rubber,le.steel],[[.34,0],[.34,.22],[0,.2]],8).pop();for(let g of Zc)n.cbox("dark",le.steel,g*.68,.62,2.12,.34,.16,.08,0),n.cbox("dark",le.wreckTail,g*.72,.68,-2.14,.3,.14,.08,0);n.pop();for(let g of[-r*.62,-r*.02,r*.6]){if(t===2&&Math.abs(g)<r*.3)continue;let m=t?s.range(-.8,.8):0;n.push(g+m,.62,3.1+m*.4,s.range(0,1.5),t?s.range(-.5,.5):0);for(let[d,x]of[[[-.7,-.6,-.4],[.7,.6,.4]],[[.7,-.6,-.4],[-.7,.6,.4]],[[0,-.5,.8],[0,.6,-.8]]])n.tube("metal",le.crossRust,d,x,.09,.09,4,!0);n.pop()}for(let g=-r+.4;g<r-.5;g+=.28*.5){if(l(g,.9))continue;let m=S=>{let w=S/.75*vo*2,b=t?.15*Math.sin(S*2):0;return[S+.1*Math.sin(w*2),1.34+b+Math.cos(w)*.36,1.3+Math.sin(w)*.36]},d=m(g),x=m(g+.14),y=.016,_=d.map((S,w)=>new H(...d)),v=[new H(...d),new H(...x),new H(x[0],x[1]+y,x[2]+y),new H(d[0],d[1]+y,d[2]+y)];n.emit("metal",[[v[0],v[1],v[2],le.wire],[v[0],v[2],v[3],le.wire],[v[0],v[2],v[1],le.wire],[v[0],v[3],v[2],le.wire]])}if(t<2)for(let[g,m]of[[-r*.36,-1.35],[-r*.36+.75,-1.5]])n.push(g,t?.3:0,m,.4,t&&g<-r*.33?vo/2:0).lathe("metal",[le.drumRust,le.drumRustLight,le.drumRust,le.drumLid],[[.3,0],[.3,.42],[.32,.45],[.3,.88],[0,.86]],9).pop();for(let g of Zc){let m=t===2||t===1&&g<0,d=t===2?g<0?1.35:.5:t===1&&g<0?.22:0;n.push(g*(r-.1),0,-.55,0,t===2&&g<0?-d:0,t===2&&g<0?0:g*d),n.cbox("conc",le.mastFoot,0,0,0,.7,.3,.7,.05),n.tube("dark",le.gunmetal,[0,.3,0],[0,5.5,0],.1,.075,6),n.cbox("dark",le.gunmetal,0,5.4,0,1.5,.1,.1,0);for(let x of Zc)n.push(x*.45,5.45,.06,0,.5).cbox("dark",le.gunmetal,0,0,0,.66,.46,.24,.05),n.cbox(m?"glass":"glow",m?le.glassDark:$c,0,.05,.13,.54,.34,.03,0),n.pop();m||(n.halo($c,.8,0,5.65,.35,1.3,.007),n.shaft($c,.07,[0,5.6,.3],[-g*e*.16,.2,17],.5,5,16)),n.pop(),m||n.throwLight($c,.13,g*r*.6,3,r*.75,24)}if(n.shadow(0,.4,r+.6,2.4,t===2?.3:.55),t===2)for(let g=0;g<26;g++){let m=s.range(-r*.8,r*.8);n.push(m,0,s.range(-3,3.2),s()*3,s.range(-.3,.3)).cbox(s()<.6?"conc":"dark",s.pick([le.debrisA,le.debrisB,le.debrisC]),0,0,0,s.range(.15,.55),s.range(.08,.28),s.range(.15,.5),0).pop()}return n.occlude(.25,.7).done()}var K2=[-1,1],J2=Math.PI,j2=le.relayLit,Q2=le.relayOut;function hf(){let i=new Vt,e=le.boxGrey,t=le.boxGreyDark;i.shadow(0,0,1.2,.9,.6),i.cbox("conc",le.boxPlinth,0,0,0,1.5,.18,.85,.03),i.cbox("paint",[e,t],0,.18,0,1.25,1.4,.58,.05),i.plan("paint",t,Zt(-.7,.7,-.36,.4),[[1.56,0],[1.62,0],[1.7,.12]],{cap:e});for(let n of K2){i.cbox("paint",le.boxDoor,n*.3,.3,.3,.54,1.16,.03,0);for(let s=0;s<3;s++)i.cbox("dark",le.pitch,n*.3,1.12+s*.08,.32,.34,.03,.02,0)}i.cbox("metal",le.steel,.07,.8,.33,.05,.22,.05,0),i.cbox("paint",le.boxSign,-.3,.62,.32,.2,.2,.012,0),i.push(.95,0,-.05).lathe("dark",[le.gunmetal,le.gunmetal,le.gunmetal],[[.17,0],[.17,.3],[.07,.38],[.055,4.7]],7).pop(),i.tube("dark",le.gunmetal,[.95,.5,-.05],[.6,.5,-.05],.05,.05,5),i.push(.95,4.7,-.05).lathe("dark",le.gunmetal,[[.05,0],[.2,.06],[.2,.1]],8).pop(),i.push(.95,5.2,-.05).lathe("dark",[le.gunmetal,le.hullDeep],[[.27,0],[.08,.16],[0,.18]],8).pop();for(let n=0;n<4;n++){let s=n*J2/2+.4;i.tube("dark",le.gunmetal,[.95+Math.cos(s)*.2,4.78,-.05+Math.sin(s)*.2],[.95+Math.cos(s)*.2,5.22,-.05+Math.sin(s)*.2],.015,.015,3)}for(let[n,s]of[["lit",j2],["dark",Q2]])i.bone(n,"root",.95,5,-.05),i.push(.95,4.8,-.05).lathe("glow",s,[[.13,0],[.16,.2],[.11,.4],[0,.42]],7).pop(),i.cbox("glow",s,.3,1.36,.325,.12,.05,.02,0),i.halo(s,n==="lit"?.9:.75,.95,5,-.05,1.2,.011),i.pool(s,.17,.7,.2,4,4,.2);return i.occlude(.14).done()}var o0=Math.PI;function uf(i,{r:e,y:t}){let n=new Vt,s=(o,l)=>[Math.sin(o)*l,t+.03,Math.cos(o)*l],r=o=>new ge(le.markAmber).multiplyScalar(o),a=(o,l,c,h,f,u=1)=>{for(let p=0;p<u;p++){let g=o+(l-o)*p/u,m=o+(l-o)*(p+1)/u;n.fxTri([s(g,c),s(m,c),s(m,h)],[[0,0],[0,0],[0,0]],6,f),n.fxTri([s(g,c),s(m,h),s(g,h)],[[0,0],[0,0],[0,0]],6,f)}};for(let o=0;o<30;o++){let l=o/30*o0*2,c=o0/30,h=.74;a(l-c,l+c,e,e+.16,r(.55),2);let f=c*h;a(l-f,l-f+.012,e+.5,e+2.6,r(.34)),a(l+f-.012,l+f,e+.5,e+2.6,r(.34)),a(l-f,l+f,e+2.6,e+2.72,r(.34)),n.fxTri([s(l-f*.4,e+1.3),s(l+f*.4,e+1.3),s(l,e+1.95)],[[0,0],[0,0],[0,0]],6,r(.22)),n.push(...s(l,e-.3),l).cbox("dark",le.gunmetal,0,-.03,0,.34,.1,.2,0).cbox("glowS",le.markAmber,0,.07,0,.2,.02,.09,0).pop()}return n.done()}var l0={id:"unit.anvil",note:"\u94C1\u7827\uFF1A\u5C65\u5E26\u70AE\u8F66\uFF0C\u5835\u8DEF\u53E3\u3002\u53C8\u5BBD\u53C8\u65B9\uFF0C\u957F\u70AE\u4F38\u51FA\u8F66\u5934\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},cloth:{name:"\u5E06\u5E03",color:"canvas"},lamp:{name:"\u8F66\u706F",color:"headlight"},tail:{name:"\u5C3E\u706F",color:"tailRed"},turret:{name:"\u70AE\u5854\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},gunLength:{name:"\u70AE\u7BA1\u957F\u5EA6",v:1,min:.6,max:1.5,step:.01},gunThick:{name:"\u70AE\u7BA1\u7C97\u7EC6",v:1,min:.6,max:1.8,step:.01},skirt:{name:"\u4FA7\u88D9\u677F\u9AD8\u5EA6",v:1,min:.5,max:1.3,step:.01},teamArea:{name:"\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:1.6,step:.01},lampHalo:{name:"\u8F66\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},lampThrow:{name:"\u8F66\u706F\u7167\u5730\u4EAE\u5EA6",v:.34,min:0,max:1,step:.01},tailPool:{name:"\u5C3E\u706F\u7167\u5730\u4EAE\u5EA6",v:.07,min:0,max:.5,step:.01}}};var c0={id:"unit.rain",note:"\u8FDE\u67B7\uFF1A\u516D\u8F6E\u706B\u7BAD\u8F66\u3002\u7EC6\u957F\u5361\u8F66\uFF0C\u540E\u9762\u4E00\u4E2A\u62AC\u8D77\u4E00\u89D2\u7684\u65B9\u5F62\u53D1\u5C04\u7BB1\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},cloth:{name:"\u5E06\u5E03",color:"canvas"},lamp:{name:"\u8F66\u706F",color:"headlight"},tail:{name:"\u5C3E\u706F",color:"tailRed"},warn:{name:"\u8B66\u793A\u706F",color:"warnAmber"},box:{name:"\u53D1\u5C04\u7BB1\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},tube:{name:"\u53D1\u5C04\u7BA1\u7C97\u7EC6",v:1,min:.6,max:1.15,step:.01},teamArea:{name:"\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:1.4,step:.01},lampHalo:{name:"\u8F66\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},lampThrow:{name:"\u8F66\u706F\u7167\u5730\u4EAE\u5EA6",v:.32,min:0,max:1,step:.01},warnHalo:{name:"\u8B66\u793A\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},warnPool:{name:"\u8B66\u793A\u706F\u7167\u5730\u4EAE\u5EA6",v:.13,min:0,max:.6,step:.01}}};var h0={id:"unit.wick",note:"\u706F\u82AF\uFF1A\u4E09\u4E2A\u4EBA\u3002\u673A\u67AA\u624B\u62B1\u7740\u52A0\u7279\u6797\u3001\u80CC\u7740\u5706\u5F39\u9F13\uFF1B\u6B65\u67AA\u624B\u6700\u7626\uFF1B\u73ED\u957F\u80CC\u7535\u53F0\uFF0C\u5929\u7EBF\u4E0A\u6709\u4E00\u5C0F\u9762\u961F\u4F0D\u8272\u7684\u65D7\u3002",params:{jacket:{name:"\u519B\u670D",color:"hullOlive"},deep:{name:"\u88E4\u5B50",color:"hullOliveDark"},helmetCol:{name:"\u5934\u76D4",color:"helmetPale"},pack:{name:"\u80CC\u5305\u3001\u7535\u53F0",color:"canvas"},metal:{name:"\u67AA\u7684\u6697\u90E8",color:"gunmetal"},gunBody:{name:"\u67AA\u8EAB",color:"gunGrey"},barrel:{name:"\u67AA\u7BA1",color:"gunPale"},steel:{name:"\u5929\u7EBF\u3001\u7B8D",color:"steel"},drum:{name:"\u673A\u67AA\u624B\u80CC\u4E0A\u7684\u5F39\u9F13",color:"steel"},drumLid:{name:"\u5F39\u9F13\u76D6",color:"gunmetal"},brass:{name:"\u5F39\u94FE",color:"brass"},lantern:{name:"\u63D0\u706F",color:"lantern"},size:{name:"\u4EBA\u7684\u5927\u5C0F\uFF081 = \u771F\u4EBA\uFF09",v:1.25,min:1,max:1.6,step:.01},helmet:{name:"\u5934\u76D4\u5927\u5C0F",v:1.06,min:.8,max:1.6,step:.01},gun:{name:"\u67AA\u7684\u5927\u5C0F",v:1.3,min:.8,max:1.6,step:.01},gunnerWide:{name:"\u673A\u67AA\u624B\u7684\u5BBD\u5EA6",v:1.22,min:1,max:1.6,step:.01},riflemanSlim:{name:"\u6B65\u67AA\u624B\u7684\u5BBD\u5EA6",v:.86,min:.7,max:1.2,step:.01},drumSize:{name:"\u5F39\u9F13\u5927\u5C0F",v:1.05,min:.7,max:1.5,step:.01},aerial:{name:"\u73ED\u957F\u5929\u7EBF\u957F\u5EA6\uFF08\u7C73\uFF09",v:1.5,min:.6,max:2.4,step:.01},teamBand:{name:"\u80A9\u4E0A\u961F\u4F0D\u8272\u7684\u9AD8\u5EA6",v:1,min:.4,max:1.9,step:.01},lanternHalo:{name:"\u63D0\u706F\u5149\u6655\u4EAE\u5EA6",v:.8,min:0,max:3,step:.01},lanternSize:{name:"\u63D0\u706F\u5149\u6655\u5927\u5C0F\uFF08\u7C73\uFF09",v:.3,min:.1,max:1,step:.01},lanternPool:{name:"\u63D0\u706F\u7167\u5730\u4EAE\u5EA6",v:.05,min:0,max:.6,step:.01},ring:{name:"\u811A\u4E0B\u961F\u4F0D\u8272\u5706\u73AF\u7684\u6D53\u6DE1",v:.08,min:0,max:1,step:.01},field:{name:"\u4E09\u4EBA\u4E4B\u95F4\u961F\u4F0D\u8272\u4E09\u89D2\u7684\u6D53\u6DE1",v:.05,min:0,max:.3,step:.005}}};var u0={id:"unit.owl",note:"\u6E38\u96BC\uFF1A\u53CC\u6DB5\u9053\u65CB\u7FFC\u673A\u3002\u4E24\u4E2A\u5927\u6DB5\u9053\u52A0\u4E00\u6839\u7EC6\u5C3E\u6881\uFF0C\u673A\u5934\u63A2\u7167\u706F\u659C\u7740\u7167\u5411\u524D\u65B9\u7784\u51C6\u7684\u5730\u65B9\uFF0C\u4E0D\u5782\u76F4\u5411\u4E0B\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},beam:{name:"\u63A2\u7167\u706F",color:"searchlight"},duct:{name:"\u6DB5\u9053\u534A\u5F84\uFF08\u7C73\uFF09",v:2.2,min:1.6,max:2.6,step:.01},ductOut:{name:"\u6DB5\u9053\u79BB\u673A\u8EAB\u7684\u8DDD\u79BB\uFF08\u7C73\uFF09",v:2.6,min:2.2,max:3.4,step:.01},teamArea:{name:"\u673A\u80CC\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:2,step:.01},navHalo:{name:"\u822A\u706F\u5149\u6655\u4EAE\u5EA6",v:.6,min:0,max:2,step:.01},beamPool:{name:"\u63A2\u7167\u706F\u7167\u5730\u4EAE\u5EA6",v:.34,min:0,max:1,step:.01},beamShaft:{name:"\u5149\u67F1\u4EAE\u5EA6",v:.17,min:0,max:.3,step:.005}}};var f0={id:"foe.boss",note:"\u566C\u706F\u8005\uFF1A\u56DB\u80A2\u7740\u5730\u7684\u9ED1\u5C71\uFF0C\u80A9\u9AD8 14 \u7C73\u3001\u957F 26 \u7C73\u3002\u80CC\u4E0A\u63D2\u7740\u62D4\u4E0B\u6765\u7684\u8DEF\u706F\uFF0C\u957F\u7740\u788E\u8DEF\u9762\uFF1B\u5589\u5499\u5230\u809A\u5B50\u88C2\u5F00\uFF0C\u91CC\u9762\u662F\u7089\u706B\u3002",params:{hide:{name:"\u76AE",color:"bossHide"},hideTop:{name:"\u671D\u4E0A\u7684\u76AE",color:"bossHideTop"},rib:{name:"\u808B\u6761",color:"bossRib"},tooth:{name:"\u7259\u548C\u722A",color:"bossTooth"},slab:{name:"\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u9762",color:"bossSlab"},slabPale:{name:"\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u7F18\u77F3",color:"bossSlabPale"},lane:{name:"\u8DEF\u9762\u4E0A\u7684\u8F66\u9053\u7EBF",color:"bossLane"},pole:{name:"\u706F\u6746",color:"bossPole"},poleRust:{name:"\u9508\u706F\u6746",color:"bossPoleRust"},lampHead:{name:"\u706D\u4E86\u7684\u706F\u5934",color:"bossLampHead"},cable:{name:"\u65AD\u7535\u7EBF",color:"bossCable"},fire:{name:"\u7089\u706B",color:"furnace"},fireCore:{name:"\u7089\u706B\u7167\u5728\u5730\u4E0A\u7684\u4E2D\u5FC3",color:"lantern"},size:{name:"\u6574\u4F53\u5927\u5C0F\uFF081 = \u80A9\u9AD8 14 \u7C73\uFF09",v:1,min:.7,max:1.3,step:.01},lamps:{name:"\u80CC\u4E0A\u706F\u6746\u6570\u91CF",v:15,min:0,max:15,step:1},lampLength:{name:"\u706F\u6746\u957F\u5EA6",v:1,min:.5,max:1.6,step:.01},lampThick:{name:"\u706F\u6746\u7C97\u7EC6",v:1,min:.5,max:2,step:.01},wound:{name:"\u80F8\u53E3\u88C2\u53E3\u5BBD\u5EA6",v:1,min:.6,max:1.5,step:.01},firePool:{name:"\u7089\u706B\u7167\u5730\u4EAE\u5EA6",v:.42,min:0,max:1.5,step:.01},fireLit:{name:"\u7089\u706B\u7167\u5728\u56DB\u80A2\u5185\u4FA7\u7684\u4EAE\u5EA6",v:.4,min:0,max:2,step:.01},edge:{name:"\u6697\u5904\u7684\u8F6E\u5ED3\u4EAE\u5EA6",v:.14,min:0,max:.6,step:.01},lump:{name:"\u76AE\u80A4\u8D77\u4F0F",v:.3,min:0,max:.6,step:.01},tris:{name:"\u8EAB\u4F53\u7684\u4E09\u89D2\u5F62\u4E0A\u9650",v:4850,min:800,max:5400,step:10}}};var d0={"unit.anvil":[Qu,l0],"unit.rain":[ef,c0],"unit.wick":[tf,h0],"unit.owl":[nf,u0],"foe.brute":[rf],"foe.spitter":[af],"foe.boss":[lf,f0],"prop.barricade":[cf],"prop.relay":[hf],"landmark.respawn":[uf]};function p0(i,e={},t){let[n,s]=d0[i];return n(e0(s,t),e)}var _0=1,rb=4095,ab=5e3,ob=4e3,lb=5e3;var m0=i=>i>>>1^-(i&1);var cb=i=>{let{team:e,...t}=i;return JSON.stringify(t)};function g0(i,e,t,n){let{n:s,at:r}=i,a=(c,h,f=s)=>e[c+h]|e[c+f+h]<<8,o=(c,h,f,u,p)=>{let g=r[c+u],m=0;for(let d=0;d<s;d++)m=m+m0(a(g,d))<<16>>16,h[d*f+u]=p(m)},l=n.get(i);if(!l){let c=new Et,h=(_,v,S,w=!1)=>c.setAttribute(_,new wt(v,S,w)),f=new Float32Array(s*3),u=t?3:4,p=new Float32Array(s*u),g=new Uint8Array(s*4),m=new Uint8Array(s*4);for(let _=0;_<3;_++)o("p",f,3,_,v=>v*i.step);if(h("position",f,3),t){let _=new Float32Array(s*3);for(let v=0;v<3;v++)o("n",_,3,v,S=>S/lb);h("normal",_,3)}else{let _=new Int8Array(s*4);for(let v=0;v<3;v++)for(let S=0;S<s;S++)_[S*4+v]=e[r["n"+v]+S]<<24>>24;h("normal",_,4,!0)}for(let _=0;_<u;_++)o("e",p,u,_,v=>v/(t?ob:ab));h(t?"aF":"aS",p,u);for(let _=0;_<4;_++)for(let v=0;v<s;v++)g[v*4+_]=e[r["i"+_]+v],m[v*4+_]=e[r["w"+_]+v];h("skinIndex",g,4),h("skinWeight",m,4,!0);let d=new Uint16Array(i.i),x=0;for(let _=0;_<i.i;_++){let v=x-a(r.index,_,i.i)&65535;d[_]=v,v===x&&x++}c.setIndex(new wt(d,1));let y=new Float32Array(s*3);{let _=new Int32Array(s);for(let v=0;v<3;v++){let S=0,w=r["c"+v];for(let b=0;b<s;b++){S=S+m0(a(w,b))<<16>>16,_[b]+=S;let M=_[b]/rb;y[b*3+v]=M*M*i.gain}}}c.boundingSphere=new cn(new H(i.ball[0],i.ball[1],i.ball[2]),i.ball[3]),n.set(i,l={g:c,col:y})}return l}var x0=({g:i,col:e},t,n,s)=>{let r=new Et;for(let[o,l]of Object.entries(i.attributes))r.setAttribute(o,l);r.setIndex(i.index),r.boundingSphere=i.boundingSphere;let a=e;if(t.at.team!==void 0&&s){let o=new ge(s),l=[o.r,o.g,o.b],c=t.at.team;a=e.slice();for(let h=0;h<t.n;h++)if(n[c+h])for(let f=0;f<3;f++)a[h*3+f]=e[h*3+f]*l[f]}return r.setAttribute("color",new wt(a,3)),r},v0=new Map;function y0(i,e,t){let n=i.dir[e]?.[cb(t)];if(!n)return null;let s=i.bytes,r=l=>new H(l[2],l[3],l[4]),a=x0(g0(n.body,s,!1,v0),n.body,s,t.team),o=n.fx?x0(g0(n.fx,s,!0,v0),n.fx,s,t.team):null;return{g:a,fg:o,mat:n.mat,rest:n.rest,at:n.at,par:n.par,bones:n.bones.map(l=>({name:l[0],parent:l[1],at:r(l)})),inv:n.bones.map(l=>new qe().makeTranslation(-l[2],-l[3],-l[4])),tris:n.tris,fxTris:n.fxTris}}var Kc=new Map,Jc=new Map,hb=(i,e)=>i+JSON.stringify(e),df=null,ff={baked:0,live:0,missing:[]};function ci(i,e={}){let t=hb(i,e),n=Kc.get(t);return n||(df&&!Jc.has(i)&&(n=y0(df,i,e)),n?ff.baked++:(ff.live++,ff.missing.push(t),n=p0(i,e,Jc.get(i))),Kc.set(t,n),n)}function pf(i,e){e?Jc.set(i,e):Jc.delete(i);for(let t of[...Kc.keys()])t.startsWith(i+"{")&&Kc.delete(t)}async function b0(i=8e3){if(new URLSearchParams(globalThis.location?.search??"").get("bake")==="0"||typeof DecompressionStream>"u")return!1;let e=typeof document>"u"?null:document.querySelector("script[data-pack=models]"),t=!e;e?.addEventListener("error",()=>{t=!0});for(let c=performance.now();!globalThis.LSPACK?.models;){if(t||performance.now()-c>i)return!1;await new Promise(h=>setTimeout(h,15))}let{version:n,data:s}=globalThis.LSPACK.models;if(n!==_0)return console.warn("\u70D8\u7119\u5305\u7248\u672C\u4E0D\u5BF9\uFF0C\u6539\u4E3A\u73B0\u573A\u751F\u6210"),!1;let r=atob(s),a=new Uint8Array(r.length);for(let c=0;c<a.length;c++)a[c]=r.charCodeAt(c);globalThis.LSPACK.models=null;let o=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()),l=new DataView(o.buffer).getUint32(0,!0);return df={dir:JSON.parse(new TextDecoder().decode(o.subarray(4,4+l))),bytes:o.subarray(4+l)},!0}var mf=i=>{Gc.value=i},ub=[-1,1],qi=Math.PI,Mi=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)},Gn=(i,e,t,n)=>Mi((i-e)/(t-e))*(1-Mi((i-t)/(n-t))),gf=i=>{for(let e of Object.values(i))e.position.copy(e.userData.p0),e.rotation.copy(e.userData.r0)};function fb(i=bs.me){let e=li(ci("unit.anvil",{team:i})),t=e.userData,n=t.parts;return t.muzzles=ub.map(s=>{let r=new _t;return r.position.set(...t.at.muzzle),(s<0?n.barrelL:n.barrelR).add(r),r}),t.fire=(s,r)=>{let a=s?n.barrelR:n.barrelL;a.position.z=a.userData.p0.z-.65*Gn(r,0,.05,.5),n.turret.position.z=n.turret.userData.p0.z-.05*Gn(r,0,.05,.3)},t.links=["linkFL","linkRL","linkFR","linkRR"].map(s=>n[s]),e}function db(i=bs.me){let e=li(ci("unit.rain",{team:i})),t=e.userData,n=t.parts;return t.wheels=Object.keys(n).filter(s=>s.startsWith("wheel")).map(s=>n[s]),t.roll=(s,r=0)=>t.wheels.forEach((a,o)=>a.rotation.set(s/.63,o<2?r:0,0,"YXZ")),t.fire=s=>{n.box.rotation.x=-.5-.05*Gn(s,0,.06,.4)},t.muzzle=new _t,t.muzzle.position.set(...t.at.muzzle),n.box.add(t.muzzle),t.breech=new _t,t.breech.position.set(...t.at.breech),n.box.add(t.breech),e}function pb(i=bs.me){let e=li(ci("unit.wick",{team:i})),t=e.userData,n=t.parts,s=(u,p)=>{let g=new _t;return g.position.set(...u),p.add(g),g};t.soldiers=Gs.map((u,p)=>({role:s0[p],root:n["m"+p],body:n[`m${p}body`],torso:n[`m${p}torso`],arms:n[`m${p}arms`],legs:["L","R"].map(g=>[n[`m${p}thigh${g}`],n[`m${p}shin${g}`]]),kneels:!!Gs[p][2],muzzle:s(t.at.muzzle[p],n[`m${p}arms`])}));let r=t.at.size,a=n.m0arms,o=(u,p,g,m,d)=>{let x=new H(m,d,0).normalize(),y=new H(0,0,-1);return{p:new H(u,p-.92,g).multiplyScalar(r),q:new qt().setFromRotationMatrix(new qe().makeBasis(new H().crossVectors(y,x),y,x))}},l={gat:o(-.6,1,-.8,.8,.6),rifle:o(.42,.95,-.74,-.62,.78)},c=new H,h=u=>(u=Math.min(1,Math.max(0,u)),u*u*(3-2*u)),f=(u,p)=>{let g=n[u],m=l[u],d=Math.sin(p*Math.PI)*r;c.copy(g.userData.p0).sub(a.userData.p0).applyQuaternion(a.quaternion).add(a.position),g.position.copy(c).lerp(m.p,p),g.position.y+=.75*d,g.position.x+=(u==="gat"?.35:-.35)*d,g.quaternion.copy(a.quaternion).slerp(m.q,p)};return t.gatling={muzzle:s(t.at.big,n.m0arms),eject:s(t.at.eject,n.m0arms),spin:u=>{n.barrels.rotation.z=u*38},deploy:u=>{f("rifle",h(u*2)),f("gat",1-h((u-.25)/.75)),n.belt.scale.setScalar(Math.max(.001,h((u-.7)/.3))),n.stand.scale.setScalar(Math.max(.001,h((u-.7)/.3)))}},t.gesture=u=>{n.sign.rotation.set(-1.5*u,0,-.5*u)},t.pose=(u,p="aim",g=-1)=>t.soldiers.forEach((m,d)=>{if(g>=0&&g!==d)return;let x=p==="gatling"||p==="aim"&&m.kneels,y=p==="walk",_=u*7.5+d*1.9,v=Math.sin(_);m.body.position.y=x?-.42*t.at.size:y?.04*Math.abs(v):0,m.legs.forEach(([S,w],b)=>{let M=b?-1:1;x?(S.rotation.x=b?.15:-1.45,w.rotation.x=b?1.35:1.45):y?(S.rotation.x=-.62*v*M,w.rotation.x=.75*Math.max(0,Math.cos(_)*M)):(S.rotation.x=b?.2:-.22,w.rotation.x=.1)}),m.torso.rotation.set(y?.2:x?.1:.13,y?.12*v:0,0),m.arms.rotation.x=y?.22:p==="stand"?.28:x?-.07:-.1,p==="gatling"&&!d&&(m.torso.rotation.x=.06),d||(t.gatling.deploy(p==="gatling"?1:0),t.gatling.spin(p==="gatling"?u:0))}),t.gesture(0),t.pose(0,"aim"),e}function mb(i=bs.me){let e=li(ci("unit.owl",{team:i})),t=e.userData,n=t.parts;for(let s of["podL","podR"])t[s]=new _t,t[s].position.set(...t.at[s]),n.body.add(t[s]);return t.rotors=[n.rotorL,n.rotorR],t.spin=s=>{n.rotorL.rotation.y=s*24,n.rotorR.rotation.y=-s*24},t.setLight=(s,r,a)=>{n.ground.scale.setScalar(.001);let o=s-1.15,l=Math.max(.5,r-.8);n.beam.rotation.x=-Math.atan2(o,l),n.beam.scale.set(a,Math.hypot(o,l),a)},t.setAltitude=s=>{n.ground.position.y=-s,n.beam.scale.set(3.4,s-.8,3.4)},t.setAltitude(12),t.fx.frustumCulled=!1,t.lean=(s,r)=>{n.body.rotation.set(s,0,r)},t.muzzle=new _t,t.muzzle.position.set(...t.at.muzzle),n.gun.add(t.muzzle),e}function S0(i){let e=i.userData,t=e.parts;return{P:t,leg:(r,a,o)=>{t["thigh"+r].rotation.x+=a,t["shin"+r].rotation.x+=o},arm:(r,a,o,l=0)=>{t["arm"+r].rotation.x+=a,t["fore"+r].rotation.x+=o,t["arm"+r].rotation.z+=(r==="L"?-1:1)*l}}}function gb(){let i=li(ci("foe.brute")),e=i.userData,{P:t,leg:n,arm:s}=S0(i);return e.pose=(r,a="walk")=>{if(gf(t),a==="walk"){let o=r*4.2,l=Math.sin(o),c=Math.cos(o);n("L",-.5*l,.55*Math.max(0,c)),n("R",.5*l,.55*Math.max(0,-c)),s("L",.42*l,-.12-.15*c),s("R",-.42*l,-.12+.15*c),t.hips.position.y+=.05*Math.abs(c)-.03,t.spine.rotation.set(.06+.04*Math.cos(2*o),.14*l,.07*l),t.head.rotation.set(-.08,-.12*l,0)}if(a==="attack"){let o=r%1.3,l=Gn(o,0,.5,.68),c=Gn(o,.6,.7,1.25);t.spine.rotation.x=-.45*l+.4*c,s("L",-2.5*l-.55*c,-.5*l,.15*l),s("R",-2.5*l-.55*c,-.5*l,.15*l),t.head.rotation.x=-.3*c,n("L",-.25,.3),n("R",.3,.15)}if(a==="die"){let o=Mi(r/.9);t.hips.position.y-=.58*o,t.hips.rotation.x=1.25*o,t.hips.position.z+=.4*o,n("L",.2*o,.5*o),n("R",-.1*o,.2*o),s("L",-1.1*o,-.2*o,.5*o),s("R",-.4*o,.2*o,.7*o),t.head.rotation.set(-.4*o,.5*o,0)}},e.pose(0),i}function xb(){let i=li(ci("foe.spitter")),e=i.userData,{P:t,leg:n,arm:s}=S0(i);return e.muzzle=new _t,e.muzzle.position.set(...e.at.muzzle),t.head.add(e.muzzle),e.pose=(r,a="walk")=>{if(gf(t),a==="walk"){let o=r*5,l=Math.sin(o),c=Math.cos(o);n("L",-.6*l,.8*Math.max(0,c)),n("R",.6*l,.8*Math.max(0,-c)),s("L",.35*l-.2,-.3),s("R",-.35*l-.2,-.3),t.hips.position.y+=.04*Math.abs(c),t.spine.rotation.set(-.12,.16*l,.08*c),t.head.rotation.set(.1,0,.1*l)}if(a==="attack"){let o=r%1.5,l=Gn(o,0,.7,.85),c=Gn(o,.78,.88,1.4);t.spine.rotation.x=-.45*l+.5*c,t.head.rotation.x=-.5*l+.35*c,t.spine.scale.setScalar(1+.12*l),s("L",.5*l-.9*c,-.4,.7*l),s("R",.5*l-.9*c,-.4,.7*l),n("L",-.35,.4),n("R",.3,.2)}else t.spine.scale.setScalar(1);if(a==="die"){let o=Mi(r/.8);t.hips.position.y-=.78*o,t.hips.rotation.x=-1.4*o,n("L",-.3*o,.8*o),n("R",.15*o,.2*o),s("L",-.6*o,0,.9*o),s("R",.1*o,0,.7*o),t.head.rotation.x=-.3*o,t.spine.scale.setScalar(1-.22*o)}},e.pose(0),i}function vb(i,e,t,n){let s=i,r=e;for(let a=0;a<14;a++){let o=0,l=0;for(let c of Be.buildings){let h=Math.max(c.x0-s,0,s-c.x1),f=Math.max(c.z0-r,0,r-c.z1);if(h>=t||f>=t)continue;let u=Math.hypot(h,f);if(!(u>=t))if(u<.01){let p=s-c.x0,g=c.x1-s,m=r-c.z0,d=c.z1-r,x=Math.min(p,g,m,d);x===p?o-=x+1:x===g?o+=x+1:x===m?l-=x+1:l+=x+1}else o+=(s<c.x0?-h:h)/u*(t-u),l+=(r<c.z0?-f:f)/u*(t-u)}if(Math.hypot(o,l)<.05)break;s+=o*.6,r+=l*.6}n.x=s-i,n.z=r-e}var M0=Gi.time==="day"?.5:1;function _b(){let i=li(ci("foe.boss")),e=i.userData,t=e.parts,n=e.at.size,s=ju.boss.userData.glow,r=new ge(e.at.fire),a=Math.sin,o=Math.cos,l=Math.max,c=Math.min,h=(U,ae)=>{let z=new _t;return z.position.set(...U),ae.add(z),z},f=()=>new H,u=()=>new qt,p=()=>new qe,g=0,m=Object.keys(t).filter(U=>U.startsWith("lamps")).map(U=>[+U[5],t[U]]);e.heat=U=>{U*=1+.22*g,s.copy(r).multiplyScalar(U);let ae=l(.001,c(1.35,U));t.floor.scale.set(ae*M0,1,ae*M0)},e.setStage=U=>{g=U;for(let[ae,z]of m)z.scale.setScalar(ae<U?1e-4:1)},e.muzzle=h(e.at.muzzle,t.head),e.furnace=h(e.at.furnace,t.chest);let d=(U,ae,z,ie)=>{let ee=t[ae].userData.p0.clone(),de=t[z].userData.p0.clone(),Se=t[ie].userData.p0.clone(),Me=f().crossVectors(de,Se).normalize(),Ue=Math.acos(c(1,l(-1,de.dot(Se)/de.length()/Se.length())));return{hang:t[U],up:t[ae],low:t[z],end:t[ie],S:ee,a:de,b:Se,h:Me,la:de.length(),lb:Se.length(),rest:Ue,at:f(),home:f()}},x=[d("chest","armL","foreL","handL"),d("chest","armR","foreR","handR")],y=[d("hips","thighL","shinL","footL"),d("hips","thighR","shinR","footR")],_=[...x,...y];e.hands=[0,1].map(U=>h([0,-1.5*n,1.5*n],x[U].end)),e.feet=[0,1].map(U=>h([0,-.95*n,.9*n],y[U].end));let v=f(),S=f(),w=f(),b=u(),M=u(),A=u(),R=p(),N=new H(0,1,0),C=U=>{R.identity();let ae=[];for(let z=U;z&&z!==t.root;z=z.parent)ae.push(z);for(let z=ae.length-1;z>=0;z--)ae[z].updateMatrix(),R.multiply(ae[z].matrix);return R};i.updateMatrixWorld(!0);for(let U of _)C(U.end),U.home.setFromMatrixPosition(R);function G(U,ae=0,z=0){C(U.hang),A.setFromRotationMatrix(R),R.invert(),v.copy(U.at).applyMatrix4(R).sub(U.S);let ie=c(U.la+U.lb-.05,l(Math.abs(U.la-U.lb)+.3,v.length())),ee=Math.acos(c(1,l(-1,(ie*ie-U.la*U.la-U.lb*U.lb)/(2*U.la*U.lb))))-U.rest;M.setFromAxisAngle(U.h,ee),S.copy(U.b).applyQuaternion(M).add(U.a),U.up.quaternion.setFromUnitVectors(S.normalize(),w.copy(v).normalize()),U.low.quaternion.copy(M),A.multiply(U.up.quaternion).multiply(M).invert(),U.end.quaternion.copy(A).multiply(b.setFromAxisAngle(N,ae)),z&&U.end.quaternion.multiply(M.setFromAxisAngle(S.set(1,0,0),z))}e.drawn={x:0,z:0};let D={x:0,z:0},B={x:0,z:0},Y=0,q=1e9,ce=0;function P(){let U=i.rotation.y,ae=Math.hypot(i.position.x-q,i.position.z-ce),z=Xe=>Xe-2*qi*Math.floor(Xe/(2*qi)+.5);q=i.position.x,ce=i.position.z,vb(q,ce,9*n,D);let ie=Math.hypot(D.x,D.z),ee=ie>3?3/ie:1;D.x*=ee,D.z*=ee;let de=ae>8?1:1-Math.exp(-ae/3),Se=o(U),Me=a(U);B.x+=(D.x-B.x)*de,B.z+=(D.z-B.z)*de,e.drawn.x=q+B.x,e.drawn.z=ce+B.z,t.root.position.set(B.x*Se-B.z*Me,0,B.x*Me+B.z*Se),ae>8?Y=U:Y+=z(U-Y)*(1-Math.exp(-ae/7));let Ue=z(U-Y);return Math.abs(Ue)>1.1&&(Y=U-Math.sign(Ue)*1.1),Math.sign(Ue)*c(Math.abs(Ue),1.1)}let F=2*qi/1.9,V=.62,se=2.35*F*V,he=U=>{if(U-=Math.floor(U),U<V)return[se*(.5-U/V),0];let ae=(U-V)/(1-V);return[se*(Mi(ae)-.5),a(qi*Math.pow(ae,.8))]};return e.pose=(U,ae="walk")=>{gf(t);let z=1,ie=.14+.08*a(U*2.3),ee=P(),de=t.hips.position,Se=t.spine.rotation,Me=t.chest.rotation,Ue=t.head.rotation,Xe=[0,0,0,0];for(let Ie of _)Ie.at.copy(Ie.home);if(ae==="attack"&&(ae="strike"),ae==="walk"){let Ie=U*1.9,rt=(Ie-qi/2)/(2*qi),je=Math.exp(-((Ie-qi/2)/qi%1+1)%1*5),Ke=a(Ie),Le=o(Ie);[[x[0],rt,2.1],[x[1],rt+.5,2.1],[y[1],rt-.06,1],[y[0],rt+.44,1]].forEach(([Ye,nt,Dt],xe)=>{let[Ae,O]=he(nt);Ye.at.z+=Ae*n,Ye.at.y+=O*Dt*n,Xe[xe]=O}),de.y+=(.22*o(2*Ie-.6)-.38*je)*n,de.x+=.4*Ke*n,Se.set(.035*a(2*Ie),.07*Le,.05*Ke),Me.set(.03*je,.07*Le,.09*Ke),Ue.set(.12*je-.05,-.13*Le+.05*a(U*.7),-.06*Ke),t.armL.position.y+=.55*Xe[0]*n,t.armR.position.y+=.55*Xe[1]*n}else{let Ie=ae==="rear"?Mi(U/1.6):0,rt=ae==="strike"?U%3.2:0,je=ae==="strike"?Gn(rt,0,1.3,1.78):Ie,Ke=ae==="strike"?Gn(rt,1.62,1.78,3.1):0;if(je||Ke){let Le=a(U*1.4)*.03*je;de.y+=(.9*je-.9*Ke)*n,de.z+=(4.2*je+.8*Ke)*n,t.hips.rotation.x=-.5*je+.04*Ke,Se.set(-.5*je+.06*Ke,0,Le),Me.set(-.42*je+.16*Ke,0,Le),Ue.x=.85*je-.25*Ke,ie=.3+.5*l(je,Ke),z=1+.55*l(je,Ke);let Ye=ae==="rear"?.1*a(U*2.1):0;x.forEach((nt,Dt)=>{let xe=Dt?1:-1;nt.at.lerp(w.set(xe*(4.6+Ye),23+(Dt?Ye:-Ye)*6,5).multiplyScalar(n),je),nt.at.z+=2.2*Ke*n}),y.forEach(nt=>{nt.at.z+=4*je*n})}if(ae==="hurl"){let Le=Gn(U,0,.45,.85),Ye=Gn(U,.5,.88,1.05),nt=Gn(U,.9,1.06,1.9);Se.set(-.1*Ye+.08*nt,-.22*Ye+.3*nt,0),Me.set(-.2*Ye+.14*nt,-.3*Ye+.34*nt,0),Ue.set(.1-.2*nt,.3*Ye,0),de.y+=.5*Ye*n,z=1+.7*l(Le,Ye),ie=.5*nt,x[1].at.lerp(w.set(1.6,6.8,9).multiplyScalar(n),Le).lerp(w.set(6.5,18,.5).multiplyScalar(n),Ye).lerp(w.set(2.6,11,12).multiplyScalar(n),nt)}if(ae==="die"){let Le=Gn(U,0,.5,1.3),Ye=Mi((U-.7)/1.1),nt=Mi((U-1.5)/1.5),Dt=U>1.75?Math.exp(-(U-1.75)*4)*a((U-1.75)*13)*.25:0;de.y+=(.6*Le-4.2*Ye+Dt)*n,de.z+=.8*Ye*n,t.hips.rotation.set(0,0,.1*nt),Se.set(-.16*Le+.06*Ye,.1*nt,.08*nt),Me.set(-.2*Le+.1*Ye,.16*nt,.12*nt),Ue.set(-.5*Le+.5*Ye,.3*nt,.25*nt),ie=.6*Ye;let xe=[[-3.4,1.2,3.4],[2.8,0,4.6]];x.forEach((Ae,O)=>{Ae.at.x+=xe[O][0]*Ye*n,Ae.at.z+=xe[O][2]*Ye*n}),y.forEach((Ae,O)=>{Ae.at.x+=(O?2.2:-2.2)*Ye*n,Ae.at.z-=2*Ye*n}),z=(1+.5*Le)*(1-Mi((U-.9)/2.8))}}if(t.jaw.rotation.x=ie,e.heat(z),ee){let Ie=o(-ee),rt=a(-ee),je=Ke=>{let Le=Ke.x*Ie+Ke.z*rt;Ke.z=Ke.z*Ie-Ke.x*rt,Ke.x=Le};je(de);for(let Ke of y)je(Ke.at);t.hips.rotation.y-=ee,Se.y+=ee*.5,Me.y+=ee*.5}x.forEach((Ie,rt)=>G(Ie,0,.5*(Xe[rt]??0))),y.forEach((Ie,rt)=>G(Ie,-ee,.35*(Xe[3-rt]??0)))},e.setStage(0),e.pose(0),i}var yb={ok:0,hurt:1,broken:2};function _o(i=18){let e=new mn,t={},n=e.userData;return n.parts={},n.setState=s=>{let r=yb[s];t[s]??=(()=>{let a=li(ci("prop.barricade",{w:i,st:r}));return e.add(a),a})();for(let a in t)t[a].visible=a===s;n.state=s,n.body=t[s].userData.body,n.tris=t[s].userData.tris,n.fxTris=t[s].userData.fxTris},n.setState("ok"),e}function yo(){let i=li(ci("prop.relay")),e=i.userData,t=e.parts,n=!0;return e.setLit=s=>{n=s,t.lit.scale.setScalar(s?1:1e-4),t.dark.scale.setScalar(s?1e-4:1)},e.tick=s=>{n||t.dark.scale.setScalar(Math.max(1e-4,Mi((Math.sin(s*qi*1.25)+.55)*2)))},e.setLit(!0),i}function bo(i=15.5,e=.2){return li(ci("landmark.respawn",{r:i,y:e}))}var Mo={tank(i,e,t,n,s){let r=e.pick(ot.tanks),a=e()<.4?2:1;i.push(t,n,s,e()*3),i.box("metal",ot.dark,0,0,0,a*1.7,.5,1.5);for(let o=0;o<a;o++){let l=(o-(a-1)/2)*1.7;i.add("soft","cyl",r,l,.5,0,1.45,1.55,1.45),i.add("soft","cone",r,l,2.05,0,1.45,.3,1.45),i.add("soft","cyl6",ot.dark,l,2.25,0,.45,.14,.45)}i.pop()},ac(i,e,t,n,s){i.push(t,n,s,e.pick([0,0,1.57]));for(let r=0,a=1+Math.floor(e()*2.4);r<a;r++)i.box("metal","#c2bca9",(r-(a-1)/2)*1.35,.12,0,1.15,.85,.8),i.add("metal","cyl",ot.dark,(r-(a-1)/2)*1.35,.97,0,.62,.03,.62);i.pop()},hut(i,e,t,n,s,r){i.box("wall",r,t,n,s,2.7,2.4,2.6),i.box("wall",ot.trim,t,n+2.4,s,3,.14,2.9),i.box("metal",e.pick([ot.shutter,"#6d3f28","#4a5f66"]),t,n,s+1.32,.9,1.9,.06),e()<.5&&Mo.dish(i,e,t+.6,n+2.5,s)},solar(i,e,t,n,s){for(let r=0,a=1+Math.floor(e()*2.5);r<a;r++)i.box("metal",ot.solar,t,n+.45,s+(r-(a-1)/2)*1.5,2.3,.07,1.15,0,.42),i.box("metal",ot.metal,t,n+.42,s+(r-(a-1)/2)*1.5,2.4,.05,1.22,0,.42)},dish(i,e,t,n,s){i.box("metal",ot.dark,t,n,s,.08,.7,.08),i.push(t,n+.85,s,2.2+e()*.8,.9),i.add("metal","cyl","#cfc8b6",0,0,0,1.15,.07,1.15),i.box("metal",ot.dark,0,.05,0,.05,.5,.05),i.pop()},wash(i,e,t,n,s){let a=e.pick([0,1.57,.3]);i.push(t,n,s,a);for(let l of[-1,1])i.box("metal",ot.dark,l*3.6/2,0,0,.08,1.9,.08);i.box("metal",ot.dark,0,1.82,0,3.6,.03,.03);let o=-3.6/2+.35;for(;o<3.6/2-.5;){let l=e.range(.45,.95);i.box("cloth",e.pick(ot.cloth),o+l/2,1.8-e.range(.8,1.3),0,l,e.range(.8,1.2),.03,0,e.range(-.12,.12)),o+=l+.12}i.pop()},shade(i,e,t,n,s){let r=e.pick(ot.awning),a=3.4,o=2.6,l=8,c=e.pick([0,0,1.57]),h=e.range(-.08,.08),f=e()<.4;i.push(t,n,s,c);for(let u of[-1,1])for(let p of[-1,1])i.box("soft",ot.wood,u*a/2*.94,0,p*o/2*.94,.09,2.05,.09);for(let u=0;u<l;u++)i.box("cloth",f||u%2?r:ot.white,(u-l/2+.5)*a/l,2.05,0,a/l,.05,o,0,h);i.box("soft",e.pick(ot.cloth),0,0,0,2,.06,1.5),i.pop()},junk(i,e,t,n,s){for(let r=0,a=2+Math.floor(e()*4);r<a;r++){let o=e.range(.4,.85);i.box("soft",e.pick([ot.crate,ot.wood,"#7d7565","#5f6f70","#8b5a3a"]),t+e.range(-.9,.9),n,s+e.range(-.9,.9),o*1.2,o*e.range(.6,1.1),o,e()*3)}},mat(i,e,t,n,s){i.box("soft",e.pick(ot.cloth),t,n,s,e.range(1.6,2.6),.04,e.range(1,1.7),e()*.5)},mast(i,e,t,n,s){i.box("metal",ot.dark,t,n,s,.07,3.6,.07);for(let r=0;r<4;r++)i.box("metal",ot.dark,t,n+2+r*.4,s,1.4-r*.2,.04,.04)}},bb=["tank","tank","tank","ac","ac","ac","ac","hut","solar","dish","dish","wash","shade","junk","junk","mat","mast"];function xf(i,e,t,n,s,r,a=1){if(e()<(a?.1:.24)){let p=Math.max(3,Math.round(t/1.05)),g=e.pick(["#7f8f94","#8d8a80","#94694c","#6f8288"]);for(let m=0;m<p;m++)i.box("metal",e()<.16?e.pick(["#a05a38","#b0a995","#5f7a84"]):g,(m-(p-1)/2)*t/p,s+.1+m%2*.05,0,t/p*.96,.07,n+.5,0,.012*(m%3-1));a&&Mo.tank(i,e,t*.25,s+.2,n*.2);return}i.box("wall",e.pick(ot.roofs),0,s,0,t-.3,.1,n-.3);let o=e()<.6?ot.trim:r,l=e.range(.55,1);for(let p of[-1,1])i.box("wall",o,0,s,p*(n/2-.15),t+.12,l,.32),i.box("wall",o,p*(t/2-.15),s,0,.32,l,n+.12);let c=Math.max(1,Math.floor((t-2.4)/3.7)),h=Math.max(1,Math.floor((n-2.4)/3.7)),f=[];for(let p=0;p<c;p++)for(let g=0;g<h;g++)f.push([(p-(c-1)/2)*(t-2.4)/c,(g-(h-1)/2)*(n-2.4)/h]);for(let p=f.length-1;p>0;p--){let g=Math.floor(e()*(p+1));[f[p],f[g]]=[f[g],f[p]]}let u=Math.max(1,Math.round(f.length*(a?e.range(.38,.6):.2)));for(let p=0;p<u;p++)Mo[p===0&&a&&t>9&&n>9?"hut":e.pick(bb)](i,e,f[p][0]+e.range(-.35,.35),s+.1,f[p][1]+e.range(-.35,.35),r)}function vf(i,e,t,n,s,r){for(let[a,o,l]of[[t,n/2,0],[n,t/2,Math.PI/2],[n,t/2,-Math.PI/2]]){i.push(0,0,0,l);let c=Math.round(a/3);for(let h=1;h<s;h++)for(let f=0;f<c;f++){let u=(f+.5)*3-a/2,p=e(),g=h*3.2;if(p<.13){i.box("wall",ot.trim,u,g+.35,o+.5,2.5,.14,1.05);let m=e()<.45;if(m)i.box("wall",r,u,g+.49,o+.98,2.5,.72,.1);else{i.box("metal",ot.dark,u,g+1.24,o+.98,2.5,.06,.06);for(let d=0;d<=8;d++)i.box("metal",ot.dark,u-1.22+d*.305,g+.49,o+.98,.035,.78,.035)}for(let d of[-1,1])i.box(m?"wall":"metal",m?r:ot.dark,u+d*1.22,g+.49,o+.5,.07,m?.72:.8,1);e()<.55&&i.box("cloth",e.pick(ot.cloth),u+e.range(-.6,.6),g+.45,o+1.06,e.range(.7,1.1),.85,.04)}else p<.22?i.box("metal","#c6c0ad",u+(e()<.5?-.55:.5),g+.12,o+.22,.85,.55,.42):p<.26&&i.box("cloth",e.pick(ot.cloth),u,g+.2,o+.07,1.1,.9,.04)}i.pop()}}function Xs(i,e,t,n,s=1){let r=e.range(6.2,8.6)*s,a=e.range(0,.9),o=e()*6.283,l=.1,c=t,h=n;for(let _=0;_<5;_++){let v=(_+1)/5,S=t+Math.cos(o)*a*v*v,w=n+Math.sin(o)*a*v*v;i.add("soft","cyl6",_%2?"#8a6f50":"#735a3f",(c+S)/2,l+r*_/5,(h+w)/2,.42-v*.14,r/5+.05,.42-v*.14,_),c=S,h=w}let f=i.parts.leaf??={p:[],n:[],c:[]},u=new ge,p=new H,g=new H,m=new H,d=(..._)=>{g.set(_[3]-_[0],_[4]-_[1],_[5]-_[2]),m.set(_[6]-_[0],_[7]-_[1],_[8]-_[2]),p.crossVectors(g,m).normalize(),p.y<0&&p.negate(),f.p.push(..._);for(let v=0;v<3;v++)f.n.push(p.x,p.y,p.z),f.c.push(u.r,u.g,u.b)},x=l+r,y=11;for(let _=0;_<y;_++){let v=_/y*6.283+e.range(-.2,.2),S=e.range(2.5,3.4)*s,w=_>8&&e()<.6,b=w?-.2:e.range(.35,.95),M=Math.cos(v),A=Math.sin(v),R=C=>[c+M*S*C,x+b*S*.55*C-(w?1.6:1.15)*S*.42*C*C,h+A*S*C];u.set(w?"#8d7440":e.pick(ot.leaf)).multiplyScalar(e.range(.85,1.25));let N=7;for(let C=0;C<N;C++){let G=.08+C/N*.92,D=R(G),B=R(Math.min(1,G+.16)),Y=.78*s*Math.sin(Math.min(1,G*1.15+.16)*2.7)+.06;for(let q of[-1,1])d(...D,...B,D[0]+(B[0]-D[0])*1.5-A*Y*q,D[1]-.24*s,D[2]+(B[2]-D[2])*1.5+M*Y*q)}}}function So(i,e,t,n,s){for(let r=0;r<4;r++)i.add("leaf","rock",e.pick(["#6a7040","#77753f","#59633a"]),t+e.range(-.6,.6)*s,.4*s,n+e.range(-.6,.6)*s,e.range(.9,1.5)*s,e.range(.7,1.1)*s,e.range(.9,1.5)*s,e()*3)}var Qc={crates(i,e){for(let t=0,n=2+Math.floor(e()*4);t<n;t++)i.box("soft",e.pick([ot.crate,"#8f6a42","#b08a58"]),t<3?(t-1)*.95:-.4,t<3?0:.7,e.range(-.15,.15),.85,.7,.75,e.range(-.2,.2))},drums(i,e){for(let t=0;t<3;t++)i.add("metal","cyl",e.pick(["#3f6679","#7a4426","#8a8a7c","#a8402c"]),(t-1)*.72,0,t%2*.3,.62,.92,.62)},bags(i,e){for(let t=0;t<6;t++)i.add("soft","ball1",e.pick(ot.sand),e.range(-.9,.9),.18+(t>3?.3:0),e.range(-.4,.4),.9,.42,.55,e()*3)},rubble(i,e){for(let t=0;t<4;t++)i.box("wall",e.pick(["#a99a80","#96866c","#a8694a"]),e.range(-1,1),0,e.range(-.6,.6),e.range(.3,.8),e.range(.15,.4),e.range(.3,.6),e()*3,e.range(-.3,.3))}};function eh(i,e,t=0){for(let n=0;n<3;n++)for(let s=0;s<5-(n===2);s++)i.add("soft","ball1",e.pick(ot.sand),(s-2+(n%2?.45:0))*.78,.2+n*.32,e.range(-.05,.05),.92,.44,.56,e.range(-.12,.12));i.box("soft",ot.crate,.2,0,-t*1.3||1.2,1.1,.6,.7,.2)}function th(i,e,t){i.box("soft",ot.dark,e-1,.19,t-.5,.09,7.4,.09);for(let n=0;n<4;n++)i.box("cloth","#e0862c",e-.72+n*.5,6.05-n*.05,t-.5+Math.sin(n*1.4)*.12,.52,1.35-n*.12,.03,Math.cos(n*1.4)*.35)}function nh(i,e){i.box("soft","#171412",0,.3,0,1.9,.6,4.3),i.add("soft","hull","#1d1815",0,.9,-.2,1.7,.6,2.4);for(let t=0;t<7;t++)i.box("soft",e.pick(["#231d18","#3a2f26"]),e.range(-2.6,2.6),0,e.range(-3,3),e.range(.4,1.2),e.range(.1,.5),e.range(.4,1),e()*3)}function ih(i,e){let t="#ffffff";for(let o of[-1,1])for(let l of[-1,1])i.box("soft",ot.wood,o*(2.7/2-.08),0,l*(2.1/2-.12),.08,l>0?2.1:2.55,.08);for(let o=0;o<8;o++){let l=(o-4+.5)*.3375;i.box(o%2?"dye":"cloth",o%2?t:ot.white,l,2.3,.05,.3375,.05,2.1+.35,0,.19),i.box(o%2?"dye":"cloth",o%2?t:ot.white,l,1.88,2.1/2+.21,.3375,.27,.04)}i.box("soft",ot.wood,0,0,.15,2.7-.3,.75,1.25);for(let o=0;o<4;o++)for(let l=0;l<2;l++){let c=(o-1.5)*.6,h=-.12+l*.6;i.box("soft","#9a7348",c,.75+(1-l)*.14,h,.56,.16,.54,0,.12),i.box("soft",e.pick(["#a8321f","#c06a1f","#5d7a2c","#c9a03a","#7d2f3f","#6f8a3a"]),c,.86+(1-l)*.14,h,.47,.1,.45,0,.12)}i.box("soft",ot.crate,2.7/2+.35,0,.5,.6,.5,.6,.3)}var w0=i=>Math.floor(i/3)*3;function sh(i,e,t,n,s,r,a={}){let o=r*3.2,{R2:l}=a;if(a.day){let c=a.col??l.pick(e.plaster);if(i.box("facade",c,0,0,0,n,o,s),l()<.6&&i.box("wall",e.trim,0,3.12,0,n+.24,.16,s+.24),xf(i,l,n,s,o,c,!a.plain),a.plain||vf(i,l,n,s,r,c),a.plain)return}if(a.day||(i.box("facade",a.col??t.pick(e.walls),0,0,0,n,o,s),i.box("wall",e.trim,0,3.15,0,n+.5,.2,s+.5)),a.plain)i.box("wall",a.roof??e.roof,0,o,0,n,.4,s);else{a.day||Qm(i,e,t,n,s,o),r>7&&(i.box("facade",e.walls[4],0,o,0,w0(n*.5),6.4,w0(s*.5)),i.box("metal",e.dark,0,o+6.4,0,.2,9,.2),i.add("glow","ball",le.mastRed,0,o+15.4,0,.7,.7,.7));for(let c=0;c<4;c++)if(t()<.6){let h=c%2?1:-1,f=c<2?n:s,u=(Math.floor(t()*(f/3-2))+1.5)*3-f/2,p=t.pick(e.awning),g=8;i.push(c<2?u:h*n/2,0,c<2?h*s/2:u,c<2?h>0?0:Math.PI:h*Math.PI/2);for(let m=0;m<g;m++)i.box("cloth",m%2?p:e.white,(m-g/2+.5)*.66,2.7,.8,.66,.09,1.7,0,.32);i.pop()}if(t()<.3){let c=t()<.5?-1:1;i.box("metal",e.dark,c*n/2,4.5,s/2+.7,.4,Math.min(o-5,9),1.4),i.box("glow",t.pick(e.neon),c*n/2,4.8,s/2+.7,.52,Math.min(o-5.6,8.4),1)}}}function rh(i,e,t){i.push(t.x,.18,t.z),i.add("wall","cyl",e.concrete,0,0,0,t.r*2,.6,t.r*2),i.add("wall","cyl",e.trim,0,.6,0,20,.6,20),i.box("facade",le.towerHouse,0,0,0,12,9.6,12),i.pop(),i.push(t.x,9.8,t.z),i.box("wall",e.trim,0,0,0,13,.6,13);for(let n=0;n<7;n++){let s=7.6-n*.55;i.add("tower","cyl",n%2?le.towerRed:le.towerPale,0,.6+n*4,0,s,4,s)}i.add("metal","cyl",e.dark,0,28.6,0,7,.4,7),i.add("metal","ring",e.dark,0,29.9,0,6.8,1,6.8),i.add("glow","cyl",le.beacon,0,29,0,3,3.4,3);for(let n=0;n<8;n++){let s=n*Math.PI/4;i.box("metal",e.dark,Math.cos(s)*1.8,29,Math.sin(s)*1.8,.16,3.4,.16)}i.add("tower","cone",le.towerRed,0,32.4,0,5,2.6,5),i.pop()}function ah(i,e,t,n,s){for(let r=-3;r<=3;r++)for(let a=0;a<(Math.abs(r)<2?2:1);a++)i.box("metal",e.pick([le.crateRed,le.crateTeal,le.crateOchre,le.crateGrey]),t+(s?0:r*2.7),a*2.6,n+(s?r*2.7:0),s?6.1:2.6,2.5,s?2.6:6.1,e.range(-.06,.06))}function oh(i,e,t,n,s,r,a){let o=s===a,l=Math.hypot(r-n,a-s),c=Math.max(1,Math.round(l/2.6));for(let h=0;h<c;h++){let f=(h+.5)/c,u=n+(r-n)*f,p=s+(a-s)*f,g=t.range(-.04,.04),m=t.range(2.2,2.6);i.box("metal",t.pick([le.fenceA,le.fenceB,le.fenceC,le.fenceD]),u,0,p,o?l/c-.08:.1,m,o?.1:l/c-.08,g,g),i.box("metal",e.dark,u+(o?l/c/2:0),0,p+(o?0:l/c/2),.14,2.9,.14)}i.box("metal",e.dark,(n+r)/2,2,(s+a)/2,o?l:.08,.08,o?.08:l),i.box("wall",e.barrier[0],(n+r)/2,0,(s+a)/2,o?l:.7,.5,o?.7:l)}function lh(i){let e=le.white;i.box("metal",e,0,.42,0,1.85,.62,4.3),i.add("metal","hull",e,0,1.02,-.25,1.72,.66,2.6),i.add("glass","hull",le.carGlass,0,1.08,-.25,1.76,.5,2.5),i.box("soft",le.carUnder,0,.36,0,1.9,.2,4.4);for(let t of[-1,1])for(let n of[-1,1])i.add("soft","cyl",le.carTyre,t*.72,.36,n*1.35,.72,.26,.72,0,0,-t*Math.PI/2);for(let t of[-1,1])i.box("glass",le.carLamp,t*.65,.66,2.13,.36,.18,.08),i.box("glass",le.carTail,t*.65,.68,-2.13,.36,.16,.08)}function T0(i,e){let t=Ut(7171),n=[],{BX:s,BZ:r,GATES:a,TOWER:o}=Be,l=[],c=(f,u,p)=>!l.some(g=>Math.hypot(g[0]-f,g[1]-u)<g[2]+p);for(let f of e)l.push([f.foot?.[0]??f.p[0],f.foot?.[1]??f.p[2],1.3]);for(let f of Be.zones)l.push([...f.relay,4.5]);let h=(f,u,p)=>{c(f,u,1)&&(Xs(i,t,f,u,p),l.push([f,u,1.1]))};s.forEach(([f,u],p)=>r.forEach(([g,m],d)=>{let x=p===Be.PARK[0]&&d===Be.PARK[1],y=Be.zoneAt((f+u)/2,(g+m)/2)===Be.CORE_ZONE;for(let[_,v,S,w,b]of[[1,f,u,m,0],[1,f,u,g,Math.PI],[0,g,m,u,Math.PI/2],[0,g,m,f,-Math.PI/2]]){let M=b===0||b===Math.PI/2?-1:1;if(!(Math.abs(w)>196)){for(let A=v+9+t()*8;A<S-7;A+=t.range(19,30))h(_?A:w+M*1.1,_?w+M*1.1:A,.92);if(t()<(y?.9:x?.3:.52)){let A=3+Math.floor(t()*5),R=v+6+t()*Math.max(0,S-v-12-A*3.1);for(let N=0;N<A;N++){let C=R+N*3.1,G=_?C:w+M*1.75,D=_?w+M*1.75:C;C>S-6||!c(G,D,1.5)||a.some(B=>Math.hypot(G-B.x,D-B.z)<24)||Math.hypot(G-o.x,D-o.z)<32||Math.abs(G)>181||D<-181||(n.push({x:G,z:D,ry:b+t.range(-.06,.06),c:Math.floor(t()*5)}),l.push([G,D,1.7]))}}for(let A=v+4;A<S-4;A+=t.range(9,22)){let R=_?A:w+M*t.range(.8,2.6),N=_?w+M*t.range(.8,2.6):A;if(!c(R,N,1))continue;l.push([R,N,1]);let C=t();i.push(R,.19,N,t()*3),Qc[C<.4?"crates":C<.62?"drums":C<.8?"bags":"rubble"](i,t),i.pop()}}}if(y)for(let _=f+9;_<u-8;_+=5.2)for(let v=g+9;v<m-8;v+=6.4)Math.hypot(_-o.x,v-o.z)<46||(p+d)%2||!c(_,v,1.8)||t()<.12||(n.push({x:_,z:v,ry:t.range(-.05,.05),c:Math.floor(t()*5)}),l.push([_,v,1.8]))}));for(let f of a)for(let u of[-1,1]){let p=f.half+2.4,g=f.x-f.d[0]*9+Math.abs(f.d[1])*u*p,m=f.z-f.d[1]*9+Math.abs(f.d[0])*u*p;!Be.walkable(g,m)||f.side==="S"||(i.push(g,.19,m,f.d[0]?Math.PI/2:0),eh(i,t,f.d[1]),i.pop())}for(let f of Be.zones)th(i,...f.relay);return n}var _f=[[-34,-238,1],[31,-266,1.25],[101,-236,.9],[236,-38,1.1],[246,36,.9],[232,100,.8],[-238,40,1.1],[-252,-108,1.2],[-104,176,1],[22,196,1.2],[112,182,.85]];function A0(i){let e=Ut(5);for(let[t,n,s]of _f)i.push(t,0,n,e()*3,0,0,s),nh(i,e),i.pop()}var E0=["#b8382a","#2c6598","#3b7d4a","#c8912f","#c9c0a8"];function R0(i,e){let t=new kn;ih(t,Ut(99));let n=e.length,s=Object.keys(t.parts).map(l=>{let c=new Ni(t.geometry(l),yn[l==="dye"?"cloth":l],n);return c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,i.add(c),[l,c]}),r=new _t,a=new ge,o=l=>{let c=e[l];r.position.set(c.x,.19,c.z),r.rotation.set(c.flat?.05:0,c.ry+(c.flat?.35:0),c.flat?-.06:0),r.scale.set(c.flat?1.18:1,c.flat?.1:1,c.flat?1.15:1),r.updateMatrix();for(let[,h]of s)h.setMatrixAt(l,r.matrix),h.instanceMatrix.needsUpdate=!0};return e.forEach((l,c)=>{s.find(h=>h[0]==="dye")[1].setColorAt(c,a.set(E0[l.c%E0.length])),o(c)}),{list:e,crush(l,c,h){let f=null;for(let u=0;u<n;u++){let p=e[u];if(p.flat)continue;let g=p.x-l,m=p.z-c,d=h+1;g*g+m*m<d*d&&(p.flat=!0,o(u),f=p)}return f},reset(){e.forEach((l,c)=>{l.flat&&(l.flat=!1,o(c))})}}}function C0(i){let e=Gu,t=e/2,n=new Float32Array(e*e),s=new Float32Array(e*e),r=new Uint8Array(e*e*4),a=u=>Math.max(0,Math.min(e,Math.round(u+t)));for(let[u,p,g,m]of i)for(let d=a(g);d<a(m);d++)n.fill(1,d*e+a(u),d*e+a(p));let o=(u,p,g,m)=>{let d=1/(2*m+1);for(let x=0;x<e;x++){let y=0,_=v=>u[g===1?x*e+v:v*e+x];for(let v=0;v<m;v++)y+=_(v);for(let v=0;v<e;v++)v+m<e&&(y+=_(v+m)),v-m-1>=0&&(y-=_(v-m-1)),p[g===1?x*e+v:v*e+x]=y*d}};o(n,s,1,2),o(s,n,e,2),o(n,s,1,1),o(s,n,e,1);let l=(u,p)=>{let g=9;for(let[m,d]of p)g=Math.min(g,Math.abs(u-m)/d);return g},c=[],h=[];for(let u=0;u<e;u++)c.push(l(u+.5-t,Be.RV)),h.push(l(u+.5-t,Be.RH));for(let u=0;u<e;u++)for(let p=0;p<e;p++){let g=(u*e+p)*4,m=Math.min(c[p],h[u]),d=u-t;r[g]=Math.min(255,n[u*e+p]*255),r[g+1]=m<1.04&&(d<116||c[p]<1.04)?255:0,r[g+2]=Math.min(1,m)**2*255,r[g+3]=255}let f=new rn(r,e,e);f.minFilter=On,f.magFilter=Ct,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,_n.tGround.value=f}var At=$e?ot:Vr.A.pal,ch=i=>Math.ceil(i/3)*3,yf=i=>Math.floor(i/3)*3;Object.assign(Gt,{min:[-264,0,-264],size:[528,20,528],cell:2});var bf=(i,e)=>{let t=Be.zoneAt(i,e);return t===255?Xm:t},qr=(i,e,t)=>e.some(([n,s])=>Math.abs(i-n)<s+t),Ys=(i,e)=>{let t=!1;for(let[n,s]of Be.BX)if(i>n&&i<s){t=!0;break}if(!t)return 0;for(let[n,s]of Be.BZ)if(e>n&&e<s)return .19;return 0};function I0(i,e,t=0){let n=0;for(let s of Be.buildings)i>s.x0-t&&i<s.x1+t&&e>s.z0-t&&e<s.z1+t&&(n=Math.max(n,s.h+(s.floors>7?7:1)));return n}var P0=134;function Mb(i,e,t){let n=0;for(let s of Object.keys(e.parts)){let{p:r,n:a,c:o}=e.parts[s],l=new Map,c=yn[s]??yn.soft,h=s==="glow"||s==="facade"||s==="tower";for(let f=0;f<r.length;f+=9){let u=(r[f]+r[f+3]+r[f+6])/3,p=(r[f+2]+r[f+5]+r[f+8])/3,g=Math.floor((u+402)/P0)*100+Math.floor((p+402)/P0),m=l.get(g);m||l.set(g,m=[]),m.push(f)}for(let f of l.values()){let u=f.length*3,p=new Float32Array(u*3),g=new Int8Array(u*4),m=new Uint16Array(u*4),d=h?new Uint8Array(u):null,x=0;for(let v of f){let S=h?t(s,(r[v]+r[v+3]+r[v+6])/3,(r[v+1]+r[v+4]+r[v+7])/3,(r[v+2]+r[v+5]+r[v+8])/3):0;for(let w=0;w<3;w++,x++){let b=v+w*3;for(let M=0;M<3;M++)p[x*3+M]=r[b+M],g[x*4+M]=Math.round(a[b+M]*127),m[x*4+M]=Math.min(1,o[b+M])*65535;m[x*4+3]=65535,d&&(d[x]=S)}}let y=new Et;y.setAttribute("position",new wt(p,3)),y.setAttribute("normal",new wt(g,4,!0)),y.setAttribute("color",new wt(m,4,!0)),d&&y.setAttribute("aZ",new wt(d,1));let _=new ft(y,c);_.castShadow=s!=="glow"&&s!=="ground"&&s!=="water",_.receiveShadow=!0,_.matrixAutoUpdate=!1,_.updateMatrix(),i.add(_),n+=f.length;for(let v of Object.values(y.attributes))v.onUpload(function(){this.array=null});y.computeBoundingSphere()}}return n}function D0(i,e){let t=Sb(i,e);for(;;){let n=t.next();if(n.done)return n.value}}function*Sb(i,e){let t=new kn,n=Ut(30303),s=[],r=[],{RV:a,RH:o,BX:l,BZ:c,CANAL:h,EDGE:f,GATES:u,TOWER:p}=Be,g={sky:[]},m=Ut(4242),d=[];t.box("ground",At.asphalt,0,-.5,(h[0]-400)/2,800,.5,h[0]+400),t.box("ground",At.asphalt,0,-.5,(h[1]+400)/2,800,.5,400-h[1]),t.box("water",$e?At.water:"#1c2c34",0,-3.2,(h[0]+h[1])/2,800,.4,h[1]-h[0]);let x=[];{let P=-400;for(let F of Be.BRIDGES)x.push([P,F.x-F.half]),P=F.x+F.half;x.push([P,400])}for(let P of h){t.box("wall",At.concrete,0,-3.2,P,800,3.4,.8);for(let[F,V]of x)t.box("wall",At.trim,(F+V)/2,.2,P,V-F,.75,.5)}for(let[P,F]of l)for(let[V,se]of c){let he=F-P,U=se-V,ae=(P+F)/2,z=(V+se)/2,ie=Be.zoneAt(ae,z)===Be.CORE_ZONE;t.box("ground",At.curb,ae,0,z,he,.17,U),t.box("ground",ie?At.paving:At.side,ae,.02,z,he-.5,.17,U-.5)}for(let[P,F]of a)for(let V=-f-96;V<112;V+=6)if(!qr(V,o,5)&&(t.box("ground",At.lane,P,0,V,.18,.02,2.6),F>8))for(let se of[-1,1])t.box("ground",At.lane,P+se*4.5,0,V,.14,.02,2.6);for(let[P,F]of o)for(let V=-f-96;V<f+96;V+=6)if(!qr(V,a,5)&&(t.box("ground",At.lane,V,0,P,2.6,.02,.18),F>8))for(let se of[-1,1])t.box("ground",At.lane,V,0,P+se*4.5,2.6,.02,.14);for(let[P,F]of a)for(let[V,se]of o)for(let he of[-1,1]){for(let U=-F+1;U<F;U+=1.1)t.box("ground",At.lane,P+U,0,V+he*(se+2),.5,.022,2.4);for(let U=-se+1;U<se;U+=1.1)t.box("ground",At.lane,P+he*(F+2),0,V+U,2.4,.022,.5)}for(let{x:P,half:F}of Be.BRIDGES){let V=(h[0]+h[1])/2,se=h[1]-h[0];t.box("ground",At.asphalt,P,-.6,V,F*2+1,.65,se+2);for(let he=-9;he<=9;he+=6)t.box("ground",At.lane,P,.05,V+he,.18,.02,2.6);for(let he of[-1,1]){t.box("wall",At.trim,P+he*(F+.3),0,V,.6,1.1,se+3),t.box("wall",At.concrete,P,-3,V+he*5,F*2,2.5,1.6);for(let U of h)t.box("wall",At.trim,P+he*(F+.3),0,U,1.3,2.6,1.3),t.add("glow","ball",At.lamp,P+he*(F+.3),3,U,.8,.8,.8),s.push({p:[P+he*(F+.3),3,U],circ:bf(P+he*3,U)})}}yield;function y(P,F,V,se,he,U={}){let ae=he*3.2,z=F-P,ie=se-V;z<6||ie<6||($e&&d.push([P,F,V,se]),t.push((P+F)/2,0,(V+se)/2),sh(t,At,n,z,ie,he,{...U,day:$e,R2:m}),t.pop())}for(let P of Be.buildings)y(P.x0,P.x1,P.z0,P.z1,P.floors,P.kind==="hospital"?{col:$e?"#d9d0bc":"#9a978c"}:{});yield;{let{x:P,z:F,r:V}=Be.helipad;t.add("ground","cyl","#55585a",P,.2,F,V*2,.06,V*2);for(let[se,he,U]of[[-3,1,8],[3,1,8],[0,6,1]])t.box("ground",At.lane,P+se,.27,F,he,.02,U)}{let P=Be.park;for(let F=0;F<30;F++){let V=n.range(P.x0+5,P.x1-5),se=n.range(P.z0+5,P.z1-5);$e?F%3?Xs(t,n,V,se,n.range(.9,1.2)):So(t,n,V,se,n.range(1,1.7)):po(t,At,n,V,se,n.range(1,1.6))}}for(let P of Be.lots)for(let F=0;F*3+3<P.x1-P.x0;F++)n()<.8&&r.push({x:P.x0+2+F*3,z:(P.z0+P.z1)/2+(F%2?5:-5),ry:F%2?0:Math.PI});let _=[[-400,-330],[-320,-270],[-260,-211],...l.map(([P,F])=>[P+5,F-5]),[211,260],[270,320],[330,400]],v=[[-400,-340],[-330,-275],[-265,-211],...c.slice(0,4).map(([P,F])=>[P+5,F-5]),[84,111],[152,205],[215,270],[280,340]];for(let[P,F]of _)for(let[V,se]of v){if(P>-f-1&&F<f+1&&V>-f-1&&se<116)continue;let he=Math.abs((P+F)/2)>f&&V>-200&&V<116;for(let U=ch(P);U<F-9;){let ae=12+Math.floor(n()*6)*3;F-U-ae<12&&(ae=yf(F)-U);let z=se-V>42&&n()<.7?ch(V+(se-V)*n.range(.35,.65)):0;for(let[ie,ee]of z?[[ch(V),z-3],[z+3,yf(se)]]:[[ch(V),yf(se)]])if(n()<.9){let de=Math.floor(n()*3)*3,Se=$e?1+(n()<.3):V>140?1+Math.floor(n()*2):he?1+Math.floor(n()*3):2+Math.floor(n()*n()*7);y(U,U+ae,ie+(n()<.5?de:0),ee,Se,{plain:!0,roof:n.pick(["#1c2024","#23262a","#171b1f","#282725"])})}U+=ae+(n()<.35?6:3)}}yield,rh(t,At,p);let S=[p.x,40.6,p.z];for(let P=0;P<18;P++){let F=P/18*6.283;Math.abs(Math.cos(F))>.94||Math.abs(Math.sin(F))>.94||($e?Xs(t,n,p.x+Math.cos(F)*27,p.z+Math.sin(F)*27,1.1):po(t,At,n,p.x+Math.cos(F)*27,p.z+Math.sin(F)*27,1))}let w=(P,F,V)=>{let se=[];Hc(t,At,P,F,V,!0,se),s.push({p:se[0],circ:bf(P,F),foot:[P,F]})};for(let[P,F]of a)for(let V=-178,se=0;V<112;V+=27,se++)if(!qr(V,o,3)){let he=se%2?1:-1;w(P+he*(F+.8),V,-he*Math.PI/2)}for(let[P,F]of o)for(let V=-178,se=0;V<182;V+=27,se++)if(!qr(V,a,3)){let he=se%2?1:-1;w(V,P+he*(F+.8),he>0?Math.PI:0)}for(let P=-178;P<182;P+=22)qr(P,a,2)||w(P,115,Math.PI);for(let P=0;P<150&&r.length<100;P++){let F=n()<.5,[V,se]=n.pick(F?a:o),he=n.range(-176,F?106:176),U=n.pick([-1,1])*(se-1.2);if(qr(he,F?o:a,7)||u.some(ie=>Math.hypot((F?V:he)-ie.x,(F?he:V)-ie.z)<34))continue;let ae=F?V+U:he,z=F?he:V+U;Math.hypot(ae-p.x,z-p.z)<30||r.some(ie=>Math.hypot(ie.x-ae,ie.z-z)<6)||r.push({x:ae,z,ry:(F?0:Math.PI/2)+n.range(-.1,.1)})}for(let[P,F,V]of Be.BLOCKED)ah(t,n,P,F,V);for(let[P,F,V,se]of Be.fences)oh(t,At,n,P,F,V,se);let b=(P,F)=>Math.abs(P)<f+1&&F>-f-1&&F<146;yield;let M=$e?T0(t,s):null;$e&&(A0(t),C0(d)),yield;let A=Mb(i,t,(P,F,V,se)=>P==="tower"?fo:Math.hypot(F-p.x,se-p.z)<8&&V>30?fo:b(F,se)?bf(F,se):Xu),R=s.map(({p:P,circ:F})=>({p:P,circ:F,c:"#ff9d45",k:P[1]>5?290:90,r:34,...P[1]>5?{to:[P[0],0,P[2]],ang:1.2,pen:.7}:{}}));u.forEach((P,F)=>{let[V,se]=P.d;for(let he of[-1,1]){let U=P.half+3.5,ae=P.x-se*he*U+V*1.5,z=P.z+V*he*U+se*1.5;R.push({p:[ae,6,z],circ:qu+F,c:"#dfeaff",k:900,r:62,to:[ae+V*20+se*he*6,0,z+se*20-V*he*6],ang:.8,pen:.65}),R.push({p:[ae,9,z],circ:qu+F,c:"#dfeaff",k:2400,r:95,to:[P.x+V*46,0,P.z+se*46],ang:.42,pen:.8})}});for(let[P,F]of[[0,13],[0,-13],[14,0],[-14,0]])R.push({p:[p.x+P,14,p.z+F],circ:fo,c:"#ffd9a0",k:420,r:60});yield;let N=$e?{power:new Float32Array(Wr).fill(1),set(P,F){this.power[P]=F},flush(){}}:Km(R,Be.zoneAt),C=Jm(s.filter(P=>P.p[1]>5));$e||i.add(C);let G=jm([...s.map(({p:P,circ:F})=>({p:P,circ:F,c:"#ff9d45",k:.55,w:.9,l:3.6})),...s.filter(P=>P.p[2]>112).map(({p:P,circ:F})=>({p:[P[0],P[1]+3,P[2]],circ:F,c:"#ff9d45",k:.9,w:1.2,l:7})),{p:S,circ:fo,c:"#fff0c8",k:1.1,w:3,l:12}]);$e||i.add(G),yield;{let F=new Uint8Array(409600).fill(0);for(let se=0;se<640;se++)for(let he=0;he<640;he++){let U=Be.cellOf(he-320,se-320);F[se*640+he]=Be.grid.walk[U]||Math.hypot(he-320-p.x,se-320-p.z)<p.r+2?255:0}for(let se of Be.buildings)for(let he=Math.max(0,Math.floor(se.z0+320));he<se.z1+320;he++)F.fill(0,he*640+Math.floor(se.x0+320),he*640+Math.floor(se.x1+320));let V=new rn(F,640,640,ms);V.magFilter=V.minFilter=Ct,V.unpackAlignment=1,V.needsUpdate=!0,dt.tWalk.value=V}let D=u.map(P=>{let F=_o(P.half*2+8),V=F.userData;for(let se of["broken","hurt","ok"])V.setState(se);return F.position.set(P.x+P.d[0]*.7,0,P.z+P.d[1]*.7),F.rotation.y=Math.atan2(P.d[0],P.d[1]),i.add(F),F.traverse(se=>{se.castShadow=$e&&!!se.isMesh&&!se.material.transparent}),F}),B=Be.zones.map(P=>{let F=yo();return F.position.set(P.relay[0],Ys(...P.relay),P.relay[1]),i.add(F),F.traverse(V=>{V.castShadow=$e&&!!V.isMesh&&!V.material.transparent}),F}),Y=bo(15.5,.2);Y.position.set(p.x,0,p.z),Y.traverse(P=>{P.castShadow=!1}),i.add(Y);let q=wb(i,r,n);return{market:$e?R0(i,M):null,power:N,gates:D,relays:B,mark:Y,beacon:S,cones:C,wetLights:G,fleet:q,tris:A,lamps:s}}function wb(i,e,t){let n=new kn({cyl:"cyl6"});lh(n);let s=e.length,r=Object.keys(n.parts).map(f=>{let u=new Ni(n.geometry(f),yn[f],s);return u.receiveShadow=!0,u.castShadow=$e,u.frustumCulled=!1,i.add(u),[f,u]}),a=new ge,o=new _t,l=f=>{let u=e[f];o.position.set(u.x,u.y,u.z),o.rotation.set(0,u.ry,u.tilt),o.scale.set(1,u.flat,1),o.updateMatrix();for(let[,p]of r)p.setMatrixAt(f,o.matrix),p.instanceMatrix.needsUpdate=!0};e.forEach((f,u)=>{f.y=Ys(f.x,f.z),f.tilt=0,f.flat=1,r.find(p=>p[0]==="metal")[1].setColorAt(u,a.set(t.pick(At.cars))),l(u)});let c=null,h=()=>{if(c)return c;c=new Map;for(let f of e)for(let u=Math.floor((f.x-3)/8);u<=Math.floor((f.x+3)/8);u++)for(let p=Math.floor((f.z-3)/8);p<=Math.floor((f.z+3)/8);p++){let g=u*1e3+p;c.has(g)?c.get(g).push(f):c.set(g,[f])}return c};return{list:e,shove(f,u,p){let g=!1;for(let m=0;m<s;m++){let d=e[m],x=d.x-f,y=d.z-u,_=p+1.5,v=x*x+y*y;if(v>_*_||d.flat<1)continue;let S=Math.sqrt(v)||.01,w=_-S,b=d.x+x/S*w,M=d.z+y/S*w;Be.unitFree(b,M,1.2)&&!d.stuck?(d.x=b,d.z=M,d.ry+=(x*Math.cos(d.ry)-y*Math.sin(d.ry)>0?1:-1)*w*.18,d.y=Ys(b,M)):(d.stuck=!0,d.flat=.42,d.tilt=.07,g=!0),c=null,l(m)}return g},solid(f,u){let p=h().get(Math.floor(f/8)*1e3+Math.floor(u/8));if(p)for(let g of p){let m=f-g.x,d=u-g.z,x=Math.sin(g.ry),y=Math.cos(g.ry);if(Math.abs(m*y-d*x)<1.1&&Math.abs(m*x+d*y)<2.4)return!0}return!1}}}var Mf={high:{px:37e5,aa:4,bloom:!0,dust:1,shadow:4096,cast:!0,moon:!0,sunGap:.3},mid:{px:21e5,aa:2,bloom:!0,dust:.6,shadow:4096,cast:!0,moon:!0,sunGap:.3},pad:{px:15e5,aa:2,bloom:!1,dust:.3,shadow:1024,cast:!1,moon:!1,sunGap:2},low:{px:1e6,aa:0,bloom:!1,dust:.3,shadow:1024,cast:!1,moon:!1,sunGap:2}},L0=30,wo=Math.tan(L0*Math.PI/360),Sf=55*Math.PI/180,Eb=64*Math.PI/180;function N0(i){let e=Mf[i],t=1,n=1,s=1,r=new Qa({antialias:!1,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=fs,r.domElement.id="view",document.body.prepend(r.domElement),r.info.autoReset=!1;let a=new di,o=new tn(L0,1,20,900);o.layers.enable(1);let l=new Uc(r,new It(4,4,{type:Nt,samples:e.aa}));l.addPass(new Fc(a,o));let c=new kr(new We(4,4),.2,.6,1.15),h=c.setSize.bind(c);c.setSize=(A,R)=>h(A/2,R/2),c.enabled=e.bloom,l.addPass(c);let f={ex:{value:1.5},vg:{value:.85},hurt:{value:0},day:{value:0},sat:{value:.92},tDiffuse:{value:null}},u=new zr(new ht({uniforms:f,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float ex,vg,hurt,day,sat;varying vec2 vUv;float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 q=vUv-.5;vec3 c=texture2D(tDiffuse,vUv).rgb*ex;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c+=vec3(-.0015,.0006,.0045)*(1.-l)*(1.-day);c*=1.-dot(q,q)*vg;c=mix(c,vec3(.42,.02,.01)*(l+.12),hurt*smoothstep(.12,.55,dot(q,q)*1.6));c=clamp(c,0.,1.);
      c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(hash(vUv*991.)-.5)*.022;gl_FragColor=vec4(c,1.);}`}));u.uniforms=u.material.uniforms=f,l.addPass(u);function p(){n=innerWidth,s=innerHeight;let A=Math.min(devicePixelRatio,Math.sqrt(e.px/(n*s)))*t;r.setPixelRatio(A),r.setSize(n,s),l.setPixelRatio(A),l.setSize(n,s),o.aspect=n/s,o.updateProjectionMatrix(),g.fit()}let g={x:0,z:0,d:200,zoom:1,map:0,wantMap:!1,base:190,shake:0,pitch:Sf,focus:new H,radius:60,fit(){let A=10.4*Math.pow(s/1080,.4)*(e.dprHint??1);this.base=s/(2*wo*A),this.whole=Math.max(430/(2*wo),470/(2*wo*(n/s)))*.99},update(A,R,N,C){let G=C?1:1-Math.exp(-A*5.5);this.x+=(R-this.x)*G,this.z+=(N-this.z)*G;let D=C?1:1-Math.exp(-A*5);this.map+=((this.wantMap?1:0)-this.map)*D,this.map<.002&&(this.map=0);let B=this.map*this.map*(3-2*this.map),Y=this.base*this.zoom,q=Y*Math.pow(this.whole/Y,B),ce=Sf+(Eb-Sf)*B,P=this.x*(1-B),F=this.z*(1-B)+-24*B;this.d+=(q-this.d)*(C?1:1-Math.exp(-A*10)),this.map>0&&(this.d=q),this.shake=Math.max(0,this.shake-A*2.2);let V=this.shake*this.shake*.9,se=performance.now()*.05;this.focus.set(P,0,F),o.position.set(P+Math.sin(se*1.3)*V,Math.sin(ce)*this.d+Math.cos(se)*V,F+Math.cos(ce)*this.d),o.lookAt(P,0,F),o.near=Math.max(8,this.d-170-200*B),o.far=this.d+420+500*B,o.updateProjectionMatrix(),o.updateMatrixWorld(),o.userData.px=2*wo/r.domElement.height,this.radius=this.d*wo*1.3}},m=[],d=new _t,x=[],y=new mi,_=new qe,v=new cn;d.matrixAutoUpdate=!1,d.name="still",a.add(d),d.updateMatrixWorld=()=>{for(let A of d.children)A.isGroup&&S.has(A)&&A.updateMatrixWorld()};let S=new Set;function w(A,R=0,N=!1){A.updateWorldMatrix(!0,!1),A.updateMatrixWorld(!0),!R&&!A.geometry.boundingSphere&&A.geometry.computeBoundingSphere();let C=R?new H().setFromMatrixPosition(A.matrixWorld):A.geometry.boundingSphere.center.clone().applyMatrix4(A.matrixWorld);m.push({o:A,x:C.x,y:C.y,z:C.z,r:R||A.geometry.boundingSphere.radius*A.matrixWorld.getMaxScaleOnAxis()}),a.remove(A),A.parent=d,N?S.add(A):A.traverse(G=>{G.isSkinnedMesh&&!G.skeleton.fixed&&(G.skeleton.update(),G.skeleton.fixed=!0,G.skeleton.update=()=>{})})}function b(){let A=r.shadowMap.needsUpdate,R=l.passes[0].camera;y.setFromProjectionMatrix(_.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse));let N=0;for(let C of m)v.center.set(C.x,C.y,C.z),v.radius=C.r,(A||y.intersectsSphere(v))&&(x[N++]=C.o);x.length=N,d.children=x}let M=new H;return{renderer:r,scene:a,camera:o,composer:l,look:f,rig:g,resize:p,tiers:Mf,get W(){return n},get H(){return s},get tier(){return e},bloom:c,setScale(A){t=A,p()},get scale(){return t},setTier(A){e=Mf[A],c.enabled=e.bloom,this.setSamples(e.aa),p()},setSamples(A){for(let R of[l.renderTarget1,l.renderTarget2])R.samples!==A&&(R.samples=A,R.dispose())},get samples(){return l.renderTarget1.samples},ground(A,R,N){M.set(A/n*2-1,1-R/s*2,.5).unproject(o).sub(o.position);let C=(.3-o.position.y)/Math.min(-.05,M.y);return N.x=o.position.x+M.x*C,N.z=o.position.z+M.z*C,N},keep:w,render(){r.info.reset(),b(),l.render(),r.shadowMap.needsUpdate=!1},census(){let A={},R={},N=B=>{for(let Y=B;Y;Y=Y.parent)if(Y.name)return Y.name;return""},C=r.renderBufferDirect;r.renderBufferDirect=function(B,Y,q,ce,P,F){let V=r.info.render,se=V.calls,he=V.triangles;C.call(r,B,Y,q,ce,P,F);let U=[B===o?"scene":B.isOrthographicCamera?"pass":"other",N(P),P.isInstancedMesh?"Instanced"+P.count:P.type,ce.name||ce.type+ce.id,q.type==="InstancedBufferGeometry"?"inst":""].join(" "),ae=A[U]??={calls:0,tris:0,objs:new Set};ae.calls+=V.calls-se,ae.tris+=V.triangles-he,ae.objs.add(P.id)},this.render(),r.renderBufferDirect=C;let G=0,D=0;for(let B of a.children){let Y=0,q=0;B.traverse(()=>Y++),B.traverseVisible(()=>q++),G+=Y,D+=q;let ce=`${B.name||B.type}${B.children.length?"+"+B.children.length:""}`,P=R[ce]??={of:0,nodes:0,visited:0};P.of++,P.nodes+=Y,P.visited+=q}return{calls:Object.entries(A).map(([B,Y])=>({k:B,calls:Y.calls,tris:Y.tris,objs:Y.objs.size})).sort((B,Y)=>Y.calls-B.calls),nodes:G,visited:D,graph:Object.entries(R).sort((B,Y)=>Y[1].nodes-B[1].nodes).slice(0,14),particles:(()=>{let B=0;return a.traverse(Y=>{let q=Y.geometry?.attributes,ce=q?.a0?.data;if(!q?.a3||ce?.stride!==16)return;let P=Y.material.uniforms.uT.value,F=ce.array;for(let V=0;V<F.length;V+=16)F[V+3]>=0&&P>=F[V+3]&&P<F[V+3]+F[V+7]&&B++}),B})(),programs:r.info.programs.length,textures:r.info.memory.textures,geometries:r.info.memory.geometries}}}}var Yi=Gi.time!=="day",U0=i=>i.map(e=>e.toFixed(1)).join(),Eo=Yi?`uniform vec3 uAmb;uniform sampler3D tVC;uniform sampler2D tLamp,tDyn;uniform vec4 uLB,uDB;
  vec3 air(vec3 p){vec2 pw=texture(tLamp,(p.xz-uLB.xy)*uLB.zw).rg*2.;vec3 L=uAmb*mix(.4,1.,min(pw.g,1.)),q=(p-vec3(${U0(Gt.min)}))/vec3(${U0(Gt.size)});
  if(q.x>0.&&q.z>0.&&q.x<1.&&q.z<1.)L+=texture(tVC,vec3(q.x,clamp(q.y,.03,.97),q.z)).rgb*pw.r*.6*(1.-smoothstep(.9,1.6,q.y));
  return L+min(texture(tDyn,(p.xz-uDB.xy)*uDB.zw).rgb*.6*exp(-max(p.y,0.)*.07),vec3(2.6));}`:"uniform vec3 uAmb;vec3 air(vec3 p){return uAmb;}",wf={value:new ge},F0={value:null},Zs=null,Xi=null,Xr=()=>Yi?{uAmb:wf,tVC:F0,tLamp:dt.tLamp,tDyn:dt.tDyn,uLB:dt.uLB,uDB:dt.uDB}:{uAmb:wf};function O0(i){if(Yi&&(F0.value=Hr.tVC?.value??null),!Zs)for(let a of i.children)a.isHemisphereLight&&(Zs=a),a.isDirectionalLight&&(Xi=a);if(!Zs)return;let e=Yi?2.2:1,t=Zs.intensity*.8*e,n=Xi?Xi.intensity*.5*e:0,s=wf.value;s.setRGB(Zs.color.r*t+(Xi?Xi.color.r*n:0),Zs.color.g*t+(Xi?Xi.color.g*n:0),Zs.color.b*t+(Xi?Xi.color.b*n:0));let r=(s.r+s.g+s.b)/3;s.setRGB((s.r+r)/2,(s.g+r)/2,(s.b+r)/2)}var Tb=[-1,-1,0,1,-1,0,1,1,0,-1,1,0],Zr=()=>{let i=new an;return i.setAttribute("position",new ct(Tb,3)),i.setIndex([0,1,2,0,2,3]),i},Ms={transparent:!0,side:Tt,depthWrite:!1,blending:gi,blendSrc:ai,blendDst:zi},B0=[.5,.72,.9,1],Yr=class{constructor(e,t){this.max=this.cap=e,this.n=t,this.a=new Float32Array(e*t);for(let n=3;n<this.a.length;n+=t)this.a[n]=-1e6;this.b=new ri(this.a,t),this.b.setUsage(Vi),this.ends=new Float64Array(e),this.rank=new Uint8Array(e),this.at=0,this.live=0,this.peak=0,this.lo=e,this.hi=-1,this.dropped=0,this.used=0}attrs(e,...t){let n=0;return t.forEach((s,r)=>{e.setAttribute("a"+r,new ti(this.b,s,n)),n+=s}),this.g=e,e.instanceCount=0,e}room(e){return this.live<this.cap*B0[e]}take(e,t,n=1){let s=this.at;if(this.live>=this.cap*B0[n]){if(n<3)return this.dropped++,-1;let r=-1,a=3;for(let o=0;o<64;o++){let l=(this.at+o*7)%this.cap;this.rank[l]<a&&(a=this.rank[l],r=l)}if(r<0)return-1;s=r,this.at=(r+1)%this.cap}else{for(;s<this.max&&this.ends[s]>e;)s++;if(s>=this.max){for(s=0;s<this.max&&this.ends[s]>e;)s++;if(s>=this.max)return-1}this.at=s+1,this.live++}return this.ends[s]=t,this.rank[s]=n,s<this.lo&&(this.lo=s),s>this.hi&&(this.hi=s),s>=this.used&&(this.used=s+1),s*this.n}flush(e){let t=0,n=0,s=this.ends;for(let r=0,a=this.used;r<a;r++)s[r]>e&&(t++,n=r+1);if(this.live=t,t>this.peak&&(this.peak=t),this.used=n,this.at=0,this.g.instanceCount=n,this.hi>=this.lo){let r=this.lo*this.n,a=(this.hi+1)*this.n;for(let o of this.b.updateRanges)r=Math.min(r,o.start),a=Math.max(a,o.start+o.count);this.b.clearUpdateRanges(),this.b.addUpdateRange(r,a-r),this.b.needsUpdate=!0,this.lo=this.max,this.hi=-1}}clear(){this.ends.fill(0),this.live=this.used=0}};var $s=Ut(311),Af=Math.PI*2,Ab=0,Rb=2,z0=5,k0=6,Ef={high:400,mid:250,low:120},Cb=.22,Tf=2.5;function Pb(){let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d"),n=t.createImageData(512,256),s=n.data,r=(f,u)=>{let p=Math.sin(f*127.1+u*311.7)*43758.5453;return p-Math.floor(p)},a=(f,u)=>{let p=Math.floor(f),g=Math.floor(u),m=f-p,d=u-g,x=m*m*(3-2*m),y=d*d*(3-2*d);return(r(p,g)*(1-x)+r(p+1,g)*x)*(1-y)+(r(p,g+1)*(1-x)+r(p+1,g+1)*x)*y},o=(f,u)=>a(f,u)*.5+a(f*2.1,u*2.1)*.27+a(f*4.3,u*4.3)*.15+a(f*9,u*9)*.08,l=(f,u,p)=>{let g=Math.min(1,Math.max(0,(p-f)/(u-f)));return g*g*(3-2*g)},c=Array.from({length:11},(f,u)=>[-.86+u*.172+(r(u,3)-.5)*.08,(r(u,9)-.5)*.7,.05+r(u,5)*.045]);for(let f=0;f<2;f++)for(let u=0;u<4;u++){let p=u+f*4,g=p*13.7;for(let m=0;m<128;m++)for(let d=0;d<128;d++){let x=(d+.5)/128*2-1,y=(m+.5)/128*2-1,_=Math.hypot(x,y),v=Math.atan2(y,x),S=o(x*3+g,y*3+g),w=o(x*13+g,y*13),b=o(Math.cos(v)*5+g,Math.sin(v)*5+3),M=1-l(.88,1,Math.max(Math.abs(x),Math.abs(y))),A=.03,R=0;if(p<2)R=l(1.02,.18,_+(S-.5)*.7+(b-.5)*.7)*.93,A=.018+.05*l(.3,.9,_)+.035*w;else if(p<4){let C=_+(S-.5)*.24+(b-.5)*.12,G=l(.5,.4,C),D=l(.36,.5,C)*l(.74,.56,C),B=(x*.55-y*.83)/Math.max(_,.05),Y=l(.62,.7,w)*l(1,.55,_);A=.02+G*(.05*Math.max(0,-B)+.02*S)+D*(.026+.022*B+.05*(w-.5))+Y*.022,R=Math.max(G,D*.95,Y*.8,l(.95,.4,C)*.5)}else if(p===z0)for(let C of c){let G=Math.hypot(x-C[0],y-C[1])/C[2]+(w-.5)*.7,D=l(1,.7,G),B=l(.8,1.1,G)*l(1.9,1.3,G);D>R&&(R=D,A=.02),B*.75>R&&(R=B*.75,A=.07)}let N=((f*128+m)*128*4+u*128+d)*4;s[N]=s[N+1]=s[N+2]=255*Math.sqrt(Math.min(1,Math.max(0,A))),s[N+3]=255*Math.min(1,Math.max(0,R*M))}}t.putImageData(n,0,0);for(let f=k0;f<8;f++)for(let u=0;u<22;u++){let p=(f-4)*128+64+(r(u,f)+r(u,f+9)-1)*128*.42,g=128*1.5+(r(u,f+4)+r(u,f+5)-1)*128*.42;t.save(),t.translate(p,g),t.rotate(r(u,7+f)*Af),t.scale(128/256,128/256),t.fillStyle="#b4b4b4",t.fillRect(-9,-2.6,18,5.2),t.fillStyle="#ffffff",t.fillRect(-9,-2.6,14,1.8),t.fillStyle="#4a4a4a",t.fillRect(7,-2.6,3,5.2),t.restore()}let h=new Ui(e);return h.premultiplyAlpha=!1,h.anisotropy=4,h}function H0(i){let e=Ef.high,t=new Float32Array(e*12),n=new ri(t,12),s=new an;n.setUsage(Vi),s.setAttribute("position",new ct([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),s.setIndex([0,2,1,0,3,2]),["a0","a1","a2"].forEach((g,m)=>s.setAttribute(g,new ti(n,4,m*4)));let r={value:0},a=new ft(s,new ht({...Ms,uniforms:{uT:r,map:{value:Pb()},...Xr()},vertexShader:`attribute vec4 a0,a1,a2;uniform float uT;varying vec2 q,uv2;varying vec3 L;varying vec4 k;${Eo}
      void main(){float age=uT-a1.w,out_=clamp((a2.y-uT)/${Tf.toFixed(1)},0.,1.);if(age<0.||out_<=0.||a1.x<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
      float s=sin(a0.w),c=cos(a0.w);vec2 p=position.xz*a1.xy;vec3 w=vec3(a0.x+p.x*c+p.y*s,a0.y+.03,a0.z-p.x*s+p.y*c);L=air(w)*.3183;q=position.xz;uv2=(vec2(mod(a1.z,4.),floor(a1.z/4.))+vec2(q.x*.5+.5,q.y*.5+.5))*vec2(.25,.5);uv2.y=1.-uv2.y;
      k=vec4(a2.x*out_*smoothstep(0.,.08,age),a2.z*exp(-age*.75),a2.w,0.);vec4 m=viewMatrix*vec4(w,1.);m.xyz+=normalize(-m.xyz)*.3;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q,uv2;varying vec3 L;varying vec4 k;uniform sampler2D map;void main(){vec4 t=texture2D(map,uv2);float l=t.r*t.r,a=t.a*k.x;vec3 c=mix(vec3(1.,.97,.92),vec3(.95,.62,.22)*1.6,k.z)*l*L*${$e?"1.6":"2.2"};float e=k.y*t.a*smoothstep(.05,.012,l)*(1.-dot(q,q));gl_FragColor=vec4(c*a+vec3(1.5,.34,.05)*e*e,a);}`}));a.frustumCulled=!1,a.layers.set(1),a.renderOrder=1,a.name="fx",a.visible=!1,i.add(a);let o=e,l=0,c=0,h=!1,f=[0,0],u=g=>{let m=Math.round(o*Cb);return g?[o-m,m]:[0,o-m]};function p(g,m,d,x,y,_,v,S,w=0,b=0){let[M,A]=u(g),R=M+f[g]%A,N=R*12;f[g]=(f[g]+1)%A,t[N]=m,t[N+1]=Ys(m,d),t[N+2]=d,t[N+3]=x,t[N+4]=y,t[N+5]=_,t[N+6]=v,t[N+7]=l,t[N+8]=S,t[N+9]=1e9,t[N+10]=w,t[N+11]=b;let C=M+(f[g]+5)%A,G=C*12;t[G+4]>0&&t[G+9]>l+Tf&&(t[G+9]=l+Tf),h=!0}return{mesh:a,scorch:(g,m,d)=>p(0,g,m,$s()*Af,d,d*(.85+$s()*.3),Ab+($s()<.5?0:1),.9,d>3?.9:.4),crater:(g,m,d)=>p(0,g,m,($s()-.5)*.9,d,d,Rb+($s()<.5?0:1),1,1.1),pits:(g,m,d,x,y,_=.9)=>p(0,g,m,Math.atan2(-x,d),y/2,_,z0,.95,.5),casings:(g,m,d=1.3)=>p(1,g,m,$s()*Af,d,d,k0+($s()<.5?0:1),1,0,1),quality(g){let m=Ef[g]??Ef.low;if(m!==o){o=m;for(let d=m;d<e;d++)t[d*12+4]=0;f[0]=f[1]=0,h=!0}},update(g){if(l=r.value=g,!h)return;h=!1,n.needsUpdate=!0,c=0;let m=0;for(let d=0;d<o;d++)t[d*12+4]>0&&(m=d+1,t[d*12+9]>g&&c++);s.instanceCount=m,a.visible=m>0},count:()=>c,clear(){t.fill(0),f[0]=f[1]=0,h=!0}}}var Ib=0;var Db=3,Lb=4,hh=72,uh=40,To=120,fh=16;function V0(i,e,t){let n=[],s=[];for(let d=0;d<=hh;d++)if(n.push(d/hh,-1,0,d/hh,1,0),d<hh){let x=d*2;s.push(x,x+2,x+1,x+1,x+2,x+3)}let r=new an;r.setAttribute("position",new ct(n,3)),r.setIndex(s);let a=new Float32Array(To*fh),o=new ri(a,fh);o.setUsage(Vi),["a0","a1","a2","a3"].forEach((d,x)=>r.setAttribute(d,new ti(o,4,x*4)));let l=new ft(r,new ht({...Ms,side:Tt,uniforms:{uT:e,uPx:t},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec4 c;varying vec2 q;varying vec4 k;
      void main(){float t=uT-a2.x,u=clamp(t/a2.y,0.,1.);if(a1.w<=0.||t<0.||t>a2.y){gl_Position=vec4(2.,2.,2.,1.);return;}
      float R=mix(a2.w,a0.z,u),v=position.y;vec3 w=vec3(a0.x,a3.w,a0.y);vec4 o=viewMatrix*vec4(w,1.);float px=-o.z*uPx,W=max(a2.z,px*1.1);c=a1;k=vec4(a0.w,u,0.,0.);
      if(a0.w<1.5){float an=a0.w<.5?position.x*6.28319:a3.x+(position.x*2.-1.)*a3.y;vec2 d=vec2(sin(an),cos(an));w.xz+=d*(R+v*W);q=vec2(position.x,v);if(a0.w>.5)c.a*=smoothstep(0.,.12,min(position.x,1.-position.x));}
      else if(a0.w<2.5){vec2 d=vec2(sin(a3.x),cos(a3.x));w.xz+=d*R*position.x+vec2(d.y,-d.x)*v*W;q=vec2(R*position.x,v);k.z=a3.y;}
      else{float an=position.x*6.28319,r=v*.5+.5;vec2 d=vec2(sin(an),cos(an));w.xz+=d*R*r;q=d*r;k.w=a0.x+a0.y;}
      vec4 m=viewMatrix*vec4(w,1.);m.xyz+=normalize(-m.xyz)*.35;gl_Position=projectionMatrix*m;if(a3.z>.5)gl_Position.z=-gl_Position.w*.98;}`,fragmentShader:`varying vec4 c;varying vec2 q;varying vec4 k;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
      void main(){float a=c.a;vec3 l=c.rgb;
      if(k.x<2.5){a*=1.-smoothstep(.55,1.,abs(q.y));if(k.z>0.)a*=step(.42,fract(q.x/k.z));gl_FragColor=vec4(l*a,a*${$e?".95":".6"});return;}
      float r=length(q);if(k.x<3.5){a*=1.-smoothstep(.97,1.,r);gl_FragColor=vec4(l*a,a*${$e?".8":".35"});return;}
      float e=r+(n(q*3.+k.w)-.5)*.5+(n(q*9.+k.w)-.5)*.16,s=smoothstep(0.,.07,k.y)*(1.-smoothstep(.75,1.,k.y)),b=n(q*7.+vec2(0.,k.y*9.));a*=(1.-smoothstep(.78,.86,e))*s;float rim=smoothstep(.62,.8,e);gl_FragColor=vec4(l*(.42+.55*rim+.9*smoothstep(.72,.8,b))*a,a*.86);}`}));l.frustumCulled=!1,l.layers.set(1),l.renderOrder=4,l.name="fx",i.add(l);let c=0,h=0,f=0,u=!0,p=new Float64Array(To);function g(d,x,y,_,v,S,w,{life:b=1,k:M=1,from:A=v,dir:R=0,half:N=0,over:C=!1,y:G=.2,delay:D=0}={}){let B=d*fh;a[B]=y,a[B+1]=_,a[B+2]=v,a[B+3]=x,a[B+4]=w[0],a[B+5]=w[1],a[B+6]=w[2],a[B+7]=M,a[B+8]=c+D,a[B+9]=b,a[B+10]=S,a[B+11]=A,a[B+12]=R,a[B+13]=N,a[B+14]=C?1:0,a[B+15]=G,p[d]=c+D+b,u=!0}let m=(...d)=>{let x=uh,y=uh;for(;x<To&&p[x]>c;x++)p[x]<p[y]&&(y=x);g(x<To?x:y,...d)};return{mesh:l,ring:(d,x,y,_,v,S)=>m(Ib,d,x,y,_,v,S),pool:(d,x,y,_,v)=>m(Lb,d,x,y,0,_,v),disc:(d,x,y,_,v)=>m(Db,d,x,y,0,_,v),show(d,x,y,_,v,S,w){h<uh&&(g(h,d,x,y,_,v,S,{...w,life:1e6}),h++)},update(d){c=d;for(let y=h;y<f;y++)a[y*fh+7]=0,p[y]=0,u=!0;f=h,h=0;let x=f;for(let y=uh;y<To;y++)p[y]>d&&(x=y+1);r.instanceCount=x,l.visible=x>0,u&&(o.needsUpdate=!0,u=!1)},clear(){a.fill(0),p.fill(0),u=!0}}}var G0=256,bt=Ut(77),Ao=Math.PI*2,{sin:Zi,cos:$i,sqrt:W0,max:$r,min:hA,round:q0,hypot:X0}=Math;function Df(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=e.createImageData(256,256),n=(o,l)=>{let c=Math.sin(o*127.1+l*311.7)*43758.5453;return c-Math.floor(c)},s=(o,l)=>{let c=Math.floor(o),h=Math.floor(l),f=o-c,u=l-h,p=f*f*(3-2*f),g=u*u*(3-2*u);return(n(c,h)*(1-p)+n(c+1,h)*p)*(1-g)+(n(c,h+1)*(1-p)+n(c+1,h+1)*p)*g},r=(o,l)=>s(o,l)*.5+s(o*2.1,l*2.1)*.27+s(o*4.3,l*4.3)*.15+s(o*8.7,l*8.7)*.08;for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=(l>>7)+(o>>7)*2,h=((l&127)-63.5)/63.5,f=((o&127)-63.5)/63.5,u=r(h*2+c*9,f*2),p=r(h*2+5,f*2+c*7),g=Math.hypot(h,f)+(u-.5)*.75,m=Math.min(1,Math.max(0,(.86-g)/.7)),d=(l+o*256)*4;t.data[d]=t.data[d+1]=t.data[d+2]=255,t.data[d+3]=255*m*m*(3-2*m)*Math.min(1,.45+1.1*r(h*3.4+p*2.4+c*5,f*3.4+u*2.4))*Math.min(1,Math.max(0,(1-Math.hypot(h,f))*6))}e.putImageData(t,0,0);let a=new Ui(i);return a.premultiplyAlpha=!1,a}var Nb=0,Ub=1,Kr=2,Fb=3,Y0=5;var Ks=9,Z0=10,Ob=11,Bb=12,$0=13;var Rf={high:{parts:1500,trac:256,trail:600,cols:6,k:1,seg:12,bits:300},mid:{parts:900,trac:160,trail:350,cols:4,k:.62,seg:9,bits:160},low:{parts:400,trac:96,trail:160,cols:2,k:.34,seg:5,bits:60}},K0=[1.5,-.7],J0="vec2(1.5,-.7)",zb="float hi=max(max(c.r,c.g),max(c.b,.001)),pa=clamp(hi*2.6,.3,1.);",[Cf,Pf,If]=$e?[.46,.37,.26]:[.34,.33,.33];function j0(i,{dust:e=1}={}){let t={value:0},n={value:.001},s={value:new H(0,0,0)},r=H0(i),a=V0(i,t,n),o=Rf.high,l="",c=0,h=0,f=new Yr(1500,16),u=f.attrs(Zr(),4,4,4,4),p=new ft(u,new ht({...Ms,uniforms:{uT:t,uPx:n,uMe:s,map:{value:Df()},...Xr()},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q,uv2;varying vec3 c,L;varying float u,T;${Eo}
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){float t=uT-a0.w,life=a1.w;T=a2.z;if(t<0.||t>life){gl_Position=vec4(2.,2.,2.,1.);return;}
      u=t/life;c=a3.rgb;q=position.xy;L=vec3(0.);float drag=a3.w;vec3 v=a1.xyz,p=a0.xyz+v*(drag>0.?(1.-exp(-drag*t))/drag:t);p.y+=.5*a2.w*t*t;
      float s=mix(a2.x,a2.y,1.-(1.-u)*(1.-u)),sd=h(a0.x+a0.z*1.7+a0.w);uv2=(position.xy*.5+.5)*.5+vec2(floor(sd*2.),floor(h(sd)*2.))*.5;
      if(T>.5&&T<1.5||T>8.5&&T<11.5||T>12.5){if(T<11.5||T>12.5&&T<13.5)p.xz+=${J0}*t*u;p.y=max(p.y,.1);L=air(p)*.3183;L/=1.+.22*max(L.r,max(L.g,L.b));}
      if(T>4.5&&T<5.5||T>9.5&&T<10.5){s=mix(a2.x,a2.y,1.-pow(1.-u,2.5));vec2 k=position.xy*s;gl_Position=projectionMatrix*viewMatrix*vec4(p.x+k.x,a0.y,p.z+k.y,1.);return;}
      vec4 m=viewMatrix*vec4(p,1.);
      if(T>13.5){vec3 w=v;w.y+=a2.w*t;w=normalize(w);float px=-m.z*uPx,B=max(a2.x,px*16.),W=max(a2.y,px*3.2),F=B*(.62+.16*sin(t*71.+sd*6.)),l0=B+F;vec4 a=viewMatrix*vec4(p-w*(B*.5+F),1.),b=viewMatrix*vec4(p+w*B*.5,1.);vec2 d=b.xy-a.xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);if(l<l0*.5)a.xy=b.xy-d*l0*.5;
        m=mix(a,b,position.y*.5+.5);m.xy+=vec2(-d.y,d.x)*position.x*W;m.xyz+=normalize(-m.xyz)*3.;u=F/l0;gl_Position=projectionMatrix*m;return;}
      if(T>10.5&&T<11.5){vec4 b=viewMatrix*vec4(mix(a0.xyz,p,smoothstep(.15,1.,u)*.8),1.);vec2 d=m.xy-b.xy;float l=length(d);d=l>.05?d/l:vec2(0.,1.);float e=position.y*.5+.5,W=a2.x*mix(.45,1.,e)+a2.y*u*e;m=mix(b,m,e);m.xy+=d*position.y*W*.8+vec2(-d.y,d.x)*position.x*W;}
      else if(T>2.5&&T<3.5){vec3 w=v*exp(-drag*t);w.y+=a2.w*t;vec2 d=(viewMatrix*vec4(w,0.)).xy;float l=length(d);d=l>.001?d/l:vec2(0.,1.);float W=max(a2.x,-m.z*uPx*.9);m.xy+=d*position.y*(W+l*.022)+vec2(-d.y,d.x)*position.x*W;}
      else if(T>11.5&&T<12.5)m.xy+=position.xy*max(s,-m.z*uPx*11.);
      else{float a=sd*6.28+(sd-.5)*u*1.5,k=cos(a),n=sin(a);s=max(s,T>5.5&&T<7.5?-m.z*uPx*2.:0.);m.xyz+=normalize(-m.xyz)*min(s*.6,3.);m.xy+=mat2(k,n,-n,k)*position.xy*s;q=T>12.5||T<1.5||T>8.5?mat2(k,n,-n,k)*position.xy:position.xy;}
      gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q,uv2;varying vec3 c,L;varying float u,T;uniform sampler2D map;uniform vec3 uMe;
      vec3 heat(float t){vec3 k=mix(vec3(.11,.008,.0),vec3(1.7,.42,.06),smoothstep(0.,.5,t));return mix(k,vec3(2.1,.92,.2),smoothstep(.55,1.,t));}
      float lit(float d){return .52+.62*smoothstep(-.9,.9,q.y-q.x*.4)+.8*(d-.42);}
      void rocket(){float y=q.y*.5+.5,X=abs(q.x),e=fwidth(q.x)*1.1;
        if(y<u){float s=(u-y)/u,w=mix(.40,.04,s*s),k=smoothstep(w,w*.3,X)*(1.-s);gl_FragColor=vec4(mix(vec3(2.6,.62,.08),vec3(4.6,3.3,1.7),smoothstep(.75,.1,s)*smoothstep(w,0.,X))*k,k*${$e?".6":".2"});return;}
        float s=(y-u)/(1.-u),n=clamp((s-.70)/.30,0.,1.),h=.44*(1.-pow(n,1.7)),fin=mix(1.,.40,smoothstep(.0,.26,s)),H=max(h,s<.26?fin:0.),a=1.-smoothstep(H-e,H+e*.3,X);if(a<=.01){gl_FragColor=vec4(0.);return;}
        float x=clamp(q.x/max(h,.05),-1.,1.),body=1.-smoothstep(h-e,h+e*.3,X),sh=.45+.75*sqrt(max(1.-x*x,0.))-.35*x,band=step(.52,s)*step(s,.63);vec3 al=mix(vec3(.05),mix(vec3(.062,.066,.062),vec3(.02),step(.70,s)),body);
        vec3 k=al*(L*1.2+${Yi?".16":".6"})*sh+c*band*body*${Yi?".26":".8"}*sh+vec3(.085,.10,.12)*${Yi?"1.":".4"}*body*smoothstep(-.35,-.85,x)*(1.-n*.6)+vec3(.7,.2,.03)*smoothstep(.07,0.,s)*step(X,.6);gl_FragColor=vec4(k*a,a);}
      void paint(){float r=dot(q,q),f=max(1.-u,0.);
      if(T<.5){float d=texture2D(map,uv2).a,ht=clamp(d*1.5+f*.8-.62,0.,1.),a=smoothstep(u*.62,u*.62+.34,d)*smoothstep(0.,.3,f)*min(1.,u*14.+.2);gl_FragColor=vec4(heat(ht)*c*a,a*.45);return;}
      if(T<1.5){float d=texture2D(map,uv2).a,a=d*smoothstep(0.,.10,u)*f*sqrt(f);vec3 s=L*${$e?".17":".085"}*lit(d);gl_FragColor=vec4((s+c*(1.-smoothstep(0.,.35,u)))*a,a*.9);return;}
      if(T>12.5){float d=texture2D(map,uv2).a,h1=clamp(1.-u/max(c.r,.001),0.,1.),ht=clamp(d*1.15+h1*1.5-1.05,0.,1.),k=smoothstep(.0,.22,ht);
        float a=smoothstep(.02+u*.26,.34+u*.42,d)*min(1.,.35+u*30.)*(1.-smoothstep(.45,1.,u));gl_FragColor=vec4(mix(L*c.g*lit(d),heat(ht)*c.b,k)*a,a*mix(.94,.88,k));return;}
      if(T<2.5){float k=max(1.-r,0.);k*=k;gl_FragColor=vec4(c*k*k*f*f,0.);return;}
      if(T<3.5){gl_FragColor=vec4(c*max(1.-q.x*q.x,0.)*f,0.);return;}
      if(T<5.5){float s=sqrt(r);float k=smoothstep(.72,.96,s)*(1.-smoothstep(.96,1.,s));${$e?zb+"k*=f*f*pa*.8;gl_FragColor=vec4(c/hi*k,k*.8);return;":"gl_FragColor=vec4(c*k*f*f,0.);return;"}}
      if(T<6.5){float s=sqrt(r);if(s>1.)discard;gl_FragColor=vec4(c*(pow(1.-s,2.)+1.6*exp(-r*18.)),0.);return;}
      if(T<8.5){float k=max(1.-r,0.);gl_FragColor=vec4(c*k*k*k*sin(min(u*8.,1.)*1.57)*f,0.);return;}
      if(T<9.5){float d=texture2D(map,uv2).a,a=d*smoothstep(0.,.14,u)*f*.5;gl_FragColor=vec4(${Yi?"c*L*lit(d)*.62":"c*(.66+.5*smoothstep(-.7,.8,q.y-q.x*.4))"}*a,a);return;}
      if(T<10.5){float s=sqrt(r),an=atan(q.y,q.x),n=texture2D(map,vec2(an*.32,s*.5+.1)).a*.6+texture2D(map,q*.42+.5).a*.7;float k=smoothstep(.30,.92,s)*(1.-smoothstep(.88,1.,s+(n-.5)*.16))*smoothstep(.34,.80,n)*f*sqrt(f);k=min(k,.55);gl_FragColor=vec4(c*L*${$e?"1.":"1.3"}*k,k*.9);return;}
      if(T<11.5){float y=q.y*.5+.5,n=texture2D(map,vec2(q.x*.22+.25,y*.42-u*.25)+floor(uv2*2.)*.5).a,w=1.-smoothstep(.25,1.,abs(q.x)),a=smoothstep(.10+u*.35,.55+u*.3,n*w*(.6+.6*y)*(1.-smoothstep(.55,1.,y)))*(1.-smoothstep(.55,1.,u));
        vec3 k=c*L*(.7+.7*n)+vec3(1.9,.55,.09)*max(0.,1.-u*4.5)*(1.-y*.6);gl_FragColor=vec4(k*a,a*.92);return;}
      vec2 p=q*vec2(1.,1.);vec2 b=abs(p-vec2(0.,-.12))-vec2(.17,.40);float o=length(max(b,0.))+min(max(b.x,b.y),0.),tip=length(p-vec2(0.,.30))-.17;o=min(o,tip)-.05;float sl=max(abs(dot(p,vec2(.7071,-.7071)))-.055,abs(dot(p,vec2(.7071)))-.86),gap=abs(dot(p,vec2(.7071,-.7071)))-.13;
      float w=fwidth(q.y)*1.2,k=max((1.-smoothstep(0.,w,abs(o)-.05))*smoothstep(0.,w,gap),1.-smoothstep(0.,w,sl)),e=1.-smoothstep(0.,w*2.,min(abs(o)-.13,sl-.09));gl_FragColor=vec4(c*k*1.15,max(k,e*.75));}
      void main(){if(T>13.5){rocket();return;}paint();if(fract(T)<.1&&T<11.5||T>12.5&&T<13.1)gl_FragColor*=mix(.06,1.,smoothstep(.8,1.4,distance(gl_FragCoord.xy,uMe.xy)/max(uMe.z,.001)));}`}));p.frustumCulled=!1,p.layers.set(1),p.renderOrder=6,p.name="fx",i.add(p);let g=1;function m(k,K,J,W,$,te,L,Q,Z,ue,fe,_e,Ne,st=0,ye=0,Pe=0){let Ve=c+Pe,me=f.take(c,Ve+Q,g);if(me<0)return;let ze=f.a;ze[me]=K,ze[me+1]=J,ze[me+2]=W,ze[me+3]=Ve,ze[me+4]=$,ze[me+5]=te,ze[me+6]=L,ze[me+7]=Q,ze[me+8]=Z,ze[me+9]=ue,ze[me+10]=k+(g===3&&k!==Bb?.25:0),ze[me+11]=st,ze[me+12]=fe,ze[me+13]=_e,ze[me+14]=Ne,ze[me+15]=ye}let d=new Yr(256,16),x=new ft(d.attrs(Zr(),4,4,4,4),new ht({...Ms,uniforms:{uT:t,uPx:n},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q;varying vec3 c;varying float w0;
      void main(){float t=uT-a0.w,D=distance(a0.xyz,a1.xyz),h=(t+.004)*a1.w,L=min(a3.x,D*.7),wk=a3.y;if(t<0.||wk<=0.&&h-L>D||wk>0.&&t>D/a1.w+wk){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 d=(a1.xyz-a0.xyz)/D;vec3 a=wk>0.?a0.xyz:a0.xyz+d*max(h-L,0.),b=a0.xyz+d*min(h,D);w0=wk;vec4 A=viewMatrix*vec4(a,1.),B=viewMatrix*vec4(b,1.);vec2 e=B.xy-A.xy;e=length(e)>1e-4?normalize(e):vec2(0.,1.);vec4 m=mix(A,B,position.y*.5+.5);
      float f=wk>0.?max(0.,1.-(t-distance(a0.xyz,mix(a,b,position.y*.5+.5))/a1.w)/wk):1.;float w=max(a2.w*(wk>0.?1.6-.6*f:1.),-m.z*uPx*.85);m.xy+=vec2(-e.y,e.x)*position.x*w+e*position.y*w*.5;q=position.xy;c=a2.rgb*f*f;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q;varying vec3 c;varying float w0;void main(){float k=max(1.-q.x*q.x,0.),y=clamp(q.y*.5+.5,0.,1.);if(w0>0.){k*=k;gl_FragColor=vec4(c*k,0.);return;}k*=(.18+.82*y*y);gl_FragColor=vec4(c*(k+k*k*k*y*.8),${$e?"k*.55":"0."});}`}));x.frustumCulled=!1,x.layers.set(1),x.renderOrder=7,x.name="fx",i.add(x);function y(k,K,J,W,$,te,L,Q,Z,ue,fe,_e=0,Ne=0,st=0){let ye=c+_e,Pe=d.take(c,ye+X0(W-k,$-K,te-J)/L+.02+(Ne||6)/L+st,g);if(Pe<0)return;let Ve=d.a;Ve[Pe]=k,Ve[Pe+1]=K,Ve[Pe+2]=J,Ve[Pe+3]=ye,Ve[Pe+4]=W,Ve[Pe+5]=$,Ve[Pe+6]=te,Ve[Pe+7]=L,Ve[Pe+8]=Z,Ve[Pe+9]=ue,Ve[Pe+10]=fe,Ve[Pe+11]=Q,Ve[Pe+12]=Ne||L*.035,Ve[Pe+13]=st}let _=new Yr(600,16),v=new ft(_.attrs(Zr(),4,4,4,4),new ht({...Ms,uniforms:{uT:t,uPx:n,map:p.material.uniforms.map,...Xr()},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q;varying vec3 c;varying vec4 k;${Eo}
      vec3 at(float s){return a0.xyz+a1.xyz*s+vec3(0.,.5*a1.w*s*s,0.);}
      void main(){float t=uT-a0.w;if(t<a2.x||t>a2.y+a2.w){gl_Position=vec4(2.,2.,2.,1.);return;}
      float e=min(mix(a2.x,a2.y,position.y*.5+.5),t),age=t-e,u=clamp(age/a2.w,0.,1.);vec3 p=at(e),v=a1.xyz+vec3(0.,a1.w*e,0.);
      float sp=length(v),n=e*sp*.05+a0.w*3.;p.xz+=${J0}*age*.9+vec2(sin(n*2.3),cos(n*1.9))*u*1.3;p.y+=age*.5;c=a3.rgb*air(p)*.3183;
      vec4 m=viewMatrix*vec4(p,1.);vec2 d=(viewMatrix*vec4(v,0.)).xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);float w=max(a2.z*(.6+3.4*sqrt(u)),-m.z*uPx);m.xy+=vec2(-d.y,d.x)*position.x*w;q=vec2(position.x,e*sp/9.);k=vec4(age,u,a3.w,0.);gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q;varying vec3 c;varying vec4 k;uniform sampler2D map;void main(){float n=texture2D(map,vec2(q.x*.24+.25,fract(q.y*.13)*.44+.03)).a+.35*texture2D(map,vec2(q.x*.2+.75,fract(q.y*.31)*.44+.03)).a,r=max(1.-q.x*q.x,0.);
      float a=smoothstep(.10+k.y*.42,.75+k.y*.35,n*r*sqrt(r))*abs(k.z)*pow(max(1.-k.y,0.),.8)*smoothstep(0.,.03,k.x);float g=k.z>0.?exp(-k.x*20.):0.;vec3 fl=mix(vec3(2.1,.62,.10),vec3(3.6,2.5,1.3),g*g)*g*r*r;gl_FragColor=vec4(c*(.75+.5*n)*a*(1.-g)+fl,a*(1.-g));}`}));v.frustumCulled=!1,v.layers.set(1),v.renderOrder=5,v.name="fx",i.add(v);function S(k,K,J,W,$,te,L,Q,Z,ue,fe,_e=.75,Ne=$e?.62:.52,st=0){for(let ye=0;ye<fe;ye++){let Pe=ye/fe*Q,Ve=(ye+1)/fe*Q,me=_.take(c,c+st+Ve+ue,g);if(me<0)return;let ze=_.a;ze[me]=k,ze[me+1]=K,ze[me+2]=J,ze[me+3]=c+st,ze[me+4]=W,ze[me+5]=$,ze[me+6]=te,ze[me+7]=L,ze[me+8]=Pe,ze[me+9]=Ve,ze[me+10]=Z,ze[me+11]=ue,ze[me+12]=Ne,ze[me+13]=Ne*.98,ze[me+14]=Ne*.95,ze[me+15]=_e}}let w=16,b=112,M=new Float32Array(b*12),A=new ri(M,12),R=Zr();A.setUsage(Vi),["a0","a1","a2"].forEach((k,K)=>R.setAttribute(k,new ti(A,4,K*4))),R.instanceCount=b;let N=w,C=new di,G=new si(-1,1,1,-1,0,1),D=new It(G0,G0,{count:2,type:Nt,depthBuffer:!1});for(let k of D.textures)k.generateMipmaps=!1;{let k=new ft(R,new ht({glslVersion:$a,transparent:!0,depthTest:!1,depthWrite:!1,blending:gi,blendSrc:ai,blendDst:ai,uniforms:{uT:t,box:dt.uDB},vertexShader:"in vec4 a0,a1,a2;uniform float uT;uniform vec4 box;out vec2 q;out vec3 c;out float h,r;void main(){float t=uT-a2.x,u=t/a2.y;if(a2.x<0.||u<0.||u>1.||a0.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}r=a0.w;h=a0.y;float k=(1.-u);c=a1.rgb*mix(k*k*k,1.,a2.z)*min(1.,t*60.+.3);q=position.xy*r;gl_Position=vec4(((a0.xz+q-box.xy)*box.zw)*2.-1.,0.,1.);}",fragmentShader:"in vec2 q;in vec3 c;in float h,r;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){float d2=dot(q,q)+h*h,s=sqrt(d2)/length(vec2(r,h));float e=max(1.-dot(q,q)/(r*r),0.);float k=e*e/max(d2,3.);vec3 l=c*k;float w=dot(l,vec3(.4,.5,.1));o0=vec4(l,1.);o1=vec4(vec3(-q.x,h,-q.y)/sqrt(d2)*w,w);}"}));k.frustumCulled=!1,C.add(k)}dt.tDyn.value=D.textures[0],dt.tDynD.value=D.textures[1],dt.uDB.value.set(Gt.min[0],Gt.min[2],1/Gt.size[0],1/Gt.size[2]);let B=1,Y=0;function q(k,K,J,W,$,te,L,Q,Z,ue=0){let fe=N*12,_e=M;++N===b&&(N=w),_e[fe]=k,_e[fe+1]=K,_e[fe+2]=J,_e[fe+3]=W,_e[fe+4]=te*$,_e[fe+5]=L*$,_e[fe+6]=Q*$,_e[fe+7]=0,_e[fe+8]=c+ue,_e[fe+9]=Z,_e[fe+10]=0,_e[fe+11]=0,B=$r(B,c+ue+Z+.1)}function ce(k,K,J,W,$,te,L,Q){if(Y>=w)return;let Z=Y++*12,ue=M;ue[Z]=k,ue[Z+1]=K,ue[Z+2]=J,ue[Z+3]=W,ue[Z+4]=te*$,ue[Z+5]=L*$,ue[Z+6]=Q*$,ue[Z+8]=$r(0,c-1),ue[Z+9]=1e9,ue[Z+10]=1}let P={uT:t,c:{value:new H},box:{value:new H(120,60,90)},k:{value:.2},len:{value:1.6},uPx:n,tVC:Xr().tVC??{value:null},tLamp:dt.tLamp,tDyn:dt.tDyn,uLB:dt.uLB,uDB:dt.uDB,uBeam:dt.uBeam,uBeamK:dt.uBeamK,uTw:dt.uTw},F=`uniform sampler3D tVC;uniform sampler2D tLamp,tDyn;uniform vec4 uLB,uDB;${co}
    float lit(vec3 p){vec3 q=(p-vec3(${Gt.min.map(k=>k.toFixed(1)).join()}))/vec3(${Gt.size.map(k=>k.toFixed(1)).join()}),L=vec3(0.);if(q.x>0.&&q.z>0.&&q.x<1.&&q.z<1.)L=texture(tVC,vec3(q.x,max(q.y,.03),q.z)).rgb*texture(tLamp,(p.xz-uLB.xy)*uLB.zw).r*2.*(1.-smoothstep(.8,1.05,q.y));
    L+=texture(tDyn,(p.xz-uDB.xy)*uDB.zw).rgb*.5*exp(-max(p.y,0.)*.09);return clamp((dot(L,vec3(.4,.5,.1))-.10)*.62,0.,1.)+.3*beamAt(p.xz)*(1.-smoothstep(16.,38.,p.y));}
    `,V=Math.round(7e3*e),se=new Float32Array(V*8);for(let k=0;k<V;k++){let K=bt(),J=bt(),W=bt(),$=bt();se.set([K,J,W,$,K,J,W,$+2],k*8)}let he=new Et;he.setAttribute("position",new wt(new Float32Array(V*6),3)),he.setAttribute("a",new wt(se,4));let U=new Tr(he,new ht({transparent:!0,depthWrite:!1,blending:Rn,uniforms:P,vertexShader:F+"attribute vec4 a;uniform vec3 c,box;uniform float uT,len;varying float o;void main(){float e=step(1.5,a.w),s=a.w-2.*e;float y=fract(a.y-uT*(.75+.35*s)*26./box.y);vec3 p=vec3(fract(a.x-c.x/(2.*box.x)-uT*.02)-.5,y,fract(a.z-c.z/(2.*box.z))-.5);p=vec3(c.x+p.x*2.*box.x,p.y*box.y,c.z+p.z*2.*box.z);float l=lit(p);if(l<.03){gl_Position=vec4(2.,2.,2.,1.);return;}p+=vec3(.16,1.,0.)*e*len*(.5+.8*s);o=mix(.35,1.,e)*(.5+.5*s)*l;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float k;varying float o;void main(){gl_FragColor=vec4(vec3(.50,.62,.78)*k*o,1.);}"}));U.frustumCulled=!1,U.layers.set(1),U.renderOrder=8,U.name="weather",$e||i.add(U);let ae=Math.round(1600*e),z=Zr(),ie=new Float32Array(ae*4);for(let k=0;k<ae*4;k++)ie[k]=bt();z.setAttribute("a",new xn(ie,4)),z.instanceCount=ae;let ee=new ft(z,new ht({transparent:!0,depthWrite:!1,blending:Rn,uniforms:P,vertexShader:F+"attribute vec4 a;uniform vec3 c,box;uniform float uT;varying vec2 q;varying float u,l;void main(){float t=uT*2.6+a.w,n=floor(t);u=fract(t);vec2 r=fract(a.xy+n*vec2(.754,.569));vec3 p=vec3(c.x+(fract(r.x-c.x/(2.*box.x))-.5)*2.*box.x,.06,c.z+(fract(r.y-c.z/(2.*box.z))-.5)*2.*box.z);l=lit(p);if(l<.03){gl_Position=vec4(2.,2.,2.,1.);return;}q=position.xy;p.xz+=q*(.08+.34*u);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 q;varying float u,l;uniform float k;void main(){float s=length(q);gl_FragColor=vec4(vec3(.5,.62,.78)*k*l*2.2*(1.-u)*smoothstep(.45,.8,s)*(1.-smoothstep(.8,1.,s)),1.);}"}));ee.frustumCulled=!1,ee.layers.set(1),ee.renderOrder=1,ee.name="weather",$e||i.add(ee);let de=250,Se=new an;{let k=new An(.5,20,de,40,1,!0).translate(0,-de/2,0);Se.index=k.index,Se.setAttribute("position",k.attributes.position),Se.setAttribute("normal",k.attributes.normal),Se.setAttribute("which",new xn(new Float32Array([0,1]),1)),Se.instanceCount=2}let Me={uBeam:dt.uBeam,uBeamK:dt.uBeamK,uMe:s,k:{value:1},c:{value:$e?new ge("#ffe9bd").multiplyScalar(.36):new ge("#ffeec4").multiplyScalar(.17)},tDust:_n.tDust,uDBox:_n.uDBox},Ue=new ft(Se,new ht({transparent:!0,depthWrite:!1,blending:Rn,side:Tt,uniforms:Me,vertexShader:`attribute float which;uniform vec4 uBeam;uniform vec2 uBeamK;varying float t,s;varying vec3 n,v,w;void main(){vec2 d=which<.5?uBeam.xy:uBeam.zw;s=which<.5?uBeamK.x:uBeamK.y;if(s<=.002){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 D=normalize(vec3(d.x,-.13,d.y)),X=vec3(d.y,0.,-d.x),Y=cross(D,X);t=-position.y/${de}.;w=(modelMatrix*vec4(D*-position.y+X*position.x+Y*position.z,1.)).xyz;n=(viewMatrix*vec4(D*-normal.y+X*normal.x+Y*normal.z,0.)).xyz;vec4 q=viewMatrix*vec4(w,1.);v=-q.xyz;gl_Position=projectionMatrix*q;}`,fragmentShader:`varying float t,s;varying vec3 n,v,w;uniform vec3 c,uMe;uniform float k;uniform sampler2D tDust;uniform vec4 uDBox;void main(){float e=abs(dot(normalize(n),normalize(v)));float a=k*s*pow(clamp(e,0.,1.),${$e?"2.4":"2.8"})*pow(clamp(1.-t,0.,1.),1.4)*smoothstep(0.,.03,t);
      a*=smoothstep(70.,175.,length(v))*mix(.12,1.,smoothstep(1.4,4.2,distance(gl_FragCoord.xy,uMe.xy)/max(uMe.z,.001)));${$e?"a*=mix(.34,1.,texture2D(tDust,(w.xz-uDBox.xy)*uDBox.zw).r);":""}gl_FragColor=vec4(c*a,1.);}`}));Ue.layers.set(1),Ue.frustumCulled=!1,Ue.renderOrder=5,Ue.name="beams",i.add(Ue,Zm(Be.buildings));let Xe=[{a:0,k:0,on:!1},{a:0,k:0,on:!1}],Ie=$e?3.4:2.1;function rt(k,K,J,W=1){let $=dt.uBeam.value,te=1-Math.exp(-J*7);k.forEach((L,Q)=>{let Z=Xe[Q],ue=L.a-Z.a,fe=Math.atan2(Math.sin(ue),Math.cos(ue));Z.on?(Z.a+=fe*te,Z.k+=(L.k-Z.k)*te):(Z.on=!0,Z.a=L.a,Z.k=L.k)}),$.set(Math.sin(Xe[0].a),Math.cos(Xe[0].a),Math.sin(Xe[1].a),Math.cos(Xe[1].a)),dt.uBeamK.value.set(Xe[0].k,Xe[1].k).multiplyScalar(Ie*K),Me.k.value=W/Ie,Ue.visible=K>.01}let je={d:200},Ke=new Float64Array(6),Le=()=>je.d>420,Ye=k=>{let K=k*o.k;return Math.floor(K)+(bt()<K%1?1:0)};function nt(k,K,J,W,$,te,L=1){for(let Q=0;Q<$;Q++){let Z=Q/$*Ao+bt(),ue=W0((Q+.5)/$),fe=W*(1.9-ue*.7);m($0,k+$i(Z)*ue*W*.3,K+bt()*W*.25,J+Zi(Z)*ue*W*.3,$i(Z)*ue*fe*1.7,W*(.7+(1-ue)*2.2+bt()*.7),Zi(Z)*ue*fe*1.7,te*(.75+bt()*.5),W*(.42+bt()*.16),W*(.86+bt()*.36),(.3+bt()*.14)*(.4+.6*L),$e?.1:.055,L,W*.12,2.7,Q?bt()*.05:0)}}function Dt(k,K,J,W,$,te,L=1){for(let Q=0;Q<J;Q++){let Z=Q/J*Ao+bt()*1.4,ue=te*(.35+bt()*.75),fe=W*(.6+bt()*.55);m(Ob,k+$i(Z)*$,.2,K+Zi(Z)*$,$i(Z)*fe*ue,fe,Zi(Z)*fe*ue,L*(.8+bt()*.4),$*(.55+bt()*.5),$*1.1,$e?.24:.1,$e?.18:.08,$e?.12:.065,-20,.5)}}function xe(k,K,J,W,$,te,L=1){for(let Q=0;Q<J;Q++){let Z=Q/J*Ao+bt()*.5,ue=W*(.75+bt()*.4);m(Ks,k+$i(Z)*$,$*.5,K+Zi(Z)*$,$i(Z)*ue,.6+bt(),Zi(Z)*ue,te*(.7+bt()*.6),$*.75,$*(2.4+bt()*.9),Cf*L,Pf*L,If*L,0,2.6)}}function Ae(k,K,J,W,$,te,L){for(let Q=0;Q<W;Q++){let Z=bt()*Ao,ue=$*(.35+bt()*.8);m(Fb,k,K,J,$i(Z)*ue,te*(.4+bt()*.8),Zi(Z)*ue,L*(.5+bt()*.6),.055,.05,3,1.35,.35,-20,.5)}}function O(k,K,J){let W=0;for(let te=0;te<o.cols;te++)Ke[te]<Ke[W]&&(W=te);if(Ke[W]>c&&g<3||Ke[W]>c+3)return;Ke[W]=c+6.5;let $=q0(5+13*o.k);for(let te=0;te<$;te++){let L=te/$,Q=bt()*Ao;m(Ub,k+$i(Q)*J*.3,1+bt()*2,K+Zi(Q)*J*.3,K0[0]*.4+$i(Q)*.5,5.6-L*1.6+bt(),K0[1]*.4+Zi(Q)*.5,3.2+bt()*1.8-L,J*.3,J*(.62+bt()*.35),L<.35?.1:.02,L<.35?.018:.003,0,-.35,.12,.25+L*2.6)}}let Ze=[];function we(k,K,J){for(;Ze.length&&Ze[0].t<c-1;)Ze.shift();let W=0;for(let $ of Ze)W+=$r(0,1-X0($.x-k,$.z-K)/(J+$.r+12))*(1-(c-$.t));return Ze.push({x:k,z:K,r:J,t:c}),(1+W)**-1.4}function Fe(k,K,J,W,$=0){if(Le()){let Z=W*.55;m(Kr,K,Z,J,0,0,0,.3,Z*1.6,Z*2.6,3,1.7,.6),m($0,K,Z*.6,J,0,Z*.4,0,1.3,Z*.8,Z*1.5,.45,.12,1,0,2),q(K,8,J,60,2600,1,.5,.16,.5),r.scorch(K,J,W*.8);return}if(k==="s"){m(Kr,K,$+.6,J,0,0,0,.1,1.6,2.4,3,1.9,.8),nt(K,$+.4,J,1.1,Ye(3),.6),Dt(K,J,Ye(3),9,.4,.5,.6),xe(K,J,Ye(4),7,.6,.8),q(K,2,J,16,200,1,.55,.2,.2),r.scorch(K,J,W);return}let te=k==="l",L=te?W*.7:W*.75,Q=we(K,J,W);m(Kr,K,L*.7,J,0,0,0,.034,L*1.5,L*1.7,2.4*Q,1.35*Q,.45*Q),m(Kr,K,L*.5,J,0,0,0,te?.34:.24,L*2,L*2.3,.4*Q,.12*Q,.02*Q),te?(m(Z0,K,.35,J,0,0,0,.62,2,W*1.1,Cf,Pf,If),m(Y0,K,.45,J,0,0,0,.26,1.5,W*1.06,1.2*Q,.7*Q,.32*Q)):m(Z0,K,.35,J,0,0,0,.42,1,W*1.1,Cf,Pf,If),xe(K,J,Ye(te?12:8),te?25:15,L*.32,te?2:1.4),Dt(K,J,Ye(te?13:8),te?23:15,te?1.15:.7,.62,te?1.35:.95),nt(K,L*.42,J,L,$r(3,Ye(te?13:8)),te?2.3:1.5,.4+.6*Q),Ae(K,1,J,Ye(te?16:10),te?24:16,te?20:13,te?1.1:.8),q(K,te?7:4,J,te?72:44,(te?3600:1800)*Q,1,.52,.17,te?.42:.32),te&&q(K,3,J,26,380*Q,1,.36,.08,1.6),te&&O(K,J,W*.62),r.scorch(K,J,W*(te?.95:.85)),(te||k==="m")&&r.crater(K,J,W*(te?.36:.32))}let it={uT:t,uPx:n,put:m,fireball:nt,tracer:y,trail:S,light:q,hold:ce,far:je,beams:Ue,aimBeams:rt,rain:P,boom:(k,K,J,W,$,te=1)=>{let L=Le(),Q=$r(3,q0($*.5*(L?.35:$r(.4,o.k)))),Z=L?1.9:1;te*=we(k,J,3*W),m(Kr,k,K+W,J,0,0,0,.05,3*W*Z,4*W*Z,2.4*te,1.5*te,.7*te),nt(k,K+.6*W,J,2.3*W*Z,Q,1.3,te),L||(Ae(k,K+.6,J,Ye($*.6),18*W0(W),13,.7),K<2&&xe(k,J,Ye($*.4),11*W,W*.8,1.4)),q(k,K+3*W,J,30+14*W,1900*W*te,1,.5,.16,.42)},explode:Fe,column:O,marks:r,guides:a,whole:Le,some:Ye,skirt:xe,jets:Dt,sparks:Ae,fling:null,guard(k,K,J,W){be.set(k,K,J),I=W},ranked(k,K){let J=g;g=k;try{K()}finally{g=J}},get rank(){return g},set rank(k){g=k},quality(k){k!==l&&(l=k,o=Rf[k]??Rf.low,f.cap=o.parts,d.cap=o.trac,_.cap=o.trail,r.quality(k))},get limit(){return o},blast(k,K,J){Fe("m",k,K,J),r.casings(k,K,1),a.ring(k,K,3,.1,[1,.5,.1],{life:.2}),S(k,1,K,1,1,0,0,.1,.3,.2,1)},muzzle(k,K,J,W,$,te){m(Kr,k+W*te,K,J+$*te,0,0,0,.07,1.5*te,1.9*te,3.4,2.3,1.1),m(Nb,k+W*te*.7,K,J+$*te*.7,W*9*te,.5,$*9*te,.13,.7*te,1.2*te,1.3,1.3,1.3),q(k+W*2,K+1.5,J+$*2,16+te*7,210*te*te,1,.62,.26,.11)},wave:(k,K,J,W,$,te,L)=>m(Y0,k,.3,K,0,0,0,W,1,J,$,te,L),ring:(k,K,J,W,$,te,L)=>a.ring(k,K,J,.16,[$,te,L],{life:W}),scorch:(k,K,J)=>r.scorch(k,K,J),update(k,K,J){let W=performance.now();c=k,t.value=k,n.value=2*Math.tan(K.fov*Math.PI/360)/J;{Ce.copy(be).applyMatrix4(K.matrixWorldInverse);let L=-Ce.z,Q=J*K.aspect;Ce.copy(be).project(K),s.value.set((Ce.x*.5+.5)*Q,(Ce.y*.5+.5)*J,L>0?I/(L*n.value):0)}for(;E.length&&E[0].t<=k;)E.shift().f();O0(i),f.flush(k),d.flush(k),_.flush(k),p.visible=f.live>0,x.visible=d.live>0,v.visible=_.live>0,r.update(k),a.update(k),g=1;for(let L=Y;L<w;L++)M[L*12+3]=0;let $=Y>0||B>k,te=$||ve;return te&&(A.needsUpdate=!0),ve=$,Y=0,h=performance.now()-W,te},paint(k){let K=k.getRenderTarget(),J=k.getClearAlpha();k.getClearColor(j),k.setClearColor(0,0),k.setRenderTarget(D),k.clear(),k.render(C,G),k.setRenderTarget(K),k.setClearColor(j,J)},stats:()=>({particles:f.live,tracers:d.live,trails:_.live,marks:r.count(),peak:{particles:f.peak,tracers:d.peak,trails:_.peak},dropped:{particles:f.dropped,tracers:d.dropped,trails:_.dropped},columns:Ke.reduce((k,K)=>k+(K>c),0),calls:[p,x,v,r.mesh,a.mesh].filter(k=>k.visible).length,ms:h}),resetStats(){for(let k of[f,d,_])k.peak=k.dropped=0},clear(){r.clear(),a.clear(),E.length=0,Ze.length=0,Ke.fill(0)}},be=new H,Ce=new H,I=0,E=[],j=new ge,ve=!0;return it.later=(k,K)=>{let J=g;E.push({t:c+k,f:()=>{g=J,K(),g=1}}),E.sort((W,$)=>W.t-$.t)},it.quality("high"),window.__fx=it,it}var Q0=(i,e,t)=>Math.min(t,Math.max(e,i)),Ki=(i,e,t)=>i+(e-i)*t,Lf=i=>i*i*(3-2*i),dh=Math.PI*2;Gi.time==="day"&&(Wc.fragmentShader=Wc.fragmentShader.replace("gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;","gl_FragColor=vec4(vC*r*r*r*step(.4,vC.r)*.5,0.);return;").replace("gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;","discard;").replace(/if\(k<3\.5\)\{[^\n]*\n/,`if(k<3.5)discard;
`).replace("gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;","gl_FragColor=vec4(vC*(.10*pow(1.-r,3.)+.8*exp(-r*r*70.)),0.);return;").replace("gl_FragColor=vec4(vC*wetN,0.);}","gl_FragColor=vec4(vec3(.95,.62,.22)*.8,.75*clamp(vC.r*2.2,0.,1.));}"));function eg({scene:i,stage:e,fx:t,world:n,sun:s,hemi:r}){let{renderer:a,rig:o}=e,l=t.uT,c=Ut(17);e.bloom.strength=.1,e.bloom.threshold=1.7;let h=Hn.clone().multiplyScalar(420),f=new H(0,0,-30),u=!0,p=9;function g(){s.position.copy(f).add(h),s.target.position.copy(f),s.target.updateMatrixWorld()}i.add(s.target),g(),Object.assign(s.shadow.camera,{left:-262,right:262,top:190,bottom:-170,near:60,far:800}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.set(e.tier.shadow,e.tier.shadow*.75),s.shadow.bias=-4e-4,s.shadow.normalBias=.16,s.shadow.radius=1.4;let m=132,d=[[0,0],[5,0],[-5,0],[0,5],[0,-5]],x=new Uint8Array(m*m*5),y=new Float32Array(m*m*5),_=new Uint8Array(m*m),v=new rn(_,m,m,ms);v.unpackAlignment=1,v.minFilter=v.magFilter=Ct,v.needsUpdate=!0,_n.tDust.value=v;let S=Be.zones.map(xe=>Math.max(...[[0,1],[2,1],[0,3],[2,3]].map(([Ae,O])=>Math.hypot(xe.rect[Ae]-xe.relay[0],xe.rect[O]-xe.relay[1])))+8);for(let xe=0;xe<m;xe++)for(let Ae=0;Ae<m;Ae++)d.forEach(([O,Ze],we)=>{let Fe=-264+(Ae+.5)*4+O,pe=-264+(xe+.5)*4+Ze,it=Be.zoneAt(Fe,pe),be=(xe*m+Ae)*5+we;x[be]=it,y[be]=it===255?0:Math.hypot(Fe-Be.zones[it].relay[0],pe-Be.zones[it].relay[1])/S[it]});let w=new Float32Array(27),b=new Float32Array(27),M=new Uint8Array(27).fill(1),A=!0,R=0;function N(){A=!1;for(let xe=0,Ae=0;xe<m*m;xe++){let O=0;for(let Ze=0;Ze<5;Ze++,Ae++){let we=x[Ae];if(we===255)continue;let Fe=w[we];O+=M[we]?Fe:Q0((y[Ae]-(1-Fe)*1.35)/.35+1,0,1)}_[xe]=O*51}v.needsUpdate=!0}let C=[],G=Math.round(5+9*e.tier.dust);for(let xe of Be.zones){let[Ae,O,Ze,we]=xe.rect,Fe=Math.round(G*(Ze-Ae)*(we-O)/3400);for(let pe=0;pe<Fe;pe++)C.push([c.range(Ae-3,Ze+3),c.range(4,12),c.range(O-3,we+3),c.range(13,23),0,c(),0,c()])}for(let[xe,Ae,O]of _f)for(let Ze=0,we=Math.round(12+16*e.tier.dust);Ze<we;Ze++)C.push([xe+c.range(-1,1),1,Ae+c.range(-1,1),O,1,(Ze+c()*.5)/we,46*O,c()]);let D=new an;D.setAttribute("position",new ct([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),D.setIndex([0,1,2,0,2,3]),D.setAttribute("a0",new xn(new Float32Array(C.flatMap(xe=>xe.slice(0,4))),4)),D.setAttribute("a1",new xn(new Float32Array(C.flatMap(xe=>xe.slice(4))),4)),D.instanceCount=C.length;let B={uT:l,map:{value:Df()},tDust:_n.tDust,uDBox:_n.uDBox,uK:{value:1}},Y=new ft(D,new ht({transparent:!0,depthWrite:!1,depthTest:!1,blending:gi,blendSrc:ai,blendDst:zi,uniforms:B,vertexShader:`attribute vec4 a0,a1;uniform float uT,uK;uniform sampler2D tDust;uniform vec4 uDBox;varying vec2 q,uv2;varying vec4 c;
      void main(){vec3 p=a0.xyz;float s,a;vec3 k;
      if(a1.x<.5){float d=texture2D(tDust,(p.xz-uDBox.xy)*uDBox.zw).r;if(d<.03){gl_Position=vec4(2.,2.,2.,1.);return;}
        float t=fract(uT*(.030+.02*a1.w)+a1.y);p.xz+=vec2(.86,-.5)*(t-.5)*26.;s=a0.w*(.8+.4*t);a=d*sin(t*3.1416)*.30*uK;k=mix(vec3(.118,.074,.040),vec3(.205,.135,.078),a1.w);}
      else{float t=fract(uT*.034+a1.y);p.y+=a1.z*pow(t,.8);p.xz+=vec2(17.,-9.)*t*t*a0.w+vec2(sin(t*9.+a1.w*6.),cos(t*8.+a1.w*4.))*1.3*t;s=mix(1.6,10.5,pow(t,.75))*a0.w;a=smoothstep(0.,.05,t)*pow(1.-t,1.2)*.86;k=mix(vec3(.022,.018,.016),vec3(.115,.092,.076),smoothstep(.0,.8,t));}
      float r=a1.w*6.283+uT*(a1.w-.5)*.1,n=sin(r),o=cos(r);vec4 m=viewMatrix*vec4(p,1.);m.xy+=mat2(o,n,-n,o)*position.xy*s;q=mat2(o,n,-n,o)*position.xy;c=vec4(k,a);uv2=(position.xy*.5+.5)*.5+vec2(floor(a1.w*2.),floor(fract(a1.w*7.3)*2.))*.5;gl_Position=projectionMatrix*m;}`,fragmentShader:"varying vec2 q,uv2;varying vec4 c;uniform sampler2D map;void main(){float a=texture2D(map,uv2).a*c.a;gl_FragColor=vec4(c.rgb*(.70+.62*smoothstep(-.8,.8,q.y*.6-q.x*.8))*a,a);}"}));Y.frustumCulled=!1,Y.layers.set(1),Y.renderOrder=2,i.add(Y);let q=new si(-1,1,1,-1,1,420),ce=new di,P=new sn({side:Tt}),F=e.tier.cast?2048:4,V=e.tier.cast?1536:4;ce.matrixWorldAutoUpdate=!0,q.up.set(0,1,0);let se=new It(F,V,{depthBuffer:!0,generateMipmaps:!1});se.depthTexture=new ni(F,V,Bn),se.depthTexture.compareFunction=Za,se.depthTexture.minFilter=se.depthTexture.magFilter=Ct,a.setRenderTarget(se),a.clear(),a.setRenderTarget(null),_n.tSh.value=se.depthTexture;let he=new H().crossVectors(new H(0,1,0),Hn).normalize(),U=new H().crossVectors(Hn,he),ae=new qe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-4e-4,0,0,0,1),z=new H,ie=new WeakSet,ee=!1;function de(xe,Ae){let O=e.tier.cast&&o.map<.35;if(_n.uShK.value=O?1-Lf(o.map/.35):0,!O||e.tier===e.tiers.mid&&(ee=!ee))return;let Ze=o.d*.268*e.W/e.H*1.16,we=o.d*.268*1.42,Fe=Math.abs(he.x)*Ze+Math.abs(he.z)*we,pe=Math.abs(U.x)*Ze+Math.abs(U.z)*we+2;z.copy(o.focus),z.z-=o.d*.05;let it=2*Fe/F,be=2*pe/V,Ce=z.dot(he),I=z.dot(U);z.addScaledVector(he,Math.round(Ce/it)*it-Ce).addScaledVector(U,Math.round(I/be)*be-I),q.left=-Fe,q.right=Fe,q.top=pe,q.bottom=-pe,q.position.copy(z).addScaledVector(Hn,230),q.lookAt(z),q.updateProjectionMatrix(),q.updateMatrixWorld(),_n.uShM.value.multiplyMatrices(ae,q.projectionMatrix).multiply(q.matrixWorldInverse);for(let K of xe)for(let J of K.children)ie.has(J)||(ie.add(J),J.traverse(W=>{W.isMesh&&!W.material.transparent&&W.layers.enable(3)}));let E=a.getRenderTarget(),j=a.shadowMap.autoUpdate,ve=a.shadowMap.needsUpdate;a.shadowMap.needsUpdate=!1,a.setRenderTarget(se),a.clear(),ce.children=xe,ce.overrideMaterial=P,q.layers.set(3),a.render(ce,q);let k=a.autoClear;a.autoClear=!1,ce.children=[Ae.group],ce.overrideMaterial=null,q.layers.set(4),a.render(ce,q),a.autoClear=k,ce.children=[],a.setRenderTarget(E),a.shadowMap.needsUpdate=ve,a.shadowMap.autoUpdate=j}let Se=84,Me=kb(),Ue=Be.GATES.map(()=>new Ni(Me,yn.soft,Se)),Xe=[],Ie=new _t,rt=new ge,je=new Uint16Array(10),Ke=new Float32Array(10);for(let[xe,Ae]of Ue.entries())Ae.receiveShadow=!0,Ae.count=0,Ae.visible=!1,Ae.boundingSphere=new cn(new H(Be.GATES[xe].x+Be.GATES[xe].d[0]*9,0,Be.GATES[xe].z+Be.GATES[xe].d[1]*9),Be.GATES[xe].half+14),i.add(Ae);Be.GATES.forEach((xe,Ae)=>{let O=xe.half+2.5,Ze=[];for(let we=0;we<Se;we++){let Fe=c.range(-1,1)*O,pe=2.6+Math.pow(c(),1.7)*13;Ze.push([xe.x+xe.d[0]*pe+Math.abs(xe.d[1])*Fe,Q0(.42-pe*.05,0,.4)*c(),xe.z+xe.d[1]*pe+Math.abs(xe.d[0])*Fe,c()*dh,c.range(-.25,.25),c.range(.9,1.12),pe+c()*5])}Ze.sort((we,Fe)=>we[6]-Fe[6]),Xe.push(Ze);for(let we=0;we<Se;we++)Ue[Ae].setColorAt(we,rt.set(["#6d4a3c","#4d4238","#5b3228","#6a5b48","#43413c","#74604c"][Math.floor(c()*6)]))});function Le(){for(let xe=0;xe<10;xe++){let Ae=Math.floor(Se*(1-Math.exp(-Ke[xe]/650)));Ae!==je[xe]&&(Ue[xe].count=je[xe]=Ae,Ue[xe].visible=Ae>0)}}for(let xe=0;xe<10;xe++)for(let Ae=0;Ae<Se;Ae++){let O=Xe[xe][Ae];Ie.position.set(O[0],O[1]+.02,O[2]),Ie.rotation.set(O[4],O[3],O[4]*.6),Ie.scale.setScalar(O[5]),Ie.updateMatrix(),Ue[xe].setMatrixAt(Ae,Ie.matrix)}let Ye=0,nt=0;return{sky(xe,Ae,O){let Ze=Lf(xe),we=Lf(Ae),Fe=(I,E,j,ve,k)=>{I.set(E).lerp(rt.set(j),ve),k&&I.lerp(rt.set(k),we)},pe=In.won,it=In.lost,be=O*(1-Ze);Fe(i.background,In.bg,pe.haze,Ze,it.haze),Fe(i.fog.color,In.haze,pe.haze,Ze,it.haze),i.fog.color.multiplyScalar(1-.3*be*(1-we)),_n.uHaze.value.copy(i.fog.color),_n.uPall.value.setRGB(.128,.081,.044).multiplyScalar(1-.32*o.map),Fe(s.color,In.sun,pe.sun,Ze),r.color.set(In.sky),r.groundColor.set(In.soil),s.intensity=Ki(Ki(In.sunK,pe.sunK,Ze),it.sunK,we)*(1-.2*be),r.intensity=Ki(In.hemi,it.hemi,we);let Ce=e.look;Ce.ex.value=Ki(Ki(In.ex,pe.ex,Ze),it.ex,we),Ce.day.value=1,Ce.sat.value=Ki(In.sat,pe.sat,Ze)*(1-.25*we)*(1-.08*be),i.fog.density=Ki(Ki(In.fogK,pe.fogK,Ze),it.fogK,we)*(1+.2*be)*190/o.d},zones(xe,Ae,O,Ze){for(let we=0;we<27;we++){let Fe=Be.zones[we],[pe,it,be,Ce]=Fe.rect,I=Math.hypot((pe+be)/2-Be.TOWER.x,(it+Ce)/2-Be.TOWER.z),E=xe[we].dark?1:xe[we].light<.75?Math.round((.75-xe[we].light)*.55*12)/12:0;if(O==="dawn"&&(E=Ze>.6+I/60?0:E),O==="lost"&&(E=Ze>.6+I/90?1:E),b[we]=E,E===w[we])continue;let j=E>w[we],ve=w[we]<.5;j?M[we]=1:w[we]>.95&&(M[we]=0);let k=Ae/(j?E===1?2.6:5:O==="dawn"?3.4:2.1);w[we]=j?Math.min(E,w[we]+k):Math.max(E,w[we]-k),A=!0}A&&(R^=1)&&N()},level:xe=>w[xe],jump(xe){xe.forEach((Ae,O)=>{w[O]=Ae.dark?1:0,M[O]=1}),N()},kick(xe,Ae,O,Ze,we){let[Fe,pe,it]=Gi.dustColor;for(let be of Ae)if(be.shown&&be.kind!=="wick"&&(be.kind==="owl"?be.y-(be.floor??0)<17:be.speed>2)&&Math.random()<xe*(be.kind==="owl"?7:5+be.speed))if(be.kind==="owl"){let Ce=Math.random()*dh;t.put(Ks,be.x+Math.cos(Ce)*3.5,(be.floor??0)+.4,be.z+Math.sin(Ce)*3.5,Math.cos(Ce)*6,.5,Math.sin(Ce)*6,1.1,1,3.2,Fe,pe,it,0,2)}else{let Ce=Math.random()<.5?-1.4:1.4;t.put(Ks,be.x-Math.sin(be.ry)*3+Math.cos(be.ry)*Ce,.5,be.z-Math.cos(be.ry)*3-Math.sin(be.ry)*Ce,Math.random()-.5,.9,Math.random()-.5,1.5,.9,3.1,Fe,pe,it,0,1)}if(!((nt+=xe)<.05||o.map>.4)){nt=0;for(let be=0;be<9;be++){let Ce=o.focus.x+(Math.random()*2-1)*o.radius*1.7,I=o.focus.z+(Math.random()*2-1)*o.radius*1.3,E=Be.cellOf(Ce,I);if(E<0)continue;let j=O.walkers[E]+O.runners[E];j>4&&Math.random()<j/13&&t.put(Ks,Ce,.6,I,.9,.7,-.5,2.2,1.4,4.4,Fe*.9,pe*.88,it*.84,0,.4)}}},kill(xe){for(let Ae=0;Ae<10;Ae++){let O=Be.GATES[Ae],Ze=(xe.x-O.x)*O.d[0]+(xe.z-O.z)*O.d[1];if(Ze>0&&Ze<26&&Math.abs((xe.x-O.x)*O.d[1])+Math.abs((xe.z-O.z)*O.d[0])<O.half+6){Ke[Ae]+=xe.n;break}}},past(xe){Ke.fill(xe/14),Le()},cleared(xe,Ae){let[O,Ze,we]=Gi.dustColor;for(let Fe=0;Fe<3;Fe++)for(let pe=0,it=26;pe<it;pe++){let be=(pe+Math.random())/it*dh,Ce=16+Fe*9+Math.random()*6;t.put(Ks,xe+Math.cos(be)*3,.8+Math.random()*2,Ae+Math.sin(be)*3,Math.cos(be)*Ce,.8+Math.random()*1.4,Math.sin(be)*Ce,1.5+Math.random()*.9,1.6,6.5,O,Ze,we,0,1,Fe*.12)}},crushed(xe){let[Ae,O,Ze]=Gi.dustColor;for(let we=0;we<9;we++){let Fe=Math.random()*dh;t.put(Ks,xe.x+Math.cos(Fe),.6,xe.z+Math.sin(Fe),Math.cos(Fe)*4,1.2,Math.sin(Fe)*4,1,.8,2.4,Ae,O,Ze,0,2)}u=!0},moved(){u=!0},frame(xe){Ye+=xe,p+=xe,Ye>.4&&(Ye=0,Le()),u&&p>e.tier.sunGap&&(u=!1,p=0,a.shadowMap.needsUpdate=!0),B.uK.value=Ki(1,.8,o.map)},castShadows:de,placeSun:g}}function kb(){let i=new kn,e="#d6b89a",t="#ffffff",n="#8a8078";return i.box("soft",t,0,0,0,.5,.26,.72),i.box("soft",e,.05,.02,.52,.24,.24,.28,.3),i.box("soft",n,-.16,0,-.72,.19,.18,.86,.16),i.box("soft",n,.2,0,-.68,.19,.18,.84,-.3),i.box("soft",e,-.52,0,.3,.66,.12,.14,.4),i.box("soft",t,.5,0,.12,.62,.13,.15,-.7),i.geometry("soft")}var Hb=[...new Set(Be.GATES.map(i=>i.half*2+8))],Vb=[0,1,2],Tn=i=>(e,t,n=5)=>{let s=new kn(i.swap);return i(s,e,Ut(n),t),s},Gb=i=>Object.assign(i,{swap:{cyl:"cyl6"}}),Ro=(i,e,t,n={})=>Tn((s,r,a,o)=>{sh(s,r,a,i,e,t,{...n,col:n.hospital?o?le.hospitalDay:le.hospitalNight:n.col,day:o,R2:Ut(41)})}),Wb=i=>Tn((e,t,n)=>Mo[i](e,n,0,0,0,t.plaster[0])),qb=i=>Tn((e,t,n)=>Qc[i](e,n)),tg=[{id:"unit.anvil",kind:"unit",name:"\u94C1\u7827",en:"Anvil",from:"live",file:"anvil",team:!0,params:!0,budget:{tris:1500,bytes:4e4},size:8,mid:1.2,rules:"ls-unit-design"},{id:"unit.rain",kind:"unit",name:"\u8FDE\u67B7",en:"Flail",from:"live",file:"rain",team:!0,params:!0,budget:{tris:1500,bytes:4e4},size:9,mid:1.2,rules:"ls-unit-design"},{id:"unit.wick",kind:"unit",name:"\u706F\u82AF",en:"Wick",from:"live",file:"wick",team:!0,params:!0,budget:{tris:900,bytes:4e4},size:6.5,mid:1.1,rules:"ls-unit-design",note:"\u4E09\u4EBA\u4E00\u7EC4\uFF1A\u673A\u67AA\u624B\uFF08\u62B1\u7740\u52A0\u7279\u6797\uFF0C\u5168\u7EC4\u6700\u5BBD\uFF09\u3001\u6B65\u67AA\u624B\uFF08\u6700\u7626\uFF09\u3001\u73ED\u957F\uFF08\u7535\u53F0\u548C\u5929\u7EBF\u65D7\uFF09"},{id:"unit.owl",kind:"unit",name:"\u6E38\u96BC",en:"Falcon",from:"live",file:"owl",team:!0,params:!0,budget:{tris:1500,bytes:4e4},size:10,mid:0,fly:12,rules:"ls-unit-design"},{id:"foe.walker",kind:"foe",name:"\u884C\u5C38\u3001\u5954\u88AD\u8005",from:"note",budget:{tris:120},rules:"ls-unit-design",note:"\u5C38\u7FA4\u7531 src/game/walker.js \u548C horde.js \u73B0\u573A\u751F\u6210\u3001\u5B9E\u4F8B\u5316\u7ED8\u5236\uFF0C\u4E0D\u70D8\u7119\uFF1B\u8FD9\u91CC\u53EA\u7559\u4E00\u884C"},{id:"foe.brute",kind:"foe",name:"\u5DE8\u6C49",en:"Brute",from:"live",file:"brute",budget:{tris:600,bytes:2e4},size:4,mid:1.4,rules:"ls-unit-design"},{id:"foe.spitter",kind:"foe",name:"\u55B7\u5410\u8005",en:"Spitter",from:"live",file:"spitter",budget:{tris:500,bytes:2e4},size:4,mid:1.3,rules:"ls-unit-design"},{id:"foe.boss",kind:"foe",name:"\u566C\u706F\u8005",en:"The Lamp Eater",from:"live",file:"boss",params:!0,budget:{tris:6e3,bytes:9e4},size:30,mid:9,rules:"ls-unit-design",note:"\u80A9\u9AD8\u7EA6 14 \u7C73\u3001\u957F\u7EA6 25 \u7C73\uFF1B\u80F8\u53E3\u5230\u5589\u5499\u662F\u7089\u706B\uFF0C\u80CC\u4E0A\u7684\u706F\u6746\u5206\u4E09\u6279\u6389\uFF08setStage\uFF09"},{id:"prop.barricade",kind:"prop",name:"\u5173\u53E3\u8DEF\u969C",from:"live",file:"barricade",variants:Hb.flatMap(i=>Vb.map(e=>({w:i,st:e}))),names:i=>`${i.w} \u7C73 \xB7 ${["\u5B8C\u597D","\u53D7\u635F","\u7834\u53E3"][i.st]}`,budget:{tris:5500,bytes:215e3},size:17,mid:1.6,turn:0,rules:"ls-scene-design",note:"\u6BCF\u4E2A\u8DEF\u5BBD\u4E09\u79CD\u72B6\u6001\uFF1B\u4E09\u89D2\u5F62\u9884\u7B97\u6309\u6700\u5927\u7684\u4E00\u4E2A\u7B97\uFF0C\u5927\u5C0F\u662F\u516D\u4E2A\u52A0\u8D77\u6765\uFF08\u5360\u6574\u4E2A\u6A21\u578B\u5305\u7684\u5927\u534A\uFF0C\u4EE5\u540E\u91CD\u505A\u65F6\u5E94\u5F53\u7626\u4E0B\u6765\uFF09"},{id:"prop.relay",kind:"prop",name:"\u914D\u7535\u7BB1",from:"live",file:"relay",budget:{tris:500,bytes:15e3},size:6.5,mid:2.6,turn:.4,rules:"ls-scene-design"},{id:"landmark.respawn",kind:"landmark",name:"\u91CD\u751F\u70B9\u5149\u5708",from:"live",file:"respawn",variants:[{r:15.5,y:.2}],budget:{tris:700,bytes:15e3},size:38,mid:0,site:"lighthouse",rules:"ls-scene-design"},{id:"landmark.lighthouse",kind:"landmark",name:"\u706F\u5854",from:"parts",make:Tn((i,e)=>rh(i,e,{x:0,z:0,r:13})),budget:{tris:1800},size:48,mid:20,site:"lighthouse",rules:"ls-scene-design"},{id:"landmark.hospital",kind:"landmark",name:"\u533B\u9662\u4E3B\u697C",from:"parts",make:Ro(36,24,5,{hospital:!0}),budget:{tris:4e3},size:44,mid:7,site:"hospital",rules:"ls-scene-design",note:"\u73B0\u5728\u53EA\u662F\u4E00\u680B\u989C\u8272\u4E0D\u540C\u7684\u697C\uFF0C\u7279\u5F81\u5F85\u505A"},{id:"building.low",kind:"building",name:"\u77EE\u697C",from:"parts",make:Ro(18,15,3),budget:{tris:2500},size:28,mid:5,site:"floors:3",rules:"ls-scene-design",note:"\u8857\u533A\u91CC\u7684\u697C\u90FD\u662F\u540C\u4E00\u4E2A\u751F\u6210\u51FD\u6570\uFF0C\u5DEE\u522B\u53EA\u5728\u5360\u5730\u3001\u5C42\u6570\u548C\u968F\u673A\u6570\uFF1B\u516B\u79CD\u697C\u578B\u5F85\u505A"},{id:"building.mid",kind:"building",name:"\u516D\u5C42\u697C",from:"parts",make:Ro(24,18,6),budget:{tris:3500},size:40,mid:9,site:"floors:6",rules:"ls-scene-design"},{id:"building.tower",kind:"building",name:"\u9AD8\u697C\uFF08\u5E26\u8BBE\u5907\u5C42\u548C\u822A\u7A7A\u706F\uFF09",from:"parts",make:Ro(21,21,10),budget:{tris:4500},size:64,mid:16,site:"floors:10",rules:"ls-scene-design"},{id:"building.far",kind:"building",name:"\u8857\u533A\u5916\u7684\u65B9\u5757",from:"parts",make:Ro(21,15,4,{plain:!0,roof:le.roofFarA}),budget:{tris:400},size:32,mid:6,site:"far",rules:"ls-scene-design",note:"\u8BC4\u5BA1\u8BA4\u4E3A\u50CF\u683C\u5B50\uFF0C\u5F85\u91CD\u505A"},{id:"prop.lamp",kind:"prop",name:"\u8DEF\u706F",from:"parts",make:Tn((i,e)=>Hc(i,e,0,0,0,!0,[])),budget:{tris:150},size:10,mid:3.8,rules:"ls-scene-design"},{id:"prop.car",kind:"prop",name:"\u505C\u7740\u7684\u8F66",from:"parts",make:Tn(Gb(i=>lh(i))),budget:{tris:300},size:6,mid:.8,rules:"ls-scene-design",note:"\u5B9E\u4F8B\u5316\u7ED8\u5236\uFF0C\u8F66\u8EAB\u989C\u8272\u7531\u6BCF\u8F86\u8F66\u7ED9"},{id:"prop.containers",kind:"prop",name:"\u5C01\u8DEF\u7684\u96C6\u88C5\u7BB1",from:"parts",make:Tn((i,e,t)=>ah(i,t,0,0,0)),budget:{tris:150},size:22,mid:2.5,rules:"ls-scene-design"},{id:"prop.fence",kind:"prop",name:"\u94C1\u76AE\u56F4\u680F",from:"parts",make:Tn((i,e,t)=>oh(i,e,t,-9,0,9,0)),budget:{tris:250},size:19,mid:1.3,rules:"ls-scene-design"},{id:"prop.tree",kind:"prop",name:"\u6811",look:"night",from:"parts",make:Tn((i,e,t)=>po(i,e,t,0,0,1.2)),budget:{tris:800},size:8,mid:2.6,rules:"ls-scene-design"},{id:"prop.stall",kind:"prop",name:"\u644A\u4F4D",look:"day",from:"parts",make:Tn((i,e)=>ih(i,Ut(99))),budget:{tris:480},size:4.5,mid:1.2,rules:"ls-scene-design",note:"\u5B9E\u4F8B\u5316\u7ED8\u5236\uFF0C\u6761\u7EB9\u989C\u8272\u7531\u6BCF\u4E2A\u644A\u4F4D\u7ED9\uFF1B\u8F66\u8F86\u80FD\u538B\u6241"},{id:"prop.palm",kind:"prop",name:"\u68D5\u6988",look:"day",from:"parts",make:Tn((i,e,t)=>Xs(i,t,0,0,1)),budget:{tris:450},size:13,mid:4.5,rules:"ls-scene-design"},{id:"prop.shrub",kind:"prop",name:"\u704C\u6728",look:"day",from:"parts",make:Tn((i,e,t)=>So(i,t,0,0,1.3)),budget:{tris:400},size:4,mid:.6,rules:"ls-scene-design"},{id:"prop.gatebags",kind:"prop",name:"\u5173\u53E3\u6C99\u888B\u5899",look:"day",from:"parts",make:Tn((i,e,t)=>eh(i,t)),budget:{tris:1400},size:5.5,mid:.5,rules:"ls-scene-design"},{id:"prop.pennant",kind:"prop",name:"\u8857\u574A\u65D7",look:"day",from:"parts",make:Tn(i=>th(i,0,0)),budget:{tris:80},size:9,mid:3.8,rules:"ls-scene-design"},{id:"prop.pyre",kind:"prop",name:"\u70E7\u6BC1\u7684\u6B8B\u9AB8",look:"day",from:"parts",make:Tn((i,e,t)=>nh(i,t)),budget:{tris:150},size:8,mid:.6,rules:"ls-scene-design"},...[["crates","\u8857\u8FB9\u6728\u7BB1",100],["drums","\u8857\u8FB9\u6CB9\u6876",200],["bags","\u8857\u8FB9\u6C99\u888B",520],["rubble","\u8857\u8FB9\u788E\u7816",60]].map(([i,e,t])=>({id:"prop.kerb-"+i,kind:"prop",name:e,look:"day",from:"parts",make:qb(i),budget:{tris:t},size:4.5,mid:.4,rules:"ls-scene-design"})),...[["tank","\u5C4B\u9876\u6C34\u7BB1",350],["ac","\u5C4B\u9876\u7A7A\u8C03",260],["hut","\u5C4B\u9876\u697C\u68AF\u95F4",160],["solar","\u5C4B\u9876\u592A\u9633\u80FD\u677F",80],["dish","\u5C4B\u9876\u536B\u661F\u9505",100],["wash","\u5C4B\u9876\u667E\u8863\u7EF3",150],["shade","\u5C4B\u9876\u906E\u9633\u68DA",180],["junk","\u5C4B\u9876\u6742\u7269",80],["mat","\u5C4B\u9876\u5730\u6BEF",12],["mast","\u5C4B\u9876\u5929\u7EBF",80]].map(([i,e,t])=>({id:"prop.roof-"+i,kind:"prop",name:e,look:"day",from:"parts",make:Wb(i),budget:{tris:t},size:5,mid:1,rules:"ls-scene-design"}))];var ph=i=>tg.find(e=>e.id===i);var ji={bg:"#0a1018",fog:"#101a26",sky:"#6f8fb5",soil:"#1b1a1c",hemi:.95,sun:"#8fb2e0",sunK:.95,ex:1.5,fogK:.0018},Jr=Math.tan(15*Math.PI/180),Uf=55*Math.PI/180,mh=10.4,jr=600,Ff=i=>i*Math.PI/180,Xb=$e?ot:Vr.A.pal,Wt=N0("high"),{scene:Wn,renderer:Es,camera:Nf,look:Si,rig:Qs,composer:ng}=Wt;Wt.resize();var Ji=new Oa(ji.sky,ji.soil,ji.hemi),on=new Cr(ji.sun,ji.sunK),Ss=new Cr("#ffffff",0);Wn.background=new ge(ji.bg);Wn.fog=new ba(ji.fog,ji.fogK);Wn.add(Ji,on,Ss,Ss.target);on.position.set(170,230,-120);on.castShadow=!0;Object.assign(on.shadow.camera,{left:-300,right:300,top:300,bottom:-300,near:10,far:700});on.shadow.mapSize.setScalar(4096);on.shadow.bias=-5e-4;on.shadow.normalBias=.12;Es.shadowMap.autoUpdate=!1;var Co=new mn,Ot=new tn(30,1,1,2e3),ig=new sn({color:"#000",fog:!1});Wn.add(Co);Ot.layers.enable(1);var Js,ws,Qr=null,tt={id:"unit.anvil",v:null,light:$e?"day":"night",size:"near",team:"me",yaw:35,pitch:27,zoom:1,live:!1,patch:null},Jt=null,Of=3,ea=.6,Bf=[0,0],wi=null,Yb=(i,e)=>{for(let t=2;t<60;t+=2)if(I0(i+Hn.x*t,e+Hn.z*t)>Hn.y*t+.5)return!0;return!1};function Zb(){let i=null,e=-1e9;for(let t of ws.lamps)if(t.p[1]>5)for(let[n,s]of[[7,0],[-7,0],[0,7],[0,-7]]){let r=t.foot[0]+n,a=t.foot[1]+s;if(!Be.unitFree(r,a,5)||Math.hypot(r,a)<45||a>60)continue;let o=Math.min(...ws.fleet.list.map(c=>Math.hypot(c.x-r,c.z-a))),l=Math.min(o,16)-($e&&Yb(r,a)?30:0)-Math.abs(Math.hypot(n,s)-7)-Math.abs(a+60)*.02;l>e&&(e=l,i=[r,a])}return i??[0,-60]}function $b(i){if(i.site==="lighthouse")return{x:Be.TOWER.x,z:Be.TOWER.z,there:!0};let e=t=>({x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2,there:!0});if(i.site==="hospital")return e(Be.buildings.find(t=>t.kind==="hospital"));if(i.site==="far")return{x:-236,z:-120,there:!0};if(i.site?.startsWith("floors:")){let t=+i.site.slice(7);return e([...Be.buildings].filter(n=>n.kind!=="hospital").sort((n,s)=>Math.abs(n.floors-t)-Math.abs(s.floors-t)||Math.hypot(n.x0,n.z0)-Math.hypot(s.x0,s.z0))[0])}return{x:Bf[0],z:Bf[1],there:!1}}function sg(i,e){let t=bs[e.team],n=e.v??i.variants?.[0]??{},s;if(i.from==="live"){let r=i.id.split(".")[1];s=r==="barricade"?_o(n.w):r==="relay"?yo():r==="respawn"?bo(n.r,n.y):jc[r](t),r==="barricade"&&s.userData.setState(["ok","hurt","broken"][n.st]),s.userData.move=a=>{let o=s.userData;r==="owl"?o.spin(a):r==="relay"?o.tick(a):o.pose?.(a,r==="wick"?e.state??"aim":e.state??"walk")}}else{s=new mn;let r=i.make(Xb,$e);for(let a of Object.keys(r.parts)){let o=r.geometry(a);(a==="glow"||a==="facade"||a==="tower")&&o.setAttribute("aZ",new wt(new Uint8Array(o.attributes.position.count),1)),s.add(new ft(o,yn[a]??yn.soft))}s.userData.solidAll=!0}return s.traverse(r=>{r.isMesh&&(r.frustumCulled=!1,r.castShadow=!r.material.transparent,r.receiveShadow=!0)}),s}function zf(){Jt&&(Co.remove(Jt),Jt=null)}function ta(i){let e=tt;tt={...tt,...i},i.id&&i.id!==e.id&&(pf(e.id,null),"patch"in i||(tt.patch=null),"v"in i||(tt.v=null),tt.state=i.state);let t=ph(tt.id);if(!t||t.from==="note")return zf();("patch"in i||i.id!==void 0)&&pf(t.id,tt.patch),zf(),Jt=sg(t,tt);let n=tt.light==="studio"||tt.light==="black"||tt.light==="card",s=$b(t),r=Ff(tt.yaw),a=Wt.H;if(wi={a:t,air:n,at:s},n?Jt.position.set(0,jr+(t.fly,0),0):Jt.position.set(s.x,t.fly??Ys(s.x,s.z),s.z),t.fly&&(Jt.userData.setAltitude(n?.9:t.fly),n)){let d=Jt.userData.fx;d&&(d.visible=!1)}Jt.visible=n||!s.there,Jt.rotation.y=n||!tt.fixed?r:0,Co.add(Jt),tt.light==="black"&&Jt.traverse(d=>{(d.isMesh||d.isPoints||d.isSprite)&&(d.isMesh&&(Jt.userData.solidAll?!d.material.transparent:d===Jt.userData.body||d.userData.solid)?d.material=ig:d.visible=!1)});let o=(t.size??8)*(tt.size==="map",1),l=tt.size==="game"&&!n?0:t.mid??1,c,h;tt.size==="game"?(c=a/(2*Jr*mh)/tt.zoom,h=Uf):tt.size==="map"?(c=Math.max(430/(2*Jr),470/(2*Jr*Wt.W/a))*.99/tt.zoom,h=64*Math.PI/180):(c=o/(2*Jr)*1.12/Math.min(1,Wt.W/a/1.2)/tt.zoom,h=Ff(tt.pitch));let f=n||tt.size==="map"?0:s.x,u=n?0:tt.size==="map"?-24:s.z,p=Jt.position.y*(tt.size==="map"?0:1)-(t.fly&&!n&&tt.size==="game"?t.fly*0:0),g=s.there&&!n&&tt.size==="near"?r:0,m=p+(tt.size==="map"?0:l);Ot.fov=30,Ot.aspect=Wt.W/a,Ot.near=Math.max(.5,c-170),Ot.far=c+420,Ot.position.set(f+Math.sin(g)*Math.cos(h)*c,m+Math.sin(h)*c,u+Math.cos(g)*Math.cos(h)*c),Ot.lookAt(f,m,u),tt.shift?Ot.setViewOffset(Wt.W,Wt.H,tt.shift[0]*Wt.W,tt.shift[1]*Wt.H,Wt.W,Wt.H):Ot.clearViewOffset(),Ot.updateProjectionMatrix(),Ot.updateMatrixWorld(),Ot.userData.px=2*Jr/Es.domElement.height,Nf.position.copy(Ot.position),Nf.quaternion.copy(Ot.quaternion),Nf.updateMatrixWorld(),Qs.d=c,Qs.focus.set(f,0,u),Qs.map=tt.size==="map"?1:0,ng.passes[0].camera=Ot,rg(n),Of=3,kf()}function rg(i){let e=ji;if(Ss.intensity=0,Si.hurt.value=0,Si.sat.value=1,ws.cones&&(ws.cones.visible=!i),i){let t=tt.light==="card";Wn.background=new ge(tt.bg??(tt.light==="black"?"#8a8f94":"#23272c")),Wn.fog.density=0,Si.vg.value=0,Si.day.value=0,Si.ex.value=1.5,Ji.color.set("#cfd6de"),Ji.groundColor.set("#3a3836"),Ji.intensity=1.9,on.color.set(t?"#fff6ea":"#ffffff"),on.intensity=t?3.9:3.3,on.position.set(-120,230,160),on.target.position.set(0,0,0),on.target.updateMatrixWorld(),t&&(Ss.color.set("#9fc4ff"),Ss.intensity=6,Ss.position.set(90,jr+60,-120),Ss.target.position.set(0,jr,0),Ss.target.updateMatrixWorld()),dt.uXr.value.set(0,0,1,0);return}$e?(Qr.placeSun(),Ji.color.set("#ffffff"),Qr.sky(0,0,0),Wn.background?.isColor!==!0&&(Wn.background=new ge("#cbb796")),Si.vg.value=.42):(Wn.background=new ge(e.bg),Wn.fog.density=e.fogK*190/Qs.d,Ji.color.set(e.sky),Ji.groundColor.set(e.soil),Ji.intensity=e.hemi,on.color.set(e.sun),on.intensity=e.sunK,on.position.set(170,230,-120),on.target.position.set(0,0,0),on.target.updateMatrixWorld(),Si.ex.value=e.ex,Si.day.value=0,Si.vg.value=.85,Si.sat.value=.92),dt.uXr.value.set(wi.at.x,wi.at.z,62,tt.size==="game"&&wi.a.from==="live"&&!wi.at.there?1:0),Es.shadowMap.needsUpdate=!0}function kf(){let i=Jt?.userData??{},e=i.tris??0;i.tris||Jt?.traverse(n=>{n.isMesh&&(e+=n.geometry.attributes.position.count/3)});let t={ready:!0,id:tt.id,day:$e,tris:Math.round(e),light:tt.light,size:tt.size};return parent!==window&&parent.postMessage(t,"*"),t}function Po(i){mf(i),dt.uClk.value=i,Jt?.userData.move?.(i),Js.far.d=Qs.d,!wi?.air&&$e&&(Qr.zones(Kb,.016,"",0),Qr.frame(.5),Qr.castShadows([Co],Jb)),Js.update(i,Ot,Es.domElement.height),Js.rain.k.value=wi?.air||$e?0:.1*(tt.size==="map"?.2:1),Js.rain.c.value.copy(Qs.focus),Js.beams.visible=!1,Wt.render()}var Kb=Be.zones.map(()=>({dark:!1,light:1})),Jb={group:new mn};window.__show=i=>{ta(i);for(let e=0;e<3;e++)Po(ea);return kf()};window.__png=(i="image/png",e)=>(Po(ea),Es.domElement.toDataURL(i,e));window.__cut=async(i,e,t,n="image/webp",s=.92)=>{let r=_=>{window.__show({...i,bg:_}),Po(ea);let v=document.createElement("canvas");v.width=e,v.height=t;let S=v.getContext("2d",{willReadFrequently:!0});return S.imageSmoothingQuality="high",S.drawImage(Es.domElement,0,0,e,t),[v,S,S.getImageData(0,0,e,t)]},a=Wt.bloom.enabled;Wt.bloom.enabled=!i.sharp;let[o,l,c]=r("#000000"),h=r("#ffffff")[2],f=c.data,u=h.data,p=[f[0],f[1],f[2]],g=[u[0],u[1],u[2]];Wt.bloom.enabled=a;let m=e,d=0,x=t,y=0;for(let _=0;_<f.length;_+=4){let v=0;for(let A=0;A<3;A++)v+=(u[_+A]-f[_+A])/Math.max(1,g[A]-p[A])/3;let S=1-v;S=S<.02?0:S>.985?1:S;let w=Math.max(f[_]-p[0],f[_+1]-p[1],f[_+2]-p[2],0)/255;S=Math.max(S,w>.03?Math.min(1,w):0);for(let A=0;A<3;A++)f[_+A]=S?Math.min(255,Math.max(0,f[_+A]-p[A]*(1-S))/S):0;f[_+3]=S*255;let b=_/4%e,M=_/4/e|0;if(S<.98){let A=Math.min(b,M,e-1-b,t-1-M)/(Math.min(e,t)*.14);A<1&&(f[_+3]*=A*A*(3-2*A))}else m=Math.min(m,b),d=Math.max(d,b),x=Math.min(x,M),y=Math.max(y,M)}return l.putImageData(c,0,0),{url:o.toDataURL(n,s),box:[m,x,d,y]}};window.__row=(i,e=1,t=3)=>{zf(),tt={...tt,light:"black",size:"game",id:i[0],patch:null},wi={a:ph(i[0]),air:!0,at:{x:0,z:0}};let n=new mn,s=[],r=0;for(let o of i){let l=ph(o),c=sg(l,{...tt,v:null,state:void 0});c.rotation.y=Ff(35),l.fly&&c.userData.setAltitude(.9),c.userData.move?.(.6),c.updateMatrixWorld(!0);let h=c.userData.body,f=new Un().setFromObject(h,!0),u=f.max.x-f.min.x;c.position.x=r-f.min.x,c.position.z=-(f.max.z+f.min.z)/2,s.push([o,r+u/2,u]),r+=u+t,c.traverse(p=>{p.isMesh&&(p===h||p.userData.solid?p.material=ig:p.visible=!1)}),n.add(c)}n.position.set(-(r-t)/2,jr,0),Co.add(n),Jt=n;let a=Wt.H/(2*Jr*mh*e);Ot.aspect=Wt.W/Wt.H,Ot.near=Math.max(.5,a-170),Ot.far=a+420,Ot.position.set(0,jr+Math.sin(Uf)*a,Math.cos(Uf)*a),Ot.lookAt(0,jr,0),Ot.updateProjectionMatrix(),Ot.updateMatrixWorld(),ng.passes[0].camera=Ot,Qs.d=a,rg(!0);for(let o=0;o<3;o++)Po(ea);return s.map(([o,l,c])=>({id:o,x:Wt.W/2+(l-(r-t)/2)*mh*e,w:c*mh*e}))};var na=Es.domElement,js=null;na.style.touchAction="none";na.addEventListener("pointerdown",i=>{js=[i.clientX,i.clientY,tt.yaw,tt.pitch],na.setPointerCapture(i.pointerId)});na.addEventListener("pointerup",()=>{js=null});na.addEventListener("pointermove",i=>{if(!js)return;let e=wi?.at.there&&!wi.air?-1:1;ta({yaw:js[2]+(i.clientX-js[0])*.5*e,pitch:Math.min(88,Math.max(2,js[3]+(i.clientY-js[1])*.3))})});na.addEventListener("wheel",i=>{i.preventDefault(),ta({zoom:Math.min(8,Math.max(.3,tt.zoom*Math.exp(-i.deltaY*.0012)))})},{passive:!1});addEventListener("message",i=>{i.data?.show&&ta(i.data.show),i.data?.row&&window.__row(i.data.row,i.data.k)});(async()=>{if(await b0(),Js=j0(Wn),ws=D0(Wn,Es),$e)Qr=eg({scene:Wn,stage:Wt,fx:Js,world:ws,sun:on,hemi:Ji});else{for(let t=0;t<38;t++)ws.power.set(t,1);ws.power.flush()}Bf=Zb(),addEventListener("resize",()=>{Wt.resize(),ta({})});let i=new URLSearchParams(location.search);i.has("id")&&(tt.id=i.get("id")),ta({}),window.__ready=kf();let e=performance.now();requestAnimationFrame(function t(){requestAnimationFrame(t),!window.__still&&(tt.live&&(ea=(performance.now()-e)/1e3),(tt.live||Of>0)&&(Of--,Po(ea)))})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
