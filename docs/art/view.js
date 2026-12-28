(()=>{var yg=Object.defineProperty;var bg=(i,e)=>{for(var t in e)yg(i,t,{get:e[t],enumerable:!0})};var qd=0,su=1,Xd=2;var ds=1,Yd=2,Dr=3,ps=0,En=1,At=2,zi=0,ms=1,Cn=2,ru=3,au=4,xi=5;var Ns=100,Zd=101,$d=102,Kd=103,Jd=104,jd=200,ci=201,Qd=202,ep=203,ou=204,ki=205,tp=206,np=207,ip=208,sp=209,rp=210,ap=211,op=212,lp=213,cp=214,hl=0,ul=1,fl=2,gr=3,dl=4,pl=5,ml=6,gl=7,Gl=0,hp=1,up=2,vi=0,lu=1,cu=2,hu=3,uu=4,fu=5,du=6,pu=7,Yh="attached",fp="detached",mu=300,Us=301,Lr=302,Wl=303,ql=304,xr=1e3,fi=1001,xl=1002,nn=1003,dp=1004;var Va=1005;var Pt=1006,Xl=1007;var Bn=1008;var hn=1009,gu=1010,xu=1011,Nr=1012,Yl=1013,zn=1014,kn=1015,Ut=1016,Zl=1017,$l=1018,Fs=1020,vu=35902,_u=35899,yu=1021,bu=1022,Tn=1023,Ni=1026,Hi=1027,gs=1028,Kl=1029,_i=1030,Jl=1031;var jl=1033,Ga=33776,Wa=33777,qa=33778,Xa=33779,Ql=35840,ec=35841,tc=35842,nc=35843,ic=36196,sc=37492,rc=37496,ac=37488,oc=37489,Ya=37490,lc=37491,cc=37808,hc=37809,uc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,xc=37816,vc=37817,_c=37818,yc=37819,bc=37820,Mc=37821,Sc=36492,wc=36494,Ec=36495,Tc=36283,Ac=36284,Za=36285,Rc=36286;var ga=2300,vl=2301,ll=2302,Zh=2303,$h=2400,Kh=2401,Jh=2402;var pp=3200;var $a=0,mp=1,Vi="",Un="srgb",xa="srgb-linear",va="linear",wt="srgb";var cl=7680;var gp=519,xp=512,vp=513,_p=514,Ka=515,yp=516,bp=517,Mu=518,Su=519,wu=35044,Gi=35048;var Ja="300 es",Zn=2e3,vr=2001;function Mg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mp(){let i=_a("canvas");return i.style.display="block",i}var od={},_r=null;function ya(...i){let e="THREE."+i.shift();_r?_r("log",e,...i):console.log(e,...i)}function Sp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=Sp(i);let e="THREE."+i.shift();if(_r)_r("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=Sp(i);let e="THREE."+i.shift();if(_r)_r("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ma(...i){let e=i.join(" ");e in od||(od[e]=!0,$e(...i))}function wp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ep={[hl]:hl,[fl]:ml,[dl]:dl,[gr]:pl,[ul]:ul,[ml]:fl,[gl]:gl,[pl]:gr},di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mh=Math.PI/180,_l=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function wg(i,e){return(i%e+e)%e}function Sh(i,e,t){return(1-t)*i+t*e}function Tp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ap(i,e){if(e.constructor===Float32Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Rp(i,e){if(e.constructor===Float32Array)return i;let t=Cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],m=r[a+3];if(u!==m||l!==d||c!==p||h!==g){let f=l*d+c*p+h*g+u*m;f<0&&(d=-d,p=-p,g=-g,m=-m,f=-f);let x=1-o;if(f<.9995){let _=Math.acos(f),y=Math.sin(_);x=Math.sin(x*_)/y,o=Math.sin(o*_)/y,l=l*x+d*o,c=c*x+p*o,h=h*x+g*o,u=u*x+m*o}else{l=l*x+d*o,c=c*x+p*o,h=h*x+g*o,u=u*x+m*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ld.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new V,ld=new Wt,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],m=s[0],f=s[3],x=s[6],_=s[1],y=s[4],v=s[7],E=s[2],S=s[5],b=s[8];return r[0]=a*m+o*_+l*E,r[3]=a*f+o*y+l*S,r[6]=a*x+o*v+l*b,r[1]=c*m+h*_+u*E,r[4]=c*f+h*y+u*S,r[7]=c*x+h*v+u*b,r[2]=d*m+p*_+g*E,r[5]=d*f+p*y+g*S,r[8]=d*x+p*v+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=u*m,e[1]=(s*c-h*n)*m,e[2]=(o*n-s*a)*m,e[3]=d*m,e[4]=(h*t-s*l)*m,e[5]=(s*r-o*t)*m,e[6]=p*m,e[7]=(n*l-c*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new tt,cd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eg(){let i={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xa]:{primaries:e,whitePoint:n,transfer:va,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),i}var xt=Eg();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=_a("canvas")),tr.width=e.width,tr.height=e.height;let s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_a("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tg=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Th(s[a].image)):r.push(Th(s[a]))}else r=Th(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var Ag=0,Ah=new V,wn=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=Pt,a=Bn,o=Tn,l=hn,c=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=xs(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xr:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case xl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xr:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case xl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=mu;wn.DEFAULT_ANISOTROPY=1;var _t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],m=l[2],f=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(p+1)/2,E=(x+1)/2,S=(h+d)/4,b=(u+m)/4,M=(g+f)/4;return y>v&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=b/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=b/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((f-g)*(f-g)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(u-m)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ba=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ls=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,m,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,m,f)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,m,f){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=g,x[11]=m,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,m=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-m*c,t[9]=-o*l,t[2]=m-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,m=c*u;t[0]=d+m*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=m+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,m=c*u;t[0]=d-m*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=m-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,m=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+m,t[1]=l*u,t[5]=m*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,m=o*c;t[0]=l*h,t[4]=m-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-m*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,m=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+m,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=m*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rg,e,Cg)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ns.crossVectors(n,Ln),ns.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ns.crossVectors(n,Ln)),ns.normalize(),Fo.crossVectors(Ln,ns),s[0]=ns.x,s[4]=Fo.x,s[8]=Ln.x,s[1]=ns.y,s[5]=Fo.y,s[9]=Ln.y,s[2]=ns.z,s[6]=Fo.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],m=n[6],f=n[10],x=n[14],_=n[3],y=n[7],v=n[11],E=n[15],S=s[0],b=s[4],M=s[8],T=s[12],C=s[1],I=s[5],R=s[9],O=s[13],P=s[2],U=s[6],G=s[10],W=s[14],se=s[3],D=s[7],F=s[11],H=s[15];return r[0]=a*S+o*C+l*P+c*se,r[4]=a*b+o*I+l*U+c*D,r[8]=a*M+o*R+l*G+c*F,r[12]=a*T+o*O+l*W+c*H,r[1]=h*S+u*C+d*P+p*se,r[5]=h*b+u*I+d*U+p*D,r[9]=h*M+u*R+d*G+p*F,r[13]=h*T+u*O+d*W+p*H,r[2]=g*S+m*C+f*P+x*se,r[6]=g*b+m*I+f*U+x*D,r[10]=g*M+m*R+f*G+x*F,r[14]=g*T+m*O+f*W+x*H,r[3]=_*S+y*C+v*P+E*se,r[7]=_*b+y*I+v*U+E*D,r[11]=_*M+y*R+v*G+E*F,r[15]=_*T+y*O+v*W+E*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],m=e[7],f=e[11],x=e[15],_=l*p-c*d,y=o*p-c*u,v=o*d-l*u,E=a*p-c*h,S=a*d-l*h,b=a*u-o*h;return t*(m*_-f*y+x*v)-n*(g*_-f*E+x*S)+s*(g*y-m*E+x*b)-r*(g*v-m*S+f*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],m=e[13],f=e[14],x=e[15],_=t*o-n*a,y=t*l-s*a,v=t*c-r*a,E=n*l-s*o,S=n*c-r*o,b=s*c-r*l,M=h*m-u*g,T=h*f-d*g,C=h*x-p*g,I=u*f-d*m,R=u*x-p*m,O=d*x-p*f,P=_*O-y*R+v*I+E*C-S*T+b*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return e[0]=(o*O-l*R+c*I)*U,e[1]=(s*R-n*O-r*I)*U,e[2]=(m*b-f*S+x*E)*U,e[3]=(d*S-u*b-p*E)*U,e[4]=(l*C-a*O-c*T)*U,e[5]=(t*O-s*C+r*T)*U,e[6]=(f*v-g*b-x*y)*U,e[7]=(h*b-d*v+p*y)*U,e[8]=(a*R-o*C+c*M)*U,e[9]=(n*C-t*R-r*M)*U,e[10]=(g*S-m*v+x*_)*U,e[11]=(u*v-h*S-p*_)*U,e[12]=(o*T-a*I-l*M)*U,e[13]=(t*I-n*T+s*M)*U,e[14]=(m*y-g*E-f*_)*U,e[15]=(h*E-u*y+d*_)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,m=a*h,f=a*u,x=o*u,_=l*c,y=l*h,v=l*u,E=n.x,S=n.y,b=n.z;return s[0]=(1-(m+x))*E,s[1]=(p+v)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(d+x))*S,s[6]=(f+_)*S,s[7]=0,s[8]=(g+y)*b,s[9]=(f-_)*b,s[10]=(1-(d+m))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),l=nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let c=1/a,h=1/o,u=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Zn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,m;if(l)g=r/(a-r),m=a*r/(a-r);else if(o===Zn)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===vr)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,m;if(l)g=1/(a-r),m=a/(a-r);else if(o===Zn)g=-2/(a-r),m=-(a+r)/(a-r);else if(o===vr)g=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new V,ei=new qe,Rg=new V(0,0,0),Cg=new V(1,1,1),ns=new V,Fo=new V,Ln=new V,ud=new qe,fd=new Wt,gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ud,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fd.setFromEuler(this),this.setFromQuaternion(fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pg=0,dd=new V,ir=new Wt,Ai=new qe,Oo=new V,aa=new V,Ig=new V,Dg=new Wt,pd=new V(1,0,0),md=new V(0,1,0),gd=new V(0,0,1),xd={type:"added"},Lg={type:"removed"},sr={type:"childadded",child:null},Rh={type:"childremoved",child:null},yt=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new gn,n=new Wt,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new tt}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(pd,e)}rotateY(e){return this.rotateOnAxis(md,e)}rotateZ(e){return this.rotateOnAxis(gd,e)}translateOnAxis(e,t){return dd.copy(e).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pd,e)}translateY(e){return this.translateOnAxis(md,e)}translateZ(e){return this.translateOnAxis(gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oo.copy(e):Oo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(aa,Oo,this.up):Ai.lookAt(Oo,aa,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Ai),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xd),sr.child=e,this.dispatchEvent(sr),sr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lg),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xd),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,Ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,Dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yt.DEFAULT_UP=new V(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let m of e.hand.values()){let f=t.getJointPose(m,n),x=this._getHandJoint(c,m);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function Ch(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=wg(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ch(a,r,e+1/3),this.g=Ch(a,r,e),this.b=Ch(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Un){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let n=Cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return xt.workingToColorSpace(pn.copy(this),e),Math.round(vt(pn.r*255,0,255))*65536+Math.round(vt(pn.g*255,0,255))*256+Math.round(vt(pn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Un){xt.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Bo);let n=Sh(is.h,Bo.h,t),s=Sh(is.s,Bo.s,t),r=Sh(is.l,Bo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new ge;ge.NAMES=Cp;var Sa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var pi=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ti=new V,Ri=new V,Ph=new V,Ci=new V,rr=new V,ar=new V,vd=new V,Ih=new V,Dh=new V,Lh=new V,Nh=new _t,Uh=new _t,Fh=new _t,os=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),Ri.subVectors(n,t),Ph.subVectors(e,t);let a=ti.dot(ti),o=ti.dot(Ri),l=ti.dot(Ph),c=Ri.dot(Ri),h=Ri.dot(Ph),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Nh.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Nh.fromBufferAttribute(e,t),Uh.fromBufferAttribute(e,n),Fh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Nh,r.x),a.addScaledVector(Uh,r.y),a.addScaledVector(Fh,r.z),a}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Ri.subVectors(e,t),ti.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ti.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;rr.subVectors(s,n),ar.subVectors(r,n),Ih.subVectors(e,n);let l=rr.dot(Ih),c=ar.dot(Ih);if(l<=0&&c<=0)return t.copy(n);Dh.subVectors(e,s);let h=rr.dot(Dh),u=ar.dot(Dh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(rr,a);Lh.subVectors(e,r);let p=rr.dot(Lh),g=ar.dot(Lh);if(g>=0&&p<=g)return t.copy(r);let m=p*c-l*g;if(m<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ar,o);let f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return vd.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(vd,o);let x=1/(f+m+d);return a=m*x,o=d*x,t.copy(n).addScaledVector(rr,a).addScaledVector(ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),ko.subVectors(this.max,oa),or.subVectors(e.a,oa),lr.subVectors(e.b,oa),cr.subVectors(e.c,oa),ss.subVectors(lr,or),rs.subVectors(cr,lr),Cs.subVectors(or,cr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Cs.z,Cs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Cs.z,0,-Cs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Cs.y,Cs.x,0];return!Oh(t,or,lr,cr,ko)||(t=[1,0,0,0,1,0,0,0,1],!Oh(t,or,lr,cr,ko))?!1:(Ho.crossVectors(ss,rs),t=[Ho.x,Ho.y,Ho.z],Oh(t,or,lr,cr,ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new V,new V,new V,new V,new V,new V,new V,new V],ni=new V,zo=new Fn,or=new V,lr=new V,cr=new V,ss=new V,rs=new V,Cs=new V,oa=new V,ko=new V,Ho=new V,Ps=new V;function Oh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ps.fromArray(i,r);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=e.dot(Ps),c=t.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Di=Ug();function Ug(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Fg(i){Math.abs(i)>65504&&$e("DataUtils.toHalfFloat(): Value out of range."),i=vt(i,-65504,65504),Di.floatView[0]=i;let e=Di.uint32View[0],t=e>>23&511;return Di.baseTable[t]+((e&8388607)>>Di.shiftTable[t])}function Og(i){let e=i>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[e]+(i&1023)]+Di.exponentTable[e],Di.floatView[0]}var Mr=class{static toHalfFloat(e){return Fg(e)}static fromHalfFloat(e){return Og(e)}},Zt=new V,Vo=new We,Bg=0,Et=class extends di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?Cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ap(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rp(e,this.array)}};var Sr=class extends Et{constructor(e,t,n){super(new Uint8Array(e),t,n)}};var wa=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ea=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},zg=new Fn,la=new V,Bh=new V,cn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(la,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(Bh)),this.expandByPoint(la.copy(e.center).sub(Bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kg=0,Yn=new qe,zh=new yt,hr=new V,Nn=new Fn,ca=new Fn,en=new V,Tt=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mg(e)?Ea:wa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return zh.lookAt(e),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Nn.min,ca.min),Nn.expandByPoint(en),en.addVectors(Nn.max,ca.max),Nn.expandByPoint(en)):(Nn.expandByPoint(ca.min),Nn.expandByPoint(ca.max))}Nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(e,c),en.add(hr)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new V,l[T]=new V;let h=new V,u=new V,d=new V,p=new We,g=new We,m=new We,f=new V,x=new V;function _(T,C,I){c[T]=c[C]=c[I]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,I),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,C),m.fromBufferAttribute(r,I),u.sub(h),d.sub(h),g.sub(p),m.sub(p);let R=1/(g.x*m.y-m.x*g.y);isFinite(R)&&(f.copy(u).multiplyScalar(m.y).addScaledVector(d,-g.y).multiplyScalar(R),x.copy(d).multiplyScalar(g.x).addScaledVector(u,-m.x).multiplyScalar(R),o[T].add(f),o[C].add(f),o[I].add(f),l[T].add(x),l[C].add(x),l[I].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,C=y.length;T<C;++T){let I=y[T],R=I.start,O=I.count;for(let P=R,U=R+O;P<U;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new V,E=new V,S=new V,b=new V;function M(T){S.fromBufferAttribute(s,T),b.copy(S);let C=o[T];v.copy(C),v.sub(S.multiplyScalar(S.dot(C))).normalize(),E.crossVectors(b,C);let R=E.dot(l[T])<0?-1:1;a.setXYZW(T,v.x,v.y,v.z,R)}for(let T=0,C=n.count;T<C;++T)c[T]&&M(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),m=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let m=0,f=l.length;m<f;m++){o.isInterleavedBufferAttribute?p=l[m]*o.data.stride+o.offset:p=l[m]*h;for(let x=0;x<h;x++)d[g++]=c[p++]}return new Et(d,h,u)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ml=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wu,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_d(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_d(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _d(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Sn=new V,si=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Cc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ya("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ya("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ap(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rp(e,this.data.array)}},kh=new V,Hg=new V,Vg=new tt,ii=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=kh.subVectors(n,t).cross(Hg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vg.getNormalMatrix(e),s=this.coplanarPoint(kh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gg=0,mi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=ms,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=ki,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ii=new V,Hh=new V,Go=new V,Wo=new V,wr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hh.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),Wo.copy(this.origin).sub(Hh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Go),o=Wo.dot(this.direction),l=-Wo.dot(Go),c=Wo.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let m=1/h;u*=m,d*=m,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hh).addScaledVector(Go,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,p=e.z-a.z,g=t.x-a.x,m=t.y-a.y,f=t.z-a.z,x=n.x-a.x,_=n.y-a.y,y=n.z-a.z,v=Math.abs(l),E=Math.abs(c),S=Math.abs(h),b,M,T,C,I,R,O,P,U,G,W,se;if(v>=E&&v>=S?(T=l,R=u,U=g,se=x,l>=0?(b=c,M=h,C=d,I=p,O=m,P=f,G=_,W=y):(b=h,M=c,C=p,I=d,O=f,P=m,G=y,W=_)):E>=S?(T=c,R=d,U=m,se=_,c>=0?(b=h,M=l,C=p,I=u,O=f,P=g,G=y,W=x):(b=l,M=h,C=u,I=p,O=g,P=f,G=x,W=y)):(T=h,R=p,U=f,se=y,h>=0?(b=l,M=c,C=u,I=d,O=g,P=m,G=x,W=_):(b=c,M=l,C=d,I=u,O=m,P=g,G=_,W=x)),T===0)return null;let D=b/T,F=M/T,H=1/T,Q=C-D*R,ce=I-F*R,B=O-D*U,re=P-F*U,k=G-D*se,te=W-F*se,ee=k*re-te*B,pe=Q*te-ce*k,we=B*ce-re*Q;if(s){if(ee<0||pe<0||we<0)return null}else if((ee<0||pe<0||we<0)&&(ee>0||pe>0||we>0))return null;let Me=ee+pe+we;if(Me===0)return null;let Ve=H*(ee*R+pe*U+we*se);return(Me>0?Ve<0:Ve>0)?null:this.at(Ve/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yd=new qe,Is=new wr,qo=new cn,bd=new V,Xo=new V,Yo=new V,Zo=new V,Vh=new V,$o=new V,Md=new V,Ko=new V,dt=class extends yt{constructor(e=new Tt,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){$o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Vh.fromBufferAttribute(u,e),a?$o.addScaledVector(Vh,h):$o.addScaledVector(Vh.sub(t),h))}t.add($o)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(qo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(qo,bd)===null||Is.origin.distanceToSquared(bd)>(e.far-e.near)**2))&&(yd.copy(r).invert(),Is.copy(e.ray).applyMatrix4(yd),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=d.length;g<m;g++){let f=d[g],x=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,E=y;v<E;v+=3){let S=o.getX(v),b=o.getX(v+1),M=o.getX(v+2);s=Jo(this,x,e,n,c,h,u,S,b,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let f=g,x=m;f<x;f+=3){let _=o.getX(f),y=o.getX(f+1),v=o.getX(f+2);s=Jo(this,a,e,n,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,m=d.length;g<m;g++){let f=d[g],x=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,E=y;v<E;v+=3){let S=v,b=v+1,M=v+2;s=Jo(this,x,e,n,c,h,u,S,b,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);for(let f=g,x=m;f<x;f+=3){let _=f,y=f+1,v=f+2;s=Jo(this,a,e,n,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Wg(i,e,t,n,s,r,a,o){let l;if(e.side===En?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ps,o),l===null)return null;Ko.copy(o),Ko.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ko);return c<t.near||c>t.far?null:{distance:c,point:Ko.clone(),object:i}}function Jo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Xo),i.getVertexPosition(l,Yo),i.getVertexPosition(c,Zo);let h=Wg(i,e,t,n,Xo,Yo,Zo,Md);if(h){let u=new V;os.getBarycoord(Md,Xo,Yo,Zo,u),s&&(h.uv=os.getInterpolatedAttribute(s,o,l,c,u,new We)),r&&(h.uv1=os.getInterpolatedAttribute(r,o,l,c,u,new We)),a&&(h.normal=os.getInterpolatedAttribute(a,o,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};os.getNormal(Xo,Yo,Zo,d.normal),h.face=d,h.barycoord=u}return h}var ha=new _t,Sd=new _t,wd=new _t,qg=new _t,Ed=new qe,jo=new V,Gh=new cn,Td=new qe,Wh=new wr,Ta=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingBox.expandByPoint(jo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingSphere.expandByPoint(jo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gh.copy(this.boundingSphere),Gh.applyMatrix4(s),e.ray.intersectsSphere(Gh)!==!1&&(Td.copy(s).invert(),Wh.copy(e.ray).applyMatrix4(Td),!(this.boundingBox!==null&&Wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Sd.fromBufferAttribute(s.attributes.skinIndex,e),wd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ha.copy(t),t.set(0,0,0,0)):(ha.set(t.x,t.y,t.z,1),t.set(0,0,0)),ha.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=wd.getComponent(r);if(a!==0){let o=Sd.getComponent(r);Ed.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(qg.copy(ha).applyMatrix4(Ed),a)}}return t.isVector4&&(t.w=ha.w),t.applyMatrix4(this.bindMatrixInverse)}},Er=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},rn=class extends wn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=nn,h=nn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ad=new qe,Xg=new qe,Tr=class i{constructor(e=[],t=[]){this.uuid=xs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Xg;Ad.multiplyMatrices(o,t[r]),Ad.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new rn(t,e,e,Tn,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&($e("Skeleton: No bone found with UUID:",r),a=new Er),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},xn=class extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new qe,Rd=new qe,Qo=[],Cd=new Fn,Yg=new qe,ua=new dt,fa=new cn,Ui=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Cd.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),fa.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ua.geometry=this.geometry,ua.material=this.material,ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),Rd.multiplyMatrices(n,ur),ua.matrixWorld=Rd,ua.raycast(e,Qo);for(let a=0,o=Qo.length;a<o;a++){let l=Qo[a];l.instanceId=r,l.object=this,t.push(l)}Qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rn(new Float32Array(s*this.count),s,this.count,gs,kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new cn,Zg=new We(.5,.5),el=new V,gi=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],m=r[9],f=r[10],x=r[11],_=r[12],y=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-a,p-h,x-g,E-_).normalize(),s[1].setComponents(c+a,p+h,x+g,E+_).normalize(),s[2].setComponents(c+o,p+u,x+m,E+y).normalize(),s[3].setComponents(c-o,p-u,x-m,E-y).normalize(),n)s[4].setComponents(l,d,f,v).normalize(),s[5].setComponents(c-l,p-d,x-f,E-v).normalize();else if(s[4].setComponents(c-l,p-d,x-f,E-v).normalize(),t===Zn)s[5].setComponents(c+l,p+d,x+f,E+v).normalize();else if(t===vr)s[5].setComponents(l,d,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=Zg.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(el.x=s.normal.x>0?e.max.x:e.min.x,el.y=s.normal.y>0?e.max.y:e.min.y,el.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pd=new qe,Sl=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gi),n[s].setFromProjectionMatrix(Pd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new gi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Aa=class extends mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wl=new V,El=new V,Id=new qe,da=new wr,tl=new cn,qh=new V,Dd=new V,Tl=class extends yt{constructor(e=new Tt,t=new Aa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)wl.fromBufferAttribute(t,s-1),El.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=wl.distanceTo(El);e.setAttribute("lineDistance",new ht(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;Id.copy(s).invert(),da.copy(e.ray).applyMatrix4(Id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let m=p,f=g-1;m<f;m+=c){let x=h.getX(m),_=h.getX(m+1),y=nl(this,e,da,l,x,_,m);y&&t.push(y)}if(this.isLineLoop){let m=h.getX(g-1),f=h.getX(p),x=nl(this,e,da,l,m,f,g-1);x&&t.push(x)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let m=p,f=g-1;m<f;m+=c){let x=nl(this,e,da,l,m,m+1,m);x&&t.push(x)}if(this.isLineLoop){let m=nl(this,e,da,l,g-1,p,g-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(wl.fromBufferAttribute(o,s),El.fromBufferAttribute(o,r),t.distanceSqToSegment(wl,El,qh,Dd)>n)return;qh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qh);if(!(c<e.near||c>e.far))return{distance:c,point:Dd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ld=new V,Nd=new V,Ar=class extends Tl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ld.fromBufferAttribute(t,s),Nd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ld.distanceTo(Nd);e.setAttribute("lineDistance",new ht(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ra=class extends wn{constructor(e=[],t=Us,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fi=class extends wn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends wn{constructor(e,t,n=zn,s,r,a,o=nn,l=nn,c,h=Ni,u=1){if(h!==Ni&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ca=class extends ri{constructor(e,t=zn,n=Us,s,r,a=nn,o=nn,l,c=Ni){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pa=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ai=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2));function g(m,f,x,_,y,v,E,S,b,M,T){let C=v/b,I=E/M,R=v/2,O=E/2,P=S/2,U=b+1,G=M+1,W=0,se=0,D=new V;for(let F=0;F<G;F++){let H=F*I-O;for(let Q=0;Q<U;Q++){let ce=Q*C-R;D[m]=ce*_,D[f]=H*y,D[x]=P,c.push(D.x,D.y,D.z),D[m]=0,D[f]=0,D[x]=S>0?1:-1,h.push(D.x,D.y,D.z),u.push(Q/b),u.push(1-F/M),W+=1}}for(let F=0;F<M;F++)for(let H=0;H<b;H++){let Q=d+H+U*F,ce=d+H+U*(F+1),B=d+(H+1)+U*(F+1),re=d+(H+1)+U*F;l.push(Q,ce,re),l.push(ce,B,re),se+=6}o.addGroup(p,se,T),p+=se,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Rn=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,m=[],f=n/2,x=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(p,2));function _(){let v=new V,E=new V,S=0,b=(t-e)/n;for(let M=0;M<=r;M++){let T=[],C=M/r,I=C*(t-e)+e;for(let R=0;R<=s;R++){let O=R/s,P=O*l+o,U=Math.sin(P),G=Math.cos(P);E.x=I*U,E.y=-C*n+f,E.z=I*G,u.push(E.x,E.y,E.z),v.set(U,b,G).normalize(),d.push(v.x,v.y,v.z),p.push(O,1-C),T.push(g++)}m.push(T)}for(let M=0;M<s;M++)for(let T=0;T<r;T++){let C=m[T][M],I=m[T+1][M],R=m[T+1][M+1],O=m[T][M+1];(e>0||T!==0)&&(h.push(C,I,O),S+=3),(t>0||T!==r-1)&&(h.push(I,R,O),S+=3)}c.addGroup(x,S,0),x+=S}function y(v){let E=g,S=new We,b=new V,M=0,T=v===!0?e:t,C=v===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,f*C,0),d.push(0,C,0),p.push(.5,.5),g++;let I=g;for(let R=0;R<=s;R++){let P=R/s*l+o,U=Math.cos(P),G=Math.sin(P);b.x=T*G,b.y=f*C,b.z=T*U,u.push(b.x,b.y,b.z),d.push(0,C,0),S.x=U*.5+.5,S.y=G*.5*C+.5,p.push(S.x,S.y),g++}for(let R=0;R<s;R++){let O=E+R,P=I+R;v===!0?h.push(P,P+1,O):h.push(P+1,P,O),M+=3}c.addGroup(x,M,v===!0?1:2),x+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ia=class i extends Rn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Al=class i extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new V,v=new V,E=new V;for(let S=0;S<t.length;S+=3)p(t[S+0],y),p(t[S+1],v),p(t[S+2],E),l(y,v,E,_)}function l(_,y,v,E){let S=E+1,b=[];for(let M=0;M<=S;M++){b[M]=[];let T=_.clone().lerp(v,M/S),C=y.clone().lerp(v,M/S),I=S-M;for(let R=0;R<=I;R++)R===0&&M===S?b[M][R]=T:b[M][R]=T.clone().lerp(C,R/I)}for(let M=0;M<S;M++)for(let T=0;T<2*(S-M)-1;T++){let C=Math.floor(T/2);T%2===0?(d(b[M][C+1]),d(b[M+1][C]),d(b[M][C])):(d(b[M][C+1]),d(b[M+1][C+1]),d(b[M+1][C]))}}function c(_){let y=new V;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new V;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=f(_)/2/Math.PI+.5,E=x(_)/Math.PI+.5;a.push(v,1-E)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],v=a[_+2],E=a[_+4],S=Math.max(y,v,E),b=Math.min(y,v,E);S>.9&&b<.1&&(y<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let _=new V,y=new V,v=new V,E=new V,S=new We,b=new We,M=new We;for(let T=0,C=0;T<r.length;T+=9,C+=6){_.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),S.set(a[C+0],a[C+1]),b.set(a[C+2],a[C+3]),M.set(a[C+4],a[C+5]),E.copy(_).add(y).add(v).divideScalar(3);let I=f(E);m(S,C+0,_,I),m(b,C+2,y,I),m(M,C+4,v,I)}}function m(_,y,v,E){E<0&&_.x===1&&(a[y]=_.x-1),v.x===0&&v.z===0&&(a[y]=E/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};function $g(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Pp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=e1(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let p=i[d],g=i[d+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Da(r,a,t,o,l,c,0),a}function Pp(i,e,t,n,s){let r;if(s===u1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ud(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ud(a/n|0,i[a],i[a+1],r);return r&&Rr(r,r.next)&&(Na(r),r=r.next),r}function Ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rr(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Na(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Da(i,e,t,n,s,r,a){if(!i)return;!a&&r&&r1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Jg(i,n,s,r):Kg(i)){e.push(l.i,i.i,c.i),Na(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=jg(Ls(i),e),Da(i,e,t,n,s,r,2)):a===2&&Qg(i,e,t,n,s,r):Da(Ls(i),e,t,n,s,r,1);break}}}function Kg(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&pa(s,o,r,l,a,c,g.x,g.y)&&Ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),g=Math.min(h,u,d),m=Math.max(o,l,c),f=Math.max(h,u,d),x=jh(p,g,e,t,n),_=jh(m,f,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=x&&v&&v.z<=_;){if(y.x>=p&&y.x<=m&&y.y>=g&&y.y<=f&&y!==s&&y!==a&&pa(o,h,l,u,c,d,y.x,y.y)&&Ht(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=m&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&pa(o,h,l,u,c,d,v.x,v.y)&&Ht(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=x;){if(y.x>=p&&y.x<=m&&y.y>=g&&y.y<=f&&y!==s&&y!==a&&pa(o,h,l,u,c,d,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=m&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&pa(o,h,l,u,c,d,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function jg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Rr(n,s)&&Dp(n,t,t.next,s)&&La(n,s)&&La(s,n)&&(e.push(n.i,t.i,s.i),Na(t),Na(t.next),t=i=s),t=t.next}while(t!==i);return Ls(t)}function Qg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&l1(a,o)){let l=Lp(a,o);a=Ls(a,a.next),l=Ls(l,l.next),Da(a,e,t,n,s,r,0),Da(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function e1(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Pp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(o1(c))}s.sort(t1);for(let r=0;r<s.length;r++)t=n1(s[r],t);return t}function t1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function n1(i,e){let t=i1(i,e);if(!t)return e;let n=Lp(t,i);return Ls(n,n.next),Ls(t,t.next)}function i1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Rr(i,t))return t;do{if(Rr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ip(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);La(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&s1(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function s1(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function r1(i,e,t,n){let s=i;do s.z===0&&(s.z=jh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,a1(s)}function a1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function jh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function o1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ip(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function pa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ip(i,e,t,n,s,r,a,o)}function l1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!c1(i,e)&&(La(i,e)&&La(e,i)&&h1(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||Rr(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rr(i,e){return i.x===e.x&&i.y===e.y}function Dp(i,e,t,n){let s=sl(Ht(i,e,t)),r=sl(Ht(i,e,n)),a=sl(Ht(t,n,i)),o=sl(Ht(t,n,e));return!!(s!==r&&a!==o||s===0&&il(i,t,e)||r===0&&il(i,n,e)||a===0&&il(t,i,n)||o===0&&il(t,e,n))}function il(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function sl(i){return i>0?1:i<0?-1:0}function c1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Dp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function La(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function h1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Lp(i,e){let t=Qh(i.i,i.x,i.y),n=Qh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ud(i,e,t,n){let s=Qh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var eu=class{static triangulate(e,t,n=2){return $g(e,t,n)}},Ua=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Fd(e),Od(n,e);let a=e.length;t.forEach(Fd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Od(n,t[l]);let o=eu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Fd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Od(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oi=class i extends Al{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Fa=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],m=[],f=[];for(let x=0;x<h;x++){let _=x*d-a;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-_,0),m.push(0,0,1),f.push(y/o),f.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){let y=_+c*x,v=_+c*(x+1),E=_+1+c*(x+1),S=_+1+c*x;p.push(y,v,S),p.push(v,E,S)}this.setIndex(p),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(m,3)),this.setAttribute("uv",new ht(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cr=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new V,p=new V,g=new V;for(let m=0;m<=n;m++){let f=a+m/n*o;for(let x=0;x<=s;x++){let _=x/s*r;p.x=(e+t*Math.cos(f))*Math.cos(_),p.y=(e+t*Math.cos(f))*Math.sin(_),p.z=t*Math.sin(f),c.push(p.x,p.y,p.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(p,d).normalize(),h.push(g.x,g.y,g.z),u.push(x/s),u.push(m/n)}}for(let m=1;m<=n;m++)for(let f=1;f<=s;f++){let x=(s+1)*m+f-1,_=(s+1)*(m-1)+f-1,y=(s+1)*(m-1)+f,v=(s+1)*m+f;l.push(x,_,v),l.push(_,y,v)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Bd(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function Bd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function f1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Bs={clone:Os,merge:vn},d1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d1,this.fragmentShader=p1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=f1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rl=class extends ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bi=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var cs=class extends mi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cl=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pl=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Il=class extends hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kh:r=e,o=2*t-n;break;case Jh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kh:a=e,l=2*n-t;break;case Jh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),m=g*g,f=m*g,x=-d*f+2*d*m-d*g,_=(1+d)*f+(-1.5-2*d)*m+(-.5+d)*g+1,y=(-1-p)*f+(1.5+p)*m+.5*g,v=p*f-p*m;for(let E=0;E!==o;++E)r[E]=x*a[h+E]+_*a[c+E]+y*a[l+E]+v*a[u+E];return r}},Dl=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ll=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nl=class extends hs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),m=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*m+a[l+f]*g;return r}let d=o*2,p=e-1;for(let g=0;g!==o;++g){let m=a[c+g],f=a[l+g],x=p*d+g*2,_=u[x],y=u[x+1],v=e*d+g*2,E=h[v],S=h[v+1],b=g1(n,t,_,E,s);r[g]=Np(b,m,y,S,f)}return r}};function Np(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function m1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function g1(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Np(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=m1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),rl(e.settings)&&(n.settings={inTangents:fr(e.settings.inTangents,Array),outTangents:fr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ga:t=this.InterpolantFactoryMethodDiscrete;break;case vl:t=this.InterpolantFactoryMethodLinear;break;case ll:t=this.InterpolantFactoryMethodSmooth;break;case Zh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;rl(this.settings)&&(zd(this.settings.inTangents,e),zd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;rl(this.settings)&&(kd(this.settings.inTangents,e),kd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){at("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Sg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let m=t[u+g];if(m!==t[d+g]||m!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=vl;var us=class extends On{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ga;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Ul.prototype.ValueTypeName="color";var Fl=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Fl.prototype.ValueTypeName="number";var Ol=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Oa=class extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends On{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ga;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Bl.prototype.ValueTypeName="vector";var zl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Up=new zl,kl=class{constructor(e){this.manager=e!==void 0?e:Up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba=class extends yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},za=class extends Ba{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xh=new qe,Hd=new V,Vd=new V,Hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gi,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hd),Vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===vr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},al=new V,ol=new Wt,ui=new V,ka=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(al,ol,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(al,ol,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},as=new V,Gd=new We,Wd=new We,tn=class extends ka{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_l*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(Mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,Wd),t.subVectors(Wd,Gd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var oi=class extends ka{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tu=class extends Hl{constructor(){super(new oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var an=class extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var dr=-90,pr=1,Ir=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(dr,pr,e,t);s.layers=this.layers,this.add(s);let r=new tn(dr,pr,e,t);r.layers=this.layers,this.add(r);let a=new tn(dr,pr,e,t);a.layers=this.layers,this.add(a);let o=new tn(dr,pr,e,t);o.layers=this.layers,this.add(o);let l=new tn(dr,pr,e,t);l.layers=this.layers,this.add(l);let c=new tn(dr,pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vl=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ha=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=x1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function x1(){this._document.hidden===!1&&this.reset()}var Tu="\\[\\]\\.:\\/",v1=new RegExp("["+Tu+"]","g"),Au="[^"+Tu+"]",_1="[^"+Tu.replace("\\.","")+"]",y1=/((?:WC+[\/:])*)/.source.replace("WC",Au),b1=/(WCOD+)?/.source.replace("WCOD",_1),M1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),S1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),w1=new RegExp("^"+y1+b1+M1+S1+"$"),E1=["material","materials","bones","map"],nu=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v1,"")}static parseTrackName(e){let t=w1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=nu;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uM=new Float32Array(1);var li=class extends Ml{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var iu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ru(i,e,t,n){let s=T1(n);switch(t){case yu:return i*e;case gs:return i*e/s.components*s.byteLength;case Kl:return i*e/s.components*s.byteLength;case _i:return i*e*2/s.components*s.byteLength;case Jl:return i*e*2/s.components*s.byteLength;case bu:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case jl:return i*e*4/s.components*s.byteLength;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:case nc:return Math.max(i,16)*Math.max(e,8)/4;case Ql:case tc:return Math.max(i,8)*Math.max(e,8)/2;case ic:case sc:case ac:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rc:case Ya:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sc:case wc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Za:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T1(i){switch(i){case hn:case gu:return{byteLength:1,components:1};case Nr:case xu:case Ut:return{byteLength:2,components:1};case Zl:case $l:return{byteLength:2,components:4};case zn:case Yl:case kn:return{byteLength:4,components:1};case vu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function im(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function P1(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],m=u[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let m=u[p];i.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var I1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D1=`#ifdef USE_ALPHAHASH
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
#endif`,L1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O1=`#ifdef USE_AOMAP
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
#endif`,B1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z1=`#ifdef USE_BATCHING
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
#endif`,k1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W1=`#ifdef USE_IRIDESCENCE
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
#endif`,q1=`#ifdef USE_BUMPMAP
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ex=`#define PI 3.141592653589793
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
} // validated`,tx=`vec3 transformedNormal = objectNormal;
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
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xx=`#ifdef USE_GRADIENTMAP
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
}`,vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ax=`PhysicalMaterial material;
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
#endif`,Rx=`uniform sampler2D dfgLUT;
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
}`,Cx=`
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kx=`#if defined( USE_POINTS_UV )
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
#endif`,Hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wx=`#if defined( USE_MORPHCOLORS )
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
#endif`,qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`#ifdef USE_MORPHTARGETS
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
#endif`,Yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qx=`#ifdef USE_NORMALMAP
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
#endif`,ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mv=`float getShadowMask() {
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
}`,gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_v=`#ifdef USE_SKINNING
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
#endif`,yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iv=`uniform sampler2D t2D;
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`uniform float backgroundBlurriness;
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`#include <common>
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
}`,Ov=`#if DEPTH_PACKING == 3200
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
}`,Bv=`#define DISTANCE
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
}`,zv=`#define DISTANCE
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`uniform float scale;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,qv=`uniform vec3 diffuse;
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
}`,Xv=`#define LAMBERT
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
}`,Yv=`#define LAMBERT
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
}`,Zv=`#define MATCAP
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
}`,$v=`#define MATCAP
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
}`,Kv=`#define NORMAL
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
}`,Jv=`#define NORMAL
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
}`,jv=`#define PHONG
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
}`,Qv=`#define PHONG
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
}`,e_=`#define STANDARD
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
}`,t_=`#define STANDARD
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
}`,n_=`#define TOON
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
}`,i_=`#define TOON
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
}`,s_=`uniform float size;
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
}`,r_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,o_=`uniform vec3 color;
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
}`,l_=`uniform float rotation;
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
}`,c_=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:I1,alphahash_pars_fragment:D1,alphamap_fragment:L1,alphamap_pars_fragment:N1,alphatest_fragment:U1,alphatest_pars_fragment:F1,aomap_fragment:O1,aomap_pars_fragment:B1,batching_pars_vertex:z1,batching_vertex:k1,begin_vertex:H1,beginnormal_vertex:V1,bsdfs:G1,iridescence_fragment:W1,bumpmap_pars_fragment:q1,clipping_planes_fragment:X1,clipping_planes_pars_fragment:Y1,clipping_planes_pars_vertex:Z1,clipping_planes_vertex:$1,color_fragment:K1,color_pars_fragment:J1,color_pars_vertex:j1,color_vertex:Q1,common:ex,defaultnormal_vertex:tx,displacementmap_pars_vertex:nx,displacementmap_vertex:ix,emissivemap_fragment:sx,emissivemap_pars_fragment:rx,colorspace_fragment:ax,colorspace_pars_fragment:ox,envmap_fragment:lx,envmap_common_pars_fragment:cx,envmap_pars_fragment:hx,envmap_pars_vertex:ux,envmap_physical_pars_fragment:Mx,envmap_vertex:fx,fog_vertex:dx,fog_pars_vertex:px,fog_fragment:mx,fog_pars_fragment:gx,gradientmap_pars_fragment:xx,lightmap_pars_fragment:vx,lights_lambert_fragment:_x,lights_lambert_pars_fragment:yx,lights_pars_begin:bx,lights_toon_fragment:Sx,lights_toon_pars_fragment:wx,lights_phong_fragment:Ex,lights_phong_pars_fragment:Tx,lights_physical_fragment:Ax,lights_physical_pars_fragment:Rx,lights_fragment_begin:Cx,lights_fragment_maps:Px,lights_fragment_end:Ix,lightprobes_pars_fragment:Dx,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Nx,logdepthbuf_pars_vertex:Ux,logdepthbuf_vertex:Fx,map_fragment:Ox,map_pars_fragment:Bx,map_particle_fragment:zx,map_particle_pars_fragment:kx,metalnessmap_fragment:Hx,metalnessmap_pars_fragment:Vx,morphinstance_vertex:Gx,morphcolor_vertex:Wx,morphnormal_vertex:qx,morphtarget_pars_vertex:Xx,morphtarget_vertex:Yx,normal_fragment_begin:Zx,normal_fragment_maps:$x,normal_pars_fragment:Kx,normal_pars_vertex:Jx,normal_vertex:jx,normalmap_pars_fragment:Qx,clearcoat_normal_fragment_begin:ev,clearcoat_normal_fragment_maps:tv,clearcoat_pars_fragment:nv,iridescence_pars_fragment:iv,opaque_fragment:sv,packing:rv,premultiplied_alpha_fragment:av,project_vertex:ov,dithering_fragment:lv,dithering_pars_fragment:cv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:uv,shadowmap_pars_fragment:fv,shadowmap_pars_vertex:dv,shadowmap_vertex:pv,shadowmask_pars_fragment:mv,skinbase_vertex:gv,skinning_pars_vertex:xv,skinning_vertex:vv,skinnormal_vertex:_v,specularmap_fragment:yv,specularmap_pars_fragment:bv,tonemapping_fragment:Mv,tonemapping_pars_fragment:Sv,transmission_fragment:wv,transmission_pars_fragment:Ev,uv_pars_fragment:Tv,uv_pars_vertex:Av,uv_vertex:Rv,worldpos_vertex:Cv,background_vert:Pv,background_frag:Iv,backgroundCube_vert:Dv,backgroundCube_frag:Lv,cube_vert:Nv,cube_frag:Uv,depth_vert:Fv,depth_frag:Ov,distance_vert:Bv,distance_frag:zv,equirect_vert:kv,equirect_frag:Hv,linedashed_vert:Vv,linedashed_frag:Gv,meshbasic_vert:Wv,meshbasic_frag:qv,meshlambert_vert:Xv,meshlambert_frag:Yv,meshmatcap_vert:Zv,meshmatcap_frag:$v,meshnormal_vert:Kv,meshnormal_frag:Jv,meshphong_vert:jv,meshphong_frag:Qv,meshphysical_vert:e_,meshphysical_frag:t_,meshtoon_vert:n_,meshtoon_frag:i_,points_vert:s_,points_frag:r_,shadow_vert:a_,shadow_frag:o_,sprite_vert:l_,sprite_frag:c_},Ie={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},bi={basic:{uniforms:vn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:vn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:vn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:vn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:vn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ge(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:vn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:vn([Ie.points,Ie.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:vn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:vn([Ie.common,Ie.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:vn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:vn([Ie.sprite,Ie.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:vn([Ie.common,Ie.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:vn([Ie.lights,Ie.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};bi.physical={uniforms:vn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Pc={r:0,b:0,g:0},h_=new qe,sm=new tt;sm.set(-1,0,0,0,1,0,0,0,1);function u_(i,e,t,n,s,r){let a=new ge(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let v=_.backgroundBlurriness>0;y=e.get(y,v)}return y}function g(_){let y=!1,v=p(_);v===null?f(a,o):v&&v.isColor&&(f(v,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){let v=p(y);v&&v.isCubeTexture?(c===void 0&&(c=new dt(new ai(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Os(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sm),c.material.toneMapped=xt.getTransfer(v.colorSpace)!==wt,(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new dt(new Fa(2,2),new ut({name:"BackgroundMaterial",uniforms:Os(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xt.getTransfer(v.colorSpace)!==wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,y){_.getRGB(Pc,Eu(i)),t.buffers.color.setClear(Pc.r,Pc.g,Pc.b,y,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,f(a,o)},render:g,addToRenderList:m,dispose:x}}function f_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,R,O,P,U){let G=!1,W=u(I,P,O,R);r!==W&&(r=W,c(r.object)),G=p(I,P,O,U),G&&g(I,P,O,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(I,R,O,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,R,O,P){let U=P.wireframe===!0,G=n[R.id];G===void 0&&(G={},n[R.id]=G);let W=I.isInstancedMesh===!0?I.id:0,se=G[W];se===void 0&&(se={},G[W]=se);let D=se[O.id];D===void 0&&(D={},se[O.id]=D);let F=D[U];return F===void 0&&(F=d(l()),D[U]=F),F}function d(I){let R=[],O=[],P=[];for(let U=0;U<t;U++)R[U]=0,O[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:P,object:I,attributes:{},index:null}}function p(I,R,O,P){let U=r.attributes,G=R.attributes,W=0,se=O.getAttributes();for(let D in se)if(se[D].location>=0){let H=U[D],Q=G[D];if(Q===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),H===void 0||H.attribute!==Q||Q&&H.data!==Q.data)return!0;W++}return r.attributesNum!==W||r.index!==P}function g(I,R,O,P){let U={},G=R.attributes,W=0,se=O.getAttributes();for(let D in se)if(se[D].location>=0){let H=G[D];H===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(H=I.instanceColor));let Q={};Q.attribute=H,H&&H.data&&(Q.data=H.data),U[D]=Q,W++}r.attributes=U,r.attributesNum=W,r.index=P}function m(){let I=r.newAttributes;for(let R=0,O=I.length;R<O;R++)I[R]=0}function f(I){x(I,0)}function x(I,R){let O=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;O[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),U[I]!==R&&(i.vertexAttribDivisor(I,R),U[I]=R)}function _(){let I=r.newAttributes,R=r.enabledAttributes;for(let O=0,P=R.length;O<P;O++)R[O]!==I[O]&&(i.disableVertexAttribArray(O),R[O]=0)}function y(I,R,O,P,U,G,W){W===!0?i.vertexAttribIPointer(I,R,O,U,G):i.vertexAttribPointer(I,R,O,P,U,G)}function v(I,R,O,P){m();let U=P.attributes,G=O.getAttributes(),W=R.defaultAttributeValues;for(let se in G){let D=G[se];if(D.location>=0){let F=U[se];if(F===void 0&&(se==="instanceMatrix"&&I.instanceMatrix&&(F=I.instanceMatrix),se==="instanceColor"&&I.instanceColor&&(F=I.instanceColor)),F!==void 0){let H=F.normalized,Q=F.itemSize,ce=e.get(F);if(ce===void 0)continue;let B=ce.buffer,re=ce.type,k=ce.bytesPerElement,te=re===i.INT||re===i.UNSIGNED_INT||F.gpuType===Yl;if(F.isInterleavedBufferAttribute){let ee=F.data,pe=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,we=F.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let Me=0;Me<D.locationSize;Me++)x(D.location+Me,ee.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Me=0;Me<D.locationSize;Me++)f(D.location+Me);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Me=0;Me<D.locationSize;Me++)y(D.location+Me,Q/D.locationSize,re,H,pe*k,(we+Q/D.locationSize*Me)*k,te)}else{if(F.isInstancedBufferAttribute){for(let ee=0;ee<D.locationSize;ee++)x(D.location+ee,F.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ee=0;ee<D.locationSize;ee++)f(D.location+ee);i.bindBuffer(i.ARRAY_BUFFER,B);for(let ee=0;ee<D.locationSize;ee++)y(D.location+ee,Q/D.locationSize,re,H,Q*k,Q/D.locationSize*ee*k,te)}}else if(W!==void 0){let H=W[se];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(D.location,H);break;case 3:i.vertexAttrib3fv(D.location,H);break;case 4:i.vertexAttrib4fv(D.location,H);break;default:i.vertexAttrib1fv(D.location,H)}}}}_()}function E(){T();for(let I in n){let R=n[I];for(let O in R){let P=R[O];for(let U in P){let G=P[U];for(let W in G)h(G[W].object),delete G[W];delete P[U]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let R=n[I.id];for(let O in R){let P=R[O];for(let U in P){let G=P[U];for(let W in G)h(G[W].object),delete G[W];delete P[U]}}delete n[I.id]}function b(I){for(let R in n){let O=n[R];for(let P in O){let U=O[P];if(U[I.id]===void 0)continue;let G=U[I.id];for(let W in G)h(G[W].object),delete G[W];delete U[I.id]}}}function M(I){for(let R in n){let O=n[R],P=I.isInstancedMesh===!0?I.id:0,U=O[P];if(U!==void 0){for(let G in U){let W=U[G];for(let se in W)h(W[se].object),delete W[se];delete U[G]}delete O[P],Object.keys(O).length===0&&delete n[R]}}}function T(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:b,initAttributes:m,enableAttribute:f,disableUnusedAttributes:_}}function d_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function p_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Tn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let M=b===Ut&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==hn&&b!==kn&&!M&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&($e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:f,maxAttributes:x,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,maxSamples:E,samples:S}}function m_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ii,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,m=u.clipIntersection,f=u.clipShadows,x=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let _=r?0:n,y=_*4,v=x.clippingState||null;l.value=v,v=h(g,d,y,p);for(let E=0;E!==y;++E)v[E]=t[E];x.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let m=u!==null?u.length:0,f=null;if(m!==0){if(f=l.value,g!==!0||f===null){let x=p+m*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<x)&&(f=new Float32Array(x));for(let y=0,v=p;y!==m;++y,v+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,f}}var eo=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new ut({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:zi});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Pt),new Ir(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Fp=256,g_=3,x_=20,rm=256,am=16,v_=3,__=new V,y_=new ge,Dc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new dt(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=__}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,m=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(e.background=l.getClearColor(y_));let f=new Ir(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=m,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fp,Tp(e))}_fromTexture(e,t){e.mapping===Us||e.mapping===Lr?this._setSize(e.image.length===0?Fp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Op(e,!1,!1),n=Math.log2(e)-g_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Op(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Us||e.mapping===Lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b_(),this._integrationMaterial=M_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/am);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-v_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(rm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=S_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Op(i,e,t){return new eo(i,{minFilter:Bn,generateMipmaps:e,type:Ut,colorSpace:xa,depthBuffer:t})}function no(i,e,t){return new ut({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:En,blending:zi,depthTest:!1,depthWrite:!1})}function b_(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rm}u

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
	`)}function M_(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:am}},`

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
	`)}function S_(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x_}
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
	`)}function Bp(){return no("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zp(){return no("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function w_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Wl||p===ql)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let m=new eo(g.height);return m.fromEquirectangularTexture(i,d),e.set(d,m),d.addEventListener("dispose",c),o(m.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===Wl||p===ql,m=p===Us||p===Lr;if(g||m){let f=t.get(d),x=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Dc(i)),f=g?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let _=d.image;return g&&_&&_.height>0||m&&_&&l(_)?(n===null&&(n=new Dc(i)),f=g?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,p){return p===Wl?d.mapping=Us:p===ql&&(d.mapping=Lr),d}function l(d){let p=0,g=6;for(let m=0;m<g;m++)d[m]!==void 0&&p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function E_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ma("WebGLRenderer: "+n+" extension not supported."),s}}}function T_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let m=r.get(g);m&&(e.remove(m),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function h(g){let m=g.attributes;for(let f in m)e.update(m[f],i.ARRAY_BUFFER)}function u(g){let m=g.index,f=g.attributes.position,x=0;if(f===void 0)return;let _=m!==null?m.array.length:f.array.length/3-1,y=f.count>=65535?Ea:wa,v=new y(Math.ceil(_/3)*6,1),E=v.array;if(m!==null){let b=m.array;x=m.version;for(let M=0,T=0;M<_;M+=3){let C=b[M+0],I=b[M+1],R=b[M+2];E[T++]=C,E[T++]=I,E[T++]=I,E[T++]=R,E[T++]=R,E[T++]=C}}else{x=f.version;for(let b=0,M=0;b<_;b+=3){let T=b+0,C=b+1,I=b+2;E[M++]=T,E[M++]=C,E[M++]=C,E[M++]=I,E[M++]=I,E[M++]=T}}v.version=x;let S=r.get(g);S&&e.remove(S),r.set(g,v)}function d(g){let m=r.get(g);if(m){let f=g.index;f!==null&&m.version<f.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in s){let m=s[g].deref();m!==void 0&&l(m)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function A_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let m=0;for(let f=0;f<p;f++)m+=d[f];t.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function R_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function C_(i,e,t){let n=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let T=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),m===!0&&(y=3);let v=o.attributes.position.count*y,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*E*4*u),b=new ba(S,v,E,u);b.type=kn,b.needsUpdate=!0;let M=y*4;for(let C=0;C<u;C++){let I=f[C],R=x[C],O=_[C],P=v*E*4*C;for(let U=0;U<I.count;U++){let G=U*M;p===!0&&(s.fromBufferAttribute(I,U),S[P+G+0]=s.x,S[P+G+1]=s.y,S[P+G+2]=s.z,S[P+G+3]=0),g===!0&&(s.fromBufferAttribute(R,U),S[P+G+4]=s.x,S[P+G+5]=s.y,S[P+G+6]=s.z,S[P+G+7]=0),m===!0&&(s.fromBufferAttribute(O,U),S[P+G+8]=s.x,S[P+G+9]=s.y,S[P+G+10]=s.z,S[P+G+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new We(v,E)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function P_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var I_={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[uu]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function D_(i,e,t,n,s,r){let a=new Lt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Tt;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));let u=new Rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new dt(h,u),p=new oi(-1,1,1,-1,0,1),g=null,m=null,f=!1,x,_=null,y=[],v=!1;this.setSize=function(E,S){a.setSize(E,S),o!==null&&o.setSize(E,S),l!==null&&l.setSize(E,S);for(let b=0;b<y.length;b++){let M=y[b];M.setSize&&M.setSize(E,S)}},this.setEffects=function(E){y=E,v=y.length>0&&y[0].isRenderPass===!0;let S=a.width,b=a.height;y.length>0&&o===null&&(o=new Lt(S,b,{type:Ut,depthBuffer:!1,stencilBuffer:!1}),l=new Lt(S,b,{type:Ut,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&y.some(T=>T.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new ri(S,b),r===!0&&(c.format=Hi,c.type=Fs)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let T=0;T<y.length;T++){let C=y[T];C.setSize&&C.setSize(S,b),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,S){if(f||E.toneMapping===vi&&y.length===0)return!1;if(_=S,S!==null){let b=S.width,M=S.height;(a.width!==b||a.height!==M)&&this.setSize(b,M)}return v===!1&&E.setRenderTarget(a),x=E.toneMapping,E.toneMapping=vi,!0},this.hasRenderPass=function(){return v},this.end=function(E,S){E.toneMapping=x,f=!0;let b=a,M=o;for(let T=0;T<y.length;T++){let C=y[T];C.enabled!==!1&&(C.render(E,M,b,S),C.needsSwap!==!1&&(b=M,M=M===o?l:o))}if(g!==E.outputColorSpace||m!==E.toneMapping){g=E.outputColorSpace,m=E.toneMapping,u.defines={},xt.getTransfer(g)===wt&&(u.defines.SRGB_TRANSFER="");let T=I_[m];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,E.setRenderTarget(_),E.render(d,p),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var om=new wn,lm=new ri(1,1),cm=new Ca(1),hm=new ba,um=new ls,fm=new Ra,kp=[],Hp=[],Vp=new Float32Array(16),Gp=new Float32Array(9),Wp=new Float32Array(4);function Fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=kp[s];if(r===void 0&&(r=new Float32Array(s),kp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lc(i,e){let t=Hp[e];t===void 0&&(t=new Int32Array(e),Hp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function O_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Wp.set(n),i.uniformMatrix2fv(this.addr,!1,Wp),Jt(t,n)}}function B_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Gp.set(n),i.uniformMatrix3fv(this.addr,!1,Gp),Jt(t,n)}}function z_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Vp.set(n),i.uniformMatrix4fv(this.addr,!1,Vp),Jt(t,n)}}function k_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function W_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Nc(i){return i.version===0&&(i.compareFunction=Su,i.needsUpdate=!0),i}function Z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nc(lm):r=om,t.setTexture2D(e||r,s)}function $_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||um,s)}function K_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nc(cm):r=fm,t.setTextureCube(e||r,s)}function J_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hm,s)}function j_(i){switch(i){case 5126:return L_;case 35664:return N_;case 35665:return U_;case 35666:return F_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return H_;case 35668:case 35672:return V_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return q_;case 36295:return X_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return J_}}function Q_(i,e){i.uniform1fv(this.addr,e)}function ey(i,e){let t=Fr(e,this.size,2);i.uniform2fv(this.addr,t)}function ty(i,e){let t=Fr(e,this.size,3);i.uniform3fv(this.addr,t)}function ny(i,e){let t=Fr(e,this.size,4);i.uniform4fv(this.addr,t)}function iy(i,e){let t=Fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sy(i,e){let t=Fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ry(i,e){let t=Fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ay(i,e){i.uniform1iv(this.addr,e)}function oy(i,e){i.uniform2iv(this.addr,e)}function ly(i,e){i.uniform3iv(this.addr,e)}function cy(i,e){i.uniform4iv(this.addr,e)}function hy(i,e){i.uniform1uiv(this.addr,e)}function uy(i,e){i.uniform2uiv(this.addr,e)}function fy(i,e){i.uniform3uiv(this.addr,e)}function dy(i,e){i.uniform4uiv(this.addr,e)}function py(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nc(lm):a=om;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function my(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||um,r[a])}function gy(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nc(cm):a=fm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function xy(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hm,r[a])}function vy(i){switch(i){case 5126:return Q_;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return iy;case 35675:return sy;case 35676:return ry;case 5124:case 35670:return ay;case 35667:case 35671:return oy;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return hy;case 36294:return uy;case 36295:return fy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return xy}}var Iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j_(t.type)}},Du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vy(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function qp(i,e){i.seq.push(e),i.map[e.id]=e}function _y(i,e,t){let n=i.name,s=n.length;for(Cu.lastIndex=0;;){let r=Cu.exec(n),a=Cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qp(t,c===void 0?new Iu(o,i,e):new Du(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Lu(o),qp(t,u)),t=u}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);_y(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Xp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yy=37297,by=0;function My(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Yp=new tt;function Sy(i){xt._getMatrix(Yp,xt.workingColorSpace,i);let e=`mat3( ${Yp.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case va:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+My(i.getShaderSource(e),o)}else return r}function wy(i,e){let t=Sy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ey={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[uu]:"ACESFilmic",[du]:"AgX",[pu]:"Neutral",[fu]:"Custom"};function Ty(i,e){let t=Ey[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new V;function Ay(){xt.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function Cy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Py(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qa(i){return i!==""}function $p(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(i){return i.replace(Iy,Dy)}function Dy(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nu(t)}var Ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jp(i){return i.replace(Ly,Ny)}function Ny(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Uy={[ds]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function Fy(i){return Uy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Oy={[Lr]:"ENVMAP_MODE_REFRACTION"};function By(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Oy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zy={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[hp]:"ENVMAP_BLENDING_MIX",[up]:"ENVMAP_BLENDING_ADD"};function ky(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zy[i.combine]||"ENVMAP_BLENDING_NONE"}function Hy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Fy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=By(t),u=ky(t),d=Ry(t),p=Cy(r),g=s.createProgram(),m,f,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Qa).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Qa).join(`
`),f.length>0&&(f+=`
`)):(m=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),f=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?ft.tonemapping_pars_fragment:"",t.toneMapping!==vi?Ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,wy("linearToOutputTexel",t.outputColorSpace),Ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qa).join(`
`)),a=Nu(a),a=$p(a,t),a=Kp(a,t),o=Nu(o),o=$p(o,t),o=Kp(o,t),a=Jp(a),o=Jp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=x+m+a,y=x+f+o,v=Xp(s,s.VERTEX_SHADER,_),E=Xp(s,s.FRAGMENT_SHADER,y);s.attachShader(g,v),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(E)||"",P=I.trim(),U=R.trim(),G=O.trim(),W=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,E);else{let D=Zp(s,v,"vertex"),F=Zp(s,E,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+D+`
`+F)}else P!==""?$e("WebGLProgram: Program Info Log:",P):(U===""||G==="")&&(se=!1);se&&(C.diagnostics={runnable:W,programLog:P,vertexShader:{log:U,prefix:m},fragmentShader:{log:G,prefix:f}})}s.deleteShader(v),s.deleteShader(E),b=new Ur(s,g),M=Py(s,g)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,yy)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=by++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=E,this}var Vy=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=Vy++,this.code=e,this.usedTimes=0}};function Gy(i){return i===_i||i===Ya||i===Za}function Wy(i,e,t,n,s,r){let a=new Ma,o=new Uu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,M,T,C,I,R){let O=C.fog,P=I.geometry,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,W=e.get(b.envMap||U,G),se=d[b.type],D=n.precision;b.precision!==null&&(D=n.getMaxPrecision(b.precision),D!==b.precision&&$e("WebGLProgram.getParameters:",b.precision,"not supported, using",D,"instead."));let F=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,H=F!==void 0?F.length:0,Q=0;P.morphAttributes.position!==void 0&&(Q=1),P.morphAttributes.normal!==void 0&&(Q=2),P.morphAttributes.color!==void 0&&(Q=3);let ce,B,re,k;if(se){let be=bi[se];ce=be.vertexShader,B=be.fragmentShader}else{ce=b.vertexShader,B=b.fragmentShader;let be=o.getVertexShaderStage(b),Ne=o.getFragmentShaderStage(b);o.update(b,be,Ne),re=be.id,k=Ne.id}let te=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),pe=I.isInstancedMesh===!0,we=I.isBatchedMesh===!0,Me=!!b.map,Ve=!!b.matcap,Xe=!!W,Ae=Xe&&W.isPMREMTexture===!0,rt=!!b.aoMap,je=!!b.lightMap,Qe=!!b.bumpMap&&b.wireframe===!1,Ce=!!b.normalMap,et=!!b.displacementMap,Ze=!!b.emissiveMap,It=!!b.metalnessMap,xe=!!b.roughnessMap,Re=b.anisotropy>0,z=b.clearcoat>0,Ke=b.diffuseRoughness>0,Se=b.dispersion>0,Ue=b.retroreflectivity>0,me=b.iridescence>0,lt=b.sheen>0,ye=b.transmission>0,Le=Re&&!!b.anisotropyMap,N=z&&!!b.clearcoatMap,w=z&&!!b.clearcoatNormalMap,j=z&&!!b.clearcoatRoughnessMap,ve=Ke&&!!b.diffuseRoughnessMap,de=me&&!!b.iridescenceMap,Z=me&&!!b.iridescenceThicknessMap,K=lt&&!!b.sheenColorMap,q=lt&&!!b.sheenRoughnessMap,X=!!b.specularMap,ae=!!b.specularColorMap,L=!!b.specularIntensityMap,J=ye&&!!b.transmissionMap,$=ye&&!!b.thicknessMap,he=!!b.gradientMap,ue=!!b.alphaMap,fe=b.alphaTest>0,Pe=!!b.alphaHash,st=!!b.extensions,_e=vi;b.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(_e=i.toneMapping);let Fe=Ae?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,He={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:ce,fragmentShader:B,defines:b.defines,customVertexShaderID:re,customFragmentShaderID:k,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:D,batching:we,batchingColor:we&&I._colorsTexture!==null,instancing:pe,instancingColor:pe&&I.instanceColor!==null,instancingMorph:pe&&I.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Me,matcap:Ve,envMap:Xe,envMapMode:Xe&&W.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?Fe.length-1:null,envMapSize:Ae?Fe[0].width:null,aoMap:rt,lightMap:je,bumpMap:Qe,normalMap:Ce,displacementMap:et,emissiveMap:Ze,normalMapObjectSpace:Ce&&b.normalMapType===mp,normalMapTangentSpace:Ce&&b.normalMapType===$a,packedNormalMap:Ce&&b.normalMapType===$a&&Gy(b.normalMap.format),metalnessMap:It,roughnessMap:xe,anisotropy:Re,anisotropyMap:Le,clearcoat:z,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:j,diffuseRoughness:Ke,diffuseRoughnessMap:ve,dispersion:Se,retroreflection:Ue,iridescence:me,iridescenceMap:de,iridescenceThicknessMap:Z,sheen:lt,sheenColorMap:K,sheenRoughnessMap:q,specularMap:X,specularColorMap:ae,specularIntensityMap:L,transmission:ye,transmissionMap:J,thicknessMap:$,gradientMap:he,opaque:b.transparent===!1&&b.blending===ms&&b.alphaToCoverage===!1,alphaMap:ue,alphaTest:fe,alphaHash:Pe,combine:b.combine,mapUv:Me&&p(b.map.channel),aoMapUv:rt&&p(b.aoMap.channel),lightMapUv:je&&p(b.lightMap.channel),bumpMapUv:Qe&&p(b.bumpMap.channel),normalMapUv:Ce&&p(b.normalMap.channel),displacementMapUv:et&&p(b.displacementMap.channel),emissiveMapUv:Ze&&p(b.emissiveMap.channel),metalnessMapUv:It&&p(b.metalnessMap.channel),roughnessMapUv:xe&&p(b.roughnessMap.channel),anisotropyMapUv:Le&&p(b.anisotropyMap.channel),clearcoatMapUv:N&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:de&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:K&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(b.sheenRoughnessMap.channel),specularMapUv:X&&p(b.specularMap.channel),specularColorMapUv:ae&&p(b.specularColorMap.channel),specularIntensityMapUv:L&&p(b.specularIntensityMap.channel),transmissionMapUv:J&&p(b.transmissionMap.channel),thicknessMapUv:$&&p(b.thicknessMap.channel),alphaMapUv:ue&&p(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ce||Re),vertexNormals:!!P.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Me||ue),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||P.attributes.normal===void 0&&Ce===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Q,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:R.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:Me&&b.map.isVideoTexture===!0&&xt.getTransfer(b.map.colorSpace)===wt,decodeVideoTextureEmissive:Ze&&b.emissiveMap.isVideoTexture===!0&&xt.getTransfer(b.emissiveMap.colorSpace)===wt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===At,flipSided:b.side===En,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:st&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&b.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let T in b.defines)M.push(T),M.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(f(M,b),x(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function f(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapPMREM),b.push(M.envMapMaxLod),b.push(M.envMapSize),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.diffuseRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.numSunLights),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numSunLightShadows),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.numLightProbeGrids),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function _(b){let M=d[b.type],T;if(M){let C=bi[M];T=Bs.clone(C.uniforms)}else T=b.uniforms;return T}function y(b,M){let T=h.get(M);return T!==void 0?++T.usedTimes:(T=new Hy(i,M,b,s),c.push(T),h.set(M,T)),T}function v(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function E(b){o.remove(b)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:y,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:S}}function qy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Qp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function em(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,m,f,x){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:m,renderOrder:d.renderOrder,z:f,group:x},i[e]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=g,_.materialVariant=a(d),_.groupOrder=m,_.renderOrder=d.renderOrder,_.z=f,_.group=x),e++,_}function l(d,p,g,m,f,x,_){_.reversedDepth===!0&&(f=-f);let y=o(d,p,g,m,f,x);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):t.push(y)}function c(d,p,g,m,f,x){let _=o(d,p,g,m,f,x);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,p){t.length>1&&t.sort(d||Xy),n.length>1&&n.sort(p||Qp),s.length>1&&s.sort(p||Qp)}function u(){for(let d=e,p=i.length;d<p;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Yy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new em,i.set(n,[a])):s>=r.length?(a=new em,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Zy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new ge};break;case"SpotLight":t={position:new V,direction:new V,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function $y(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ky=0;function Jy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jy(i){let e=new Zy,t=$y(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new qe,a=new qe;function o(c){let h=0,u=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let p=0,g=0,m=0,f=0,x=0,_=0,y=0,v=0,E=0,S=0,b=0,M=0,T=0,C=0;c.sort(Jy);for(let R=0,O=c.length;R<O;R++){let P=c[R],U=P.color,G=P.intensity,W=P.distance,se=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===_i?se=P.shadow.map.texture:se=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*G,u+=U.g*G,d+=U.b*G;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],G);C++}else if(P.isSunLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let F=P.shadow,H=t.get(P);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[g]=H,n.sunShadowMap[g]=se;let Q=F.getViewportCount();for(let ce=0;ce<Q;ce++)n.sunShadowMatrix[m+ce]=F.getMatrix(ce),n.sunShadowCascade[m+ce]=F._cascadeData[ce];m+=Q,g++}n.sun[p]=D,p++}else if(P.isDirectionalLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let F=P.shadow,H=t.get(P);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=se,n.directionalShadowMatrix[f]=P.shadow.matrix,E++}n.directional[f]=D,f++}else if(P.isSpotLight){let D=e.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(U).multiplyScalar(G),D.distance=W,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[_]=D;let F=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,F.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=F.matrix,P.castShadow){let H=t.get(P);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=se,b++}_++}else if(P.isRectAreaLight){let D=e.get(P);D.color.copy(U).multiplyScalar(G),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=D,y++}else if(P.isPointLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let F=P.shadow,H=t.get(P);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,H.shadowCameraNear=F.camera.near,H.shadowCameraFar=F.camera.far,n.pointShadow[x]=H,n.pointShadowMap[x]=se,n.pointShadowMatrix[x]=P.shadow.matrix,S++}n.point[x]=D,x++}else if(P.isHemisphereLight){let D=e.get(P);D.skyColor.copy(P.color).multiplyScalar(G),D.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[v]=D,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.sunLength!==p||I.directionalLength!==f||I.pointLength!==x||I.spotLength!==_||I.rectAreaLength!==y||I.hemiLength!==v||I.numSunShadows!==g||I.numDirectionalShadows!==E||I.numPointShadows!==S||I.numSpotShadows!==b||I.numSpotMaps!==M||I.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=f,n.spot.length=_,n.rectArea.length=y,n.point.length=x,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,I.sunLength=p,I.directionalLength=f,I.pointLength=x,I.spotLength=_,I.rectAreaLength=y,I.hemiLength=v,I.numSunShadows=g,I.numDirectionalShadows=E,I.numPointShadows=S,I.numSpotShadows=b,I.numSpotMaps=M,I.numLightProbes=C,n.version=Ky++)}function l(c,h){let u=0,d=0,p=0,g=0,m=0,f=0,x=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let v=c[_];if(v.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),u++}else if(v.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),d++}else if(v.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),g++}else if(v.isRectAreaLight){let E=n.rectArea[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),p++}else if(v.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),f++}}}return{setup:o,setupView:l,state:n}}function tm(i){let e=new jy(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new tm(i),e.set(s,[o])):r>=a.length?(o=new tm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var e2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t2=`uniform sampler2D shadow_pass;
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
}`,n2=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],i2=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],nm=new qe,ja=new V,Pu=new V;function s2(i,e,t){let n=new gi,s=new We,r=new We,a=new _t,o=new Cl,l=new Pl,c={},h=t.maxTextureSize,u={[ps]:En,[En]:ps,[At]:At},d=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:e2,fragmentShader:t2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new dt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let x=this.type;this.render=function(S,b,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===Yd&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let T=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),R=i.state;R.setBlending(zi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let O=x!==this.type;O&&b.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=S.length;P<U;P++){let G=S[P],W=G.shadow;if(W===void 0){$e("WebGLShadowMap:",G,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let se=W.getFrameExtents();s.multiply(se),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,W.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=D,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Dr){if(G.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Lt(s.x,s.y,{format:_i,type:Ut,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),W.map.texture.name=G.name+".shadowMap",W.map.depthTexture=new ri(s.x,s.y,kn),W.map.depthTexture.name=G.name+".shadowMapDepth",W.map.depthTexture.format=Ni,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=nn,W.map.depthTexture.magFilter=nn}else G.isPointLight?(W.map=new eo(s.x),W.map.depthTexture=new Ca(s.x,zn)):(W.map=new Lt(s.x,s.y),W.map.depthTexture=new ri(s.x,s.y,zn)),W.map.depthTexture.name=G.name+".shadowMap",W.map.depthTexture.format=Ni,this.type===ds?(W.map.depthTexture.compareFunction=D?Mu:Ka,W.map.depthTexture.minFilter=Pt,W.map.depthTexture.magFilter=Pt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=nn,W.map.depthTexture.magFilter=nn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let F=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();G.isPointLight!==!0&&W.updateMatrices(G,M);let H=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:M.layers;for(let Q=0;Q<F;Q++){let ce=W.getCamera(Q);if(G.isPointLight){let B=W.camera,re=W.matrix,k=G.distance||B.far;k!==B.far&&(B.far=k,B.updateProjectionMatrix()),ja.setFromMatrixPosition(G.matrixWorld),B.position.copy(ja),Pu.copy(B.position),Pu.add(n2[Q]),B.up.copy(i2[Q]),B.lookAt(Pu),B.updateMatrixWorld(),re.makeTranslation(-ja.x,-ja.y,-ja.z),nm.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),W._frustum.setFromProjectionMatrix(nm,B.coordinateSystem,B.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(W.map),i.clear());let B=W.getViewport(Q);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),R.viewport(a)}n=W.getFrustum(Q),v(b,M,ce,G,H,this.type)}W.isPointLightShadow!==!0&&this.type===Dr&&_(W,M),W.needsUpdate=!1}x=this.type,f.needsUpdate=!1,i.setRenderTarget(T,C,I)};function _(S,b){let M=e.update(m);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Lt(s.x,s.y,{format:_i,type:Ut}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(b,null,M,d,m,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(b,null,M,p,m,null)}function y(S,b,M,T){let C=null,I=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)C=I;else if(C=M.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let R=C.uuid,O=b.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let U=P[O];U===void 0&&(U=C.clone(),P[O]=U,b.addEventListener("dispose",E)),C=U}if(C.visible=b.visible,C.wireframe=b.wireframe,T===Dr?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:u[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let R=i.properties.get(C);R.light=M}return C}function v(S,b,M,T,C,I){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Dr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let P=e.update(S),U=S.material;if(Array.isArray(U)){let G=P.groups;for(let W=0,se=G.length;W<se;W++){let D=G[W],F=U[D.materialIndex];if(F&&F.visible){let H=y(S,F,T,I);S.onBeforeShadow(i,S,b,M,P,H,D),i.renderBufferDirect(M,null,P,H,S,D),S.onAfterShadow(i,S,b,M,P,H,D)}}}else if(U.visible){let G=y(S,U,T,I);S.onBeforeShadow(i,S,b,M,P,G,null),i.renderBufferDirect(M,null,P,G,S,null),S.onAfterShadow(i,S,b,M,P,G,null)}}let O=S.children;for(let P=0,U=O.length;P<U;P++)v(O[P],b,M,T,C,I)}function E(S){S.target.removeEventListener("dispose",E);for(let M in c){let T=c[M],C=S.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function r2(i,e){function t(){let L=!1,J=new _t,$=null,he=new _t(0,0,0,0);return{setMask:function(ue){$!==ue&&!L&&(i.colorMask(ue,ue,ue,ue),$=ue)},setLocked:function(ue){L=ue},setClear:function(ue,fe,Pe,st,_e){_e===!0&&(ue*=st,fe*=st,Pe*=st),J.set(ue,fe,Pe,st),he.equals(J)===!1&&(i.clearColor(ue,fe,Pe,st),he.copy(J))},reset:function(){L=!1,$=null,he.set(-1,0,0,0)}}}function n(){let L=!1,J=!1,$=null,he=null,ue=null;return{setReversed:function(fe){if(J!==fe){let Pe=e.get("EXT_clip_control");fe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),J=fe;let st=ue;ue=null,this.setClear(st)}},getReversed:function(){return J},setTest:function(fe){fe?ee(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(fe){$!==fe&&!L&&(i.depthMask(fe),$=fe)},setFunc:function(fe){if(J&&(fe=Ep[fe]),he!==fe){switch(fe){case hl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=fe}},setLocked:function(fe){L=fe},setClear:function(fe){ue!==fe&&(ue=fe,J&&(fe=1-fe),i.clearDepth(fe))},reset:function(){L=!1,$=null,he=null,ue=null,J=!1}}}function s(){let L=!1,J=null,$=null,he=null,ue=null,fe=null,Pe=null,st=null,_e=null;return{setTest:function(Fe){L||(Fe?ee(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(Fe){J!==Fe&&!L&&(i.stencilMask(Fe),J=Fe)},setFunc:function(Fe,He,be){($!==Fe||he!==He||ue!==be)&&(i.stencilFunc(Fe,He,be),$=Fe,he=He,ue=be)},setOp:function(Fe,He,be){(fe!==Fe||Pe!==He||st!==be)&&(i.stencilOp(Fe,He,be),fe=Fe,Pe=He,st=be)},setLocked:function(Fe){L=Fe},setClear:function(Fe){_e!==Fe&&(i.clearStencil(Fe),_e=Fe)},reset:function(){L=!1,J=null,$=null,he=null,ue=null,fe=null,Pe=null,st=null,_e=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,g=[],m=null,f=!1,x=null,_=null,y=null,v=null,E=null,S=null,b=null,M=new ge(0,0,0),T=0,C=!1,I=null,R=null,O=null,P=null,U=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,se=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(D)[1]),W=se>=1):D.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),W=se>=2);let F=null,H={},Q=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),B=new _t().fromArray(Q),re=new _t().fromArray(ce);function k(L,J,$,he){let ue=new Uint8Array(4),fe=i.createTexture();i.bindTexture(L,fe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<$;Pe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(J+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return fe}let te={};te[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(gr),Qe(!1),Ce(su),ee(i.CULL_FACE),rt(zi);function ee(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function pe(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function we(L,J){return d[L]!==J?(i.bindFramebuffer(L,J),d[L]=J,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=J),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Me(L,J){let $=g,he=!1;if(L){$=p.get(J),$===void 0&&($=[],p.set(J,$));let ue=L.textures;if($.length!==ue.length||$[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Pe=ue.length;fe<Pe;fe++)$[fe]=i.COLOR_ATTACHMENT0+fe;$.length=ue.length,he=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,he=!0);he&&i.drawBuffers($)}function Ve(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let Xe={[Ns]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};Xe[Kd]=i.MIN,Xe[Jd]=i.MAX;let Ae={[jd]:i.ZERO,[ci]:i.ONE,[Qd]:i.SRC_COLOR,[ou]:i.SRC_ALPHA,[rp]:i.SRC_ALPHA_SATURATE,[ip]:i.DST_COLOR,[tp]:i.DST_ALPHA,[ep]:i.ONE_MINUS_SRC_COLOR,[ki]:i.ONE_MINUS_SRC_ALPHA,[sp]:i.ONE_MINUS_DST_COLOR,[np]:i.ONE_MINUS_DST_ALPHA,[ap]:i.CONSTANT_COLOR,[op]:i.ONE_MINUS_CONSTANT_COLOR,[lp]:i.CONSTANT_ALPHA,[cp]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(L,J,$,he,ue,fe,Pe,st,_e,Fe){if(L===zi){f===!0&&(pe(i.BLEND),f=!1);return}if(f===!1&&(ee(i.BLEND),f=!0),L!==xi){if(L!==x||Fe!==C){if((_!==Ns||E!==Ns)&&(i.blendEquation(i.FUNC_ADD),_=Ns,E=Ns),Fe)switch(L){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cn:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",L);break}else switch(L){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",L);break}y=null,v=null,S=null,b=null,M.set(0,0,0),T=0,x=L,C=Fe}return}ue=ue||J,fe=fe||$,Pe=Pe||he,(J!==_||ue!==E)&&(i.blendEquationSeparate(Xe[J],Xe[ue]),_=J,E=ue),($!==y||he!==v||fe!==S||Pe!==b)&&(i.blendFuncSeparate(Ae[$],Ae[he],Ae[fe],Ae[Pe]),y=$,v=he,S=fe,b=Pe),(st.equals(M)===!1||_e!==T)&&(i.blendColor(st.r,st.g,st.b,_e),M.copy(st),T=_e),x=L,C=!1}function je(L,J){L.side===At?pe(i.CULL_FACE):ee(i.CULL_FACE);let $=L.side===En;J&&($=!$),Qe($),L.blending===ms&&L.transparent===!1?rt(zi):rt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let he=L.stencilWrite;o.setTest(he),he&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ze(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function Ce(L){L!==qd?(ee(i.CULL_FACE),L!==R&&(L===su?i.cullFace(i.BACK):L===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),R=L}function et(L){L!==O&&(W&&i.lineWidth(L),O=L)}function Ze(L,J,$){L?(ee(i.POLYGON_OFFSET_FILL),(P!==J||U!==$)&&(P=J,U=$,a.getReversed()&&(J=-J,$=-$),i.polygonOffset(J,$))):pe(i.POLYGON_OFFSET_FILL)}function It(L){L?ee(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function xe(L){L===void 0&&(L=i.TEXTURE0+G-1),F!==L&&(i.activeTexture(L),F=L)}function Re(L,J,$){$===void 0&&(F===null?$=i.TEXTURE0+G-1:$=F);let he=H[$];he===void 0&&(he={type:void 0,texture:void 0},H[$]=he),(he.type!==L||he.texture!==J)&&(F!==$&&(i.activeTexture($),F=$),i.bindTexture(L,J||te[L]),he.type=L,he.texture=J)}function z(){let L=H[F];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ke(){try{i.compressedTexImage2D(...arguments)}catch(L){at("WebGLState:",L)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(L){at("WebGLState:",L)}}function Ue(){try{i.texSubImage2D(...arguments)}catch(L){at("WebGLState:",L)}}function me(){try{i.texSubImage3D(...arguments)}catch(L){at("WebGLState:",L)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){at("WebGLState:",L)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(L){at("WebGLState:",L)}}function Le(){try{i.texStorage2D(...arguments)}catch(L){at("WebGLState:",L)}}function N(){try{i.texStorage3D(...arguments)}catch(L){at("WebGLState:",L)}}function w(){try{i.texImage2D(...arguments)}catch(L){at("WebGLState:",L)}}function j(){try{i.texImage3D(...arguments)}catch(L){at("WebGLState:",L)}}function ve(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function de(L,J){u[L]!==J&&(i.pixelStorei(L,J),u[L]=J)}function Z(L){B.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),B.copy(L))}function K(L){re.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),re.copy(L))}function q(L,J){let $=c.get(J);$===void 0&&($=new WeakMap,c.set(J,$));let he=$.get(L);he===void 0&&(he=i.getUniformBlockIndex(J,L.name),i.uniformBlockBinding(J,he,he),$.set(L,he))}function X(L,J,$){let ue=c.get(J).get(L);l[ue]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,$),l[ue]=$)}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},F=null,H={},d={},l={},p=new WeakMap,g=[],m=null,f=!1,x=null,_=null,y=null,v=null,E=null,S=null,b=null,M=new ge(0,0,0),T=0,C=!1,I=null,R=null,O=null,P=null,U=null,B.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:pe,bindFramebuffer:we,drawBuffers:Me,useProgram:Ve,setBlending:rt,setMaterial:je,setFlipSided:Qe,setCullFace:Ce,setLineWidth:et,setPolygonOffset:Ze,setScissorTest:It,activeTexture:xe,bindTexture:Re,unbindTexture:z,compressedTexImage2D:Ke,compressedTexImage3D:Se,texImage2D:w,texImage3D:j,pixelStorei:de,getParameter:ve,updateUBOMapping:q,uniformBlockBinding:X,texStorage2D:Le,texStorage3D:N,texSubImage2D:Ue,texSubImage3D:me,compressedTexSubImage2D:lt,compressedTexSubImage3D:ye,scissor:Z,viewport:K,reset:ae}}function a2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,h=new WeakMap,u=new Set,d,p=new WeakMap,g=new Set,m=new FinalizationRegistry(N=>g.delete(N)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return f?new OffscreenCanvas(N,w):_a("canvas")}function _(N,w,j){let ve=1,de=Le(N);if((de.width>j||de.height>j)&&(ve=j/Math.max(de.width,de.height)),ve<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Z=Math.floor(ve*de.width),K=Math.floor(ve*de.height);d===void 0&&(d=x(Z,K));let q=w?x(Z,K):d;return q.width=Z,q.height=K,q.getContext("2d").drawImage(N,0,0,Z,K),$e("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Z+"x"+K+")."),q}else return"data"in N&&$e("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),N;return N}function y(N){return N.generateMipmaps}function v(N){i.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,w,j,ve,de,Z=!1){if(N!==null){if(i[N]!==void 0)return i[N];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let K;ve&&(K=e.get("EXT_texture_norm16"),K||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=w;if(w===i.RED&&(j===i.FLOAT&&(q=i.R32F),j===i.HALF_FLOAT&&(q=i.R16F),j===i.UNSIGNED_BYTE&&(q=i.R8),j===i.UNSIGNED_SHORT&&K&&(q=K.R16_EXT),j===i.SHORT&&K&&(q=K.R16_SNORM_EXT)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(q=i.R8UI),j===i.UNSIGNED_SHORT&&(q=i.R16UI),j===i.UNSIGNED_INT&&(q=i.R32UI),j===i.BYTE&&(q=i.R8I),j===i.SHORT&&(q=i.R16I),j===i.INT&&(q=i.R32I)),w===i.RG&&(j===i.FLOAT&&(q=i.RG32F),j===i.HALF_FLOAT&&(q=i.RG16F),j===i.UNSIGNED_BYTE&&(q=i.RG8),j===i.UNSIGNED_SHORT&&K&&(q=K.RG16_EXT),j===i.SHORT&&K&&(q=K.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(q=i.RG8UI),j===i.UNSIGNED_SHORT&&(q=i.RG16UI),j===i.UNSIGNED_INT&&(q=i.RG32UI),j===i.BYTE&&(q=i.RG8I),j===i.SHORT&&(q=i.RG16I),j===i.INT&&(q=i.RG32I)),w===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(q=i.RGB8UI),j===i.UNSIGNED_SHORT&&(q=i.RGB16UI),j===i.UNSIGNED_INT&&(q=i.RGB32UI),j===i.BYTE&&(q=i.RGB8I),j===i.SHORT&&(q=i.RGB16I),j===i.INT&&(q=i.RGB32I)),w===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),j===i.UNSIGNED_INT&&(q=i.RGBA32UI),j===i.BYTE&&(q=i.RGBA8I),j===i.SHORT&&(q=i.RGBA16I),j===i.INT&&(q=i.RGBA32I)),w===i.RGB&&(j===i.UNSIGNED_SHORT&&K&&(q=K.RGB16_EXT),j===i.SHORT&&K&&(q=K.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),w===i.RGBA){let X=Z?va:xt.getTransfer(de);j===i.FLOAT&&(q=i.RGBA32F),j===i.HALF_FLOAT&&(q=i.RGBA16F),j===i.UNSIGNED_BYTE&&(q=X===wt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&K&&(q=K.RGBA16_EXT),j===i.SHORT&&K&&(q=K.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function b(N,w){let j;return N?w===null||w===zn||w===Fs?j=i.DEPTH24_STENCIL8:w===kn?j=i.DEPTH32F_STENCIL8:w===Nr&&(j=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zn||w===Fs?j=i.DEPTH_COMPONENT24:w===kn?j=i.DEPTH_COMPONENT32F:w===Nr&&(j=i.DEPTH_COMPONENT16),j}function M(N,w){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==nn&&N.minFilter!==Pt?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function T(N){let w=new WeakRef(N);n.get(N).__ref=w,g.add(w),m.register(N,w,w)}function C(N){let w=n.get(N).__ref;w!==void 0&&(g.delete(w),m.unregister(w))}function I(N){O(N.target)}function R(N){P(N.target)}function O(N){N.removeEventListener("dispose",I),C(N),G(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function P(N){N.removeEventListener("dispose",R),C(N),se(N)}function U(){for(let N of g){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):O(w))}g.clear(),u.clear()}function G(N){let w=n.get(N);if(w.__webglInit===void 0)return;let j=N.source,ve=p.get(j);if(ve){let de=ve[w.__cacheKey];de.usedTimes--,de.usedTimes===0&&W(N),Object.keys(ve).length===0&&p.delete(j)}n.remove(N)}function W(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let j=N.source,ve=p.get(j);delete ve[w.__cacheKey],a.memory.textures--}function se(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let j=N.depthTexture;if(j&&j.renderTarget===N&&O(j),N.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(w.__webglFramebuffer[de]))for(let Z=0;Z<w.__webglFramebuffer[de].length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[de][Z]);else i.deleteFramebuffer(w.__webglFramebuffer[de]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[de])}else{if(Array.isArray(w.__webglFramebuffer))for(let de=0;de<w.__webglFramebuffer.length;de++)i.deleteFramebuffer(w.__webglFramebuffer[de]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let de=0;de<w.__webglColorRenderbuffer.length;de++)w.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[de]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ve=N.textures;for(let de=0,Z=ve.length;de<Z;de++){let K=n.get(ve[de]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(ve[de])}n.remove(N)}let D=0;function F(){D=0}function H(){return D}function Q(N){D=N}function ce(){let N=D;return N>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,N}function B(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function re(N,w){let j=n.get(N);if(N.isVideoTexture&&lt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let ve=N.image;if(ve===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{je(j,N,w);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function k(N,w){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){je(j,N,w);return}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function te(N,w){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){je(j,N,w);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function ee(N,w){let j=n.get(N);if(N.version>0&&j.__version!==N.version){Qe(j,N,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}let pe={[xr]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},we={[nn]:i.NEAREST,[dp]:i.NEAREST_MIPMAP_NEAREST,[Va]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[Xl]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},Me={[xp]:i.NEVER,[Su]:i.ALWAYS,[vp]:i.LESS,[Ka]:i.LEQUAL,[_p]:i.EQUAL,[Mu]:i.GEQUAL,[yp]:i.GREATER,[bp]:i.NOTEQUAL};function Ve(N,w){if(w.type===kn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Pt||w.magFilter===Xl||w.magFilter===Va||w.magFilter===Bn||w.minFilter===Pt||w.minFilter===Xl||w.minFilter===Va||w.minFilter===Bn)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,pe[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,pe[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,pe[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,we[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,we[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Me[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===nn||w.minFilter!==Va&&w.minFilter!==Bn||w.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Xe(N,w){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",I),T(w));let ve=w.source,de=p.get(ve);de===void 0&&(de={},p.set(ve,de));let Z=B(w);if(Z!==N.__cacheKey){de[Z]===void 0&&(de[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),de[Z].usedTimes++;let K=de[N.__cacheKey];K!==void 0&&(de[N.__cacheKey].usedTimes--,K.usedTimes===0&&W(w)),N.__cacheKey=Z,N.__webglTexture=de[Z].texture}return j}function Ae(N,w,j){return Math.floor(Math.floor(N/j)/w)}function rt(N,w,j,ve){let Z=N.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,j,ve,w.data);else{Z.sort((L,J)=>L.start-J.start);let K=0;for(let L=1;L<Z.length;L++){let J=Z[K],$=Z[L],he=J.start+J.count,ue=Ae($.start,w.width,4),fe=Ae(J.start,w.width,4);$.start<=he+1&&ue===fe&&Ae($.start+$.count-1,w.width,4)===ue?J.count=Math.max(J.count,$.start+$.count-J.start):(++K,Z[K]=$)}Z.length=K+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),X=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let L=0,J=Z.length;L<J;L++){let $=Z[L],he=Math.floor($.start/4),ue=Math.ceil($.count/4),fe=he%w.width,Pe=Math.floor(he/w.width),st=ue,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,fe,Pe,st,_e,j,ve,w.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function je(N,w,j){let ve=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ve=i.TEXTURE_3D);let de=Xe(N,w),Z=w.source;t.bindTexture(ve,N.__webglTexture,i.TEXTURE0+j);let K=n.get(Z);if(Z.version!==K.__version||de===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let _e=xt.getPrimaries(xt.workingColorSpace),Fe=w.colorSpace===Vi?null:xt.getPrimaries(w.colorSpace),He=w.colorSpace===Vi||_e===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let X=_(w.image,!1,s.maxTextureSize);X=ye(w,X);let ae=r.convert(w.format,w.colorSpace),L=r.convert(w.type),J=S(w.internalFormat,ae,L,w.normalized,w.colorSpace,w.isVideoTexture);Ve(ve,w);let $,he=w.mipmaps,ue=w.isVideoTexture!==!0,fe=K.__version===void 0||de===!0,Pe=Z.dataReady,st=M(w,X);if(w.isDepthTexture)J=b(w.format===Hi,w.type),fe&&(ue?t.texStorage2D(i.TEXTURE_2D,1,J,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,J,X.width,X.height,0,ae,L,null));else if(w.isDataTexture)if(he.length>0){ue&&fe&&t.texStorage2D(i.TEXTURE_2D,st,J,he[0].width,he[0].height);for(let _e=0,Fe=he.length;_e<Fe;_e++)$=he[_e],ue?Pe&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,$.width,$.height,ae,L,$.data):t.texImage2D(i.TEXTURE_2D,_e,J,$.width,$.height,0,ae,L,$.data);w.generateMipmaps=!1}else ue?(fe&&t.texStorage2D(i.TEXTURE_2D,st,J,X.width,X.height),Pe&&rt(w,X,ae,L)):t.texImage2D(i.TEXTURE_2D,0,J,X.width,X.height,0,ae,L,X.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ue&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,J,he[0].width,he[0].height,X.depth);for(let _e=0,Fe=he.length;_e<Fe;_e++)if($=he[_e],w.format!==Tn)if(ae!==null)if(ue){if(Pe)if(w.layerUpdates.size>0){let He=Ru($.width,$.height,w.format,w.type);for(let be of w.layerUpdates){let Ne=$.data.subarray(be*He/$.data.BYTES_PER_ELEMENT,(be+1)*He/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,be,$.width,$.height,1,ae,Ne)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,$.width,$.height,X.depth,ae,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,J,$.width,$.height,X.depth,0,$.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,$.width,$.height,X.depth,ae,L,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,J,$.width,$.height,X.depth,0,ae,L,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ue&&fe&&t.texStorage2D(i.TEXTURE_2D,st,J,he[0].width,he[0].height);for(let _e=0,Fe=he.length;_e<Fe;_e++)$=he[_e],w.format!==Tn?ae!==null?ue?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,$.width,$.height,ae,$.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,J,$.width,$.height,0,$.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Pe&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,$.width,$.height,ae,L,$.data):t.texImage2D(i.TEXTURE_2D,_e,J,$.width,$.height,0,ae,L,$.data)}else if(w.isDataArrayTexture)if(ue){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,J,X.width,X.height,X.depth),Pe)if(w.layerUpdates.size>0){let _e=Ru(X.width,X.height,w.format,w.type);for(let Fe of w.layerUpdates){let He=X.data.subarray(Fe*_e/X.data.BYTES_PER_ELEMENT,(Fe+1)*_e/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,X.width,X.height,1,ae,L,He)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ae,L,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,X.width,X.height,X.depth,0,ae,L,X.data);else if(w.isData3DTexture)ue?(fe&&t.texStorage3D(i.TEXTURE_3D,st,J,X.width,X.height,X.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ae,L,X.data)):t.texImage3D(i.TEXTURE_3D,0,J,X.width,X.height,X.depth,0,ae,L,X.data);else if(w.isFramebufferTexture){if(fe)if(ue)t.texStorage2D(i.TEXTURE_2D,st,J,X.width,X.height);else{let _e=X.width,Fe=X.height;for(let He=0;He<st;He++)t.texImage2D(i.TEXTURE_2D,He,J,_e,Fe,0,ae,L,null),_e>>=1,Fe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let _e=i.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),X.parentNode!==_e){_e.appendChild(X),u.add(w),_e.onpaint=Fe=>{let He=Fe.changedElements;for(let be of u)He.includes(be.image)&&(be.needsUpdate=!0)},_e.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,X);else{let He=i.RGBA,be=i.RGBA,Ne=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,He,be,Ne,X)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(ue&&fe){let _e=Le(he[0]);t.texStorage2D(i.TEXTURE_2D,st,J,_e.width,_e.height)}for(let _e=0,Fe=he.length;_e<Fe;_e++)$=he[_e],ue?Pe&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ae,L,$):t.texImage2D(i.TEXTURE_2D,_e,J,ae,L,$);w.generateMipmaps=!1}else if(ue){if(fe){let _e=Le(X);t.texStorage2D(i.TEXTURE_2D,st,J,_e.width,_e.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,L,X)}else t.texImage2D(i.TEXTURE_2D,0,J,ae,L,X);y(w)&&w.mipmapsAutoUpdate===!0&&v(ve),K.__version=Z.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Qe(N,w,j){if(w.image.length!==6)return;let ve=Xe(N,w),de=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+j);let Z=n.get(de);if(de.version!==Z.__version||ve===!0){t.activeTexture(i.TEXTURE0+j);let K=xt.getPrimaries(xt.workingColorSpace),q=w.colorSpace===Vi?null:xt.getPrimaries(w.colorSpace),X=w.colorSpace===Vi||K===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let ae=w.isCompressedTexture||w.image[0].isCompressedTexture,L=w.image[0]&&w.image[0].isDataTexture,J=[];for(let be=0;be<6;be++)!ae&&!L?J[be]=_(w.image[be],!0,s.maxCubemapSize):J[be]=L?w.image[be].image:w.image[be],J[be]=ye(w,J[be]);let $=J[0],he=r.convert(w.format,w.colorSpace),ue=r.convert(w.type),fe=S(w.internalFormat,he,ue,w.normalized,w.colorSpace),Pe=w.isVideoTexture!==!0,st=Z.__version===void 0||ve===!0,_e=de.dataReady,Fe=M(w,$);Ve(i.TEXTURE_CUBE_MAP,w);let He;if(w.isDepthTexture){if(fe=b(w.format===Hi,w.type),st)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,$.width,$.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fe,$.width,$.height,0,he,ue,null)}else if(ae){Pe&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,fe,$.width,$.height);for(let be=0;be<6;be++){He=J[be].mipmaps;for(let Ne=0;Ne<He.length;Ne++){let Je=He[Ne];w.format!==Tn?he!==null?Pe?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne,0,0,Je.width,Je.height,he,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne,fe,Je.width,Je.height,0,Je.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne,0,0,Je.width,Je.height,he,ue,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne,fe,Je.width,Je.height,0,he,ue,Je.data)}}}else{if(He=w.mipmaps,Pe&&st){He.length>0&&Fe++;let be=Le(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,fe,be.width,be.height)}for(let be=0;be<6;be++)if(L){Pe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,J[be].width,J[be].height,he,ue,J[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fe,J[be].width,J[be].height,0,he,ue,J[be].data);for(let Ne=0;Ne<He.length;Ne++){let es=He[Ne].image[be].image;Pe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne+1,0,0,es.width,es.height,he,ue,es.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne+1,fe,es.width,es.height,0,he,ue,es.data)}}else{Pe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,he,ue,J[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,fe,he,ue,J[be]);for(let Ne=0;Ne<He.length;Ne++){let Je=He[Ne];Pe?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne+1,0,0,he,ue,Je.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne+1,fe,he,ue,Je.image[be])}}}y(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Z.__version=de.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ce(N,w,j,ve,de,Z){let K=r.convert(j.format,j.colorSpace),q=r.convert(j.type),X=S(j.internalFormat,K,q,j.normalized,j.colorSpace),ae=n.get(w),L=n.get(j);if(L.__renderTarget=w,!ae.__hasExternalTextures){let J=Math.max(1,w.width>>Z),$=Math.max(1,w.height>>Z);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Z,X,J,$,w.depth,0,K,q,null):t.texImage2D(de,Z,X,J,$,0,K,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,de,L.__webglTexture,0,Ue(w)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,de,L.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(N,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let ve=w.depthTexture,de=ve&&ve.isDepthTexture?ve.type:null,Z=b(w.stencilBuffer,de),K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(w),Z,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(w),Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,N)}else{let ve=w.textures;for(let de=0;de<ve.length;de++){let Z=ve[de],K=r.convert(Z.format,Z.colorSpace),q=r.convert(Z.type),X=S(Z.internalFormat,K,q,Z.normalized,Z.colorSpace);me(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(w),X,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(w),X,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,X,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(N,w,j){let ve=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(w.depthTexture);de.__renderTarget=w;let Z=ve?w.depthTexture.image[0]:w.depthTexture.image;(!de.__webglTexture||Z.width!==w.width||Z.height!==w.height)&&(Z.width=w.width,Z.height=w.height,w.depthTexture.needsUpdate=!0),ve?ee(w.depthTexture,0):re(w.depthTexture,0);let K=de.__webglTexture,q=Ue(w),X=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,ae=w.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ni)me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,X,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ae,X,K,0);else if(w.depthTexture.format===Hi)me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,X,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ae,X,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(N){let w=n.get(N),j=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let ve=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ve){let de=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ve.removeEventListener("dispose",de)};ve.addEventListener("dispose",de),w.__depthDisposeCallback=de}w.__boundDepthTexture=ve}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(j)for(let ve=0;ve<6;ve++)Ze(w.__webglFramebuffer[ve],N,ve);else N.texture.mipmaps.length>0?Ze(w.__webglFramebuffer[0],N,0):Ze(w.__webglFramebuffer,N,0);else if(j){w.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ve]),w.__webglDepthbuffer[ve]===void 0)w.__webglDepthbuffer[ve]=i.createRenderbuffer(),et(w.__webglDepthbuffer[ve],N,!1);else{let de=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Z)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),et(w.__webglDepthbuffer,N,!1);else{let de=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Z)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(N,w,j){let ve=n.get(N);w!==void 0&&Ce(ve.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&It(N)}function Re(N){let w=N.texture,j=n.get(N),ve=n.get(w);N.addEventListener("dispose",R),T(N);let de=N.textures,Z=N.isWebGLCubeRenderTarget===!0,K=de.length>1;if(K||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=w.version,a.memory.textures++),Z){j.__webglFramebuffer=[];for(let q=0;q<6;q++)if(w.mipmaps.length>0){j.__webglFramebuffer[q]=[];for(let X=0;X<w.mipmaps.length;X++)j.__webglFramebuffer[q][X]=i.createFramebuffer()}else j.__webglFramebuffer[q]=i.createFramebuffer()}else{if(w.mipmaps.length>0){j.__webglFramebuffer=[];for(let q=0;q<w.mipmaps.length;q++)j.__webglFramebuffer[q]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(K)for(let q=0,X=de.length;q<X;q++){let ae=n.get(de[q]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&me(N)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let q=0;q<de.length;q++){let X=de[q];j.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[q]);let ae=r.convert(X.format,X.colorSpace),L=r.convert(X.type),J=S(X.internalFormat,ae,L,X.normalized,X.colorSpace,N.isXRRenderTarget===!0),$=Ue(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,J,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,j.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),et(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,w);for(let q=0;q<6;q++)if(w.mipmaps.length>0)for(let X=0;X<w.mipmaps.length;X++)Ce(j.__webglFramebuffer[q][X],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,X);else Ce(j.__webglFramebuffer[q],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);y(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(K){for(let q=0,X=de.length;q<X;q++){let ae=de[q],L=n.get(ae),J=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(J=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,L.__webglTexture),Ve(J,ae),Ce(j.__webglFramebuffer,N,ae,i.COLOR_ATTACHMENT0+q,J,0),y(ae)&&v(J)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(q=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,ve.__webglTexture),Ve(q,w),w.mipmaps.length>0)for(let X=0;X<w.mipmaps.length;X++)Ce(j.__webglFramebuffer[X],N,w,i.COLOR_ATTACHMENT0,q,X);else Ce(j.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,q,0);y(w)?v(q):w.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&It(N)}function z(N){let w=N.textures;for(let j=0,ve=w.length;j<ve;j++){let de=w[j];if(y(de)&&de.mipmapsAutoUpdate===!0){let Z=E(N),K=n.get(de).__webglTexture;t.bindTexture(Z,K),v(Z),t.unbindTexture()}}}let Ke=[];function Se(N){if(N.samples>0){if(me(N)===!1){let w=N.textures,j=N.width,ve=N.height,de=i.COLOR_BUFFER_BIT,Z=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(N),q=w.length>1;if(q)for(let ae=0;ae<w.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let ae=0;ae<w.length;ae++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[ae]);let L=n.get(w[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,j,ve,0,0,j,ve,de,i.NEAREST),l===!0&&(Ke.length=0,Ke.push(i.COLOR_ATTACHMENT0+ae),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ke.push(Z),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ae=0;ae<w.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,K.__webglColorRenderbuffer[ae]);let L=n.get(w[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ue(N){return Math.min(s.maxSamples,N.samples)}function me(N){let w=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function lt(N){let w=a.render.frame;h.get(N)!==w&&(h.set(N,w),N.update())}function ye(N,w){let j=N.colorSpace,ve=N.format,de=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==xa&&j!==Vi&&(xt.getTransfer(j)===wt?(ve!==Tn||de!==hn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",j)),w}function Le(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=F,this.getTextureUnits=H,this.setTextureUnits=Q,this.setTexture2D=re,this.setTexture2DArray=k,this.setTexture3D=te,this.setTextureCube=ee,this.rebindTextures=xe,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=me,this.dispose=U}function o2(i,e){function t(n,s=Vi){let r,a=xt.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===xu)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Ut)return i.HALF_FLOAT;if(n===yu)return i.ALPHA;if(n===bu)return i.RGB;if(n===Tn)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===gs)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===Jl)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===Ga||n===Wa||n===qa||n===Xa)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ql||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===Ya||n===lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return r.COMPRESSED_R11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===_c||n===yc||n===bc||n===Mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===wc||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ac||n===Za||n===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var l2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c2=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:l2,fragmentShader:c2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Fa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends di{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,m=typeof XRWebGLBinding<"u",f=new Ou,x={},_=t.getContextAttributes(),y=null,v=null,E=[],S=[],b=new We,M=null,T=null,C=new tn;C.viewport=new _t;let I=new tn;I.viewport=new _t;let R=[C,I],O=new Vl,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let re=E[B];return re===void 0&&(re=new br,E[B]=re),re.getTargetRaySpace()},this.getControllerGrip=function(B){let re=E[B];return re===void 0&&(re=new br,E[B]=re),re.getGripSpace()},this.getHand=function(B){let re=E[B];return re===void 0&&(re=new br,E[B]=re),re.getHandSpace()};function G(B){let re=S.indexOf(B.inputSource);if(re===-1)return;let k=E[re];k!==void 0&&(k.update(B.inputSource,B.frame,c||a),k.dispatchEvent({type:B.type,data:B.inputSource}))}function W(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",se);for(let B=0;B<E.length;B++){let re=S[B];re!==null&&(S[B]=null,E[B].disconnect(re))}P=null,U=null,f.reset();for(let B in x)delete x[B];if(e.setRenderTarget(y),p=null,d=null,u=null,s=null,v=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),T!==null){let B=T.camera;B.fov=T.fov,B.zoom=T.zoom,B.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",W),s.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,te=null,ee=null;_.depth&&(ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=_.stencil?Hi:Ni,te=_.stencil?Fs:zn);let pe={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Lt(d.textureWidth,d.textureHeight,{format:Tn,type:hn,depthTexture:new ri(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let k={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,k),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Lt(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function se(B){for(let re=0;re<B.removed.length;re++){let k=B.removed[re],te=S.indexOf(k);te>=0&&(S[te]=null,E[te].disconnect(k))}for(let re=0;re<B.added.length;re++){let k=B.added[re],te=S.indexOf(k);if(te===-1){for(let pe=0;pe<E.length;pe++)if(pe>=S.length){S.push(k),te=pe;break}else if(S[pe]===null){S[pe]=k,te=pe;break}if(te===-1)break}let ee=E[te];ee&&ee.connect(k)}}function D(B,re){re===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(re.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let re=B.near,k=B.far;f.texture!==null&&(f.depthNear>0&&(re=f.depthNear),f.depthFar>0&&(k=f.depthFar)),O.near=I.near=C.near=re,O.far=I.far=C.far=k,(P!==O.near||U!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,U=O.far),O.layers.mask=B.layers.mask|6,C.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let te=B.parent,ee=O.cameras;D(O,te);for(let pe=0;pe<ee.length;pe++)D(ee[pe],te);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),T===null&&B.isPerspectiveCamera&&(T={camera:B,fov:B.fov,zoom:B.zoom}),F(B,O,te)};function F(B,re,k){k===null?B.matrix.copy(re.matrixWorld):(B.matrix.copy(k.matrixWorld),B.matrix.invert(),B.matrix.multiply(re.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(re.projectionMatrix),B.projectionMatrixInverse.copy(re.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=_l*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(B){return x[B]};let H=null;function Q(B,re){if(h=re.getViewerPose(c||a),g=re,h!==null){let k=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let te=!1;k.length!==O.cameras.length&&(O.cameras.length=0,te=!0);for(let Me=0;Me<k.length;Me++){let Ve=k[Me],Xe=null;if(p!==null)Xe=p.getViewport(Ve);else{let rt=u.getViewSubImage(d,Ve);Xe=rt.viewport,Me===0&&(e.setRenderTargetTextures(v,rt.colorTexture,rt.depthStencilTexture),e.setRenderTarget(v))}let Ae=R[Me];Ae===void 0&&(Ae=new tn,Ae.layers.enable(Me),Ae.viewport=new _t,R[Me]=Ae),Ae.matrix.fromArray(Ve.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Ve.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Me===0&&(O.matrix.copy(Ae.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),te===!0&&O.cameras.push(Ae)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let Me=u.getDepthInformation(k[0]);Me&&Me.isValid&&Me.texture&&f.init(Me,s.renderState)}if(ee&&ee.includes("camera-access")&&m){e.state.unbindTexture(),u=n.getBinding();for(let Me=0;Me<k.length;Me++){let Ve=k[Me].camera;if(Ve){let Xe=x[Ve];Xe||(Xe=new Pa,x[Ve]=Xe);let Ae=u.getCameraImage(Ve);Xe.sourceTexture=Ae}}}}for(let k=0;k<E.length;k++){let te=S[k],ee=E[k];te!==null&&ee!==void 0&&ee.update(te,re,c||a)}H&&H(B,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let ce=new im;ce.setAnimationLoop(Q),this.setAnimationLoop=function(B){H=B},this.dispose=function(){}}},h2=new qe,dm=new tt;dm.set(-1,0,0,0,1,0,0,0,1);function u2(i,e){function t(f,x){f.matrixAutoUpdate===!0&&f.updateMatrix(),x.value.copy(f.matrix)}function n(f,x){x.color.getRGB(f.fogColor.value,Eu(i)),x.isFog?(f.fogNear.value=x.near,f.fogFar.value=x.far):x.isFogExp2&&(f.fogDensity.value=x.density)}function s(f,x,_,y,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(f,x):x.isMeshLambertMaterial?(r(f,x),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(f,x),u(f,x)):x.isMeshPhongMaterial?(r(f,x),h(f,x),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(f,x),d(f,x),x.isMeshPhysicalMaterial&&p(f,x,v)):x.isMeshMatcapMaterial?(r(f,x),g(f,x)):x.isMeshDepthMaterial?r(f,x):x.isMeshDistanceMaterial?(r(f,x),m(f,x)):x.isMeshNormalMaterial?r(f,x):x.isLineBasicMaterial?(a(f,x),x.isLineDashedMaterial&&o(f,x)):x.isPointsMaterial?l(f,x,_,y):x.isSpriteMaterial?c(f,x):x.isShadowMaterial?(f.color.value.copy(x.color),f.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(f,x){f.opacity.value=x.opacity,x.color&&f.diffuse.value.copy(x.color),x.emissive&&f.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(f.map.value=x.map,t(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,t(x.alphaMap,f.alphaMapTransform)),x.bumpMap&&(f.bumpMap.value=x.bumpMap,t(x.bumpMap,f.bumpMapTransform),f.bumpScale.value=x.bumpScale,x.side===En&&(f.bumpScale.value*=-1)),x.normalMap&&(f.normalMap.value=x.normalMap,t(x.normalMap,f.normalMapTransform),f.normalScale.value.copy(x.normalScale),x.side===En&&f.normalScale.value.negate()),x.displacementMap&&(f.displacementMap.value=x.displacementMap,t(x.displacementMap,f.displacementMapTransform),f.displacementScale.value=x.displacementScale,f.displacementBias.value=x.displacementBias),x.emissiveMap&&(f.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,f.emissiveMapTransform)),x.specularMap&&(f.specularMap.value=x.specularMap,t(x.specularMap,f.specularMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest);let _=e.get(x),y=_.envMap,v=_.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(h2.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(dm),f.reflectivity.value=x.reflectivity,f.ior.value=x.ior,f.refractionRatio.value=x.refractionRatio),x.lightMap&&(f.lightMap.value=x.lightMap,f.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,f.lightMapTransform)),x.aoMap&&(f.aoMap.value=x.aoMap,f.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,f.aoMapTransform))}function a(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,x.map&&(f.map.value=x.map,t(x.map,f.mapTransform))}function o(f,x){f.dashSize.value=x.dashSize,f.totalSize.value=x.dashSize+x.gapSize,f.scale.value=x.scale}function l(f,x,_,y){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.size.value=x.size*_,f.scale.value=y*.5,x.map&&(f.map.value=x.map,t(x.map,f.uvTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,t(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function c(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.rotation.value=x.rotation,x.map&&(f.map.value=x.map,t(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,t(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function h(f,x){f.specular.value.copy(x.specular),f.shininess.value=Math.max(x.shininess,1e-4)}function u(f,x){x.gradientMap&&(f.gradientMap.value=x.gradientMap)}function d(f,x){f.metalness.value=x.metalness,x.metalnessMap&&(f.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,f.metalnessMapTransform)),f.roughness.value=x.roughness,x.roughnessMap&&(f.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,f.roughnessMapTransform)),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)}function p(f,x,_){f.ior.value=x.ior,x.diffuseRoughness>0&&(f.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),x.sheen>0&&(f.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),f.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(f.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,f.sheenColorMapTransform)),x.sheenRoughnessMap&&(f.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,f.sheenRoughnessMapTransform))),x.clearcoat>0&&(f.clearcoat.value=x.clearcoat,f.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(f.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,f.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(f.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===En&&f.clearcoatNormalScale.value.negate())),x.dispersion>0&&(f.dispersion.value=x.dispersion),x.retroreflectivity>0&&(f.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(f.iridescence.value=x.iridescence,f.iridescenceIOR.value=x.iridescenceIOR,f.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(f.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,f.iridescenceMapTransform)),x.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),x.transmission>0&&(f.transmission.value=x.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(f.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,f.transmissionMapTransform)),f.thickness.value=x.thickness,x.thicknessMap&&(f.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=x.attenuationDistance,f.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(f.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(f.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=x.specularIntensity,f.specularColor.value.copy(x.specularColor),x.specularColorMap&&(f.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,f.specularColorMapTransform)),x.specularIntensityMap&&(f.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,x){x.matcap&&(f.matcap.value=x.matcap)}function m(f,x){let _=e.get(x).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f2(i,e,t,n){let s={},r={};function a(_,y){let v=y.program;n.uniformBlockBinding(_,v,s[_.id])}function o(_,y){let v=s[_.id];v===void 0&&(g(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",f));let E=y.program;n.updateUBOMapping(_,E);let S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=i.createBuffer(),v=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],v=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,b=v.length;S<b;S++){let M=v[S];if(Array.isArray(M))for(let T=0,C=M.length;T<C;T++)h(M[T],S,T,E);else h(M,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,v,E){if(d(_,y,v,E)===!0){let S=_.__offset,b=_.value;if(Array.isArray(b)){let M=0;for(let T=0;T<b.length;T++){let C=b[T],I=m(C,!0);u(C,_.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,y,v){typeof _=="number"||typeof _=="boolean"?y[v]=_:_.isMatrix3?(y[v]=_.elements[0],y[v+1]=_.elements[1],y[v+2]=_.elements[2],y[v+3]=0,y[v+4]=_.elements[3],y[v+5]=_.elements[4],y[v+6]=_.elements[5],y[v+7]=0,y[v+8]=_.elements[6],y[v+9]=_.elements[7],y[v+10]=_.elements[8],y[v+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-v),v):_.toArray(y,v)}function d(_,y,v,E){let S=_.value,b=y+"_"+v;if(Array.isArray(S)){E[b]===void 0&&(E[b]=[]);let M=E[b],T=!1;for(let C=0;C<S.length;C++)p(S[C],M,C)===!0&&(T=!0);return T}return p(S,E,b)}function p(_,y,v){if(y[v]===void 0)return typeof _=="number"||typeof _=="boolean"?y[v]=_:ArrayBuffer.isView(_)?y[v]=_.slice():y[v]=_.clone(),!0;{let E=y[v];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return y[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let y=_.uniforms,v=0,E=16;for(let b=0,M=y.length;b<M;b++){let T=Array.isArray(y[b])?y[b]:[y[b]];for(let C=0,I=T.length;C<I;C++){let R=T[C],O=Array.isArray(R.value)?R.value:[R.value],P=Array.isArray(y[b])||Array.isArray(R.value),U=v;for(let W=0,se=O.length;W<se;W++){let D=O[W],F=m(D,P),H=v%E,Q=H%F.boundary,ce=H+Q;v+=Q,ce!==0&&E-ce<F.storage&&(v+=E-ce),W===0&&(U=v),v+=F.storage}let G=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new G((v-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let S=v%E;return S>0&&(v+=E-S),_.__size=v,_.__cache={},this}function m(_,y){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(_){let y=_.target;y.removeEventListener("dispose",f),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:x}}var d2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function p2(){return yi===null&&(yi=new rn(d2,16,16,_i,Ut),yi.name="DFG_LUT",yi.minFilter=Pt,yi.magFilter=Pt,yi.wrapS=fi,yi.wrapT=fi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var to=class{constructor(e={}){let{canvas:t=Mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=hn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let m=p,f=new Set([jl,Jl,Kl]),x=new Set([hn,zn,Nr,Fs,Zl,$l]),_=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,S=null,b=[],M=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,R=null,O=null,P=null,U=null;this._outputColorSpace=Un;let G=0,W=0,se=null,D=-1,F=null,H=new _t,Q=new _t,ce=null,B=new ge(0),re=0,k=t.width,te=t.height,ee=1,pe=null,we=null,Me=new _t(0,0,k,te),Ve=new _t(0,0,k,te),Xe=!1,Ae=new gi,rt=new Sl,je=!1,Qe=!1,Ce=new qe,et=new V,Ze=new _t,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Re(){return se===null?ee:1}let z=n;function Ke(A,Y){return t.getContext(A,Y)}let Se,Ue,me,lt,ye,Le,N,w,j,ve,de,Z,K,q,X,ae,L,J,$,he,ue,fe,Pe;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",be,!1),z===null){let Y="webgl2";if(z=Ke(Y,A),z===null)throw Ke(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(A){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",be,!1),at("WebGLRenderer: "+A.message),A}function st(){Se=new E_(z),Se.init(),ue=new o2(z,Se),Ue=new p_(z,Se,e,ue),me=new r2(z,Se),Ue.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),O=z.createFramebuffer(),P=z.createFramebuffer(),U=z.createFramebuffer(),lt=new R_(z),ye=new qy,Le=new a2(z,Se,me,ye,Ue,ue,lt),N=new w_(C),w=new P1(z),fe=new f_(z,w),j=new T_(z,w,lt,fe),ve=new P_(z,j,w,fe,lt),J=new C_(z,Ue,Le),X=new m_(ye),de=new Wy(C,N,Se,Ue,fe,X),Z=new u2(C,ye),K=new Yy,q=new Qy(Se),L=new u_(C,N,me,ve,g,l),ae=new s2(C,ve,Ue),Pe=new f2(z,lt,Ue,me),$=new d_(z,Se,lt),he=new A_(z,Se,lt),lt.programs=de.programs,C.capabilities=Ue,C.extensions=Se,C.properties=ye,C.renderLists=K,C.shadowMap=ae,C.state=me,C.info=lt}m!==hn&&(T=new D_(m,t.width,t.height,o,s,r));let _e=new Bu(C,z);this.xr=_e,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=Se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(A){A!==void 0&&(ee=A,this.setSize(k,te,!1))},this.getSize=function(A){return A.set(k,te)},this.setSize=function(A,Y,oe=!0){if(_e.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,te=Y,t.width=Math.floor(A*ee),t.height=Math.floor(Y*ee),oe===!0&&(t.style.width=A+"px",t.style.height=Y+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(k*ee,te*ee).floor()},this.setDrawingBufferSize=function(A,Y,oe){k=A,te=Y,ee=oe,t.width=Math.floor(A*oe),t.height=Math.floor(Y*oe),this.setViewport(0,0,A,Y)},this.setEffects=function(A){if(m===hn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Y=0;Y<A.length;Y++)if(A[Y].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(H)},this.getViewport=function(A){return A.copy(Me)},this.setViewport=function(A,Y,oe,ne){A.isVector4?Me.set(A.x,A.y,A.z,A.w):Me.set(A,Y,oe,ne),me.viewport(H.copy(Me).multiplyScalar(Re()).round())},this.getScissor=function(A){return A.copy(Ve)},this.setScissor=function(A,Y,oe,ne){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,Y,oe,ne),me.scissor(Q.copy(Ve).multiplyScalar(Re()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(A){me.setScissorTest(Xe=A)},this.setOpaqueSort=function(A){pe=A},this.setTransparentSort=function(A){we=A},this.getClearColor=function(A){return A.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(A=!0,Y=!0,oe=!0){let ne=0;if(A){let ie=!1;if(se!==null){let Te=se.texture.format;ie=f.has(Te)}if(ie){let Te=se.texture.type,Oe=x.has(Te),Ee=L.getClearColor(),De=L.getClearAlpha(),Ge=Ee.r,ct=Ee.g,mt=Ee.b;Oe?(_[0]=Ge,_[1]=ct,_[2]=mt,_[3]=De,z.clearBufferuiv(z.COLOR,0,_)):(y[0]=Ge,y[1]=ct,y[2]=mt,y[3]=De,z.clearBufferiv(z.COLOR,0,y))}else ne|=z.COLOR_BUFFER_BIT}Y&&(ne|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ne|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&z.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),R=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",be,!1),L.dispose(),K.dispose(),q.dispose(),Le.dispose(),ye.dispose(),N.dispose(),ve.dispose(),j.dispose(),fe.dispose(),Pe.dispose(),de.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Jf),_e.removeEventListener("sessionend",jf),Ts.stop()};function Fe(A){A.preventDefault(),ya("WebGLRenderer: Context Lost."),I=!0}function He(){ya("WebGLRenderer: Context Restored."),I=!1;let A=lt.autoReset,Y=ae.enabled,oe=ae.autoUpdate,ne=ae.needsUpdate,ie=ae.type;st(),lt.autoReset=A,ae.enabled=Y,ae.autoUpdate=oe,ae.needsUpdate=ne,ae.type=ie}function be(A){at("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ne(A){let Y=A.target;Y.removeEventListener("dispose",Ne),Je(Y)}function Je(A){es(A),ye.remove(A)}function es(A){let Y=ye.get(A).programs;Y!==void 0&&(Y.forEach(function(oe){de.releaseProgram(oe)}),A.isShaderMaterial&&de.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,oe,ne,ie,Te){Y===null&&(Y=It);let Oe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ee=xg(A,Y,oe,ne,ie);me.setMaterial(ne,Oe);let De=oe.index,Ge=1;if(ne.wireframe===!0){if(De=j.getWireframeAttribute(oe),De===void 0)return;Ge=2}let ct=oe.drawRange,mt=oe.attributes.position,ze=ct.start*Ge,gt=(ct.start+ct.count)*Ge;Te!==null&&(ze=Math.max(ze,Te.start*Ge),gt=Math.min(gt,(Te.start+Te.count)*Ge)),De!==null?(ze=Math.max(ze,0),gt=Math.min(gt,De.count)):mt!=null&&(ze=Math.max(ze,0),gt=Math.min(gt,mt.count));let Yt=gt-ze;if(Yt<0||Yt===1/0)return;fe.setup(ie,ne,Ee,oe,De);let Dt,Ct=$;if(De!==null&&(Dt=w.get(De),Ct=he,Ct.setIndex(Dt)),ie.isMesh)ne.wireframe===!0?(me.setLineWidth(ne.wireframeLinewidth*Re()),Ct.setMode(z.LINES)):Ct.setMode(z.TRIANGLES);else if(ie.isLine){let un=ne.linewidth;un===void 0&&(un=1),me.setLineWidth(un*Re()),ie.isLineSegments?Ct.setMode(z.LINES):ie.isLineLoop?Ct.setMode(z.LINE_LOOP):Ct.setMode(z.LINE_STRIP)}else ie.isPoints?Ct.setMode(z.POINTS):ie.isSprite&&Ct.setMode(z.TRIANGLES);if(ie.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let un=ie._multiDrawStarts,ke=ie._multiDrawCounts,Mn=ie._multiDrawCount,St=De?w.get(De).bytesPerElement:1,As=ye.get(ne).currentProgram.getUniforms();for(let fn=0;fn<Mn;fn++)As.setValue(z,"_gl_DrawID",fn),Ct.render(un[fn]/St,ke[fn])}else if(ie.isInstancedMesh)Ct.renderInstances(ze,Yt,ie.count);else if(oe.isInstancedBufferGeometry){let un=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,ke=Math.min(oe.instanceCount,un);Ct.renderInstances(ze,Yt,ke)}else Ct.render(ze,Yt)};function Kf(A,Y,oe,ne){R!==null&&A.isNodeMaterial&&R.setObject(ne,A),je===!0&&X.setState(A,oe,!1),A.transparent===!0&&A.side===At&&A.forceSinglePass===!1?(A.side=En,A.needsUpdate=!0,ra(A,Y,ne),A.side=ps,A.needsUpdate=!0,ra(A,Y,ne),A.side=At):ra(A,Y,ne)}this.compile=function(A,Y,oe=null){oe===null&&(oe=A),R!==null&&R.renderStart(A,Y,oe),S=q.get(oe),S.init(Y),M.push(S),oe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(S.pushLight(ie),ie.castShadow&&S.pushShadow(ie))}),A!==oe&&A.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(S.pushLight(ie),ie.castShadow&&S.pushShadow(ie))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),Qe=this.localClippingEnabled,je=X.init(this.clippingPlanes,Qe),je===!0&&X.setGlobalState(this.clippingPlanes,Y),R!==null&&ae.render(S.state.shadowsArray,oe,Y);let ne=new Set;return A.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Te=ie.material;if(Te)if(Array.isArray(Te))for(let Oe=0;Oe<Te.length;Oe++){let Ee=Te[Oe];Kf(Ee,oe,Y,ie),ne.add(Ee)}else Kf(Te,oe,Y,ie),ne.add(Te)}),S=M.pop(),R!==null&&R.renderEnd(),ne},this.compileAsync=function(A,Y,oe=null){let ne=this.compile(A,Y,oe);return new Promise(ie=>{function Te(){if(ne.forEach(function(Oe){let De=ye.get(Oe).currentProgram;(De===void 0||De.isReady())&&ne.delete(Oe)}),ne.size===0){ie(A);return}setTimeout(Te,10)}Se.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let yh=null;function mg(A){yh&&yh(A)}function Jf(){Ts.stop()}function jf(){Ts.start()}let Ts=new im;Ts.setAnimationLoop(mg),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(A){yh=A,_e.setAnimationLoop(A),A===null?Ts.stop():Ts.start()},_e.addEventListener("sessionstart",Jf),_e.addEventListener("sessionend",jf),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;R!==null&&R.renderStart(A,Y);let oe=_e.enabled===!0&&_e.isPresenting===!0,ne=T!==null&&(se===null||oe)&&T.begin(C,se);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(Y),Y=_e.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,Y,se),S=q.get(A,M.length),S.init(Y),S.state.textureUnits=Le.getTextureUnits(),M.push(S),Ce.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?rt.setFromArrayCamera(Y):Ae.setFromProjectionMatrix(Ce,Zn,Y.reversedDepth),Qe=this.localClippingEnabled,je=X.init(this.clippingPlanes,Qe),E=K.get(A,b.length),E.init(),b.push(E),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Oe=C.xr.getDepthSensingMesh();Oe!==null&&bh(Oe,Y,-1/0,C.sortObjects)}bh(A,Y,0,C.sortObjects),E.finish(),R!==null&&R.updateLights(S.state.lightsArray),C.sortObjects===!0&&E.sort(pe,we),xe=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,xe&&L.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),je===!0&&X.beginShadows();let ie=S.state.shadowsArray;if(ae.render(ie,A,Y),je===!0&&X.endShadows(),(ne&&T.hasRenderPass())===!1){let Oe=E.opaque,Ee=E.transmissive;if(S.setupLights(),Y.isArrayCamera){let De=Y.cameras;if(Ee.length>0)for(let Ge=0,ct=De.length;Ge<ct;Ge++){let mt=De[Ge];ed(Oe,Ee,A,mt)}xe&&L.render(A);for(let Ge=0,ct=De.length;Ge<ct;Ge++){let mt=De[Ge];Qf(E,A,mt,mt.viewport)}}else Ee.length>0&&ed(Oe,Ee,A,Y),xe&&L.render(A),Qf(E,A,Y)}se!==null&&W===0&&(Le.updateMultisampleRenderTarget(se),Le.updateRenderTargetMipmap(se)),ne&&T.end(C),A.isScene===!0&&A.onAfterRender(C,A,Y),fe.resetDefaultState(),D=-1,F=null,M.pop(),M.length>0?(S=M[M.length-1],Le.setTextureUnits(S.state.textureUnits),je===!0&&X.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?E=b[b.length-1]:E=null,R!==null&&R.renderEnd()};function bh(A,Y,oe,ne){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Oe=Y.isArrayCamera?rt:Ae;if(!A.frustumCulled||A.intersectsFrustum(Oe)){ne&&Ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ce);let Ee=ve.update(A),De=A.material;De.visible&&E.push(A,Ee,De,oe,Ze.z,null,Y)}}else if(A.isMesh||A.isLine||A.isPoints){let Oe=Y.isArrayCamera?rt:Ae;if(!A.frustumCulled||A.intersectsFrustum(Oe)){let Ee=ve.update(A),De=A.material;if(ne&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ze.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ze.copy(Ee.boundingSphere.center)),Ze.applyMatrix4(A.matrixWorld).applyMatrix4(Ce)),Array.isArray(De)){let Ge=Ee.groups;for(let ct=0,mt=Ge.length;ct<mt;ct++){let ze=Ge[ct],gt=De[ze.materialIndex];gt&&gt.visible&&E.push(A,Ee,gt,oe,Ze.z,ze,Y)}}else De.visible&&E.push(A,Ee,De,oe,Ze.z,null,Y)}}}let Te=A.children;for(let Oe=0,Ee=Te.length;Oe<Ee;Oe++)bh(Te[Oe],Y,oe,ne)}function Qf(A,Y,oe,ne){let{opaque:ie,transmissive:Te,transparent:Oe}=A;S.setupLightsView(oe),je===!0&&X.setGlobalState(C.clippingPlanes,oe),ne&&me.viewport(H.copy(ne)),ie.length>0&&No(ie,Y,oe),Te.length>0&&No(Te,Y,oe),Oe.length>0&&No(Oe,Y,oe),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function ed(A,Y,oe,ne){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ne.id]===void 0){let ze=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ne.id]=new Lt(1,1,{generateMipmaps:!0,type:ze?Ut:hn,minFilter:Bn,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Te=S.state.transmissionRenderTarget[ne.id],Oe=ne.viewport||H;Te.setSize(Oe.z*C.transmissionResolutionScale,Oe.w*C.transmissionResolutionScale);let Ee=C.getRenderTarget(),De=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();C.setRenderTarget(Te),C.getClearColor(B),re=C.getClearAlpha(),re<1&&C.setClearColor(16777215,.5),C.clear(),xe&&L.render(oe);let ct=C.toneMapping;C.toneMapping=vi;let mt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),S.setupLightsView(ne),je===!0&&X.setGlobalState(C.clippingPlanes,ne),No(A,oe,ne),Le.updateMultisampleRenderTarget(Te),Le.updateRenderTargetMipmap(Te),Se.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let gt=0,Yt=Y.length;gt<Yt;gt++){let Dt=Y[gt],{object:Ct,geometry:un,material:ke,group:Mn}=Dt;if(ke.side===At&&Ct.layers.test(ne.layers)){let St=ke.side;ke.side=En,ke.needsUpdate=!0,td(Ct,oe,ne,un,ke,Mn),ke.side=St,ke.needsUpdate=!0,ze=!0}}ze===!0&&(Le.updateMultisampleRenderTarget(Te),Le.updateRenderTargetMipmap(Te))}C.setRenderTarget(Ee,De,Ge),C.setClearColor(B,re),mt!==void 0&&(ne.viewport=mt),C.toneMapping=ct}function No(A,Y,oe){let ne=Y.isScene===!0?Y.overrideMaterial:null;for(let ie=0,Te=A.length;ie<Te;ie++){let Oe=A[ie],{object:Ee,geometry:De,group:Ge}=Oe,ct=Oe.material;ct.allowOverride===!0&&ne!==null&&(ct=ne),Ee.layers.test(oe.layers)&&td(Ee,Y,oe,De,ct,Ge)}}function td(A,Y,oe,ne,ie,Te){R!==null&&ie.isNodeMaterial&&R.setObject(A,ie),A.onBeforeRender(C,Y,oe,ne,ie,Te),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ie.onBeforeRender(C,Y,oe,ne,A,Te),ie.transparent===!0&&ie.side===At&&ie.forceSinglePass===!1?(ie.side=En,ie.needsUpdate=!0,C.renderBufferDirect(oe,Y,ne,ie,A,Te),ie.side=ps,ie.needsUpdate=!0,C.renderBufferDirect(oe,Y,ne,ie,A,Te),ie.side=At):C.renderBufferDirect(oe,Y,ne,ie,A,Te),A.onAfterRender(C,Y,oe,ne,ie,Te)}function nd(A){let Y=0;for(let oe of A)oe.texture!==null&&Y++;return Y}function ra(A,Y,oe){Y.isScene!==!0&&(Y=It);let ne=ye.get(A),ie=S.state.lights,Te=S.state.shadowsArray,Oe=ie.state.version,Ee=de.getParameters(A,ie.state,Te,Y,oe,S.state.lightProbeGridArray),De=de.getProgramCacheKey(Ee),Ge=ne.programs;ne.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Y.environment:null,ne.fog=Y.fog;let ct=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ne.envMap=N.get(A.envMap||ne.environment,ct),ne.envMapRotation=ne.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",Ne),Ge=new Map,ne.programs=Ge,ne.programVariants=new Map);let mt=Ge.get(De);if(mt!==void 0){if(ne.currentProgram===mt&&ne.lightsStateVersion===Oe)return sd(A,Ee),mt}else Ee.uniforms=de.getUniforms(A),R!==null&&A.isNodeMaterial&&R.build(A,oe,Ee),A.onBeforeCompile(Ee,C),mt=de.acquireProgram(Ee,De),Ge.set(De,mt),ne.uniforms=Ee.uniforms;let ze=ne.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=X.uniform),sd(A,Ee),ne.needsLights=_g(A),ne.lightsStateVersion=Oe,ne.needsLights&&(ze.ambientLightColor.value=ie.state.ambient,ze.lightProbe.value=ie.state.probe,ze.sunLights.value=ie.state.sun,ze.sunLightShadows.value=ie.state.sunShadow,ze.directionalLights.value=ie.state.directional,ze.directionalLightShadows.value=ie.state.directionalShadow,ze.spotLights.value=ie.state.spot,ze.spotLightShadows.value=ie.state.spotShadow,ze.rectAreaLights.value=ie.state.rectArea,ze.ltc_1.value=ie.state.rectAreaLTC1,ze.ltc_2.value=ie.state.rectAreaLTC2,ze.pointLights.value=ie.state.point,ze.pointLightShadows.value=ie.state.pointShadow,ze.hemisphereLights.value=ie.state.hemi,ze.sunShadowMatrix.value=ie.state.sunShadowMatrix,ze.sunShadowCascade.value=ie.state.sunShadowCascade,ze.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,ze.spotLightMatrix.value=ie.state.spotLightMatrix,ze.spotLightMap.value=ie.state.spotLightMap,ze.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.numLightProbeGrids=nd(S.state.lightProbeGridArray),ne.currentProgram=mt,ne.uniformsList=null,mt}function gg(A,Y,oe,ne,ie){let Te=ye.get(A),Oe=Te.currentProgram.id+","+ne+","+ie,Ee=Te.programVariants.get(Oe);return Ee===void 0?(Ee=ra(A,Y,oe),Te.programVariants.set(Oe,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=ne,Te.toneMapping=ie),Ee}function id(A){if(A.uniformsList===null){let Y=A.currentProgram.getUniforms();A.uniformsList=Ur.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function sd(A,Y){let oe=ye.get(A);oe.outputColorSpace=Y.outputColorSpace,oe.batching=Y.batching,oe.batchingColor=Y.batchingColor,oe.instancing=Y.instancing,oe.instancingColor=Y.instancingColor,oe.instancingMorph=Y.instancingMorph,oe.skinning=Y.skinning,oe.morphTargets=Y.morphTargets,oe.morphNormals=Y.morphNormals,oe.morphColors=Y.morphColors,oe.morphTargetsCount=Y.morphTargetsCount,oe.numClippingPlanes=Y.numClippingPlanes,oe.numIntersection=Y.numClipIntersection,oe.vertexAlphas=Y.vertexAlphas,oe.vertexTangents=Y.vertexTangents,oe.toneMapping=Y.toneMapping}function xg(A,Y,oe,ne,ie){Y.isScene!==!0&&(Y=It),Le.resetTextureUnits();let Te=Y.fog,Oe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?Y.environment:null,Ee=se===null?C.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:xt.workingColorSpace,De=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ge=N.get(ne.envMap||Oe,De),ct=ne.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,mt=!!oe.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),ze=!!oe.morphAttributes.position,gt=!!oe.morphAttributes.normal,Yt=!!oe.morphAttributes.color,Dt=vi;ne.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Dt=C.toneMapping);let Ct=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,un=Ct!==void 0?Ct.length:0,ke=ye.get(ne),Mn=S.state.lights;if(je===!0&&(Qe===!0||A!==F)){let kt=A===F&&ne.id===D;X.setState(ne,A,kt)}let St=!1,As=!1;ne.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Mn.state.version||ie.isBatchedMesh&&ke.batching===!1||!ie.isBatchedMesh&&ke.batching===!0||ie.isBatchedMesh&&ke.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&ke.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&ke.instancing===!1||!ie.isInstancedMesh&&ke.instancing===!0||ie.isSkinnedMesh&&ke.skinning===!1||!ie.isSkinnedMesh&&ke.skinning===!0||ie.isInstancedMesh&&ke.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&ke.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&ke.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&ke.instancingMorph===!1&&ie.morphTexture!==null||ke.envMap!==Ge||ne.fog===!0&&ke.fog!==Te||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==X.numPlanes||ke.numIntersection!==X.numIntersection)||ke.vertexAlphas!==ct||ke.vertexTangents!==mt||ke.morphTargets!==ze||ke.morphNormals!==gt||ke.morphColors!==Yt||ke.morphTargetsCount!==un||ke.numLightProbeGrids!==nd(S.state.lightProbeGridArray)?St=!0:(ke.outputColorSpace!==Ee||ke.toneMapping!==Dt)&&(As=!0):(St=!0,ke.__version=ne.version);let fn=ke.currentProgram;(St===!0||As===!0)&&(fn=As===!0?gg(ne,Y,ie,Ee,Dt):ra(ne,Y,ie),R&&ne.isNodeMaterial&&R.onUpdateProgram(ne,fn,ke));let Uo=!1,ts=!1,Rs=!1,bt=fn.getUniforms(),ln=ke.uniforms;if(me.useProgram(fn.program)&&(Uo=!0,ts=!0,Rs=!0),ne.id!==D&&(D=ne.id,ts=!0),Uo||F!==A){me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),bt.setValue(z,"projectionMatrix",A.projectionMatrix),bt.setValue(z,"viewMatrix",A.matrixWorldInverse);let Qt=bt.map.cameraPosition;Qt!==void 0&&Qt.setValue(z,et.setFromMatrixPosition(A.matrixWorld)),Ue.logarithmicDepthBuffer&&bt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&bt.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),F!==A&&(F=A,ts=!0,Rs=!0)}if(ke.needsLights&&(Mn.state.sunShadowMap.length>0&&bt.setValue(z,"sunShadowMap",Mn.state.sunShadowMap,Le),Mn.state.directionalShadowMap.length>0&&bt.setValue(z,"directionalShadowMap",Mn.state.directionalShadowMap,Le),Mn.state.spotShadowMap.length>0&&bt.setValue(z,"spotShadowMap",Mn.state.spotShadowMap,Le),Mn.state.pointShadowMap.length>0&&bt.setValue(z,"pointShadowMap",Mn.state.pointShadowMap,Le)),ie.isSkinnedMesh){bt.setOptional(z,ie,"bindMatrix"),bt.setOptional(z,ie,"bindMatrixInverse");let kt=ie.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),bt.setValue(z,"boneTexture",kt.boneTexture,Le))}ie.isBatchedMesh&&(bt.setOptional(z,ie,"batchingTexture"),bt.setValue(z,"batchingTexture",ie._matricesTexture,Le),bt.setOptional(z,ie,"batchingIdTexture"),bt.setValue(z,"batchingIdTexture",ie._indirectTexture,Le),bt.setOptional(z,ie,"batchingColorTexture"),ie._colorsTexture!==null&&bt.setValue(z,"batchingColorTexture",ie._colorsTexture,Le));let Qn=oe.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&J.update(ie,oe,fn),(ts||ke.receiveShadow!==ie.receiveShadow)&&(ke.receiveShadow=ie.receiveShadow,bt.setValue(z,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&Y.environment!==null&&(ln.envMapIntensity.value=Y.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=p2()),ts){if(bt.setValue(z,"toneMappingExposure",C.toneMappingExposure),ke.needsLights&&vg(ln,Rs),Te&&ne.fog===!0&&Z.refreshFogUniforms(ln,Te),Z.refreshMaterialUniforms(ln,ne,ee,te,S.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){let kt=v,Qt=0;for(let Ti of S.state.lightProbeGridArray)Ti.texture!==null&&(kt.textures[Qt]=Ti.texture,kt.min[Qt]=Ti.boundingBox.min,kt.max[Qt]=Ti.boundingBox.max,kt.resolution[Qt]=Ti.resolution,Qt++);for(let Ti in kt)kt[Ti].length=Qt;ln.probesSH.value=kt.textures,ln.probesMin.value=kt.min,ln.probesMax.value=kt.max,ln.probesResolution.value=kt.resolution}Ur.upload(z,id(ke),ln,Le)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Ur.upload(z,id(ke),ln,Le),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&bt.setValue(z,"center",ie.center),bt.setValue(z,"modelViewMatrix",ie.modelViewMatrix),bt.setValue(z,"normalMatrix",ie.normalMatrix),bt.setValue(z,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let kt=ne.uniformsGroups;for(let Qt=0,Ti=kt.length;Qt<Ti;Qt++){let ad=kt[Qt];Pe.update(ad,fn),Pe.bind(ad,fn)}}return fn}function vg(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.sunLights.needsUpdate=Y,A.sunLightShadows.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function _g(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(A,Y,oe){let ne=ye.get(A);ne.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),ye.get(A.texture).__webglTexture=Y,ye.get(A.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:oe,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Y){let oe=ye.get(A);oe.__webglFramebuffer=Y,oe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,oe=0){se=A,G=Y,W=oe;let ne=null,ie=!1,Te=!1;if(A){let Ee=ye.get(A);if(Ee.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(z.FRAMEBUFFER,Ee.__webglFramebuffer),H.copy(A.viewport),Q.copy(A.scissor),ce=A.scissorTest,me.viewport(H),me.scissor(Q),me.setScissorTest(ce),D=-1;return}else if(Ee.__webglFramebuffer===void 0)Le.setupRenderTarget(A);else if(Ee.__hasExternalTextures)Le.rebindTextures(A,ye.get(A.texture).__webglTexture,ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ct=A.depthTexture;if(Ee.__boundDepthTexture!==ct){if(ct!==null&&ye.has(ct)&&(A.width!==ct.image.width||A.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(A)}}let De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Te=!0);let Ge=ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[Y])?ne=Ge[Y][oe]:ne=Ge[Y],ie=!0):A.samples>0&&Le.useMultisampledRTT(A)===!1?ne=ye.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?ne=Ge[oe]:ne=Ge,H.copy(A.viewport),Q.copy(A.scissor),ce=A.scissorTest}else H.copy(Me).multiplyScalar(ee).floor(),Q.copy(Ve).multiplyScalar(ee).floor(),ce=Xe;if(oe!==0&&(ne=O),me.bindFramebuffer(z.FRAMEBUFFER,ne)&&me.drawBuffers(A,ne),me.viewport(H),me.scissor(Q),me.setScissorTest(ce),ie){let Ee=ye.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ee.__webglTexture,oe)}else if(Te){let Ee=Y;for(let De=0;De<A.textures.length;De++){let Ge=ye.get(A.textures[De]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+De,Ge.__webglTexture,oe,Ee)}}else if(A!==null&&oe!==0){let Ee=ye.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ee.__webglTexture,oe)}D=-1};function rd(A){let Y=ye.get(A);return(Y.__readFormat!==A.format||Y.__readType!==A.type)&&(Y.__readFormat=A.format,Y.__readType=A.type,Y.__formatReadable=Ue.textureFormatReadable(A.format),Y.__typeReadable=Ue.textureTypeReadable(A.type)),Y}this.readRenderTargetPixels=function(A,Y,oe,ne,ie,Te,Oe,Ee=0){if(!(A&&A.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De){me.bindFramebuffer(z.FRAMEBUFFER,De);try{let Ge=A.textures[Ee],ct=Ge.format,mt=Ge.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ee);let ze=rd(Ge);if(ze.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-ne&&oe>=0&&oe<=A.height-ie&&z.readPixels(Y,oe,ne,ie,ue.convert(ct),ue.convert(mt),Te)}finally{let Ge=se!==null?ye.get(se).__webglFramebuffer:null;me.bindFramebuffer(z.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,Y,oe,ne,ie,Te,Oe,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(De=De[Oe],Array.isArray(De)&&(De=De[0])),De)if(Y>=0&&Y<=A.width-ne&&oe>=0&&oe<=A.height-ie){me.bindFramebuffer(z.FRAMEBUFFER,De);let Ge=A.textures[Ee],ct=Ge.format,mt=Ge.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ee);let ze=rd(Ge);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,gt),z.bufferData(z.PIXEL_PACK_BUFFER,Te.byteLength,z.STREAM_READ),z.readPixels(Y,oe,ne,ie,ue.convert(ct),ue.convert(mt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Yt=se!==null?ye.get(se).__webglFramebuffer:null;me.bindFramebuffer(z.FRAMEBUFFER,Yt);let Dt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await wp(z,Dt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,gt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Te),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(gt),z.deleteSync(Dt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Y=null,oe=0){let ne=Math.pow(2,-oe),ie=Math.floor(A.image.width*ne),Te=Math.floor(A.image.height*ne),Oe=Y!==null?Y.x:0,Ee=Y!==null?Y.y:0;Le.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,oe,0,0,Oe,Ee,ie,Te),me.unbindTexture()},this.copyTextureToTexture=function(A,Y,oe=null,ne=null,ie=0,Te=0){let Oe,Ee,De,Ge,ct,mt,ze,gt,Yt,Dt=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(oe!==null)Oe=oe.max.x-oe.min.x,Ee=oe.max.y-oe.min.y,De=oe.isBox3?oe.max.z-oe.min.z:1,Ge=oe.min.x,ct=oe.min.y,mt=oe.isBox3?oe.min.z:0;else{let bt=Math.pow(2,-ie);Oe=Math.floor(Dt.width*bt),Ee=Math.floor(Dt.height*bt),A.isDataArrayTexture?De=Dt.depth:A.isData3DTexture?De=Math.floor(Dt.depth*bt):De=1,Ge=0,ct=0,mt=0}ne!==null?(ze=ne.x,gt=ne.y,Yt=ne.z):(ze=0,gt=0,Yt=0);let Ct=ue.convert(Y.format),un=ue.convert(Y.type),ke;Y.isData3DTexture?(Le.setTexture3D(Y,0),ke=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Le.setTexture2DArray(Y,0),ke=z.TEXTURE_2D_ARRAY):(Le.setTexture2D(Y,0),ke=z.TEXTURE_2D),me.activeTexture(z.TEXTURE0),me.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),me.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),me.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let Mn=me.getParameter(z.UNPACK_ROW_LENGTH),St=me.getParameter(z.UNPACK_IMAGE_HEIGHT),As=me.getParameter(z.UNPACK_SKIP_PIXELS),fn=me.getParameter(z.UNPACK_SKIP_ROWS),Uo=me.getParameter(z.UNPACK_SKIP_IMAGES);me.pixelStorei(z.UNPACK_ROW_LENGTH,Dt.width),me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Dt.height),me.pixelStorei(z.UNPACK_SKIP_PIXELS,Ge),me.pixelStorei(z.UNPACK_SKIP_ROWS,ct),me.pixelStorei(z.UNPACK_SKIP_IMAGES,mt);let ts=A.isDataArrayTexture||A.isData3DTexture,Rs=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){let bt=ye.get(A),ln=ye.get(Y),Qn=ye.get(bt.__renderTarget),kt=ye.get(ln.__renderTarget);me.bindFramebuffer(z.READ_FRAMEBUFFER,Qn.__webglFramebuffer),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Qt=0;Qt<De;Qt++)ts&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ye.get(A).__webglTexture,ie,mt+Qt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ye.get(Y).__webglTexture,Te,Yt+Qt)),z.blitFramebuffer(Ge,ct,Ge+Oe,ct+Ee,ze,gt,ze+Oe,gt+Ee,z.DEPTH_BUFFER_BIT,z.NEAREST);me.bindFramebuffer(z.READ_FRAMEBUFFER,null),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ie!==0||A.isRenderTargetTexture||ye.has(A)){let bt=ye.get(A),ln=ye.get(Y);me.bindFramebuffer(z.READ_FRAMEBUFFER,P),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let Qn=0;Qn<De;Qn++)ts?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.__webglTexture,ie,mt+Qn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bt.__webglTexture,ie),Rs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ln.__webglTexture,Te,Yt+Qn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ln.__webglTexture,Te),ie!==0?z.blitFramebuffer(Ge,ct,Ge+Oe,ct+Ee,ze,gt,ze+Oe,gt+Ee,z.COLOR_BUFFER_BIT,z.NEAREST):Rs?z.copyTexSubImage3D(ke,Te,ze,gt,Yt+Qn,Ge,ct,Oe,Ee):z.copyTexSubImage2D(ke,Te,ze,gt,Ge,ct,Oe,Ee);me.bindFramebuffer(z.READ_FRAMEBUFFER,null),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Rs?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(ke,Te,ze,gt,Yt,Oe,Ee,De,Ct,un,Dt.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(ke,Te,ze,gt,Yt,Oe,Ee,De,Ct,Dt.data):z.texSubImage3D(ke,Te,ze,gt,Yt,Oe,Ee,De,Ct,un,Dt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Te,ze,gt,Oe,Ee,Ct,un,Dt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Te,ze,gt,Dt.width,Dt.height,Ct,Dt.data):z.texSubImage2D(z.TEXTURE_2D,Te,ze,gt,Oe,Ee,Ct,un,Dt);me.pixelStorei(z.UNPACK_ROW_LENGTH,Mn),me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,St),me.pixelStorei(z.UNPACK_SKIP_PIXELS,As),me.pixelStorei(z.UNPACK_SKIP_ROWS,fn),me.pixelStorei(z.UNPACK_SKIP_IMAGES,Uo),Te===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&z.generateMipmap(ke),me.unbindTexture()},this.initRenderTarget=function(A){ye.get(A).__webglFramebuffer===void 0&&Le.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Le.setTextureCube(A,0):A.isData3DTexture?Le.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Le.setTexture2DArray(A,0):Le.setTexture2D(A,0),me.unbindTexture()},this.resetState=function(){G=0,W=0,se=null,me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Or=[[-140,5],[-62,6],[0,9],[70,6],[142,5]],ao=[[-145,5],[-70,6],[0,9],[72,6]],ks=204,$n=184,gm=[117,141],xm=[{x:-62,z0:117,z1:144,half:6},{x:70,z0:117,z1:144,half:6}],Pn={x:2,z:0,r:13},Mi=(i,e,t,n,s,r)=>({x:i,z:e,d:[t,n],half:s,side:r}),oo=[Mi(-62,-184,0,-1,6,"N"),Mi(0,-184,0,-1,9,"N"),Mi(70,-184,0,-1,6,"N"),Mi(184,-70,1,0,6,"E"),Mi(184,0,1,0,9,"E"),Mi(184,72,1,0,6,"E"),Mi(70,144,0,1,6,"S"),Mi(-62,144,0,1,6,"S"),Mi(-184,72,-1,0,6,"W"),Mi(-184,-70,-1,0,6,"W")].map((i,e)=>({id:e+1,...i})),m2=[[-62,-70],[0,-70],[70,-70],[70,0],[70,72],[0,72],[-62,72],[-62,0]],vm=[[-140,-196,0],[142,-196,0],[-196,-145,1],[196,-145,1],[-196,0,1]],_m=(i,e,t)=>{let n=[],s=e;for(let[r,a]of i)n.push([s,r-a]),s=r+a;return n.push([s,t]),n},io=_m(Or,-ks,ks),so=[..._m(ao,-ks,ks).slice(0,4),[78,116]],zu=[1,1],ku=[4,3],Hu=(i,e)=>(i===2||i===3)&&(e===2||e===3),vs=[],ro=[];for(let i=0;i<5;i++)for(let e=0;e<6;e++){if(Hu(e,i)){e===2&&i===2&&vs.push({id:vs.length,block:[2,2],ring:2,rect:[io[2][0],so[2][0],io[3][1],so[3][1]],relay:[20,14]}),ro[i*6+e]=Hu(e,i)&&!(e===2&&i===2)?ro[14]:vs.length-1;continue}let[t,n]=io[e],[s,r]=so[i],a=e===0||e===5||i===0||i===4?0:1,o=[e<=2?n-1.7:t+1.7,i<=2?r-1.7:s+1.7];ro[i*6+e]=vs.length,vs.push({id:vs.length,block:[e,i],ring:a,rect:[t,s,n,r],relay:o})}var g2=vs.findIndex(i=>i.ring===2),pm=(i,e)=>{let t=0;for(;t<e.length&&i>=e[t][0];)t++;return t};function lo(i,e){return Math.abs(i)>ks||e<-ks||e>144?255:ro[pm(e,ao)*6+pm(i,Or)]}function ym(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var mm=i=>Math.ceil(i/3)*3,Uc=i=>Math.floor(i/3)*3,bm=3.2,co=[],Mm=[],Fc=null,_s=null;{let i=ym(909),e=(t,n,s,r,a,o,l="house")=>co.push({id:co.length,x0:t,x1:n,z0:s,z1:r,floors:a,h:a*bm,zone:lo((t+n)/2,(s+r)/2),block:o,kind:l});io.forEach(([t,n],s)=>so.forEach(([r,a],o)=>{let l=mm(t+3.5),c=Uc(n-3.5),h=mm(r+3.5),u=Uc(a-3.5),d=c-l,p=u-h,g=Hu(s,o),m=[s,o];if(s===ku[0]&&o===ku[1]){_s={x0:t,x1:n,z0:r,z1:a,zone:ro[o*6+s]};return}if(s===zu[0]&&o===zu[1]){e(l,c,h,h+21,6,m,"hospital"),e(l,l+21,h+21,u,4,m,"hospital"),Fc={x:c-14,z:u-13,r:10};return}let f=d>36?2:1,x=p>36?2:1,_=Uc((d-(f-1)*6)/f),y=Uc((p-(x-1)*6)/x);for(let v=0;v<f;v++)for(let E=0;E<x;E++){let S=v?c-_:l,b=E?u-y:h,M=S+_/2,T=b+y/2,C=[i(),i(),i(),i(),i()];if(g&&Math.hypot(M-Pn.x,T-Pn.z)<47)continue;if(!g&&C[0]<.07){Mm.push({x0:S,x1:S+_,z0:b,z1:b+y,zone:lo(M,T)});continue}let I=Math.hypot(M,T)<110;e(S,S+_-(C[1]<.4?3:0),b,b+y-(C[2]<.4?3:0),I?4+Math.floor(C[3]*5):C[4]<.1?9:3+Math.floor(C[3]*3),m)}}))}var zs=(i,e,t,n={})=>({id:i,x:e,z:t,r:8,zone:lo(e,t),air:!1,always:!1,...n}),x2=[zs(0,28,24,{always:!0}),zs(1,-10.7,-92),zs(2,92,10.7),zs(3,10.7,91),zs(4,-104,-10.7),zs(5,-24,-26,{air:!0,always:!0,r:10}),zs(6,Fc.x,Fc.z,{air:!0,r:10})],Vu=[];{let i=ym(417),e=(n,s,r)=>!s.some(([a,o])=>Math.abs(n-a)<o+r),t=(n,s,r,a,o)=>Vu.push({id:Vu.length,type:n,x:s,z:r,ry:a,s:o,r:n==="lamp"?.4:.6*o,solid:!1});for(let[n,s]of Or)for(let r=-178,a=0;r<112;r+=27,a++)if(e(r,ao,3)){let o=a%2?1:-1;t("lamp",n+o*(s+.8),r,-o*Math.PI/2,1)}for(let[n,s]of ao)for(let r=-178,a=0;r<182;r+=27,a++)if(e(r,Or,3)){let o=a%2?1:-1;t("lamp",r,n+o*(s+.8),o>0?Math.PI:0,1)}for(let n=-178;n<182;n+=22)e(n,Or,2)&&t("lamp",n,115,Math.PI,1);for(let n=0;n<18;n++){let s=n/18*6.283;Math.abs(Math.cos(s))<=.94&&Math.abs(Math.sin(s))<=.94&&t("tree",Pn.x+Math.cos(s)*27,Pn.z+Math.sin(s)*27,0,1)}for(let n=0;n<30;n++)t("tree",_s.x0+5+i()*(_s.x1-_s.x0-10),_s.z0+5+i()*(_s.z1-_s.z0-10),0,1+i()*.6)}var Sm={n:160,cell:4,x0:-320,z0:-320},Vt=Sm.n,ys=(i,e)=>e*Vt+i,wm=(i,e)=>{let t=Math.floor((i+320)/4),n=Math.floor((e+320)/4);return t<0||n<0||t>=Vt||n>=Vt?-1:ys(t,n)},Em=i=>i%Vt*4-318,Tm=i=>Math.floor(i/Vt)*4-318,Am=(i,e,t)=>{for(let n of co)if(i>n.x0-t&&i<n.x1+t&&e>n.z0-t&&e<n.z1+t)return!0;return!1},v2=4;function Wu(i,e){for(let t=0;t<oo.length;t++){let n=oo[t],s=(i-n.x)*n.d[0]+(e-n.z)*n.d[1],r=Math.abs((i-n.x)*n.d[1])+Math.abs((e-n.z)*n.d[0]);if(s>0&&r<=n.half+v2)return t}return-1}function Rm(i,e,t){if(Math.abs(i)<=$n-t&&e>=-$n+t&&e<=gm[0]-t)return!0;for(let n of xm)if(Math.abs(i-n.x)<=n.half+.5-t&&e>=n.z0-2*t-1&&e<=n.z1-t)return!0;for(let[n,s,r]of vm){let a=r?i:e,o=r?e-s:i-n,l=Math.sign(r?n:s),c=a*l;if(Math.abs(o)<=8-t&&c>=$n-2*t-1&&c<=192-t)return!0}return!1}function Cm(i,e){return Wu(i,e)<0&&!Rm(i,e,0)?!1:Math.hypot(i-Pn.x,e-Pn.z)>=Pn.r&&!Am(i,e,0)}var Kn={...Sm,walk:new Uint8Array(Vt*Vt),zone:new Uint8Array(Vt*Vt).fill(255),solid:new Uint8Array(Vt*Vt),outside:new Uint8Array(Vt*Vt),gate:new Uint8Array(Vt*Vt).fill(255),nav:new Uint8Array(Vt*Vt)},Pm=Array.from({length:Vt*Vt},()=>null);for(let i of co)for(let e=Math.floor((i.z0+316)/4);e<=Math.floor((i.z1+324)/4);e++)for(let t=Math.floor((i.x0+316)/4);t<=Math.floor((i.x1+324)/4);t++)(Pm[ys(t,e)]??=[]).push(i);function Im(i,e,t){if(!Rm(i,e,t)||Math.hypot(i-Pn.x,e-Pn.z)<Pn.r+t)return!1;let n=Pm[wm(i,e)];if(n){for(let s of n)if(i>s.x0-t&&i<s.x1+t&&e>s.z0-t&&e<s.z1+t)return!1}return!0}var Dm=oo.map(()=>({wall:[],front:[],approach:[],spawn:[]})),Gu=[84,136];for(let i=0;i<Vt*Vt;i++){let e=Em(i),t=Tm(i),n=Wu(e,t);if(Kn.walk[i]=Cm(e,t)?1:0,Kn.zone[i]=lo(e,t),Kn.solid[i]=Am(e,t,0)||Math.hypot(e-Pn.x,t-Pn.z)<Pn.r?1:0,Kn.nav[i]=Im(e,t,2.5)?1:0,n>=0&&Kn.walk[i]){let s=oo[n],r=(e-s.x)*s.d[0]+(t-s.z)*s.d[1],a=Dm[n];if(r>Gu[1]){Kn.walk[i]=0;continue}Kn.outside[i]=1,a.approach.push(i),r<4?(a.wall.push(i),Kn.gate[i]=n):r<8&&a.front.push(i),r>=Gu[0]&&a.spawn.push(i)}}var Lm=[];{let i=(n,s,r)=>{let a=null;for(let o=0;o<=Vt;o++){let l=o<Vt&&Kn.walk[n(o)]&&!Kn.walk[s(o)]&&!Kn.solid[s(o)];l&&a===null&&(a=o),!l&&a!==null&&(Lm.push(r(a*4-320,o*4-320)),a=null)}},e=(-$n+320)/4,t=($n+320)/4-1;i(n=>ys(n,e),n=>ys(n,e-1),(n,s)=>[n,-$n,s,-$n]),i(n=>ys(e,n),n=>ys(e-1,n),(n,s)=>[-$n,n,-$n,s]),i(n=>ys(t,n),n=>ys(t+1,n),(n,s)=>[$n,n,$n,s])}var Be={RV:Or,RH:ao,EDGE:ks,LINE:$n,CANAL:gm,BRIDGES:xm,TOWER:Pn,GATES:oo,MID:m2,BLOCKED:vm,BX:io,BZ:so,HOSPITAL:zu,PARK:ku,FLOOR_H:bm,CORE_ZONE:g2,SPAWN_DEPTH:Gu,zones:vs,buildings:co,lots:Mm,helipad:Fc,park:_s,depots:x2,props:Vu,fences:Lm,grid:Kn,gateCells:Dm,walkable:Cm,unitFree:Im,zoneAt:lo,approachAt:Wu,cellOf:wm,cellX:Em,cellZ:Tm};var Br={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},_2=new oi(-1,1,1,-1,0,1),qu=class extends Tt{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}},y2=new qu,zr=class{constructor(e){this._mesh=new dt(y2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var kr=class extends hi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Bs.clone(e.uniforms),this.material=new ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new zr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ho=class extends hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Oc=class extends hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Bc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new We);this._width=n.width,this._height=n.height,t=new Lt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ut}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kr(Br),this.copyPass.material.blending=zi,this.timer=new Ha}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ho!==void 0&&(a instanceof ho?n=!0:a instanceof Oc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new We);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var zc=class extends hi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ge}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Nm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Hr=class i extends hi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new We(e.x,e.y):new We(256,256),this.clearColor=new ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Lt(r,a,{type:Ut,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Lt(r,a,{type:Ut,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Lt(r,a,{type:Ut,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Nm;this.highPassUniforms=Bs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ut({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new We(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Bs.clone(Br.uniforms),this.blendMaterial=new ut({uniforms:this.copyUniforms,vertexShader:Br.vertexShader,fragmentShader:Br.fragmentShader,premultipliedAlpha:!0,blending:Cn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ge,this._oldClearAlpha=1,this._basic=new sn,this._fsQuad=new zr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new We(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new ut({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new We(.5,.5)},direction:{value:new We(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Hr.BlurDirectionX=new We(1,0);Hr.BlurDirectionY=new We(0,1);function Um(){let t=new Uint8Array(1769472),n=o=>{let l=new Float32Array(o*o*o),c=1234+o;for(let h=0;h<l.length;h++)c=Math.imul(c,1664525)+1013904223>>>0,l[h]=c/4294967296;return l},s=[16,32,64].map(o=>{let l=n(o),c=new Int32Array(96),h=new Int32Array(96),u=new Float32Array(96);for(let d=0;d<96;d++){let p=d/96*o,g=Math.floor(p),m=p-g;c[d]=g%o,h[d]=(g+1)%o,u[d]=m*m*(3-2*m)}return(d,p,g)=>{let m=c[d],f=h[d],x=c[p]*o,_=h[p]*o,y=c[g]*o*o,v=h[g]*o*o,E=u[d],S=u[p],b=u[g],M=(T,C,I)=>T+(C-T)*I;return M(M(M(l[m+x+y],l[f+x+y],E),M(l[m+_+y],l[f+_+y],E),S),M(M(l[m+x+v],l[f+x+v],E),M(l[m+_+v],l[f+_+v],E),S),b)}}),r=0;for(let o=0;o<96;o++)for(let l=0;l<96;l++)for(let c=0;c<96;c++){let h=s[0](c,l,o);t[r++]=255*(h*.5+s[1](c,l,o)*.28+s[2](c,l,o)*.18+.02),t[r++]=255*h}let a=new ls(t,96,96,96);return a.format=_i,a.wrapS=a.wrapT=a.wrapR=xr,a.magFilter=Pt,a.minFilter=Bn,a.generateMipmaps=!0,a.unpackAlignment=1,a.needsUpdate=!0,a}var bs=`
uniform sampler3D tN3;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float fbm(vec3 p){return texture(tN3,p/16.).r;}
float vn(vec3 p){return texture(tN3,p/16.).g;}`,qt={min:[-60,0,-60],size:[160,14,120],cell:1};var kc="uniform sampler3D tVC,tVD;",Fm=i=>`{
  vec3 vq=(vWP+normalize(vWN)*.4-vec3(${qt.min.map(e=>e.toFixed(1)).join()}))/vec3(${qt.size.map(e=>e.toFixed(1)).join()});
  if(all(greaterThan(vq.xz,vec2(0.)))&&all(lessThan(vq.xz,vec2(1.)))){
    vec3 vc=texture(tVC,vq).rgb*(1.-smoothstep(.85,1.1,vq.y)),vd=texture(tVD,vq).xyz*2.-1.,wn=normalize(vWN);
    reflectedLight.directDiffuse+=diffuseColor.rgb*vc*RECIPROCAL_PI*max(dot(wn,vd)*.85+.15,0.);
    ${i?"vec3 hv=normalize(normalize(cameraPosition-vWP)+normalize(vd+.0001));float gl=1.-roughnessFactor;reflectedLight.directSpecular+=vc*pow(max(dot(wn,hv),0.),mix(6.,90.,gl))*gl*gl*.22;":""}
  }}`;var b2=new qe,M2=new tt,S2=new V,w2=new V,E2=new V,T2=new Wt,A2=new gn,Om=new Map,R2=i=>{if(typeof i!="string")return new ge(i);let e=Om.get(i);return e||Om.set(i,e=new ge(i)),e},Bm=i=>{let e=i.index?i.toNonIndexed():i;return e.computeVertexNormals(),e},Jn=i=>i.index?i.toNonIndexed():i,C2={box:Jn(new ai(1,1,1).translate(0,.5,0)),cyl:Jn(new Rn(.5,.5,1,14).translate(0,.5,0)),cyl6:Jn(new Rn(.5,.5,1,6).translate(0,.5,0)),taper:Jn(new Rn(.36,.5,1,6).translate(0,.5,0)),cone:Jn(new Ia(.5,1,7).translate(0,.5,0)),ball:Jn(new Oi(.5,2)),ball1:Jn(new Oi(.5,1)),ball0:Jn(new Oi(.54,0)),taper4:Jn(new Rn(.4,.54,1,4,1,!0).translate(0,.5,0)),rock:Bm(new Oi(.5,1)),ring:Jn(new Cr(.5,.07,8,28).rotateX(Math.PI/2)),ringthin:Jn(new Cr(.5,.014,6,64).rotateX(Math.PI/2)),puff:(()=>{let i=new Oi(.5,4),e=i.attributes.position,t=new V;for(let a=0;a<e.count;a++){t.fromBufferAttribute(e,a);let o=t.clone().normalize(),l=Math.sin(o.x*7+1)*Math.sin(o.y*6+2)*Math.sin(o.z*7)+.5*Math.sin(o.x*13)*Math.sin(o.y*14+1)*Math.sin(o.z*12+2);t.multiplyScalar(1+l*.2),e.setXYZ(a,t.x,t.y,t.z)}i.computeVertexNormals();let n=i.attributes.normal,s=new Map,r=a=>[e.getX(a),e.getY(a),e.getZ(a)].map(o=>o.toFixed(4)).join();for(let a=0;a<e.count;a++){let o=s.get(r(a))??new V;o.x+=n.getX(a),o.y+=n.getY(a),o.z+=n.getZ(a),s.set(r(a),o)}for(let a=0;a<e.count;a++){let o=s.get(r(a)).clone().normalize();n.setXYZ(a,o.x,o.y,o.z)}return Jn(i)})(),hull:(()=>{let i=new ai(1,1,1).translate(0,.5,0),e=i.attributes.position;for(let t=0;t<e.count;t++)e.getY(t)>.5&&(e.setX(t,e.getX(t)*.78),e.setZ(t,e.getZ(t)*.8));return Bm(i)})()},Hn=class{constructor(e={}){this.swap=e,this.parts={},this.stack=[new qe]}get top(){return this.stack[this.stack.length-1]}push(e=0,t=0,n=0,s=0,r=0,a=0,o=1){let l=new qe().compose(new V(e,t,n),new Wt().setFromEuler(new gn(r,s,a,"YXZ")),new V(o,o,o));return this.stack.push(this.top.clone().multiply(l)),this}pop(){return this.stack.pop(),this}add(e,t,n,s,r,a,o,l,c,h=0,u=0,d=0){let p=this.parts[e]??={p:[],n:[],c:[]},g=b2.compose(S2.set(s,r,a),T2.setFromEuler(A2.set(u,h,d,"YXZ")),w2.set(o,l,c)).premultiply(this.top),m=C2[this.swap[t]??t],f=M2.getNormalMatrix(g),x=m.attributes.position.array,_=m.attributes.normal.array,y=E2,{r:v,g:E,b:S}=R2(n),{p:b,n:M,c:T}=p;for(let C=0;C<x.length;C+=3)y.set(x[C],x[C+1],x[C+2]).applyMatrix4(g),b.push(y.x,y.y,y.z),y.set(_[C],_[C+1],_[C+2]).applyMatrix3(f).normalize(),M.push(y.x,y.y,y.z),T.push(v,E,S);return this}box(e,t,n,s,r,a,o,l,c,h,u){return this.add(e,"box",t,n,s,r,a,o,l,c,h,u)}bar(e,t,n,s,r,a="cyl6"){let o=new V(...n),l=new V(...s).sub(o),c=l.length(),h=new gn().setFromQuaternion(new Wt().setFromUnitVectors(new V(0,1,0),l.normalize()),"YXZ");return this.add(e,a,t,...n,r*2,c,r*2,h.y,h.x,h.z)}geometry(e){let t=this.parts[e];if(!t)return null;let n=new Tt;return n.setAttribute("position",new ht(t.p,3)),n.setAttribute("normal",new ht(t.n,3)),n.setAttribute("color",new ht(t.c,3)),n}};function Ft(i){let e=i>>>0,t=()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+t()*(s-n),t.pick=n=>n[Math.floor(t()*n.length)],t}var Hs=Um(),Vr={};function Vm(i,{color:e="",rough:t="",emit:n=""}){return i.onBeforeCompile=s=>{s.uniforms.tN3={value:Hs},Object.assign(s.uniforms,Vr),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+kc+bs).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Fm(i.isMeshStandardMaterial))},i.customProgramCacheKey=()=>e+t+n,i}var In=(i,e)=>Vm(new Bi({vertexColors:!0,...i}),e),Gm=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,zm=i=>Gm+`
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
  }`,km=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,Hm="roughnessFactor*=.55+.6*fbm(vWP*1.3);",$3={wall:In({roughness:.92},{color:Gm}),facade:In({roughness:.9},{color:zm(.15),emit:"totalEmissiveRadiance+=fEm;"}),facadeDark:In({roughness:.9},{color:zm(0),emit:"totalEmissiveRadiance+=fEm;"}),ground:In({roughness:.62},{color:"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));",rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));"}),metal:In({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:Hm}),soft:In({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:Hm}),leaf:In({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"}),tower:In({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"}),cloth:In({roughness:.7,side:At},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"}),glass:In({roughness:.12,metalness:.3},{}),flesh:In({roughness:.38},{color:"float n=fbm(vWP*1.6);diffuseColor.rgb*=mix(.35,1.45,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.03,.03),smoothstep(.55,.7,fbm(vWP*2.7+9.))*.6);"}),water:In({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)));"}),uMetal:In({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:km(".26")}),uSoft:In({roughness:.75},{color:"diffuseColor.rgb*=mix(.7,1.15,fbm(vWP*3.));",emit:km(".13")}),horde:Vm(new cs({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"}),glow:new sn({vertexColors:!0,color:new ge(1.7,1.7,1.7)}),ring:new sn({vertexColors:!0,color:new ge(.9,.9,.9)}),eyes:new sn({color:new ge(3,3,3)})};var K3=Ft(42),P2=i=>{let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=Ft(i);for(let s=0;s<46;s++){let r=n()*6.28,a=Math.pow(n(),.7)*34,o=64+Math.cos(r)*a,l=64+Math.sin(r)*a,c=n.range(9,27),h=t.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,"rgba(255,255,255,.16)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(0,0,128,128)}return new Fi(e)},J3=[1,2,3,4].map(P2),j3=["#fff0c0","#ffc05a","#ff7a22","#c23a10"].map(i=>new ge(i).multiplyScalar(1.6));var Wm={orange:"#ff7a1a",cyan:"#19c3e6",lime:"#a6e22e",pink:"#ff4f9a"},Gr={A:{name:"\u96E8\u591C\u5199\u5B9E",outer:!0,team:Wm,pal:{walls:["#8d8375","#7a5546","#6f7674","#8a7a62","#5f666b","#75695f"],trim:"#a39a8b",shutter:"#3f5650",roof:"#4b4a49",concrete:"#77756f",asphalt:"#2c2e31",patch:"#1f2124",lane:"#b9b4a4",side:"#5d5d5b",curb:"#7c7a74",paving:"#6a655e",joint:"#3b3936",glass:"#10161c",lit:["#ffb765","#ffd092","#ff9a4a"],neon:["#ff5a3c","#39d5ff","#ffcf6b"],sign:["#ff5a3c","#ff5a3c","#ffd9a8","#ff5a3c","#ff5a3c"],lamp:"#ffb060",litRate:.13,metal:"#6d7274",dark:"#1d1f21",tank:"#5a4a3c",solar:"#1a2740",rust:"#6b3a22",awning:["#7d2f28","#2f5a5c","#8a6a2c"],white:"#b8b2a6",tyre:"#141416",tail:"#7a1510",cars:["#7b2a22","#8b8c8a","#2d4a5c","#a08a4c","#3b3d3f"],bus:"#a8792c",wood:"#5a4431",trunk:"#3a2d22",leaf:["#2f3d27","#3a4a2c","#28351f"],sand:["#8d7f63","#7c7058","#978a70"],crate:"#6d5a3a",barrier:["#8b8982","#b5562a"],rubble:["#8d8375","#6f6a62","#7a5546","#55524d"],water:"#1b2a30",vehicle:"#6b705f",vehicleDark:"#26292a",head:"#fff2d8",sensor:"#7dffb0",uniform:"#59604f",uniformDark:"#3a3f37",skinHuman:"#a87f63",skinDead:["#8f9a86","#a3a392","#7d8a7c","#98907f"],hair:"#5a5450",shirts:["#6b3d38","#48586a","#8b8574","#4b5a45","#7a6a4a","#38383e","#9a9488","#5d4660"],trousers:["#2b3140","#3a352f","#24262a","#4b463c"],eyes:"#ffd27a",boss:["#6d4a48","#7c5650","#5a3f42"],bossDark:"#1c1012",bone:"#b9ab8e",sac:"#ffb03a"}},B:{name:"\u684C\u9762\u6C99\u76D8",outer:!1,team:Wm,pal:{walls:["#ead9b5","#d98a66","#a9c0a4","#efc77e","#8fb3bd","#e3b2a0"],trim:"#f6efdf",shutter:"#3f8a80",roof:"#b9a48a",concrete:"#c9c0b0",asphalt:"#6b6a6c",patch:"#5e5d60",lane:"#f3e6b8",side:"#cfc3ae",curb:"#e6dcc9",paving:"#dcc6a0",joint:"#bda680",glass:"#4f7f93",lit:["#ffdf8f","#ffe9b0"],neon:["#e8503a","#2f9fb8","#f2b632"],sign:["#e8503a","#fff3da","#e8503a","#fff3da","#e8503a"],lamp:"#fff1c4",litRate:.05,metal:"#b7bdbd",dark:"#3d3a3b",tank:"#c0683c",solar:"#34507a",rust:"#a4552d",awning:["#d9432f","#2d8f8a","#e8a22c"],white:"#fbf6ea",tyre:"#38363a",tail:"#d23a2a",cars:["#d2412f","#f1ead9","#3c8fb0","#f0b93a","#6da86a"],bus:"#f2b22e",wood:"#a87646",trunk:"#8a5f3b",leaf:["#7fa64a","#94b956","#6a9440"],sand:["#dcc592","#cdb582","#e6d2a4"],crate:"#c79a58",barrier:["#ece6d8","#e8643a"],rubble:["#ead9b5","#c9c0b0","#d98a66","#b9a48a"],water:"#5fb7c4",vehicle:"#8a9a6a",vehicleDark:"#4a5040",head:"#fff6d6",sensor:"#7dffb0",uniform:"#7f8f5c",uniformDark:"#5d6b45",skinHuman:"#e0a883",skinDead:["#a3b795","#b5c3a3","#93a988","#c0c6a8"],hair:"#7a6f66",shirts:["#c4554a","#5a7fa6","#e3d6b8","#7a9a62","#d9a24a","#5a5762","#b98aa8","#6fa8a4"],trousers:["#4a5a7a","#6a5a48","#4a484e","#8a7a5c"],eyes:"#fff7d0",boss:["#a65a5c","#b96d68","#8f4c55"],bossDark:"#4a2028",bone:"#f3e4bd",sac:"#ffc23c"}},C:{name:"\u58A8\u7EBF\u6F2B\u753B",outer:!0,team:{orange:"#ff8a00",cyan:"#00c2e0",lime:"#b4e600",pink:"#ff3f8e"},pal:{walls:["#efe0c2","#d9694a","#6fa39c","#e9b44c","#3f6f78","#c9b79a"],trim:"#fbf1da",shutter:"#2f5a5c",roof:"#d6c4a0",concrete:"#d8cab0",asphalt:"#b7a78c",patch:"#a59579",lane:"#fff6df",side:"#e2d3b4",curb:"#fbf1da",paving:"#e9d9b8",joint:"#b9a582",glass:"#22304a",lit:["#ffd34d","#ffd34d"],neon:["#ff3b2f","#ffd34d","#ff3b2f"],sign:["#ff3b2f","#fff6df","#ff3b2f","#fff6df","#ff3b2f"],lamp:"#ffd34d",litRate:.1,metal:"#cfd2c4",dark:"#232338",tank:"#d9694a",solar:"#2c3f66",rust:"#d9694a",awning:["#ff3b2f","#2f7f86","#e9b44c"],white:"#fff6df",tyre:"#1b1b2c",tail:"#ff3b2f",cars:["#ff5a3c","#fff6df","#3f8f9c","#e9b44c","#8a8a9c"],bus:"#ffc233",wood:"#b07a4a",trunk:"#6a4632",leaf:["#5f8a5a","#76a066","#4a7450"],sand:["#e9d9a8","#dcc88f","#f3e6bd"],crate:"#d29a4a",barrier:["#fff6df","#ff5a3c"],rubble:["#efe0c2","#d8cab0","#d9694a","#c9b79a"],water:"#5fb3b8",vehicle:"#7f9a78",vehicleDark:"#2b3344",head:"#fff6df",sensor:"#00ffc8",uniform:"#8aa57c",uniformDark:"#4c6656",skinHuman:"#f0b48c",skinDead:["#c6e3a8","#d3e8b4","#b4d79a"],hair:"#4a4a66",shirts:["#8f7fc0","#6f8fc4","#b86f9a","#7f86b8","#c98a7a","#6c6a9c","#8fb0c4"],trousers:["#4a4a78","#565690","#3f4a70"],eyes:"#fffbe0",boss:["#a8325a","#c03f62","#8a2a52"],bossDark:"#2a0f26",bone:"#fff0c4",sac:"#ffd000"}}};var I2=i=>{try{return localStorage.getItem(i)}catch{return null}},Ye=(()=>{if(typeof document>"u"||!document.getElementById("start"))return!1;let i=new URLSearchParams(location.search).get("time");return(i==="day"||i==="night"?i:I2("ls.time"))==="day"})(),Vn=new V(-.7,.574,.424).normalize(),nE=[-Vn.x/Vn.y,-Vn.z/Vn.y],Dn={bg:"#a99474",haze:"#a99474",sky:"#a4b6da",soil:"#94775a",hemi:1.42,sun:"#ffdcb0",sunK:5.3,ex:.9,fogK:.0015,sat:.9,won:{haze:"#dcb67c",sun:"#ffc582",sunK:6.6,ex:1,fogK:.001,sat:1.06},lost:{haze:"#85694a",sunK:1,hemi:.95,ex:.97,fogK:.0028}},ot={...Gr.A.pal,walls:["#d3bf9c","#c2a072","#b98a55","#a8694a","#cbb89a","#bf9c7c"],plaster:["#d9cdb6","#cbb48e","#bd9a68","#a8694a","#c7a58b","#d6c8ac","#9fa08c","#b4845c","#b9836a","#cfc0a2"],trim:"#cbbb9d",roof:"#b7a381",roofs:["#b5a384","#c6b698","#9c9284","#a87f5f","#8c867d","#b89a72","#a5967f","#7f766c"],concrete:"#a39782",shutter:"#2f7268",asphalt:"#6f675d",lane:"#efe6cf",side:"#b7a585",curb:"#c9bb9e",paving:"#c0ab88",metal:"#9a9b92",dark:"#3a352f",tank:"#46606c",tanks:["#d9d2c0","#2b2d2d","#3f6679","#c9c0aa","#8a4b33"],solar:"#22314a",rust:"#7a4426",neon:["#a8402c","#2f6f78","#c08a34"],sign:["#a8402c"],lamp:"#cfc6b0",awning:["#b23b2c","#2f648c","#3f7a4c"],white:"#e8dec8",cars:["#d6cbb4","#8e3527","#4d7078","#b08a45","#77766c","#c9bda4"],trunk:"#7d6244",leaf:["#4f6b34","#5d773a","#456030"],wood:"#8a6840",crate:"#a27a48",sand:["#c0a677","#b39a6d","#cbb287"],barrier:["#b8ab94","#b5562a"],water:"#7f9d90",cloth:["#b23b2c","#2f648c","#c9963a","#e8dec8","#3f7a4c","#8d4f6a","#d08a5a"]};var Xu=(i,e,t)=>{let n=new rn(new Uint8Array([i,e,t,255]),1,1);return n.needsUpdate=!0,n},_n={tDust:{value:Xu(0,0,0)},tGround:{value:Xu(0,0,0)},tStain:{value:Xu(0,0,0)},tSh:{value:null},uShM:{value:new qe},uShK:{value:0},uHaze:{value:new ge(Dn.haze)},uPall:{value:new ge(.128,.081,.044)},uDBox:{value:new _t(-264,-264,1/528,1/528)}},Yu=800,uo=`uniform vec4 uBeam;uniform vec2 uBeamK,uTw;
float ray(vec2 d,vec2 q){float al=dot(d,q);if(al<=0.)return 0.;float ac=(q.x*d.y-q.y*d.x)/(4.+al*.155);return exp(-2.2*ac*ac)*smoothstep(8.,46.,al)*(1.-smoothstep(150.,262.,al));}
float beamAt(vec2 p){vec2 q=p-uTw;return uBeamK.x*ray(uBeam.xy,q)+uBeamK.y*ray(uBeam.zw,q);}`,qm=`${uo}
uniform sampler2D tDyn,tDynD,tDust;uniform vec4 uDB,uDBox;uniform float uClk,uShK;uniform mat4 uShM;uniform sampler2DShadow tSh;uniform vec3 uHaze,uPall;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,Xm=`
  vec2 dzW=texture(tN3,vec3(vWP.xz*.0047+uClk*vec2(.0016,-.001),uClk*.003)).rg-.5;
  float dz=texture(tDust,(vWP.xz+dzW*vec2(34.,22.)-uDBox.xy)*uDBox.zw).r,dh=dz*exp(-max(vWP.y-16.,0.)*.045); // dh: tall things (the lighthouse) rise out of it into the sun
`,Ym="diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.55,.15)))*vec3(1.05,.9,.72),dh*.72);",Zm=i=>`{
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
  }}`,$m=i=>`{
  float b=texture(tN3,vec3(vWP.xz*.0031+uClk*vec2(.0042,-.0026),uClk*.004)).r;
  float k=dz*${[".66",".40",".27"][+i]}*(.45+.95*smoothstep(.36,.62,b))*exp(-max(vWP.y-3.,0.)*.018);
  outgoingLight=mix(outgoingLight,uPall*(.55+.95*b),min(k,.86));
  outgoingLight=mix(outgoingLight,uHaze,smoothstep(14.,190.,outside(vWP.xz))*.86);}`,D2=`vec3 tl(vec2 p,float s,float o){return vec3(p.x*s,dot(p,vec2(.371,.233))*s+o,p.y*s);}
`,L2=`{vec4 bl=texture(tStain,(P-uDBox.xy)*uDBox.zw);if(bl.r+bl.a>.012){float q=fbm(tl(P,1.9,3.)),e=fbm(tl(P,.52,9.)),pool=smoothstep(.36,.60,bl.a+(q-.5)*.62),old=smoothstep(.06,.62,bl.r+(e-.5)*.55)*(.42+.58*smoothstep(.36,.60,q))*smoothstep(.02,.10,bl.r);
  vec3 dry=mix(vec3(.150,.052,.032),vec3(.105,.026,.017),pool),wet=vec3(.135,.012,.010);diffuseColor.rgb=mix(diffuseColor.rgb,mix(dry,wet,bl.g*pool)*(.65+.7*q),max(pool*.90,old*.76));}}`,N2=`vec2 P=vWP.xz;float n=fbm(tl(P,.5,0.)),m=fbm(tl(P,.085,7.)),big=vn(tl(P,.021,3.)),fine=vn(tl(P,5.5,1.));vec4 gm=texture(tGround,P/${Yu.toFixed(1)}+.5);float ao=smoothstep(.02,.55,gm.r);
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
  diffuseColor.rgb*=1.-.52*ao;${L2}`,Km=`float side=step(.5,1.-abs(normalize(vWN).y));float n=fbm(vWP*.83),m=fbm(vWP*.17+3.);
  if(side>.5){
    float st=fbm(vec3(vWP.x*2.3,vWP.y*.13,vWP.z*2.3));diffuseColor.rgb*=mix(.80,1.14,n)*mix(.86,1.12,m)*(smoothstep(.22,.55,st)*.30+.72);
    float ft=1.-smoothstep(0.,2.6,vWP.y+(n-.5)*2.4);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.60,.50,.40),ft*.8);
    float pf=fbm(vWP*.41+11.)+.05*fbm(vWP*2.7);float pl=smoothstep(.695,.705,pf),rim=smoothstep(.675,.695,pf)*(1.-pl);
    vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.4,vWP.y*5.5);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);float br=step(bf.x,.45)*step(bf.y,.40);
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.25*rim),vec3(.30,.185,.120)*(.65+.6*h31(vec3(floor(bu),1.)))*(.55+.45*br),pl);
  }`,U2=Km+`else{
    vec2 P=vWP.xz;float a=fbm(tl(P,.36,2.)),b=fbm(tl(P,.11,9.)),c=vn(tl(P,3.6,4.));
    diffuseColor.rgb*=mix(.66,1.20,a)*(.86+.24*c);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.34,.23),smoothstep(.50,.66,b)*.45);
    vec2 g=P/2.45,cc=floor(g),ff=abs(fract(g)-.5),w=fwidth(g);diffuseColor.rgb*=.90+.17*h31(vec3(cc,7.));diffuseColor.rgb*=1.-.30*max(smoothstep(.478-w.x,.49,ff.x),smoothstep(.478-w.y,.49,ff.y))*smoothstep(.36,.6,a)*(1.-smoothstep(.12,.4,max(w.x,w.y)));
    diffuseColor.rgb*=1.-.42*smoothstep(.56,.70,fbm(tl(P,.27,41.)));
  }`,F2=Km+`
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
  }`,O2="float up=smoothstep(.35,.9,normalize(vWN).y);",Jm={wall:{color:U2},facade:{color:F2},ground:{color:N2},metal:{color:O2+"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.72,1.18,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.085,.035),smoothstep(.60,.72,fbm(vWP*2.6+4.))*.65);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.35,.22),up*smoothstep(.40,.66,fbm(vWP*.7+9.))*.42);",rough:"roughnessFactor*=.8+.5*fbm(vWP*1.3);"},soft:{color:"diffuseColor.rgb*=mix(.70,1.22,fbm(vWP*3.));"},leaf:{color:"diffuseColor.rgb*=mix(.55,1.35,fbm(vWP*2.4));"},tower:{color:"diffuseColor.rgb*=mix(.80,1.08,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));float tp=smoothstep(.61,.63,fbm(vWP*.8+4.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.43,.38,.31),tp*.6);"},cloth:{color:"float cn=fbm(vWP*2.1);diffuseColor.rgb*=mix(.74,1.16,cn);if(dz>.3&&fbm(vWP*1.25+4.)>.86-dz*.34)discard;"},glass:{},water:{color:"diffuseColor.rgb*=.7+.6*fbm(vWP*vec3(.35,1.,1.1)+vec3(uClk*.05,0.,uClk*.02));"},uMetal:{color:"diffuseColor.rgb*=mix(.8,1.12,fbm(vWP*2.2));"},horde:{color:"diffuseColor.rgb*=mix(.62,1.2,fbm(vWP*4.))*mix(.42,1.,smoothstep(0.,1.4,vWP.y));"},glow:{emit:"totalEmissiveRadiance+=diffuseColor.rgb*(vWP.y>30.?1.2:.05);"}},jm=`
uniform sampler2D tGround,tStain;
`+D2;var Wi=Ye?{time:"day",sprayColor:[.56,.44,.29],dustColor:[.56,.44,.29],smokeColor:[.13,.11,.095]}:{time:"night",sprayColor:[.3,.36,.44],dustColor:[.1,.085,.07],smokeColor:[.03,.034,.042]},fo=(i,e,t)=>{let n=new rn(new Uint8Array([i,e,t,255]),1,1);return n.needsUpdate=!0,n},qr=64;var $u=27,mo=37,t0=38,Ku=39,n0=new Uint8Array(qr*4).fill(127),Ju=new rn(n0,qr,1);Ju.needsUpdate=!0;var pt={uClk:{value:0},tCirc:{value:Ju},tLamp:{value:fo(127,127,0)},uLB:{value:new _t(0,0,1,1)},uDay:{value:0},uBeam:{value:new _t(0,1,0,-1)},uBeamK:{value:new We(0,0)},uTw:{value:new We(2,0)},tDyn:{value:fo(0,0,0)},tDynD:{value:fo(0,0,0)},uDB:{value:new _t(0,0,1,1)},uXr:{value:new _t(0,0,50,0)},tWalk:{value:fo(0,0,0)},tBlood:{value:fo(0,0,0)}},B2=`${uo}
uniform sampler2D tLamp,tDyn,tDynD,tBlood;uniform vec4 uLB,uDB;uniform float uDay,uClk;
float outside(vec2 p){return max(max(abs(p.x)-206.,-206.-p.y),p.y-146.);}`,z2=(i,e)=>`{
  vec3 wn=normalize(vWN);vec2 pw=texture(tLamp,(vWP.xz-uLB.xy)*uLB.zw).rg*2.;float amb=mix(mix(${e?".34,1.":".62,1.55"},min(pw.g,1.)),1.,uDay);
  amb*=1.-.68*smoothstep(0.,45.,outside(vWP.xz))*(1.-uDay);
  reflectedLight.directDiffuse*=amb;reflectedLight.indirectDiffuse*=amb;reflectedLight.directSpecular*=amb;
  vec3 eye=normalize(cameraPosition-vWP);
  vec3 vq=(vWP+wn*.4-vec3(${qt.min.map(t=>t.toFixed(1)).join()}))/vec3(${qt.size.map(t=>t.toFixed(1)).join()});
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
  }}`,ju=`
uniform vec4 uXr;uniform sampler2D tWalk;`,Zu=(i="1.6",e="uXr.z")=>`if(uXr.w>0.&&vWP.y>${i}){vec3 xr=vWP-cameraPosition;vec2 xg=vWP.xz+xr.xz*((.8-vWP.y)/xr.y);float xm=distance(vWP.xz,uTw)<11.?15.:${e},xk=texture2D(tWalk,xg/640.+.5).r*(1.-smoothstep(xm*.72,xm,distance(xg,uXr.xy)))*uXr.w;
  float xn=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));if(xk>.46+xn*.03)discard;}`,Qu={true:Zu(),high:Zu("9."),near:Zu("1.6","12.")};function i0(i){let e=new ai(1,1,1).translate(.5,.5,.5),t=new an;t.index=e.index,t.setAttribute("position",e.attributes.position),t.instanceCount=i.length,t.setAttribute("at",new xn(new Float32Array(i.flatMap(s=>[s.x0,s.z0,s.x1-s.x0,s.z1-s.z0])),4)),t.setAttribute("high",new xn(new Float32Array(i.map(s=>s.h)),1));let n=new dt(t,new ut({transparent:!0,depthWrite:!1,uniforms:{uXr:pt.uXr,tWalk:pt.tWalk},vertexShader:"attribute vec4 at;attribute float high;varying vec3 vWP;void main(){vWP=vec3(at.x+position.x*at.z,position.y*high,at.y+position.z*at.w);gl_Position=projectionMatrix*viewMatrix*vec4(vWP,1.);}",fragmentShader:`varying vec3 vWP;uniform vec4 uXr;uniform sampler2D tWalk;void main(){if(uXr.w<=0.||vWP.y<1.6)discard;vec3 xr=vWP-cameraPosition;vec2 xg=vWP.xz+xr.xz*((.8-vWP.y)/xr.y);float xk=texture2D(tWalk,xg/640.+.5).r*(1.-smoothstep(uXr.z*.72,uXr.z,distance(xg,uXr.xy)))*uXr.w;
      float a=smoothstep(.45,.51,xk)*mix(${Ye?".34,.14":".46,.20"},smoothstep(.55,1.,xk));if(a<.01)discard;gl_FragColor=vec4(${Ye?"vec3(.075,.056,.040)":"vec3(.0045,.0075,.013)"},a);}`}));return n.frustumCulled=!1,n.layers.set(1),n.renderOrder=2,n.name="ghosts",n}var Vc=`
attribute float aZ;uniform sampler2D tCirc;varying float vPow;`,Gc=`
vPow=texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.;`;function ef(i,{color:e="",rough:t="",emit:n=""},{xray:s=!1,power:r=!1,dusk:a=!0,thin:o=!1}={}){return Ye?H2(i,{color:e,rough:t,emit:n},{xray:s,thin:o}):(i.onBeforeCompile=l=>{l.uniforms.tN3={value:Hs},Object.assign(l.uniforms,Vr,pt),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?Vc:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`+(r?Gc:"")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+(r?"varying float vPow;":"")+kc+B2+bs+(s?ju:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?Qu[s]:"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+n).replace("#include <opaque_fragment>",(a?`outgoingLight=mix(outgoingLight,vec3(.0035,.0062,.011),smoothstep(35.,165.,outside(vWP.xz))*.96*(1.-uDay));
`:"")+"#include <opaque_fragment>").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+z2(i.isMeshStandardMaterial,!a))},i.customProgramCacheKey=()=>"game"+e+t+n+s+r+a,i)}var k2=/tGround|tl\(/;function H2(i,{color:e,rough:t,emit:n},{xray:s,thin:r}){return i.onBeforeCompile=a=>{a.uniforms.tN3={value:Hs},Object.assign(a.uniforms,pt,_n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying vec3 vWN;`+qm+bs+(k2.test(e)?jm:"")+(s?ju:"")).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+(s?Qu[s]:"")+Xm).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <color_fragment>",`#include <color_fragment>
`+e).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+Ym+n).replace("#include <opaque_fragment>",$m(r)+`
#include <opaque_fragment>`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Zm(r===2?"1.45":"1."))},i.customProgramCacheKey=()=>"day"+e+t+n+s+r,i}var po={xray:!0},Hc={xray:"high"},Gt=(i,e,t)=>ef(new Bi({vertexColors:!0,...i}),e,t),s0=`float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`,V2=i=>s0+`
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
  }`,G2=i=>`totalEmissiveRadiance+=diffuseColor.rgb*${i}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${i};`,Qm="roughnessFactor*=.55+.6*fbm(vWP*1.3);",W2=(i,e)=>{let t=new sn({vertexColors:!0});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,pt),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`+Vc).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`+Gc),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;varying float vPow;uniform vec2 uTw;`+ju).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+Qu.high).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=max(vPow*${i.toFixed(2)},.03);`)},t.customProgramCacheKey=()=>"gameglow"+i,t},q2="vec4 bl=texture(tBlood,(vWP.xz-uLB.xy)*uLB.zw);float bk=0.;",X2=`if(bl.r+bl.a>.012){vec2 bp=vWP.xz;float q=fbm(vec3(bp.x*1.9,dot(bp,vec2(.70,.44))+3.,bp.y*1.9))*.62+fbm(vec3(bp.x*6.1,dot(bp,vec2(2.26,1.42)),bp.y*6.1))*.38,e=fbm(vec3(bp.x*.52,dot(bp,vec2(.19,.12))+9.,bp.y*.52));
  float s=bl.a+(q-.5)*1.05,pool=smoothstep(.30,.62,s),deep=smoothstep(.52,1.02,s),old=smoothstep(.04,.62,bl.r+(e-.5)*.55)*(.30+.70*smoothstep(.36,.62,q))*smoothstep(.02,.10,bl.r);
  vec3 film=diffuseColor.rgb*vec3(.52,.058,.052)+vec3(.010,.0,.0);bk=max(pool,old*.82);diffuseColor.rgb=mix(diffuseColor.rgb,mix(film,vec3(.050,.0032,.0036),max(deep*.92,old*.45)),bk);}`,Y2=()=>({wall:Gt({roughness:.92},{color:s0},po),facade:Gt({roughness:.9},{color:V2(.15),emit:"totalEmissiveRadiance+=fEm*vPow;"},{xray:!0,power:!0}),ground:Gt({roughness:.62},{color:q2+"float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));"+X2,rough:"roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));roughnessFactor=mix(roughnessFactor,mix(.42,.20,bl.g),bk);"}),metal:Gt({roughness:.42,metalness:.35},{color:"float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);",rough:Qm},Hc),soft:Gt({roughness:.75},{color:"diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));",rough:Qm}),leaf:Gt({roughness:.6,flatShading:!0},{color:"diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));"},{xray:"near"}),tower:Gt({roughness:.8},{color:"diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));",emit:"totalEmissiveRadiance+=vPow*diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));"},{xray:!0,power:!0}),cloth:Gt({roughness:.7,side:At},{color:"diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));"},po),glass:Gt({roughness:.12,metalness:.3},{}),water:Gt({roughness:.16,metalness:.2},{color:"diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4)+vec3(uClk*.12,0.,uClk*.05));",rough:"roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)+vec3(0.,uClk*.5,uClk*.16)));"}),uMetal:Gt({roughness:.42,metalness:.2},{color:"diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));",emit:G2(".26")}),horde:ef(new cs({vertexColors:!0}),{color:"diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));"},{dusk:!1}),glow:W2(1.7),eyes:new sn({color:new ge(3,3,3)})}),e0={side:At},Gn=Jm,Z2=()=>({wall:Gt({roughness:.95},Gn.wall,po),facade:Gt({roughness:.92},Gn.facade,po),ground:Gt({roughness:.97},Gn.ground),metal:Gt({roughness:.6,metalness:.15},Gn.metal,Hc),soft:Gt({roughness:.88},Gn.soft),leaf:Gt({roughness:.75,...e0},Gn.leaf,{xray:"near"}),tower:Gt({roughness:.85},Gn.tower,po),cloth:Gt({roughness:.85,...e0},Gn.cloth,Hc),glass:Gt({roughness:.18,metalness:.3},Gn.glass),water:Gt({roughness:.3,metalness:.1},Gn.water),uMetal:Gt({roughness:.55,metalness:.1},Gn.uMetal,{thin:2}),horde:ef(new cs({vertexColors:!0}),Gn.horde,{thin:1}),glow:Gt({roughness:.6},Gn.glow,Hc),eyes:new sn({color:"#000000"})}),yn=Ye?Z2():Y2();function r0(i,e){let t=qt.cell,[n,s,r]=qt.size.map(R=>Math.round(R/t)),[a,o,l]=qt.min,c=new Uint16Array(n*s*r*4),h=new Uint8Array(n*s*r*4),u=new Float32Array(n*s*r*7),d=Mr.toHalfFloat,p=(R,O,P)=>{let U=Math.min(1,Math.max(0,(P-R)/(O-R)));return U*U*(3-2*U)},g=(R,O)=>Math.max(0,Math.floor((R-O)/t)),m=(R,O,P)=>Math.min(P-1,Math.floor((R-O)/t)),f=4,x=new Uint8Array(n*r*f).fill(255),_=new Float32Array(n*r*f),y=new ge,v=new V;for(let R of i){y.set(R.c);let O=y.r*R.k,P=y.g*R.k,U=y.b*R.k,G=!!R.to,W=Math.cos(R.ang??0),se=Math.cos((R.ang??0)*(1-(R.pen??0)));G&&v.set(...R.to).sub(new V(...R.p)).normalize();let D=Math.min(R.r,Math.sqrt(R.k/.02));for(let F=g(R.p[2]-D,l);F<=m(R.p[2]+D,l,r);F++)for(let H=g(R.p[0]-D,a);H<=m(R.p[0]+D,a,n);H++){let Q=0;for(let ce=g(R.p[1]-D,o);ce<=m(R.p[1]+D,o,s);ce++){let B=R.p[0]-(a+(H+.5)*t),re=R.p[1]-(o+(ce+.5)*t),k=R.p[2]-(l+(F+.5)*t),te=B*B+re*re+k*k;if(te>D*D)continue;let ee=Math.sqrt(te)||1,pe=Math.pow(1-Math.pow(ee/R.r,4),2)/Math.max(te,2)-.02/R.k;if(G&&(pe*=p(W,se,-(B*v.x+re*v.y+k*v.z)/ee)),pe<=0)continue;let we=(F*s*n+ce*n+H)*7,Me=pe*R.k;u[we]+=O*pe,u[we+1]+=P*pe,u[we+2]+=U*pe,u[we+3]+=B/ee*Me,u[we+4]+=re/ee*Me,u[we+5]+=k/ee*Me,u[we+6]+=Me,ce<3&&(Q+=Me)}if(Q>0){let ce=(F*n+H)*f,B=-1,re=0;for(let k=0;k<f;k++){if(x[ce+k]===R.circ||x[ce+k]===255){B=k;break}_[ce+k]<_[ce+re]&&(re=k)}if(B<0){if(_[ce+re]>Q)continue;B=re,_[ce+B]=0}x[ce+B]=R.circ,_[ce+B]+=Q}}}for(let R=0,O=0;R<c.length;R+=4,O+=7){let P=u[O+6]||1;for(let U=0;U<3;U++)c[R+U]=d(u[O+U]),h[R+U]=127.5+127.5*u[O+3+U]/P;c[R+3]=d(1)}let E=(R,O)=>{let P=new ls(R,n,s,r);return P.type=O,P.format=Tn,P.minFilter=P.magFilter=Pt,P.needsUpdate=!0,P};Object.assign(Vr,{tVC:{value:E(c,Ut)},tVD:{value:E(h,hn)}});let S=new Uint8Array(n*r*5),b=[[0,0],[3,0],[-3,0],[0,3],[0,-3]];for(let R=0;R<r;R++)for(let O=0;O<n;O++)b.forEach(([P,U],G)=>{S[(R*n+O)*5+G]=e(a+(O+.5)*t+P,l+(R+.5)*t+U)});let M=new Uint8Array(n*r*4),T=new rn(M,n,r);T.minFilter=T.magFilter=Pt,pt.tLamp.value=T,pt.uLB.value.set(a,l,1/qt.size[0],1/qt.size[2]);let C=new Float32Array(qr).fill(1);C[Ku]=0;let I=!0;return{power:C,set(R,O){Math.abs(C[R]-O)>.004&&(C[R]=O,I=!0)},flush(){if(I){I=!1;for(let R=0;R<qr;R++)n0[R*4]=Math.min(255,C[R]*127.5);Ju.needsUpdate=!0;for(let R=0,O=n*r;R<O;R++){let P=0,U=0;for(let W=R*f,se=W+f;W<se&&x[W]!==255;W++)P+=_[W],U+=_[W]*C[x[W]];let G=0;for(let W=R*5,se=W+5;W<se;W++){let D=S[W];G+=D===255?.7:C[D]<1?C[D]:1}M[R*4]=P>0?Math.min(255,U/P*127.5):127,M[R*4+1]=G*25.5}T.needsUpdate=!0}}}}var Wr=(i,e,t,n)=>i.setAttribute(e,new xn(new Float32Array(t),n));function a0(i){let e=new Rn(.12,5,7.3,24,1,!0).translate(0,-3.65,0),t=new an;t.index=e.index,t.setAttribute("position",e.attributes.position),t.setAttribute("normal",e.attributes.normal),Wr(t,"ip",i.flatMap(s=>s.p),3),Wr(t,"aZ",i.map(s=>s.circ),1),t.instanceCount=i.length;let n=new dt(t,new ut({transparent:!0,depthWrite:!1,blending:Cn,side:At,uniforms:{tCirc:pt.tCirc,c:{value:new ge("#ff9d45").multiplyScalar(.13)}},vertexShader:"attribute vec3 ip;varying float t;varying vec3 n,v;"+Vc+"void main(){"+Gc+"t=-position.y/7.3;vec4 q=viewMatrix*vec4(position+ip,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*q;}",fragmentShader:"varying float t,vPow;varying vec3 n,v;uniform vec3 c;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*vPow*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.3)*smoothstep(0.,.03,t),1.);}"}));return n.frustumCulled=!1,n.layers.set(1),n}function o0(i){let e=new an;e.setAttribute("position",new ht([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),e.setIndex([0,2,1,0,3,2]),Wr(e,"ip",i.flatMap(n=>n.p),3),Wr(e,"ic",i.flatMap(n=>new ge(n.c).multiplyScalar(n.k).toArray()),3),Wr(e,"is",i.flatMap(n=>[n.w,n.l]),2),Wr(e,"aZ",i.map(n=>n.circ),1),e.instanceCount=i.length;let t=new dt(e,new ut({transparent:!0,depthWrite:!1,side:At,blending:Cn,uniforms:{tN3:{value:Hs},tCirc:pt.tCirc,uT:pt.uClk},vertexShader:"attribute vec3 ip,ic;attribute vec2 is;varying vec2 q;varying vec3 c,w;"+Vc+"void main(){"+Gc+"vec2 C=cameraPosition.xz,P=mix(C,ip.xz,cameraPosition.y/(cameraPosition.y+ip.y)),d=normalize(P-C),s=vec2(-d.y,d.x);P+=s*position.x*is.x+d*position.z*is.y;q=position.xz;c=ic*vPow;w=vec3(P.x,.035,P.y);gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec2 q;varying vec3 c,w;uniform float uT;${bs}
      void main(){float pud=1.-smoothstep(.36,.6,fbm(w*vec3(.33,1.,.33)+20.));float wob=(vn(w*4.+vec3(0.,uT*1.4,0.))-.5)*.5;float f=exp(-pow(abs(q.x+wob)*2.2,2.))*pow(max(1.-abs(q.y),0.),1.6);gl_FragColor=vec4(c*f*mix(.25,1.,pud)*(.6+.8*vn(w*6.)),1.);}`}));return t.frustumCulled=!1,t.layers.set(1),t}function l0(i,e,t,n,s,r){i.box("wall",e.roof,0,r,0,n-.3,.1,s-.3);for(let o of[-1,1])i.box("wall",e.trim,0,r,o*(s/2-.15),n+.2,.85,.34),i.box("wall",e.trim,o*(n/2-.15),r,0,.34,.85,s+.2);let a=2+Math.floor(n*s/60);for(let o=0;o<a;o++){let l=t.range(-n/2+1.8,n/2-1.8),c=t.range(-s/2+1.8,s/2-1.8),h=t();if(h<.3){i.add("metal","cyl",t.pick([e.tank,e.metal]),l,r+.7,c,1.9,1.9,1.9),i.add("metal","cone",e.dark,l,r+2.6,c,2.1,.6,2.1);for(let[u,d]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])i.box("metal",e.dark,l+u,r,c+d,.12,.8,.12)}else if(h<.6)i.box("metal",e.metal,l,r+.1,c,1.7,1,1.2,t()*.3),i.add("metal","cyl",e.dark,l,r+1.1,c,.9,.08,.9);else if(h<.75)i.box("wall",e.walls[1],l,r,c,2.8,2.5,2.6),i.box("wall",e.trim,l,r+2.5,c,3.1,.16,2.9),i.box("metal",e.dark,l,r,c+1.32,.9,1.9,.06);else if(h<.88)i.box("metal",e.solar,l,r+.5,c,2.6,.08,1.5,0,.45);else{i.box("metal",e.dark,l,r,c,.08,3.4,.08);for(let u=0;u<4;u++)i.box("metal",e.dark,l,r+1.8+u*.4,c,1.3-u*.2,.04,.04)}}}function Wc(i,e,t,n,s,r,a){i.push(t,0,n,s),i.add("metal","cyl6",e.dark,0,0,0,.5,.5,.5),i.add("metal","cyl6",e.dark,0,0,0,.17,7.2,.17),i.bar("metal",e.dark,[0,7.1,0],[0,7.5,2.1],.07),i.box("metal",e.dark,0,7.42,2.3,.42,.16,1),i.box(r?"glow":"glass",r?e.lamp:e.glass,0,7.34,2.3,.32,.09,.8),i.pop(),r&&a.push([t+Math.sin(s)*2.3,7.3,n+Math.cos(s)*2.3])}function go(i,e,t,n,s,r){i.add("soft","taper",e.trunk,n,0,s,.5*r,2.6*r,.5*r);for(let a=0;a<9;a++){let o=t()*6.28,l=t.range(0,1.2)*r;i.add("leaf","rock",t.pick(e.leaf),n+Math.cos(o)*l,(2.7+t()*1.9)*r,s+Math.sin(o)*l,t.range(1.3,2.1)*r,t.range(1.1,1.6)*r,t.range(1.3,2.1)*r,t()*3)}}var nh={};bg(nh,{SQUAD:()=>Gs,TEAM:()=>qi,anvil:()=>Mb,barricade:()=>Mo,bend:()=>Xs,boss:()=>Ib,brute:()=>Rb,drone:()=>Tb,owl:()=>Ab,rain:()=>Sb,relay:()=>So,respawnMark:()=>wo,spitter:()=>Cb,tickModels:()=>wf,wick:()=>Eb});var $2={role:{name:"\u804C\u8D23\u8272\uFF08\u8C01\u4E5F\u4E0D\u8BB8\u632A\u7528\uFF0C\u89C1 ls-art-style\uFF09",of:{me:["#ff7a1a","\u81EA\u5DF1"],mate:["#19c3e6","\u540C\u5173\u53E3\u7684\u961F\u53CB"],other:["#d9dde0","\u5176\u4ED6\u961F\u53CB"],acid:["#6cff10","\u55B7\u5410\u8005\u7684\u5149\u3002\u5168\u6E38\u620F\u53EA\u6709\u5B83\u662F\u7EFF\u7684"],acidCore:["#78ff12","\u55B7\u5410\u8005\u56CA\u4F53\u91CC\u9762\u7684\u5149"],furnace:["#ff5a14","Boss \u80F8\u53E3\u7684\u7089\u706B"]}},light:{name:"\u706F\u548C\u706B",of:{headlight:["#ffe2b0","\u8F66\u706F\u3001\u63A2\u7167\u706F\u706F\u9762"],lantern:["#ff9836","\u706F\u82AF\u80CC\u4E0A\u7684\u63D0\u706F"],tailRed:["#ff2a16","\u5C3E\u706F"],warnAmber:["#ffa11f","\u8B66\u793A\u706F"],searchlight:["#fff0d0","\u6E38\u96BC\u673A\u8179\u63A2\u7167\u706F"],droneLamp:["#ffe9c8","\u5C0F\u961F\u65E0\u4EBA\u673A\u7684\u7167\u660E\u706F"],navRed:["#ff2414","\u5DE6\u7FFC\u5C16\u822A\u706F"],navWhite:["#eaf2ff","\u53F3\u7FFC\u5C16\u822A\u706F"],flood:["#e4eeff","\u8DEF\u969C\u6CDB\u5149\u706F"],relayLit:["#ff8f24","\u914D\u7535\u7BB1\uFF1A\u4EAE\u7740"],relayOut:["#ff2a14","\u914D\u7535\u7BB1\uFF1A\u65AD\u7535"],markAmber:["#ffc070","\u91CD\u751F\u70B9\u7684\u5149\u5708"],beacon:["#fff2d0","\u706F\u5854\u706F\u5BA4"],mastRed:["#ff3020","\u9AD8\u697C\u9876\u7684\u822A\u7A7A\u969C\u788D\u706F"]}},vehicle:{name:"\u8F66\u4F53\u548C\u88C5\u5907",of:{hullOlive:["#4c5446","\u8F66\u4F53\u4E3B\u8272"],hullOliveDark:["#3c433a","\u8F66\u4F53\u6697\u4E00\u6863\u7684\u9762\u3001\u519B\u670D"],hullDeep:["#262b28","\u8F66\u4F53\u6700\u6697\u5904\u3001\u88E4\u5B50"],gunmetal:["#2b3033","\u67AA\u70AE\u3001\u652F\u67B6"],steel:["#596063","\u88F8\u94A2\u3001\u5C65\u5E26"],pitch:["#0d0f10","\u5B54\u6D1E\u3001\u683C\u6805\u5E95"],rubber:["#121314","\u8F6E\u80CE\u3001\u5C65\u5E26\u80F6\u9762"],canvas:["#5b5342","\u5E06\u5E03\u3001\u80CC\u5305"],glassDark:["#0c1419","\u8F66\u7A97"],humanSkin:["#a07a60","\u58EB\u5175\u7684\u8138"],rotorBlur:["#5c6b78","\u65CB\u7FFC\u865A\u5F71"],helmetPale:["#8a9180","\u6B65\u5175\u5934\u76D4\uFF1A\u6BD4\u519B\u670D\u4EAE\uFF0C\u4ECE\u4E0A\u9762\u5148\u770B\u5230\u5934"],gunPale:["#a8b0b2","\u6B65\u5175\u67AA\u7BA1\uFF1A\u591C\u91CC\u4E5F\u770B\u5F97\u51FA\u4E00\u6761\u7EBF"],gunGrey:["#737b7e","\u6B65\u5175\u67AA\u8EAB"],brass:["#8a6a34","\u5F39\u94FE\u3001\u706B\u7BAD\u5F39\u5934"],medicWhite:["#c3c8c0","\u533B\u7597\u5175\u7684\u767D\u5341\u5B57\uFF08\u4E0D\u7528\u7EA2\u5341\u5B57\uFF09"]}},foe:{name:"\u654C\u4EBA",of:{bruteSkin:["#a19e93","\u5DE8\u6C49\uFF1A\u76AE\u80A4"],bruteCloth:["#2c3038","\u5DE8\u6C49\uFF1A\u7834\u88E4\u5B50"],bruteFist:["#6f5a54","\u5DE8\u6C49\uFF1A\u62F3\u5934"],bruteBack:["#6f6964","\u5DE8\u6C49\uFF1A\u80CC\u810A"],bruteEye:["#ff9a3c","\u5DE8\u6C49\uFF1A\u773C"],bruteTooth:["#b5a88c","\u5DE8\u6C49\uFF1A\u7360\u7259"],maw:["#140b0c","\u5634\u91CC"],spitSkin:["#6e5f62","\u55B7\u5410\u8005\uFF1A\u76AE\u80A4"],spitSac:["#2f3018","\u55B7\u5410\u8005\uFF1A\u56CA\u58C1"],spitClaw:["#3a3032","\u55B7\u5410\u8005\uFF1A\u722A\u548C\u811A"],spitEye:["#ffb45a","\u55B7\u5410\u8005\uFF1A\u773C"],bossHide:["#18171a","Boss\uFF1A\u76AE"],bossHideTop:["#232225","Boss\uFF1A\u671D\u4E0A\u7684\u76AE\uFF0C\u4EAE\u4E00\u6863"],bossRib:["#17100f","Boss\uFF1A\u80F8\u53E3\u7684\u808B\u6761"],bossTooth:["#6d6152","Boss\uFF1A\u7259"],bossPole:["#5a6267","Boss\uFF1A\u80CC\u4E0A\u7684\u706F\u6746"],bossPoleRust:["#6a5040","Boss\uFF1A\u9508\u4E86\u7684\u706F\u6746"],bossLampHead:["#4b5358","Boss\uFF1A\u706D\u4E86\u7684\u706F\u5934"],bossCable:["#101214","Boss\uFF1A\u65AD\u7535\u7EBF"],bossSlab:["#34353a","Boss\uFF1A\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u9762"],bossSlabPale:["#4b4a48","Boss\uFF1A\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u7F18\u77F3"],bossLane:["#8f8c80","Boss\uFF1A\u8DEF\u9762\u788E\u5757\u4E0A\u6B8B\u7559\u7684\u8F66\u9053\u7EBF"]}},prop:{name:"\u8DEF\u969C\u3001\u914D\u7535\u7BB1\u3001\u8857\u4E0A\u7269\u4EF6",of:{sandA:["#6a5f49","\u6C99\u888B\u4E00"],sandB:["#5b5140","\u6C99\u888B\u4E8C"],sandC:["#72664e","\u6C99\u888B\u4E09"],jersey:["#6e6e69","\u6C34\u6CE5\u9694\u79BB\u58A9"],hazard:["#a34a20","\u9694\u79BB\u58A9\u6A59\u6761"],hazardPale:["#8d8a80","\u9694\u79BB\u58A9\u767D\u6761"],wreckDark:["#30353a","\u5E9F\u8F66\u4E0B\u534A"],wreck:["#4d5a62","\u5E9F\u8F66\u8F66\u8EAB"],wreckRust:["#5a3322","\u5E9F\u8F66\u5F15\u64CE\u76D6\u9508"],wreckTail:["#4a1410","\u5E9F\u8F66\u706D\u4E86\u7684\u5C3E\u706F"],crossRust:["#54483f","\u94A2\u67B6\u62D2\u9A6C"],wire:["#8b9498","\u94C1\u4E1D\u7F51"],drumRust:["#5a3a2a","\u6CB9\u6876"],drumRustLight:["#6b4530","\u6CB9\u6876\u4EAE\u4E00\u6863"],drumLid:["#2a2422","\u6CB9\u6876\u76D6"],mastFoot:["#5c5b57","\u706F\u67B6\u5E95\u5EA7"],debrisA:["#5f5e5a","\u788E\u5757\u4E00"],debrisB:["#4a4844","\u788E\u5757\u4E8C"],debrisC:["#3a3431","\u788E\u5757\u4E09"],boxGrey:["#5d6260","\u914D\u7535\u7BB1\u7BB1\u4F53"],boxGreyDark:["#4a4f4e","\u914D\u7535\u7BB1\u6697\u9762"],boxPlinth:["#66645f","\u914D\u7535\u7BB1\u5E95\u5EA7"],boxDoor:["#6b706d","\u914D\u7535\u7BB1\u95E8"],boxSign:["#a5742a","\u914D\u7535\u7BB1\u8B66\u793A\u724C"],crateRed:["#7a3326","\u96C6\u88C5\u7BB1\u7EA2"],crateTeal:["#2f5a66","\u96C6\u88C5\u7BB1\u9752"],crateOchre:["#8a6a2c","\u96C6\u88C5\u7BB1\u9EC4"],crateGrey:["#54585a","\u96C6\u88C5\u7BB1\u7070"],fenceA:["#5a6468","\u94C1\u76AE\u56F4\u680F\u4E00"],fenceB:["#4b5357","\u94C1\u76AE\u56F4\u680F\u4E8C"],fenceC:["#6a5a48","\u94C1\u76AE\u56F4\u680F\u4E09"],fenceD:["#54606a","\u94C1\u76AE\u56F4\u680F\u56DB"],carGlass:["#10161c","\u505C\u7740\u7684\u8F66\uFF1A\u8F66\u7A97"],carUnder:["#1d1f21","\u505C\u7740\u7684\u8F66\uFF1A\u5E95\u76D8"],carTyre:["#141416","\u505C\u7740\u7684\u8F66\uFF1A\u8F6E\u80CE"],carLamp:["#b8b2a6","\u505C\u7740\u7684\u8F66\uFF1A\u706D\u4E86\u7684\u524D\u706F"],carTail:["#7a1510","\u505C\u7740\u7684\u8F66\uFF1A\u5C3E\u706F"],white:["#ffffff","\u7559\u7ED9\u5B9E\u4F8B\u989C\u8272\u7684\u767D"]}},landmark:{name:"\u5730\u6807",of:{towerRed:["#a34632","\u706F\u5854\u7EA2\u6761\u3001\u5854\u9876"],towerPale:["#b9b2a2","\u706F\u5854\u767D\u6761"],towerHouse:["#8a8170","\u706F\u5854\u4E0B\u7684\u77F3\u5C4B"],hospitalNight:["#9a978c","\u533B\u9662\u5916\u5899\uFF08\u591C\uFF09"],hospitalDay:["#d9d0bc","\u533B\u9662\u5916\u5899\uFF08\u663C\uFF09"]}},roof:{name:"\u8857\u533A\u5916\u7684\u5C4B\u9876\uFF08\u591C\uFF09",of:{roofFarA:["#1c2024",""],roofFarB:["#23262a",""],roofFarC:["#171b1f",""],roofFarD:["#282725",""]}},ui:{name:"\u754C\u9762\uFF08\u5199\u8FDB\u9875\u9762\u7684 CSS \u53D8\u91CF\uFF09",of:{uiAmber:["#ffb25a","\u754C\u9762\u4E3B\u8272\uFF0C\u5B88\u4F4F\u7684"],uiCyan:["#39cdea","\u961F\u53CB"],uiMe:["#ff8a2e","\u81EA\u5DF1"],uiRed:["#ff5a48","\u5371\u9669"],uiInk:["#eef2f5","\u6B63\u6587"],uiDim:["#aab6c2","\u6B21\u8981\u6587\u5B57"]}}},K2=Object.fromEntries(Object.values($2).flatMap(i=>Object.entries(i.of).map(([e,[t]])=>[e,t]))),le=new Proxy(K2,{get(i,e){if(typeof e=="string"&&!(e in i)&&e!=="then"&&e!=="toJSON")throw new Error(`\u989C\u8272\u8868\u91CC\u6CA1\u6709\u300C${e}\u300D`);return i[e]}}),qi={me:le.me,mate:le.mate,other:le.other};function qc(i,e={}){let t={};for(let[n,s]of Object.entries(i?.params??{}))t[n]="color"in s?le[e[n]??s.color]:e[n]??s.v;return t}var nt=(i,e,t)=>new V(i,e,t),xo=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),vo=(i,e,t)=>i+(e-i)*t,J2={metal:[.42,.3,.15,0],paint:[.5,.12,.17,0],dark:[.5,.3,.1,0],rubber:[.72,0,.07,0],cloth:[.8,0,.15,0],glass:[.1,.4,.05,0],conc:[.85,0,.05,0],glow:[1,0,0,1.9],glowS:[1,0,0,1],eye:[1,0,2.6,0],hide:[.5,0,.05,0],bone:[.6,0,.08,0]},j2=i=>i.reduce((e,[t,n],s)=>{let[r,a]=i[(s+1)%i.length];return e+t*a-r*n},0)/2;function c0(i,e){if(!e)return i;let t=i.length,n=Math.sign(j2(i)),s=i.map(([r,a],o)=>{let[l,c]=i[(o+1)%t],h=Math.hypot(l-r,c-a),u=-(c-a)/h*n,d=(l-r)/h*n;return[u,d,u*r+d*a+e]});return i.map((r,a)=>{let[o,l,c]=s[(a+t-1)%t],[h,u,d]=s[a],p=o*u-l*h;return Math.abs(p)<1e-6?[i[a][0]+h*e,i[a][1]+u*e]:[(c*u-l*d)/p,(o*d-c*h)/p]})}var Vs=(i,e,t)=>{let n=Math.sqrt(i);return([s,r])=>n===1?[s,r]:[e+(s-e)*n,t+(r-t)*n]},$t=(i,e,t,n,s=0)=>s?[[i+s,t],[e-s,t],[e,t+s],[e,n-s],[e-s,n],[i+s,n],[i,n-s],[i,t+s]]:[[i,t],[e,t],[e,n],[i,n]];function Q2(i,e,t){let n=i.map(()=>new Float64Array(10)),s=i.map(()=>new Set),r=nt(),a=nt(),o=nt();e.forEach((d,p)=>{r.subVectors(i[d[1]],i[d[0]]),a.subVectors(i[d[2]],i[d[0]]),o.crossVectors(r,a);let g=o.length()||1e-9;o.divideScalar(g);let m=-o.dot(i[d[0]]),f=[o.x*o.x,o.x*o.y,o.x*o.z,o.x*m,o.y*o.y,o.y*o.z,o.y*m,o.z*o.z,o.z*m,m*m];for(let x of d){s[x].add(p);for(let _=0;_<10;_++)n[x][_]+=f[_]*g}});let l=e.length,c=(d,p)=>d[0]*p.x*p.x+2*d[1]*p.x*p.y+2*d[2]*p.x*p.z+2*d[3]*p.x+d[4]*p.y*p.y+2*d[5]*p.y*p.z+2*d[6]*p.y+d[7]*p.z*p.z+2*d[8]*p.z+d[9],h=(d,p,g)=>{for(let m of s[d]){let f=e[m];if(f.includes(p))continue;let[x,_,y]=f.map(M=>i[M]),[v,E,S]=f.map(M=>M===d?g:i[M]);o.crossVectors(r.subVectors(_,x),a.subVectors(y,x));let b=nt().crossVectors(r.subVectors(E,v),a.subVectors(S,v));if(o.dot(b)<.25*o.length()*b.length()||b.length()<1e-7)return!0}return!1},u=d=>{let p=new Set;for(let g of s[d])for(let m of e[g])m!==d&&p.add(m);return p};for(let d=0;l>t&&d<60;d++){let p=[],g=new Set,m=new Set,f=0;e.forEach(_=>{if(_)for(let y=0;y<3;y++){let v=Math.min(_[y],_[(y+1)%3]),E=Math.max(_[y],_[(y+1)%3]),S=v*1e6+E;if(g.has(S))continue;g.add(S);let b=n[v].map((C,I)=>C+n[E][I]),M=i[v].distanceToSquared(i[E]),T=null;for(let C of[i[v].clone().lerp(i[E],.5),i[v].clone(),i[E].clone()]){let I=c(b,C)+M*M*.002;(!T||I<T[0])&&(T=[I,v,E,C])}p.push(T)}}),p.sort((_,y)=>_[0]-y[0]);let x=Math.max(20,p.length*.12);for(let[,_,y,v]of p){if(l<=t||f>x)break;if(m.has(_)||m.has(y))continue;let E=u(_),S=u(y),b=0;for(let M of E)S.has(M)&&b++;if(!(b!==2||h(_,y,v)||h(y,_,v))){i[_]=v;for(let M=0;M<10;M++)n[_][M]+=n[y][M];for(let M of s[y]){let T=e[M];if(T.includes(_)){for(let C of T)s[C]?.delete(M);e[M]=null,l--}else T[T.indexOf(y)]=_,s[_].add(M)}s[y]=new Set;for(let M of E)m.add(M);for(let M of S)m.add(M);m.add(_),f++}}if(!f)break}return e.filter(Boolean)}var Ot=class extends Hn{constructor(){super(),this.bones=[{name:"root",parent:-1,at:nt(0,0,0)}],this.cur=0,this.a={p:[],n:[],c:[],s:[],i:[],w:[]},this.f={p:[],n:[],c:[],k:[],i:[],w:[]}}bone(e,t,n,s,r){return this.bones.push({name:e,parent:this.idx(t),at:nt(n,s,r).applyMatrix4(this.top)}),this.cur=this.bones.length-1,this}idx(e){let t=this.bones.findIndex(n=>n.name===e);if(t<0)throw new Error("no part "+e);return t}on(e){return this.cur=this.idx(e),this}vert(e,t,n,s,r,a){let o=this.a;o.p.push(e.x,e.y,e.z),o.n.push(t.x,t.y,t.z),o.c.push(n.r,n.g,n.b),o.s.push(...s),o.i.push(...r??[this.cur,0,0,0]),o.w.push(...a??[1,0,0,0])}emit(e,t){let n=this.top,s=new tt().getNormalMatrix(n),r=J2[e],a=new ge,o=nt();for(let[l,c,h,u,d]of t){let p=[l,c,h].map(g=>g.clone().applyMatrix4(n));o.subVectors(p[1],p[0]).cross(nt().subVectors(p[2],p[0])),!(o.lengthSq()<1e-12)&&(o.normalize(),a.set(u),p.forEach((g,m)=>this.vert(g,d?d[m].clone().applyMatrix3(s).normalize():o,a,r)))}return this}loft(e,t,n,s={}){let r=n.map(m=>m.map(f=>nt(...f))),a=r[0].length,o=[],l=r.map(m=>m.reduce((f,x)=>f.add(x),nt()).divideScalar(a)),c=m=>Array.isArray(t)?t[Math.min(m,t.length-1)]:t;for(let m=0;m+1<r.length;m++)for(let f=0;f<a;f++){let x=(f+1)%a,_=[r[m][f],r[m][x],r[m+1][x],r[m+1][f]],y=s.smooth?[[m,f],[m,x],[m+1,x],[m+1,f]].map(([E,S])=>r[E][S].clone().sub(l[E]).normalize()):null,v=c(m);o.push([_[0],_[1],_[2],v,y&&[y[0],y[1],y[2]]],[_[0],_[2],_[3],v,y&&[y[0],y[2],y[3]]])}let h=(m,f,x)=>{let _=r[m],y=nt().subVectors(_[1],_[0]).normalize(),v=nt();for(let b=0;b<a;b++)v.add(nt().crossVectors(nt().subVectors(_[b],l[m]),nt().subVectors(_[(b+1)%a],l[m])));v.normalize();let E=nt().crossVectors(v,y),S=_.map(b=>new We(b.clone().sub(l[m]).dot(y),b.clone().sub(l[m]).dot(E)));for(let[b,M,T]of Ua.triangulateShape(S,[]))o.push(x?[_[b],_[T],_[M],f]:[_[b],_[M],_[T],f])},u=o.length;h(r.length-1,s.cap||"#000",!1);let d=o.length;h(0,s.base||"#000",!0);let p=0;for(let[m,f,x]of o)p+=m.dot(nt().crossVectors(f,x));if(p<0)for(let m of o)[m[1],m[2]]=[m[2],m[1]],m[4]&&([m[4][1],m[4][2]]=[m[4][2],m[4][1]]);let g=o.filter((m,f)=>f<u||(f<d?s.cap!==!1:!!s.base));for(let m=u;m<o.length;m++)m<d&&!s.cap&&(o[m][3]=c(99));return this.emit(e,g)}plan(e,t,n,s,r){return this.loft(e,t,s.map(([a,o,l=0])=>c0(n,o).map(([c,h])=>[c,a,h+l])),r)}side(e,t,n,s,r,a=0,o={}){let l=a?[[s,a],[s+a,0],[r-a,0],[r,a]]:[[s,0],[r,0]];return this.loft(e,t,l.map(([c,h])=>c0(n,h).map(([u,d])=>[c,d,u])),{base:Array.isArray(t)?t[0]:t,...o})}cbox(e,t,n,s,r,a,o,l,c=.05,h={}){return this.plan(e,t,$t(n-a/2,n+a/2,r-l/2,r+l/2,h.cut),c?[[s,0],[s+o-c,0],[s+o,c]]:[[s,0],[s+o,0]],h)}lathe(e,t,n,s,r={}){let a=(l,c,h)=>{let u=(h+(r.off??0))/s*Math.PI*2;return nt(Math.cos(u)*l,c,Math.sin(u)*l)},o=[];for(let l=0;l+1<n.length;l++){let[c,h]=n[l],[u,d]=n[l+1],p=Array.isArray(t)?t[Math.min(l,t.length-1)]:t,g=c-u,m=d-h;for(let f=0;f<s;f++){let x=a(c,h,f),_=a(c,h,f+1),y=a(u,d,f+1),v=a(u,d,f),E=a(m,g,f),S=a(m,g,f+1),b=r.flat?null:1;u>1e-4?o.push([x,y,_,p,b&&[E,S,S]],[x,v,y,p,b&&[E,E,S]]):o.push([x,v,_,p,b&&[E,E,S]]),c<1e-4&&o.splice(-2,2,[x,v,y,p,b&&[E,E,S]])}}return this.emit(e,o)}tube(e,t,n,s,r,a=r,o=6,l=!1,c){let h=nt(...n),u=nt(...s).sub(h),d=u.length(),p=new Wt().setFromUnitVectors(nt(0,1,0),u.normalize());return this.stack.push(this.top.clone().multiply(new qe().compose(h,p,nt(1,1,1)))),this.lathe(e,c?[t,c]:t,l?[[r,0],[a,d],[0,d]]:[[r,0],[a,d]],o),this.pop()}sculpt(e,{cell:t,tris:n=1e9,k:s=.15,cut:r=[],ck:a=.1,lump:o=0,lumpF:l=3,paint:c,soft:h=.12}){let u=e.map(([k,te,ee,pe,we,Me={}])=>({bone:this.idx(k),a:nt(...te),d:nt(...ee).sub(nt(...te)),ra:pe,rb:we,k:Me.k??s,sq:Me.sq})),d=r.map(([k,te,ee,pe])=>({a:nt(...k),d:nt(...te).sub(nt(...k)),ra:ee,rb:pe})),p=nt(),g=(k,te)=>{p.copy(te).sub(k.a),k.sq&&(p.x/=k.sq[0],p.y/=k.sq[1],p.z/=k.sq[2]);let ee=k.d.lengthSq(),pe=ee?xo(p.dot(k.d)/ee):0,we=p.x-k.d.x*pe,Me=p.y-k.d.y*pe,Ve=p.z-k.d.z*pe;return(Math.sqrt(we*we+Me*Me+Ve*Ve)-vo(k.ra,k.rb,pe))*(k.sq?Math.min(...k.sq):1)},m=(k,te,ee)=>{let pe=Math.max(ee-Math.abs(k-te),0)/ee;return Math.min(k,te)-pe*pe*ee*.25},f=k=>{let te=1e9;for(let ee of d)te=m(te,g(ee,k),a);return te},x=k=>{let te=1e9;for(let ee of u)te=m(te,g(ee,k),ee.k);return o&&(te+=o*Math.sin(k.x*l+1)*Math.sin(k.y*l*1.1+2)*Math.sin(k.z*l*.9)),d.length&&(te=-m(-te,f(k),a)),te},_=nt(1e9,1e9,1e9),y=nt(-1e9,-1e9,-1e9);for(let k of u)for(let[te,ee]of[[k.a,k.ra],[k.a.clone().add(k.sq?k.d.clone().multiply(nt(...k.sq)):k.d),k.rb]]){let pe=ee*Math.max(1,...k.sq??[1])+t*1.5;_.min(te.clone().addScalar(-pe)),y.max(te.clone().addScalar(pe))}let v=nt().subVectors(y,_).divideScalar(t).ceil(),[E,S,b]=[v.x+1,v.y+1,v.z+1],M=new Float32Array(E*S*b),T=(k,te,ee)=>(ee*S+te)*E+k,C=nt();for(let k=0;k<b;k++)for(let te=0;te<S;te++)for(let ee=0;ee<E;ee++)M[T(ee,te,k)]=x(C.set(_.x+ee*t,_.y+te*t,_.z+k*t));let I=k=>{let te=t*.3,ee=nt();for(let pe of["x","y","z"]){let we=k[pe];k[pe]=we+te;let Me=x(k);k[pe]=we-te,ee[pe]=Me-x(k),k[pe]=we}return ee.normalize()},R=new Map,O=[],P=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],U=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],G=(k,te,ee)=>{let pe=T(k,te,ee);if(R.has(pe))return R.get(pe);let we=nt(),Me=0;for(let[Ve,Xe]of U){let Ae=P[Ve],rt=P[Xe],je=M[T(k+Ae[0],te+Ae[1],ee+Ae[2])],Qe=M[T(k+rt[0],te+rt[1],ee+rt[2])];if(je<0==Qe<0)continue;let Ce=je/(je-Qe);we.x+=vo(Ae[0],rt[0],Ce),we.y+=vo(Ae[1],rt[1],Ce),we.z+=vo(Ae[2],rt[2],Ce),Me++}return we.divideScalar(Me),O.push(nt(_.x+(k+we.x)*t,_.y+(te+we.y)*t,_.z+(ee+we.z)*t)),R.set(pe,O.length-1),O.length-1},W=k=>{let te=I(k);k.addScaledVector(te,-xo(x(k),-t*.5,t*.5)),te=I(k);let ee=0;for(let Ce of[1,2.2,4])ee+=xo(1-x(C.copy(k).addScaledVector(te,Ce*t))/(Ce*t))/Ce;let pe=xo(1-ee*.62,.12)*vo(.45,1,xo(te.y*.5+.62)),we=new Map,Me=1e9,Ve=u.map(Ce=>[Ce.bone,g(Ce,k)]);for(let[,Ce]of Ve)Me=Math.min(Me,Ce);for(let[Ce,et]of Ve)we.set(Ce,Math.max(we.get(Ce)??0,Math.exp(-(et-Me)/h)));let Xe=[...we].sort((Ce,et)=>et[1]-Ce[1]).slice(0,4),Ae=Xe.reduce((Ce,et)=>Ce+et[1],0);for(;Xe.length<4;)Xe.push([0,0]);let[rt,je]=c(k,te,this.bones[Xe[0][0]].name,d.length?f(k):1e9),Qe=new ge(rt).multiplyScalar(je[3]>.5?1:pe);return{P:k,N:te,C:Qe,s:je,bi:Xe.map(Ce=>Ce[0]),bw:Xe.map(Ce=>Ce[1]/Ae)}},se=this.top,D=new tt().getNormalMatrix(se),F=k=>{this.vert(k.P.clone().applyMatrix4(se),k.N.clone().applyMatrix3(D).normalize(),k.C,k.s,k.bi,k.bw)},H=[],Q=(k,te,ee)=>H.push([k,te,ee]),ce=(k,te,ee,pe,we)=>{k&&([ee,we]=[we,ee]);let Me=(Ve,Xe)=>O[Ve].distanceToSquared(O[Xe]);Me(te,pe)<Me(ee,we)?(Q(te,ee,pe),Q(te,pe,we)):(Q(te,ee,we),Q(ee,pe,we))};for(let k=1;k<b-1;k++)for(let te=1;te<S-1;te++)for(let ee=1;ee<E-1;ee++){let pe=M[T(ee,te,k)]<0;M[T(ee+1,te,k)]<0!==pe&&ce(!pe,G(ee,te-1,k-1),G(ee,te,k-1),G(ee,te,k),G(ee,te-1,k)),M[T(ee,te+1,k)]<0!==pe&&ce(pe,G(ee-1,te,k-1),G(ee,te,k-1),G(ee,te,k),G(ee-1,te,k)),M[T(ee,te,k+1)]<0!==pe&&ce(!pe,G(ee-1,te-1,k),G(ee,te-1,k),G(ee,te,k),G(ee-1,te,k))}H=Q2(O,H,n);let B=new Map,re=k=>(B.has(k)||B.set(k,W(O[k].clone())),B.get(k));for(let k of H)for(let te of k)F(re(te));return this.sculpted=this.a.p.length/3,this}fxTri(e,t,n,s,r){let a=this.top,o=Array.isArray(s)?{r:s[0],g:s[0],b:s[0]}:s;e.forEach((l,c)=>{let h=nt(...l).applyMatrix4(a),u=this.f;u.p.push(h.x,h.y,h.z);let d=r?r[c]:[0,1,0];u.n.push(...d),u.c.push(o.r,o.g,o.b),u.k.push(...t[c],n),u.i.push(this.cur,0,0,0),u.w.push(1,0,0,0)})}decal(e,t,n,s,r,a,o,l){let c=e===0?[n]:new ge(t).multiplyScalar(n),h=[[-1,-1],[-1,1],[1,1],[1,-1]],u=d=>[s+h[d][0]*o,r,a+h[d][1]*l];for(let d of[[0,1,2],[0,2,3]])this.fxTri(d.map(u),d.map(p=>h[p]),e,c);return this}halo(e,t,n,s,r,a,o=0){let l=new ge(e).multiplyScalar(t),c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(()=>[n,s,r]),h.map(u=>c[u]),5+o*20,l,h.map(()=>[a,0,0]));return this}shadow(e,t,n,s,r=.62,a=.045){return this.decal(0,null,r,e,a,t,n,s)}pool(e,t,n,s,r,a,o=.06){return this.decal(1,e,t,n,o,s,r,a)}throwLight(e,t,n,s,r,a,o=.065){let l=new ge(e).multiplyScalar(t),c=[[-1,0],[-1,1],[1,1],[1,0]];for(let h of[[0,1,2],[0,2,3]])this.fxTri(h.map(u=>[n+c[u][0]*r,o,s+c[u][1]*a]),h.map(u=>c[u]),3,l);return this}shaft(e,t,n,s,r,a,o=14){let l=nt(...n),c=nt(...s).sub(l),h=c.length(),u=new Wt().setFromUnitVectors(nt(0,0,1),c.normalize()),d=new ge(e).multiplyScalar(t),p=(m,f)=>{let x=m/o*Math.PI*2,_=f?a:r;return nt(Math.cos(x)*_,Math.sin(x)*_,f*h).applyQuaternion(u).add(l).toArray()},g=m=>{let f=m/o*Math.PI*2;return nt(Math.cos(f),Math.sin(f),0).applyQuaternion(u).toArray()};for(let m=0;m<o;m++)this.fxTri([p(m,0),p(m+1,0),p(m+1,1)],[[0,0],[0,0],[0,1]],2,d,[g(m),g(m+1),g(m+1)]),this.fxTri([p(m,0),p(m+1,1),p(m,1)],[[0,0],[0,1],[0,1]],2,d,[g(m),g(m+1),g(m)]);return this}scaled(e,t,n,s,r,a,o,l=0,c=0,h=0){return this.stack.push(this.top.clone().multiply(new qe().compose(nt(e,t,n),new Wt().setFromEuler(new gn(c,l,h,"YXZ")),nt(s,r,a)))),o(this),this.pop()}occlude(e=.2,t=.75){let n=this.a.p,s=this.a.n,r=this.a.c,a=new Set,o=(g,m,f)=>Math.floor(g/e)*73856093^Math.floor(m/e)*19349663^Math.floor(f/e)*83492791,l=nt(),c=nt(),h=nt();for(let g=0;g<n.length;g+=9){l.fromArray(n,g),c.fromArray(n,g+3).sub(l),h.fromArray(n,g+6).sub(l);let m=Math.min(60,Math.ceil(Math.max(c.length(),h.length(),c.distanceTo(h))/e*1.3)+1);for(let f=0;f<=m;f++)for(let x=0;x<=m-f;x++){let _=f/m,y=x/m;a.add(o(l.x+c.x*_+h.x*y,l.y+c.y*_+h.y*y,l.z+c.z*_+h.z*y))}}let u=Array.from({length:22},(g,m)=>{let f=1-(m+.5)/11,x=Math.sqrt(1-f*f),_=m*2.39996;return nt(Math.cos(_)*x,f,Math.sin(_)*x)}),d=new Map,p=nt();for(let g=this.sculpted?this.sculpted*3:0;g<n.length;g+=3){let m=[n[g],n[g+1],n[g+2],s[g],s[g+1],s[g+2]].map(x=>Math.round(x*50)).join(),f=d.get(m);if(f===void 0){p.fromArray(s,g),l.fromArray(n,g).addScaledVector(p,e*1.45);let x=0,_=0;for(let y of u){let v=y.dot(p);if(!(v<.1)){_+=v;for(let E=0;E<5;E++){let S=e*1.2*E,b=l.y+y.y*S;if(b<0){x+=v*.5;break}if(a.has(o(l.x+y.x*S,b,l.z+y.z*S))){x+=v*(1-E*.16);break}}}}f=1-t*x/_,d.set(m,f)}this.a.s[g/3*4+3]<.01&&(r[g]*=f,r[g+1]*=f,r[g+2]*=f)}return this}done(e="hard",{rest:t={},at:n={}}={}){let s=new Tt,r=(c,h,u)=>s.setAttribute(c,new ht(h,u)),a=this.a;r("position",a.p,3),r("normal",a.n,3),r("color",a.c,3),r("aS",a.s,4),s.setAttribute("skinIndex",new Sr(a.i,4)),r("skinWeight",a.w,4),s.computeBoundingSphere();let o=e==="hard"?this.bones.length:0;if(o){let c=s.attributes.skinIndex.array;for(let h=3;h<c.length;h+=4)c[h]=o;for(let h=3;h<this.f.i.length;h+=4)this.f.i[h]=o}let l=null;if(this.f.p.length){l=new Tt;let c=this.f;for(let[h,u,d]of[["position",c.p,3],["normal",c.n,3],["color",c.c,3],["aF",c.k,3],["skinWeight",c.w,4]])l.setAttribute(h,new ht(u,d));l.setAttribute("skinIndex",new Sr(c.i,4)),l.computeBoundingSphere()}return{g:s,fg:l,mat:e,rest:t,at:n,par:o,bones:this.bones,inv:this.bones.map(c=>new qe().makeTranslation(-c.at.x,-c.at.y,-c.at.z)),tris:a.p.length/9,fxTris:this.f.p.length/9}}};var Yc={value:0},h0="vec4 par=vec4(0.,0.,1.,0.);if(skinIndex.w>.5){int pj=int(skinIndex.w+.5)*4,pw=textureSize(boneTexture,0).x;par=texelFetch(boneTexture,ivec2(pj%pw,pj/pw),0);}";function Xc(i,e,t,n){let s=new Bi({vertexColors:!0,roughness:1,metalness:1}),r={value:new ge(t)};return s.onBeforeCompile=(a,o)=>{i.onBeforeCompile(a,o),a.uniforms.uT=Yc,a.uniforms.uGlow=r,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aS;varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;`).replace("vWP=(modelMatrix*wq).xyz;vWN=wn;","").replace("#include <skinning_vertex>",`#include <skinning_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*objectNormal;vOP=position;vS=aS;{`+h0+"vPar=par;}");let l=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;uniform float uT;uniform vec3 uGlow;`);for(let[c,h]of Object.entries(e))l=l.replace(new RegExp(`#include <${c}>[^#]*`),`#include <${c}>
${h}
`);a.fragmentShader=l},s.customProgramCacheKey=()=>n,s.userData.glow=r.value,s}var u0="float rimF=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);",eb={color_fragment:"float gA=vS.w*vPar.z;float nA=fbm(vOP*2.2+3.),nB=fbm(vOP*.7+7.);diffuseColor.rgb*=mix(1.,mix(.62,1.22,nA)*mix(.8,1.15,nB),step(gA,.01));float rainS=smoothstep(.45,.62,fbm(vec3(vOP.x*3.4,vOP.y*.35,vOP.z*3.4)))*(1.-abs(normalize(vWN).y));diffuseColor.rgb*=1.-.35*rainS;float chA=smoothstep(.1,.5,vPar.x*1.3-nA*.9+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.012,.011)*(.4+1.4*nA),chA);",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.6+.75*fbm(vOP*1.3)),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:u0+"if(gA>.01){totalEmissiveRadiance+=diffuseColor.rgb*gA;diffuseColor.rgb*=.1;}else totalEmissiveRadiance+=diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z*.8*(1.-.7*chA);if(vPar.y>.01)totalEmissiveRadiance+=vec3(1.1,.23,.03)*vPar.y*vPar.y*chA*(1.-smoothstep(0.,.013,abs(fbm(vOP*1.9+5.)-.5)))*smoothstep(.42,.62,fbm(vOP*1.1+vec3(0.,uT*.3,uT*.2)));if(vPar.w>.01)totalEmissiveRadiance+=vPar.w*(diffuseColor.rgb*2.2+vec3(1.,.82,.55)*(.12+.8*rimF));"},tb={color_fragment:"float nA=fbm(vOP*1.7),nB=fbm(vOP*5.);diffuseColor.rgb*=mix(.55,1.3,nA)*mix(.75,1.2,nB);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.045,.04),smoothstep(.54,.68,fbm(vOP*1.5+9.))*BLO);float gA=smoothstep(.42,.58,vS.w+(nB-.5)*.55);float vein=(1.-smoothstep(.0,.035,abs(fbm(vOP*2.1+5.)-.5)))*smoothstep(.06,.4,vS.w);",normal_fragment_maps:"if(vS.y<.01){vec3 q=vOP*BF,e=vec3(.12,0.,0.);float h0=fbm(q);vec3 gB=vec3(fbm(q+e.xyy),fbm(q+e.yxy),fbm(q+e.yyx))-h0;gB=(viewMatrix*vec4(gB,0.)).xyz;normal=normalize(normal-(gB-normal*dot(gB,normal))*BA*smoothstep(1.,.4,vS.w));}",roughnessmap_fragment:"roughnessFactor=clamp(vS.x*(.55+.8*nB),.05,1.);",metalnessmap_fragment:"metalnessFactor=vS.y;",emissivemap_fragment:u0+"float heat=fbm(vOP*HF+vec3(0.,-uT*.9,uT*.2));vec3 gl=mix(uGlow*.35,uGlow*1.15+vec3(.25)*uGlow.g,smoothstep(.3,.62,heat+(vS.w-.86)*COOL));float face=mix(1.,pow(clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.6)*1.1+.08,MEM);face*=mix(1.,.3+.7*smoothstep(.015,.09,abs(fbm(vOP*4.5+2.)-.5)),MEM);totalEmissiveRadiance+=gl*GAIN*face*max(gA,vein*.7)+(diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z)*(1.-gA);diffuseColor.rgb*=1.-.85*gA;"},tf=(i,e,t,n="0.",s="1.3",r="0.",a=".45")=>Object.fromEntries(Object.entries(tb).map(([o,l])=>[o,l.replaceAll("GAIN",i).replaceAll("BF",e).replaceAll("BA",t).replaceAll("MEM",n).replaceAll("HF",s).replaceAll("BLO",r).replaceAll("COOL",a)])),nf={hard:Xc(yn.uMetal,eb,"#ffffff","kit-hard"),brute:Xc(yn.uMetal,tf("0.","3.","3.","0.","1.3",".55"),"#000000","kit-flesh0"),spitter:Xc(yn.uMetal,tf(".8","5.","2.","1.","4."),le.acidCore,"kit-flesh1"),boss:Xc(yn.uMetal,tf("1.75","1.1","4.","0.",".8","0.","1.5"),le.furnace,"kit-flesh2")},Zc=new ut({transparent:!0,depthWrite:!1,side:At,blending:xi,blendSrc:ci,blendDst:ki,uniforms:{tN3:{value:Hs},uT:Yc},vertexShader:`attribute vec3 aF;varying vec3 vF,vC,vN,vV,vWP;
    #include <common>
    #include <skinning_pars_vertex>
    void main(){vec3 transformed=position,objectNormal=normal;
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    vWP=(modelMatrix*vec4(transformed,1.)).xyz;vec4 q=viewMatrix*vec4(vWP,1.);vF=aF;${h0}if(aF.z<1.5||(aF.z>2.5&&aF.z<3.5)||aF.z>5.6)q.xyz*=1.-.4/max(length(q.xyz),1.);
    if(aF.z>4.99&&aF.z<5.5){float sz=length(objectNormal);if(sz>.001)sz=max(sz,-q.z*(aF.z-5.)*.1/projectionMatrix[1][1]);q.xyz*=1.-.6/max(length(q.xyz),1.);q.xy+=aF.xy*sz;}vC=color;if(aF.z>.5)vC*=par.z;vN=normalMatrix*objectNormal;vV=-q.xyz;gl_Position=par.z<.04&&aF.z>.5?vec4(2.,2.,2.,1.):projectionMatrix*q;}`,vertexColors:!0,fragmentShader:`varying vec3 vF,vC,vN,vV,vWP;uniform float uT;${bs}
    void main(){vec2 q=vF.xy;float k=vF.z;
      if(k>6.5){float a=q.x*(k>7.5?smoothstep(22.,45.,distance(cameraPosition,vWP)):1.);gl_FragColor=vec4(vC*a,a);return;}                     // paint: covers instead of adding light (q.x = opacity), so it keeps its colour in daylight; 8 = only from playing distance, not in portraits
      if(k<.5){vec2 a=max(abs(q)-.45,0.)/.55;float s=max(1.-dot(a,a),0.);gl_FragColor=vec4(0.,0.,0.,s*s*vC.r);return;}
      float wetN=mix(.55,1.25,1.-smoothstep(.36,.6,fbm(vWP*vec3(.33,1.,.33)+20.)))*(.75+.5*vn(vWP*5.));
      if(k<1.5){float r=max(1.-dot(q,q),0.);gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;}
      if(k<2.5){float e=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;}
      if(k<3.5){float w=mix(.16,1.,q.y),r=q.x/w;float f=max(1.-r*r,0.);gl_FragColor=vec4(vC*f*f*smoothstep(0.,.14,q.y)*pow(max(1.-q.y,0.),1.5)*wetN,0.);return;}
      if(k<4.5){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x);float s=.5+.5*sin(a*5.+uT*21.);gl_FragColor=vec4(vC*(.5+.5*s)*smoothstep(.12,.7,r),(.10+.16*s)*smoothstep(.1,.3,r));return;}
      if(k<5.5){float r=length(q);if(r>1.)discard;gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;}
      gl_FragColor=vec4(vC*wetN,0.);}`});function jn(i){let e=new mn,t={},n=i.bones.map(l=>{let c=new Er;return c.name=l.name,c.position.copy(l.at),l.parent>=0&&c.position.sub(i.bones[l.parent].at),t[l.name]=c,c});i.bones.forEach((l,c)=>(l.parent>=0?n[l.parent]:e).add(n[c]));for(let[l,c]of Object.entries(i.rest))t[l].rotation.set(...c,"YXZ");let s=new Tr(i.par?[...n,null]:n,i.par?[...i.inv,new qe]:i.inv),r=new qe,a=(l,c)=>{let h=new Ta(l,c);return h.bind(s,r),h.boundingSphere=l.boundingSphere.clone(),h.boundingSphere.radius*=1.35,e.add(h),h};if(i.par){let l=e.userData.par=new Float32Array([0,0,1,0]);s.update=function(){Tr.prototype.update.call(this),this.boneMatrices.set(l,i.par*16)}}let o=a(i.g,nf[i.mat]);if(o.castShadow=o.receiveShadow=!0,i.fg){let l=a(i.fg,Zc);l.layers.set(1),l.renderOrder=2,e.userData.fx=l}return n.forEach(l=>{l.userData.p0=l.position.clone(),l.userData.r0=l.rotation.clone()}),Object.assign(e.userData,{parts:t,body:o,at:i.at,tris:i.tris,fxTris:i.fxTris}),e}var _o=[-1,1],$c=Math.PI;function sf(i,{team:e}){let t=new Ot;t.shadow(0,0,3.1,4.3,.8),t.throwLight(i.lamp,i.lampThrow,-1.55,3.3,2.6,9),t.throwLight(i.lamp,i.lampThrow,1.55,3.3,2.6,9),t.pool(i.tail,i.tailPool,0,-4.1,2.6,1.3);for(let a of _o){t.side("rubber",le.rubber,[[-3.15,.5],[-2.8,.08],[2.45,.08],[3.25,.62],[3.3,.95],[2.95,1.2],[-3.05,1.2],[-3.3,.9]],Math.min(a*1.3,a*2.06),Math.max(a*1.3,a*2.06),.05);for(let o of[2.7,-2.68]){t.bone("link"+(o>0?"F":"R")+(a<0?"L":"R"),"root",a*1.68,.7,o);for(let l=0;l<7;l++)t.push(a*1.68,.7,o,0,l/7*$c*2).cbox("dark",i.steel,0,.53,0,.8,.13,.2,0).pop()}t.on("root")}t.bone("hull","root",0,.55,0);for(let a of _o)[[-2.42,1.5],[-.86,1.5],[.7,1.5],[2.22,1.42]].forEach(([o,l],c)=>{let h=a<0&&c===2;t.push(a*2.2,h?.5:.42,o,0,h?.05:0,a*(h?.2:.07)).plan("paint",c%2?i.hullDark:i.hull,$t(-.05,.05,-l/2,l/2),[[0,0],[.8*i.skirt,0],[.86*i.skirt,.02]]).pop()}),t.plan("paint",i.hullDark,[[a*1.25,-2.95],[a*2.2,-2.95],[a*2.2,2.4],[a*1.98,2.86],[a*1.25,2.86]],[[1.18,0],[1.27,0],[1.3,.04]]),t.cbox("dark",i.metal,a*1.68,1.28,2.62,.46,.3,.4,.06),t.cbox("glow",i.lamp,a*1.68,1.36,2.83,.3,.15,.04,0),t.halo(i.lamp,i.lampHalo,a*1.68,1.43,2.94,.5,.003),t.cbox("glow",i.tail,a*1.85,1.3,-2.94,.26,.1,.05,0),t.cbox("paint",i.hullDark,a*1.8,1.28,-2.1,.62,.3,1.35,.05);t.side("paint",[i.deep,i.hull,i.deep],[[-3.05,.45],[2.5,.45],[3.42,.98],[3.3,1.16],[1.75,1.62],[-2.7,1.62],[-3.25,1.35]],-1.32,1.32,.1),t.cbox("paint",i.hull,1.86,1.28,.55,.5,.22,1.5,.04);for(let a=-2;a<=2;a++)t.push(a*.37,1.42,2.42,0,.285).cbox("dark",i.metal,0,0,0,.3,.12,.42,.03).pop();for(let a of _o)t.push(a*.92,1.06,3.38,0,1.2).cbox("dark",i.steel,0,-.05,0,.14,.16,.22,0).pop();t.push(-.72,1.62,1.28).lathe("paint",[i.deep,i.hullDark],[[.34,0],[.34,.08],[0,.1]],9).pop(),t.cbox("dark",le.pitch,.62,1.6,1.25,.95,.03,.62,0);for(let a=0;a<4;a++)t.push(.62,1.63,1.02+a*.155,0,-.5).cbox("dark",i.steel,0,0,0,.9,.02,.09,0).pop();t.tube("dark",i.metal,[-1.5,1.34,2.5],[-1.62,1.34,-1.4],.045,.045,4),t.cbox("dark",le.pitch,0,1.45,-3.02,1.9,.16,.3,0);let n=-.85;t.bone("turret","hull",0,1.62,n),t.push(0,1.62-1.62*i.turret,n,0,0,0,i.turret),t.push(0,1.58,0).lathe("dark",le.pitch,[[1.35,0],[1.35,.16]],14).pop();let s=[[-.72,1.72],[-1.52,.62],[-1.6,-1.15],[-1.12,-1.85],[1.12,-1.85],[1.6,-1.15],[1.52,.62],[.72,1.72]];t.plan("paint",[i.hullDark,i.hull,i.hull],s,[[1.7,.3],[1.98,0],[2.38,.22],[2.44,.3]],{cap:i.hull});let r=[[-.98,.82],[-1.2,.4],[-1.22,-1],[-.82,-1.5],[.82,-1.5],[1.22,-1],[1.2,.4],[.98,.82]].map(Vs(i.teamArea,0,-.34));t.plan("paint",e,r,[[2.43,0],[2.49,.03]]),t.plan("paint",i.hullDark,[[-.8,.72],[.8,.72],[.5,1.3],[-.5,1.3]],[[2.42,0],[2.56,.05]]),t.push(-.5,2.44,-1).lathe("dark",[i.metal,i.hullDark,i.deep],[[.36,0],[.34,.18],[.25,.24],[0,.24]],9).pop(),t.cbox("paint",i.hullDark,0,2.46,-.12,2.1,.05,.1,0),t.cbox("dark",i.metal,1.16,2.2,.42,.36,.42,.5,.05),t.push(1.16,2.6,.5,0,$c/2+.1).lathe("dark",[i.metal,i.steel],[[.13,-.2],[.17,.1],[.14,.13]],7).pop(),t.push(1.16,2.6,.5,0,$c/2+.1).lathe("glow",i.lamp,[[.14,.11],[0,.12]],7).pop();for(let a of _o)t.push(a*1.55,2,.35,-a*.55,0,0).cbox("dark",i.metal,0,0,0,.2,.26,.5,.04).pop();t.cbox("dark",i.deep,0,1.92,-2.12,2,.34,.5,.04),t.tube("cloth",i.cloth,[-.92,2.36,-2.1],[.5,2.36,-2.1],.2,.2,7),t.cbox("cloth",i.hullDark,.8,2.24,-2.12,.4,.26,.42,.06),t.tube("dark",i.metal,[-1.2,2.35,-1.55],[-1.36,4.3,-2.1],.022,.01,3),t.bone("gun","turret",0,2.04,1.1),t.cbox("dark",i.metal,0,1.76,1.55,1.66,.56,.62,.1);for(let a of _o)t.bone(a<0?"barrelL":"barrelR","gun",a*.45,2.05,1.7),t.push(a*.45,2.05,1.75,0,$c/2).lathe("metal",[i.hull,i.hull,i.steel,i.steel,i.steel,i.metal,i.steel,le.pitch],[[.25,0],[.23,1.45],[.15,1.5],[.13,4.1],[.23,4.14],[.23,4.75],[.17,4.8],[0,4.7]].map(([o,l])=>[o*i.gunThick,l*i.gunLength]),7).pop();return t.pop(),t.occlude(.2).done("hard",{at:{muzzle:[0,0,4.9*i.gunLength*i.turret]}})}var Xi=[-1,1],Kc=Math.PI;function rf(i,{team:e}){let t=new Ot;t.shadow(0,0,1.9,5,.8),t.throwLight(i.lamp,i.lampThrow,-.8,4.2,2.1,9),t.throwLight(i.lamp,i.lampThrow,.8,4.2,2.1,9),t.pool(i.warn,i.warnPool,0,-4.6,2.6,1.7),t.bone("hull","root",0,.75,0),t.cbox("dark",i.metal,0,.8,-.2,.95,.3,8,.04),t.side("paint",[i.deep,i.hull,i.deep],[[2.25,.82],[4.2,.82],[4.4,1.2],[4.32,1.72],[3.62,2.5],[2.5,2.58],[2.25,2.4]],-1.16,1.16,.1),t.loft("glass",le.glassDark,[[[-.98,1.8,4.28],[.98,1.8,4.28],[.86,2.43,3.71],[-.86,2.43,3.71]],[[-.98,1.84,4.32],[.98,1.84,4.32],[.86,2.47,3.75],[-.86,2.47,3.75]]]);for(let l of Xi)t.plan("glass",le.glassDark,[[l*1.1,2.75],[l*1.18,2.75],[l*1.18,3.65],[l*1.1,3.65]],[[1.75,0],[2.3,0]]),t.cbox("dark",i.metal,l*1.34,1.85,3.75,.16,.42,.1,0),t.cbox("glow",i.lamp,l*.82,1.08,4.4,.26,.16,.08,0),t.halo(i.lamp,i.lampHalo,l*.82,1.16,4.52,.5,.003),t.cbox("dark",i.metal,l*1,.62,4.3,.42,.28,.42,.05);t.cbox("dark",i.metal,0,.7,4.42,2.2,.3,.2,.05),t.plan("paint",e,$t(-.8,.8,2.62,3.42,.1).map(Vs(i.teamArea,0,3.02)),[[2.52,0],[2.6,.03]]),t.cbox("dark",i.deep,0,2.5,2.44,1.5,.14,.16,.03),t.cbox("dark",i.deep,0,1.08,.55,1.9,.14,3.1,.03),t.push(-.32,1.22,.95).lathe("rubber",[le.rubber,le.rubber,i.steel],[[.6,0],[.6,.24],[.4,.33],[0,.24]],11).pop();for(let l of Xi)t.tube("dark",i.metal,[l*.98,1.1,1.95],[l*.98,2.75,1.9],.1,.09,6,!0,le.pitch);t.push(-1,.72,.15,0,Kc/2).lathe("metal",[i.hullDark,i.metal],[[.32,0],[.32,1.7],[0,1.72]],9).pop(),t.push(-1,.72,.15,0,Kc/2).lathe("metal",i.metal,[[0,0],[.32,0]],9).pop(),t.cbox("paint",i.hullDark,1,.72,1,.52,.62,1.6,.05),t.cbox("cloth",i.cloth,.72,1.22,-.3,.55,.34,.8,.07),t.cbox("paint",i.hull,.78,1.22,1.25,.55,.3,.6,.05);for(let l of Xi)t.plan("paint",i.hullDark,[[l*.72,-3.75],[l*1.36,-3.55],[l*1.36,-.85],[l*.72,-.65]],[[1.3,0],[1.38,0],[1.42,.04]]),t.cbox("glow",i.tail,l*1.08,1.12,-4.12,.2,.1,.05,0),t.push(l*1.05,.3,-4,0,0,l*.12).cbox("dark",i.steel,0,0,0,.16,1,.18,0).pop(),t.cbox("dark",i.metal,l*1.12,.2,-4,.4,.1,.4,.03);t.push(0,1.05,-2.3).lathe("dark",[le.pitch,i.metal],[[.95,0],[.95,.22],[.7,.3]],12).pop(),[3.05,-1.45,-2.95].forEach((l,c)=>Xi.forEach(h=>{t.bone("wheel"+c+(h<0?"L":"R"),"root",h*1,.63,l);let u=h*(c?.82:.95);t.push(u,.63,l,0,0,-h*Kc/2).lathe("rubber",[le.rubber,le.rubber,i.metal],[[.63,0],[.63,.34],[.46,.42],[0,.34]],10).cbox("dark",i.steel,0,.34,0,.16,.07,.8,0).pop()})),t.bone("launcher","hull",0,1.35,-2.3),t.cbox("dark",i.deep,0,1.32,-2.75,1.5,.5,1.5,.08);for(let l of Xi)t.side("dark",i.metal,[[-3.75,1.4],[-2.2,1.4],[-2.9,2.3],[-3.6,2.3]],Math.min(l*.8,l*.98),Math.max(l*.8,l*.98));for(let l of Xi)t.tube("metal",i.steel,[l*.55,1.75,-2.25],[l*.55,3,-1.35],.09,.07,5);t.bone("box","launcher",0,1.8,-3.3),t.push(0,1.8-1.8*i.box,-3.3+3.3*i.box,0,0,0,i.box);let n=-4.05,s=-.35,r=1.32,a=1.55;t.side("paint",i.hullDark,[[n,a],[s-.1,a],[s-.1,a+1.42],[n,a+1.42]],-r,r,.07);for(let l of Xi)t.cbox("paint",i.hull,l*(r+.02),a+.5,-2.6,.1,.4,2.2,.03);t.plan("paint",e,$t(-1.08,1.08,-3.75,-1.95,.16).map(Vs(i.teamArea,0,-2.85)),[[a+1.39,0],[a+1.45,.03]]);for(let l of Xi)t.cbox("dark",i.metal,l*.98,a+1.4,-1.2,.12,.09,1.1,.02);t.cbox("dark",le.pitch,0,a+.1,s-.16,2.42,1.22,.1,0),t.cbox("dark",i.metal,0,a-.06,s-.62,2.78,1.56,.2,.05);let o=[];[5,4,5].forEach((l,c)=>{for(let h=0;h<l;h++)o.push([(h-(l-1)/2)*.49,a+.29+c*.42])});for(let[l,c]of o)t.push(l,c,s-.1,0,Kc/2).lathe("dark",[i.steel,le.pitch],[[.235*i.tube,.1],[.175*i.tube,.13],[0,-.02]],6,{off:.5}).pop();t.cbox("dark",le.pitch,0,a+.12,n-.06,2.2,1.15,.1,0);for(let l of Xi)t.cbox("dark",i.metal,l*1.05,a+1.4,n+.16,.26,.07,.26,0),t.push(l*1.05,a+1.46,n+.16).lathe("glow",i.warn,[[.1,0],[.09,.13],[0,.17]],6).pop(),t.halo(i.warn,i.warnHalo,l*1.05,a+1.55,n+.16,.45,.003);return t.pop(),t.occlude(.2).done("hard",{rest:{box:[-.5,0,0]},at:{muzzle:[0,.45*i.box,3.1*i.box],breech:[0,.45*i.box,-1.1*i.box]}})}var Jc={id:"unit.drone",note:"\u706F\u82AF\u5C0F\u961F\u7684\u65E0\u4EBA\u673A\uFF1A\u6D45\u8272\u5341\u5B57\u673A\u8EAB\u3001\u56DB\u4E2A\u5706\u5F62\u6868\u5F71\u3001\u80CC\u4E0A\u4E00\u6761\u961F\u4F0D\u8272\u3001\u673A\u8179\u4E00\u76CF\u6696\u767D\u706F\u3002\u5B83\u548C\u5C0F\u961F\u662F\u540C\u4E00\u4E2A\u6A21\u578B\uFF0C\u4E0D\u591A\u5360\u4E00\u6B21\u7ED8\u5236\uFF1B\u6539\u5B8C\u8981\u8FDE unit.wick \u4E00\u8D77\u91CD\u65B0\u70D8\u7119\u3002",params:{hull:{name:"\u673A\u8EAB",color:"gunPale"},arm:{name:"\u673A\u81C2",color:"gunGrey"},dark:{name:"\u7535\u673A\u3001\u955C\u5934\u3001\u67AA",color:"gunmetal"},blur:{name:"\u6868\u5F71",color:"rotorBlur"},lamp:{name:"\u673A\u8179\u706F",color:"droneLamp"},span:{name:"\u673A\u8EAB\u5BF9\u89D2\u5BBD\uFF08\u7C73\uFF09",v:1.9,min:1.2,max:3,step:.05},body:{name:"\u673A\u8EAB\u5927\u5C0F",v:1.15,min:.7,max:1.8,step:.05},rotor:{name:"\u6868\u5F71\u534A\u5F84\uFF08\u7C73\uFF09",v:.5,min:.3,max:.9,step:.01},blurK:{name:"\u6868\u5F71\u6D53\u6DE1",v:.32,min:0,max:1,step:.01},lampHalo:{name:"\u706F\u7684\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.05},lampSize:{name:"\u706F\u7684\u5149\u6655\u5927\u5C0F\uFF08\u7C73\uFF09",v:.34,min:.1,max:1,step:.01}}};function af(i,e,t,n,s,r,a){let o=e.span/2,l=o*.72,c=e.body;i.push(n,s,r),i.plan("paint",[e.hull,e.hull],[[-.2,.42],[.2,.42],[.27,.1],[.2,-.46],[-.2,-.46],[-.27,.1]].map(([h,u])=>[h*c,u*c]),a?[[-.1*c,0],[.14*c,.05]]:[[-.12*c,.04],[.04*c,0],[.16*c,.07]]),i.cbox("paint",t,0,.15*c,-.1*c,.16*c,.04,.5*c,0);for(let[h,u]of[[-1,1],[1,1],[-1,-1],[1,-1]])i.tube("metal",e.arm,[h*.16*c,.05,u*.2*c],[h*l,.08,u*l],.055,.04,3),a||i.push(h*l,.02,u*l).lathe("dark",[e.dark,e.dark],[[.09,0],[.08,.16],[0,.18]],4).pop(),i.decal(4,e.blur,e.blurK,h*l,.2,u*l,e.rotor,e.rotor);return i.cbox("dark",e.dark,0,-.26*c,.2*c,.2*c,.16*c,.22*c,0),a||i.tube("metal",e.dark,[.1,-.16*c,.2*c],[.1,-.16*c,.82*c],.035,.03,3),i.cbox("glowS",e.lamp,0,-.2*c,.33*c,.15,.11,.06,0),i.halo(e.lamp,e.lampHalo,0,-.14*c,.4*c,e.lampSize,.0016),i.pop()}var of=qc(Jc);function lf(i,{team:e,lite:t}){let n=new Ot;return n.bone("drone","root",0,0,0),af(n,i,e,0,0,0,t),n.occlude(.13,.6).done("hard",{at:{}})}var ib=[-1,1],yo=Math.PI,Gs=[[.5,2.5,0],[-2.75,-.1,1],[2.8,-.45,1],[-.65,-2.8,0]],d0=["gunner","rocketeer","operator","medic"],cf=[2.2,4.1,-1.3];function sb(i,e,t,n,s,r){let a=new ge(e),o=(c,h)=>[Math.cos(h/r*2*yo)*c,.07,Math.sin(h/r*2*yo)*c],l=[[t,0],[t,0],[t,0]];for(let c=0;c<r;c++)i.fxTri([o(n,c),o(s,c+1),o(s,c)],l,7,a),i.fxTri([o(n,c),o(n,c+1),o(s,c+1)],l,7,a)}function f0(i,e,t,n,s,r,a){let o=(c,h)=>new V(...t).addScaledVector(n,c).addScaledVector(s,h),l=(c,h,u,d)=>[[o(c,u),o(h,u),o(h,d),e],[o(c,u),o(h,d),o(c,d),e]];i.emit("cloth",[...l(-a,a,-r,r),...l(-r,-a,-a,a),...l(a,r,-a,a)])}function hf(i,{team:e,lite:t}){let n=new Ot,s=[],r=null,a=null,o=null,l=null,c=(...p)=>new V(...p),h=t?3:4,u=(p,g,m,f,x)=>(n.cbox("metal",i.gunBody,p,g-.08,m+.3*f,.14,.17,.78*f,0),x!==null&&!t&&n.cbox("dark",i.metal,p,g-.26,m+.3*f,.08,.2,.12,0),x&&!t&&n.cbox("dark",i.metal,p,g+.09,m+.3*f,.08,.08,.26,0),n.tube("metal",i.barrel,[p,g+.02,m+.68*f],[p,g+.02,m+1.28*f],.058,.05,3),[p,g+.02-1.36,m+1.3*f-.05]);Gs.forEach(([p,g],m)=>{let f=m===0,x=m===1,_=m===2,y=m===3,v="m"+m,E=f?i.gunnerWide:x?i.rocketSlim:1,S=i.helmet,b=i.gun,M=I=>I*E;n.push(p,0,g,0,0,0,i.size),n.bone(v,"root",0,0,0),n.shadow(0,0,.95,.95,.7),n.pool(i.lantern,i.lanternPool,0,-.25,1.6,1.6),sb(n,e,i.ring,.74,.86,t?8:12),n.bone(v+"body",v,0,0,0);for(let I of ib){let R=I<0?"L":"R",O=M(.15);n.bone(v+"thigh"+R,v+"body",I*.13,.9,0),n.loft("cloth",i.deep,[$t(I*O-.12,I*O+.12,-.13,.13),$t(I*O-.09,I*O+.09,-.1,.11)].map((P,U)=>P.map(([G,W])=>[G,U?.44:.98,W])),{cap:!1}),n.bone(v+"shin"+R,v+"thigh"+R,I*.14,.48,0),n.loft("cloth",i.deep,[$t(I*O-.1,I*O+.1,-.1,.1),$t(I*O-.075,I*O+.075,-.08,.08)].map((P,U)=>P.map(([G,W])=>[G,U?.1:.5,W])),{cap:!1}),t||n.cbox("rubber",le.pitch,I*O,0,.05,.18,.15,.37,0)}n.bone(v+"torso",v+"body",0,.92,0),n.loft("cloth",i.jacket,[$t(-M(.23),M(.23),-.16,.17),$t(-M(.27),M(.27),-.17,.18)].map((I,R)=>I.map(([O,P])=>[O,R?1.26:.84,P])),{cap:!1}),n.plan("cloth",[i.jacket,e],$t(-M(.49),M(.49),-.36,.3,.13),[[1.12,-.03],[1.46-.2*i.teamBand,.02],[1.54,.15]],{cap:i.jacket});let T=y?i.medicDark:i.helmetCol;if(n.push(0,0,.04).lathe("paint",[le.humanSkin,le.pitch,T,T],[[.12,1.48],[.17*S,1.62],[.29*S,1.66],[.23*S,1.66+.17*S],[0,1.66+.28*S]],t?5:6).pop(),y&&f0(n,i.cross,[0,1.7+.28*S,.04],c(1,0,0),c(0,0,-1),.26*S,.085*S),f)n.push(0,1.17,-.3,0,-yo/2).lathe("metal",[i.drum,i.drum,i.drumLid],[[.36*i.drumSize,0],[.4*i.drumSize,.1],[.36*i.drumSize,.26],[0,.28]],6,{flat:!0}).pop(),n.bone("belt",v+"torso",M(.34),1.08,-.36),n.tube("metal",i.brass,[M(.34),1.08,-.36],[M(.52),.98,.06],.065,.06,3),n.tube("metal",i.brass,[M(.52),.98,.06],[.32,1.14,.5],.06,.055,3),n.on(v+"torso");else if(_){n.cbox("paint",i.pack,0,1,-.38,.5,.5,.24,t?0:.05),n.tube("metal",i.steel,[-.18,1.45,-.4],[-.24,2.2,-.46],.026,.02,3),t||n.tube("metal",i.steel,[-.24,2.2,-.46],[-.42,1.5+i.aerial,-.8],.02,.014,3);let I=[[-.33,1.5+.66*i.aerial,-.63],[-.42,1.5+i.aerial,-.8],[-.5,1.5+.8*i.aerial,-1.5]].map(R=>c(...R));n.emit("cloth",[[I[0],I[1],I[2],e],[I[0],I[2],I[1],e]])}else if(y){let I=i.medicPack,R=.33*I,O=1.42-.74*I,P=1.5,U=-.2,G=U-.38*I;n.loft("cloth",i.medicDark,[[[-R,O,U],[R,O,U],[R,O,G-.06],[-R,O,G-.06]],[[-R,P,U],[R,P,U],[R,P,G+.08],[-R,P,G+.08]]],{cap:i.cross});let W=c(0,P-O,.14).normalize();f0(n,i.cross,[0,(O+P)/2,G+.01-.015],c(-1,0,0),W,R*.92,R*.3)}else n.cbox("cloth",i.pack,0,.92,-.32,.34,.5,.18,0);{let I=f?-M(.34):.24,R=f?-.34:-.5,O=f?1.6:1.34;y||(n.cbox("glowS",i.lantern,I,O,R,.12,.16,.12,0),t||n.cbox("dark",le.pitch,I,O+.16,R,.16,.05,.16,0),n.halo(i.lantern,i.lanternHalo,I,O+.08,R,i.lanternSize,.0024))}n.bone(v+"arms",v+"torso",0,1.36,.05);let C=(I,R,O)=>{n.tube("cloth",i.jacket,[I*M(.34),1.4,.02],R,.105,.085,h),n.tube("cloth",i.jacket,R,O,.085,.06,h)};if(f){C(-1,[-M(.44),1.14,.22],[-.02,1.2,.74]),C(1,[M(.46),1.08,.1],[.18,1.12,.34]),n.bone("rifle",v+"torso",.1,1.22,.3+.3),s[m]=u(.1,1.22,.3,b*.92,null);let I=.14,R=1.12,O=b,P=.42;n.bone("gat",v+"torso",I,R,P+.12),n.cbox("paint",i.gunBody,I,R-.17*O,P+.12,.3*O,.34*O,.62,t?0:.05),t||n.cbox("dark",i.metal,I,R+.17*O,P+.02,.08,.1,.34,0);let U=1.12*O,G=P+.43,W=.105*O;n.bone("barrels","gat",I,R,G);let se=t?3:6;for(let F=0;F<se;F++){let H=F/se*yo*2,Q=Math.cos(H)*W,ce=Math.sin(H)*W,B=t?1.6:1;n.tube("metal",F%2?i.barrel:i.metal,[I+Q,R+ce,G],[I+Q,R+ce,G+U],.05*O*B,.048*O*B,3,!t,le.pitch)}for(let F of t?[.93]:[.34,.93])n.tube("metal",i.steel,[I,R,G+U*F],[I,R,G+U*F+.07],W*1.5,W*1.5,t?5:6,F>.5,i.steel);a=[I,R-1.36,G+U],r=[I-.2*O,R-1.4,P+.1],n.bone("stand",v,I,0,1);let D=[I,.78,1];for(let[F,H]of[[-.5,.42],[.5,.42],[0,-.55]])n.tube("metal",i.metal,D,[I+F,0,1+H],.045,.03,3);t||n.cbox("dark",i.metal,I,.72,1,.16,.14,.2,0)}else if(x){C(1,[M(.46),1.1,.14],[.16,1.18,.36]),C(-1,[-M(.42),1.1,.2],[-.02,1.2,.3+.36*b]),n.bone("rifle1",v+"torso",.1,1.22,.3+.3),s[m]=u(.1,1.22,.3,b,null);let P=.34,U=1.62,G=-.95*i.tube,W=.82*i.tube,se=i.bore,D=t?5:6;n.bone("tube",v+"torso",P,U,.1),n.tube("paint",i.tubeCol,[P,U,G],[P,U,W],se,se,D),n.tube("dark",i.metal,[P,U,G],[P,U,G-.26],se,se*1.75,D,!0,le.pitch),t||(n.tube("paint",i.brass,[P,U,W*.28],[P,U,W*.28+.16],se*1.16,se*1.16,D),n.cbox("dark",i.metal,P-.14,U+.08,.3,.07,.2,.16,0)),n.cbox("dark",i.metal,.2,1.16,.34,.09,U-1.18,.11,0),t||n.cbox("dark",i.metal,.14,1.18,.76,.09,U-1.2,.1,0),n.bone("round","tube",P,U,W),n.push(P,U,W,0,yo/2).lathe("metal",[i.brass,i.brass,i.metal],[[se*.8,-.02],[se*1.75,.2],[se*1.5,.34],[0,.74]],D).pop(),o=[P,U-1.36,W+.6],l=[P,U-1.36,G-.3]}else{let I=b*(_?.8:.86),R=.1,O=1.22,P=.3;C(1,[M(.42),1.1,.14],[.14,1.16,.36]),_&&n.bone("sign",v+"arms",-.34,1.38,.04),C(-1,[-M(.4),1.1,.2],[-.02,1.2,.3+.36*I]),y?n.bone("rifle3",v+"torso",R,O,P+.3):n.on(v+"arms"),s[m]=u(R,O,P,I,y?null:!1)}{let I=[.1,1.12,.3+.85*b];n.on(v+"arms"),n.halo(of.lamp,i.torchGlow,...I,.16)}n.pop()});{let p=n.f,g=p.p.length/3,m=[0,1,3,0,3,2],f=new ge(e);for(let x=0;x<6;x+=3)n.fxTri(m.slice(x,x+3).map(_=>[Gs[_][0],.055,Gs[_][1]]),[0,1,2].map(()=>[i.field,0]),8,f);m.forEach((x,_)=>{p.i[(g+_)*4]=n.idx("m"+x)})}n.bone("drone","root",...cf),af(n,of,e,...cf,t);let d=p=>p.map(g=>g*i.size);return n.occlude(.13,.75).done("hard",{at:{size:i.size,muzzle:s.map(d),big:d(a),eject:d(r),tube:d(o),breech:d(l),perch:cf}})}var p0=[-1,1],Ws=Math.PI;function uf(i,{team:e}){let t=i.ductOut,n=i.duct,s=new Ot;s.bone("ground","root",0,0,0),s.shadow(0,0,4.4,2.6,.5),s.pool(i.beam,i.beamPool,0,2.2,4.4,4.4),s.bone("body","root",0,0,0);let r=(a,o,l,c,h=.32)=>{let u=c-l,d=l+u*.5;return[[-o*.55,l,a],[o*.55,l,a],[o,d-u*h*.5,a],[o,d+u*h*.35,a],[o*.5,c,a],[-o*.5,c,a],[-o,d+u*h*.35,a],[-o,d-u*h*.5,a]]};s.loft("paint",[i.hullDark,i.hull,i.hull,i.hullDark,i.hullDark,i.metal],[r(3.15,.16,-.42,-.12),r(2.7,.42,-.62,.12),r(1.5,.66,-.75,.66),r(-.3,.74,-.7,.78),r(-1.7,.5,-.42,.6),r(-2.5,.2,0,.42),r(-6.4,.09,.22,.4)]),s.loft("glass",le.glassDark,[[[-.24,.12,2.72],[.24,.12,2.72],[.45,.24,2.3],[.33,.72,1.5],[-.33,.72,1.5],[-.45,.24,2.3]],[[-.18,.22,2.6],[.18,.22,2.6],[.36,.36,2.2],[.25,.84,1.42],[-.25,.84,1.42],[-.36,.36,2.2]]]),s.plan("paint",e,[[-.3,.95],[.3,.95],[.36,-.9],[.12,-1.9],[-.12,-1.9],[-.36,-.9]].map(Vs(i.teamArea,0,-.4)),[[.74,0],[.84,.05]]),s.cbox("dark",le.pitch,0,.83,.55,.36,.1,.5,.02);for(let a of p0){let o=a*t;s.loft("paint",i.hullDark,[[-.55,.1,-.25,.1],[.55,.1,.55,.1]].map((l,c)=>{let h=c?a*.95:a*.5;return[[h,.05,.8-c*.25],[h,.38,.6-c*.2],[h,.38,-.75+c*.2],[h,.05,-.9+c*.25]]}),{cap:!1}),s.push(o,0,0),s.bone(a<0?"ductL":"ductR","body",0,0,0),s.lathe("paint",[i.hullDark,i.hull,e,i.deep,le.pitch],[[n-.14,-.34],[n,.02],[n-.05,.36],[n-.27,.46],[n-.36,.3],[n-.3,-.34]],22);for(let l=0;l<3;l++){let c=l*2*Ws/3+(a>0?.5:-.5)+Ws/2;s.tube("dark",i.metal,[0,-.12,0],[Math.cos(c)*(n-.3),-.12,Math.sin(c)*(n-.3)],.06,.05,4)}s.lathe("dark",[i.metal,i.metal],[[.26,-.3],[.3,.1]],8),s.cbox("glow",a<0?le.navRed:le.navWhite,a*(n+.02),.02,0,.1,.14,.24,0),s.halo(a<0?le.navRed:le.navWhite,i.navHalo,a*(n+.1),.09,0,.4,.003),s.pop(),s.bone(a<0?"rotorL":"rotorR",a<0?"ductL":"ductR",o,.16,0),s.push(o,.16,0);for(let l=0;l<4;l++){let c=l*Ws/2;s.push(0,0,0,c),s.loft("dark",i.metal,[[[.2,.09,-.1],[.2,.13,-.1],[.2,0,.14],[.2,-.04,.14]],[[n-.4,.05,-.17],[n-.4,.08,-.17],[n-.4,0,.16],[n-.4,-.03,.16]]]),s.pop()}s.lathe("dark",[i.steel,e],[[.3,-.02],[.24,.2],[0,.3]],8),s.decal(4,le.rotorBlur,.1,0,.1,0,n-.32,n-.32),s.pop(),s.on("body"),s.push(a*.1,.3,-6.05,0,0,-a*.75).loft("paint",i.hull,[[[-.03,0,.45],[.03,0,.45],[.03,0,-.4],[-.03,0,-.4]],[[-.03,1.25,-.25],[.03,1.25,-.25],[.03,1.25,-.75],[-.03,1.25,-.75]]]).pop(),s.cbox("paint",i.hullDark,a*.82,-.52,.1,.62,.12,.7,.03),s.push(a*1.12,-.8,-.85,0,Ws/2).lathe("paint",[i.hullDark,i.hull,i.hull,e,i.metal],[[0,0],[.24,.08],[.36,.3],[.36,1.55],[.36,1.75],[.33,1.8]],10).lathe("dark",le.pitch,[[.33,1.8],[0,1.77]],10).pop();for(let l=0;l<7;l++){let c=l*Ws/3,h=l?.21:0;s.push(a*1.12+Math.cos(c)*h,-.8+Math.sin(c)*h,.93,0,Ws/2).lathe("metal",i.steel,[[.085,0],[.07,.05]],6).pop()}}s.cbox("dark",le.pitch,0,-.86,1.15,.4,.16,.4,0),s.push(0,-.84,1.15,0,Ws).lathe("glow",i.beam,[[.17,0],[.15,.08],[0,.1]],8).pop(),s.bone("gun","body",0,-.62,2.1),s.push(0,-.95,2.1).lathe("dark",[le.pitch,i.metal,i.metal],[[0,0],[.2,.04],[.26,.2],[.2,.36]],8).pop();for(let a of p0)s.tube("metal",i.steel,[a*.09,-.8,2.2],[a*.09,-.8,3.9],.055,.045,5,!0,le.pitch);return s.bone("beam","root",0,-.8,1.15),s.shaft(i.beam,i.beamShaft,[0,-.8,1.15],[0,-1.8,1.15],.14,1,18),s.occlude(.2).done("hard",{at:{muzzle:[0,-.18,1.9],podL:[-1.12,-.8,1.1],podR:[1.12,-.8,1.1]}})}var ff=[-1,1];function df(){let i=new Ot,e=le.bruteSkin,t=le.bruteCloth;i.shadow(0,.15,1.7,1.35,.78),i.bone("hips","root",0,1.02,-.2).bone("spine","hips",0,1.2,-.15).bone("head","spine",0,1.95,.5);for(let s of ff){let r=s<0?"L":"R",a=s<0?1:1.12;i.bone("arm"+r,"spine",s*.8,1.98,.15).bone("fore"+r,"arm"+r,s*1.12*a,1.2,.38).bone("thigh"+r,"hips",s*.3,1,-.2).bone("shin"+r,"thigh"+r,s*.4,.55,-.02)}let n=[["hips",[-.18,1.02,-.24],[.18,1.02,-.24],.3,.3],["spine",[0,1.2,-.1],[0,1.5,.05],.4,.42,{sq:[1.15,1,1]}],["spine",[-.36,2,-.16],[.36,2.02,-.16],.47,.47],["spine",[0,2.3,-.3],[0,1.75,-.42],.3,.28],["head",[0,1.92,.5],[0,1.88,.8],.26,.21],["head",[0,1.88,.92],[0,1.72,1.04],.2,.15,{k:.07}]];for(let s of ff){let r=s<0?"L":"R",a=s<0?1:1.12;n.push(["spine",[s*.3,1.74,.3],[s*.5,1.8,.24],.26,.26],["spine",[s*.25,2.28,.14],[s*.7,2.18,.08],.22,.26],["arm"+r,[s*.84,2.05,.1],[s*.86,2.02,.12],.37,.37],["arm"+r,[s*.92,1.75,.22],[s*1.04,1.4,.34],.26,.22],["fore"+r,[s*1.08*a,1.24,.38],[s*1.14*a,.92,.5],.2,.33*a],["fore"+r,[s*1.14*a,.92,.5],[s*1.14*a,.55,.62],.33*a,.25*a],["fore"+r,[s*1.12*a,.38,.72],[s*1.08*a,.34,.82],.28*a,.26*a]);for(let o=0;o<3;o++)n.push(["fore"+r,[s*(.9+o*.2)*a,.32,.98],[s*(.9+o*.2)*a,.16,.92],.13,.12,{k:.05}]);n.push(["thigh"+r,[s*.28,1,-.22],[s*.42,.58,.02],.27,.19],["shin"+r,[s*.42,.52,0],[s*.44,.16,-.16],.18,.13],["shin"+r,[s*.44,.1,-.14],[s*.5,.08,.22],.13,.11])}i.sculpt(n,{cell:.115,tris:540,k:.1,soft:.06,paint:(s,r,a)=>{let o=/hips|thigh|shin/.test(a)&&s.y>.26&&s.y<1.25,l=a.startsWith("fore")&&s.y<.5;return[o?t:l?le.bruteFist:s.z<-.3&&Math.abs(s.x)<.28?le.bruteBack:e,o?[.8,0,.04,0]:[.42,0,.09,0]]}}),i.on("head");for(let s of ff)i.cbox("eye",le.bruteEye,s*.085,1.915,1.1,.04,.03,.04,0),i.push(s*.07,1.7,1.17).lathe("bone",le.bruteTooth,[[.03,0],[0,.1]],4).pop();return i.cbox("hide",le.maw,0,1.68,1.1,.24,.07,.1,0),i.done("brute")}var m0=[-1,1],rb=(i,e,t)=>i+(e-i)*Math.max(0,t);function pf(){let i=new Ot,e=le.spitSkin,t=[[.03,1.4,.2,.3],[-.13,1.18,.24,.27],[.16,1.1,.2,.22],[-.02,1,.3,.17],[0,2.02,.27,.2],[.06,1.9,.3,.17],[-.17,1.86,-.2,.17],[.16,1.64,-.24,.14]];i.shadow(0,0,.95,.85,.6),i.pool(le.acid,.07,0,.4,2.3,2.3),i.bone("hips","root",0,1.04,0).bone("spine","hips",0,1.1,-.05).bone("head","spine",0,1.95,-.02);let n=[["hips",[-.1,1.02,-.05],[.1,1.02,-.05],.13,.13],["spine",[0,1.1,-.08],[0,1.85,-.12],.13,.15],["spine",[-.3,1.84,-.08],[.3,1.84,-.08],.1,.1],["head",[0,1.95,-.05],[0,2.3,.06],.09,.1,{k:.06}],["head",[0,2.36,.06],[0,2.4,.26],.13,.09,{k:.05}],["head",[0,2.26,.12],[0,2.24,.3],.07,.055,{k:.03}]];t.forEach(([r,a,o,l],c)=>n.push([c===4||c===5?"head":"spine",[r,a,o],[r,a-l*.25,o],l,l*1.05,{k:.07}])),i.sculpt(n,{cell:.075,tris:350,k:.09,soft:.06,paint:(r,a)=>{let o=0;for(let[l,c,h,u]of t){let d=Math.hypot(r.x-l,r.y-c+u*.12,r.z-h)/u;o=Math.max(o,1-Math.abs(d-1)*3.2)}return o=Math.max(0,o)*rb(.95,.5,a.y),[o>.35?le.spitSac:e,[o>.35?.2:.48,0,.06,Math.min(.72,o)]]}});let s=(r,a,o,l,c)=>{i.on(r),i.tube("hide",e,a,o,l,c,5)};for(let r of m0){let a=r<0?"L":"R";i.bone("arm"+a,"spine",r*.34,1.84,-.08),i.bone("fore"+a,"arm"+a,r*.56,1.34,0),s("arm"+a,[r*.32,1.86,-.08],[r*.57,1.32,0],.085,.055),s("fore"+a,[r*.56,1.38,-.02],[r*.64,.78,.3],.062,.042),i.tube("hide",le.spitClaw,[r*.64,.82,.28],[r*.66,.5,.46],.07,.01,4),i.bone("thigh"+a,"hips",r*.12,1.04,-.04),i.bone("shin"+a,"thigh"+a,r*.22,.56,.12),s("thigh"+a,[r*.11,1.06,-.05],[r*.22,.52,.13],.1,.065),s("shin"+a,[r*.22,.58,.12],[r*.22,.06,-.08],.068,.045),i.cbox("hide",le.spitClaw,r*.2,0,.04,.12,.08,.3,0)}i.on("head");for(let r of m0)i.cbox("eye",le.spitEye,r*.06,2.42,.33,.035,.03,.03,0);return i.on("spine"),i.halo(le.acid,.13,0,1.5,.3,1,.006),i.done("spitter",{at:{muzzle:[0,.5,.3]}})}var qs=[-1,1],mf=Math.PI;function gf(i){let e=new Ot,t=Ft(11),n=new ge(i.hide),s=new ge(i.hideTop),r=new ge(i.fire).lerp(new ge(i.fireCore),.45);e.push(0,0,0,0,0,0,i.size),e.shadow(0,-2.5,9.5,13,.9),e.bone("floor","root",0,0,8.5),e.pool(i.fire,i.firePool,0,8.5,10.5,9.5),e.pool(i.fireCore,i.firePool*.55,0,8.6,6,5,.075),e.bone("hips","root",0,7,-8).bone("spine","hips",0,8.2,-5.5).bone("chest","spine",0,9.2,-1.5).bone("head","chest",0,12.5,3.2).bone("jaw","head",0,11.3,4.1);for(let m of qs){let f=m<0?"L":"R";e.bone("arm"+f,"chest",m*5,11.2,1.6).bone("fore"+f,"arm"+f,m*6.6,6.2,1.6).bone("hand"+f,"fore"+f,m*5.7,1.5,4.4).bone("thigh"+f,"hips",m*2.7,7,-8.2).bone("shin"+f,"thigh"+f,m*4,4.1,-6.2).bone("foot"+f,"shin"+f,m*3.7,1,-8.8)}let a=[["chest",[0,9.1,-1.2],[0,7.7,4],4.2,3.5,{sq:[1.1,1,1]}],["chest",[-2.4,11.3,-.9],[2.3,11.9,-.8],2.9,2.75],["spine",[0,9.9,-2.6],[0,8.4,-7],3.5,2.7],["hips",[-1.4,7.4,-8.4],[1.4,7.4,-8.4],2.5,2.5],["hips",[0,6.9,-10],[0,5.2,-12.6],2.1,1.1],["hips",[0,5.1,-12.6],[0,1.9,-16.8],1,.3,{k:.4}],["head",[0,12.7,2.8],[0,12.4,4.9],1.6,1.2],["head",[0,12.2,5.2],[0,11.7,7.2],.95,.6,{k:.4}],["head",[-1,13.1,4.6],[-.55,12.9,6],.5,.3,{k:.3}],["head",[1,13.1,4.6],[.55,12.9,6],.5,.3,{k:.3}],["jaw",[0,10.8,4.6],[0,10.4,6.6],.8,.45,{k:.3}]];for(let m of qs){let f=m<0?"L":"R",x=m<0?1.1:1;a.push(["arm"+f,[m*4.6,11.2,.9],[m*5.4,10.4,1.6],2.75*x,2.5*x],["arm"+f,[m*5.6,9.6,1.6],[m*6.5,6.6,1.6],2.05*x,1.35*x],["fore"+f,[m*6.6,6.2,1.6],[m*5.8,2.3,4.1],1.3*x,1.75*x],["hand"+f,[m*5.7,1.35,4.3],[m*5.6,.95,6.6],1.55*x,1*x],["thigh"+f,[m*2.7,7,-8.2],[m*4,4.3,-6.4],2.35,1.6],["shin"+f,[m*4,4.1,-6.2],[m*3.7,1.6,-8.5],1.4,1.1],["foot"+f,[m*3.7,1,-9],[m*3.9,.85,-6.6],1.15,.95])}let o=i.wound,l=[[[0,10.4,6.2],[0,8.6,7.6],.95*o,2.05*o],[[0,8.6,7.6],[0,5.1,7],2.05*o,.8*o]];for(let m of qs)for(let[f,x]of[[-2.4,.1],[-4.3,-.7]])l.push([[m*3.3,11.5+x,f],[m*4.45+m*x*.45,9.9+x,f+.1],.16*o,.42*o],[[m*4.45+m*x*.45,9.9+x,f+.1],[m*4.35+m*x*.45,8.2+x,f+.5],.42*o,.14*o]);let c=new V(0,7.2,9.6),h=new V;e.sculpt(a,{cell:.46,tris:i.tris,k:.9,ck:.35,cut:l,lump:i.lump,lumpF:.78,soft:.5,paint:(m,f,x,_)=>{let y=/chest|spine|head|jaw/.test(x),v=Math.max(0,1-Math.max(0,_)/1.9),E=(f.y>.45?s:n).clone();h.subVectors(c,m);let S=h.length(),b=m.z<.5,M=Math.max(0,f.dot(h)/S)/(1+(S/5)**2)**1.5*1.5*i.fireLit;return[E.lerp(r,Math.min(.34,M*.5)),[.88,0,i.edge+M*.55,y?v>(b?.9:.82)?1:v*(b?.4:.55):0]]}}),e.on("chest");for(let m of qs)for(let f=0;f<5;f++){let x=9.7-f*1.05,_=[1.5,2.5,2.9,2.6,1.9][f],y=[6.6,7,7.1,6.9,6.5][f],v=.3-f*.012,E=[m*_*.72,x-.05,y+1.25],S=[m*(.28+(f*7+(m>0?3:0))%4*.16),x-.5,y+1.55];e.tube("bone",i.rib,[m*_,x+.35,y-.2],E,v*1.2,v,4),e.tube("bone",i.rib,E,S,v,.07,4)}e.on("head");for(let m of qs)for(let f=0;f<3;f++)e.push(m*(.34+f*.16),11.5,7.1-f*.8,0,mf).lathe("bone",i.tooth,[[.17,0],[0,.75-f*.1]],4).pop();e.on("jaw");for(let m of qs)for(let f=0;f<2;f++)e.push(m*(.3+f*.14),10.75,6.5-f*.8).lathe("bone",i.tooth,[[.15,0],[0,.65]],4).pop();for(let m of qs){let f=m<0?"L":"R";e.on("hand"+f);for(let x of[-.95,0,.95])e.tube("bone",i.tooth,[m*5.6+x,.8,7-Math.abs(x)*.4],[m*5.6+x*1.35,.08,8.5-Math.abs(x)*.5],.36,.05,4)}[["chest",-1.4,13.6,-.9,-.15,.25,3.6,2.6],["chest",1.9,13.5,-.2,.2,-.35,2.8,3],["armL",-5.2,13.6,.9,.1,.5,3,2.6],["armR",5.5,13,1.1,.15,-.55,2.7,2.4],["armL",-7,11.2,1.2,.1,1.1,2.4,2.3],["armR",7,10.6,1.7,.2,-1.15,2.2,2],["spine",-.9,12.6,-3.9,-.35,.2,2.8,2.6],["spine",1.3,11.5,-5.9,-.35,-.3,2.6,2.3],["hips",-.7,9.8,-8.4,-.3,.25,2.7,2.2],["hips",.9,8.7,-10.4,-.6,-.2,2,1.9],["head",0,14.1,3.2,.15,.06,1.8,1.7],["foreL",-7.4,5,2.2,.3,1.35,1.9,1.7],["foreR",7,4.6,2.5,.3,-1.3,1.7,1.6]].forEach(([m,f,x,_,y,v,E,S],b)=>{e.on(m).push(f,x,_,t()*.8-.4,y,v);let M=.25+t()*.3;e.plan("conc",b%3?i.slab:i.slabPale,[[-E/2+M,-S/2],[E/2,-S/2+M*.6],[E/2-M*.7,S/2],[-E/2,S/2-M]],[[-.75,-.1],[.34,0],[.5,.16]]),(b===1||b===6)&&e.cbox("conc",i.lane,.1,.5,0,.34,.05,S*.78,0),e.pop()});let d=[["chest",-.9,13.2,-1.6,-.18,-.42,8,2],["chest",1.1,13.4,-1.2,.22,-.3,8.8,0],["chest",.1,13.4,.4,.02,.06,6.6,1],["chest",2.8,13,.3,.5,-.05,7.2,2],["chest",-2.8,13.2,.2,-.52,.02,7.8,0],["chest",2.4,12.6,-2.6,.42,-.8,7.2,1],["chest",-2.4,12.8,-2.4,-.5,-.72,7.4,1],["armL",-5.4,12.8,.2,-.5,-.3,6.4,2],["armR",5.6,12.4,.4,.48,-.25,6.6,0],["armR",6,11.8,2.2,.5,.5,4.8,1],["armL",-5.6,12.2,2.4,-.5,.55,5,0],["spine",.5,11.9,-4.8,.16,-.85,6.4,0],["spine",-1.4,11.2,-5.6,-.42,-.95,5.8,2],["hips",.9,9.6,-8.4,.3,-1.05,5,1],["hips",-.6,8.6,-10.2,-.2,-1.2,4.2,2]],p=i.lampThick;d.slice(0,i.lamps).forEach(([m,f,x,_,y,v,E,S],b)=>{let M=`lamps${S}${m}`;if(!e.bones.some(F=>F.name===M)){let F=e.bones[e.idx(m)].at;e.bones.push({name:M,parent:e.idx(m),at:F.clone()})}e.on(M);let T=E*i.lampLength,C=Math.hypot(y,1,v),I=[y/C,1/C,v/C],R=(F,H=0)=>I.map((Q,ce)=>[f,x,_][ce]+Q*F+(ce===1?0:[y,0,v][ce]*H)),O=1.9+t()*.8,P=R(T*.62),U=R(T,.1),G=Math.atan2(v+(t()-.5)*1.6,y+(t()-.5)*1.6),W=Math.abs(U[0])>6.5?(v>.2?1:-1)*(mf/2-Math.sign(U[0])*.25):G,se=[U[0]+Math.cos(W)*O,U[1]+(b%3?.5:-.9),U[2]+Math.sin(W)*O],D=b%4?i.pole:i.poleRust;e.tube("metal",D,R(-1.6),P,.24*p,.18*p,4),e.tube("metal",D,P,U,.18*p,.15*p,4),e.tube("metal",D,U,se,.14*p,.11*p,4),e.push(...se,-W+mf/2,b%3?0:.5,0).cbox("metal",i.lampHead,0,-.18,.6,.75,.34,1.8,0).pop()}),e.on("chest");for(let[m,f,x]of[[[-5.6,17,.2],[-3.6,13.8,-1.2],[-.8,18.6,-3.2]],[[1.6,19.4,-2.6],[3,14.8,-2],[6.2,17.2,.2]]]){let _=y=>m.map((v,E)=>v*(1-y)**2+2*f[E]*y*(1-y)+x[E]*y*y);for(let y=0;y<4;y++)e.tube("dark",i.cable,_(y/4),_((y+1)/4),.09,.09,3)}let g=m=>m.map(f=>f*i.size);return e.done("boss",{at:{size:i.size,muzzle:g([0,-1,3.8]),furnace:g([0,-1.6,9.2]),fire:i.fire}})}var jc=[-1,1],bo=Math.PI,Qc=le.flood;function xf(i,{w:e,st:t}){let n=new Ot,s=Ft(71),r=e/2,a=t===2?e*.24:t===1?1.5:0,o=t===1?-e*.1:0,l=(g,m=.5)=>a&&Math.abs(g-o)<a+m-.5,c=[le.sandA,le.sandB,le.sandC],h=(g,m,f,x=0,_=0)=>n.scaled(g,m,f,.92,.95,.56,y=>y.lathe("cloth",s.pick(c),[[.44,0],[.5,.12],[.38,.27],[0,.31]],6),x+s.range(-.1,.1),_),u=(g,m,f,x,_,y=0)=>{n.push(g,y,m,f,x,_).side("conc",le.jersey,[[-.36,0],[.36,0],[.34,.22],[.15,.42],[.11,1],[-.11,1],[-.15,.42],[-.34,.22]],-1.15,1.15,.03),n.cbox("paint",le.hazard,0,.62,.13,.5,.16,.05,0),n.cbox("paint",le.hazardPale,.5,.62,.13,.5,.16,.05,0),n.cbox("paint",le.hazardPale,-.5,.62,.13,.5,.16,.05,0),n.pop()},d=Math.floor(e/2.55);for(let g=0;g<d;g++){let m=(g-(d-1)/2)*2.55,f=l(m,1.2);if(t===2&&f){g%2&&u(m*1.1,-1.6-s()*1.5,s.range(-1,1),bo/2*.98,0,.35);continue}if(t===1&&f){u(m+.2,.1,.75,.25,0);continue}u(m,1.25,t?s.range(-.16,.16):s.range(-.03,.03),0,0)}for(let g=0;g<4;g++)for(let m=-r+.6+g%2*.42;m<r-.4;m+=.86){let f=Math.abs(m)>r*.52?4:Math.abs(m)>r*.2?3:2;if(!(g>=f||m>r*.22&&m<r*.22+4.6)){if(l(m,g*.5)){(t===1?s()<.5:s()<.35)&&h(m+s.range(-1,1),0,s.range(-2.6,2.4),s()*3);continue}t===1&&g===f-1&&s()<.45||(h(m,g*.27,.1+s.range(-.05,.05)),g===0&&h(m+.3,0,-.5))}}let p=r*.22+2.35+(t===2?1.6:0);n.push(p,0,t===2?-1.3:-.1,bo/2+(t?.3:.06)+(t===2?.6:0),t===1?.06:0,t?-.12:0),n.side("paint",[le.wreckDark,le.wreck,le.wreckDark],[[-2.15,.38],[2.1,.38],[2.2,.7],[2.05,.95],[.95,1.06],[-1.75,1.08],[-2.2,.95]],-.92,.92,.08),n.plan("glass",le.glassDark,$t(-.8,.8,-1.6,.85),[[1.05,0],[1.42,.2]]),n.plan("paint",le.wreck,$t(-.62,.62,-1.42,.5,.1),[[1.4,0],[1.5,.04]]),n.cbox("dark",le.wreckRust,0,1,1.45,1.3,.06,.9,0);for(let g of jc)for(let m of[-1.35,1.35])n.push(g*.7,.33,m,0,0,-g*bo/2).lathe("rubber",[le.rubber,le.steel],[[.34,0],[.34,.22],[0,.2]],8).pop();for(let g of jc)n.cbox("dark",le.steel,g*.68,.62,2.12,.34,.16,.08,0),n.cbox("dark",le.wreckTail,g*.72,.68,-2.14,.3,.14,.08,0);n.pop();for(let g of[-r*.62,-r*.02,r*.6]){if(t===2&&Math.abs(g)<r*.3)continue;let m=t?s.range(-.8,.8):0;n.push(g+m,.62,3.1+m*.4,s.range(0,1.5),t?s.range(-.5,.5):0);for(let[f,x]of[[[-.7,-.6,-.4],[.7,.6,.4]],[[.7,-.6,-.4],[-.7,.6,.4]],[[0,-.5,.8],[0,.6,-.8]]])n.tube("metal",le.crossRust,f,x,.09,.09,4,!0);n.pop()}for(let g=-r+.4;g<r-.5;g+=.28*.5){if(l(g,.9))continue;let m=E=>{let S=E/.75*bo*2,b=t?.15*Math.sin(E*2):0;return[E+.1*Math.sin(S*2),1.34+b+Math.cos(S)*.36,1.3+Math.sin(S)*.36]},f=m(g),x=m(g+.14),_=.016,y=f.map((E,S)=>new V(...f)),v=[new V(...f),new V(...x),new V(x[0],x[1]+_,x[2]+_),new V(f[0],f[1]+_,f[2]+_)];n.emit("metal",[[v[0],v[1],v[2],le.wire],[v[0],v[2],v[3],le.wire],[v[0],v[2],v[1],le.wire],[v[0],v[3],v[2],le.wire]])}if(t<2)for(let[g,m]of[[-r*.36,-1.35],[-r*.36+.75,-1.5]])n.push(g,t?.3:0,m,.4,t&&g<-r*.33?bo/2:0).lathe("metal",[le.drumRust,le.drumRustLight,le.drumRust,le.drumLid],[[.3,0],[.3,.42],[.32,.45],[.3,.88],[0,.86]],9).pop();for(let g of jc){let m=t===2||t===1&&g<0,f=t===2?g<0?1.35:.5:t===1&&g<0?.22:0;n.push(g*(r-.1),0,-.55,0,t===2&&g<0?-f:0,t===2&&g<0?0:g*f),n.cbox("conc",le.mastFoot,0,0,0,.7,.3,.7,.05),n.tube("dark",le.gunmetal,[0,.3,0],[0,5.5,0],.1,.075,6),n.cbox("dark",le.gunmetal,0,5.4,0,1.5,.1,.1,0);for(let x of jc)n.push(x*.45,5.45,.06,0,.5).cbox("dark",le.gunmetal,0,0,0,.66,.46,.24,.05),n.cbox(m?"glass":"glow",m?le.glassDark:Qc,0,.05,.13,.54,.34,.03,0),n.pop();m||(n.halo(Qc,.8,0,5.65,.35,1.3,.007),n.shaft(Qc,.07,[0,5.6,.3],[-g*e*.16,.2,17],.5,5,16)),n.pop(),m||n.throwLight(Qc,.13,g*r*.6,3,r*.75,24)}if(n.shadow(0,.4,r+.6,2.4,t===2?.3:.55),t===2)for(let g=0;g<26;g++){let m=s.range(-r*.8,r*.8);n.push(m,0,s.range(-3,3.2),s()*3,s.range(-.3,.3)).cbox(s()<.6?"conc":"dark",s.pick([le.debrisA,le.debrisB,le.debrisC]),0,0,0,s.range(.15,.55),s.range(.08,.28),s.range(.15,.5),0).pop()}return n.occlude(.25,.7).done()}var ab=[-1,1],ob=Math.PI,lb=le.relayLit,cb=le.relayOut;function vf(){let i=new Ot,e=le.boxGrey,t=le.boxGreyDark;i.shadow(0,0,1.2,.9,.6),i.cbox("conc",le.boxPlinth,0,0,0,1.5,.18,.85,.03),i.cbox("paint",[e,t],0,.18,0,1.25,1.4,.58,.05),i.plan("paint",t,$t(-.7,.7,-.36,.4),[[1.56,0],[1.62,0],[1.7,.12]],{cap:e});for(let n of ab){i.cbox("paint",le.boxDoor,n*.3,.3,.3,.54,1.16,.03,0);for(let s=0;s<3;s++)i.cbox("dark",le.pitch,n*.3,1.12+s*.08,.32,.34,.03,.02,0)}i.cbox("metal",le.steel,.07,.8,.33,.05,.22,.05,0),i.cbox("paint",le.boxSign,-.3,.62,.32,.2,.2,.012,0),i.push(.95,0,-.05).lathe("dark",[le.gunmetal,le.gunmetal,le.gunmetal],[[.17,0],[.17,.3],[.07,.38],[.055,4.7]],7).pop(),i.tube("dark",le.gunmetal,[.95,.5,-.05],[.6,.5,-.05],.05,.05,5),i.push(.95,4.7,-.05).lathe("dark",le.gunmetal,[[.05,0],[.2,.06],[.2,.1]],8).pop(),i.push(.95,5.2,-.05).lathe("dark",[le.gunmetal,le.hullDeep],[[.27,0],[.08,.16],[0,.18]],8).pop();for(let n=0;n<4;n++){let s=n*ob/2+.4;i.tube("dark",le.gunmetal,[.95+Math.cos(s)*.2,4.78,-.05+Math.sin(s)*.2],[.95+Math.cos(s)*.2,5.22,-.05+Math.sin(s)*.2],.015,.015,3)}for(let[n,s]of[["lit",lb],["dark",cb]])i.bone(n,"root",.95,5,-.05),i.push(.95,4.8,-.05).lathe("glow",s,[[.13,0],[.16,.2],[.11,.4],[0,.42]],7).pop(),i.cbox("glow",s,.3,1.36,.325,.12,.05,.02,0),i.halo(s,n==="lit"?.9:.75,.95,5,-.05,1.2,.011),i.pool(s,.17,.7,.2,4,4,.2);return i.occlude(.14).done()}var g0=Math.PI;function _f(i,{r:e,y:t}){let n=new Ot,s=(o,l)=>[Math.sin(o)*l,t+.03,Math.cos(o)*l],r=o=>new ge(le.markAmber).multiplyScalar(o),a=(o,l,c,h,u,d=1)=>{for(let p=0;p<d;p++){let g=o+(l-o)*p/d,m=o+(l-o)*(p+1)/d;n.fxTri([s(g,c),s(m,c),s(m,h)],[[0,0],[0,0],[0,0]],6,u),n.fxTri([s(g,c),s(m,h),s(g,h)],[[0,0],[0,0],[0,0]],6,u)}};for(let o=0;o<30;o++){let l=o/30*g0*2,c=g0/30,h=.74;a(l-c,l+c,e,e+.16,r(.55),2);let u=c*h;a(l-u,l-u+.012,e+.5,e+2.6,r(.34)),a(l+u-.012,l+u,e+.5,e+2.6,r(.34)),a(l-u,l+u,e+2.6,e+2.72,r(.34)),n.fxTri([s(l-u*.4,e+1.3),s(l+u*.4,e+1.3),s(l,e+1.95)],[[0,0],[0,0],[0,0]],6,r(.22)),n.push(...s(l,e-.3),l).cbox("dark",le.gunmetal,0,-.03,0,.34,.1,.2,0).cbox("glowS",le.markAmber,0,.07,0,.2,.02,.09,0).pop()}return n.done()}var x0={id:"unit.anvil",note:"\u94C1\u7827\uFF1A\u5C65\u5E26\u70AE\u8F66\uFF0C\u5835\u8DEF\u53E3\u3002\u53C8\u5BBD\u53C8\u65B9\uFF0C\u957F\u70AE\u4F38\u51FA\u8F66\u5934\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},cloth:{name:"\u5E06\u5E03",color:"canvas"},lamp:{name:"\u8F66\u706F",color:"headlight"},tail:{name:"\u5C3E\u706F",color:"tailRed"},turret:{name:"\u70AE\u5854\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},gunLength:{name:"\u70AE\u7BA1\u957F\u5EA6",v:1,min:.6,max:1.5,step:.01},gunThick:{name:"\u70AE\u7BA1\u7C97\u7EC6",v:1,min:.6,max:1.8,step:.01},skirt:{name:"\u4FA7\u88D9\u677F\u9AD8\u5EA6",v:1,min:.5,max:1.3,step:.01},teamArea:{name:"\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:1.6,step:.01},lampHalo:{name:"\u8F66\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},lampThrow:{name:"\u8F66\u706F\u7167\u5730\u4EAE\u5EA6",v:.34,min:0,max:1,step:.01},tailPool:{name:"\u5C3E\u706F\u7167\u5730\u4EAE\u5EA6",v:.07,min:0,max:.5,step:.01}}};var v0={id:"unit.rain",note:"\u8FDE\u67B7\uFF1A\u516D\u8F6E\u706B\u7BAD\u8F66\u3002\u7EC6\u957F\u5361\u8F66\uFF0C\u540E\u9762\u4E00\u4E2A\u62AC\u8D77\u4E00\u89D2\u7684\u65B9\u5F62\u53D1\u5C04\u7BB1\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},cloth:{name:"\u5E06\u5E03",color:"canvas"},lamp:{name:"\u8F66\u706F",color:"headlight"},tail:{name:"\u5C3E\u706F",color:"tailRed"},warn:{name:"\u8B66\u793A\u706F",color:"warnAmber"},box:{name:"\u53D1\u5C04\u7BB1\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},tube:{name:"\u53D1\u5C04\u7BA1\u7C97\u7EC6",v:1,min:.6,max:1.15,step:.01},teamArea:{name:"\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:1.4,step:.01},lampHalo:{name:"\u8F66\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},lampThrow:{name:"\u8F66\u706F\u7167\u5730\u4EAE\u5EA6",v:.32,min:0,max:1,step:.01},warnHalo:{name:"\u8B66\u793A\u706F\u5149\u6655\u4EAE\u5EA6",v:.7,min:0,max:2,step:.01},warnPool:{name:"\u8B66\u793A\u706F\u7167\u5730\u4EAE\u5EA6",v:.13,min:0,max:.6,step:.01}}};var _0={id:"unit.wick",note:"\u706F\u82AF\uFF1A\u56DB\u4E2A\u4EBA\u3002\u673A\u67AA\u624B\u80CC\u52A0\u7279\u6797\u548C\u5706\u5F39\u9F13\uFF1B\u706B\u7BAD\u624B\u80CC\u4E00\u6839\u6BD4\u4EBA\u8FD8\u957F\u7684\u53D1\u5C04\u7B52\uFF1B\u65E0\u4EBA\u673A\u64CD\u4F5C\u5458\u80CC\u7535\u53F0\uFF0C\u5929\u7EBF\u4E0A\u6709\u4E00\u5C0F\u9762\u961F\u4F0D\u8272\u7684\u65D7\uFF1B\u533B\u7597\u5175\u6DF1\u8272\u5934\u76D4\u3001\u6DF1\u8272\u65B9\u80CC\u5305\uFF0C\u4E0A\u9762\u90FD\u662F\u767D\u5341\u5B57\u3002",params:{jacket:{name:"\u519B\u670D",color:"hullOlive"},deep:{name:"\u88E4\u5B50",color:"hullOliveDark"},helmetCol:{name:"\u5934\u76D4",color:"helmetPale"},pack:{name:"\u80CC\u5305\u3001\u7535\u53F0",color:"canvas"},metal:{name:"\u67AA\u7684\u6697\u90E8",color:"gunmetal"},gunBody:{name:"\u67AA\u8EAB",color:"gunGrey"},barrel:{name:"\u67AA\u7BA1",color:"gunPale"},steel:{name:"\u5929\u7EBF\u3001\u7B8D",color:"steel"},drum:{name:"\u673A\u67AA\u624B\u80CC\u4E0A\u7684\u5F39\u9F13",color:"steel"},drumLid:{name:"\u5F39\u9F13\u76D6",color:"gunmetal"},brass:{name:"\u5F39\u94FE\u3001\u706B\u7BAD\u5F39\u5934",color:"brass"},lantern:{name:"\u63D0\u706F",color:"lantern"},tubeCol:{name:"\u706B\u7BAD\u7B52",color:"gunGrey"},medicDark:{name:"\u533B\u7597\u5175\u7684\u5934\u76D4\u548C\u80CC\u5305",color:"hullDeep"},cross:{name:"\u767D\u5341\u5B57",color:"medicWhite"},size:{name:"\u4EBA\u7684\u5927\u5C0F\uFF081 = \u771F\u4EBA\uFF09",v:1.25,min:1,max:1.6,step:.01},helmet:{name:"\u5934\u76D4\u5927\u5C0F",v:1.06,min:.8,max:1.6,step:.01},gun:{name:"\u67AA\u7684\u5927\u5C0F",v:1.3,min:.8,max:1.6,step:.01},gunnerWide:{name:"\u673A\u67AA\u624B\u7684\u5BBD\u5EA6",v:1.22,min:1,max:1.6,step:.01},rocketSlim:{name:"\u706B\u7BAD\u624B\u7684\u5BBD\u5EA6",v:.86,min:.7,max:1.2,step:.01},drumSize:{name:"\u5F39\u9F13\u5927\u5C0F",v:1.05,min:.7,max:1.5,step:.01},tube:{name:"\u706B\u7BAD\u7B52\u957F\u5EA6",v:1,min:.7,max:1.5,step:.01},bore:{name:"\u706B\u7BAD\u7B52\u7C97\u7EC6\uFF08\u7C73\uFF09",v:.115,min:.06,max:.2,step:.005},medicPack:{name:"\u533B\u7597\u80CC\u5305\u5927\u5C0F",v:1,min:.7,max:1.4,step:.01},torchGlow:{name:"\u624B\u7535\u706F\u5934\u5149\u6655",v:.5,min:0,max:2,step:.05},aerial:{name:"\u64CD\u4F5C\u5458\u5929\u7EBF\u957F\u5EA6\uFF08\u7C73\uFF09",v:1.5,min:.6,max:2.4,step:.01},teamBand:{name:"\u80A9\u4E0A\u961F\u4F0D\u8272\u7684\u9AD8\u5EA6",v:1,min:.4,max:1.9,step:.01},lanternHalo:{name:"\u63D0\u706F\u5149\u6655\u4EAE\u5EA6",v:.8,min:0,max:3,step:.01},lanternSize:{name:"\u63D0\u706F\u5149\u6655\u5927\u5C0F\uFF08\u7C73\uFF09",v:.3,min:.1,max:1,step:.01},lanternPool:{name:"\u63D0\u706F\u7167\u5730\u4EAE\u5EA6",v:.05,min:0,max:.6,step:.01},ring:{name:"\u811A\u4E0B\u961F\u4F0D\u8272\u5706\u73AF\u7684\u6D53\u6DE1",v:.08,min:0,max:1,step:.01},field:{name:"\u56DB\u4EBA\u4E4B\u95F4\u961F\u4F0D\u8272\u7684\u6D53\u6DE1",v:.015,min:0,max:.3,step:.005}}};var y0={id:"unit.owl",note:"\u6E38\u96BC\uFF1A\u53CC\u6DB5\u9053\u65CB\u7FFC\u673A\u3002\u4E24\u4E2A\u5927\u6DB5\u9053\u52A0\u4E00\u6839\u7EC6\u5C3E\u6881\uFF0C\u673A\u5934\u63A2\u7167\u706F\u659C\u7740\u7167\u5411\u524D\u65B9\u7784\u51C6\u7684\u5730\u65B9\uFF0C\u4E0D\u5782\u76F4\u5411\u4E0B\u3002",params:{hull:{name:"\u8F66\u4F53\u4E3B\u8272",color:"hullOlive"},hullDark:{name:"\u8F66\u4F53\u6697\u9762",color:"hullOliveDark"},deep:{name:"\u8F66\u4F53\u6700\u6697\u5904",color:"hullDeep"},metal:{name:"\u67AA\u70AE\u548C\u652F\u67B6",color:"gunmetal"},steel:{name:"\u88F8\u94A2",color:"steel"},beam:{name:"\u63A2\u7167\u706F",color:"searchlight"},duct:{name:"\u6DB5\u9053\u534A\u5F84\uFF08\u7C73\uFF09",v:2.2,min:1.6,max:2.6,step:.01},ductOut:{name:"\u6DB5\u9053\u79BB\u673A\u8EAB\u7684\u8DDD\u79BB\uFF08\u7C73\uFF09",v:2.6,min:2.2,max:3.4,step:.01},teamArea:{name:"\u673A\u80CC\u961F\u4F0D\u8272\u9762\u79EF",v:1,min:.4,max:2,step:.01},navHalo:{name:"\u822A\u706F\u5149\u6655\u4EAE\u5EA6",v:.6,min:0,max:2,step:.01},beamPool:{name:"\u63A2\u7167\u706F\u7167\u5730\u4EAE\u5EA6",v:.34,min:0,max:1,step:.01},beamShaft:{name:"\u5149\u67F1\u4EAE\u5EA6",v:.17,min:0,max:.3,step:.005}}};var b0={id:"foe.boss",note:"\u566C\u706F\u8005\uFF1A\u56DB\u80A2\u7740\u5730\u7684\u9ED1\u5C71\uFF0C\u80A9\u9AD8 14 \u7C73\u3001\u957F 26 \u7C73\u3002\u80CC\u4E0A\u63D2\u7740\u62D4\u4E0B\u6765\u7684\u8DEF\u706F\uFF0C\u957F\u7740\u788E\u8DEF\u9762\uFF1B\u5589\u5499\u5230\u809A\u5B50\u88C2\u5F00\uFF0C\u91CC\u9762\u662F\u7089\u706B\u3002",params:{hide:{name:"\u76AE",color:"bossHide"},hideTop:{name:"\u671D\u4E0A\u7684\u76AE",color:"bossHideTop"},rib:{name:"\u808B\u6761",color:"bossRib"},tooth:{name:"\u7259\u548C\u722A",color:"bossTooth"},slab:{name:"\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u9762",color:"bossSlab"},slabPale:{name:"\u957F\u8FDB\u80CC\u91CC\u7684\u8DEF\u7F18\u77F3",color:"bossSlabPale"},lane:{name:"\u8DEF\u9762\u4E0A\u7684\u8F66\u9053\u7EBF",color:"bossLane"},pole:{name:"\u706F\u6746",color:"bossPole"},poleRust:{name:"\u9508\u706F\u6746",color:"bossPoleRust"},lampHead:{name:"\u706D\u4E86\u7684\u706F\u5934",color:"bossLampHead"},cable:{name:"\u65AD\u7535\u7EBF",color:"bossCable"},fire:{name:"\u7089\u706B",color:"furnace"},fireCore:{name:"\u7089\u706B\u7167\u5728\u5730\u4E0A\u7684\u4E2D\u5FC3",color:"lantern"},size:{name:"\u6574\u4F53\u5927\u5C0F\uFF081 = \u80A9\u9AD8 14 \u7C73\uFF09",v:1,min:.7,max:1.3,step:.01},lamps:{name:"\u80CC\u4E0A\u706F\u6746\u6570\u91CF",v:15,min:0,max:15,step:1},lampLength:{name:"\u706F\u6746\u957F\u5EA6",v:1,min:.5,max:1.6,step:.01},lampThick:{name:"\u706F\u6746\u7C97\u7EC6",v:1,min:.5,max:2,step:.01},wound:{name:"\u80F8\u53E3\u88C2\u53E3\u5BBD\u5EA6",v:1,min:.6,max:1.5,step:.01},firePool:{name:"\u7089\u706B\u7167\u5730\u4EAE\u5EA6",v:.42,min:0,max:1.5,step:.01},fireLit:{name:"\u7089\u706B\u7167\u5728\u56DB\u80A2\u5185\u4FA7\u7684\u4EAE\u5EA6",v:.4,min:0,max:2,step:.01},edge:{name:"\u6697\u5904\u7684\u8F6E\u5ED3\u4EAE\u5EA6",v:.14,min:0,max:.6,step:.01},lump:{name:"\u76AE\u80A4\u8D77\u4F0F",v:.3,min:0,max:.6,step:.01},tris:{name:"\u8EAB\u4F53\u7684\u4E09\u89D2\u5F62\u4E0A\u9650",v:4850,min:800,max:5400,step:10}}};var M0={"unit.anvil":[sf,x0],"unit.rain":[rf,v0],"unit.wick":[hf,_0],"unit.owl":[uf,y0],"unit.drone":[lf,Jc],"foe.brute":[df],"foe.spitter":[pf],"foe.boss":[gf,b0],"prop.barricade":[xf],"prop.relay":[vf],"landmark.respawn":[_f]};function S0(i,e={},t){let[n,s]=M0[i];return n(qc(s,t),e)}var R0=1,mb=4095,gb=5e3,xb=4e3,vb=5e3;var w0=i=>i>>>1^-(i&1);var _b=i=>{let{team:e,...t}=i;return JSON.stringify(t)};function E0(i,e,t,n){let{n:s,at:r}=i,a=(c,h,u=s)=>e[c+h]|e[c+u+h]<<8,o=(c,h,u,d,p)=>{let g=r[c+d],m=0;for(let f=0;f<s;f++)m=m+w0(a(g,f))<<16>>16,h[f*u+d]=p(m)},l=n.get(i);if(!l){let c=new Tt,h=(y,v,E,S=!1)=>c.setAttribute(y,new Et(v,E,S)),u=new Float32Array(s*3),d=t?3:4,p=new Float32Array(s*d),g=new Uint8Array(s*4),m=new Uint8Array(s*4);for(let y=0;y<3;y++)o("p",u,3,y,v=>v*i.step);if(h("position",u,3),t){let y=new Float32Array(s*3);for(let v=0;v<3;v++)o("n",y,3,v,E=>E/vb);h("normal",y,3)}else{let y=new Int8Array(s*4);for(let v=0;v<3;v++)for(let E=0;E<s;E++)y[E*4+v]=e[r["n"+v]+E]<<24>>24;h("normal",y,4,!0)}for(let y=0;y<d;y++)o("e",p,d,y,v=>v/(t?xb:gb));h(t?"aF":"aS",p,d);for(let y=0;y<4;y++)for(let v=0;v<s;v++)g[v*4+y]=e[r["i"+y]+v],m[v*4+y]=e[r["w"+y]+v];h("skinIndex",g,4),h("skinWeight",m,4,!0);let f=new Uint16Array(i.i),x=0;for(let y=0;y<i.i;y++){let v=x-a(r.index,y,i.i)&65535;f[y]=v,v===x&&x++}c.setIndex(new Et(f,1));let _=new Float32Array(s*3);{let y=new Int32Array(s);for(let v=0;v<3;v++){let E=0,S=r["c"+v];for(let b=0;b<s;b++){E=E+w0(a(S,b))<<16>>16,y[b]+=E;let M=y[b]/mb;_[b*3+v]=M*M*i.gain}}}c.boundingSphere=new cn(new V(i.ball[0],i.ball[1],i.ball[2]),i.ball[3]),n.set(i,l={g:c,col:_})}return l}var T0=({g:i,col:e},t,n,s)=>{let r=new Tt;for(let[o,l]of Object.entries(i.attributes))r.setAttribute(o,l);r.setIndex(i.index),r.boundingSphere=i.boundingSphere;let a=e;if(t.at.team!==void 0&&s){let o=new ge(s),l=[o.r,o.g,o.b],c=t.at.team;a=e.slice();for(let h=0;h<t.n;h++)if(n[c+h])for(let u=0;u<3;u++)a[h*3+u]=e[h*3+u]*l[u]}return r.setAttribute("color",new Et(a,3)),r},A0=new Map;function C0(i,e,t){let n=i.dir[e]?.[_b(t)];if(!n)return null;let s=i.bytes,r=l=>new V(l[2],l[3],l[4]),a=T0(E0(n.body,s,!1,A0),n.body,s,t.team),o=n.fx?T0(E0(n.fx,s,!0,A0),n.fx,s,t.team):null;return{g:a,fg:o,mat:n.mat,rest:n.rest,at:n.at,par:n.par,bones:n.bones.map(l=>({name:l[0],parent:l[1],at:r(l)})),inv:n.bones.map(l=>new qe().makeTranslation(-l[2],-l[3],-l[4])),tris:n.tris,fxTris:n.fxTris}}var eh=new Map,th=new Map,yb=(i,e)=>i+JSON.stringify(e),bf=null,yf={baked:0,live:0,missing:[]};function Wn(i,e={}){let t=yb(i,e),n=eh.get(t);return n||(bf&&!th.has(i)&&(n=C0(bf,i,e)),n?yf.baked++:(yf.live++,yf.missing.push(t),n=S0(i,e,th.get(i))),eh.set(t,n),n)}function Mf(i,e){e?th.set(i,e):th.delete(i);for(let t of[...eh.keys()])t.startsWith(i+"{")&&eh.delete(t)}async function P0(i=8e3){if(new URLSearchParams(globalThis.location?.search??"").get("bake")==="0"||typeof DecompressionStream>"u")return!1;let e=typeof document>"u"?null:document.querySelector("script[data-pack=models]"),t=!e;e?.addEventListener("error",()=>{t=!0});for(let c=performance.now();!globalThis.LSPACK?.models;){if(t||performance.now()-c>i)return!1;await new Promise(h=>setTimeout(h,15))}let{version:n,data:s}=globalThis.LSPACK.models;if(n!==R0)return console.warn("\u70D8\u7119\u5305\u7248\u672C\u4E0D\u5BF9\uFF0C\u6539\u4E3A\u73B0\u573A\u751F\u6210"),!1;let r=atob(s),a=new Uint8Array(r.length);for(let c=0;c<a.length;c++)a[c]=r.charCodeAt(c);globalThis.LSPACK.models=null;let o=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()),l=new DataView(o.buffer).getUint32(0,!0);return bf={dir:JSON.parse(new TextDecoder().decode(o.subarray(4,4+l))),bytes:o.subarray(4+l)},!0}var wf=i=>{Yc.value=i},bb=[-1,1],Si=Math.PI,bn=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)},qn=(i,e,t,n)=>bn((i-e)/(t-e))*(1-bn((i-t)/(n-t))),Ef=i=>{for(let e of Object.values(i))e.position.copy(e.userData.p0),e.rotation.copy(e.userData.r0)};function Mb(i=qi.me){let e=jn(Wn("unit.anvil",{team:i})),t=e.userData,n=t.parts;return t.muzzles=bb.map(s=>{let r=new yt;return r.position.set(...t.at.muzzle),(s<0?n.barrelL:n.barrelR).add(r),r}),t.fire=(s,r)=>{let a=s?n.barrelR:n.barrelL;a.position.z=a.userData.p0.z-.65*qn(r,0,.05,.5),n.turret.position.z=n.turret.userData.p0.z-.05*qn(r,0,.05,.3)},t.links=["linkFL","linkRL","linkFR","linkRR"].map(s=>n[s]),e}function Sb(i=qi.me){let e=jn(Wn("unit.rain",{team:i})),t=e.userData,n=t.parts;return t.wheels=Object.keys(n).filter(s=>s.startsWith("wheel")).map(s=>n[s]),t.roll=(s,r=0)=>t.wheels.forEach((a,o)=>a.rotation.set(s/.63,o<2?r:0,0,"YXZ")),t.fire=s=>{n.box.rotation.x=-.5-.05*qn(s,0,.06,.4)},t.muzzle=new yt,t.muzzle.position.set(...t.at.muzzle),n.box.add(t.muzzle),t.breech=new yt,t.breech.position.set(...t.at.breech),n.box.add(t.breech),e}var wb=new V(1,1,1),Xr=i=>(i.matrixAutoUpdate=!1,i.updateMatrix(),i.bent=1e9,i),Sf=i=>{i.updateMatrix()};function Xs(i,e){if(Math.abs(e-i.bent)<2e-4)return;i.bent=e;let t=i.matrix.elements,n=Math.sin(e),s=Math.cos(e);t[5]=t[10]=s,t[6]=n,t[9]=-n,i.matrixWorldNeedsUpdate=!0}function Eb(i=qi.me){let e=jn(Wn("unit.wick",{team:i})),t=e.userData,n=t.parts;for(let M of e.children)M.isBone&&(M.visible=!1);let s=(M,T)=>{let C=new yt;return C.position.set(...M),C.parent=T,C};t.soldiers=Gs.map((M,T)=>({role:d0[T],root:n["m"+T],body:n[`m${T}body`],torso:n[`m${T}torso`],arms:n[`m${T}arms`],legs:["L","R"].map(C=>[Xr(n[`m${T}thigh${C}`]),Xr(n[`m${T}shin${C}`])]),kneels:!!Gs[T][2],muzzle:s(t.at.muzzle[T],n[`m${T}arms`])}));let r=t.at.size,a=(M,T,C,I,R)=>{let O=new V(I,R,0).normalize(),P=new V(0,0,-1);return{p:new V(M,T-.92,C).multiplyScalar(r),q:new Wt().setFromRotationMatrix(new qe().makeBasis(new V().crossVectors(P,O),P,O))}},o=(M,T,C,I)=>({b:Xr(n[M]),arms:n[`m${T}arms`],hop:C,s:I,k:-1}),l=new V,c=new Wt,h=M=>Math.max(.001,bn(M)),u=o("gat",0,.35,a(-.6,1,-.8,.8,.6)),d=o("rifle",0,-.35,a(.42,.95,-.74,-.62,.78)),p=o("tube",1,.2,a(.1,1.2,-.6,-.8,.6)),g=o("rifle1",1,-.35,a(.36,.96,-.52,-.5,.86)),m=o("rifle3",3,-.4,a(.44,1,-.44,-.2,.98)),f=(M,T)=>{let{b:C,arms:I,hop:R,s:O}=M;if(!(T>=1&&M.k>=1)){if(M.k=T,l.copy(C.userData.p0).sub(I.userData.p0).applyQuaternion(I.quaternion).add(I.position),c.copy(I.quaternion),T>0){let P=Math.sin(T*Si)*r;l.lerp(O.p,T),l.y+=.75*P,l.x+=R*P,c.slerp(O.q,T)}C.matrix.compose(l,c,wb),C.matrixWorldNeedsUpdate=!0}},x=M=>{let T=-1;return Xr(M),C=>{C!==T&&(T=C,M.scale.setScalar(h(C)),Sf(M))}},_=x(n.belt),y=x(n.stand),v=x(n.round);Xr(n.barrels),Xr(n.sign),t.gatling={muzzle:s(t.at.big,n.m0arms),eject:s(t.at.eject,n.m0arms),spin:M=>{n.barrels.rotation.z!==M*38&&(n.barrels.rotation.z=M*38,Sf(n.barrels))},deploy:M=>{f(d,bn(M*2)),f(u,1-bn((M-.25)/.75));let T=Math.max(0,(M-.7)/.3);_(T),y(T)}},t.launcher={muzzle:s(t.at.tube,n.m1arms),breech:s(t.at.breech,n.m1arms),deploy:M=>{f(g,bn(M*2)),f(p,1-bn((M-.2)/.8))},load:v},t.stow=M=>f(m,bn(M));let E=0;t.gesture=M=>{M!==E&&(E=M,n.sign.rotation.set(-1.5*M,0,-.5*M),Sf(n.sign))},t.drone=n.drone;let S=t.body.geometry,b=Wn("unit.wick",{team:i,lite:1}).g;t.lite=M=>{t.body.geometry=M?b:S};for(let M of[t.body,t.fx])M.boundingSphere.set(l.set(0,5,0),24);return t.pose=(M,T="aim",C=-1)=>t.soldiers.forEach((I,R)=>{if(C>=0&&C!==R)return;let O=T==="gatling",P=O||T==="aim"&&I.kneels,U=T==="walk",G=M*7.5+R*1.9,W=Math.sin(G);I.body.position.y=P?-.42*t.at.size:U?.04*Math.abs(W):0,I.legs.forEach(([se,D],F)=>{let H=F?-1:1;P?(Xs(se,F?.15:-1.45),Xs(D,F?1.35:1.45)):U?(Xs(se,-.62*W*H),Xs(D,.75*Math.max(0,Math.cos(G)*H))):(Xs(se,F?.2:-.22),Xs(D,.1))}),I.torso.rotation.set(U?.2:P?.1:.13,U?.12*W:0,0),I.arms.rotation.x=U?.22:T==="stand"?.28:P?-.07:-.1,O&&!R&&(I.torso.rotation.x=.06),R?R===1?(t.launcher.deploy(O?1:0),t.launcher.load(1)):R===3&&t.stow(0):(t.gatling.deploy(O?1:0),t.gatling.spin(O?M:0))}),t.gesture(0),t.pose(0,"aim"),e}function Tb(i=qi.me){return jn(Wn("unit.drone",{team:i}))}function Ab(i=qi.me){let e=jn(Wn("unit.owl",{team:i})),t=e.userData,n=t.parts;for(let s of["podL","podR"])t[s]=new yt,t[s].position.set(...t.at[s]),n.body.add(t[s]);return t.rotors=[n.rotorL,n.rotorR],t.spin=s=>{n.rotorL.rotation.y=s*24,n.rotorR.rotation.y=-s*24},t.setLight=(s,r,a)=>{n.ground.scale.setScalar(.001);let o=s-1.15,l=Math.max(.5,r-.8);n.beam.rotation.x=-Math.atan2(o,l),n.beam.scale.set(a,Math.hypot(o,l),a)},t.setAltitude=s=>{n.ground.position.y=-s,n.beam.scale.set(3.4,s-.8,3.4)},t.setAltitude(12),t.fx.frustumCulled=!1,t.lean=(s,r)=>{n.body.rotation.set(s,0,r)},t.muzzle=new yt,t.muzzle.position.set(...t.at.muzzle),n.gun.add(t.muzzle),e}function D0(i){let e=i.userData,t=e.parts;return{P:t,leg:(r,a,o)=>{t["thigh"+r].rotation.x+=a,t["shin"+r].rotation.x+=o},arm:(r,a,o,l=0)=>{t["arm"+r].rotation.x+=a,t["fore"+r].rotation.x+=o,t["arm"+r].rotation.z+=(r==="L"?-1:1)*l}}}function Rb(){let i=jn(Wn("foe.brute")),e=i.userData,{P:t,leg:n,arm:s}=D0(i);return e.pose=(r,a="walk")=>{if(Ef(t),a==="walk"){let o=r*4.2,l=Math.sin(o),c=Math.cos(o);n("L",-.5*l,.55*Math.max(0,c)),n("R",.5*l,.55*Math.max(0,-c)),s("L",.42*l,-.12-.15*c),s("R",-.42*l,-.12+.15*c),t.hips.position.y+=.05*Math.abs(c)-.03,t.spine.rotation.set(.06+.04*Math.cos(2*o),.14*l,.07*l),t.head.rotation.set(-.08,-.12*l,0)}if(a==="attack"){let o=r%1.3,l=qn(o,0,.5,.68),c=qn(o,.6,.7,1.25);t.spine.rotation.x=-.45*l+.4*c,s("L",-2.5*l-.55*c,-.5*l,.15*l),s("R",-2.5*l-.55*c,-.5*l,.15*l),t.head.rotation.x=-.3*c,n("L",-.25,.3),n("R",.3,.15)}if(a==="die"){let o=bn(r/.9);t.hips.position.y-=.58*o,t.hips.rotation.x=1.25*o,t.hips.position.z+=.4*o,n("L",.2*o,.5*o),n("R",-.1*o,.2*o),s("L",-1.1*o,-.2*o,.5*o),s("R",-.4*o,.2*o,.7*o),t.head.rotation.set(-.4*o,.5*o,0)}},e.pose(0),i}function Cb(){let i=jn(Wn("foe.spitter")),e=i.userData,{P:t,leg:n,arm:s}=D0(i);return e.muzzle=new yt,e.muzzle.position.set(...e.at.muzzle),t.head.add(e.muzzle),e.pose=(r,a="walk")=>{if(Ef(t),a==="walk"){let o=r*5,l=Math.sin(o),c=Math.cos(o);n("L",-.6*l,.8*Math.max(0,c)),n("R",.6*l,.8*Math.max(0,-c)),s("L",.35*l-.2,-.3),s("R",-.35*l-.2,-.3),t.hips.position.y+=.04*Math.abs(c),t.spine.rotation.set(-.12,.16*l,.08*c),t.head.rotation.set(.1,0,.1*l)}if(a==="attack"){let o=r%1.5,l=qn(o,0,.7,.85),c=qn(o,.78,.88,1.4);t.spine.rotation.x=-.45*l+.5*c,t.head.rotation.x=-.5*l+.35*c,t.spine.scale.setScalar(1+.12*l),s("L",.5*l-.9*c,-.4,.7*l),s("R",.5*l-.9*c,-.4,.7*l),n("L",-.35,.4),n("R",.3,.2)}else t.spine.scale.setScalar(1);if(a==="die"){let o=bn(r/.8);t.hips.position.y-=.78*o,t.hips.rotation.x=-1.4*o,n("L",-.3*o,.8*o),n("R",.15*o,.2*o),s("L",-.6*o,0,.9*o),s("R",.1*o,0,.7*o),t.head.rotation.x=-.3*o,t.spine.scale.setScalar(1-.22*o)}},e.pose(0),i}function Pb(i,e,t,n){let s=i,r=e;for(let a=0;a<14;a++){let o=0,l=0;for(let c of Be.buildings){let h=Math.max(c.x0-s,0,s-c.x1),u=Math.max(c.z0-r,0,r-c.z1);if(h>=t||u>=t)continue;let d=Math.hypot(h,u);if(!(d>=t))if(d<.01){let p=s-c.x0,g=c.x1-s,m=r-c.z0,f=c.z1-r,x=Math.min(p,g,m,f);x===p?o-=x+1:x===g?o+=x+1:x===m?l-=x+1:l+=x+1}else o+=(s<c.x0?-h:h)/d*(t-d),l+=(r<c.z0?-u:u)/d*(t-d)}if(Math.hypot(o,l)<.05)break;s+=o*.6,r+=l*.6}n.x=s-i,n.z=r-e}var I0=Wi.time==="day"?.5:1;function Ib(){let i=jn(Wn("foe.boss")),e=i.userData,t=e.parts,n=e.at.size,s=nf.boss.userData.glow,r=new ge(e.at.fire),a=Math.sin,o=Math.cos,l=Math.max,c=Math.min,h=(B,re)=>{let k=new yt;return k.position.set(...B),re.add(k),k},u=()=>new V,d=()=>new Wt,p=()=>new qe,g=0,m=Object.keys(t).filter(B=>B.startsWith("lamps")).map(B=>[+B[5],t[B]]);e.heat=B=>{B*=1+.22*g,s.copy(r).multiplyScalar(B);let re=l(.001,c(1.35,B));t.floor.scale.set(re*I0,1,re*I0)},e.setStage=B=>{g=B;for(let[re,k]of m)k.scale.setScalar(re<B?1e-4:1)},e.muzzle=h(e.at.muzzle,t.head),e.furnace=h(e.at.furnace,t.chest);let f=(B,re,k,te)=>{let ee=t[re].userData.p0.clone(),pe=t[k].userData.p0.clone(),we=t[te].userData.p0.clone(),Me=u().crossVectors(pe,we).normalize(),Ve=Math.acos(c(1,l(-1,pe.dot(we)/pe.length()/we.length())));return{hang:t[B],up:t[re],low:t[k],end:t[te],S:ee,a:pe,b:we,h:Me,la:pe.length(),lb:we.length(),rest:Ve,at:u(),home:u()}},x=[f("chest","armL","foreL","handL"),f("chest","armR","foreR","handR")],_=[f("hips","thighL","shinL","footL"),f("hips","thighR","shinR","footR")],y=[...x,..._];e.hands=[0,1].map(B=>h([0,-1.5*n,1.5*n],x[B].end)),e.feet=[0,1].map(B=>h([0,-.95*n,.9*n],_[B].end));let v=u(),E=u(),S=u(),b=d(),M=d(),T=d(),C=p(),I=new V(0,1,0),R=B=>{C.identity();let re=[];for(let k=B;k&&k!==t.root;k=k.parent)re.push(k);for(let k=re.length-1;k>=0;k--)re[k].updateMatrix(),C.multiply(re[k].matrix);return C};i.updateMatrixWorld(!0);for(let B of y)R(B.end),B.home.setFromMatrixPosition(C);function O(B,re=0,k=0){R(B.hang),T.setFromRotationMatrix(C),C.invert(),v.copy(B.at).applyMatrix4(C).sub(B.S);let te=c(B.la+B.lb-.05,l(Math.abs(B.la-B.lb)+.3,v.length())),ee=Math.acos(c(1,l(-1,(te*te-B.la*B.la-B.lb*B.lb)/(2*B.la*B.lb))))-B.rest;M.setFromAxisAngle(B.h,ee),E.copy(B.b).applyQuaternion(M).add(B.a),B.up.quaternion.setFromUnitVectors(E.normalize(),S.copy(v).normalize()),B.low.quaternion.copy(M),T.multiply(B.up.quaternion).multiply(M).invert(),B.end.quaternion.copy(T).multiply(b.setFromAxisAngle(I,re)),k&&B.end.quaternion.multiply(M.setFromAxisAngle(E.set(1,0,0),k))}e.drawn={x:0,z:0};let P={x:0,z:0},U={x:0,z:0},G=0,W=1e9,se=0;function D(){let B=i.rotation.y,re=Math.hypot(i.position.x-W,i.position.z-se),k=Xe=>Xe-2*Si*Math.floor(Xe/(2*Si)+.5);W=i.position.x,se=i.position.z,Pb(W,se,9*n,P);let te=Math.hypot(P.x,P.z),ee=te>3?3/te:1;P.x*=ee,P.z*=ee;let pe=re>8?1:1-Math.exp(-re/3),we=o(B),Me=a(B);U.x+=(P.x-U.x)*pe,U.z+=(P.z-U.z)*pe,e.drawn.x=W+U.x,e.drawn.z=se+U.z,t.root.position.set(U.x*we-U.z*Me,0,U.x*Me+U.z*we),re>8?G=B:G+=k(B-G)*(1-Math.exp(-re/7));let Ve=k(B-G);return Math.abs(Ve)>1.1&&(G=B-Math.sign(Ve)*1.1),Math.sign(Ve)*c(Math.abs(Ve),1.1)}let F=2*Si/1.9,H=.62,Q=2.35*F*H,ce=B=>{if(B-=Math.floor(B),B<H)return[Q*(.5-B/H),0];let re=(B-H)/(1-H);return[Q*(bn(re)-.5),a(Si*Math.pow(re,.8))]};return e.pose=(B,re="walk")=>{Ef(t);let k=1,te=.14+.08*a(B*2.3),ee=D(),pe=t.hips.position,we=t.spine.rotation,Me=t.chest.rotation,Ve=t.head.rotation,Xe=[0,0,0,0];for(let Ae of y)Ae.at.copy(Ae.home);if(re==="attack"&&(re="strike"),re==="walk"){let Ae=B*1.9,rt=(Ae-Si/2)/(2*Si),je=Math.exp(-((Ae-Si/2)/Si%1+1)%1*5),Qe=a(Ae),Ce=o(Ae);[[x[0],rt,2.1],[x[1],rt+.5,2.1],[_[1],rt-.06,1],[_[0],rt+.44,1]].forEach(([et,Ze,It],xe)=>{let[Re,z]=ce(Ze);et.at.z+=Re*n,et.at.y+=z*It*n,Xe[xe]=z}),pe.y+=(.22*o(2*Ae-.6)-.38*je)*n,pe.x+=.4*Qe*n,we.set(.035*a(2*Ae),.07*Ce,.05*Qe),Me.set(.03*je,.07*Ce,.09*Qe),Ve.set(.12*je-.05,-.13*Ce+.05*a(B*.7),-.06*Qe),t.armL.position.y+=.55*Xe[0]*n,t.armR.position.y+=.55*Xe[1]*n}else{let Ae=re==="rear"?bn(B/1.6):0,rt=re==="strike"?B%3.2:0,je=re==="strike"?qn(rt,0,1.3,1.78):Ae,Qe=re==="strike"?qn(rt,1.62,1.78,3.1):0;if(je||Qe){let Ce=a(B*1.4)*.03*je;pe.y+=(.9*je-.9*Qe)*n,pe.z+=(4.2*je+.8*Qe)*n,t.hips.rotation.x=-.5*je+.04*Qe,we.set(-.5*je+.06*Qe,0,Ce),Me.set(-.42*je+.16*Qe,0,Ce),Ve.x=.85*je-.25*Qe,te=.3+.5*l(je,Qe),k=1+.55*l(je,Qe);let et=re==="rear"?.1*a(B*2.1):0;x.forEach((Ze,It)=>{let xe=It?1:-1;Ze.at.lerp(S.set(xe*(4.6+et),23+(It?et:-et)*6,5).multiplyScalar(n),je),Ze.at.z+=2.2*Qe*n}),_.forEach(Ze=>{Ze.at.z+=4*je*n})}if(re==="hurl"){let Ce=qn(B,0,.45,.85),et=qn(B,.5,.88,1.05),Ze=qn(B,.9,1.06,1.9);we.set(-.1*et+.08*Ze,-.22*et+.3*Ze,0),Me.set(-.2*et+.14*Ze,-.3*et+.34*Ze,0),Ve.set(.1-.2*Ze,.3*et,0),pe.y+=.5*et*n,k=1+.7*l(Ce,et),te=.5*Ze,x[1].at.lerp(S.set(1.6,6.8,9).multiplyScalar(n),Ce).lerp(S.set(6.5,18,.5).multiplyScalar(n),et).lerp(S.set(2.6,11,12).multiplyScalar(n),Ze)}if(re==="die"){let Ce=qn(B,0,.5,1.3),et=bn((B-.7)/1.1),Ze=bn((B-1.5)/1.5),It=B>1.75?Math.exp(-(B-1.75)*4)*a((B-1.75)*13)*.25:0;pe.y+=(.6*Ce-4.2*et+It)*n,pe.z+=.8*et*n,t.hips.rotation.set(0,0,.1*Ze),we.set(-.16*Ce+.06*et,.1*Ze,.08*Ze),Me.set(-.2*Ce+.1*et,.16*Ze,.12*Ze),Ve.set(-.5*Ce+.5*et,.3*Ze,.25*Ze),te=.6*et;let xe=[[-3.4,1.2,3.4],[2.8,0,4.6]];x.forEach((Re,z)=>{Re.at.x+=xe[z][0]*et*n,Re.at.z+=xe[z][2]*et*n}),_.forEach((Re,z)=>{Re.at.x+=(z?2.2:-2.2)*et*n,Re.at.z-=2*et*n}),k=(1+.5*Ce)*(1-bn((B-.9)/2.8))}}if(t.jaw.rotation.x=te,e.heat(k),ee){let Ae=o(-ee),rt=a(-ee),je=Qe=>{let Ce=Qe.x*Ae+Qe.z*rt;Qe.z=Qe.z*Ae-Qe.x*rt,Qe.x=Ce};je(pe);for(let Qe of _)je(Qe.at);t.hips.rotation.y-=ee,we.y+=ee*.5,Me.y+=ee*.5}x.forEach((Ae,rt)=>O(Ae,0,.5*(Xe[rt]??0))),_.forEach((Ae,rt)=>O(Ae,-ee,.35*(Xe[3-rt]??0)))},e.setStage(0),e.pose(0),i}var Db={ok:0,hurt:1,broken:2};function Mo(i=18){let e=new mn,t={},n=e.userData;return n.parts={},n.setState=s=>{let r=Db[s];t[s]??=(()=>{let a=jn(Wn("prop.barricade",{w:i,st:r}));return e.add(a),a})();for(let a in t)t[a].visible=a===s;n.state=s,n.body=t[s].userData.body,n.tris=t[s].userData.tris,n.fxTris=t[s].userData.fxTris},n.setState("ok"),e}function So(){let i=jn(Wn("prop.relay")),e=i.userData,t=e.parts,n=!0;return e.setLit=s=>{n=s,t.lit.scale.setScalar(s?1:1e-4),t.dark.scale.setScalar(s?1e-4:1)},e.tick=s=>{n||t.dark.scale.setScalar(Math.max(1e-4,bn((Math.sin(s*Si*1.25)+.55)*2)))},e.setLit(!0),i}function wo(i=15.5,e=.2){return jn(Wn("landmark.respawn",{r:i,y:e}))}var Eo={tank(i,e,t,n,s){let r=e.pick(ot.tanks),a=e()<.4?2:1;i.push(t,n,s,e()*3),i.box("metal",ot.dark,0,0,0,a*1.7,.5,1.5);for(let o=0;o<a;o++){let l=(o-(a-1)/2)*1.7;i.add("soft","cyl",r,l,.5,0,1.45,1.55,1.45),i.add("soft","cone",r,l,2.05,0,1.45,.3,1.45),i.add("soft","cyl6",ot.dark,l,2.25,0,.45,.14,.45)}i.pop()},ac(i,e,t,n,s){i.push(t,n,s,e.pick([0,0,1.57]));for(let r=0,a=1+Math.floor(e()*2.4);r<a;r++)i.box("metal","#c2bca9",(r-(a-1)/2)*1.35,.12,0,1.15,.85,.8),i.add("metal","cyl",ot.dark,(r-(a-1)/2)*1.35,.97,0,.62,.03,.62);i.pop()},hut(i,e,t,n,s,r){i.box("wall",r,t,n,s,2.7,2.4,2.6),i.box("wall",ot.trim,t,n+2.4,s,3,.14,2.9),i.box("metal",e.pick([ot.shutter,"#6d3f28","#4a5f66"]),t,n,s+1.32,.9,1.9,.06),e()<.5&&Eo.dish(i,e,t+.6,n+2.5,s)},solar(i,e,t,n,s){for(let r=0,a=1+Math.floor(e()*2.5);r<a;r++)i.box("metal",ot.solar,t,n+.45,s+(r-(a-1)/2)*1.5,2.3,.07,1.15,0,.42),i.box("metal",ot.metal,t,n+.42,s+(r-(a-1)/2)*1.5,2.4,.05,1.22,0,.42)},dish(i,e,t,n,s){i.box("metal",ot.dark,t,n,s,.08,.7,.08),i.push(t,n+.85,s,2.2+e()*.8,.9),i.add("metal","cyl","#cfc8b6",0,0,0,1.15,.07,1.15),i.box("metal",ot.dark,0,.05,0,.05,.5,.05),i.pop()},wash(i,e,t,n,s){let a=e.pick([0,1.57,.3]);i.push(t,n,s,a);for(let l of[-1,1])i.box("metal",ot.dark,l*3.6/2,0,0,.08,1.9,.08);i.box("metal",ot.dark,0,1.82,0,3.6,.03,.03);let o=-3.6/2+.35;for(;o<3.6/2-.5;){let l=e.range(.45,.95);i.box("cloth",e.pick(ot.cloth),o+l/2,1.8-e.range(.8,1.3),0,l,e.range(.8,1.2),.03,0,e.range(-.12,.12)),o+=l+.12}i.pop()},shade(i,e,t,n,s){let r=e.pick(ot.awning),a=3.4,o=2.6,l=8,c=e.pick([0,0,1.57]),h=e.range(-.08,.08),u=e()<.4;i.push(t,n,s,c);for(let d of[-1,1])for(let p of[-1,1])i.box("soft",ot.wood,d*a/2*.94,0,p*o/2*.94,.09,2.05,.09);for(let d=0;d<l;d++)i.box("cloth",u||d%2?r:ot.white,(d-l/2+.5)*a/l,2.05,0,a/l,.05,o,0,h);i.box("soft",e.pick(ot.cloth),0,0,0,2,.06,1.5),i.pop()},junk(i,e,t,n,s){for(let r=0,a=2+Math.floor(e()*4);r<a;r++){let o=e.range(.4,.85);i.box("soft",e.pick([ot.crate,ot.wood,"#7d7565","#5f6f70","#8b5a3a"]),t+e.range(-.9,.9),n,s+e.range(-.9,.9),o*1.2,o*e.range(.6,1.1),o,e()*3)}},mat(i,e,t,n,s){i.box("soft",e.pick(ot.cloth),t,n,s,e.range(1.6,2.6),.04,e.range(1,1.7),e()*.5)},mast(i,e,t,n,s){i.box("metal",ot.dark,t,n,s,.07,3.6,.07);for(let r=0;r<4;r++)i.box("metal",ot.dark,t,n+2+r*.4,s,1.4-r*.2,.04,.04)}},Lb=["tank","tank","tank","ac","ac","ac","ac","hut","solar","dish","dish","wash","shade","junk","junk","mat","mast"];function Tf(i,e,t,n,s,r,a=1){if(e()<(a?.1:.24)){let p=Math.max(3,Math.round(t/1.05)),g=e.pick(["#7f8f94","#8d8a80","#94694c","#6f8288"]);for(let m=0;m<p;m++)i.box("metal",e()<.16?e.pick(["#a05a38","#b0a995","#5f7a84"]):g,(m-(p-1)/2)*t/p,s+.1+m%2*.05,0,t/p*.96,.07,n+.5,0,.012*(m%3-1));a&&Eo.tank(i,e,t*.25,s+.2,n*.2);return}i.box("wall",e.pick(ot.roofs),0,s,0,t-.3,.1,n-.3);let o=e()<.6?ot.trim:r,l=e.range(.55,1);for(let p of[-1,1])i.box("wall",o,0,s,p*(n/2-.15),t+.12,l,.32),i.box("wall",o,p*(t/2-.15),s,0,.32,l,n+.12);let c=Math.max(1,Math.floor((t-2.4)/3.7)),h=Math.max(1,Math.floor((n-2.4)/3.7)),u=[];for(let p=0;p<c;p++)for(let g=0;g<h;g++)u.push([(p-(c-1)/2)*(t-2.4)/c,(g-(h-1)/2)*(n-2.4)/h]);for(let p=u.length-1;p>0;p--){let g=Math.floor(e()*(p+1));[u[p],u[g]]=[u[g],u[p]]}let d=Math.max(1,Math.round(u.length*(a?e.range(.38,.6):.2)));for(let p=0;p<d;p++)Eo[p===0&&a&&t>9&&n>9?"hut":e.pick(Lb)](i,e,u[p][0]+e.range(-.35,.35),s+.1,u[p][1]+e.range(-.35,.35),r)}function Af(i,e,t,n,s,r){for(let[a,o,l]of[[t,n/2,0],[n,t/2,Math.PI/2],[n,t/2,-Math.PI/2]]){i.push(0,0,0,l);let c=Math.round(a/3);for(let h=1;h<s;h++)for(let u=0;u<c;u++){let d=(u+.5)*3-a/2,p=e(),g=h*3.2;if(p<.13){i.box("wall",ot.trim,d,g+.35,o+.5,2.5,.14,1.05);let m=e()<.45;if(m)i.box("wall",r,d,g+.49,o+.98,2.5,.72,.1);else{i.box("metal",ot.dark,d,g+1.24,o+.98,2.5,.06,.06);for(let f=0;f<=8;f++)i.box("metal",ot.dark,d-1.22+f*.305,g+.49,o+.98,.035,.78,.035)}for(let f of[-1,1])i.box(m?"wall":"metal",m?r:ot.dark,d+f*1.22,g+.49,o+.5,.07,m?.72:.8,1);e()<.55&&i.box("cloth",e.pick(ot.cloth),d+e.range(-.6,.6),g+.45,o+1.06,e.range(.7,1.1),.85,.04)}else p<.22?i.box("metal","#c6c0ad",d+(e()<.5?-.55:.5),g+.12,o+.22,.85,.55,.42):p<.26&&i.box("cloth",e.pick(ot.cloth),d,g+.2,o+.07,1.1,.9,.04)}i.pop()}}function Ys(i,e,t,n,s=1){let r=e.range(6.2,8.6)*s,a=e.range(0,.9),o=e()*6.283,l=.1,c=t,h=n;for(let y=0;y<5;y++){let v=(y+1)/5,E=t+Math.cos(o)*a*v*v,S=n+Math.sin(o)*a*v*v;i.add("soft","cyl6",y%2?"#8a6f50":"#735a3f",(c+E)/2,l+r*y/5,(h+S)/2,.42-v*.14,r/5+.05,.42-v*.14,y),c=E,h=S}let u=i.parts.leaf??={p:[],n:[],c:[]},d=new ge,p=new V,g=new V,m=new V,f=(...y)=>{g.set(y[3]-y[0],y[4]-y[1],y[5]-y[2]),m.set(y[6]-y[0],y[7]-y[1],y[8]-y[2]),p.crossVectors(g,m).normalize(),p.y<0&&p.negate(),u.p.push(...y);for(let v=0;v<3;v++)u.n.push(p.x,p.y,p.z),u.c.push(d.r,d.g,d.b)},x=l+r,_=11;for(let y=0;y<_;y++){let v=y/_*6.283+e.range(-.2,.2),E=e.range(2.5,3.4)*s,S=y>8&&e()<.6,b=S?-.2:e.range(.35,.95),M=Math.cos(v),T=Math.sin(v),C=R=>[c+M*E*R,x+b*E*.55*R-(S?1.6:1.15)*E*.42*R*R,h+T*E*R];d.set(S?"#8d7440":e.pick(ot.leaf)).multiplyScalar(e.range(.85,1.25));let I=7;for(let R=0;R<I;R++){let O=.08+R/I*.92,P=C(O),U=C(Math.min(1,O+.16)),G=.78*s*Math.sin(Math.min(1,O*1.15+.16)*2.7)+.06;for(let W of[-1,1])f(...P,...U,P[0]+(U[0]-P[0])*1.5-T*G*W,P[1]-.24*s,P[2]+(U[2]-P[2])*1.5+M*G*W)}}}function To(i,e,t,n,s){for(let r=0;r<4;r++)i.add("leaf","rock",e.pick(["#6a7040","#77753f","#59633a"]),t+e.range(-.6,.6)*s,.4*s,n+e.range(-.6,.6)*s,e.range(.9,1.5)*s,e.range(.7,1.1)*s,e.range(.9,1.5)*s,e()*3)}var ih={crates(i,e){for(let t=0,n=2+Math.floor(e()*4);t<n;t++)i.box("soft",e.pick([ot.crate,"#8f6a42","#b08a58"]),t<3?(t-1)*.95:-.4,t<3?0:.7,e.range(-.15,.15),.85,.7,.75,e.range(-.2,.2))},drums(i,e){for(let t=0;t<3;t++)i.add("metal","cyl",e.pick(["#3f6679","#7a4426","#8a8a7c","#a8402c"]),(t-1)*.72,0,t%2*.3,.62,.92,.62)},bags(i,e){for(let t=0;t<6;t++)i.add("soft","ball1",e.pick(ot.sand),e.range(-.9,.9),.18+(t>3?.3:0),e.range(-.4,.4),.9,.42,.55,e()*3)},rubble(i,e){for(let t=0;t<4;t++)i.box("wall",e.pick(["#a99a80","#96866c","#a8694a"]),e.range(-1,1),0,e.range(-.6,.6),e.range(.3,.8),e.range(.15,.4),e.range(.3,.6),e()*3,e.range(-.3,.3))}};function sh(i,e,t=0){for(let n=0;n<3;n++)for(let s=0;s<5-(n===2);s++)i.add("soft","ball1",e.pick(ot.sand),(s-2+(n%2?.45:0))*.78,.2+n*.32,e.range(-.05,.05),.92,.44,.56,e.range(-.12,.12));i.box("soft",ot.crate,.2,0,-t*1.3||1.2,1.1,.6,.7,.2)}function rh(i,e,t){i.box("soft",ot.dark,e-1,.19,t-.5,.09,7.4,.09);for(let n=0;n<4;n++)i.box("cloth","#e0862c",e-.72+n*.5,6.05-n*.05,t-.5+Math.sin(n*1.4)*.12,.52,1.35-n*.12,.03,Math.cos(n*1.4)*.35)}function ah(i,e){i.box("soft","#171412",0,.3,0,1.9,.6,4.3),i.add("soft","hull","#1d1815",0,.9,-.2,1.7,.6,2.4);for(let t=0;t<7;t++)i.box("soft",e.pick(["#231d18","#3a2f26"]),e.range(-2.6,2.6),0,e.range(-3,3),e.range(.4,1.2),e.range(.1,.5),e.range(.4,1),e()*3)}function oh(i,e){let t="#ffffff";for(let o of[-1,1])for(let l of[-1,1])i.box("soft",ot.wood,o*(2.7/2-.08),0,l*(2.1/2-.12),.08,l>0?2.1:2.55,.08);for(let o=0;o<8;o++){let l=(o-4+.5)*.3375;i.box(o%2?"dye":"cloth",o%2?t:ot.white,l,2.3,.05,.3375,.05,2.1+.35,0,.19),i.box(o%2?"dye":"cloth",o%2?t:ot.white,l,1.88,2.1/2+.21,.3375,.27,.04)}i.box("soft",ot.wood,0,0,.15,2.7-.3,.75,1.25);for(let o=0;o<4;o++)for(let l=0;l<2;l++){let c=(o-1.5)*.6,h=-.12+l*.6;i.box("soft","#9a7348",c,.75+(1-l)*.14,h,.56,.16,.54,0,.12),i.box("soft",e.pick(["#a8321f","#c06a1f","#5d7a2c","#c9a03a","#7d2f3f","#6f8a3a"]),c,.86+(1-l)*.14,h,.47,.1,.45,0,.12)}i.box("soft",ot.crate,2.7/2+.35,0,.5,.6,.5,.6,.3)}var L0=i=>Math.floor(i/3)*3;function lh(i,e,t,n,s,r,a={}){let o=r*3.2,{R2:l}=a;if(a.day){let c=a.col??l.pick(e.plaster);if(i.box("facade",c,0,0,0,n,o,s),l()<.6&&i.box("wall",e.trim,0,3.12,0,n+.24,.16,s+.24),Tf(i,l,n,s,o,c,!a.plain),a.plain||Af(i,l,n,s,r,c),a.plain)return}if(a.day||(i.box("facade",a.col??t.pick(e.walls),0,0,0,n,o,s),i.box("wall",e.trim,0,3.15,0,n+.5,.2,s+.5)),a.plain)i.box("wall",a.roof??e.roof,0,o,0,n,.4,s);else{a.day||l0(i,e,t,n,s,o),r>7&&(i.box("facade",e.walls[4],0,o,0,L0(n*.5),6.4,L0(s*.5)),i.box("metal",e.dark,0,o+6.4,0,.2,9,.2),i.add("glow","ball",le.mastRed,0,o+15.4,0,.7,.7,.7));for(let c=0;c<4;c++)if(t()<.6){let h=c%2?1:-1,u=c<2?n:s,d=(Math.floor(t()*(u/3-2))+1.5)*3-u/2,p=t.pick(e.awning),g=8;i.push(c<2?d:h*n/2,0,c<2?h*s/2:d,c<2?h>0?0:Math.PI:h*Math.PI/2);for(let m=0;m<g;m++)i.box("cloth",m%2?p:e.white,(m-g/2+.5)*.66,2.7,.8,.66,.09,1.7,0,.32);i.pop()}if(t()<.3){let c=t()<.5?-1:1;i.box("metal",e.dark,c*n/2,4.5,s/2+.7,.4,Math.min(o-5,9),1.4),i.box("glow",t.pick(e.neon),c*n/2,4.8,s/2+.7,.52,Math.min(o-5.6,8.4),1)}}}function ch(i,e,t){i.push(t.x,.18,t.z),i.add("wall","cyl",e.concrete,0,0,0,t.r*2,.6,t.r*2),i.add("wall","cyl",e.trim,0,.6,0,20,.6,20),i.box("facade",le.towerHouse,0,0,0,12,9.6,12),i.pop(),i.push(t.x,9.8,t.z),i.box("wall",e.trim,0,0,0,13,.6,13);for(let n=0;n<7;n++){let s=7.6-n*.55;i.add("tower","cyl",n%2?le.towerRed:le.towerPale,0,.6+n*4,0,s,4,s)}i.add("metal","cyl",e.dark,0,28.6,0,7,.4,7),i.add("metal","ring",e.dark,0,29.9,0,6.8,1,6.8),i.add("glow","cyl",le.beacon,0,29,0,3,3.4,3);for(let n=0;n<8;n++){let s=n*Math.PI/4;i.box("metal",e.dark,Math.cos(s)*1.8,29,Math.sin(s)*1.8,.16,3.4,.16)}i.add("tower","cone",le.towerRed,0,32.4,0,5,2.6,5),i.pop()}function hh(i,e,t,n,s){for(let r=-3;r<=3;r++)for(let a=0;a<(Math.abs(r)<2?2:1);a++)i.box("metal",e.pick([le.crateRed,le.crateTeal,le.crateOchre,le.crateGrey]),t+(s?0:r*2.7),a*2.6,n+(s?r*2.7:0),s?6.1:2.6,2.5,s?2.6:6.1,e.range(-.06,.06))}function uh(i,e,t,n,s,r,a){let o=s===a,l=Math.hypot(r-n,a-s),c=Math.max(1,Math.round(l/2.6));for(let h=0;h<c;h++){let u=(h+.5)/c,d=n+(r-n)*u,p=s+(a-s)*u,g=t.range(-.04,.04),m=t.range(2.2,2.6);i.box("metal",t.pick([le.fenceA,le.fenceB,le.fenceC,le.fenceD]),d,0,p,o?l/c-.08:.1,m,o?.1:l/c-.08,g,g),i.box("metal",e.dark,d+(o?l/c/2:0),0,p+(o?0:l/c/2),.14,2.9,.14)}i.box("metal",e.dark,(n+r)/2,2,(s+a)/2,o?l:.08,.08,o?.08:l),i.box("wall",e.barrier[0],(n+r)/2,0,(s+a)/2,o?l:.7,.5,o?.7:l)}function fh(i){let e=le.white;i.box("metal",e,0,.42,0,1.85,.62,4.3),i.add("metal","hull",e,0,1.02,-.25,1.72,.66,2.6),i.add("glass","hull",le.carGlass,0,1.08,-.25,1.76,.5,2.5),i.box("soft",le.carUnder,0,.36,0,1.9,.2,4.4);for(let t of[-1,1])for(let n of[-1,1])i.add("soft","cyl",le.carTyre,t*.72,.36,n*1.35,.72,.26,.72,0,0,-t*Math.PI/2);for(let t of[-1,1])i.box("glass",le.carLamp,t*.65,.66,2.13,.36,.18,.08),i.box("glass",le.carTail,t*.65,.68,-2.13,.36,.16,.08)}function U0(i,e){let t=Ft(7171),n=[],{BX:s,BZ:r,GATES:a,TOWER:o}=Be,l=[],c=(u,d,p)=>!l.some(g=>Math.hypot(g[0]-u,g[1]-d)<g[2]+p);for(let u of e)l.push([u.foot?.[0]??u.p[0],u.foot?.[1]??u.p[2],1.3]);for(let u of Be.zones)l.push([...u.relay,4.5]);let h=(u,d,p)=>{c(u,d,1)&&(Ys(i,t,u,d,p),l.push([u,d,1.1]))};s.forEach(([u,d],p)=>r.forEach(([g,m],f)=>{let x=p===Be.PARK[0]&&f===Be.PARK[1],_=Be.zoneAt((u+d)/2,(g+m)/2)===Be.CORE_ZONE;for(let[y,v,E,S,b]of[[1,u,d,m,0],[1,u,d,g,Math.PI],[0,g,m,d,Math.PI/2],[0,g,m,u,-Math.PI/2]]){let M=b===0||b===Math.PI/2?-1:1;if(!(Math.abs(S)>196)){for(let T=v+9+t()*8;T<E-7;T+=t.range(19,30))h(y?T:S+M*1.1,y?S+M*1.1:T,.92);if(t()<(_?.9:x?.3:.52)){let T=3+Math.floor(t()*5),C=v+6+t()*Math.max(0,E-v-12-T*3.1);for(let I=0;I<T;I++){let R=C+I*3.1,O=y?R:S+M*1.75,P=y?S+M*1.75:R;R>E-6||!c(O,P,1.5)||a.some(U=>Math.hypot(O-U.x,P-U.z)<24)||Math.hypot(O-o.x,P-o.z)<32||Math.abs(O)>181||P<-181||(n.push({x:O,z:P,ry:b+t.range(-.06,.06),c:Math.floor(t()*5)}),l.push([O,P,1.7]))}}for(let T=v+4;T<E-4;T+=t.range(9,22)){let C=y?T:S+M*t.range(.8,2.6),I=y?S+M*t.range(.8,2.6):T;if(!c(C,I,1))continue;l.push([C,I,1]);let R=t();i.push(C,.19,I,t()*3),ih[R<.4?"crates":R<.62?"drums":R<.8?"bags":"rubble"](i,t),i.pop()}}}if(_)for(let y=u+9;y<d-8;y+=5.2)for(let v=g+9;v<m-8;v+=6.4)Math.hypot(y-o.x,v-o.z)<46||(p+f)%2||!c(y,v,1.8)||t()<.12||(n.push({x:y,z:v,ry:t.range(-.05,.05),c:Math.floor(t()*5)}),l.push([y,v,1.8]))}));for(let u of a)for(let d of[-1,1]){let p=u.half+2.4,g=u.x-u.d[0]*9+Math.abs(u.d[1])*d*p,m=u.z-u.d[1]*9+Math.abs(u.d[0])*d*p;!Be.walkable(g,m)||u.side==="S"||(i.push(g,.19,m,u.d[0]?Math.PI/2:0),sh(i,t,u.d[1]),i.pop())}for(let u of Be.zones)rh(i,...u.relay);return n}var Rf=[[-34,-238,1],[31,-266,1.25],[101,-236,.9],[236,-38,1.1],[246,36,.9],[232,100,.8],[-238,40,1.1],[-252,-108,1.2],[-104,176,1],[22,196,1.2],[112,182,.85]];function F0(i){let e=Ft(5);for(let[t,n,s]of Rf)i.push(t,0,n,e()*3,0,0,s),ah(i,e),i.pop()}var N0=["#b8382a","#2c6598","#3b7d4a","#c8912f","#c9c0a8"];function O0(i,e){let t=new Hn;oh(t,Ft(99));let n=e.length,s=Object.keys(t.parts).map(l=>{let c=new Ui(t.geometry(l),yn[l==="dye"?"cloth":l],n);return c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,i.add(c),[l,c]}),r=new yt,a=new ge,o=l=>{let c=e[l];r.position.set(c.x,.19,c.z),r.rotation.set(c.flat?.05:0,c.ry+(c.flat?.35:0),c.flat?-.06:0),r.scale.set(c.flat?1.18:1,c.flat?.1:1,c.flat?1.15:1),r.updateMatrix();for(let[,h]of s)h.setMatrixAt(l,r.matrix),h.instanceMatrix.needsUpdate=!0};return e.forEach((l,c)=>{s.find(h=>h[0]==="dye")[1].setColorAt(c,a.set(N0[l.c%N0.length])),o(c)}),{list:e,crush(l,c,h){let u=null;for(let d=0;d<n;d++){let p=e[d];if(p.flat)continue;let g=p.x-l,m=p.z-c,f=h+1;g*g+m*m<f*f&&(p.flat=!0,o(d),u=p)}return u},reset(){e.forEach((l,c)=>{l.flat&&(l.flat=!1,o(c))})}}}function B0(i){let e=Yu,t=e/2,n=new Float32Array(e*e),s=new Float32Array(e*e),r=new Uint8Array(e*e*4),a=d=>Math.max(0,Math.min(e,Math.round(d+t)));for(let[d,p,g,m]of i)for(let f=a(g);f<a(m);f++)n.fill(1,f*e+a(d),f*e+a(p));let o=(d,p,g,m)=>{let f=1/(2*m+1);for(let x=0;x<e;x++){let _=0,y=v=>d[g===1?x*e+v:v*e+x];for(let v=0;v<m;v++)_+=y(v);for(let v=0;v<e;v++)v+m<e&&(_+=y(v+m)),v-m-1>=0&&(_-=y(v-m-1)),p[g===1?x*e+v:v*e+x]=_*f}};o(n,s,1,2),o(s,n,e,2),o(n,s,1,1),o(s,n,e,1);let l=(d,p)=>{let g=9;for(let[m,f]of p)g=Math.min(g,Math.abs(d-m)/f);return g},c=[],h=[];for(let d=0;d<e;d++)c.push(l(d+.5-t,Be.RV)),h.push(l(d+.5-t,Be.RH));for(let d=0;d<e;d++)for(let p=0;p<e;p++){let g=(d*e+p)*4,m=Math.min(c[p],h[d]),f=d-t;r[g]=Math.min(255,n[d*e+p]*255),r[g+1]=m<1.04&&(f<116||c[p]<1.04)?255:0,r[g+2]=Math.min(1,m)**2*255,r[g+3]=255}let u=new rn(r,e,e);u.minFilter=Bn,u.magFilter=Pt,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,_n.tGround.value=u}var Rt=Ye?ot:Gr.A.pal,dh=i=>Math.ceil(i/3)*3,Cf=i=>Math.floor(i/3)*3;Object.assign(qt,{min:[-264,0,-264],size:[528,20,528],cell:2});var Pf=(i,e)=>{let t=Be.zoneAt(i,e);return t===255?t0:t},Yr=(i,e,t)=>e.some(([n,s])=>Math.abs(i-n)<s+t),Zs=(i,e)=>{let t=!1;for(let[n,s]of Be.BX)if(i>n&&i<s){t=!0;break}if(!t)return 0;for(let[n,s]of Be.BZ)if(e>n&&e<s)return .19;return 0};function k0(i,e,t=0){let n=0;for(let s of Be.buildings)i>s.x0-t&&i<s.x1+t&&e>s.z0-t&&e<s.z1+t&&(n=Math.max(n,s.h+(s.floors>7?7:1)));return n}var z0=134;function Nb(i,e,t){let n=0;for(let s of Object.keys(e.parts)){let{p:r,n:a,c:o}=e.parts[s],l=new Map,c=yn[s]??yn.soft,h=s==="glow"||s==="facade"||s==="tower";for(let u=0;u<r.length;u+=9){let d=(r[u]+r[u+3]+r[u+6])/3,p=(r[u+2]+r[u+5]+r[u+8])/3,g=Math.floor((d+402)/z0)*100+Math.floor((p+402)/z0),m=l.get(g);m||l.set(g,m=[]),m.push(u)}for(let u of l.values()){let d=u.length*3,p=new Float32Array(d*3),g=new Int8Array(d*4),m=new Uint16Array(d*4),f=h?new Uint8Array(d):null,x=0;for(let v of u){let E=h?t(s,(r[v]+r[v+3]+r[v+6])/3,(r[v+1]+r[v+4]+r[v+7])/3,(r[v+2]+r[v+5]+r[v+8])/3):0;for(let S=0;S<3;S++,x++){let b=v+S*3;for(let M=0;M<3;M++)p[x*3+M]=r[b+M],g[x*4+M]=Math.round(a[b+M]*127),m[x*4+M]=Math.min(1,o[b+M])*65535;m[x*4+3]=65535,f&&(f[x]=E)}}let _=new Tt;_.setAttribute("position",new Et(p,3)),_.setAttribute("normal",new Et(g,4,!0)),_.setAttribute("color",new Et(m,4,!0)),f&&_.setAttribute("aZ",new Et(f,1));let y=new dt(_,c);y.castShadow=s!=="glow"&&s!=="ground"&&s!=="water",y.receiveShadow=!0,y.matrixAutoUpdate=!1,y.updateMatrix(),i.add(y),n+=u.length;for(let v of Object.values(_.attributes))v.onUpload(function(){this.array=null});_.computeBoundingSphere()}}return n}function H0(i,e){let t=Ub(i,e);for(;;){let n=t.next();if(n.done)return n.value}}function*Ub(i,e){let t=new Hn,n=Ft(30303),s=[],r=[],{RV:a,RH:o,BX:l,BZ:c,CANAL:h,EDGE:u,GATES:d,TOWER:p}=Be,g={sky:[]},m=Ft(4242),f=[];t.box("ground",Rt.asphalt,0,-.5,(h[0]-400)/2,800,.5,h[0]+400),t.box("ground",Rt.asphalt,0,-.5,(h[1]+400)/2,800,.5,400-h[1]),t.box("water",Ye?Rt.water:"#1c2c34",0,-3.2,(h[0]+h[1])/2,800,.4,h[1]-h[0]);let x=[];{let D=-400;for(let F of Be.BRIDGES)x.push([D,F.x-F.half]),D=F.x+F.half;x.push([D,400])}for(let D of h){t.box("wall",Rt.concrete,0,-3.2,D,800,3.4,.8);for(let[F,H]of x)t.box("wall",Rt.trim,(F+H)/2,.2,D,H-F,.75,.5)}for(let[D,F]of l)for(let[H,Q]of c){let ce=F-D,B=Q-H,re=(D+F)/2,k=(H+Q)/2,te=Be.zoneAt(re,k)===Be.CORE_ZONE;t.box("ground",Rt.curb,re,0,k,ce,.17,B),t.box("ground",te?Rt.paving:Rt.side,re,.02,k,ce-.5,.17,B-.5)}for(let[D,F]of a)for(let H=-u-96;H<112;H+=6)if(!Yr(H,o,5)&&(t.box("ground",Rt.lane,D,0,H,.18,.02,2.6),F>8))for(let Q of[-1,1])t.box("ground",Rt.lane,D+Q*4.5,0,H,.14,.02,2.6);for(let[D,F]of o)for(let H=-u-96;H<u+96;H+=6)if(!Yr(H,a,5)&&(t.box("ground",Rt.lane,H,0,D,2.6,.02,.18),F>8))for(let Q of[-1,1])t.box("ground",Rt.lane,H,0,D+Q*4.5,2.6,.02,.14);for(let[D,F]of a)for(let[H,Q]of o)for(let ce of[-1,1]){for(let B=-F+1;B<F;B+=1.1)t.box("ground",Rt.lane,D+B,0,H+ce*(Q+2),.5,.022,2.4);for(let B=-Q+1;B<Q;B+=1.1)t.box("ground",Rt.lane,D+ce*(F+2),0,H+B,2.4,.022,.5)}for(let{x:D,half:F}of Be.BRIDGES){let H=(h[0]+h[1])/2,Q=h[1]-h[0];t.box("ground",Rt.asphalt,D,-.6,H,F*2+1,.65,Q+2);for(let ce=-9;ce<=9;ce+=6)t.box("ground",Rt.lane,D,.05,H+ce,.18,.02,2.6);for(let ce of[-1,1]){t.box("wall",Rt.trim,D+ce*(F+.3),0,H,.6,1.1,Q+3),t.box("wall",Rt.concrete,D,-3,H+ce*5,F*2,2.5,1.6);for(let B of h)t.box("wall",Rt.trim,D+ce*(F+.3),0,B,1.3,2.6,1.3),t.add("glow","ball",Rt.lamp,D+ce*(F+.3),3,B,.8,.8,.8),s.push({p:[D+ce*(F+.3),3,B],circ:Pf(D+ce*3,B)})}}yield;function _(D,F,H,Q,ce,B={}){let re=ce*3.2,k=F-D,te=Q-H;k<6||te<6||(Ye&&f.push([D,F,H,Q]),t.push((D+F)/2,0,(H+Q)/2),lh(t,Rt,n,k,te,ce,{...B,day:Ye,R2:m}),t.pop())}for(let D of Be.buildings)_(D.x0,D.x1,D.z0,D.z1,D.floors,D.kind==="hospital"?{col:Ye?"#d9d0bc":"#9a978c"}:{});yield;{let{x:D,z:F,r:H}=Be.helipad;t.add("ground","cyl","#55585a",D,.2,F,H*2,.06,H*2);for(let[Q,ce,B]of[[-3,1,8],[3,1,8],[0,6,1]])t.box("ground",Rt.lane,D+Q,.27,F,ce,.02,B)}{let D=Be.park;for(let F=0;F<30;F++){let H=n.range(D.x0+5,D.x1-5),Q=n.range(D.z0+5,D.z1-5);Ye?F%3?Ys(t,n,H,Q,n.range(.9,1.2)):To(t,n,H,Q,n.range(1,1.7)):go(t,Rt,n,H,Q,n.range(1,1.6))}}for(let D of Be.lots)for(let F=0;F*3+3<D.x1-D.x0;F++)n()<.8&&r.push({x:D.x0+2+F*3,z:(D.z0+D.z1)/2+(F%2?5:-5),ry:F%2?0:Math.PI});let y=[[-400,-330],[-320,-270],[-260,-211],...l.map(([D,F])=>[D+5,F-5]),[211,260],[270,320],[330,400]],v=[[-400,-340],[-330,-275],[-265,-211],...c.slice(0,4).map(([D,F])=>[D+5,F-5]),[84,111],[152,205],[215,270],[280,340]];for(let[D,F]of y)for(let[H,Q]of v){if(D>-u-1&&F<u+1&&H>-u-1&&Q<116)continue;let ce=Math.abs((D+F)/2)>u&&H>-200&&H<116;for(let B=dh(D);B<F-9;){let re=12+Math.floor(n()*6)*3;F-B-re<12&&(re=Cf(F)-B);let k=Q-H>42&&n()<.7?dh(H+(Q-H)*n.range(.35,.65)):0;for(let[te,ee]of k?[[dh(H),k-3],[k+3,Cf(Q)]]:[[dh(H),Cf(Q)]])if(n()<.9){let pe=Math.floor(n()*3)*3,we=Ye?1+(n()<.3):H>140?1+Math.floor(n()*2):ce?1+Math.floor(n()*3):2+Math.floor(n()*n()*7);_(B,B+re,te+(n()<.5?pe:0),ee,we,{plain:!0,roof:n.pick(["#1c2024","#23262a","#171b1f","#282725"])})}B+=re+(n()<.35?6:3)}}yield,ch(t,Rt,p);let E=[p.x,40.6,p.z];for(let D=0;D<18;D++){let F=D/18*6.283;Math.abs(Math.cos(F))>.94||Math.abs(Math.sin(F))>.94||(Ye?Ys(t,n,p.x+Math.cos(F)*27,p.z+Math.sin(F)*27,1.1):go(t,Rt,n,p.x+Math.cos(F)*27,p.z+Math.sin(F)*27,1))}let S=(D,F,H)=>{let Q=[];Wc(t,Rt,D,F,H,!0,Q),s.push({p:Q[0],circ:Pf(D,F),foot:[D,F]})};for(let[D,F]of a)for(let H=-178,Q=0;H<112;H+=27,Q++)if(!Yr(H,o,3)){let ce=Q%2?1:-1;S(D+ce*(F+.8),H,-ce*Math.PI/2)}for(let[D,F]of o)for(let H=-178,Q=0;H<182;H+=27,Q++)if(!Yr(H,a,3)){let ce=Q%2?1:-1;S(H,D+ce*(F+.8),ce>0?Math.PI:0)}for(let D=-178;D<182;D+=22)Yr(D,a,2)||S(D,115,Math.PI);for(let D=0;D<150&&r.length<100;D++){let F=n()<.5,[H,Q]=n.pick(F?a:o),ce=n.range(-176,F?106:176),B=n.pick([-1,1])*(Q-1.2);if(Yr(ce,F?o:a,7)||d.some(te=>Math.hypot((F?H:ce)-te.x,(F?ce:H)-te.z)<34))continue;let re=F?H+B:ce,k=F?ce:H+B;Math.hypot(re-p.x,k-p.z)<30||r.some(te=>Math.hypot(te.x-re,te.z-k)<6)||r.push({x:re,z:k,ry:(F?0:Math.PI/2)+n.range(-.1,.1)})}for(let[D,F,H]of Be.BLOCKED)hh(t,n,D,F,H);for(let[D,F,H,Q]of Be.fences)uh(t,Rt,n,D,F,H,Q);let b=(D,F)=>Math.abs(D)<u+1&&F>-u-1&&F<146;yield;let M=Ye?U0(t,s):null;Ye&&(F0(t),B0(f)),yield;let T=Nb(i,t,(D,F,H,Q)=>D==="tower"?mo:Math.hypot(F-p.x,Q-p.z)<8&&H>30?mo:b(F,Q)?Pf(F,Q):Ku),C=s.map(({p:D,circ:F})=>({p:D,circ:F,c:"#ff9d45",k:D[1]>5?290:90,r:34,...D[1]>5?{to:[D[0],0,D[2]],ang:1.2,pen:.7}:{}}));d.forEach((D,F)=>{let[H,Q]=D.d;for(let ce of[-1,1]){let B=D.half+3.5,re=D.x-Q*ce*B+H*1.5,k=D.z+H*ce*B+Q*1.5;C.push({p:[re,6,k],circ:$u+F,c:"#dfeaff",k:900,r:62,to:[re+H*20+Q*ce*6,0,k+Q*20-H*ce*6],ang:.8,pen:.65}),C.push({p:[re,9,k],circ:$u+F,c:"#dfeaff",k:2400,r:95,to:[D.x+H*46,0,D.z+Q*46],ang:.42,pen:.8})}});for(let[D,F]of[[0,13],[0,-13],[14,0],[-14,0]])C.push({p:[p.x+D,14,p.z+F],circ:mo,c:"#ffd9a0",k:420,r:60});yield;let I=Ye?{power:new Float32Array(qr).fill(1),set(D,F){this.power[D]=F},flush(){}}:r0(C,Be.zoneAt),R=a0(s.filter(D=>D.p[1]>5));Ye||i.add(R);let O=o0([...s.map(({p:D,circ:F})=>({p:D,circ:F,c:"#ff9d45",k:.55,w:.9,l:3.6})),...s.filter(D=>D.p[2]>112).map(({p:D,circ:F})=>({p:[D[0],D[1]+3,D[2]],circ:F,c:"#ff9d45",k:.9,w:1.2,l:7})),{p:E,circ:mo,c:"#fff0c8",k:1.1,w:3,l:12}]);Ye||i.add(O),yield;{let F=new Uint8Array(409600).fill(0);for(let Q=0;Q<640;Q++)for(let ce=0;ce<640;ce++){let B=Be.cellOf(ce-320,Q-320);F[Q*640+ce]=Be.grid.walk[B]||Math.hypot(ce-320-p.x,Q-320-p.z)<p.r+2?255:0}for(let Q of Be.buildings)for(let ce=Math.max(0,Math.floor(Q.z0+320));ce<Q.z1+320;ce++)F.fill(0,ce*640+Math.floor(Q.x0+320),ce*640+Math.floor(Q.x1+320));let H=new rn(F,640,640,gs);H.magFilter=H.minFilter=Pt,H.unpackAlignment=1,H.needsUpdate=!0,pt.tWalk.value=H}let P=d.map(D=>{let F=Mo(D.half*2+8),H=F.userData;for(let Q of["broken","hurt","ok"])H.setState(Q);return F.position.set(D.x+D.d[0]*.7,0,D.z+D.d[1]*.7),F.rotation.y=Math.atan2(D.d[0],D.d[1]),i.add(F),F.traverse(Q=>{Q.castShadow=Ye&&!!Q.isMesh&&!Q.material.transparent}),F}),U=Be.zones.map(D=>{let F=So();return F.position.set(D.relay[0],Zs(...D.relay),D.relay[1]),i.add(F),F.traverse(H=>{H.castShadow=Ye&&!!H.isMesh&&!H.material.transparent}),F}),G=wo(15.5,.2);G.position.set(p.x,0,p.z),G.traverse(D=>{D.castShadow=!1}),i.add(G);let W=Fb(i,r,n);return{market:Ye?O0(i,M):null,power:I,gates:P,relays:U,mark:G,beacon:E,cones:R,wetLights:O,fleet:W,tris:T,lamps:s}}function Fb(i,e,t){let n=new Hn({cyl:"cyl6"});fh(n);let s=e.length,r=Object.keys(n.parts).map(u=>{let d=new Ui(n.geometry(u),yn[u],s);return d.receiveShadow=!0,d.castShadow=Ye,d.frustumCulled=!1,i.add(d),[u,d]}),a=new ge,o=new yt,l=u=>{let d=e[u];o.position.set(d.x,d.y,d.z),o.rotation.set(0,d.ry,d.tilt),o.scale.set(1,d.flat,1),o.updateMatrix();for(let[,p]of r)p.setMatrixAt(u,o.matrix),p.instanceMatrix.needsUpdate=!0};e.forEach((u,d)=>{u.y=Zs(u.x,u.z),u.tilt=0,u.flat=1,r.find(p=>p[0]==="metal")[1].setColorAt(d,a.set(t.pick(Rt.cars))),l(d)});let c=null,h=()=>{if(c)return c;c=new Map;for(let u of e)for(let d=Math.floor((u.x-3)/8);d<=Math.floor((u.x+3)/8);d++)for(let p=Math.floor((u.z-3)/8);p<=Math.floor((u.z+3)/8);p++){let g=d*1e3+p;c.has(g)?c.get(g).push(u):c.set(g,[u])}return c};return{list:e,shove(u,d,p){let g=!1;for(let m=0;m<s;m++){let f=e[m],x=f.x-u,_=f.z-d,y=p+1.5,v=x*x+_*_;if(v>y*y||f.flat<1)continue;let E=Math.sqrt(v)||.01,S=y-E,b=f.x+x/E*S,M=f.z+_/E*S;Be.unitFree(b,M,1.2)&&!f.stuck?(f.x=b,f.z=M,f.ry+=(x*Math.cos(f.ry)-_*Math.sin(f.ry)>0?1:-1)*S*.18,f.y=Zs(b,M)):(f.stuck=!0,f.flat=.42,f.tilt=.07,g=!0),c=null,l(m)}return g},solid(u,d){let p=h().get(Math.floor(u/8)*1e3+Math.floor(d/8));if(p)for(let g of p){let m=u-g.x,f=d-g.z,x=Math.sin(g.ry),_=Math.cos(g.ry);if(Math.abs(m*_-f*x)<1.1&&Math.abs(m*x+f*_)<2.4)return!0}return!1}}}var If={high:{px:37e5,aa:4,bloom:!0,dust:1,shadow:4096,cast:!0,moon:!0,sunGap:.3},mid:{px:21e5,aa:2,bloom:!0,dust:.6,shadow:4096,cast:!0,moon:!0,sunGap:.3},pad:{px:15e5,aa:2,bloom:!1,dust:.3,shadow:1024,cast:!1,moon:!1,sunGap:2},low:{px:1e6,aa:0,bloom:!1,dust:.3,shadow:1024,cast:!1,moon:!1,sunGap:2}},V0=30,Ao=Math.tan(V0*Math.PI/360),Df=55*Math.PI/180,Ob=64*Math.PI/180;function G0(i){let e=If[i],t=1,n=1,s=1,r=new to({antialias:!1,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=ds,r.domElement.id="view",document.body.prepend(r.domElement),r.info.autoReset=!1;let a=new pi,o=new tn(V0,1,20,900);o.layers.enable(1);let l=new Bc(r,new Lt(4,4,{type:Ut,samples:e.aa}));l.addPass(new zc(a,o));let c=new Hr(new We(4,4),.2,.6,1.15),h=c.setSize.bind(c);c.setSize=(T,C)=>h(T/2,C/2),c.enabled=e.bloom,l.addPass(c);let u={ex:{value:1.5},vg:{value:.85},hurt:{value:0},day:{value:0},sat:{value:.92},tDiffuse:{value:null}},d=new kr(new ut({uniforms:u,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float ex,vg,hurt,day,sat;varying vec2 vUv;float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 q=vUv-.5;vec3 c=texture2D(tDiffuse,vUv).rgb*ex;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c+=vec3(-.0015,.0006,.0045)*(1.-l)*(1.-day);c*=1.-dot(q,q)*vg;c=mix(c,vec3(.42,.02,.01)*(l+.12),hurt*smoothstep(.12,.55,dot(q,q)*1.6));c=clamp(c,0.,1.);
      c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(hash(vUv*991.)-.5)*.022;gl_FragColor=vec4(c,1.);}`}));d.uniforms=d.material.uniforms=u,l.addPass(d);function p(){n=innerWidth,s=innerHeight;let T=Math.min(devicePixelRatio,Math.sqrt(e.px/(n*s)))*t;r.setPixelRatio(T),r.setSize(n,s),l.setPixelRatio(T),l.setSize(n,s),o.aspect=n/s,o.updateProjectionMatrix(),g.fit()}let g={x:0,z:0,d:200,zoom:1,map:0,wantMap:!1,base:190,shake:0,pitch:Df,focus:new V,radius:60,fit(){let T=10.4*Math.pow(s/1080,.4)*(e.dprHint??1);this.base=s/(2*Ao*T),this.whole=Math.max(430/(2*Ao),470/(2*Ao*(n/s)))*.99},update(T,C,I,R){let O=R?1:1-Math.exp(-T*5.5);this.x+=(C-this.x)*O,this.z+=(I-this.z)*O;let P=R?1:1-Math.exp(-T*5);this.map+=((this.wantMap?1:0)-this.map)*P,this.map<.002&&(this.map=0);let U=this.map*this.map*(3-2*this.map),G=this.base*this.zoom,W=G*Math.pow(this.whole/G,U),se=Df+(Ob-Df)*U,D=this.x*(1-U),F=this.z*(1-U)+-24*U;this.d+=(W-this.d)*(R?1:1-Math.exp(-T*10)),this.map>0&&(this.d=W),this.shake=Math.max(0,this.shake-T*2.2);let H=this.shake*this.shake*.9,Q=performance.now()*.05;this.focus.set(D,0,F),o.position.set(D+Math.sin(Q*1.3)*H,Math.sin(se)*this.d+Math.cos(Q)*H,F+Math.cos(se)*this.d),o.lookAt(D,0,F),o.near=Math.max(8,this.d-170-200*U),o.far=this.d+420+500*U,o.updateProjectionMatrix(),o.updateMatrixWorld(),o.userData.px=2*Ao/r.domElement.height,this.radius=this.d*Ao*1.3}},m=[],f=new yt,x=[],_=new gi,y=new qe,v=new cn;f.matrixAutoUpdate=!1,f.name="still",a.add(f),f.updateMatrixWorld=()=>{for(let T of f.children)T.isGroup&&E.has(T)&&T.updateMatrixWorld()};let E=new Set;function S(T,C=0,I=!1){T.updateWorldMatrix(!0,!1),T.updateMatrixWorld(!0),!C&&!T.geometry.boundingSphere&&T.geometry.computeBoundingSphere();let R=C?new V().setFromMatrixPosition(T.matrixWorld):T.geometry.boundingSphere.center.clone().applyMatrix4(T.matrixWorld);m.push({o:T,x:R.x,y:R.y,z:R.z,r:C||T.geometry.boundingSphere.radius*T.matrixWorld.getMaxScaleOnAxis()}),a.remove(T),T.parent=f,I?E.add(T):T.traverse(O=>{O.isSkinnedMesh&&!O.skeleton.fixed&&(O.skeleton.update(),O.skeleton.fixed=!0,O.skeleton.update=()=>{})})}function b(){let T=r.shadowMap.needsUpdate,C=l.passes[0].camera;_.setFromProjectionMatrix(y.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));let I=0;for(let R of m)v.center.set(R.x,R.y,R.z),v.radius=R.r,(T||_.intersectsSphere(v))&&(x[I++]=R.o);x.length=I,f.children=x}let M=new V;return{renderer:r,scene:a,camera:o,composer:l,look:u,rig:g,resize:p,tiers:If,get W(){return n},get H(){return s},get tier(){return e},bloom:c,setScale(T){t=T,p()},get scale(){return t},setTier(T){e=If[T],c.enabled=e.bloom,this.setSamples(e.aa),p()},setSamples(T){for(let C of[l.renderTarget1,l.renderTarget2])C.samples!==T&&(C.samples=T,C.dispose())},get samples(){return l.renderTarget1.samples},ground(T,C,I){M.set(T/n*2-1,1-C/s*2,.5).unproject(o).sub(o.position);let R=(.3-o.position.y)/Math.min(-.05,M.y);return I.x=o.position.x+M.x*R,I.z=o.position.z+M.z*R,I},keep:S,render(){r.info.reset(),b(),l.render(),r.shadowMap.needsUpdate=!1},census(){let T={},C={},I=U=>{for(let G=U;G;G=G.parent)if(G.name)return G.name;return""},R=r.renderBufferDirect;r.renderBufferDirect=function(U,G,W,se,D,F){let H=r.info.render,Q=H.calls,ce=H.triangles;R.call(r,U,G,W,se,D,F);let B=[U===o?"scene":U.isOrthographicCamera?"pass":"other",I(D),D.isInstancedMesh?"Instanced"+D.count:D.type,se.name||se.type+se.id,W.type==="InstancedBufferGeometry"?"inst":""].join(" "),re=T[B]??={calls:0,tris:0,objs:new Set};re.calls+=H.calls-Q,re.tris+=H.triangles-ce,re.objs.add(D.id)},this.render(),r.renderBufferDirect=R;let O=0,P=0;for(let U of a.children){let G=0,W=0;U.traverse(()=>G++),U.traverseVisible(()=>W++),O+=G,P+=W;let se=`${U.name||U.type}${U.children.length?"+"+U.children.length:""}`,D=C[se]??={of:0,nodes:0,visited:0};D.of++,D.nodes+=G,D.visited+=W}return{calls:Object.entries(T).map(([U,G])=>({k:U,calls:G.calls,tris:G.tris,objs:G.objs.size})).sort((U,G)=>G.calls-U.calls),nodes:O,visited:P,graph:Object.entries(C).sort((U,G)=>G[1].nodes-U[1].nodes).slice(0,14),particles:(()=>{let U=0;return a.traverse(G=>{let W=G.geometry?.attributes,se=W?.a0?.data;if(!W?.a3||se?.stride!==16)return;let D=G.material.uniforms.uT.value,F=se.array;for(let H=0;H<F.length;H+=16)F[H+3]>=0&&D>=F[H+3]&&D<F[H+3]+F[H+7]&&U++}),U})(),programs:r.info.programs.length,textures:r.info.memory.textures,geometries:r.info.memory.geometries}}}}var Zi=Wi.time!=="day",W0=i=>i.map(e=>e.toFixed(1)).join(),Ro=Zi?`uniform vec3 uAmb;uniform sampler3D tVC;uniform sampler2D tLamp,tDyn;uniform vec4 uLB,uDB;
  vec3 air(vec3 p){vec2 pw=texture(tLamp,(p.xz-uLB.xy)*uLB.zw).rg*2.;vec3 L=uAmb*mix(.4,1.,min(pw.g,1.)),q=(p-vec3(${W0(qt.min)}))/vec3(${W0(qt.size)});
  if(q.x>0.&&q.z>0.&&q.x<1.&&q.z<1.)L+=texture(tVC,vec3(q.x,clamp(q.y,.03,.97),q.z)).rgb*pw.r*.6*(1.-smoothstep(.9,1.6,q.y));
  return L+min(texture(tDyn,(p.xz-uDB.xy)*uDB.zw).rgb*.6*exp(-max(p.y,0.)*.07),vec3(2.6));}`:"uniform vec3 uAmb;vec3 air(vec3 p){return uAmb;}",Lf={value:new ge},q0={value:null},$s=null,Yi=null,Zr=()=>Zi?{uAmb:Lf,tVC:q0,tLamp:pt.tLamp,tDyn:pt.tDyn,uLB:pt.uLB,uDB:pt.uDB}:{uAmb:Lf};function X0(i){if(Zi&&(q0.value=Vr.tVC?.value??null),!$s)for(let a of i.children)a.isHemisphereLight&&($s=a),a.isDirectionalLight&&(Yi=a);if(!$s)return;let e=Zi?2.2:1,t=$s.intensity*.8*e,n=Yi?Yi.intensity*.5*e:0,s=Lf.value;s.setRGB($s.color.r*t+(Yi?Yi.color.r*n:0),$s.color.g*t+(Yi?Yi.color.g*n:0),$s.color.b*t+(Yi?Yi.color.b*n:0));let r=(s.r+s.g+s.b)/3;s.setRGB((s.r+r)/2,(s.g+r)/2,(s.b+r)/2)}var Bb=[-1,-1,0,1,-1,0,1,1,0,-1,1,0],Kr=()=>{let i=new an;return i.setAttribute("position",new ht(Bb,3)),i.setIndex([0,1,2,0,2,3]),i},Ms={transparent:!0,side:At,depthWrite:!1,blending:xi,blendSrc:ci,blendDst:ki},Y0=[.5,.72,.9,1],$r=class{constructor(e,t){this.max=this.cap=e,this.n=t,this.a=new Float32Array(e*t);for(let n=3;n<this.a.length;n+=t)this.a[n]=-1e6;this.b=new li(this.a,t),this.b.setUsage(Gi),this.ends=new Float64Array(e),this.rank=new Uint8Array(e),this.at=0,this.live=0,this.peak=0,this.lo=e,this.hi=-1,this.dropped=0,this.used=0}attrs(e,...t){let n=0;return t.forEach((s,r)=>{e.setAttribute("a"+r,new si(this.b,s,n)),n+=s}),this.g=e,e.instanceCount=0,e}room(e){return this.live<this.cap*Y0[e]}take(e,t,n=1){let s=this.at;if(this.live>=this.cap*Y0[n]){if(n<3)return this.dropped++,-1;let r=-1,a=3;for(let o=0;o<64;o++){let l=(this.at+o*7)%this.cap;this.rank[l]<a&&(a=this.rank[l],r=l)}if(r<0)return-1;s=r,this.at=(r+1)%this.cap}else{for(;s<this.max&&this.ends[s]>e;)s++;if(s>=this.max){for(s=0;s<this.max&&this.ends[s]>e;)s++;if(s>=this.max)return-1}this.at=s+1,this.live++}return this.ends[s]=t,this.rank[s]=n,s<this.lo&&(this.lo=s),s>this.hi&&(this.hi=s),s>=this.used&&(this.used=s+1),s*this.n}flush(e){let t=0,n=0,s=this.ends;for(let r=0,a=this.used;r<a;r++)s[r]>e&&(t++,n=r+1);if(this.live=t,t>this.peak&&(this.peak=t),this.used=n,this.at=0,this.g.instanceCount=n,this.hi>=this.lo){let r=this.lo*this.n,a=(this.hi+1)*this.n;for(let o of this.b.updateRanges)r=Math.min(r,o.start),a=Math.max(a,o.start+o.count);this.b.clearUpdateRanges(),this.b.addUpdateRange(r,a-r),this.b.needsUpdate=!0,this.lo=this.max,this.hi=-1}}clear(){this.ends.fill(0),this.live=this.used=0}};var Ks=Ft(311),Ff=Math.PI*2,zb=0,kb=2,Z0=5,$0=6,Nf={high:400,mid:250,low:120},Hb=.22,Uf=2.5;function Vb(){let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d"),n=t.createImageData(512,256),s=n.data,r=(u,d)=>{let p=Math.sin(u*127.1+d*311.7)*43758.5453;return p-Math.floor(p)},a=(u,d)=>{let p=Math.floor(u),g=Math.floor(d),m=u-p,f=d-g,x=m*m*(3-2*m),_=f*f*(3-2*f);return(r(p,g)*(1-x)+r(p+1,g)*x)*(1-_)+(r(p,g+1)*(1-x)+r(p+1,g+1)*x)*_},o=(u,d)=>a(u,d)*.5+a(u*2.1,d*2.1)*.27+a(u*4.3,d*4.3)*.15+a(u*9,d*9)*.08,l=(u,d,p)=>{let g=Math.min(1,Math.max(0,(p-u)/(d-u)));return g*g*(3-2*g)},c=Array.from({length:11},(u,d)=>[-.86+d*.172+(r(d,3)-.5)*.08,(r(d,9)-.5)*.7,.05+r(d,5)*.045]);for(let u=0;u<2;u++)for(let d=0;d<4;d++){let p=d+u*4,g=p*13.7;for(let m=0;m<128;m++)for(let f=0;f<128;f++){let x=(f+.5)/128*2-1,_=(m+.5)/128*2-1,y=Math.hypot(x,_),v=Math.atan2(_,x),E=o(x*3+g,_*3+g),S=o(x*13+g,_*13),b=o(Math.cos(v)*5+g,Math.sin(v)*5+3),M=1-l(.88,1,Math.max(Math.abs(x),Math.abs(_))),T=.03,C=0;if(p<2)C=l(1.02,.18,y+(E-.5)*.7+(b-.5)*.7)*.93,T=.018+.05*l(.3,.9,y)+.035*S;else if(p<4){let R=y+(E-.5)*.24+(b-.5)*.12,O=l(.5,.4,R),P=l(.36,.5,R)*l(.74,.56,R),U=(x*.55-_*.83)/Math.max(y,.05),G=l(.62,.7,S)*l(1,.55,y);T=.02+O*(.05*Math.max(0,-U)+.02*E)+P*(.026+.022*U+.05*(S-.5))+G*.022,C=Math.max(O,P*.95,G*.8,l(.95,.4,R)*.5)}else if(p===Z0)for(let R of c){let O=Math.hypot(x-R[0],_-R[1])/R[2]+(S-.5)*.7,P=l(1,.7,O),U=l(.8,1.1,O)*l(1.9,1.3,O);P>C&&(C=P,T=.02),U*.75>C&&(C=U*.75,T=.07)}let I=((u*128+m)*128*4+d*128+f)*4;s[I]=s[I+1]=s[I+2]=255*Math.sqrt(Math.min(1,Math.max(0,T))),s[I+3]=255*Math.min(1,Math.max(0,C*M))}}t.putImageData(n,0,0);for(let u=$0;u<8;u++)for(let d=0;d<22;d++){let p=(u-4)*128+64+(r(d,u)+r(d,u+9)-1)*128*.42,g=128*1.5+(r(d,u+4)+r(d,u+5)-1)*128*.42;t.save(),t.translate(p,g),t.rotate(r(d,7+u)*Ff),t.scale(128/256,128/256),t.fillStyle="#b4b4b4",t.fillRect(-9,-2.6,18,5.2),t.fillStyle="#ffffff",t.fillRect(-9,-2.6,14,1.8),t.fillStyle="#4a4a4a",t.fillRect(7,-2.6,3,5.2),t.restore()}let h=new Fi(e);return h.premultiplyAlpha=!1,h.anisotropy=4,h}function K0(i){let e=Nf.high,t=new Float32Array(e*12),n=new li(t,12),s=new an;n.setUsage(Gi),s.setAttribute("position",new ht([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3)),s.setIndex([0,2,1,0,3,2]),["a0","a1","a2"].forEach((g,m)=>s.setAttribute(g,new si(n,4,m*4)));let r={value:0},a=new dt(s,new ut({...Ms,uniforms:{uT:r,map:{value:Vb()},...Zr()},vertexShader:`attribute vec4 a0,a1,a2;uniform float uT;varying vec2 q,uv2;varying vec3 L;varying vec4 k;${Ro}
      void main(){float age=uT-a1.w,out_=clamp((a2.y-uT)/${Uf.toFixed(1)},0.,1.);if(age<0.||out_<=0.||a1.x<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
      float s=sin(a0.w),c=cos(a0.w);vec2 p=position.xz*a1.xy;vec3 w=vec3(a0.x+p.x*c+p.y*s,a0.y+.03,a0.z-p.x*s+p.y*c);L=air(w)*.3183;q=position.xz;uv2=(vec2(mod(a1.z,4.),floor(a1.z/4.))+vec2(q.x*.5+.5,q.y*.5+.5))*vec2(.25,.5);uv2.y=1.-uv2.y;
      k=vec4(a2.x*out_*smoothstep(0.,.08,age),a2.z*exp(-age*.75),a2.w,0.);vec4 m=viewMatrix*vec4(w,1.);m.xyz+=normalize(-m.xyz)*.3;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q,uv2;varying vec3 L;varying vec4 k;uniform sampler2D map;void main(){vec4 t=texture2D(map,uv2);float l=t.r*t.r,a=t.a*k.x;vec3 c=mix(vec3(1.,.97,.92),vec3(.95,.62,.22)*1.6,k.z)*l*L*${Ye?"1.6":"2.2"};float e=k.y*t.a*smoothstep(.05,.012,l)*(1.-dot(q,q));gl_FragColor=vec4(c*a+vec3(1.5,.34,.05)*e*e,a);}`}));a.frustumCulled=!1,a.layers.set(1),a.renderOrder=1,a.name="fx",a.visible=!1,i.add(a);let o=e,l=0,c=0,h=!1,u=[0,0],d=g=>{let m=Math.round(o*Hb);return g?[o-m,m]:[0,o-m]};function p(g,m,f,x,_,y,v,E,S=0,b=0){let[M,T]=d(g),C=M+u[g]%T,I=C*12;u[g]=(u[g]+1)%T,t[I]=m,t[I+1]=Zs(m,f),t[I+2]=f,t[I+3]=x,t[I+4]=_,t[I+5]=y,t[I+6]=v,t[I+7]=l,t[I+8]=E,t[I+9]=1e9,t[I+10]=S,t[I+11]=b;let R=M+(u[g]+5)%T,O=R*12;t[O+4]>0&&t[O+9]>l+Uf&&(t[O+9]=l+Uf),h=!0}return{mesh:a,scorch:(g,m,f)=>p(0,g,m,Ks()*Ff,f,f*(.85+Ks()*.3),zb+(Ks()<.5?0:1),.9,f>3?.9:.4),crater:(g,m,f)=>p(0,g,m,(Ks()-.5)*.9,f,f,kb+(Ks()<.5?0:1),1,1.1),pits:(g,m,f,x,_,y=.9)=>p(0,g,m,Math.atan2(-x,f),_/2,y,Z0,.95,.5),casings:(g,m,f=1.3)=>p(1,g,m,Ks()*Ff,f,f,$0+(Ks()<.5?0:1),1,0,1),quality(g){let m=Nf[g]??Nf.low;if(m!==o){o=m;for(let f=m;f<e;f++)t[f*12+4]=0;u[0]=u[1]=0,h=!0}},update(g){if(l=r.value=g,!h)return;h=!1,n.needsUpdate=!0,c=0;let m=0;for(let f=0;f<o;f++)t[f*12+4]>0&&(m=f+1,t[f*12+9]>g&&c++);s.instanceCount=m,a.visible=m>0},count:()=>c,clear(){t.fill(0),u[0]=u[1]=0,h=!0}}}var Gb=0;var Wb=3,qb=4,ph=72,mh=40,Co=120,gh=16;function J0(i,e,t){let n=[],s=[];for(let f=0;f<=ph;f++)if(n.push(f/ph,-1,0,f/ph,1,0),f<ph){let x=f*2;s.push(x,x+2,x+1,x+1,x+2,x+3)}let r=new an;r.setAttribute("position",new ht(n,3)),r.setIndex(s);let a=new Float32Array(Co*gh),o=new li(a,gh);o.setUsage(Gi),["a0","a1","a2","a3"].forEach((f,x)=>r.setAttribute(f,new si(o,4,x*4)));let l=new dt(r,new ut({...Ms,side:At,uniforms:{uT:e,uPx:t},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec4 c;varying vec2 q;varying vec4 k;
      void main(){float t=uT-a2.x,u=clamp(t/a2.y,0.,1.);if(a1.w<=0.||t<0.||t>a2.y){gl_Position=vec4(2.,2.,2.,1.);return;}
      float R=mix(a2.w,a0.z,u),v=position.y;vec3 w=vec3(a0.x,a3.w,a0.y);vec4 o=viewMatrix*vec4(w,1.);float px=-o.z*uPx,W=max(a2.z,px*1.1);c=a1;k=vec4(a0.w,u,0.,0.);
      if(a0.w<1.5){float an=a0.w<.5?position.x*6.28319:a3.x+(position.x*2.-1.)*a3.y;vec2 d=vec2(sin(an),cos(an));w.xz+=d*(R+v*W);q=vec2(position.x,v);if(a0.w>.5)c.a*=smoothstep(0.,.12,min(position.x,1.-position.x));}
      else if(a0.w<2.5){vec2 d=vec2(sin(a3.x),cos(a3.x));w.xz+=d*R*position.x+vec2(d.y,-d.x)*v*W;q=vec2(R*position.x,v);k.z=a3.y;}
      else{float an=position.x*6.28319,r=v*.5+.5;vec2 d=vec2(sin(an),cos(an));w.xz+=d*R*r;q=d*r;k.w=a0.x+a0.y;}
      vec4 m=viewMatrix*vec4(w,1.);m.xyz+=normalize(-m.xyz)*.35;gl_Position=projectionMatrix*m;if(a3.z>.5)gl_Position.z=-gl_Position.w*.98;}`,fragmentShader:`varying vec4 c;varying vec2 q;varying vec4 k;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
      void main(){float a=c.a;vec3 l=c.rgb;
      if(k.x<2.5){a*=1.-smoothstep(.55,1.,abs(q.y));if(k.z>0.)a*=step(.42,fract(q.x/k.z));gl_FragColor=vec4(l*a,a*${Ye?".95":".6"});return;}
      float r=length(q);if(k.x<3.5){a*=1.-smoothstep(.97,1.,r);gl_FragColor=vec4(l*a,a*${Ye?".8":".35"});return;}
      float e=r+(n(q*3.+k.w)-.5)*.5+(n(q*9.+k.w)-.5)*.16,s=smoothstep(0.,.07,k.y)*(1.-smoothstep(.75,1.,k.y)),b=n(q*7.+vec2(0.,k.y*9.));a*=(1.-smoothstep(.78,.86,e))*s;float rim=smoothstep(.62,.8,e);gl_FragColor=vec4(l*(.42+.55*rim+.9*smoothstep(.72,.8,b))*a,a*.86);}`}));l.frustumCulled=!1,l.layers.set(1),l.renderOrder=4,l.name="fx",i.add(l);let c=0,h=0,u=0,d=!0,p=new Float64Array(Co);function g(f,x,_,y,v,E,S,{life:b=1,k:M=1,from:T=v,dir:C=0,half:I=0,over:R=!1,y:O=.2,delay:P=0}={}){let U=f*gh;a[U]=_,a[U+1]=y,a[U+2]=v,a[U+3]=x,a[U+4]=S[0],a[U+5]=S[1],a[U+6]=S[2],a[U+7]=M,a[U+8]=c+P,a[U+9]=b,a[U+10]=E,a[U+11]=T,a[U+12]=C,a[U+13]=I,a[U+14]=R?1:0,a[U+15]=O,p[f]=c+P+b,d=!0}let m=(...f)=>{let x=mh,_=mh;for(;x<Co&&p[x]>c;x++)p[x]<p[_]&&(_=x);g(x<Co?x:_,...f)};return{mesh:l,ring:(f,x,_,y,v,E)=>m(Gb,f,x,_,y,v,E),pool:(f,x,_,y,v)=>m(qb,f,x,_,0,y,v),disc:(f,x,_,y,v)=>m(Wb,f,x,_,0,y,v),show(f,x,_,y,v,E,S){h<mh&&(g(h,f,x,_,y,v,E,{...S,life:1e6}),h++)},update(f){c=f;for(let _=h;_<u;_++)a[_*gh+7]=0,p[_]=0,d=!0;u=h,h=0;let x=u;for(let _=mh;_<Co;_++)p[_]>f&&(x=_+1);r.instanceCount=x,l.visible=x>0,d&&(o.needsUpdate=!0,d=!1)},clear(){a.fill(0),p.fill(0),d=!0}}}var j0=256,Mt=Ft(77),Po=Math.PI*2,{sin:$i,cos:Ki,sqrt:Q0,max:Jr,min:PA,round:eg,hypot:tg}=Math;function Hf(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=e.createImageData(256,256),n=(o,l)=>{let c=Math.sin(o*127.1+l*311.7)*43758.5453;return c-Math.floor(c)},s=(o,l)=>{let c=Math.floor(o),h=Math.floor(l),u=o-c,d=l-h,p=u*u*(3-2*u),g=d*d*(3-2*d);return(n(c,h)*(1-p)+n(c+1,h)*p)*(1-g)+(n(c,h+1)*(1-p)+n(c+1,h+1)*p)*g},r=(o,l)=>s(o,l)*.5+s(o*2.1,l*2.1)*.27+s(o*4.3,l*4.3)*.15+s(o*8.7,l*8.7)*.08;for(let o=0;o<256;o++)for(let l=0;l<256;l++){let c=(l>>7)+(o>>7)*2,h=((l&127)-63.5)/63.5,u=((o&127)-63.5)/63.5,d=r(h*2+c*9,u*2),p=r(h*2+5,u*2+c*7),g=Math.hypot(h,u)+(d-.5)*.75,m=Math.min(1,Math.max(0,(.86-g)/.7)),f=(l+o*256)*4;t.data[f]=t.data[f+1]=t.data[f+2]=255,t.data[f+3]=255*m*m*(3-2*m)*Math.min(1,.45+1.1*r(h*3.4+p*2.4+c*5,u*3.4+d*2.4))*Math.min(1,Math.max(0,(1-Math.hypot(h,u))*6))}e.putImageData(t,0,0);let a=new Fi(i);return a.premultiplyAlpha=!1,a}var Xb=0,Yb=1,jr=2,Zb=3,ng=5;var Js=9,ig=10,$b=11,Kb=12,sg=13;var Of={high:{parts:1500,trac:256,trail:600,cols:6,k:1,seg:12,bits:300},mid:{parts:900,trac:160,trail:350,cols:4,k:.62,seg:9,bits:160},low:{parts:400,trac:96,trail:160,cols:2,k:.34,seg:5,bits:60}},rg=[1.5,-.7],ag="vec2(1.5,-.7)",Jb="float hi=max(max(c.r,c.g),max(c.b,.001)),pa=clamp(hi*2.6,.3,1.);",[Bf,zf,kf]=Ye?[.46,.37,.26]:[.34,.33,.33];function og(i,{dust:e=1}={}){let t={value:0},n={value:.001},s={value:new V(0,0,0)},r=K0(i),a=J0(i,t,n),o=Of.high,l="",c=0,h=0,u=new $r(1500,16),d=u.attrs(Kr(),4,4,4,4),p=new dt(d,new ut({...Ms,uniforms:{uT:t,uPx:n,uMe:s,map:{value:Hf()},...Zr()},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q,uv2;varying vec3 c,L;varying float u,T;${Ro}
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){float t=uT-a0.w,life=a1.w;T=a2.z;if(t<0.||t>life){gl_Position=vec4(2.,2.,2.,1.);return;}
      u=t/life;c=a3.rgb;q=position.xy;L=vec3(0.);float drag=a3.w;vec3 v=a1.xyz,p=a0.xyz+v*(drag>0.?(1.-exp(-drag*t))/drag:t);p.y+=.5*a2.w*t*t;
      float s=mix(a2.x,a2.y,1.-(1.-u)*(1.-u)),sd=h(a0.x+a0.z*1.7+a0.w);uv2=(position.xy*.5+.5)*.5+vec2(floor(sd*2.),floor(h(sd)*2.))*.5;
      if(T>.5&&T<1.5||T>8.5&&T<11.5||T>12.5){if(T<11.5||T>12.5&&T<13.5)p.xz+=${ag}*t*u;p.y=max(p.y,.1);L=air(p)*.3183;L/=1.+.22*max(L.r,max(L.g,L.b));}
      if(T>4.5&&T<5.5||T>9.5&&T<10.5){s=mix(a2.x,a2.y,1.-pow(1.-u,2.5));vec2 k=position.xy*s;gl_Position=projectionMatrix*viewMatrix*vec4(p.x+k.x,a0.y,p.z+k.y,1.);return;}
      vec4 m=viewMatrix*vec4(p,1.);
      if(T>13.5){vec3 w=v;w.y+=a2.w*t;w=normalize(w);float px=-m.z*uPx,B=max(a2.x,px*16.),W=max(a2.y,px*3.2),F=B*(.62+.16*sin(t*71.+sd*6.)),l0=B+F;vec4 a=viewMatrix*vec4(p-w*(B*.5+F),1.),b=viewMatrix*vec4(p+w*B*.5,1.);vec2 d=b.xy-a.xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);if(l<l0*.5)a.xy=b.xy-d*l0*.5;
        m=mix(a,b,position.y*.5+.5);m.xy+=vec2(-d.y,d.x)*position.x*W;m.xyz+=normalize(-m.xyz)*3.;u=F/l0;gl_Position=projectionMatrix*m;return;}
      if(T>10.5&&T<11.5){vec4 b=viewMatrix*vec4(mix(a0.xyz,p,smoothstep(.15,1.,u)*.8),1.);vec2 d=m.xy-b.xy;float l=length(d);d=l>.05?d/l:vec2(0.,1.);float e=position.y*.5+.5,W=a2.x*mix(.45,1.,e)+a2.y*u*e;m=mix(b,m,e);m.xy+=d*position.y*W*.8+vec2(-d.y,d.x)*position.x*W;}
      else if(T>2.5&&T<3.5){vec3 w=v*exp(-drag*t);w.y+=a2.w*t;vec2 d=(viewMatrix*vec4(w,0.)).xy;float l=length(d);d=l>.001?d/l:vec2(0.,1.);float W=max(a2.x,-m.z*uPx*.9);m.xy+=d*position.y*(W+l*.022)+vec2(-d.y,d.x)*position.x*W;}
      else if(T>11.5&&T<12.5)m.xy+=position.xy*max(s,-m.z*uPx*11.);
      else if(T>6.5&&T<7.5)m.xy+=position.xy*max(s,-m.z*uPx*4.);
      else{float a=sd*6.28+(sd-.5)*u*1.5,k=cos(a),n=sin(a);s=max(s,T>5.5&&T<7.5?-m.z*uPx*2.:0.);m.xyz+=normalize(-m.xyz)*min(s*.6,3.);m.xy+=mat2(k,n,-n,k)*position.xy*s;q=T>12.5||T<1.5||T>8.5?mat2(k,n,-n,k)*position.xy:position.xy;}
      gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q,uv2;varying vec3 c,L;varying float u,T;uniform sampler2D map;uniform vec3 uMe;
      vec3 heat(float t){vec3 k=mix(vec3(.11,.008,.0),vec3(1.7,.42,.06),smoothstep(0.,.5,t));return mix(k,vec3(2.1,.92,.2),smoothstep(.55,1.,t));}
      float lit(float d){return .52+.62*smoothstep(-.9,.9,q.y-q.x*.4)+.8*(d-.42);}
      void rocket(){float y=q.y*.5+.5,X=abs(q.x),e=fwidth(q.x)*1.1;
        if(y<u){float s=(u-y)/u,w=mix(.40,.04,s*s),k=smoothstep(w,w*.3,X)*(1.-s);gl_FragColor=vec4(mix(vec3(2.6,.62,.08),vec3(4.6,3.3,1.7),smoothstep(.75,.1,s)*smoothstep(w,0.,X))*k,k*${Ye?".6":".2"});return;}
        float s=(y-u)/(1.-u),n=clamp((s-.70)/.30,0.,1.),h=.44*(1.-pow(n,1.7)),fin=mix(1.,.40,smoothstep(.0,.26,s)),H=max(h,s<.26?fin:0.),a=1.-smoothstep(H-e,H+e*.3,X);if(a<=.01){gl_FragColor=vec4(0.);return;}
        float x=clamp(q.x/max(h,.05),-1.,1.),body=1.-smoothstep(h-e,h+e*.3,X),sh=.45+.75*sqrt(max(1.-x*x,0.))-.35*x,band=step(.52,s)*step(s,.63);vec3 al=mix(vec3(.05),mix(vec3(.062,.066,.062),vec3(.02),step(.70,s)),body);
        vec3 k=al*(L*1.2+${Zi?".16":".6"})*sh+c*band*body*${Zi?".26":".8"}*sh+vec3(.085,.10,.12)*${Zi?"1.":".4"}*body*smoothstep(-.35,-.85,x)*(1.-n*.6)+vec3(.7,.2,.03)*smoothstep(.07,0.,s)*step(X,.6);gl_FragColor=vec4(k*a,a);}
      void paint(){float r=dot(q,q),f=max(1.-u,0.);
      if(T<.5){float d=texture2D(map,uv2).a,ht=clamp(d*1.5+f*.8-.62,0.,1.),a=smoothstep(u*.62,u*.62+.34,d)*smoothstep(0.,.3,f)*min(1.,u*14.+.2);gl_FragColor=vec4(heat(ht)*c*a,a*.45);return;}
      if(T<1.5){float d=texture2D(map,uv2).a,a=d*smoothstep(0.,.10,u)*f*sqrt(f);vec3 s=L*${Ye?".17":".085"}*lit(d);gl_FragColor=vec4((s+c*(1.-smoothstep(0.,.35,u)))*a,a*.9);return;}
      if(T>12.5){float d=texture2D(map,uv2).a,h1=clamp(1.-u/max(c.r,.001),0.,1.),ht=clamp(d*1.15+h1*1.5-1.05,0.,1.),k=smoothstep(.0,.22,ht);
        float a=smoothstep(.02+u*.26,.34+u*.42,d)*min(1.,.35+u*30.)*(1.-smoothstep(.45,1.,u));gl_FragColor=vec4(mix(L*c.g*lit(d),heat(ht)*c.b,k)*a,a*mix(.94,.88,k));return;}
      if(T<2.5){float k=max(1.-r,0.);k*=k;gl_FragColor=vec4(c*k*k*f*f,0.);return;}
      if(T<3.5){gl_FragColor=vec4(c*max(1.-q.x*q.x,0.)*f,0.);return;}
      if(T<5.5){float s=sqrt(r);float k=smoothstep(.72,.96,s)*(1.-smoothstep(.96,1.,s));${Ye?Jb+"k*=f*f*pa*.8;gl_FragColor=vec4(c/hi*k,k*.8);return;":"gl_FragColor=vec4(c*k*f*f,0.);return;"}}
      if(T>6.5&&T<7.5){vec2 b=abs(q);float w=fwidth(q.x)*1.1,e=min(max(b.x-.28,b.y-.9),max(b.x-.9,b.y-.28)),k=(1.-smoothstep(-w*.5,w*.5,e))*smoothstep(0.,.18,u)*smoothstep(0.,.5,f);gl_FragColor=vec4(c*k,k*.8);return;}      // a wounded man being looked after: a small plus sign, upright
      if(T<6.5){float s=sqrt(r);if(s>1.)discard;gl_FragColor=vec4(c*(pow(1.-s,2.)+1.6*exp(-r*18.)),0.);return;}
      if(T<8.5){float k=max(1.-r,0.);gl_FragColor=vec4(c*k*k*k*sin(min(u*8.,1.)*1.57)*f,0.);return;}
      if(T<9.5){float d=texture2D(map,uv2).a,a=d*smoothstep(0.,.14,u)*f*.5;gl_FragColor=vec4(${Zi?"c*L*lit(d)*.62":"c*(.66+.5*smoothstep(-.7,.8,q.y-q.x*.4))"}*a,a);return;}
      if(T<10.5){float s=sqrt(r),an=atan(q.y,q.x),n=texture2D(map,vec2(an*.32,s*.5+.1)).a*.6+texture2D(map,q*.42+.5).a*.7;float k=smoothstep(.30,.92,s)*(1.-smoothstep(.88,1.,s+(n-.5)*.16))*smoothstep(.34,.80,n)*f*sqrt(f);k=min(k,.55);gl_FragColor=vec4(c*L*${Ye?"1.":"1.3"}*k,k*.9);return;}
      if(T<11.5){float y=q.y*.5+.5,n=texture2D(map,vec2(q.x*.22+.25,y*.42-u*.25)+floor(uv2*2.)*.5).a,w=1.-smoothstep(.25,1.,abs(q.x)),a=smoothstep(.10+u*.35,.55+u*.3,n*w*(.6+.6*y)*(1.-smoothstep(.55,1.,y)))*(1.-smoothstep(.55,1.,u));
        vec3 k=c*L*(.7+.7*n)+vec3(1.9,.55,.09)*max(0.,1.-u*4.5)*(1.-y*.6);gl_FragColor=vec4(k*a,a*.92);return;}
      vec2 p=q*vec2(1.,1.);vec2 b=abs(p-vec2(0.,-.12))-vec2(.17,.40);float o=length(max(b,0.))+min(max(b.x,b.y),0.),tip=length(p-vec2(0.,.30))-.17;o=min(o,tip)-.05;float sl=max(abs(dot(p,vec2(.7071,-.7071)))-.055,abs(dot(p,vec2(.7071)))-.86),gap=abs(dot(p,vec2(.7071,-.7071)))-.13;
      float w=fwidth(q.y)*1.2,k=max((1.-smoothstep(0.,w,abs(o)-.05))*smoothstep(0.,w,gap),1.-smoothstep(0.,w,sl)),e=1.-smoothstep(0.,w*2.,min(abs(o)-.13,sl-.09));gl_FragColor=vec4(c*k*1.15,max(k,e*.75));}
      void main(){if(T>13.5){rocket();return;}paint();if(fract(T)<.1&&T<11.5||T>12.5&&T<13.1)gl_FragColor*=mix(.06,1.,smoothstep(.8,1.4,distance(gl_FragCoord.xy,uMe.xy)/max(uMe.z,.001)));}`}));p.frustumCulled=!1,p.layers.set(1),p.renderOrder=6,p.name="fx",i.add(p);let g=1;function m(Z,K,q,X,ae,L,J,$,he,ue,fe,Pe,st,_e=0,Fe=0,He=0){let be=c+He,Ne=u.take(c,be+$,g);if(Ne<0)return;let Je=u.a;Je[Ne]=K,Je[Ne+1]=q,Je[Ne+2]=X,Je[Ne+3]=be,Je[Ne+4]=ae,Je[Ne+5]=L,Je[Ne+6]=J,Je[Ne+7]=$,Je[Ne+8]=he,Je[Ne+9]=ue,Je[Ne+10]=Z+(g===3&&Z!==Kb?.25:0),Je[Ne+11]=_e,Je[Ne+12]=fe,Je[Ne+13]=Pe,Je[Ne+14]=st,Je[Ne+15]=Fe}let f=new $r(256,16),x=new dt(f.attrs(Kr(),4,4,4,4),new ut({...Ms,uniforms:{uT:t,uPx:n},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q;varying vec3 c;varying float w0;
      void main(){float t=uT-a0.w,D=distance(a0.xyz,a1.xyz),h=(t+.004)*a1.w,L=min(a3.x,D*.7),wk=a3.y;if(t<0.||wk<=0.&&h-L>D||wk>0.&&t>D/a1.w+wk){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 d=(a1.xyz-a0.xyz)/D;vec3 a=wk>0.?a0.xyz:a0.xyz+d*max(h-L,0.),b=a0.xyz+d*min(h,D);w0=wk;vec4 A=viewMatrix*vec4(a,1.),B=viewMatrix*vec4(b,1.);vec2 e=B.xy-A.xy;e=length(e)>1e-4?normalize(e):vec2(0.,1.);vec4 m=mix(A,B,position.y*.5+.5);
      float f=wk>0.?max(0.,1.-(t-distance(a0.xyz,mix(a,b,position.y*.5+.5))/a1.w)/wk):1.;float w=max(a2.w*(wk>0.?1.6-.6*f:1.),-m.z*uPx*.85);m.xy+=vec2(-e.y,e.x)*position.x*w+e*position.y*w*.5;q=position.xy;c=a2.rgb*f*f;gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q;varying vec3 c;varying float w0;void main(){float k=max(1.-q.x*q.x,0.),y=clamp(q.y*.5+.5,0.,1.);if(w0>0.){k*=k;gl_FragColor=vec4(c*k,0.);return;}k*=(.18+.82*y*y);gl_FragColor=vec4(c*(k+k*k*k*y*.8),${Ye?"k*.55":"0."});}`}));x.frustumCulled=!1,x.layers.set(1),x.renderOrder=7,x.name="fx",i.add(x);function _(Z,K,q,X,ae,L,J,$,he,ue,fe,Pe=0,st=0,_e=0){let Fe=c+Pe,He=f.take(c,Fe+tg(X-Z,ae-K,L-q)/J+.02+(st||6)/J+_e,g);if(He<0)return;let be=f.a;be[He]=Z,be[He+1]=K,be[He+2]=q,be[He+3]=Fe,be[He+4]=X,be[He+5]=ae,be[He+6]=L,be[He+7]=J,be[He+8]=he,be[He+9]=ue,be[He+10]=fe,be[He+11]=$,be[He+12]=st||J*.035,be[He+13]=_e}let y=new $r(600,16),v=new dt(y.attrs(Kr(),4,4,4,4),new ut({...Ms,uniforms:{uT:t,uPx:n,map:p.material.uniforms.map,...Zr()},vertexShader:`attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q;varying vec3 c;varying vec4 k;${Ro}
      vec3 at(float s){return a0.xyz+a1.xyz*s+vec3(0.,.5*a1.w*s*s,0.);}
      void main(){float t=uT-a0.w;if(t<a2.x||t>a2.y+a2.w){gl_Position=vec4(2.,2.,2.,1.);return;}
      float e=min(mix(a2.x,a2.y,position.y*.5+.5),t),age=t-e,u=clamp(age/a2.w,0.,1.);vec3 p=at(e),v=a1.xyz+vec3(0.,a1.w*e,0.);
      float sp=length(v),n=e*sp*.05+a0.w*3.;p.xz+=${ag}*age*.9+vec2(sin(n*2.3),cos(n*1.9))*u*1.3;p.y+=age*.5;c=a3.rgb*air(p)*.3183;
      vec4 m=viewMatrix*vec4(p,1.);vec2 d=(viewMatrix*vec4(v,0.)).xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);float w=max(a2.z*(.6+3.4*sqrt(u)),-m.z*uPx);m.xy+=vec2(-d.y,d.x)*position.x*w;q=vec2(position.x,e*sp/9.);k=vec4(age,u,a3.w,0.);gl_Position=projectionMatrix*m;}`,fragmentShader:`varying vec2 q;varying vec3 c;varying vec4 k;uniform sampler2D map;void main(){float n=texture2D(map,vec2(q.x*.24+.25,fract(q.y*.13)*.44+.03)).a+.35*texture2D(map,vec2(q.x*.2+.75,fract(q.y*.31)*.44+.03)).a,r=max(1.-q.x*q.x,0.);
      float a=smoothstep(.10+k.y*.42,.75+k.y*.35,n*r*sqrt(r))*abs(k.z)*pow(max(1.-k.y,0.),.8)*smoothstep(0.,.03,k.x);float g=k.z>0.?exp(-k.x*20.):0.;vec3 fl=mix(vec3(2.1,.62,.10),vec3(3.6,2.5,1.3),g*g)*g*r*r;gl_FragColor=vec4(c*(.75+.5*n)*a*(1.-g)+fl,a*(1.-g));}`}));v.frustumCulled=!1,v.layers.set(1),v.renderOrder=5,v.name="fx",i.add(v);function E(Z,K,q,X,ae,L,J,$,he,ue,fe,Pe=.75,st=Ye?.62:.52,_e=0){for(let Fe=0;Fe<fe;Fe++){let He=Fe/fe*$,be=(Fe+1)/fe*$,Ne=y.take(c,c+_e+be+ue,g);if(Ne<0)return;let Je=y.a;Je[Ne]=Z,Je[Ne+1]=K,Je[Ne+2]=q,Je[Ne+3]=c+_e,Je[Ne+4]=X,Je[Ne+5]=ae,Je[Ne+6]=L,Je[Ne+7]=J,Je[Ne+8]=He,Je[Ne+9]=be,Je[Ne+10]=he,Je[Ne+11]=ue,Je[Ne+12]=st,Je[Ne+13]=st*.98,Je[Ne+14]=st*.95,Je[Ne+15]=Pe}}let S=72,b=168,M=new Float32Array(b*12),T=new li(M,12),C=Kr();T.setUsage(Gi),["a0","a1","a2"].forEach((Z,K)=>C.setAttribute(Z,new si(T,4,K*4))),C.instanceCount=b;let I=S,R=new pi,O=new oi(-1,1,1,-1,0,1),P=new Lt(j0,j0,{count:2,type:Ut,depthBuffer:!1});for(let Z of P.textures)Z.generateMipmaps=!1;{let Z=new dt(C,new ut({glslVersion:Ja,transparent:!0,depthTest:!1,depthWrite:!1,blending:xi,blendSrc:ci,blendDst:ci,uniforms:{uT:t,box:pt.uDB,tWalk:pt.tWalk},vertexShader:"in vec4 a0,a1,a2;uniform float uT;uniform vec4 box;out vec2 q;out vec3 c;out float h,r;flat out vec2 o,cn;void main(){o=a0.xz;cn=vec2(a1.w,a2.w);float t=uT-a2.x,u=t/a2.y;if(a2.x<0.||u<0.||u>1.||a0.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}r=a0.w;h=a0.y;float k=(1.-u);c=a1.rgb*mix(k*k*k,1.,a2.z)*min(1.,t*60.+.3);q=position.xy*r;if(cn.y>0.){vec2 d=vec2(sin(cn.x),cos(cn.x));q=d*(position.y*.5+.5)*r+vec2(d.y,-d.x)*position.x*(1.+r*tan(cn.y*1.15));}gl_Position=vec4(((a0.xz+q-box.xy)*box.zw)*2.-1.,0.,1.);}",fragmentShader:"in vec2 q;in vec3 c;in float h,r;flat in vec2 o,cn;uniform sampler2D tWalk;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){if(cn.y>0.){float d=length(q),a=abs(atan(q.x,q.y)-cn.x);a=min(a,6.28319-a);float k=(1.-smoothstep(cn.y*.62,cn.y*1.12+.5/max(d,1.),a))*(1.-smoothstep(r*.68,r,d))*smoothstep(0.,3.,d);if(k<.004)discard;float v=1.,e=max(d-2.5,0.);for(int i=1;i<11;i++)v=min(v,texture(tWalk,(o+q/max(d,.01)*e*float(i)/10.)/640.+.5).r);k*=smoothstep(.22,.5,v)/(1.+d*d*.0007);vec3 l=c*k;float w=dot(l,vec3(.4,.5,.1));o0=vec4(l,w);o1=vec4(normalize(vec3(-q.x,h+d*.3,-q.y))*w,w);return;}float d2=dot(q,q)+h*h,s=sqrt(d2)/length(vec2(r,h));float e=max(1.-dot(q,q)/(r*r),0.);float k=e*e/max(d2,3.);vec3 l=c*k;float w=dot(l,vec3(.4,.5,.1));o0=vec4(l,cn.x<-.5?w:0.);o1=vec4(vec3(-q.x,h,-q.y)/sqrt(d2)*w,w);}"}));Z.frustumCulled=!1,R.add(Z)}pt.tDyn.value=P.textures[0],pt.tDynD.value=P.textures[1],pt.uDB.value.set(qt.min[0],qt.min[2],1/qt.size[0],1/qt.size[2]);let U=1,G=0;function W(Z,K,q,X,ae,L,J,$,he,ue=0){let fe=I*12,Pe=M;++I===b&&(I=S),Pe[fe]=Z,Pe[fe+1]=K,Pe[fe+2]=q,Pe[fe+3]=X,Pe[fe+4]=L*ae,Pe[fe+5]=J*ae,Pe[fe+6]=$*ae,Pe[fe+7]=0,Pe[fe+8]=c+ue,Pe[fe+9]=he,Pe[fe+10]=0,Pe[fe+11]=0,U=Jr(U,c+ue+he+.1)}function se(Z,K,q,X,ae,L,J,$,he=!1){if(G>=S)return;let ue=G++*12,fe=M;fe[ue]=Z,fe[ue+1]=K,fe[ue+2]=q,fe[ue+3]=X,fe[ue+4]=L*ae,fe[ue+5]=J*ae,fe[ue+6]=$*ae,fe[ue+7]=he?-1:0,fe[ue+8]=Jr(0,c-1),fe[ue+9]=1e9,fe[ue+10]=1,fe[ue+11]=0}function D(Z,K,q,X,ae,L,J,$,he,ue){if(G>=S)return;se(Z,K,q,X,J,$,he,ue);let fe=G*12-12;M[fe+7]=L,M[fe+11]=ae}let F={uT:t,c:{value:new V},box:{value:new V(120,60,90)},k:{value:.2},len:{value:1.6},uPx:n,tVC:Zr().tVC??{value:null},tLamp:pt.tLamp,tDyn:pt.tDyn,uLB:pt.uLB,uDB:pt.uDB,uBeam:pt.uBeam,uBeamK:pt.uBeamK,uTw:pt.uTw},H=`uniform sampler3D tVC;uniform sampler2D tLamp,tDyn;uniform vec4 uLB,uDB;${uo}
    float lit(vec3 p){vec3 q=(p-vec3(${qt.min.map(Z=>Z.toFixed(1)).join()}))/vec3(${qt.size.map(Z=>Z.toFixed(1)).join()}),L=vec3(0.);if(q.x>0.&&q.z>0.&&q.x<1.&&q.z<1.)L=texture(tVC,vec3(q.x,max(q.y,.03),q.z)).rgb*texture(tLamp,(p.xz-uLB.xy)*uLB.zw).r*2.*(1.-smoothstep(.8,1.05,q.y));
    L+=texture(tDyn,(p.xz-uDB.xy)*uDB.zw).rgb*.5*exp(-max(p.y,0.)*.09);return clamp((dot(L,vec3(.4,.5,.1))-.10)*.62,0.,1.)+.3*beamAt(p.xz)*(1.-smoothstep(16.,38.,p.y));}
    `,Q=Math.round(7e3*e),ce=new Float32Array(Q*8);for(let Z=0;Z<Q;Z++){let K=Mt(),q=Mt(),X=Mt(),ae=Mt();ce.set([K,q,X,ae,K,q,X,ae+2],Z*8)}let B=new Tt;B.setAttribute("position",new Et(new Float32Array(Q*6),3)),B.setAttribute("a",new Et(ce,4));let re=new Ar(B,new ut({transparent:!0,depthWrite:!1,blending:Cn,uniforms:F,vertexShader:H+"attribute vec4 a;uniform vec3 c,box;uniform float uT,len;varying float o;void main(){float e=step(1.5,a.w),s=a.w-2.*e;float y=fract(a.y-uT*(.75+.35*s)*26./box.y);vec3 p=vec3(fract(a.x-c.x/(2.*box.x)-uT*.02)-.5,y,fract(a.z-c.z/(2.*box.z))-.5);p=vec3(c.x+p.x*2.*box.x,p.y*box.y,c.z+p.z*2.*box.z);float l=lit(p);if(l<.03){gl_Position=vec4(2.,2.,2.,1.);return;}p+=vec3(.16,1.,0.)*e*len*(.5+.8*s);o=mix(.35,1.,e)*(.5+.5*s)*l;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float k;varying float o;void main(){gl_FragColor=vec4(vec3(.50,.62,.78)*k*o,1.);}"}));re.frustumCulled=!1,re.layers.set(1),re.renderOrder=8,re.name="weather",Ye||i.add(re);let k=Math.round(1600*e),te=Kr(),ee=new Float32Array(k*4);for(let Z=0;Z<k*4;Z++)ee[Z]=Mt();te.setAttribute("a",new xn(ee,4)),te.instanceCount=k;let pe=new dt(te,new ut({transparent:!0,depthWrite:!1,blending:Cn,uniforms:F,vertexShader:H+"attribute vec4 a;uniform vec3 c,box;uniform float uT;varying vec2 q;varying float u,l;void main(){float t=uT*2.6+a.w,n=floor(t);u=fract(t);vec2 r=fract(a.xy+n*vec2(.754,.569));vec3 p=vec3(c.x+(fract(r.x-c.x/(2.*box.x))-.5)*2.*box.x,.06,c.z+(fract(r.y-c.z/(2.*box.z))-.5)*2.*box.z);l=lit(p);if(l<.03){gl_Position=vec4(2.,2.,2.,1.);return;}q=position.xy;p.xz+=q*(.08+.34*u);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 q;varying float u,l;uniform float k;void main(){float s=length(q);gl_FragColor=vec4(vec3(.5,.62,.78)*k*l*2.2*(1.-u)*smoothstep(.45,.8,s)*(1.-smoothstep(.8,1.,s)),1.);}"}));pe.frustumCulled=!1,pe.layers.set(1),pe.renderOrder=1,pe.name="weather",Ye||i.add(pe);let we=250,Me=new an;{let Z=new Rn(.5,20,we,40,1,!0).translate(0,-we/2,0);Me.index=Z.index,Me.setAttribute("position",Z.attributes.position),Me.setAttribute("normal",Z.attributes.normal),Me.setAttribute("which",new xn(new Float32Array([0,1]),1)),Me.instanceCount=2}let Ve={uBeam:pt.uBeam,uBeamK:pt.uBeamK,uMe:s,k:{value:1},c:{value:Ye?new ge("#ffe9bd").multiplyScalar(.36):new ge("#ffeec4").multiplyScalar(.17)},tDust:_n.tDust,uDBox:_n.uDBox},Xe=new dt(Me,new ut({transparent:!0,depthWrite:!1,blending:Cn,side:At,uniforms:Ve,vertexShader:`attribute float which;uniform vec4 uBeam;uniform vec2 uBeamK;varying float t,s;varying vec3 n,v,w;void main(){vec2 d=which<.5?uBeam.xy:uBeam.zw;s=which<.5?uBeamK.x:uBeamK.y;if(s<=.002){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 D=normalize(vec3(d.x,-.13,d.y)),X=vec3(d.y,0.,-d.x),Y=cross(D,X);t=-position.y/${we}.;w=(modelMatrix*vec4(D*-position.y+X*position.x+Y*position.z,1.)).xyz;n=(viewMatrix*vec4(D*-normal.y+X*normal.x+Y*normal.z,0.)).xyz;vec4 q=viewMatrix*vec4(w,1.);v=-q.xyz;gl_Position=projectionMatrix*q;}`,fragmentShader:`varying float t,s;varying vec3 n,v,w;uniform vec3 c,uMe;uniform float k;uniform sampler2D tDust;uniform vec4 uDBox;void main(){float e=abs(dot(normalize(n),normalize(v)));float a=k*s*pow(clamp(e,0.,1.),${Ye?"2.4":"2.8"})*pow(clamp(1.-t,0.,1.),1.4)*smoothstep(0.,.03,t);
      a*=smoothstep(70.,175.,length(v))*mix(.12,1.,smoothstep(1.4,4.2,distance(gl_FragCoord.xy,uMe.xy)/max(uMe.z,.001)));${Ye?"a*=mix(.34,1.,texture2D(tDust,(w.xz-uDBox.xy)*uDBox.zw).r);":""}gl_FragColor=vec4(c*a,1.);}`}));Xe.layers.set(1),Xe.frustumCulled=!1,Xe.renderOrder=5,Xe.name="beams",i.add(Xe,i0(Be.buildings));let Ae=[{a:0,k:0,on:!1},{a:0,k:0,on:!1}],rt=Ye?3.4:2.1;function je(Z,K,q,X=1){let ae=pt.uBeam.value,L=1-Math.exp(-q*7);Z.forEach((J,$)=>{let he=Ae[$],ue=J.a-he.a,fe=Math.atan2(Math.sin(ue),Math.cos(ue));he.on?(he.a+=fe*L,he.k+=(J.k-he.k)*L):(he.on=!0,he.a=J.a,he.k=J.k)}),ae.set(Math.sin(Ae[0].a),Math.cos(Ae[0].a),Math.sin(Ae[1].a),Math.cos(Ae[1].a)),pt.uBeamK.value.set(Ae[0].k,Ae[1].k).multiplyScalar(rt*K),Ve.k.value=X/rt,Xe.visible=K>.01}let Qe={d:200},Ce=new Float64Array(6),et=()=>Qe.d>420,Ze=Z=>{let K=Z*o.k;return Math.floor(K)+(Mt()<K%1?1:0)};function It(Z,K,q,X,ae,L,J=1){for(let $=0;$<ae;$++){let he=$/ae*Po+Mt(),ue=Q0(($+.5)/ae),fe=X*(1.9-ue*.7);m(sg,Z+Ki(he)*ue*X*.3,K+Mt()*X*.25,q+$i(he)*ue*X*.3,Ki(he)*ue*fe*1.7,X*(.7+(1-ue)*2.2+Mt()*.7),$i(he)*ue*fe*1.7,L*(.75+Mt()*.5),X*(.42+Mt()*.16),X*(.86+Mt()*.36),(.3+Mt()*.14)*(.4+.6*J),Ye?.1:.055,J,X*.12,2.7,$?Mt()*.05:0)}}function xe(Z,K,q,X,ae,L,J=1){for(let $=0;$<q;$++){let he=$/q*Po+Mt()*1.4,ue=L*(.35+Mt()*.75),fe=X*(.6+Mt()*.55);m($b,Z+Ki(he)*ae,.2,K+$i(he)*ae,Ki(he)*fe*ue,fe,$i(he)*fe*ue,J*(.8+Mt()*.4),ae*(.55+Mt()*.5),ae*1.1,Ye?.24:.1,Ye?.18:.08,Ye?.12:.065,-20,.5)}}function Re(Z,K,q,X,ae,L,J=1){for(let $=0;$<q;$++){let he=$/q*Po+Mt()*.5,ue=X*(.75+Mt()*.4);m(Js,Z+Ki(he)*ae,ae*.5,K+$i(he)*ae,Ki(he)*ue,.6+Mt(),$i(he)*ue,L*(.7+Mt()*.6),ae*.75,ae*(2.4+Mt()*.9),Bf*J,zf*J,kf*J,0,2.6)}}function z(Z,K,q,X,ae,L,J){for(let $=0;$<X;$++){let he=Mt()*Po,ue=ae*(.35+Mt()*.8);m(Zb,Z,K,q,Ki(he)*ue,L*(.4+Mt()*.8),$i(he)*ue,J*(.5+Mt()*.6),.055,.05,3,1.35,.35,-20,.5)}}function Ke(Z,K,q){let X=0;for(let L=0;L<o.cols;L++)Ce[L]<Ce[X]&&(X=L);if(Ce[X]>c&&g<3||Ce[X]>c+3)return;Ce[X]=c+6.5;let ae=eg(5+13*o.k);for(let L=0;L<ae;L++){let J=L/ae,$=Mt()*Po;m(Yb,Z+Ki($)*q*.3,1+Mt()*2,K+$i($)*q*.3,rg[0]*.4+Ki($)*.5,5.6-J*1.6+Mt(),rg[1]*.4+$i($)*.5,3.2+Mt()*1.8-J,q*.3,q*(.62+Mt()*.35),J<.35?.1:.02,J<.35?.018:.003,0,-.35,.12,.25+J*2.6)}}let Se=[];function Ue(Z,K,q){for(;Se.length&&Se[0].t<c-1;)Se.shift();let X=0;for(let ae of Se)X+=Jr(0,1-tg(ae.x-Z,ae.z-K)/(q+ae.r+12))*(1-(c-ae.t));return Se.push({x:Z,z:K,r:q,t:c}),(1+X)**-1.4}function me(Z,K,q,X,ae=0){if(et()){let he=X*.55;m(jr,K,he,q,0,0,0,.3,he*1.6,he*2.6,3,1.7,.6),m(sg,K,he*.6,q,0,he*.4,0,1.3,he*.8,he*1.5,.45,.12,1,0,2),W(K,8,q,60,2600,1,.5,.16,.5),r.scorch(K,q,X*.8);return}if(Z==="s"){m(jr,K,ae+.6,q,0,0,0,.1,1.6,2.4,3,1.9,.8),It(K,ae+.4,q,1.1,Ze(3),.6),xe(K,q,Ze(3),9,.4,.5,.6),Re(K,q,Ze(4),7,.6,.8),W(K,2,q,16,200,1,.55,.2,.2),r.scorch(K,q,X);return}let L=Z==="l",J=L?X*.7:X*.75,$=Ue(K,q,X);m(jr,K,J*.7,q,0,0,0,.034,J*1.5,J*1.7,2.4*$,1.35*$,.45*$),m(jr,K,J*.5,q,0,0,0,L?.34:.24,J*2,J*2.3,.4*$,.12*$,.02*$),L?(m(ig,K,.35,q,0,0,0,.62,2,X*1.1,Bf,zf,kf),m(ng,K,.45,q,0,0,0,.26,1.5,X*1.06,1.2*$,.7*$,.32*$)):m(ig,K,.35,q,0,0,0,.42,1,X*1.1,Bf,zf,kf),Re(K,q,Ze(L?12:8),L?25:15,J*.32,L?2:1.4),xe(K,q,Ze(L?13:8),L?23:15,L?1.15:.7,.62,L?1.35:.95),It(K,J*.42,q,J,Jr(3,Ze(L?13:8)),L?2.3:1.5,.4+.6*$),z(K,1,q,Ze(L?16:10),L?24:16,L?20:13,L?1.1:.8),W(K,L?7:4,q,L?72:44,(L?3600:1800)*$,1,.52,.17,L?.42:.32),L&&W(K,3,q,26,380*$,1,.36,.08,1.6),L&&Ke(K,q,X*.62),r.scorch(K,q,X*(L?.95:.85)),(L||Z==="m")&&r.crater(K,q,X*(L?.36:.32))}let ye={uT:t,uPx:n,put:m,fireball:It,tracer:_,trail:E,light:W,hold:se,cone:D,far:Qe,beams:Xe,aimBeams:je,rain:F,boom:(Z,K,q,X,ae,L=1)=>{let J=et(),$=Jr(3,eg(ae*.5*(J?.35:Jr(.4,o.k)))),he=J?1.9:1;L*=Ue(Z,q,3*X),m(jr,Z,K+X,q,0,0,0,.05,3*X*he,4*X*he,2.4*L,1.5*L,.7*L),It(Z,K+.6*X,q,2.3*X*he,$,1.3,L),J||(z(Z,K+.6,q,Ze(ae*.6),18*Q0(X),13,.7),K<2&&Re(Z,q,Ze(ae*.4),11*X,X*.8,1.4)),W(Z,K+3*X,q,30+14*X,1900*X*L,1,.5,.16,.42)},explode:me,column:Ke,marks:r,guides:a,whole:et,some:Ze,skirt:Re,jets:xe,sparks:z,fling:null,guard(Z,K,q,X){Le.set(Z,K,q),w=X},ranked(Z,K){let q=g;g=Z;try{K()}finally{g=q}},get rank(){return g},set rank(Z){g=Z},quality(Z){Z!==l&&(l=Z,o=Of[Z]??Of.low,u.cap=o.parts,f.cap=o.trac,y.cap=o.trail,r.quality(Z))},get limit(){return o},blast(Z,K,q){me("m",Z,K,q),r.casings(Z,K,1),a.ring(Z,K,3,.1,[1,.5,.1],{life:.2}),E(Z,1,K,1,1,0,0,.1,.3,.2,1)},muzzle(Z,K,q,X,ae,L){m(jr,Z+X*L,K,q+ae*L,0,0,0,.07,1.5*L,1.9*L,3.4,2.3,1.1),m(Xb,Z+X*L*.7,K,q+ae*L*.7,X*9*L,.5,ae*9*L,.13,.7*L,1.2*L,1.3,1.3,1.3),W(Z+X*2,K+1.5,q+ae*2,16+L*7,210*L*L,1,.62,.26,.11)},wave:(Z,K,q,X,ae,L,J)=>m(ng,Z,.3,K,0,0,0,X,1,q,ae,L,J),ring:(Z,K,q,X,ae,L,J)=>a.ring(Z,K,q,.16,[ae,L,J],{life:X}),scorch:(Z,K,q)=>r.scorch(Z,K,q),update(Z,K,q){let X=performance.now();c=Z,t.value=Z,n.value=2*Math.tan(K.fov*Math.PI/360)/q;{N.copy(Le).applyMatrix4(K.matrixWorldInverse);let J=-N.z,$=q*K.aspect;N.copy(Le).project(K),s.value.set((N.x*.5+.5)*$,(N.y*.5+.5)*q,J>0?w/(J*n.value):0)}for(;j.length&&j[0].t<=Z;)j.shift().f();X0(i),u.flush(Z),f.flush(Z),y.flush(Z),p.visible=u.live>0,x.visible=f.live>0,v.visible=y.live>0,r.update(Z),a.update(Z),g=1;for(let J=G;J<S;J++)M[J*12+3]=0;let ae=G>0||U>Z,L=ae||de;return L&&(T.needsUpdate=!0),de=ae,G=0,h=performance.now()-X,L},paint(Z){let K=Z.getRenderTarget(),q=Z.getClearAlpha();Z.getClearColor(ve),Z.setClearColor(0,0),Z.setRenderTarget(P),Z.clear(),Z.render(R,O),Z.setRenderTarget(K),Z.setClearColor(ve,q)},stats:()=>({particles:u.live,tracers:f.live,trails:y.live,marks:r.count(),peak:{particles:u.peak,tracers:f.peak,trails:y.peak},dropped:{particles:u.dropped,tracers:f.dropped,trails:y.dropped},columns:Ce.reduce((Z,K)=>Z+(K>c),0),calls:[p,x,v,r.mesh,a.mesh].filter(Z=>Z.visible).length,ms:h}),resetStats(){for(let Z of[u,f,y])Z.peak=Z.dropped=0},clear(){r.clear(),a.clear(),j.length=0,Se.length=0,Ce.fill(0)}},Le=new V,N=new V,w=0,j=[],ve=new ge,de=!0;return ye.later=(Z,K)=>{let q=g;j.push({t:c+Z,f:()=>{g=q,K(),g=1}}),j.sort((X,ae)=>X.t-ae.t)},ye.quality("high"),window.__fx=ye,ye}var lg=(i,e,t)=>Math.min(t,Math.max(e,i)),Ji=(i,e,t)=>i+(e-i)*t,Vf=i=>i*i*(3-2*i),xh=Math.PI*2;Wi.time==="day"&&(Zc.fragmentShader=Zc.fragmentShader.replace("gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;","gl_FragColor=vec4(vC*r*r*r*step(.4,vC.r)*.5,0.);return;").replace("gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;","discard;").replace(/if\(k<3\.5\)\{[^\n]*\n/,`if(k<3.5)discard;
`).replace("gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;","gl_FragColor=vec4(vC*(.10*pow(1.-r,3.)+.8*exp(-r*r*70.)),0.);return;").replace("gl_FragColor=vec4(vC*wetN,0.);}","gl_FragColor=vec4(vec3(.95,.62,.22)*.8,.75*clamp(vC.r*2.2,0.,1.));}"));function cg({scene:i,stage:e,fx:t,world:n,sun:s,hemi:r}){let{renderer:a,rig:o}=e,l=t.uT,c=Ft(17);e.bloom.strength=.1,e.bloom.threshold=1.7;let h=Vn.clone().multiplyScalar(420),u=new V(0,0,-30),d=!0,p=9;function g(){s.position.copy(u).add(h),s.target.position.copy(u),s.target.updateMatrixWorld()}i.add(s.target),g(),Object.assign(s.shadow.camera,{left:-262,right:262,top:190,bottom:-170,near:60,far:800}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.set(e.tier.shadow,e.tier.shadow*.75),s.shadow.bias=-4e-4,s.shadow.normalBias=.16,s.shadow.radius=1.4;let m=132,f=[[0,0],[5,0],[-5,0],[0,5],[0,-5]],x=new Uint8Array(m*m*5),_=new Float32Array(m*m*5),y=new Uint8Array(m*m),v=new rn(y,m,m,gs);v.unpackAlignment=1,v.minFilter=v.magFilter=Pt,v.needsUpdate=!0,_n.tDust.value=v;let E=Be.zones.map(xe=>Math.max(...[[0,1],[2,1],[0,3],[2,3]].map(([Re,z])=>Math.hypot(xe.rect[Re]-xe.relay[0],xe.rect[z]-xe.relay[1])))+8);for(let xe=0;xe<m;xe++)for(let Re=0;Re<m;Re++)f.forEach(([z,Ke],Se)=>{let Ue=-264+(Re+.5)*4+z,me=-264+(xe+.5)*4+Ke,lt=Be.zoneAt(Ue,me),ye=(xe*m+Re)*5+Se;x[ye]=lt,_[ye]=lt===255?0:Math.hypot(Ue-Be.zones[lt].relay[0],me-Be.zones[lt].relay[1])/E[lt]});let S=new Float32Array(27),b=new Float32Array(27),M=new Uint8Array(27).fill(1),T=!0,C=0;function I(){T=!1;for(let xe=0,Re=0;xe<m*m;xe++){let z=0;for(let Ke=0;Ke<5;Ke++,Re++){let Se=x[Re];if(Se===255)continue;let Ue=S[Se];z+=M[Se]?Ue:lg((_[Re]-(1-Ue)*1.35)/.35+1,0,1)}y[xe]=z*51}v.needsUpdate=!0}let R=[],O=Math.round(5+9*e.tier.dust);for(let xe of Be.zones){let[Re,z,Ke,Se]=xe.rect,Ue=Math.round(O*(Ke-Re)*(Se-z)/3400);for(let me=0;me<Ue;me++)R.push([c.range(Re-3,Ke+3),c.range(4,12),c.range(z-3,Se+3),c.range(13,23),0,c(),0,c()])}for(let[xe,Re,z]of Rf)for(let Ke=0,Se=Math.round(12+16*e.tier.dust);Ke<Se;Ke++)R.push([xe+c.range(-1,1),1,Re+c.range(-1,1),z,1,(Ke+c()*.5)/Se,46*z,c()]);let P=new an;P.setAttribute("position",new ht([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),P.setIndex([0,1,2,0,2,3]),P.setAttribute("a0",new xn(new Float32Array(R.flatMap(xe=>xe.slice(0,4))),4)),P.setAttribute("a1",new xn(new Float32Array(R.flatMap(xe=>xe.slice(4))),4)),P.instanceCount=R.length;let U={uT:l,map:{value:Hf()},tDust:_n.tDust,uDBox:_n.uDBox,uK:{value:1}},G=new dt(P,new ut({transparent:!0,depthWrite:!1,depthTest:!1,blending:xi,blendSrc:ci,blendDst:ki,uniforms:U,vertexShader:`attribute vec4 a0,a1;uniform float uT,uK;uniform sampler2D tDust;uniform vec4 uDBox;varying vec2 q,uv2;varying vec4 c;
      void main(){vec3 p=a0.xyz;float s,a;vec3 k;
      if(a1.x<.5){float d=texture2D(tDust,(p.xz-uDBox.xy)*uDBox.zw).r;if(d<.03){gl_Position=vec4(2.,2.,2.,1.);return;}
        float t=fract(uT*(.030+.02*a1.w)+a1.y);p.xz+=vec2(.86,-.5)*(t-.5)*26.;s=a0.w*(.8+.4*t);a=d*sin(t*3.1416)*.30*uK;k=mix(vec3(.118,.074,.040),vec3(.205,.135,.078),a1.w);}
      else{float t=fract(uT*.034+a1.y);p.y+=a1.z*pow(t,.8);p.xz+=vec2(17.,-9.)*t*t*a0.w+vec2(sin(t*9.+a1.w*6.),cos(t*8.+a1.w*4.))*1.3*t;s=mix(1.6,10.5,pow(t,.75))*a0.w;a=smoothstep(0.,.05,t)*pow(1.-t,1.2)*.86;k=mix(vec3(.022,.018,.016),vec3(.115,.092,.076),smoothstep(.0,.8,t));}
      float r=a1.w*6.283+uT*(a1.w-.5)*.1,n=sin(r),o=cos(r);vec4 m=viewMatrix*vec4(p,1.);m.xy+=mat2(o,n,-n,o)*position.xy*s;q=mat2(o,n,-n,o)*position.xy;c=vec4(k,a);uv2=(position.xy*.5+.5)*.5+vec2(floor(a1.w*2.),floor(fract(a1.w*7.3)*2.))*.5;gl_Position=projectionMatrix*m;}`,fragmentShader:"varying vec2 q,uv2;varying vec4 c;uniform sampler2D map;void main(){float a=texture2D(map,uv2).a*c.a;gl_FragColor=vec4(c.rgb*(.70+.62*smoothstep(-.8,.8,q.y*.6-q.x*.8))*a,a);}"}));G.frustumCulled=!1,G.layers.set(1),G.renderOrder=2,i.add(G);let W=new oi(-1,1,1,-1,1,420),se=new pi,D=new sn({side:At}),F=e.tier.cast?2048:4,H=e.tier.cast?1536:4;se.matrixWorldAutoUpdate=!0,W.up.set(0,1,0);let Q=new Lt(F,H,{depthBuffer:!0,generateMipmaps:!1});Q.depthTexture=new ri(F,H,zn),Q.depthTexture.compareFunction=Ka,Q.depthTexture.minFilter=Q.depthTexture.magFilter=Pt,a.setRenderTarget(Q),a.clear(),a.setRenderTarget(null),_n.tSh.value=Q.depthTexture;let ce=new V().crossVectors(new V(0,1,0),Vn).normalize(),B=new V().crossVectors(Vn,ce),re=new qe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5-4e-4,0,0,0,1),k=new V,te=new WeakSet,ee=!1;function pe(xe,Re){let z=e.tier.cast&&o.map<.35;if(_n.uShK.value=z?1-Vf(o.map/.35):0,!z||e.tier===e.tiers.mid&&(ee=!ee))return;let Ke=o.d*.268*e.W/e.H*1.16,Se=o.d*.268*1.42,Ue=Math.abs(ce.x)*Ke+Math.abs(ce.z)*Se,me=Math.abs(B.x)*Ke+Math.abs(B.z)*Se+2;k.copy(o.focus),k.z-=o.d*.05;let lt=2*Ue/F,ye=2*me/H,Le=k.dot(ce),N=k.dot(B);k.addScaledVector(ce,Math.round(Le/lt)*lt-Le).addScaledVector(B,Math.round(N/ye)*ye-N),W.left=-Ue,W.right=Ue,W.top=me,W.bottom=-me,W.position.copy(k).addScaledVector(Vn,230),W.lookAt(k),W.updateProjectionMatrix(),W.updateMatrixWorld(),_n.uShM.value.multiplyMatrices(re,W.projectionMatrix).multiply(W.matrixWorldInverse);for(let Z of xe)for(let K of Z.children)te.has(K)||(te.add(K),K.traverse(q=>{q.isMesh&&!q.material.transparent&&q.layers.enable(3)}));let w=a.getRenderTarget(),j=a.shadowMap.autoUpdate,ve=a.shadowMap.needsUpdate;a.shadowMap.needsUpdate=!1,a.setRenderTarget(Q),a.clear(),se.children=xe,se.overrideMaterial=D,W.layers.set(3),a.render(se,W);let de=a.autoClear;a.autoClear=!1,se.children=[Re.group],se.overrideMaterial=null,W.layers.set(4),a.render(se,W),a.autoClear=de,se.children=[],a.setRenderTarget(w),a.shadowMap.needsUpdate=ve,a.shadowMap.autoUpdate=j}let we=84,Me=jb(),Ve=Be.GATES.map(()=>new Ui(Me,yn.soft,we)),Xe=[],Ae=new yt,rt=new ge,je=new Uint16Array(10),Qe=new Float32Array(10);for(let[xe,Re]of Ve.entries())Re.receiveShadow=!0,Re.count=0,Re.visible=!1,Re.boundingSphere=new cn(new V(Be.GATES[xe].x+Be.GATES[xe].d[0]*9,0,Be.GATES[xe].z+Be.GATES[xe].d[1]*9),Be.GATES[xe].half+14),i.add(Re);Be.GATES.forEach((xe,Re)=>{let z=xe.half+2.5,Ke=[];for(let Se=0;Se<we;Se++){let Ue=c.range(-1,1)*z,me=2.6+Math.pow(c(),1.7)*13;Ke.push([xe.x+xe.d[0]*me+Math.abs(xe.d[1])*Ue,lg(.42-me*.05,0,.4)*c(),xe.z+xe.d[1]*me+Math.abs(xe.d[0])*Ue,c()*xh,c.range(-.25,.25),c.range(.9,1.12),me+c()*5])}Ke.sort((Se,Ue)=>Se[6]-Ue[6]),Xe.push(Ke);for(let Se=0;Se<we;Se++)Ve[Re].setColorAt(Se,rt.set(["#6d4a3c","#4d4238","#5b3228","#6a5b48","#43413c","#74604c"][Math.floor(c()*6)]))});function Ce(){for(let xe=0;xe<10;xe++){let Re=Math.floor(we*(1-Math.exp(-Qe[xe]/650)));Re!==je[xe]&&(Ve[xe].count=je[xe]=Re,Ve[xe].visible=Re>0)}}for(let xe=0;xe<10;xe++)for(let Re=0;Re<we;Re++){let z=Xe[xe][Re];Ae.position.set(z[0],z[1]+.02,z[2]),Ae.rotation.set(z[4],z[3],z[4]*.6),Ae.scale.setScalar(z[5]),Ae.updateMatrix(),Ve[xe].setMatrixAt(Re,Ae.matrix)}let et=0,Ze=0;return{sky(xe,Re,z){let Ke=Vf(xe),Se=Vf(Re),Ue=(N,w,j,ve,de)=>{N.set(w).lerp(rt.set(j),ve),de&&N.lerp(rt.set(de),Se)},me=Dn.won,lt=Dn.lost,ye=z*(1-Ke);Ue(i.background,Dn.bg,me.haze,Ke,lt.haze),Ue(i.fog.color,Dn.haze,me.haze,Ke,lt.haze),i.fog.color.multiplyScalar(1-.3*ye*(1-Se)),_n.uHaze.value.copy(i.fog.color),_n.uPall.value.setRGB(.128,.081,.044).multiplyScalar(1-.32*o.map),Ue(s.color,Dn.sun,me.sun,Ke),r.color.set(Dn.sky),r.groundColor.set(Dn.soil),s.intensity=Ji(Ji(Dn.sunK,me.sunK,Ke),lt.sunK,Se)*(1-.2*ye),r.intensity=Ji(Dn.hemi,lt.hemi,Se);let Le=e.look;Le.ex.value=Ji(Ji(Dn.ex,me.ex,Ke),lt.ex,Se),Le.day.value=1,Le.sat.value=Ji(Dn.sat,me.sat,Ke)*(1-.25*Se)*(1-.08*ye),i.fog.density=Ji(Ji(Dn.fogK,me.fogK,Ke),lt.fogK,Se)*(1+.2*ye)*190/o.d},zones(xe,Re,z,Ke){for(let Se=0;Se<27;Se++){let Ue=Be.zones[Se],[me,lt,ye,Le]=Ue.rect,N=Math.hypot((me+ye)/2-Be.TOWER.x,(lt+Le)/2-Be.TOWER.z),w=xe[Se].dark?1:xe[Se].light<.75?Math.round((.75-xe[Se].light)*.55*12)/12:0;if(z==="dawn"&&(w=Ke>.6+N/60?0:w),z==="lost"&&(w=Ke>.6+N/90?1:w),b[Se]=w,w===S[Se])continue;let j=w>S[Se],ve=S[Se]<.5;j?M[Se]=1:S[Se]>.95&&(M[Se]=0);let de=Re/(j?w===1?2.6:5:z==="dawn"?3.4:2.1);S[Se]=j?Math.min(w,S[Se]+de):Math.max(w,S[Se]-de),T=!0}T&&(C^=1)&&I()},level:xe=>S[xe],jump(xe){xe.forEach((Re,z)=>{S[z]=Re.dark?1:0,M[z]=1}),I()},kick(xe,Re,z,Ke,Se){let[Ue,me,lt]=Wi.dustColor;for(let ye of Re)if(ye.shown&&ye.kind!=="wick"&&(ye.kind==="owl"?ye.y-(ye.floor??0)<17:ye.speed>2)&&Math.random()<xe*(ye.kind==="owl"?7:5+ye.speed))if(ye.kind==="owl"){let Le=Math.random()*xh;t.put(Js,ye.x+Math.cos(Le)*3.5,(ye.floor??0)+.4,ye.z+Math.sin(Le)*3.5,Math.cos(Le)*6,.5,Math.sin(Le)*6,1.1,1,3.2,Ue,me,lt,0,2)}else{let Le=Math.random()<.5?-1.4:1.4;t.put(Js,ye.x-Math.sin(ye.ry)*3+Math.cos(ye.ry)*Le,.5,ye.z-Math.cos(ye.ry)*3-Math.sin(ye.ry)*Le,Math.random()-.5,.9,Math.random()-.5,1.5,.9,3.1,Ue,me,lt,0,1)}if(!((Ze+=xe)<.05||o.map>.4)){Ze=0;for(let ye=0;ye<9;ye++){let Le=o.focus.x+(Math.random()*2-1)*o.radius*1.7,N=o.focus.z+(Math.random()*2-1)*o.radius*1.3,w=Be.cellOf(Le,N);if(w<0)continue;let j=z.walkers[w]+z.runners[w];j>4&&Math.random()<j/13&&t.put(Js,Le,.6,N,.9,.7,-.5,2.2,1.4,4.4,Ue*.9,me*.88,lt*.84,0,.4)}}},kill(xe){for(let Re=0;Re<10;Re++){let z=Be.GATES[Re],Ke=(xe.x-z.x)*z.d[0]+(xe.z-z.z)*z.d[1];if(Ke>0&&Ke<26&&Math.abs((xe.x-z.x)*z.d[1])+Math.abs((xe.z-z.z)*z.d[0])<z.half+6){Qe[Re]+=xe.n;break}}},past(xe){Qe.fill(xe/14),Ce()},cleared(xe,Re){let[z,Ke,Se]=Wi.dustColor;for(let Ue=0;Ue<3;Ue++)for(let me=0,lt=26;me<lt;me++){let ye=(me+Math.random())/lt*xh,Le=16+Ue*9+Math.random()*6;t.put(Js,xe+Math.cos(ye)*3,.8+Math.random()*2,Re+Math.sin(ye)*3,Math.cos(ye)*Le,.8+Math.random()*1.4,Math.sin(ye)*Le,1.5+Math.random()*.9,1.6,6.5,z,Ke,Se,0,1,Ue*.12)}},crushed(xe){let[Re,z,Ke]=Wi.dustColor;for(let Se=0;Se<9;Se++){let Ue=Math.random()*xh;t.put(Js,xe.x+Math.cos(Ue),.6,xe.z+Math.sin(Ue),Math.cos(Ue)*4,1.2,Math.sin(Ue)*4,1,.8,2.4,Re,z,Ke,0,2)}d=!0},moved(){d=!0},frame(xe){et+=xe,p+=xe,et>.4&&(et=0,Ce()),d&&p>e.tier.sunGap&&(d=!1,p=0,a.shadowMap.needsUpdate=!0),U.uK.value=Ji(1,.8,o.map)},castShadows:pe,placeSun:g}}function jb(){let i=new Hn,e="#d6b89a",t="#ffffff",n="#8a8078";return i.box("soft",t,0,0,0,.5,.26,.72),i.box("soft",e,.05,.02,.52,.24,.24,.28,.3),i.box("soft",n,-.16,0,-.72,.19,.18,.86,.16),i.box("soft",n,.2,0,-.68,.19,.18,.84,-.3),i.box("soft",e,-.52,0,.3,.66,.12,.14,.4),i.box("soft",t,.5,0,.12,.62,.13,.15,-.7),i.geometry("soft")}var Qb=[...new Set(Be.GATES.map(i=>i.half*2+8))],eM=[0,1,2],An=i=>(e,t,n=5)=>{let s=new Hn(i.swap);return i(s,e,Ft(n),t),s},tM=i=>Object.assign(i,{swap:{cyl:"cyl6"}}),Io=(i,e,t,n={})=>An((s,r,a,o)=>{lh(s,r,a,i,e,t,{...n,col:n.hospital?o?le.hospitalDay:le.hospitalNight:n.col,day:o,R2:Ft(41)})}),nM=i=>An((e,t,n)=>Eo[i](e,n,0,0,0,t.plaster[0])),iM=i=>An((e,t,n)=>ih[i](e,n)),hg=[{id:"unit.anvil",kind:"unit",name:"\u94C1\u7827",en:"Anvil",from:"live",file:"anvil",team:!0,params:!0,budget:{tris:1500,bytes:4e4},size:8,mid:1.2,rules:"ls-unit-design"},{id:"unit.rain",kind:"unit",name:"\u8FDE\u67B7",en:"Flail",from:"live",file:"rain",team:!0,params:!0,budget:{tris:1500,bytes:4e4},size:9,mid:1.2,rules:"ls-unit-design"},{id:"unit.wick",kind:"unit",name:"\u706F\u82AF",en:"Wick",from:"live",file:"wick",team:!0,params:!0,variants:[{},{lite:1}],names:i=>i.lite?"\u8FDC\u5904\u548C\u5F31\u8BBE\u5907\u7528\u7684\u7B80\u7248":"\u8FD1\u5904",budget:{tris:1360,bytes:6e4},size:8,mid:1.6,rules:"ls-unit-design",note:"\u56DB\u4EBA\u4E00\u7EC4\uFF1A\u673A\u67AA\u624B\uFF08\u80CC\u52A0\u7279\u6797\u548C\u5706\u5F39\u9F13\uFF0C\u5168\u7EC4\u6700\u5BBD\uFF09\u3001\u706B\u7BAD\u624B\uFF08\u80CC\u7740\u6BD4\u4EBA\u8FD8\u957F\u7684\u53D1\u5C04\u7B52\uFF09\u3001\u65E0\u4EBA\u673A\u64CD\u4F5C\u5458\uFF08\u7535\u53F0\u548C\u5929\u7EBF\u65D7\uFF0C\u5934\u4E0A\u98DE\u7740\u65E0\u4EBA\u673A\uFF09\u3001\u533B\u7597\u5175\uFF08\u767D\u5341\u5B57\uFF09\u3002\u9884\u7B97\u662F\u56DB\u4E2A\u4EBA 1200 \u52A0\u65E0\u4EBA\u673A 160"},{id:"unit.drone",kind:"prop",name:"\u5C0F\u961F\u7684\u65E0\u4EBA\u673A",en:"Drone",from:"live",file:"drone",team:!0,params:!0,budget:{tris:160,bytes:12e3},size:3.4,mid:.2,rules:"ls-unit-design",note:"\u6E38\u620F\u91CC\u5B83\u662F unit.wick \u7684\u4E00\u90E8\u5206\uFF08\u5C11\u4E00\u6B21\u7ED8\u5236\uFF09\uFF0C\u8FD9\u91CC\u5355\u72EC\u767B\u8BB0\u662F\u4E3A\u4E86\u770B\u6837\u5B50\u548C\u8C03\u53C2\u6570\uFF1B\u6539\u5B8C\u6267\u884C node tools/bake.mjs unit.wick"},{id:"unit.owl",kind:"unit",name:"\u6E38\u96BC",en:"Falcon",from:"live",file:"owl",team:!0,params:!0,budget:{tris:1500,bytes:4e4},size:10,mid:0,fly:12,rules:"ls-unit-design"},{id:"foe.walker",kind:"foe",name:"\u884C\u5C38\u3001\u5954\u88AD\u8005",from:"note",budget:{tris:120},rules:"ls-unit-design",note:"\u5C38\u7FA4\u7531 src/game/walker.js \u548C horde.js \u73B0\u573A\u751F\u6210\u3001\u5B9E\u4F8B\u5316\u7ED8\u5236\uFF0C\u4E0D\u70D8\u7119\uFF1B\u8FD9\u91CC\u53EA\u7559\u4E00\u884C"},{id:"foe.brute",kind:"foe",name:"\u5DE8\u6C49",en:"Brute",from:"live",file:"brute",budget:{tris:600,bytes:2e4},size:4,mid:1.4,rules:"ls-unit-design"},{id:"foe.spitter",kind:"foe",name:"\u55B7\u5410\u8005",en:"Spitter",from:"live",file:"spitter",budget:{tris:500,bytes:2e4},size:4,mid:1.3,rules:"ls-unit-design"},{id:"foe.boss",kind:"foe",name:"\u566C\u706F\u8005",en:"The Lamp Eater",from:"live",file:"boss",params:!0,budget:{tris:6e3,bytes:9e4},size:30,mid:9,rules:"ls-unit-design",note:"\u80A9\u9AD8\u7EA6 14 \u7C73\u3001\u957F\u7EA6 25 \u7C73\uFF1B\u80F8\u53E3\u5230\u5589\u5499\u662F\u7089\u706B\uFF0C\u80CC\u4E0A\u7684\u706F\u6746\u5206\u4E09\u6279\u6389\uFF08setStage\uFF09"},{id:"prop.barricade",kind:"prop",name:"\u5173\u53E3\u8DEF\u969C",from:"live",file:"barricade",variants:Qb.flatMap(i=>eM.map(e=>({w:i,st:e}))),names:i=>`${i.w} \u7C73 \xB7 ${["\u5B8C\u597D","\u53D7\u635F","\u7834\u53E3"][i.st]}`,budget:{tris:5500,bytes:215e3},size:17,mid:1.6,turn:0,rules:"ls-scene-design",note:"\u6BCF\u4E2A\u8DEF\u5BBD\u4E09\u79CD\u72B6\u6001\uFF1B\u4E09\u89D2\u5F62\u9884\u7B97\u6309\u6700\u5927\u7684\u4E00\u4E2A\u7B97\uFF0C\u5927\u5C0F\u662F\u516D\u4E2A\u52A0\u8D77\u6765\uFF08\u5360\u6574\u4E2A\u6A21\u578B\u5305\u7684\u5927\u534A\uFF0C\u4EE5\u540E\u91CD\u505A\u65F6\u5E94\u5F53\u7626\u4E0B\u6765\uFF09"},{id:"prop.relay",kind:"prop",name:"\u914D\u7535\u7BB1",from:"live",file:"relay",budget:{tris:500,bytes:15e3},size:6.5,mid:2.6,turn:.4,rules:"ls-scene-design"},{id:"landmark.respawn",kind:"landmark",name:"\u91CD\u751F\u70B9\u5149\u5708",from:"live",file:"respawn",variants:[{r:15.5,y:.2}],budget:{tris:700,bytes:15e3},size:38,mid:0,site:"lighthouse",rules:"ls-scene-design"},{id:"landmark.lighthouse",kind:"landmark",name:"\u706F\u5854",from:"parts",make:An((i,e)=>ch(i,e,{x:0,z:0,r:13})),budget:{tris:1800},size:48,mid:20,site:"lighthouse",rules:"ls-scene-design"},{id:"landmark.hospital",kind:"landmark",name:"\u533B\u9662\u4E3B\u697C",from:"parts",make:Io(36,24,5,{hospital:!0}),budget:{tris:4e3},size:44,mid:7,site:"hospital",rules:"ls-scene-design",note:"\u73B0\u5728\u53EA\u662F\u4E00\u680B\u989C\u8272\u4E0D\u540C\u7684\u697C\uFF0C\u7279\u5F81\u5F85\u505A"},{id:"building.low",kind:"building",name:"\u77EE\u697C",from:"parts",make:Io(18,15,3),budget:{tris:2500},size:28,mid:5,site:"floors:3",rules:"ls-scene-design",note:"\u8857\u533A\u91CC\u7684\u697C\u90FD\u662F\u540C\u4E00\u4E2A\u751F\u6210\u51FD\u6570\uFF0C\u5DEE\u522B\u53EA\u5728\u5360\u5730\u3001\u5C42\u6570\u548C\u968F\u673A\u6570\uFF1B\u516B\u79CD\u697C\u578B\u5F85\u505A"},{id:"building.mid",kind:"building",name:"\u516D\u5C42\u697C",from:"parts",make:Io(24,18,6),budget:{tris:3500},size:40,mid:9,site:"floors:6",rules:"ls-scene-design"},{id:"building.tower",kind:"building",name:"\u9AD8\u697C\uFF08\u5E26\u8BBE\u5907\u5C42\u548C\u822A\u7A7A\u706F\uFF09",from:"parts",make:Io(21,21,10),budget:{tris:4500},size:64,mid:16,site:"floors:10",rules:"ls-scene-design"},{id:"building.far",kind:"building",name:"\u8857\u533A\u5916\u7684\u65B9\u5757",from:"parts",make:Io(21,15,4,{plain:!0,roof:le.roofFarA}),budget:{tris:400},size:32,mid:6,site:"far",rules:"ls-scene-design",note:"\u8BC4\u5BA1\u8BA4\u4E3A\u50CF\u683C\u5B50\uFF0C\u5F85\u91CD\u505A"},{id:"prop.lamp",kind:"prop",name:"\u8DEF\u706F",from:"parts",make:An((i,e)=>Wc(i,e,0,0,0,!0,[])),budget:{tris:150},size:10,mid:3.8,rules:"ls-scene-design"},{id:"prop.car",kind:"prop",name:"\u505C\u7740\u7684\u8F66",from:"parts",make:An(tM(i=>fh(i))),budget:{tris:300},size:6,mid:.8,rules:"ls-scene-design",note:"\u5B9E\u4F8B\u5316\u7ED8\u5236\uFF0C\u8F66\u8EAB\u989C\u8272\u7531\u6BCF\u8F86\u8F66\u7ED9"},{id:"prop.containers",kind:"prop",name:"\u5C01\u8DEF\u7684\u96C6\u88C5\u7BB1",from:"parts",make:An((i,e,t)=>hh(i,t,0,0,0)),budget:{tris:150},size:22,mid:2.5,rules:"ls-scene-design"},{id:"prop.fence",kind:"prop",name:"\u94C1\u76AE\u56F4\u680F",from:"parts",make:An((i,e,t)=>uh(i,e,t,-9,0,9,0)),budget:{tris:250},size:19,mid:1.3,rules:"ls-scene-design"},{id:"prop.tree",kind:"prop",name:"\u6811",look:"night",from:"parts",make:An((i,e,t)=>go(i,e,t,0,0,1.2)),budget:{tris:800},size:8,mid:2.6,rules:"ls-scene-design"},{id:"prop.stall",kind:"prop",name:"\u644A\u4F4D",look:"day",from:"parts",make:An((i,e)=>oh(i,Ft(99))),budget:{tris:480},size:4.5,mid:1.2,rules:"ls-scene-design",note:"\u5B9E\u4F8B\u5316\u7ED8\u5236\uFF0C\u6761\u7EB9\u989C\u8272\u7531\u6BCF\u4E2A\u644A\u4F4D\u7ED9\uFF1B\u8F66\u8F86\u80FD\u538B\u6241"},{id:"prop.palm",kind:"prop",name:"\u68D5\u6988",look:"day",from:"parts",make:An((i,e,t)=>Ys(i,t,0,0,1)),budget:{tris:450},size:13,mid:4.5,rules:"ls-scene-design"},{id:"prop.shrub",kind:"prop",name:"\u704C\u6728",look:"day",from:"parts",make:An((i,e,t)=>To(i,t,0,0,1.3)),budget:{tris:400},size:4,mid:.6,rules:"ls-scene-design"},{id:"prop.gatebags",kind:"prop",name:"\u5173\u53E3\u6C99\u888B\u5899",look:"day",from:"parts",make:An((i,e,t)=>sh(i,t)),budget:{tris:1400},size:5.5,mid:.5,rules:"ls-scene-design"},{id:"prop.pennant",kind:"prop",name:"\u8857\u574A\u65D7",look:"day",from:"parts",make:An(i=>rh(i,0,0)),budget:{tris:80},size:9,mid:3.8,rules:"ls-scene-design"},{id:"prop.pyre",kind:"prop",name:"\u70E7\u6BC1\u7684\u6B8B\u9AB8",look:"day",from:"parts",make:An((i,e,t)=>ah(i,t)),budget:{tris:150},size:8,mid:.6,rules:"ls-scene-design"},...[["crates","\u8857\u8FB9\u6728\u7BB1",100],["drums","\u8857\u8FB9\u6CB9\u6876",200],["bags","\u8857\u8FB9\u6C99\u888B",520],["rubble","\u8857\u8FB9\u788E\u7816",60]].map(([i,e,t])=>({id:"prop.kerb-"+i,kind:"prop",name:e,look:"day",from:"parts",make:iM(i),budget:{tris:t},size:4.5,mid:.4,rules:"ls-scene-design"})),...[["tank","\u5C4B\u9876\u6C34\u7BB1",350],["ac","\u5C4B\u9876\u7A7A\u8C03",260],["hut","\u5C4B\u9876\u697C\u68AF\u95F4",160],["solar","\u5C4B\u9876\u592A\u9633\u80FD\u677F",80],["dish","\u5C4B\u9876\u536B\u661F\u9505",100],["wash","\u5C4B\u9876\u667E\u8863\u7EF3",150],["shade","\u5C4B\u9876\u906E\u9633\u68DA",180],["junk","\u5C4B\u9876\u6742\u7269",80],["mat","\u5C4B\u9876\u5730\u6BEF",12],["mast","\u5C4B\u9876\u5929\u7EBF",80]].map(([i,e,t])=>({id:"prop.roof-"+i,kind:"prop",name:e,look:"day",from:"parts",make:nM(i),budget:{tris:t},size:5,mid:1,rules:"ls-scene-design"}))];var vh=i=>hg.find(e=>e.id===i);var Qi={bg:"#030609",fog:"#060b11",sky:"#6486b0",soil:"#141416",hemi:.24,sun:"#86abdc",sunK:.17,ex:1.32,fogK:.0018},Qr=Math.tan(15*Math.PI/180),Wf=55*Math.PI/180,_h=10.4,ea=600,qf=i=>i*Math.PI/180,sM=Ye?ot:Gr.A.pal,Xt=G0("high"),{scene:Xn,renderer:Es,camera:Gf,look:wi,rig:er,composer:ug}=Xt;Xt.resize();var ji=new za(Qi.sky,Qi.soil,Qi.hemi),on=new Pr(Qi.sun,Qi.sunK),Ss=new Pr("#ffffff",0);Xn.background=new ge(Qi.bg);Xn.fog=new Sa(Qi.fog,Qi.fogK);Xn.add(ji,on,Ss,Ss.target);on.position.set(170,230,-120);on.castShadow=!0;Object.assign(on.shadow.camera,{left:-300,right:300,top:300,bottom:-300,near:10,far:700});on.shadow.mapSize.setScalar(4096);on.shadow.bias=-5e-4;on.shadow.normalBias=.12;Es.shadowMap.autoUpdate=!1;var Do=new mn,zt=new tn(30,1,1,2e3),fg=new sn({color:"#000",fog:!1});Xn.add(Do);zt.layers.enable(1);var js,ws,ta=null,it={id:"unit.anvil",v:null,light:Ye?"day":"night",size:"near",team:"me",yaw:35,pitch:27,zoom:1,live:!1,patch:null},jt=null,Xf=3,na=.6,Yf=[0,0],Ei=null,rM=(i,e)=>{for(let t=2;t<60;t+=2)if(k0(i+Vn.x*t,e+Vn.z*t)>Vn.y*t+.5)return!0;return!1};function aM(){let i=null,e=-1e9;for(let t of ws.lamps)if(t.p[1]>5)for(let[n,s]of[[7,0],[-7,0],[0,7],[0,-7]]){let r=t.foot[0]+n,a=t.foot[1]+s;if(!Be.unitFree(r,a,5)||Math.hypot(r,a)<45||a>60)continue;let o=Math.min(...ws.fleet.list.map(c=>Math.hypot(c.x-r,c.z-a))),l=Math.min(o,16)-(Ye&&rM(r,a)?30:0)-Math.abs(Math.hypot(n,s)-7)-Math.abs(a+60)*.02;l>e&&(e=l,i=[r,a])}return i??[0,-60]}function oM(i){if(i.site==="lighthouse")return{x:Be.TOWER.x,z:Be.TOWER.z,there:!0};let e=t=>({x:(t.x0+t.x1)/2,z:(t.z0+t.z1)/2,there:!0});if(i.site==="hospital")return e(Be.buildings.find(t=>t.kind==="hospital"));if(i.site==="far")return{x:-236,z:-120,there:!0};if(i.site?.startsWith("floors:")){let t=+i.site.slice(7);return e([...Be.buildings].filter(n=>n.kind!=="hospital").sort((n,s)=>Math.abs(n.floors-t)-Math.abs(s.floors-t)||Math.hypot(n.x0,n.z0)-Math.hypot(s.x0,s.z0))[0])}return{x:Yf[0],z:Yf[1],there:!1}}function dg(i,e){let t=qi[e.team],n=e.v??i.variants?.[0]??{},s;if(i.from==="live"){let r=i.id.split(".")[1];s=r==="barricade"?Mo(n.w):r==="relay"?So():r==="respawn"?wo(n.r,n.y):nh[r](t),r==="barricade"&&s.userData.setState(["ok","hurt","broken"][n.st]),s.userData.move=a=>{let o=s.userData;r==="owl"?o.spin(a):r==="relay"?o.tick(a):o.pose?.(a,r==="wick"?e.state??"aim":e.state??"walk")}}else{s=new mn;let r=i.make(sM,Ye);for(let a of Object.keys(r.parts)){let o=r.geometry(a);(a==="glow"||a==="facade"||a==="tower")&&o.setAttribute("aZ",new Et(new Uint8Array(o.attributes.position.count),1)),s.add(new dt(o,yn[a]??yn.soft))}s.userData.solidAll=!0}return s.traverse(r=>{r.isMesh&&(r.frustumCulled=!1,r.castShadow=!r.material.transparent,r.receiveShadow=!0)}),s}function Zf(){jt&&(Do.remove(jt),jt=null)}function ia(i){let e=it;it={...it,...i},i.id&&i.id!==e.id&&(Mf(e.id,null),"patch"in i||(it.patch=null),"v"in i||(it.v=null),it.state=i.state);let t=vh(it.id);if(!t||t.from==="note")return Zf();("patch"in i||i.id!==void 0)&&Mf(t.id,it.patch),Zf(),jt=dg(t,it);let n=it.light==="studio"||it.light==="black"||it.light==="card",s=oM(t),r=qf(it.yaw),a=Xt.H;if(Ei={a:t,air:n,at:s},n?jt.position.set(0,ea+(t.fly,0),0):jt.position.set(s.x,t.fly??Zs(s.x,s.z),s.z),t.fly&&(jt.userData.setAltitude(n?.9:t.fly),n)){let f=jt.userData.fx;f&&(f.visible=!1)}jt.visible=n||!s.there,jt.rotation.y=n||!it.fixed?r:0,Do.add(jt),it.light==="black"&&jt.traverse(f=>{(f.isMesh||f.isPoints||f.isSprite)&&(f.isMesh&&(jt.userData.solidAll?!f.material.transparent:f===jt.userData.body||f.userData.solid)?f.material=fg:f.visible=!1)});let o=(t.size??8)*(it.size==="map",1),l=it.size==="game"&&!n?0:t.mid??1,c,h;it.size==="game"?(c=a/(2*Qr*_h)/it.zoom,h=Wf):it.size==="map"?(c=Math.max(430/(2*Qr),470/(2*Qr*Xt.W/a))*.99/it.zoom,h=64*Math.PI/180):(c=o/(2*Qr)*1.12/Math.min(1,Xt.W/a/1.2)/it.zoom,h=qf(it.pitch));let u=n||it.size==="map"?0:s.x,d=n?0:it.size==="map"?-24:s.z,p=jt.position.y*(it.size==="map"?0:1)-(t.fly&&!n&&it.size==="game"?t.fly*0:0),g=s.there&&!n&&it.size==="near"?r:0,m=p+(it.size==="map"?0:l);zt.fov=30,zt.aspect=Xt.W/a,zt.near=Math.max(.5,c-170),zt.far=c+420,zt.position.set(u+Math.sin(g)*Math.cos(h)*c,m+Math.sin(h)*c,d+Math.cos(g)*Math.cos(h)*c),zt.lookAt(u,m,d),it.shift?zt.setViewOffset(Xt.W,Xt.H,it.shift[0]*Xt.W,it.shift[1]*Xt.H,Xt.W,Xt.H):zt.clearViewOffset(),zt.updateProjectionMatrix(),zt.updateMatrixWorld(),zt.userData.px=2*Qr/Es.domElement.height,Gf.position.copy(zt.position),Gf.quaternion.copy(zt.quaternion),Gf.updateMatrixWorld(),er.d=c,er.focus.set(u,0,d),er.map=it.size==="map"?1:0,ug.passes[0].camera=zt,pg(n),Xf=3,$f()}function pg(i){let e=Qi;if(Ss.intensity=0,wi.hurt.value=0,wi.sat.value=1,ws.cones&&(ws.cones.visible=!i),i){let t=it.light==="card";Xn.background=new ge(it.bg??(it.light==="black"?"#8a8f94":"#23272c")),Xn.fog.density=0,wi.vg.value=0,wi.day.value=0,wi.ex.value=1.5,ji.color.set("#cfd6de"),ji.groundColor.set("#3a3836"),ji.intensity=1.9,on.color.set(t?"#fff6ea":"#ffffff"),on.intensity=t?3.9:3.3,on.position.set(-120,230,160),on.target.position.set(0,0,0),on.target.updateMatrixWorld(),t&&(Ss.color.set("#9fc4ff"),Ss.intensity=6,Ss.position.set(90,ea+60,-120),Ss.target.position.set(0,ea,0),Ss.target.updateMatrixWorld()),pt.uXr.value.set(0,0,1,0);return}Ye?(ta.placeSun(),ji.color.set("#ffffff"),ta.sky(0,0,0),Xn.background?.isColor!==!0&&(Xn.background=new ge("#cbb796")),wi.vg.value=.42):(Xn.background=new ge(e.bg),Xn.fog.density=e.fogK*190/er.d,ji.color.set(e.sky),ji.groundColor.set(e.soil),ji.intensity=e.hemi,on.color.set(e.sun),on.intensity=e.sunK,on.position.set(170,230,-120),on.target.position.set(0,0,0),on.target.updateMatrixWorld(),wi.ex.value=e.ex,wi.day.value=0,wi.vg.value=.85,wi.sat.value=.92),pt.uXr.value.set(Ei.at.x,Ei.at.z,62,it.size==="game"&&Ei.a.from==="live"&&!Ei.at.there?1:0),Es.shadowMap.needsUpdate=!0}function $f(){let i=jt?.userData??{},e=i.tris??0;i.tris||jt?.traverse(n=>{n.isMesh&&(e+=n.geometry.attributes.position.count/3)});let t={ready:!0,id:it.id,day:Ye,tris:Math.round(e),light:it.light,size:it.size};return parent!==window&&parent.postMessage(t,"*"),t}function Lo(i){wf(i),pt.uClk.value=i,jt?.userData.move?.(i),js.far.d=er.d,!Ei?.air&&Ye&&(ta.zones(lM,.016,"",0),ta.frame(.5),ta.castShadows([Do],cM)),js.update(i,zt,Es.domElement.height),js.rain.k.value=Ei?.air||Ye?0:.1*(it.size==="map"?.2:1),js.rain.c.value.copy(er.focus),js.beams.visible=!1,Xt.render()}var lM=Be.zones.map(()=>({dark:!1,light:1})),cM={group:new mn};window.__show=i=>{ia(i);for(let e=0;e<3;e++)Lo(na);return $f()};window.__png=(i="image/png",e)=>(Lo(na),Es.domElement.toDataURL(i,e));window.__cut=async(i,e,t,n="image/webp",s=.92)=>{let r=y=>{window.__show({...i,bg:y}),Lo(na);let v=document.createElement("canvas");v.width=e,v.height=t;let E=v.getContext("2d",{willReadFrequently:!0});return E.imageSmoothingQuality="high",E.drawImage(Es.domElement,0,0,e,t),[v,E,E.getImageData(0,0,e,t)]},a=Xt.bloom.enabled;Xt.bloom.enabled=!i.sharp;let[o,l,c]=r("#000000"),h=r("#ffffff")[2],u=c.data,d=h.data,p=[u[0],u[1],u[2]],g=[d[0],d[1],d[2]];Xt.bloom.enabled=a;let m=e,f=0,x=t,_=0;for(let y=0;y<u.length;y+=4){let v=0;for(let T=0;T<3;T++)v+=(d[y+T]-u[y+T])/Math.max(1,g[T]-p[T])/3;let E=1-v;E=E<.02?0:E>.985?1:E;let S=Math.max(u[y]-p[0],u[y+1]-p[1],u[y+2]-p[2],0)/255;E=Math.max(E,S>.03?Math.min(1,S):0);for(let T=0;T<3;T++)u[y+T]=E?Math.min(255,Math.max(0,u[y+T]-p[T]*(1-E))/E):0;u[y+3]=E*255;let b=y/4%e,M=y/4/e|0;if(E<.98){let T=Math.min(b,M,e-1-b,t-1-M)/(Math.min(e,t)*.14);T<1&&(u[y+3]*=T*T*(3-2*T))}else m=Math.min(m,b),f=Math.max(f,b),x=Math.min(x,M),_=Math.max(_,M)}return l.putImageData(c,0,0),{url:o.toDataURL(n,s),box:[m,x,f,_]}};window.__row=(i,e=1,t=3)=>{Zf(),it={...it,light:"black",size:"game",id:i[0],patch:null},Ei={a:vh(i[0]),air:!0,at:{x:0,z:0}};let n=new mn,s=[],r=0;for(let o of i){let l=vh(o),c=dg(l,{...it,v:null,state:void 0});c.rotation.y=qf(35),l.fly&&c.userData.setAltitude(.9),c.userData.move?.(.6),c.updateMatrixWorld(!0);let h=c.userData.body,u=new Fn().setFromObject(h,!0),d=u.max.x-u.min.x;c.position.x=r-u.min.x,c.position.z=-(u.max.z+u.min.z)/2,s.push([o,r+d/2,d]),r+=d+t,c.traverse(p=>{p.isMesh&&(p===h||p.userData.solid?p.material=fg:p.visible=!1)}),n.add(c)}n.position.set(-(r-t)/2,ea,0),Do.add(n),jt=n;let a=Xt.H/(2*Qr*_h*e);zt.aspect=Xt.W/Xt.H,zt.near=Math.max(.5,a-170),zt.far=a+420,zt.position.set(0,ea+Math.sin(Wf)*a,Math.cos(Wf)*a),zt.lookAt(0,ea,0),zt.updateProjectionMatrix(),zt.updateMatrixWorld(),ug.passes[0].camera=zt,er.d=a,pg(!0);for(let o=0;o<3;o++)Lo(na);return s.map(([o,l,c])=>({id:o,x:Xt.W/2+(l-(r-t)/2)*_h*e,w:c*_h*e}))};var sa=Es.domElement,Qs=null;sa.style.touchAction="none";sa.addEventListener("pointerdown",i=>{Qs=[i.clientX,i.clientY,it.yaw,it.pitch],sa.setPointerCapture(i.pointerId)});sa.addEventListener("pointerup",()=>{Qs=null});sa.addEventListener("pointermove",i=>{if(!Qs)return;let e=Ei?.at.there&&!Ei.air?-1:1;ia({yaw:Qs[2]+(i.clientX-Qs[0])*.5*e,pitch:Math.min(88,Math.max(2,Qs[3]+(i.clientY-Qs[1])*.3))})});sa.addEventListener("wheel",i=>{i.preventDefault(),ia({zoom:Math.min(8,Math.max(.3,it.zoom*Math.exp(-i.deltaY*.0012)))})},{passive:!1});addEventListener("message",i=>{i.data?.show&&ia(i.data.show),i.data?.row&&window.__row(i.data.row,i.data.k)});(async()=>{if(await P0(),js=og(Xn),ws=H0(Xn,Es),Ye)ta=cg({scene:Xn,stage:Xt,fx:js,world:ws,sun:on,hemi:ji});else{for(let t=0;t<38;t++)ws.power.set(t,1);ws.power.flush()}Yf=aM(),addEventListener("resize",()=>{Xt.resize(),ia({})});let i=new URLSearchParams(location.search);i.has("id")&&(it.id=i.get("id")),ia({}),window.__ready=$f();let e=performance.now();requestAnimationFrame(function t(){requestAnimationFrame(t),!window.__still&&(it.live&&(na=(performance.now()-e)/1e3),(it.live||Xf>0)&&(Xf--,Lo(na)))})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
